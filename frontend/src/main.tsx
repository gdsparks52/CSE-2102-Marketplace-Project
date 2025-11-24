import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

/* Standard React 18 root render */
ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  /* StrictMode helps catch development-only warnings */
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
