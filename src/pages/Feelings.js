import React, { useContext } from "react";
import "../styles/Feelings.css";
import { IdentityContext } from "../context/IdentityContext";
import { playSound } from "../utils/sounds";
import { speak } from "../utils/speech";
import { useNavigate } from "react-router-dom";
import ProgressBar from "../components/ProgressBar";

export default function Feelings() {
  const { identity, setIdentity } = useContext(IdentityContext);
  const navigate = useNavigate();

  const chooseFeeling = (f, sound) => {
    setIdentity({ ...identity, feeling: f });
    playSound(sound);
    speak(`I feel ${f}`);
  };

  return (
    <div className="container feelings page">

      <ProgressBar step={2} />

      <h1>😊 My Feelings</h1>

      <div className="emoji-grid">
        <button onClick={() => chooseFeeling("happy", "happy")}>😊 Happy</button>
        <button onClick={() => chooseFeeling("sad", "sad")}>😢 Sad</button>
        <button onClick={() => chooseFeeling("angry", "angry")}>😠 Angry</button>
        <button onClick={() => chooseFeeling("excited", "excited")}>🤩 Excited</button>
      </div>

      <button className="repeat-btn" onClick={() => speak(`I feel ${identity.feeling}`)}>
        🔊 Repeat with me
      </button>

      <div className="nav-buttons">
        <button onClick={() => navigate(-1)}>⬅ Back</button>
        <button onClick={() => navigate("/strengths")}>Next ➡</button>
      </div>

    </div>
  );
}
