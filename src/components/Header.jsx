// src/components/Header.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Header() {
  const cartItems = useSelector((state) => state.cart);
  const totalItemsInCart = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="main-header">
      <div className="header-left">
        <Link to="/" className="logo-link">
          <img src="/images/logo.png" alt="Paradise Nursery Logo" className="logo" />
          <h1>Paradise Nursery</h1>
        </Link>
        <p className="tagline">Bringing Nature Indoors</p>
      </div>
      <div className="header-right">
        <Link to="/cart" className="cart-icon-link">
          <img src="/images/cart-icon.png" alt="Shopping Cart" className="cart-icon" />
          <span id="cart-item-count" className="cart-item-count">{totalItemsInCart}</span>
        </Link>
      </div>
    </header>
  );
}

export default Header;