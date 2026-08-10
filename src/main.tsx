import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "@/App";
import { DevInspect } from "@/dev/DevInspect";
import "@/index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
    {import.meta.env.DEV ? <DevInspect /> : null}
  </StrictMode>,
);
