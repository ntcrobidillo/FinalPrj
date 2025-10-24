// src/pages/ShoppingCartPage.jsx
import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import CartItemCard from '../components/CartItemCard';

function ShoppingCartPage() {
  const cartItems = useSelector((state) => state.cart);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalCost = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <>
      <Header />
      <main className="shopping-cart">
        <h2>Your Shopping Cart</h2>

        <div id="cart-items-container" className="cart-items-container">
          {cartItems.length === 0 ? (
            <p id="empty-cart-message" className="empty-cart-message">
              Your cart is empty. <Link to="/products">Start shopping!</Link>
            </p>
          ) : (
            cartItems.map(item => (
              <CartItemCard key={item.id} item={item} />
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div id="cart-summary" className="cart-summary">
            <p>Total Items: <span id="total-cart-items">{totalItems}</span></p>
            <p>Total Cost: $<span id="total-cart-cost">{totalCost.toFixed(2)}</span></p>
            <button className="btn checkout-btn" id="checkout-btn" onClick={() => alert('Coming Soon!')}>Checkout</button>
            <Link to="/products" className="btn continue-shopping-btn">Continue Shopping</Link>
          </div>
        )}
      </main>
    </>
  );
}

export default ShoppingCartPage;