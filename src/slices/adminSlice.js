import { createSlice } from "@reduxjs/toolkit";
import Cookies from "js-cookie";

const initialAdminState = {
  admin: null,
  adminToken: Cookies.get("adminAccessToken") || null,
};

const adminSlice = createSlice({
  name: "admin",
  initialState: initialAdminState,
  reducers: {
    updateAdmin: (state, action) => {
      state.admin = action.payload;
    },
    setAdminToken: (state, action) => {
      if (action.payload === null) {
        console.log("adminToken being cleared");
      } else {
        console.log("adminToken being set:", action.payload);
      }
      state.adminToken = action.payload;
    },
  },
});

export const { updateAdmin, setAdminToken } = adminSlice.actions;
export default adminSlice.reducer;
