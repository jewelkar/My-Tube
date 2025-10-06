import { configureStore } from "@reduxjs/toolkit";
import sideBarSliceReducer from "./sideBarSlice";
import serchSliceReducer from "./searchSlice";

export const store = configureStore({
  reducer: {
    toggle: sideBarSliceReducer,
    search: serchSliceReducer,
  },
});
export default store;
