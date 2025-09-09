import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  INCREMENT_QTY,
  DECREMENT_QTY,
  CLEAR_CART,
} from "../actions/cartActions";

const getInitialCart = () => {
  try {
    const raw = localStorage.getItem("cart");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const initialState = {
  items: getInitialCart(), // [{id, title, price, image, qty}]
};

const save = (items) => {
  try {
    localStorage.setItem("cart", JSON.stringify(items));
  } catch {}
};

const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TO_CART: {
      const exists = state.items.find((i) => i.id === action.payload.id);
      const items = exists
        ? state.items.map((i) =>
            i.id === exists.id ? { ...i, qty: i.qty + 1 } : i
          )
        : [...state.items, { ...action.payload, qty: 1 }];
      save(items);
      return { ...state, items };
    }
    case REMOVE_FROM_CART: {
      const items = state.items.filter((i) => i.id !== action.payload);
      save(items);
      return { ...state, items };
    }
    case INCREMENT_QTY: {
      const items = state.items.map((i) =>
        i.id === action.payload ? { ...i, qty: i.qty + 1 } : i
      );
      save(items);
      return { ...state, items };
    }
    case DECREMENT_QTY: {
      const items = state.items
        .map((i) => (i.id === action.payload ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0);
      save(items);
      return { ...state, items };
    }
    case CLEAR_CART: {
      save([]);
      return { ...state, items: [] };
    }
    default:
      return state;
  }
};

export default cartReducer;
