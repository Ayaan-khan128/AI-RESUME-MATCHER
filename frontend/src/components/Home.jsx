import React from "react";
import  { useState,useEffect } from "react"; 
import { useNavigate,useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import "./Page.css";

export default function Home() {
  const navigate = useNavigate();
  const location = useLocation();

  const [result, setResult] = useState({
  filename: "Sample User",
  score: 0.85,
  missing_skills: ["React", "Docker"]
});

useEffect(() => {
  const saved = localStorage.getItem("topMatch");

  if (saved) {
    setResult(JSON.parse(saved));
  }
}, [location]);  // ✅ THIS IS THE KEY
 /* const getTopMatch = async () => {
  try {
    const token = localStorage.getItem("token"); // ✅ get token

    const res = await fetch("http://localhost:5000/api/match", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`   // ✅ ADD THIS
      },
      body: JSON.stringify({
        job_description: "python flask developer",
      }),
    });

    const data = await res.json();

    setResult(data[0]); // ✅ correct

  } catch (err) {
    console.error("Error:", err);
  }
};*/

  return(

    <div className="page-container">
      <h1 className="home-title">Welcome to AI Resume Matcher 🚀</h1>

<p className="home-subtitle">
  Upload resumes, enter a job description, and let our AI find the best
  match in seconds.
</p>
      <div className="button-group">
        <Link to="/register" className="btn primary">Get Started</Link>
        <Link to="/match" className="btn secondary">
  Try Matching
</Link>
        <Link to="/jobs" className="btn explore">Explore Jobs</Link>
  
      </div>

      {result && (
        <div className="sample-result">
          <h3>Top Match Preview</h3>
          <p>Name: {result.filename}</p>
          <p>
            Match Score:
            <span className="green"> {result.score*100}%</span>
          </p>
          <p className="red">
            Missing Skills: {result.missing_skills?.join(", ")}
          </p>
        </div>
      )}
      

      <div className="features">
        {/* ✅ FIXED onclick → onClick */}
        <div className="card" onClick={() => navigate("/upload")}>
          📄 Resume Parsing
        </div>

        <div className="card" onClick={() => navigate("/match")}>
          🤖 AI Matching
        </div>

        <div className="card" onClick={() => navigate("/match")}>
          📊 Skill Gap Analysis
        </div>
        </div>
    </div>
  );
}
