import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { PlayScene } from "./components/PlayScene";
import "./index.css";

const root = document.getElementById("root");
if (root) {
  createRoot(root).render(
    <StrictMode>
      <main className="min-h-screen bg-bg text-text font-body">
        <PlayScene />
      </main>
    </StrictMode>,
  );
}
