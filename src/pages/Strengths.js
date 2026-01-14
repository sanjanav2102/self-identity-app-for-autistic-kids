import React, { useContext } from "react";
import "../styles/Strengths.css";
import { speak } from "../utils/speech";
import { IdentityContext } from "../context/IdentityContext";
import { useNavigate } from "react-router-dom";
import ProgressBar from "../components/ProgressBar";

export default function Strengths() {
  const { identity, setIdentity } = useContext(IdentityContext);
  const navigate = useNavigate();
  const addStrength = (s) => {
    if (!identity.strengths.includes(s)) {
      setIdentity({ ...identity, strengths: [...identity.strengths, s] });
    }
  };

  const sentence = `I am good at ${identity.strengths.join(", ")}`;

  return (
    <div className="container">
      <ProgressBar step={3} />
      <h1>💪 My Strengths</h1>

      <div className="strength-grid">
        <button onClick={() => addStrength("Drawing")}>🎨 Drawing</button>
        <button onClick={() => addStrength("Math")}>🔢 Math</button>
        <button onClick={() => addStrength("Music")}>🎵 Music</button>
      </div>

      <div className="card">
        <p>{sentence}</p>
        <button onClick={() => speak(sentence)}>🔊 Repeat with me</button>
      </div>
       <div className="nav-buttons">
        <button onClick={() => navigate(-1)}>⬅ Back</button>
        <button onClick={() => navigate("/story")}>Next ➡</button>
      </div>
    </div>
  );
}
