import { useState, FormEvent } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { login, reset } from "../../features/authSlice";
import { useNavigate } from "react-router-dom";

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

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    // Dispatch the Login Thunk
    const resultAction = await dispatch(login(formData));

    // If login succeeds, navigate away
    if (login.fulfilled.match(resultAction)) {
      navigate("/dashboard"); // Or wherever you want them to go
    }
  };

  return (
    <div className="login-container">
      <h2>Sign In</h2>
      {isError && <p style={{ color: "red" }}>{message}</p>}
      <form onSubmit={onSubmit}>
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
