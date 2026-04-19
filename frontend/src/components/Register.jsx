import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 

import API from "../api";
import "./Page.css";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate(); 

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
    alert("Please fill all details!");
    return;
  }
    try {
      await API.post("/register", form);
      alert("Registered successfully! Please login.");
      setForm({ name: "", email: "", password: "" });
      navigate("/login");
    } catch(err) {
      alert(err.response?.data?.msg||"Registration failed.");
    }
  };

  return (
    <div className="page-container">
    <div className="form-container">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Email"
          value={form.email}
          type="email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          placeholder="Password"
          value={form.password}
          type="password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button type="submit">Sign Up</button>
      </form>
    </div>
    </div>
  );
}

