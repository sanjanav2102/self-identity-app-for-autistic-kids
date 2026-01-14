import React, { useContext } from "react";
import { IdentityContext } from "../context/IdentityContext";
import { speak } from "../utils/speech";
import "../styles/Avatar.css";
import { useNavigate } from "react-router-dom";
import ProgressBar from "../components/ProgressBar";

export default function AvatarReport() {
  const { identity } = useContext(IdentityContext);
  const navigate = useNavigate();

  const fullSpeech = `
    Hello! My name is ${identity.name}.
    I like ${identity.like}.
    I feel ${identity.feeling}.
    I am good at ${identity.strengths.join(", ")}.
    My story is: ${identity.story}
  `;

  return (
    <div className="container avatar">
       <ProgressBar step={5} />
      <h1>🧑 My Avatar</h1>

      <img src="https://api.dicebear.com/7.x/bottts/svg" className="avatar-img" />

      <div className="card">
        <p>{fullSpeech}</p>
        <button onClick={() => speak(fullSpeech)}>🔊 Read my identity</button>
      </div>
      <div className="nav-buttons">
        <button onClick={() => navigate(-1)}>⬅ Back</button>
      </div>
    </div>

    
  );
}
