import React from 'react';
import { Link } from 'react-router-dom';
import WallOfLove from '../components/WallOfLove';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <nav className="navbar">
        <div className="container">
          <div className="nav-content">
            <div className="nav-brand">
              <span className="brand-logo">💖</span>
              <span className="brand-name">Wall of Love</span>
            </div>
            <div className="nav-links">
              <Link to="/" className="nav-link active">Home</Link>
              <Link to="/admin" className="nav-link">Admin</Link>
            </div>
          </div>
        </div>
      </nav>

      <WallOfLove />

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Wall of Love</h3>
              <p>Authentic social proof aggregation platform</p>
            </div>
            <div className="footer-section">
              <h4>Features</h4>
              <ul>
                <li>Multi-source Reviews</li>
                <li>Authenticity Verification</li>
                <li>Smart Filtering</li>
                <li>Real-time Updates</li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Sources</h4>
              <ul>
                <li>Instagram</li>
                <li>Twitter</li>
                <li>YouTube</li>
                <li>Google Reviews</li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Trust & Safety</h4>
              <ul>
                <li>Verified Purchases</li>
                <li>Identity Verification</li>
                <li>Community Moderation</li>
                <li>Secure Platform</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 Wall of Love. Built with ❤️ for authentic connections.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;