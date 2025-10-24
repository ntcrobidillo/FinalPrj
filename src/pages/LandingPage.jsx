// src/pages/LandingPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';

function LandingPage() {
  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1>Paradise Nursery</h1>
        <p>Welcome to Paradise Nursery, your go-to destination for bringing the beauty of nature into your home. We offer a curated selection of healthy, vibrant houseplants to purify your air, brighten your spaces, and bring a touch of tranquility to your everyday life. Explore our collection and find your perfect plant companion today!</p>
        <Link to="/products" className="btn">Get Started</Link>
      </div>
    </div>
  );
}

export default LandingPage;