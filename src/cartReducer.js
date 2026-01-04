export const cartReducer = (state, action) => {
  switch (action.type) {

    case "ADD_ITEM":
      return [...state, action.payload];

    case "REMOVE_ITEM":
      return state.filter(item => item.id !== action.payload);

    case "UPDATE_QTY":
      return state.map(item =>
        item.id === action.payload.id
          ? { ...item, qty: action.payload.qty }
          : item
      );

    default:
      return state;
  }
};
