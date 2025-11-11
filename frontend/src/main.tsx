import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App"; // ✅ no .tsx extension needed
import "./index.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

