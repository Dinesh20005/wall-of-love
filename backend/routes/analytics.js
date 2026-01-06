import express from 'express';
import Review from '../models/Review.js';

const router = express.Router();

// Get overall analytics
router.get('/overview', async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    // Build date filter
    const dateFilter = {};
    if (startDate || endDate) {
      dateFilter.createdAt = {};
      if (startDate) dateFilter.createdAt.$gte = new Date(startDate);
      if (endDate) dateFilter.createdAt.$lte = new Date(endDate);
    }

    // Total reviews
    const totalReviews = await Review.countDocuments(dateFilter);
    
    // Average rating
    const avgRatingResult = await Review.aggregate([
      { $match: dateFilter },
      { $group: { _id: null, avgRating: { $avg: '$rating' } } }
    ]);
    
    // Reviews by source
    const reviewsBySource = await Review.aggregate([
      { $match: dateFilter },
      { $group: { _id: '$source', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    
    // Reviews by rating
    const reviewsByRating = await Review.aggregate([
      { $match: dateFilter },
      { $group: { _id: '$rating', count: { $sum: 1 } } },
      { $sort: { _id: -1 } }
    ]);
    
    // Reviews by media type
    const reviewsByMediaType = await Review.aggregate([
      { $match: dateFilter },
      { $group: { _id: '$mediaType', count: { $sum: 1 } } }
    ]);
    
    // Verified vs unverified
    const verificationStats = await Review.aggregate([
      { $match: dateFilter },
      {
        $group: {
          _id: '$purchaseVerified',
          count: { $sum: 1 }
        }
      }
    ]);
    
    // Sentiment distribution
    const sentimentStats = await Review.aggregate([
      { $match: dateFilter },
      {
        $group: {
          _id: '$sentiment',
          count: { $sum: 1 }
        }
      }
    ]);
    
    // Total engagement
    const engagementStats = await Review.aggregate([
      { $match: dateFilter },
      {
        $group: {
          _id: null,
          totalHelpful: { $sum: '$helpfulCount' },
          totalViews: { $sum: '$viewCount' },
          totalLikes: { $sum: '$socialMetrics.likes' },
          totalComments: { $sum: '$socialMetrics.comments' },
          totalShares: { $sum: '$socialMetrics.shares' }
        }
      }
    ]);

    res.json({
      overview: {
        totalReviews,
        averageRating: avgRatingResult[0]?.avgRating.toFixed(2) || 0,
        verificationRate: verificationStats.length > 0 
          ? ((verificationStats.find(s => s._id === true)?.count || 0) / totalReviews * 100).toFixed(1)
          : 0
      },
      distributions: {
        bySource: reviewsBySource,
        byRating: reviewsByRating,
        byMediaType: reviewsByMediaType,
        byVerification: verificationStats,
        bySentiment: sentimentStats
      },
      engagement: engagementStats[0] || {
        totalHelpful: 0,
        totalViews: 0,
        totalLikes: 0,
        totalComments: 0,
        totalShares: 0
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get trending reviews
router.get('/trending', async (req, res) => {
  try {
    const { limit = 10, timeframe = '7d' } = req.query;
    
    // Calculate date based on timeframe
    const date = new Date();
    const days = parseInt(timeframe) || 7;
    date.setDate(date.getDate() - days);
    
    // Calculate trending score based on engagement
    const trendingReviews = await Review.aggregate([
      {
        $match: {
          createdAt: { $gte: date }
        }
      },
      {
        $addFields: {
          trendingScore: {
            $add: [
              { $multiply: ['$helpfulCount', 2] },
              { $multiply: ['$viewCount', 0.5] },
              { $multiply: ['$socialMetrics.likes', 1.5] },
              { $multiply: ['$socialMetrics.shares', 3] },
              { $multiply: ['$socialMetrics.comments', 2] }
            ]
          }
        }
      },
      {
        $sort: { trendingScore: -1 }
      },
      {
        $limit: parseInt(limit)
      }
    ]);
    
    res.json(trendingReviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get reviews timeline (for charts)
router.get('/timeline', async (req, res) => {
  try {
    const { startDate, endDate, groupBy = 'day' } = req.query;
    
    const dateFilter = {};
    if (startDate) dateFilter.$gte = new Date(startDate);
    if (endDate) dateFilter.$lte = new Date(endDate);
    
    // Determine grouping format
    let dateFormat;
    switch (groupBy) {
      case 'hour':
        dateFormat = { $dateToString: { format: '%Y-%m-%d-%H', date: '$createdAt' } };
        break;
      case 'day':
        dateFormat = { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } };
        break;
      case 'week':
        dateFormat = { $dateToString: { format: '%Y-W%V', date: '$createdAt' } };
        break;
      case 'month':
        dateFormat = { $dateToString: { format: '%Y-%m', date: '$createdAt' } };
        break;
      default:
        dateFormat = { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } };
    }
    
    const timeline = await Review.aggregate([
      {
        $match: Object.keys(dateFilter).length > 0 
          ? { createdAt: dateFilter } 
          : {}
      },
      {
        $group: {
          _id: dateFormat,
          count: { $sum: 1 },
          avgRating: { $avg: '$rating' },
          totalHelpful: { $sum: '$helpfulCount' },
          totalViews: { $sum: '$viewCount' }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]);
    
    res.json(timeline);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get product-specific analytics
router.get('/products', async (req, res) => {
  try {
    const { limit = 20 } = req.query;
    
    const productStats = await Review.aggregate([
      {
        $group: {
          _id: {
            name: '$productName',
            category: '$productCategory'
          },
          totalReviews: { $sum: 1 },
          avgRating: { $avg: '$rating' },
          verifiedCount: {
            $sum: { $cond: ['$purchaseVerified', 1, 0] }
          },
          totalEngagement: {
            $sum: {
              $add: [
                '$helpfulCount',
                '$viewCount',
                '$socialMetrics.likes',
                '$socialMetrics.comments',
                '$socialMetrics.shares'
              ]
            }
          }
        }
      },
      {
        $addFields: {
          verificationRate: {
            $multiply: [
              { $divide: ['$verifiedCount', '$totalReviews'] },
              100
            ]
          }
        }
      },
      {
        $sort: { totalReviews: -1 }
      },
      {
        $limit: parseInt(limit)
      }
    ]);
    
    res.json(productStats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get top reviewers
router.get('/top-reviewers', async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    
    const topReviewers = await Review.aggregate([
      {
        $group: {
          _id: {
            name: '$customerName',
            image: '$customerImage'
          },
          totalReviews: { $sum: 1 },
          avgRating: { $avg: '$rating' },
          totalHelpful: { $sum: '$helpfulCount' },
          totalViews: { $sum: '$viewCount' },
          verifiedReviews: {
            $sum: { $cond: ['$purchaseVerified', 1, 0] }
          }
        }
      },
      {
        $addFields: {
          influenceScore: {
            $add: [
              { $multiply: ['$totalReviews', 10] },
              { $multiply: ['$totalHelpful', 5] },
              { $multiply: ['$totalViews', 0.1] }
            ]
          }
        }
      },
      {
        $sort: { influenceScore: -1 }
      },
      {
        $limit: parseInt(limit)
      }
    ]);
    
    res.json(topReviewers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get engagement metrics over time
router.get('/engagement', async (req, res) => {
  try {
    const { period = '30d' } = req.query;
    
    const days = parseInt(period) || 30;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    
    const engagementData = await Review.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' }
          },
          avgHelpful: { $avg: '$helpfulCount' },
          avgViews: { $avg: '$viewCount' },
          avgLikes: { $avg: '$socialMetrics.likes' },
          avgComments: { $avg: '$socialMetrics.comments' },
          avgShares: { $avg: '$socialMetrics.shares' },
          totalReviews: { $sum: 1 }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]);
    
    res.json(engagementData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get comparison analytics (compare two time periods)
router.get('/compare', async (req, res) => {
  try {
    const { 
      period1Start, 
      period1End, 
      period2Start, 
      period2End 
    } = req.query;
    
    const getStats = async (startDate, endDate) => {
      const filter = {
        createdAt: {
          $gte: new Date(startDate),
          $lte: new Date(endDate)
        }
      };
      
      const total = await Review.countDocuments(filter);
      const avgRatingResult = await Review.aggregate([
        { $match: filter },
        { $group: { _id: null, avgRating: { $avg: '$rating' } } }
      ]);
      
      const verifiedCount = await Review.countDocuments({
        ...filter,
        purchaseVerified: true
      });
      
      return {
        totalReviews: total,
        averageRating: avgRatingResult[0]?.avgRating || 0,
        verificationRate: total > 0 ? (verifiedCount / total * 100) : 0
      };
    };
    
    const period1Stats = await getStats(period1Start, period1End);
    const period2Stats = await getStats(period2Start, period2End);
    
    // Calculate changes
    const changes = {
      totalReviews: period1Stats.totalReviews - period2Stats.totalReviews,
      averageRating: period1Stats.averageRating - period2Stats.averageRating,
      verificationRate: period1Stats.verificationRate - period2Stats.verificationRate
    };
    
    res.json({
      period1: period1Stats,
      period2: period2Stats,
      changes,
      percentageChanges: {
        totalReviews: period2Stats.totalReviews > 0 
          ? ((changes.totalReviews / period2Stats.totalReviews) * 100).toFixed(1)
          : 0,
        averageRating: period2Stats.averageRating > 0
          ? ((changes.averageRating / period2Stats.averageRating) * 100).toFixed(1)
          : 0,
        verificationRate: period2Stats.verificationRate > 0
          ? ((changes.verificationRate / period2Stats.verificationRate) * 100).toFixed(1)
          : 0
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get tag analytics
router.get('/tags', async (req, res) => {
  try {
    const { limit = 20 } = req.query;
    
    const tagStats = await Review.aggregate([
      { $unwind: '$tags' },
      {
        $group: {
          _id: '$tags',
          count: { $sum: 1 },
          avgRating: { $avg: '$rating' }
        }
      },
      { $sort: { count: -1 } },
      { $limit: parseInt(limit) }
    ]);
    
    res.json(tagStats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get location-based analytics
router.get('/locations', async (req, res) => {
  try {
    const { limit = 15 } = req.query;
    
    const locationStats = await Review.aggregate([
      {
        $match: {
          location: { $exists: true, $ne: null, $ne: '' }
        }
      },
      {
        $group: {
          _id: '$location',
          count: { $sum: 1 },
          avgRating: { $avg: '$rating' },
          verifiedCount: {
            $sum: { $cond: ['$purchaseVerified', 1, 0] }
          }
        }
      },
      {
        $sort: { count: -1 }
      },
      {
        $limit: parseInt(limit)
      }
    ]);
    
    res.json(locationStats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Export analytics data
router.get('/export', async (req, res) => {
  try {
    const { format = 'json', startDate, endDate } = req.query;
    
    const dateFilter = {};
    if (startDate || endDate) {
      dateFilter.createdAt = {};
      if (startDate) dateFilter.createdAt.$gte = new Date(startDate);
      if (endDate) dateFilter.createdAt.$lte = new Date(endDate);
    }
    
    const reviews = await Review.find(dateFilter)
      .select('-__v')
      .sort({ createdAt: -1 });
    
    if (format === 'csv') {
      // Convert to CSV format
      const fields = [
        'customerName', 'rating', 'reviewText', 'productName', 
        'source', 'purchaseVerified', 'location', 'createdAt'
      ];
      
      const csv = [
        fields.join(','),
        ...reviews.map(review => 
          fields.map(field => {
            const value = review[field];
            return typeof value === 'string' && value.includes(',') 
              ? `"${value}"` 
              : value;
          }).join(',')
        )
      ].join('\n');
      
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename=reviews_export.csv');
      res.send(csv);
    } else {
      res.json(reviews);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;