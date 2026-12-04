import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { captureArrival } from "./booking/arrival";
import "./index.css";

captureArrival();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
