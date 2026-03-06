import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { FullContextProvider } from "./Context/Context.jsx";
import { NavContextProvider } from "./Context/NavContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <FullContextProvider>
      <NavContextProvider>
        <App />
      </NavContextProvider>
    </FullContextProvider>
  </StrictMode>,
);
