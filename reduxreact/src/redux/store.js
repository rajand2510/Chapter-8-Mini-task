import { createStore } from "redux";
import counterReducer from "./counterReducer";

// Enable Redux DevTools if present in browser
const store = createStore(
  counterReducer,
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

store.subscribe(() => {
  console.log("State updated:", store.getState());
});

export default store;
