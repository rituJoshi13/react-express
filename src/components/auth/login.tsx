import { useState, FormEvent } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { login, reset } from "../../features/authSlice";
import { useNavigate } from "react-router-dom";
import { addToast } from "../../features/toastSlice";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { isLoading, isError, message, isSuccess } = useAppSelector(
    (state) => state.auth,
  );

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const user = await dispatch(login(formData)).unwrap();

      // Logic: If user has a 'mustChangePassword' flag or you just want it immediate:
      if (user) {
        dispatch(
          addToast({
            message: "Login successful! Please update your password.",
            type: "success",
          }),
        );
        navigate("/update-password"); // Redirect to the update page
      }
    } catch (err) {
      dispatch(addToast({ message: err as string, type: "error" }));
    }
  };

  return (
    <div className="login-container">
      <h2>Sign In</h2>
      {isError && <p style={{ color: "red" }}>{message}</p>}
      <form onSubmit={handleLogin}>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={onChange}
          placeholder="Enter your email"
          required
        />
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={onChange}
          placeholder="Enter password"
          required
        />
        <button type="submit" disabled={isLoading}>
          {isLoading ? "Loading..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default Login;
