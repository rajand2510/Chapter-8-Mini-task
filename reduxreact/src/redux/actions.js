// Counter actions
export const INCREMENT = "INCREMENT";
export const DECREMENT = "DECREMENT";
export const RESET = "RESET";

// History actions
export const SET_PAGE = "SET_PAGE";

export const increment = () => ({ type: INCREMENT });
export const decrement = () => ({ type: DECREMENT });
export const reset = () => ({ type: RESET });
export const setPage = (page) => ({ type: SET_PAGE, payload: page });
