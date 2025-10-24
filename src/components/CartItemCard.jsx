// src/components/CartItemCard.jsx
import React from 'react';
import { useDispatch } from 'react-redux';
import { updateQuantity, removeItem } from '../features/cart/cartSlice';

function CartItemCard({ item }) {
  const dispatch = useDispatch();
  const subtotal = (item.price * item.quantity).toFixed(2);

  const handleIncrease = () => {
    dispatch(updateQuantity({ id: item.id, change: 1 }));
  };

  const handleDecrease = () => {
    dispatch(updateQuantity({ id: item.id, change: -1 }));
  };

  const handleDelete = () => {
    dispatch(removeItem(item.id));
  };

  return (
    <div className="cart-item-card">
      <img src={item.image} alt={item.name} />
      <div className="cart-item-details">
        <h4>{item.name}</h4>
        <p className="unit-price">Unit Price: ${item.price.toFixed(2)}</p>
      </div>
      <div className="cart-item-quantity">
        <button className="decrease-quantity-btn" onClick={handleDecrease}>-</button>
        <span>{item.quantity}</span>
        <button className="increase-quantity-btn" onClick={handleIncrease}>+</button>
      </div>
      <div className="cart-item-subtotal">${subtotal}</div>
      <button className="remove-item-btn" onClick={handleDelete}>Delete</button>
    </div>
  );
}

export default CartItemCard;