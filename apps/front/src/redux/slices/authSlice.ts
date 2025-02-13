import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
  isAuthenticated: boolean;
  isLoaded: boolean;
  user: User | null;
  permissions: string[];
}

interface User {
  id: number;
  username: string;
}

const initialState: AuthState = {
  isAuthenticated: false,
  isLoaded: false,
  user: null,
  permissions: [],
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<any>) => {
      state.isAuthenticated = true;
      state.user = action.payload;
    },
    setPermissions: (state, action: PayloadAction<any>) => {
      state.isLoaded = true;
      state.permissions = action.payload;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.permissions = [];
    },
  },
});

export const { setUser, setPermissions, logout } =
  authSlice.actions;

export default authSlice.reducer;
