import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { reviewsAPI } from '../utils/api';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [formData, setFormData] = useState({
    customerName: '',
    customerImage: '',
    rating: 5,
    reviewText: '',
    productName: '',
    productCategory: '',
    source: 'website',
    mediaType: 'text',
    mediaUrl: '',
    purchaseVerified: false,
    location: '',
    tags: '',
    sentiment: 'positive'
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const submitData = {
        ...formData,
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(Boolean),
        rating: parseInt(formData.rating),
        socialMetrics: {
          likes: Math.floor(Math.random() * 100),
          comments: Math.floor(Math.random() * 50),
          shares: Math.floor(Math.random() * 30)
        }
      };

      await reviewsAPI.create(submitData);
      setMessage('Review added successfully!');
      
      // Reset form
      setFormData({
        customerName: '',
        customerImage: '',
        rating: 5,
        reviewText: '',
        productName: '',
        productCategory: '',
        source: 'website',
        mediaType: 'text',
        mediaUrl: '',
        purchaseVerified: false,
        location: '',
        tags: '',
        sentiment: 'positive'
      });

      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Error adding review. Please try again.');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateSampleReviews = async () => {
    setLoading(true);
    const sampleReviews = [
      {
        customerName: 'Sarah Johnson',
        customerImage: 'https://ui-avatars.com/api/?name=Sarah+Johnson&background=random',
        rating: 5,
        reviewText: 'Absolutely love this product! The quality exceeded my expectations and the customer service was outstanding. I\'ve recommended it to all my friends and family. The attention to detail is remarkable.',
        productName: 'Premium Wireless Headphones',
        productCategory: 'Electronics',
        source: 'instagram',
        mediaType: 'image',
        mediaUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
        purchaseVerified: true,
        location: 'New York, US',
        tags: ['quality', 'comfortable', 'great-sound'],
        sentiment: 'positive',
        socialMetrics: { likes: 156, comments: 23, shares: 45 }
      },
      {
        customerName: 'Michael Chen',
        customerImage: 'https://ui-avatars.com/api/?name=Michael+Chen&background=random',
        rating: 5,
        reviewText: 'Best purchase I\'ve made this year! The build quality is phenomenal and it looks even better in person. Shipping was super fast too. Highly recommend!',
        productName: 'Smart Watch Pro',
        productCategory: 'Wearables',
        source: 'twitter',
        mediaType: 'text',
        purchaseVerified: true,
        location: 'San Francisco, US',
        tags: ['fast-shipping', 'premium', 'worth-it'],
        sentiment: 'positive',
        socialMetrics: { likes: 89, comments: 12, shares: 28 }
      },
      {
        customerName: 'Emily Rodriguez',
        customerImage: 'https://ui-avatars.com/api/?name=Emily+Rodriguez&background=random',
        rating: 4,
        reviewText: 'Really good product overall. Minor issue with the setup but customer support helped me resolve it quickly. The features are amazing and it\'s very user-friendly.',
        productName: 'Fitness Tracker Band',
        productCategory: 'Fitness',
        source: 'youtube',
        mediaType: 'video',
        mediaUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        purchaseVerified: true,
        location: 'London, UK',
        tags: ['fitness', 'tracking', 'user-friendly'],
        sentiment: 'positive',
        socialMetrics: { likes: 234, comments: 45, shares: 67 }
      },
      {
        customerName: 'David Kim',
        customerImage: 'https://ui-avatars.com/api/?name=David+Kim&background=random',
        rating: 5,
        reviewText: 'Incredible value for money! I was skeptical at first but this has become my most-used device. The battery life is insane and the design is sleek. Can\'t imagine my life without it now.',
        productName: 'Portable Speaker',
        productCategory: 'Audio',
        source: 'google',
        mediaType: 'text',
        purchaseVerified: true,
        location: 'Toronto, CA',
        tags: ['value', 'battery-life', 'portable'],
        sentiment: 'positive',
        socialMetrics: { likes: 112, comments: 18, shares: 34 }
      },
      {
        customerName: 'Lisa Anderson',
        customerImage: 'https://ui-avatars.com/api/?name=Lisa+Anderson&background=random',
        rating: 5,
        reviewText: 'This is exactly what I was looking for! Perfect for my daily commute and the noise cancellation is top-notch. Great investment!',
        productName: 'Noise Cancelling Earbuds',
        productCategory: 'Audio',
        source: 'facebook',
        mediaType: 'image',
        mediaUrl: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800',
        purchaseVerified: true,
        location: 'Sydney, AU',
        tags: ['noise-cancelling', 'commute', 'premium'],
        sentiment: 'positive',
        socialMetrics: { likes: 178, comments: 29, shares: 52 }
      },
      {
        customerName: 'James Wilson',
        customerImage: 'https://ui-avatars.com/api/?name=James+Wilson&background=random',
        rating: 4,
        reviewText: 'Very satisfied with this purchase. The quality is excellent and it arrived earlier than expected. Only minor complaint is the packaging could be more eco-friendly.',
        productName: 'Laptop Stand',
        productCategory: 'Accessories',
        source: 'website',
        mediaType: 'text',
        purchaseVerified: true,
        location: 'Berlin, DE',
        tags: ['quality', 'fast-delivery', 'ergonomic'],
        sentiment: 'positive',
        socialMetrics: { likes: 67, comments: 8, shares: 15 }
      },
      {
        customerName: 'Maria Garcia',
        customerImage: 'https://ui-avatars.com/api/?name=Maria+Garcia&background=random',
        rating: 5,
        reviewText: 'Wow! Just wow! This product has changed my daily routine completely. The attention to detail is amazing and it\'s so easy to use. Best customer experience ever!',
        productName: 'Smart Home Hub',
        productCategory: 'Smart Home',
        source: 'instagram',
        mediaType: 'image',
        mediaUrl: 'https://images.unsplash.com/photo-1558089687-e5e93b61b5a7?w=800',
        purchaseVerified: true,
        location: 'Madrid, ES',
        tags: ['smart-home', 'easy-setup', 'innovative'],
        sentiment: 'positive',
        socialMetrics: { likes: 245, comments: 56, shares: 89 }
      },
      {
        customerName: 'Alex Thompson',
        customerImage: 'https://ui-avatars.com/api/?name=Alex+Thompson&background=random',
        rating: 5,
        reviewText: 'Fantastic product! I\'ve been using it for a month now and it still feels brand new. The durability is impressive and it handles everything I throw at it.',
        productName: 'Gaming Mouse',
        productCategory: 'Gaming',
        source: 'twitter',
        mediaType: 'text',
        purchaseVerified: true,
        location: 'Austin, US',
        tags: ['gaming', 'durable', 'responsive'],
        sentiment: 'positive',
        socialMetrics: { likes: 134, comments: 27, shares: 41 }
      }
    ];

    try {
      for (const review of sampleReviews) {
        await reviewsAPI.create(review);
      }
      setMessage(`Successfully added ${sampleReviews.length} sample reviews!`);
    } catch (error) {
      setMessage('Error generating sample reviews.');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-dashboard">
      <nav className="admin-nav">
        <div className="container">
          <div className="nav-content">
            <Link to="/" className="nav-brand">
              <span>💖</span>
              <span>Wall of Love Admin</span>
            </Link>
            <Link to="/" className="btn btn-secondary">
              Back to Wall
            </Link>
          </div>
        </div>
      </nav>

      <div className="admin-content">
        <div className="container">
          <div className="admin-header">
            <h1>Add New Review</h1>
            <button 
              className="btn btn-primary"
              onClick={generateSampleReviews}
              disabled={loading}
            >
              Generate Sample Reviews
            </button>
          </div>

          {message && (
            <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
              {message}
            </div>
          )}

          <form className="review-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label>Customer Name *</label>
                <input
                  type="text"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                />
              </div>

              <div className="form-group">
                <label>Customer Image URL</label>
                <input
                  type="url"
                  name="customerImage"
                  value={formData.customerImage}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div className="form-group">
                <label>Rating *</label>
                <select
                  name="rating"
                  value={formData.rating}
                  onChange={handleChange}
                  required
                >
                  <option value={5}>5 Stars</option>
                  <option value={4}>4 Stars</option>
                  <option value={3}>3 Stars</option>
                  <option value={2}>2 Stars</option>
                  <option value={1}>1 Star</option>
                </select>
              </div>

              <div className="form-group">
                <label>Source *</label>
                <select
                  name="source"
                  value={formData.source}
                  onChange={handleChange}
                  required
                >
                  <option value="instagram">Instagram</option>
                  <option value="twitter">Twitter</option>
                  <option value="facebook">Facebook</option>
                  <option value="youtube">YouTube</option>
                  <option value="google">Google</option>
                  <option value="website">Website</option>
                  <option value="tiktok">TikTok</option>
                </select>
              </div>

              <div className="form-group full-width">
                <label>Review Text *</label>
                <textarea
                  name="reviewText"
                  value={formData.reviewText}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Write the review here..."
                />
              </div>

              <div className="form-group">
                <label>Product Name *</label>
                <input
                  type="text"
                  name="productName"
                  value={formData.productName}
                  onChange={handleChange}
                  required
                  placeholder="Premium Wireless Headphones"
                />
              </div>

              <div className="form-group">
                <label>Product Category *</label>
                <input
                  type="text"
                  name="productCategory"
                  value={formData.productCategory}
                  onChange={handleChange}
                  required
                  placeholder="Electronics"
                />
              </div>

              <div className="form-group">
                <label>Media Type</label>
                <select
                  name="mediaType"
                  value={formData.mediaType}
                  onChange={handleChange}
                >
                  <option value="text">Text Only</option>
                  <option value="image">Image</option>
                  <option value="video">Video</option>
                </select>
              </div>

              <div className="form-group">
                <label>Media URL</label>
                <input
                  type="url"
                  name="mediaUrl"
                  value={formData.mediaUrl}
                  onChange={handleChange}
                  placeholder="https://example.com/media.jpg"
                />
              </div>

              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="New York, US"
                />
              </div>

              <div className="form-group">
                <label>Tags (comma-separated)</label>
                <input
                  type="text"
                  name="tags"
                  value={formData.tags}
                  onChange={handleChange}
                  placeholder="quality, fast-shipping, recommended"
                />
              </div>

              <div className="form-group">
                <label>Sentiment</label>
                <select
                  name="sentiment"
                  value={formData.sentiment}
                  onChange={handleChange}
                >
                  <option value="positive">Positive</option>
                  <option value="neutral">Neutral</option>
                  <option value="negative">Negative</option>
                </select>
              </div>

              <div className="form-group checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    name="purchaseVerified"
                    checked={formData.purchaseVerified}
                    onChange={handleChange}
                  />
                  <span>Verified Purchase</span>
                </label>
              </div>
            </div>

            <div className="form-actions">
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? 'Adding Review...' : 'Add Review'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;