import { configureStore } from "@reduxjs/toolkit";
import filterReducer from "./slices/filterSlice";
import booksReducer from "./slices/booksSlice";
import errorReducer from "./slices/errorSlice";
import paginationReducer from "./slices/paginationSlice";

const store = configureStore({
  reducer: {
    books: booksReducer,
    filter: filterReducer,
    error: errorReducer,
    pagination: paginationReducer,
  },
});

export default store;
