import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./app";
import { buildId } from "./pendo-build.js";
import "./styles.css";

// Boot the Novus SDK once per page load. An empty visitor id lets the SDK reuse
// a previous anonymous visitor from cookies or localStorage, or start a new one.
pendo.initialize({
  buildId,
  visitor: {
    id: "",
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
