import { INCREMENT, DECREMENT, RESET, SET_PAGE } from "./actions";

const initialState = {
  count: 0,
  history: {
    values: [0],   // initial count in history
    page: 1,
    perPage: 5
  }
};

export default function counterReducer(state = initialState, action) {
  switch (action.type) {
    case INCREMENT: {
      const newCount = state.count + 1;
      return {
        ...state,
        count: newCount,
        history: {
          ...state.history,
          values: [...state.history.values, newCount] // append to history
        }
      };
    }
    case DECREMENT: {
      const newCount = state.count - 1;
      return {
        ...state,
        count: newCount,
        history: {
          ...state.history,
          values: [...state.history.values, newCount]
        }
      };
    }
    case RESET: {
      return {
        ...state,
        count: 0,
        history: {
          ...state.history,
          values: [...state.history.values, 0]
        }
      };
    }
    case SET_PAGE:
      return {
        ...state,
        history: { ...state.history, page: action.payload }
      };
    default:
      return state;
  }
}
