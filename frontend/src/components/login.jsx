import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import API from "../api";
import "./Page.css";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate(); 

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
    alert("Please enter email and password!");
    return;
  }
    try {
      const res = await API.post("/login", form);
      localStorage.setItem("token", res.data.token);
      alert("Login successful!");
      navigate("/upload");
    } catch {
      alert("Invalid credentials!");
    }
  };

  return (
    <div className="page-container">
    <div className="form-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button type="submit">Login</button>
      </form>
    </div>
    </div>
  );
}

