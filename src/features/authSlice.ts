import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import authService from "../services/authService";
import { type AuthState, type AuthUser } from "../types/user";
import { type RootState } from "../app/store";

// Initialize state from localStorage
const storedUser = localStorage.getItem("user");
const user: AuthUser | null = storedUser ? JSON.parse(storedUser) : null;

const initialState: AuthState = {
  user: user,
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: "",
};

// @desc    Login user
export const login = createAsyncThunk<AuthUser, any, { rejectValue: string }>(
  "auth/login",
  async (userData, thunkAPI) => {
    try {
      return await authService.login(userData);
    } catch (error: any) {
      const message =
        error.response?.data?.message || error.message || "Login Failed";
      return thunkAPI.rejectWithValue(message);
    }
  },
);

// @desc    Update password (Finalize account)
export const updatePassword = createAsyncThunk<
  any,
  any,
  { rejectValue: string }
>("auth/updatePassword", async (pwdData, thunkAPI) => {
  try {
    const state = thunkAPI.getState() as RootState;
    const token = state.auth.user?.token;

    if (!token) return thunkAPI.rejectWithValue("No token found");

    return await authService.updatePassword(pwdData, token);
  } catch (error: any) {
    return thunkAPI.rejectWithValue(
      error.response?.data?.message || "Update failed",
    );
  }
});

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.isError = false;
      state.isSuccess = false;
      state.message = "";
    },
    logout: (state) => {
      authService.logout();
      state.user = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Login Actions
      .addCase(login.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(login.fulfilled, (state, action: PayloadAction<AuthUser>) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.user = action.payload;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload as string;
      })
      // Update Password Actions
      .addCase(updatePassword.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updatePassword.fulfilled, (state) => {
        state.isLoading = false;
        state.isSuccess = true;
        // If the user was temporary, we update the local state flag
        if (state.user) {
          state.user.isTemp = false;
        }
      })
      .addCase(updatePassword.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload as string;
      });
  },
});

export const { reset, logout } = authSlice.actions;
export default authSlice.reducer;
