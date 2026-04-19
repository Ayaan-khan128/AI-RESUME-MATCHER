import React, { useState } from "react";
import API from "../api";
import "./Page.css";

export default function ResumeUpload() {
  const [file, setFile] = useState(null);
  const [skills, setSkills] = useState([]);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return alert("Select a file first");
    const fd = new FormData();
    fd.append("resume", file);
    try {
      const res = await API.post("/upload", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setSkills(res.data.skills);
      alert("Uploaded successfully!");
    } catch {
      alert("Error uploading resume.");
    }
  };

  return (
    <div className="page-container">
    <div className="form-container">
      <h2>Upload Resume</h2>
      <form onSubmit={handleUpload}>
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        <button type="submit">Upload</button>
      </form>
      {skills.length > 0 && (
        <div className="result-box">
          <h4>Extracted Skills:</h4>
          <ul>
            {skills.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
    </div>
  );
}

