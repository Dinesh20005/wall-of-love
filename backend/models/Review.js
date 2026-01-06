import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  customerName: {
    type: String,
    required: true
  },
  customerImage: {
    type: String,
    default: 'https://ui-avatars.com/api/?name=User'
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  reviewText: {
    type: String,
    required: true
  },
  productName: {
    type: String,
    required: true
  },
  productCategory: {
    type: String,
    required: true
  },
  source: {
    type: String,
    enum: ['instagram', 'twitter', 'facebook', 'google', 'website', 'youtube', 'tiktok'],
    required: true
  },
  mediaType: {
    type: String,
    enum: ['text', 'image', 'video'],
    default: 'text'
  },
  mediaUrl: {
    type: String
  },
  verificationStatus: {
    type: String,
    enum: ['verified', 'pending', 'unverified'],
    default: 'pending'
  },
  purchaseVerified: {
    type: Boolean,
    default: false
  },
  helpfulCount: {
    type: Number,
    default: 0
  },
  location: {
    type: String
  },
  reviewDate: {
    type: Date,
    default: Date.now
  },
  sentiment: {
    type: String,
    enum: ['positive', 'neutral', 'negative'],
    default: 'positive'
  },
  tags: [{
    type: String
  }],
  featured: {
    type: Boolean,
    default: false
  },
  responseFromBrand: {
    text: String,
    date: Date
  },
  viewCount: {
    type: Number,
    default: 0
  },
  socialMetrics: {
    likes: { type: Number, default: 0 },
    shares: { type: Number, default: 0 },
    comments: { type: Number, default: 0 }
  }
}, {
  timestamps: true
});

// Indexes for better query performance
reviewSchema.index({ rating: -1 });
reviewSchema.index({ source: 1 });
reviewSchema.index({ productCategory: 1 });
reviewSchema.index({ featured: -1, createdAt: -1 });

export default mongoose.model('Review', reviewSchema);