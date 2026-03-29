import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { type RootState } from "../app/store";
import { type User, type UserResponse } from "../types/user";

export const userApi = createApi({
  reducerPath: "userApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000/api/v1",
    prepareHeaders: (headers, { getState }) => {
      // 1. Get token from Auth state (TS now knows token exists)
      const state = getState() as RootState;
      const token = state.auth.user?.token;

      // 2. Fallback to localStorage if state is wiped on refresh
      const storedData = localStorage.getItem("user");
      const localUser = storedData ? JSON.parse(storedData) : null;

      const activeToken = token || localUser?.token;

      if (activeToken) {
        headers.set("authorization", `Bearer ${activeToken}`);
      }
      return headers;
    },
  }),
  tagTypes: ["User"],
  endpoints: (builder) => ({
    getUsers: builder.query<UserResponse, void>({
      query: () => "/users",
      providesTags: ["User"],
    }),

    createUser: builder.mutation<UserResponse, Partial<User>>({
      query: (newUser) => ({
        url: "/users/add-user",
        method: "POST",
        body: newUser,
      }),
      invalidatesTags: ["User"],
    }),

    deleteUser: builder.mutation<{ success: boolean; message: string }, string>(
      {
        query: (id) => ({
          url: `/users/${id}`,
          method: "DELETE",
        }),
        invalidatesTags: ["User"],
      },
    ),

    updateUser: builder.mutation<
      UserResponse,
      { id: string; body: Partial<User> }
    >({
      query: (data) => ({
        url: `/users/${data.id}`,
        method: "PUT",
        body: data.body,
      }),
      invalidatesTags: ["User"],
    }),
  }),
});

export const {
  useGetUsersQuery,
  useCreateUserMutation,
  useDeleteUserMutation,
  useUpdateUserMutation,
} = userApi;
