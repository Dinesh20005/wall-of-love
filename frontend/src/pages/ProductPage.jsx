import React from 'react';
import { useParams } from 'react-router-dom';
import WallOfLove from '../components/WallOfLove';
import './ProductPage.css';

const ProductPage = () => {
  const { id } = useParams();

  return (
    <div className="product-page">
      <div className="product-hero">
        <div className="container">
          <div className="product-info">
            <h1>Premium Wireless Headphones</h1>
            <p className="product-description">
              Experience crystal-clear audio with our flagship wireless headphones
            </p>
            <div className="product-actions">
              <button className="btn btn-primary">Add to Cart - $299</button>
              <button className="btn btn-secondary">Learn More</button>
            </div>
          </div>
        </div>
      </div>

      <WallOfLove />
    </div>
  );
};

export default ProductPage;