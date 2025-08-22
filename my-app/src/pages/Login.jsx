import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { Navigate, Link } from "react-router-dom";
import { loginUser } from "../auth/authThunks";

function Login() {
  const dispatch = useDispatch();
  const { token, loading, error } = useSelector((state) => state.auth);

  const [form, setForm] = useState({ email: "", password: "" });
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser(form));
    console.log("login");
    
  };

  if (token) return <Navigate to="/dashboard" />;

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>
      <label htmlFor="email">Email</label>
      <input type="email" id="email" name="email" placeholder="Email" onChange={handleChange} required /><br/>
      <label htmlFor="password">Password</label>
      <input type="password"  id="password" name="password" placeholder="Password" onChange={handleChange} required /><br/>
      <button type="submit" disabled={loading}>Login</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <p>Don’t have an account? <Link to="/register">Register</Link></p>
    </form>
  );
}

export default Login;
