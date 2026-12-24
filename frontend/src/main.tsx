import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import ScrollToTop from "./components/layout/ScrollToTop.tsx";
import "./index.css";
import App from "./App.tsx";
import "@fontsource/amiri-quran";
import "@fontsource/dm-sans/200.css";
import "@fontsource/dm-sans/300.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/eb-garamond/400.css";
import "@fontsource/eb-garamond/600.css";

createRoot(document.getElementById("root")!).render(
<StrictMode>
  <BrowserRouter>
    <ScrollToTop />
    <App />
  </BrowserRouter>
</StrictMode>,
);
