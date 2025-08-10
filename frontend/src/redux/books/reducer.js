import * as a from "./actionTypes";

const initialState = [];

function booksReducer(state = initialState, action) {
  const { type, payload } = action;

  switch (type) {
    case a.ADD_BOOK:
      return [...state, payload];

    case a.TOGGLE_FAVORITE:
      return state.map((book) =>
        book.id === payload ? { ...book, isFavorite: !book.isFavorite } : book
      );

    case a.DELETE_BOOK:
      return state.filter((book) => book.id !== payload);

    default:
      return state;
  }
}

export default booksReducer;
