import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import AppWrapper from "@providers/app.wrapper";
import App from "./App";
import "@styles/main.css";

const rootElement = document.getElementById("root");
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <AppWrapper>
        <App />
      </AppWrapper>
    </StrictMode>
  );
}
