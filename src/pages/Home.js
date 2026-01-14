import React from "react";
import { useNavigate } from "react-router-dom";
import ProgressBar from "../components/ProgressBar";
import "../styles/Home.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="container home page">
      <ProgressBar step={0} />

      <h1>🌈 My Identity App</h1>
      <p className="subtitle">Let’s learn about you step by step!</p>

      <div className="card">
        <p>
          We will build your story together.
          You can listen, speak, and repeat with me.
        </p>

        <button className="start-btn" onClick={() => navigate("/profile")}>
          ▶ Start My Journey
        </button>
      </div>
    </div>
  );
}
