import React, { useState } from 'react';
import AuthenticityBadge from './AuthenticityBadge';
import {
  FaInstagram,
  FaTwitter,
  FaFacebook,
  FaYoutube,
  FaGoogle,
  FaGlobe,
  FaStar,
  FaHeart,
  FaComment,
  FaShare,
  FaThumbsUp,
  FaMapMarkerAlt,
  FaBriefcase,
  FaCheckCircle,
  FaPlay
} from 'react-icons/fa';
import '../styles/ReviewCard.css';

const ReviewCard = ({ review, onHelpful, onViewDetails }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [showFullText, setShowFullText] = useState(false);

  const getSourceIcon = (source) => {
    const icons = {
      instagram: <FaInstagram />,
      twitter: <FaTwitter />,
      facebook: <FaFacebook />,
      youtube: <FaYoutube />,
      google: <FaGoogle />,
      website: <FaGlobe />
    };
    return icons[source] || <FaGlobe />;
  };

  const getSourceColor = (source) => {
    const colors = {
      instagram: '#E4405F',
      twitter: '#1DA1F2',
      facebook: '#4267B2',
      youtube: '#FF0000',
      google: '#4285F4',
      website: '#6366f1'
    };
    return colors[source] || '#6366f1';
  };

  const formatDate = (date) => {
    const now = new Date();
    const reviewDate = new Date(date);
    const diffDays = Math.ceil(
      Math.abs(now - reviewDate) / (1000 * 60 * 60 * 24)
    );

    if (diffDays < 1) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return `${Math.floor(diffDays / 365)} years ago`;
  };

  const truncateText = (text, max = 150) =>
    text.length <= max || showFullText
      ? text
      : text.slice(0, max) + '...';

  return (
    <div className="review-card" onClick={() => onViewDetails(review)}>
      <div className="review-header">
        <div className="reviewer-info">
          <div className="reviewer-avatar">
            <img
              src={review.customerImage}
              alt={review.customerName}
              onError={(e) => {
                e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  review.customerName
                )}&background=random`;
              }}
            />
            {review.purchaseVerified && (
              <div className="verified-badge">
                <FaCheckCircle />
              </div>
            )}
          </div>

          <div className="reviewer-details">
            <h3>{review.customerName}</h3>
            <div className="review-meta">
              <span
                className="source-badge"
                style={{ background: getSourceColor(review.source) }}
              >
                {getSourceIcon(review.source)}
                <span>{review.source}</span>
              </span>
              <span className="review-date">
                {formatDate(review.reviewDate)}
              </span>
            </div>
          </div>
        </div>

        <div className="rating-display">
          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                className={i < review.rating ? 'star filled' : 'star'}
              />
            ))}
          </div>
          <span>{review.rating}.0</span>
        </div>
      </div>

      {review.mediaUrl && review.mediaType !== 'text' && (
        <div className="review-media">
          {review.mediaType === 'image' ? (
            <div className="media-image-container">
              {!imageLoaded && <div className="image-skeleton" />}
              <img
                src={review.mediaUrl}
                alt="Review"
                onLoad={() => setImageLoaded(true)}
                style={{ display: imageLoaded ? 'block' : 'none' }}
              />
            </div>
          ) : (
            <div className="media-video-container">
              <video src={review.mediaUrl} controls />
              <div className="video-badge">
                <FaPlay />
                <span>Video Review</span>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="review-content">
        <h4>{review.productName}</h4>
        <p>{truncateText(review.reviewText)}</p>

        {review.reviewText.length > 150 && (
          <button
            className="read-more-btn"
            onClick={(e) => {
              e.stopPropagation();
              setShowFullText((prev) => !prev);
            }}
          >
            {showFullText ? 'Show less' : 'Read more'}
          </button>
        )}
      </div>

      <AuthenticityBadge review={review} />

      {review.socialMetrics && (
        <div className="social-metrics">
          <div><FaHeart /> {review.socialMetrics.likes}</div>
          <div><FaComment /> {review.socialMetrics.comments}</div>
          <div><FaShare /> {review.socialMetrics.shares}</div>
        </div>
      )}

      <div className="review-footer">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onHelpful(review._id);
          }}
        >
          <FaThumbsUp /> Helpful ({review.helpfulCount})
        </button>

        {review.location && (
          <div className="location">
            <FaMapMarkerAlt /> {review.location}
          </div>
        )}
      </div>

      {review.responseFromBrand && (
        <div className="brand-response">
          <div className="response-header">
            <FaBriefcase />
            <span>Response from Brand</span>
            <span>{formatDate(review.responseFromBrand.date)}</span>
          </div>
          <p>{review.responseFromBrand.text}</p>
        </div>
      )}
    </div>
  );
};

export default ReviewCard;
