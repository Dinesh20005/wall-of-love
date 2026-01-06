import React from 'react';
import '../styles/AuthenticityBadge.css';

const AuthenticityBadge = ({ review }) => {
  const getAuthenticityScore = () => {
    let score = 0;
    
    if (review.purchaseVerified) score += 40;
    if (review.verificationStatus === 'verified') score += 30;
    if (review.mediaUrl) score += 15;
    if (review.reviewText.length > 100) score += 10;
    if (review.helpfulCount > 5) score += 5;
    
    return Math.min(score, 100);
  };

  const score = getAuthenticityScore();
  
  const getScoreLevel = () => {
    if (score >= 80) return { text: 'Highly Authentic', color: '#10b981', icon: '✓✓' };
    if (score >= 60) return { text: 'Verified', color: '#3b82f6', icon: '✓' };
    if (score >= 40) return { text: 'Authentic', color: '#f59e0b', icon: '~' };
    return { text: 'Unverified', color: '#9ca3af', icon: '?' };
  };

  const level = getScoreLevel();

  return (
    <div className="authenticity-badge">
      <div className="authenticity-score" style={{ borderColor: level.color }}>
        <span className="score-value" style={{ color: level.color }}>
          {score}%
        </span>
        <div className="score-progress">
          <div 
            className="score-fill" 
            style={{ width: `${score}%`, background: level.color }}
          ></div>
        </div>
      </div>
      
      <div className="authenticity-details">
        <div className="authenticity-label" style={{ color: level.color }}>
          <span className="auth-icon">{level.icon}</span>
          {level.text}
        </div>
        
        <div className="authenticity-factors">
          {review.purchaseVerified && (
            <div className="factor">
              <span className="factor-icon">🛒</span>
              <span>Verified Purchase</span>
            </div>
          )}
          {review.verificationStatus === 'verified' && (
            <div className="factor">
              <span className="factor-icon">✓</span>
              <span>Identity Verified</span>
            </div>
          )}
          {review.mediaUrl && (
            <div className="factor">
              <span className="factor-icon">📸</span>
              <span>Photo/Video Proof</span>
            </div>
          )}
          {review.helpfulCount > 5 && (
            <div className="factor">
              <span className="factor-icon">👥</span>
              <span>Community Endorsed</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthenticityBadge;