import React from 'react';
import {
  FaGlobe,
  FaInstagram,
  FaTwitter,
  FaFacebook,
  FaYoutube,
  FaGoogle,
  FaLink
} from 'react-icons/fa';
import '../styles/FilterBar.css';

const FilterBar = ({ filters, setFilters, stats }) => {
  const sources = [
    { id: 'all', name: 'All Sources', icon: <FaGlobe /> },
    { id: 'instagram', name: 'Instagram', icon: <FaInstagram /> },
    { id: 'twitter', name: 'Twitter', icon: <FaTwitter /> },
    { id: 'facebook', name: 'Facebook', icon: <FaFacebook /> },
    { id: 'youtube', name: 'YouTube', icon: <FaYoutube /> },
    { id: 'google', name: 'Google', icon: <FaGoogle /> },
    { id: 'website', name: 'Website', icon: <FaLink /> }
  ];

  const mediaTypes = [
    { id: 'all', name: 'All Media' },
    { id: 'text', name: 'Text' },
    { id: 'image', name: 'Images' },
    { id: 'video', name: 'Videos' }
  ];

  const sortOptions = [
    { id: 'recent', name: 'Most Recent' },
    { id: 'rating', name: 'Highest Rated' },
    { id: 'helpful', name: 'Most Helpful' },
    { id: 'popular', name: 'Most Popular' }
  ];

  return (
    <div className="filter-bar">
      <div className="filter-section">
        <div className="filter-header">
          <h3>Filter Reviews</h3>
          <button
            className="reset-btn"
            onClick={() =>
              setFilters({
                source: 'all',
                mediaType: 'all',
                rating: '',
                verified: false,
                sort: 'recent'
              })
            }
          >
            Reset All
          </button>
        </div>

        {/* Source Filter */}
        <div className="filter-group">
          <label>Source Platform</label>
          <div className="source-pills">
            {sources.map(source => (
              <button
                key={source.id}
                className={`source-pill ${
                  filters.source === source.id ? 'active' : ''
                }`}
                onClick={() =>
                  setFilters({ ...filters, source: source.id })
                }
              >
                <span className="source-icon">{source.icon}</span>
                <span>{source.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Media Type Filter */}
        <div className="filter-group">
          <label>Media Type</label>
          <div className="media-type-buttons">
            {mediaTypes.map(type => (
              <button
                key={type.id}
                className={`media-btn ${
                  filters.mediaType === type.id ? 'active' : ''
                }`}
                onClick={() =>
                  setFilters({ ...filters, mediaType: type.id })
                }
              >
                {type.name}
              </button>
            ))}
          </div>
        </div>

        {/* Rating Filter */}
        <div className="filter-group">
          <label>Minimum Rating</label>
          <div className="rating-filter">
            {[5, 4, 3].map(rating => (
              <button
                key={rating}
                className={`rating-btn ${
                  filters.rating === rating.toString() ? 'active' : ''
                }`}
                onClick={() =>
                  setFilters({
                    ...filters,
                    rating: rating.toString()
                  })
                }
              >
                <span className="stars">{'⭐'.repeat(rating)}</span>
                <span>{rating}+ Stars</span>
              </button>
            ))}
          </div>
        </div>

        {/* Verified Filter */}
        <div className="filter-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={filters.verified}
              onChange={e =>
                setFilters({
                  ...filters,
                  verified: e.target.checked
                })
              }
            />
            <span>Verified Purchases Only</span>
            {stats && (
              <span className="verified-count">
                ({stats.verifiedReviews} verified)
              </span>
            )}
          </label>
        </div>

        {/* Sort Options */}
        <div className="filter-group">
          <label>Sort By</label>
          <select
            className="sort-select"
            value={filters.sort}
            onChange={e =>
              setFilters({ ...filters, sort: e.target.value })
            }
          >
            {sortOptions.map(option => (
              <option key={option.id} value={option.id}>
                {option.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
