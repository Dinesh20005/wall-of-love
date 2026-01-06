import React from 'react';
import '../styles/TrustScore.css';

const TrustScore = ({ stats }) => {
  if (!stats) return null;

  const calculateTrustScore = () => {
    const avgRating = parseFloat(stats.averageRating);
    const verificationRate = parseFloat(stats.verificationRate);
    
    // Weighted calculation: 60% rating, 40% verification
    const score = (avgRating / 5) * 60 + (verificationRate / 100) * 40;
    return Math.round(score);
  };

  const trustScore = calculateTrustScore();

  const getTrustLevel = () => {
    if (trustScore >= 90) return { text: 'Exceptional', color: '#10b981', emoji: '🏆' };
    if (trustScore >= 80) return { text: 'Excellent', color: '#059669', emoji: '⭐' };
    if (trustScore >= 70) return { text: 'Very Good', color: '#3b82f6', emoji: '👍' };
    if (trustScore >= 60) return { text: 'Good', color: '#f59e0b', emoji: '✓' };
    return { text: 'Fair', color: '#ef4444', emoji: '~' };
  };

  const level = getTrustLevel();

  return (
    <div className="trust-score-widget">
      <div className="trust-score-header">
        <h2>Customer Trust Score</h2>
        <p>Based on {stats.totalReviews} verified reviews</p>
      </div>

      <div className="trust-score-main">
        <div className="score-circle" style={{ borderColor: level.color }}>
          <div className="score-inner">
            <span className="score-emoji">{level.emoji}</span>
            <span className="score-number">{trustScore}</span>
            <span className="score-max">/100</span>
          </div>
          <svg className="score-progress-ring" width="180" height="180">
            <circle
              cx="90"
              cy="90"
              r="80"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="12"
            />
            <circle
              cx="90"
              cy="90"
              r="80"
              fill="none"
              stroke={level.color}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={`${(trustScore / 100) * 502.4} 502.4`}
              transform="rotate(-90 90 90)"
              style={{ transition: 'stroke-dasharray 1s ease-out' }}
            />
          </svg>
        </div>

        <div className="trust-level" style={{ color: level.color }}>
          <span className="level-badge">{level.text}</span>
          <span className="level-description">Trust Rating</span>
        </div>
      </div>

      <div className="trust-metrics">
        <div className="trust-metric">
          <div className="metric-icon">⭐</div>
          <div className="metric-content">
            <div className="metric-label">Average Rating</div>
            <div className="metric-value">{stats.averageRating}/5.0</div>
          </div>
        </div>

        <div className="trust-metric">
          <div className="metric-icon">✓</div>
          <div className="metric-content">
            <div className="metric-label">Verified Reviews</div>
            <div className="metric-value">{stats.verificationRate}%</div>
          </div>
        </div>

        <div className="trust-metric">
          <div className="metric-icon">💬</div>
          <div className="metric-content">
            <div className="metric-label">Total Reviews</div>
            <div className="metric-value">{stats.totalReviews.toLocaleString()}</div>
          </div>
        </div>
      </div>

      <div className="rating-breakdown">
        <h3>Rating Distribution</h3>
        <div className="rating-bars">
          {stats.ratingDistribution?.map((rating) => {
            const percentage = (rating.count / stats.totalReviews) * 100;
            return (
              <div key={rating._id} className="rating-bar-row">
                <span className="rating-stars">
                  {'⭐'.repeat(rating._id)}
                </span>
                <div className="rating-bar">
                  <div 
                    className="rating-bar-fill" 
                    style={{ 
                      width: `${percentage}%`,
                      background: `hsl(${(rating._id / 5) * 120}, 70%, 50%)`
                    }}
                  ></div>
                </div>
                <span className="rating-count">{rating.count}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TrustScore;