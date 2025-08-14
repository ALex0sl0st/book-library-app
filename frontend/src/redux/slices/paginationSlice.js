import { createSlice } from "@reduxjs/toolkit";
import {
  getMaxPageNumber,
  getNormalizedPage,
} from "../../utils/paginationHelpers";

const initialState = { books: { currentPage: 1, elementsPerPage: 5 } };

const paginationSlice = createSlice({
  name: "pagination",
  initialState,
  reducers: {
    setPage: (state, action) => {
      const { paginatorName, elementsAmount, pageNumber } = action.payload;
      const paginator = state[paginatorName];

      paginator.currentPage = getNormalizedPage(
        pageNumber,
        paginator.elementsPerPage,
        elementsAmount
      );
    },
    setLastPage: (state, action) => {
      const { paginatorName, elementsAmount } = action.payload;
      const paginator = state[paginatorName];

      paginator.currentPage = getMaxPageNumber(
        paginator.elementsPerPage,
        elementsAmount
      );
    },
    setFirstPage: (state, action) => {
      const paginatorName = action.payload;

      state[paginatorName].currentPage = 1;
    },

    updatePageNumber: (state, action) => {
      const { paginatorName, elementsAmount } = action.payload;
      const paginator = state[paginatorName];

      paginator.currentPage = getNormalizedPage(
        paginator.currentPage,
        paginator.elementsPerPage,
        elementsAmount
      );
    },
  },
});

export const { setPage, setFirstPage, setLastPage, updatePageNumber } =
  paginationSlice.actions;
export const selectBooksPaginator = (state) => state.pagination.books;

export default paginationSlice.reducer;
