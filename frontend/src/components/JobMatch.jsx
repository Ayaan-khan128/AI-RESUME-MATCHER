import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import {useRef} from "react";
import API from "../api";
import "./Page.css";
import {useEffect} from "react";




export default  function JobMatch() {

  const navigate = useNavigate();

useEffect(() => {
  const token = localStorage.getItem("token");
  if (!token) {
    navigate("/login");
  }
}, [navigate]);

  const resultRef = useRef();


  const [loading, setLoading] = useState(false);

  const location = useLocation();
  const [jobDesc, setJobDesc] = useState(location.state?.jobDesc || "");
  
  const [results, setResults] = useState([]);

  
  const [filterSkill, setFilterSkill] = useState("");
  const handleMatch = async () => {
  if (!jobDesc) return alert("Enter job description");

  setLoading(true);

  const token = localStorage.getItem("token");

  try {
    const res = await API.post(
      "/match",
      { job_description: jobDesc },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const sorted = res.data.sort((a, b) => b.score - a.score);
    setResults(sorted);

    localStorage.setItem("topMatch", JSON.stringify(sorted[0]));
    



  } catch (err) {
    console.error(err);
    alert("Unauthorized! Please login again.");
    navigate("/login");
  }

  setLoading(false);
};

useEffect(() => {
  if (results.length > 0) {
    resultRef.current?.scrollIntoView({ behavior: "smooth" });
  }
}, [results]);


  return (
    <div className="page-container">
    <div className="form-container match-container">
    
    
<h2>Find Best Resumes</h2>
      <textarea
        rows="5"
        placeholder="Paste job description..."
        value={jobDesc}
        onChange={(e) => setJobDesc(e.target.value)}
      />
      <button onClick={handleMatch}>Match</button>
      <input
  type="text"
  placeholder="Filter by skill (e.g. React)"
  value={filterSkill}
  onChange={(e) => setFilterSkill(e.target.value)}
/>
</div>
{loading && <div className="loader"></div>}

      {results.length > 0 && (
        <div ref={resultRef}
        className="result-box">
          <h4>Results:</h4>
          <div className="results">
  {results
    .filter(r =>
      (r.skills || []).join(" ").toLowerCase().includes(filterSkill.toLowerCase())
    )
    .map((r, i) => (
      <div key={i} className={`result-card ${i === 0 ? "top-match" : ""}`}>

        <div className="top">
          <h3>
            {r.filename}
            {i === 0 && <span className="badge"> 🏆 Best Match</span>}
          </h3>
          <span className="score">{(r.score * 100).toFixed(1)}%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress"
            style={{
              width: `${(r.score * 100).toFixed(1)}%`,
              backgroundColor:
                r.score > 0.6
                  ? "green"
                  : r.score > 0.3
                  ? "orange"
                  : "red",
            }}
          ></div>
        </div>

        <div className="skills-section">
          <h4>Skills</h4>
          {(r.skills || []).map((s, i) => (
            <span key={i} className="tag green">{s}</span>
          ))}
        </div>

        <div className="skills-section">
          <h4>Missing</h4>
          {(r.missing_skills || []).map((s, i) => (
            <span key={i} className="tag red">{s}</span>
          ))}
        </div>

        <button
          className="download"
          onClick={() =>
            window.open(`http://127.0.0.1:5000/resume/${r.filename}`)
          }
        >
          ⬇ Download
        </button>

      </div>
    ))}
</div>
        </div>
      )}
    </div>
    
  );
}

