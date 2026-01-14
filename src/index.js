import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./App.css";
import { IdentityProvider } from "./context/IdentityContext";
import { ProgressProvider } from "./context/ProgressContext";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <IdentityProvider>
  <ProgressProvider>
    <App />
  </ProgressProvider>
</IdentityProvider>

);
