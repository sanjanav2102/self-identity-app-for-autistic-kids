import React, { useContext } from "react";
import "../styles/Story.css";
import { speak } from "../utils/speech";
import { IdentityContext } from "../context/IdentityContext";
import { useNavigate } from "react-router-dom";
import ProgressBar from "../components/ProgressBar";

export default function Story() {
  const { identity, setIdentity } = useContext(IdentityContext);
  const navigate = useNavigate();

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.start();

    recognition.onresult = (e) => {
      const text = e.results[0][0].transcript;
      setIdentity({ ...identity, story: text });
    };
  };

  return (
    
    <div className="container">
       <ProgressBar step={4} />
      <h1>📘 My Story</h1>

      <textarea
        placeholder="Write your story..."
        value={identity.story}
        onChange={e => setIdentity({ ...identity, story: e.target.value })}
      />

      <button onClick={startListening}>🎤 Speak my story</button>
      <button onClick={() => speak(identity.story)}>🔊 Repeat with me</button>

      <div className="nav-buttons">
        <button onClick={() => navigate(-1)}>⬅ Back</button>
        <button onClick={() => navigate("/avatar")}>Next ➡</button>
      </div>
    </div>
  );
}
