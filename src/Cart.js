import { useContext } from "react";
import { CartContext } from "./CartContext";

export const Cart = () => {
  const { cart, dispatch } = useContext(CartContext);

  return (
    <div>
      <h2>Cart</h2>

      {cart.map(item => (
        <div key={item.id}>
          {item.name} - {item.qty}

          <button
            onClick={() =>
              dispatch({ type: "REMOVE_ITEM", payload: item.id })
            }
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
};

export default Cart;
