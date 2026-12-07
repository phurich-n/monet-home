import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

// placeholder ไม่มีข้อความ เพราะข้อความทุกชิ้นต้องมาจาก dictionary (ADR-0013) ซึ่งยังไม่มี
const root = document.getElementById("root");
if (root) {
  createRoot(root).render(
    <StrictMode>
      <main className="min-h-screen bg-bg text-text font-body" />
    </StrictMode>,
  );
}
