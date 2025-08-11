import axios from "axios";
import { createBook } from "../../utils/createBook";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const initialState = [];

export const fetchBook = createAsyncThunk("books/fetchBook", async () => {
  const url = "http://localhost:4000/random-book";
  const { data } = await axios.get(url);

  return data;
});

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
  extraReducers: (builder) => {
    builder.addCase(fetchBook.fulfilled, (state, action) => {
      const { payload } = action;

      if (payload.title && payload.author) {
        state.push(createBook(payload.title, payload.author, false, "API"));
      }
    });

    builder.addCase(fetchBook.rejected, (state, action) => {
      console.log(action);
    });
  },
});

export const { addBook, toggleFavorite, deleteBook } = booksSlice.actions;
export const selectBooks = (state) => state.books;

export default booksSlice.reducer;
