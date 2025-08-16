// LoginForm.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // 💡 Import useNavigate

const LoginForm = () => {
  const [form, setForm] = useState({ uniqueId: "", password: "" });
  const [message, setMessage] = useState("");
  // const [loggedInUniqueId, setLoggedInUniqueId] = useState(''); // No longer needed here if only passing

  const navigate = useNavigate(); // 💡 Initialize useNavigate

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      );
      setMessage("Login Successful!");
      localStorage.setItem("token", res.data.token);
      console.log(
        "Attempting to navigate to /dashboard with uniqueId:",
        res.data.uniqueId
      );

      // 💡 Navigate to Dashboard and pass uniqueId in state
      navigate("/", { state: { uniqueId: res.data.uniqueId } });
    } catch (err) {
      setMessage(err.response?.data?.message || "Login failed");
      // setLoggedInUniqueId(''); // Clear uniqueId on login failure
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Unique ID:</label>
          <input
            type="text"
            name="uniqueId"
            value={form.uniqueId}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit">Login</button>
      </form>
      {message && <p>{message}</p>}
      {/* Remove previous uniqueId display here */}
    </div>
  );
};

export default LoginForm;
