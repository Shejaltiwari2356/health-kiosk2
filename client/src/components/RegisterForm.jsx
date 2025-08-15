import React, { useState } from "react";
import axios from "axios";

export default function RegisterForm() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    gender: "Male",
    bloodGroup: "",
    contact: "",
    address: "",
    role: "doctor",
    email: "",
    password: "",
  });
  const [uniqueId, setUniqueId] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        form
      );
      setUniqueId(res.data.uniqueId);
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="firstName"
          placeholder="First Name"
          onChange={handleChange}
          required
        />
        <input
          name="lastName"
          placeholder="Last Name"
          onChange={handleChange}
          required
        />
        <input type="date" name="dob" onChange={handleChange} required />

        <select name="gender" onChange={handleChange}>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

        <input
          name="bloodGroup"
          placeholder="Blood Group"
          onChange={handleChange}
          required
        />
        <input
          name="contact"
          placeholder="Contact"
          onChange={handleChange}
          required
        />
        <textarea
          name="address"
          placeholder="Address"
          onChange={handleChange}
          required
        />

        <select name="role" onChange={handleChange}>
          <option value="doctor">Doctor</option>
          <option value="patient">Patient</option>
        </select>

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />

        <button type="submit">Register</button>
      </form>

      {uniqueId && (
        <div
          style={{
            marginTop: "10px",
            padding: "10px",
            border: "1px solid green",
          }}
        >
          ✅ Registration successful! Your Unique ID is: <b>{uniqueId}</b>
        </div>
      )}
    </div>
  );
}
