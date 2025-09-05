import { createSlice } from "@reduxjs/toolkit";
import Cookies from "js-cookie";

const initialUserState = {
  user: null,
  userToken: Cookies.get("accessToken") || null,
};

const userSlice = createSlice({
  name: "user",
  initialState: initialUserState,
  reducers: {
    updateUser: (state, action) => {
      state.user = action.payload;
    },
    setUserToken: (state, action) => {
      state.userToken = action.payload;
    },
  },
});

export const { updateUser, setUserToken } = userSlice.actions;
export default userSlice.reducer;
