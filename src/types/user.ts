export interface User {
  _id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  isTemp?: boolean; // Added: To track if user needs to change password
  isOnline?: boolean; // Added: For the online status feature
  lastActive?: string; // Added: For the online status feature
  createdAt: string;
}

/**
 * AuthUser represents the user object returned specifically
 * during Login, containing the JWT session token.
 */
export interface AuthUser extends User {
  token: string;
}

/**
 * Standard API Wrapper for user-related endpoints
 */
export interface UserResponse {
  success: boolean;
  count?: number;
  message?: string; // Added: For success/error messages
  data: User[] | User;
}

/**
 * Request object for updating a user.
 * We omit _id and createdAt because they should never be sent in the body.
 */
export interface UpdateUserRequest {
  id: string;
  body: Partial<Omit<User, "_id" | "createdAt">>;
}

/**
 * The Redux State for Authentication.
 * CRITICAL: Changed 'user' type to AuthUser to include the token.
 */
export interface AuthState {
  user: AuthUser | null; // Changed from User to AuthUser
  isError: boolean;
  isSuccess: boolean;
  isLoading: boolean;
  message: string;
}
