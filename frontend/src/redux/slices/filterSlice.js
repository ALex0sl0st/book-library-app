import { createSlice } from "@reduxjs/toolkit";

const initialState = { title: "", author: "", onlyFavorite: false };

const filterSlice = createSlice({
  name: "filter",
  initialState,
  reducers: {
    setFilterData: (state, action) => {
      const { name, type, value, checked } = action.payload;
      return { ...state, [name]: type === "checkbox" ? checked : value };
    },
    resetFilter: (state) => {
      return initialState;
    },
  },
});

export const { setFilterData, resetFilter } = filterSlice.actions;

export default filterSlice.reducer;
