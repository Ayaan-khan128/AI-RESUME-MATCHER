import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Register from "./components/Register";
import Login from "./components/login";
import ResumeUpload from "./components/ResumeUpload";
import JobMatch from "./components/JobMatch";

import "./App.css";
import Jobs from "./components/jobs";

 


function App() {
  

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/upload" element={<ResumeUpload />}/>
        <Route path="/match" element={<JobMatch />}/>
        <Route path="/jobs" element={<Jobs />} />
      </Routes>
    </Router>
  );
}

export default App;



