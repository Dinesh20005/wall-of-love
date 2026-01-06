import React, { useEffect } from 'react';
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
  FaEye
} from 'react-icons/fa';
import { FaTiktok } from 'react-icons/fa6';
import '../styles/ReviewModal.css';

const ReviewModal = ({ review, onClose, onHelpful }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!review) return null;

  const getSourceIcon = (source) => {
    const icons = {
      instagram: <FaInstagram />,
      twitter: <FaTwitter />,
      facebook: <FaFacebook />,
      youtube: <FaYoutube />,
      google: <FaGoogle />,
      website: <FaGlobe />,
      tiktok: <FaTiktok />
    };
    return icons[source] || <FaGlobe />;
  };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        <div className="modal-header">
          <div className="modal-reviewer">
            <img
              src={review.customerImage}
              alt={review.customerName}
              onError={(e) => {
                e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  review.customerName
                )}&background=random`;
              }}
            />
            <div className="modal-reviewer-info">
              <h2>{review.customerName}</h2>
              <div className="modal-meta">
                <span className="modal-source">
                  {getSourceIcon(review.source)} {review.source}
                </span>
                <span className="modal-date">
                  {formatDate(review.reviewDate)}
                </span>
                {review.location && (
                  <span className="modal-location">
                    <FaMapMarkerAlt /> {review.location}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="modal-rating">
            <div className="modal-stars">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  className={i < review.rating ? 'star filled' : 'star'}
                />
              ))}
            </div>
            <span className="modal-rating-number">{review.rating}.0</span>
          </div>
        </div>

        {review.mediaUrl && (
          <div className="modal-media">
            {review.mediaType === 'image' ? (
              <img src={review.mediaUrl} alt="Review media" />
            ) : (
              <video src={review.mediaUrl} controls />
            )}
          </div>
        )}

        <div className="modal-body">
          <h3 className="modal-product">{review.productName}</h3>
          <p className="modal-review-text">{review.reviewText}</p>

          {review.tags?.length > 0 && (
            <div className="modal-tags">
              {review.tags.map((tag, index) => (
                <span key={index} className="modal-tag">
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <AuthenticityBadge review={review} />

          {review.socialMetrics && (
            <div className="modal-social-metrics">
              <h4>Social Engagement</h4>
              <div className="modal-metrics-grid">
                <div className="modal-metric">
                  <FaHeart />
                  <div>
                    <div className="metric-value">{review.socialMetrics.likes}</div>
                    <div className="metric-label">Likes</div>
                  </div>
                </div>
                <div className="modal-metric">
                  <FaComment />
                  <div>
                    <div className="metric-value">{review.socialMetrics.comments}</div>
                    <div className="metric-label">Comments</div>
                  </div>
                </div>
                <div className="modal-metric">
                  <FaShare />
                  <div>
                    <div className="metric-value">{review.socialMetrics.shares}</div>
                    <div className="metric-label">Shares</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {review.responseFromBrand && (
            <div className="modal-brand-response">
              <div className="response-header">
                <FaBriefcase />
                <span>Response from Brand</span>
                <span>{formatDate(review.responseFromBrand.date)}</span>
              </div>
              <p>{review.responseFromBrand.text}</p>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button
            className="modal-helpful-btn"
            onClick={() => {
              onHelpful(review._id);
              onClose();
            }}
          >
            <FaThumbsUp /> Mark as Helpful ({review.helpfulCount})
          </button>

          <div className="modal-views">
            <FaEye /> {review.viewCount} views
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewModal;
