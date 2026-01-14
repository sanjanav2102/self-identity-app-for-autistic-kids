import React, { useContext } from "react";
import "../styles/Profile.css";
import { speak } from "../utils/speech";
import { IdentityContext } from "../context/IdentityContext";
import { useNavigate } from "react-router-dom";
import ProgressBar from "../components/ProgressBar";


export default function Profile() {
  const { identity, setIdentity } = useContext(IdentityContext);
  const navigate = useNavigate();

  const sentence = `My name is ${identity.name}. I like ${identity.like}`;

  return (
    <div className="container profile">
       <ProgressBar step={1} />

      <h1>👤 My Profile</h1>
       
      <input placeholder="My name"
        onChange={e => setIdentity({ ...identity, name: e.target.value })}
      />

      <input placeholder="I like..."
        onChange={e => setIdentity({ ...identity, like: e.target.value })}
      />

      <div className="card">
        <p>{sentence}</p>
        <button onClick={() => speak(sentence)}>🔊 Repeat with me</button>
      </div>
       <div className="nav-buttons">
        <button onClick={() => navigate(-1)}>⬅ Back</button> 
        <button onClick={() => navigate("/feelings")}>Next ➡</button>
      </div>
    </div>
  );
}
