import React, { useContext } from "react";
import { CartContext } from "./CartContext";

 export const AddToCartButton = ({ product }) => {
  const { dispatch } = useContext(CartContext);

  const add = () => {
    dispatch({
      type: "ADD_ITEM",
      payload: { ...product, quantity: 1 }, // or desired qty
    });
  };

  return <button onClick={add}>Add to cart</button>;
};

export default AddToCartButton;
