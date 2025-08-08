import * as a from "./actionTypes";

const initialState = [];

function booksReducer(state = initialState, action) {
  const { type, payload } = action;

  switch (type) {
    case a.ADD_BOOK:
      return [...state, payload];

    default:
      return state;
  }
}

export default booksReducer;
