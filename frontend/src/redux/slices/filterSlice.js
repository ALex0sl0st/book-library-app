import { createSlice } from "@reduxjs/toolkit";

const initialState = { title: "", author: "", onlyFavorite: false };

const filterSlice = createSlice({
  name: "filter",
  initialState,
  reducers: {
    setFilterData: (state, action) => {
      const { name, value } = action.payload;
      state[name] = value;
    },

    resetFilter: () => initialState,
  },
});

export const { setFilterData, resetFilter } = filterSlice.actions;

export const selectFilters = (state) => state.filter;

export default filterSlice.reducer;
