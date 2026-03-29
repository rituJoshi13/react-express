import { configureStore } from "@reduxjs/toolkit";
import { userApi } from "../features/apiSlice";
import toastReducer from "../features/toastSlice";
import authReducer from "../features/authSlice";

export const store = configureStore({
  reducer: {
    [userApi.reducerPath]: userApi.reducer,
    toast: toastReducer,
    auth: authReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(userApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
