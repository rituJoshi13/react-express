import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import authService, { type LoggedInUser } from "../services/authService";
import { type AuthState } from "../types/user";

const storedUser = localStorage.getItem("user");
const user: LoggedInUser | null = storedUser ? JSON.parse(storedUser) : null;

// Ensure AuthState uses the version of User that has a token
interface UpdatedAuthState extends Omit<AuthState, "user"> {
  user: LoggedInUser | null;
}

const initialState: UpdatedAuthState = {
  user: user,
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: "",
};

export const login = createAsyncThunk<
  LoggedInUser,
  any,
  { rejectValue: string }
>("auth/login", async (userData, thunkAPI) => {
  try {
    // Now the types match perfectly: Service returns LoggedInUser, Thunk expects LoggedInUser
    return await authService.login(userData);
  } catch (error: any) {
    const message =
      error.response?.data?.message || error.message || "Login Failed";
    return thunkAPI.rejectWithValue(message);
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
      authService.logout(); // Use the service method
      state.user = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(
        login.fulfilled,
        (state, action: PayloadAction<LoggedInUser>) => {
          state.isLoading = false;
          state.isSuccess = true;
          state.user = action.payload;
        },
      )
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload as string;
      });
  },
});

export const { reset, logout } = authSlice.actions;
export default authSlice.reducer;
