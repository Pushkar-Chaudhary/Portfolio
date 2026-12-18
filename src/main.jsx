import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles/edition.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
