import { useContext } from "react";
import { CartContext } from "./CartContext";

export const Product = () => {
  const { dispatch } = useContext(CartContext);

  const addToCart = () => {
    dispatch({
      type: "ADD_ITEM",
      payload: { id: 1, name: "Shoes", price: 100, qty: 1 }
    });
  };

  return <button onClick={addToCart}>Add to Cart</button>;
};

export default Product;
