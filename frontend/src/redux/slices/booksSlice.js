import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const booksSlice = createSlice({
  name: "books",
  initialState,
  reducers: {
    addBook: (state, action) => {
      state.push(action.payload);
    },

    toggleFavorite: (state, action) => {
      const { payload: id } = action;

      const bookById = state.find((book) => book.id === id);

      bookById.isFavorite = !bookById.isFavorite;
    },

    deleteBook: (state, action) => {
      const { payload: id } = action;

      return state.filter((book) => book.id !== id);
    },
  },
});

export const { addBook, toggleFavorite, deleteBook } = booksSlice.actions;
export const selectBooks = (state) => state.books;

export default booksSlice.reducer;
