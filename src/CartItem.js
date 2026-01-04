import React, { useContext } from "react";
import { CartContext } from "./CartContext";

 export const CartItem = ({ item }) => {
  const { dispatch } = useContext(CartContext);

  const remove = () => {
    dispatch({ type: "REMOVE_ITEM", payload: { id: item.id } });
  };

  const changeQty = (newQty) => {
    dispatch({
      type: "UPDATE_QUANTITY",
      payload: { id: item.id, quantity: newQty },
    });
  };

  return (
    <div>
      <span>{item.name}</span>
      <span>Qty: {item.quantity}</span>
      <button onClick={() => changeQty(item.quantity - 1)}>-</button>
      <button onClick={() => changeQty(item.quantity + 1)}>+</button>
      <button onClick={remove}>Remove</button>
    </div>
  );
};

export default CartItem;
