import { createSlice } from "@reduxjs/toolkit";

export const serchSlice = createSlice({
  name: "search",
  initialState: {
    items: "",
  },
  reducers: {
    serachItems: (state, action) => {
      state.items = action.payload;
    },
  },
});

export default serchSlice.reducer;
export const { serachItems } = serchSlice.actions;
