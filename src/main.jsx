import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import WebIUH from "./WebIUH.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <WebIUH />
  </StrictMode>,
);
