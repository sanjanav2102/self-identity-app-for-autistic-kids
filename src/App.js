import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Feelings from "./pages/Feelings";
import Strengths from "./pages/Strengths";
import Story from "./pages/Story";
import AvatarReport from "./pages/AvatarReport";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/feelings" element={<Feelings />} />
        <Route path="/strengths" element={<Strengths />} />
        <Route path="/story" element={<Story />} />
        <Route path="/avatar" element={<AvatarReport />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;




