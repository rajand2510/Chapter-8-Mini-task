//action
const newBooking = (name,amount) => {
  return {
    type: "NEW_BOOKING",
    payload: {
      name,
      amount,
    },
  };
};

const cancleBooking = (name,refundAmount) => {
  return {
    type: "CANCLE_BOOKING",
    payload: {
      name,
      refundAmount,
    },
  };
};

//reducer
const reservationHistory = (oldReservationList = [], action) => {
  if ((action.type === "NEW_BOOKING")) {
    return [...oldReservationList, action.payload];
  } else if (action.type === "CANCLE_BOOKING") {
    return oldReservationList.filter((record) => {
      return record !== action.payload.name;
    });
  }
  return oldReservationList;
};

const cancllationHistory = (oldcancllationList = [], action) => {
  if ((action.type === "CANCLE_BOOKING")) {
    return [...oldcancllationList, action.payload];
  }
  return oldcancllationList;
};

const accounting = (totalAmount = 100, action) => {
  if (action.type === "NEW_BOOKING") {
    return totalAmount + action.payload.amount;
  } else if (action.type === "CANCLE_BOOKING") {
    return totalAmount - action.payload.refundAmount;
  }
  return totalAmount    ;
};

//Redux Store
console.log(Redux);

const { createStore, combineReducers } = Redux;

const railwayCentralStore = combineReducers({
  accounting: accounting,
  reservationHistory: reservationHistory,
  cancllationHistory: cancllationHistory,
});

const store = createStore(railwayCentralStore);

const action = newBooking("Dipesh", 20);
store.dispatch(newBooking("Alex",60));
store.dispatch(newBooking("Amit",50));
// store.dispatch(cancleBooking("Dipesh",10));
// store.dispatch(action);

console.log(store.getState());
