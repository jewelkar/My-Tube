import { createSlice } from "@reduxjs/toolkit";

export const sideBarSlice = createSlice({
  name: "toggle",
  initialState: {
    isOpen: true,
  },
  reducers: {
    toggleBar: (state) => {
      state.isOpen = !state.isOpen;
    },
    closeBar: (state) => {
      state.isOpen = false;
    },
  },
});

export default sideBarSlice.reducer;
export const { toggleBar, closeBar } = sideBarSlice.actions;
