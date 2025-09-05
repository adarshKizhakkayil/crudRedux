import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../slices/slice"; // Assuming you already have a slice for counter
import userReducer from "../slices/userSlice";
import adminReducer from "../slices/adminSlice";

const store = configureStore({
  reducer: {
    counter: counterReducer,
    user: userReducer,
    admin: adminReducer,
  },
});

export default store;
