import React, { useState, useEffect, useCallback } from 'react';
import ReviewCard from './ReviewCard';
import FilterBar from './FilterBar';
import TrustScore from './TrustScore';
import SocialProofWidget from './SocialProofWidget';
import ReviewModal from './ReviewModal';
import { reviewsAPI } from '../utils/api';
import useInfiniteScroll from '../hooks/useInfiniteScroll';
import '../styles/WallOfLove.css';

const WallOfLove = () => {
  const [reviews, setReviews] = useState([]);
  const [stats, setStats] = useState(null);
  const [filters, setFilters] = useState({
    source: 'all',
    mediaType: 'all',
    rating: '',
    verified: false,
    sort: 'recent'
  });
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [selectedReview, setSelectedReview] = useState(null);

  const fetchReviews = useCallback(async (pageNum = 1, resetReviews = false) => {
    try {
      setLoading(true);
      const params = { ...filters, page: pageNum, limit: 12 };
      const response = await reviewsAPI.getAll(params);
      
      if (resetReviews) {
        setReviews(response.data.reviews);
      } else {
        setReviews(prev => [...prev, ...response.data.reviews]);
      }
      
      setHasMore(response.data.pagination.page < response.data.pagination.pages);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching reviews:', error);
      setLoading(false);
    }
  }, [filters]);

  const fetchStats = async () => {
    try {
      const response = await reviewsAPI.getStats();
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  useEffect(() => {
    setPage(1);
    fetchReviews(1, true);
  }, [filters, fetchReviews]);

  const loadMore = useCallback(() => {
    if (hasMore && !loading) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchReviews(nextPage, false);
    }
  }, [page, hasMore, loading, fetchReviews]);

  const [isFetching, setIsFetching] = useInfiniteScroll(loadMore);

  useEffect(() => {
    if (!loading) {
      setIsFetching(false);
    }
  }, [loading, setIsFetching]);

  const handleHelpful = async (id) => {
    try {
      await reviewsAPI.markHelpful(id);
      setReviews(reviews.map(review => 
        review._id === id 
          ? { ...review, helpfulCount: review.helpfulCount + 1 }
          :review
));
} catch (error) {
console.error('Error marking helpful:', error);
}
};const handleViewDetails = (review) => {
setSelectedReview(review);
reviewsAPI.incrementView(review._id).catch(console.error);
};return (
<div className="wall-of-love">
<div className="wall-header">
<div className="container">
<div className="header-content">
<h1 className="wall-title">
<span className="title-main">Wall of Love</span>
<span className="title-emoji">💖</span>
</h1>
<p className="wall-subtitle">
Real stories from real customers. Every review is verified and authentic.
</p>        {stats && (
          <div className="header-stats">
            <div className="header-stat">
              <span className="stat-number">{stats.totalReviews}</span>
              <span className="stat-text">Reviews</span>
            </div>
            <div className="header-stat">
              <span className="stat-number">{stats.averageRating}</span>
              <span className="stat-text">Avg Rating</span>
            </div>
            <div className="header-stat">
              <span className="stat-number">{stats.verificationRate}%</span>
              <span className="stat-text">Verified</span>
            </div>
          </div>
        )}
      </div>
    </div>
  </div>  <div className="container">
    <div className="wall-content">
      <aside className="sidebar">
        <FilterBar 
          filters={filters} 
          setFilters={setFilters}
          stats={stats}
        />
        <TrustScore stats={stats} />
      </aside>      <main className="main-content">
        {loading && page === 1 ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading amazing reviews...</p>
          </div>
        ) : reviews.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>No reviews found</h3>
            <p>Try adjusting your filters to see more reviews</p>
          </div>
        ) : (
          <>
            <div className="reviews-grid">
              {reviews.map((review, index) => (
                <ReviewCard
                  key={review._id}
                  review={review}
                  onHelpful={handleHelpful}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </div>            {loading && page > 1 && (
              <div className="loading-more">
                <div className="spinner"></div>
                <p>Loading more reviews...</p>
              </div>
            )}            {!hasMore && reviews.length > 0 && (
              <div className="end-message">
                <span>🎉</span>
                <p>You've seen all reviews!</p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  </div>  <SocialProofWidget stats={stats} />  {selectedReview && (
    <ReviewModal 
      review={selectedReview} 
      onClose={() => setSelectedReview(null)}
      onHelpful={handleHelpful}
    />
  )}
</div>
);
};export default WallOfLove;