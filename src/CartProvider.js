// import { useReducer } from "react";
// import { CartContext } from "./CartContext";
// import { cartReducer } from "./cartReducer";

// const CartProvider = ({ children }) => {
//   const [cart, dispatch] = useReducer(cartReducer, []);

//   return (
//     <CartContext.Provider value={{ cart, dispatch }}>
//       {children}
//     </CartContext.Provider>
//   );
// };

// export default CartProvider;

import React, { useReducer } from "react";
import { CartContext } from "./CartContext";

// Initial state: empty cart (array of items)
const initialState = {
  items: [], // each item: { id, name, price, quantity, ... }
};

// Reducer function: handles actions add, remove, update quantity
function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const item = action.payload;
      const existing = state.items.find((i) => i.id === item.id);

      if (existing) {
        // If item already in cart, increase quantity
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === item.id
              ? { ...i, quantity: i.quantity + item.quantity }
              : i
          ),
        };
      } else {
        // New item
        return {
          ...state,
          items: [...state.items, { ...item }],
        };
      }
    }

    case "REMOVE_ITEM": {
      const id = action.payload.id;
      return {
        ...state,
        items: state.items.filter((i) => i.id !== id),
      };
    }

    case "UPDATE_QUANTITY": {
      const { id, quantity } = action.payload;
      // If quantity is zero or negative, remove item
      if (quantity <= 0) {
        return {
          ...state,
          items: state.items.filter((i) => i.id !== id),
        };
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === id ? { ...i, quantity } : i
        ),
      };
    }

    case "CLEAR_CART": {
      return initialState;
    }

    default:
      throw new Error(`Unknown action type: ${action.type}`);
  }
}

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Expose both state and dispatch so components can read + update
  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};
