import React from "react";
import { useNavigate } from "react-router-dom";
import {useState} from "react";
import "./Page.css";

export default function Jobs() {
   const [darkMode, setDarkMode] = useState(false);

  const navigate = useNavigate();

  const jobs = [
    {
      title: "Frontend Developer",
      icon: "💻",
      skills: ["React", "JavaScript", "HTML", "CSS", "UI/UX"]
    },
    {
      title: "Backend Developer",
      icon: "⚙️",
      skills: ["Node.js", "Express", "MongoDB", "API", "Python"]
    },
    {
      title: "Full Stack Developer",
      icon: "🌐",
      skills: ["React", "Node.js", "MongoDB", "Fullstack"]
    },
    {
      title: "AI / ML Engineer",
      icon: "🤖",
      skills: ["Python", "ML", "NLP", "Deep Learning"]
    },
    {
      title: "Software Engineer",
      icon: "🧠",
      skills: ["Java", "Python", "DSA", "OOP"]
    },
    {
      title: "Data Analyst",
      icon: "📊",
      skills: ["SQL", "Python", "Excel", "PowerBI"]
    },
    {
      title: "DevOps Engineer",
      icon: "🚀",
      skills: ["Docker", "Kubernetes", "AWS", "CI/CD"]
    },
    {
      title: "Cyber Security",
      icon: "🔐",
      skills: ["Network Security", "Ethical Hacking", "Crypto"]
    }
  ];

  const handleSelect = (skills) => {
    const desc = skills.join(" ");
    navigate("/match", { state: { jobDesc: desc } });
  };

  return (
    <div className="page-container">
      <h2 className="jobs-title">🚀 Explore Job Roles</h2>

      <div className="job-list">
        {jobs.map((job, i) => (
          <div key={i} className="job-card">
            
            <div className="job-icon">{job.icon}</div>

            <h3>{job.title}</h3>

            <div className="skills-container">
              {job.skills.map((skill, index) => (
                <span key={index} className="skill-badge">
                  {skill}
                </span>
              ))}
            </div>
            <div className={darkMode ? "app dark" : "app"}>

           <button onClick={() => setDarkMode(!darkMode)}>
  {darkMode ? "☀️" : "🌙"}
</button>
</div>



            <button onClick={() => handleSelect(job.skills)}>
              Match Candidates
            </button>
          </div>
        ))}
      </div>
    
    </div>
  );
}