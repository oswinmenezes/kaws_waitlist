import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { LegalPage } from "./components/LegalPage";
import { privacyPolicy, termsOfUse } from "./content/legal";
import "./index.css";

const container = document.getElementById("root");

if (!container) {
  throw new Error("Root element #root not found");
}

const page = container.dataset.page === "terms" ? termsOfUse : privacyPolicy;

createRoot(container).render(
  <StrictMode>
    <LegalPage document={page} />
  </StrictMode>,
);
