import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "../asistencia-ranking.jsx";

// Google Fonts
const link = document.createElement("link");
link.rel = "stylesheet";
link.href = "https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700&family=DM+Serif+Display&family=JetBrains+Mono:wght@500;700&display=swap";
document.head.appendChild(link);

// Global styles
const style = document.createElement("style");
style.textContent = `
  :root {
    --font: 'DM Sans', system-ui, sans-serif;
    --display: 'DM Serif Display', Georgia, serif;
    --mono: 'JetBrains Mono', monospace;
    --bg: #f8f8f6;
    --text: #1a1a1a;
    --accent: #1a1a1a;
    --ok: #2d6a4f;
    --err: #c0392b;
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    background: var(--bg);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  ::selection {
    background: #1a1a1a;
    color: #fff;
  }

  input:focus, select:focus {
    border-color: #1a1a1a !important;
    outline: none;
  }

  button:hover {
    opacity: 0.85;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  @keyframes slideDown {
    from { opacity: 0; transform: translateX(-50%) translateY(-12px); }
    to { opacity: 1; transform: translateX(-50%) translateY(0); }
  }
`;
document.head.appendChild(style);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
