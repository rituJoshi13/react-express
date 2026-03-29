import axios from "axios";
import { type User } from "../types/user";

// Define the shape of what the server actually sends back on login
export type LoggedInUser = User & { token: string };

const API_URL = "http://localhost:5000/api/v1/users/";

// Login user
const login = async (userData: any): Promise<LoggedInUser> => {
  const response = await axios.post(API_URL + "login", userData);

  // response.data should look like: { _id, name, email, role, token }
  if (response.data) {
    localStorage.setItem("user", JSON.stringify(response.data));
  }

  return response.data;
};

const logout = () => {
  localStorage.removeItem("user");
};

const authService = {
  login,
  logout,
};

export default authService;
