import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { SplashScreen } from "./components/SplashScreen";
import { InteractiveBackground } from "./components/InteractiveBackground";
import { LandingPage } from "./pages/LandingPage";
import { ReportPage } from "./pages/ReportPage";

export function App() {
  const [showSplash, setShowSplash] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const timer = window.setTimeout(() => setShowSplash(false), 2500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (location.hash) {
      window.setTimeout(() => document.querySelector(location.hash)?.scrollIntoView({ behavior: "smooth" }), 80);
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [location.pathname, location.hash]);

  return (
    <>
      {/* Ambient background always active (behind splash and pages) */}
      <InteractiveBackground />

      {showSplash && <SplashScreen onDismiss={() => setShowSplash(false)} />}

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/report/:id" element={<ReportPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}


