import express from 'express';
import Review from '../models/Review.js';

const router = express.Router();

// Get all reviews with filters
router.get('/', async (req, res) => {
  try {
    const { 
      source, 
      category, 
      rating, 
      mediaType, 
      verified,
      sort = 'recent',
      page = 1,
      limit = 12 
    } = req.query;

    const query = {};
    
    if (source && source !== 'all') query.source = source;
    if (category && category !== 'all') query.productCategory = category;
    if (rating) query.rating = { $gte: parseInt(rating) };
    if (mediaType && mediaType !== 'all') query.mediaType = mediaType;
    if (verified === 'true') query.purchaseVerified = true;

    let sortOption = {};
    switch(sort) {
      case 'recent':
        sortOption = { createdAt: -1 };
        break;
      case 'rating':
        sortOption = { rating: -1, createdAt: -1 };
        break;
      case 'helpful':
        sortOption = { helpfulCount: -1 };
        break;
      case 'popular':
        sortOption = { 'socialMetrics.likes': -1 };
        break;
      default:
        sortOption = { createdAt: -1 };
    }

    const skip = (page - 1) * limit;

    const reviews = await Review.find(query)
      .sort(sortOption)
      .limit(parseInt(limit))
      .skip(skip);

    const total = await Review.countDocuments(query);

    res.json({
      reviews,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get featured reviews
router.get('/featured', async (req, res) => {
  try {
    const reviews = await Review.find({ featured: true })
      .sort({ createdAt: -1 })
      .limit(6);
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get review statistics
router.get('/stats', async (req, res) => {
  try {
    const totalReviews = await Review.countDocuments();
    const verifiedReviews = await Review.countDocuments({ purchaseVerified: true });
    
    const avgRating = await Review.aggregate([
      { $group: { _id: null, avg: { $avg: '$rating' } } }
    ]);

    const sourceDistribution = await Review.aggregate([
      { $group: { _id: '$source', count: { $sum: 1 } } }
    ]);

    const ratingDistribution = await Review.aggregate([
      { $group: { _id: '$rating', count: { $sum: 1 } } },
      { $sort: { _id: -1 } }
    ]);

    res.json({
      totalReviews,
      verifiedReviews,
      verificationRate: ((verifiedReviews / totalReviews) * 100).toFixed(1),
      averageRating: avgRating[0]?.avg.toFixed(1) || 0,
      sourceDistribution,
      ratingDistribution
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new review
router.post('/', async (req, res) => {
  try {
    const review = new Review(req.body);
    const savedReview = await review.save();
    res.status(201).json(savedReview);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Mark review as helpful
router.post('/:id/helpful', async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { $inc: { helpfulCount: 1 } },
      { new: true }
    );
    res.json(review);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Increment view count
router.post('/:id/view', async (req, res) => {
  try {
    await Review.findByIdAndUpdate(
      req.params.id,
      { $inc: { viewCount: 1 } }
    );
    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;