import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import ArchitectureDiagram from "./ArchitectureDiagram.jsx";

function Root() {
  const [page, setPage] = useState("flow");
  return (
    <div>
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        background: "#0d1320", borderBottom: "1px solid #1c2e48",
        display: "flex", gap: "4px", padding: "8px 20px", alignItems: "center"
      }}>
        <span style={{ fontSize: "11px", color: "#6a92b5", marginRight: "12px", fontFamily: "monospace" }}>
          FEDERATED FRAUD DETECTION
        </span>
        {[
          { id: "flow", label: "Interactive Architecture" },
          { id: "visio", label: "Tech Stack Diagram" }
        ].map(t => (
          <button key={t.id} onClick={() => setPage(t.id)} style={{
            background: page === t.id ? "#00c8f5" : "transparent",
            border: "1px solid #1c2e48",
            color: page === t.id ? "#07090f" : "#6a92b5",
            borderRadius: "4px", padding: "5px 14px",
            fontSize: "11px", cursor: "pointer",
            fontFamily: "monospace", letterSpacing: "1px"
          }}>{t.label}</button>
        ))}
      </div>
      <div style={{ paddingTop: "44px" }}>
        {page === "flow" ? <App /> : <ArchitectureDiagram />}
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode><Root /></StrictMode>
);
