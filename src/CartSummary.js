import React, { useContext } from "react";
import { CartContext } from "./CartContext";
import CartItem from "./CartItem";

export const CartSummary = () => {
  const { state } = useContext(CartContext);
  const items = state.items;

  const total = items.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0
  );

  return (
    <div>
      <h2>Cart</h2>
      {items.length === 0 && <p>Your cart is empty</p>}
      {items.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}
      {items.length > 0 && <p>Total: ₹{total.toFixed(2)}</p>}
    </div>
  );
};

export default CartSummary;
