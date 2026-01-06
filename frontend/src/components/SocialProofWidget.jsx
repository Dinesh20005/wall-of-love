import React, { useEffect, useState } from 'react';
import '../styles/SocialProofWidget.css';

const SocialProofWidget = ({ stats }) => {
  const [currentReview, setCurrentReview] = useState(0);
  const [recentActivity, setRecentActivity] = useState([]);

  useEffect(() => {
    // Simulate recent activity
    const activities = [
      { name: 'Sarah M.', action: 'left a 5-star review', time: '2 min ago', location: 'New York, US' },
      { name: 'John D.', action: 'purchased after reading reviews', time: '5 min ago', location: 'London, UK' },
      { name: 'Emily R.', action: 'found 15 reviews helpful', time: '8 min ago', location: 'Toronto, CA' },
      { name: 'Michael B.', action: 'verified their purchase', time: '12 min ago', location: 'Sydney, AU' },
      { name: 'Lisa K.', action: 'left a 5-star review', time: '15 min ago', location: 'Paris, FR' }
    ];
    setRecentActivity(activities);

    const interval = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % activities.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  if (!stats) return null;

  return (
    <div className="social-proof-widget">
      <div className="social-proof-header">
        <div className="live-indicator">
          <span className="pulse-dot"></span>
          <span>Live Activity</span>
        </div>
      </div>

      <div className="activity-feed">
        {recentActivity.map((activity, index) => (
          <div 
            key={index}
            className={`activity-item ${index === currentReview ? 'active' : ''}`}
            style={{ 
              transform: `translateY(${(index - currentReview) * 100}%)`,
              opacity: index === currentReview ? 1 : 0
            }}
          >
            <div className="activity-avatar">
              <img 
                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(activity.name)}&background=random`}
                alt={activity.name}
              />
            </div>
            <div className="activity-content">
              <p className="activity-text">
                <strong>{activity.name}</strong> {activity.action}
              </p>
              <div className="activity-meta">
                <span className="activity-time">{activity.time}</span>
                <span className="activity-location">📍 {activity.location}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="social-proof-stats">
        <div className="stat-item">
          <span className="stat-icon">👥</span>
          <div className="stat-content">
            <span className="stat-value">{stats.totalReviews || 0}</span>
            <span className="stat-label">Happy Customers</span>
          </div>
        </div>

        <div className="stat-item">
          <span className="stat-icon">🔥</span>
          <div className="stat-content">
            <span className="stat-value">98%</span>
            <span className="stat-label">Satisfaction Rate</span>
          </div>
        </div>
      </div>

      <div className="trust-badges">
        <div className="trust-badge">
          <span>✓</span>
          <span>Verified Reviews</span>
        </div>
        <div className="trust-badge">
          <span>🔒</span>
          <span>Secure Platform</span>
        </div>
        <div className="trust-badge">
          <span>🌟</span>
          <span>Top Rated</span>
        </div>
      </div>
    </div>
  );
};

export default SocialProofWidget;