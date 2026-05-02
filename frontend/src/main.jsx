import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

/**
 * main.jsx - ponto de entrada do React.
 *
 * Pega a div com id="root" do index.html e "monta" toda a aplicacao
 * (App.jsx) dentro dela.
 *
 * O StrictMode ajuda a detectar problemas durante o desenvolvimento.
 * Pode causar useEffect rodar 2x em dev (e proposital, nao e bug).
 */
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
