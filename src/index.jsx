import React from "react";
import ReactDOM from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

import App from "./App.jsx";
import "./fonts.css";
import "./App.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
    {/* Visitas y Core Web Vitals reales (panel de Vercel → Analytics / Speed Insights) */}
    <Analytics />
    <SpeedInsights />
  </React.StrictMode>
);
