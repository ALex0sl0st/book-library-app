import axios from "axios";
import { createBook } from "../../utils/createBook";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { setError } from "./errorSlice";

const initialState = { books: [], isLoadingViaAPI: false };

export const fetchBook = createAsyncThunk(
  "books/fetchBook",
  async (url, { rejectWithValue, dispatch }) => {
    try {
      const { data } = await axios.get(url);
      return data;
    } catch (error) {
      const newErrorMessage = "Error with API";
      dispatch(setError(newErrorMessage));
      return rejectWithValue(newErrorMessage);
    }
  }
);

const booksSlice = createSlice({
  name: "books",
  initialState,
  reducers: {
    addBook: (state, action) => {
      state.books.push(action.payload);
    },

    toggleFavorite: (state, action) => {
      const { payload: id } = action;

      const bookById = state.books.find((book) => book.id === id);

      bookById.isFavorite = !bookById.isFavorite;
    },

    deleteBook: (state, action) => {
      const { payload: id } = action;

      return { ...state, books: state.books.filter((book) => book.id !== id) };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBook.fulfilled, (state, action) => {
        const { payload } = action;

        if (payload.title && payload.author) {
          state.books.push(
            createBook(payload.title, payload.author, false, "API")
          );
        }

        state.isLoadingViaAPI = false;
      })
      .addCase(fetchBook.rejected, (state) => {
        state.isLoadingViaAPI = false;
      })
      .addCase(fetchBook.pending, (state) => {
        state.isLoadingViaAPI = true;
      });
  },
});

export const { addBook, toggleFavorite, deleteBook, setIsLoadingViaAPI } =
  booksSlice.actions;
export const selectBooks = (state) => state.books.books;
export const selectIsLoadingViaAPI = (state) => state.books.isLoadingViaAPI;

export default booksSlice.reducer;
