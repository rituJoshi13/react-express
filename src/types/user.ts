export interface User {
  _id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  createdAt: string;
}
export interface AuthUser extends User {
  token: string; // Now TS knows the token exists here
}
export interface UserResponse {
  success: boolean;
  count?: number;
  data: User[] | User;
}

export interface UpdateUserRequest {
  id: string;
  body: Partial<Omit<User, "_id">>; // This says: Everything in User EXCEPT _id is allowed in the body
}
export interface AuthState {
  user: User | null;
  isError: boolean;
  isSuccess: boolean;
  isLoading: boolean;
  message: string;
}
