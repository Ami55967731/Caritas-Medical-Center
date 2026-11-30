import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import SplashScreen from "./components/SplashScreen";

export function Root() {
  const [splashComplete, setSplashComplete] = useState(false);

  return (
    <BrowserRouter>
      {splashComplete ? (
        <App />
      ) : (
        <SplashScreen onComplete={() => setSplashComplete(true)} />
      )}
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
