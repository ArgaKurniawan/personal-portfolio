import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { MotionProvider } from "./components/layout/MotionProvider";
import { SmoothScrollProvider } from "./components/layout/SmoothScrollProvider";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <SmoothScrollProvider>
      <MotionProvider>
        <App />
      </MotionProvider>
    </SmoothScrollProvider>
  </React.StrictMode>,
);
