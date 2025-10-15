import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeItem, updateQuantity } from "./CartSlice";
import "./CartItem.css";

const CartItem = ({ onContinueShopping }) => {
  const cart = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const calculateTotalAmount = () =>
    cart.reduce(
      (total, item) =>
        total + parseFloat(item.cost.replace("$", "")) * item.quantity,
      0
    );

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: Math.max(1, item.quantity - 1) }));
  };

  const handleRemove = (item) => dispatch(removeItem(item.name));

  const calculateTotalCost = (item) =>
    parseFloat(item.cost.replace("$", "")) * item.quantity;

  const handleCheckout = () => alert("Coming soon!");

  return (
    <div className="cart-container">
      <h2>Total Cart Amount: ${calculateTotalAmount().toFixed(2)}</h2>

      {cart.map(item => (
        <div className="cart-item" key={item.name}>
          <img className="cart-item-image" src={item.image} alt={item.name} />
          <div className="cart-item-details">
            <div className="cart-item-name">{item.name}</div>
            <div className="cart-item-cost">{item.cost}</div>
            <div className="cart-item-quantity">
              <button onClick={() => handleDecrement(item)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => handleIncrement(item)}>+</button>
            </div>
            <div>Total: ${calculateTotalCost(item).toFixed(2)}</div>
            <button onClick={() => handleRemove(item)}>Delete</button>
          </div>
        </div>
      ))}

<div className="cart-buttons">
  <button className="continue-shopping-btn" onClick={onContinueShopping}>
    Continue Shopping
  </button>
  <button className="checkout-btn" onClick={handleCheckout}>
    Checkout
  </button>
</div>

    </div>
  );
};

export default CartItem;
