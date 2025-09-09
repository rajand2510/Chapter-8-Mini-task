export const ADD_TO_CART = "ADD_TO_CART";
export const REMOVE_FROM_CART = "REMOVE_FROM_CART";
export const INCREMENT_QTY = "INCREMENT_QTY";
export const DECREMENT_QTY = "DECREMENT_QTY";
export const CLEAR_CART = "CLEAR_CART";


export const addToCart = (product) => ({ type: ADD_TO_CART, payload: product });
export const removeFromCart = (id) => ({ type: REMOVE_FROM_CART, payload: id });
export const incrementQty = (id) => ({ type: INCREMENT_QTY, payload: id });
export const decrementQty = (id) => ({ type: DECREMENT_QTY, payload: id });
export const clearCart = () => ({ type: CLEAR_CART });