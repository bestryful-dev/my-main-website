// src/App.jsx
import { useCallback, useEffect, useRef, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import { LanguageProvider } from "./context/LanguageContext";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import SampleModal from "./components/SampleModal";
import Hero from "./sections/Hero";
import Services from "./sections/Services";
import Samples from "./sections/Samples";
import Pricing from "./sections/Pricing";
import Process from "./sections/Process";
import FAQContact from "./sections/FAQContact";

const SECTION_IDS = ["top", "services", "samples", "pricing", "process", "contact"];

export default function App() {
  const [selectedSample, setSelectedSample] = useState(null);
  const [activeSection, setActiveSection] = useState("top");
  const manualLockUntil = useRef(0);

  useEffect(() => {
    if (selectedSample) {
      document.body.style.overflowY = "hidden";
    } else {
      document.body.style.overflowY = "";
    }
    return () => {
      document.body.style.overflowY = "";
    };
  }, [selectedSample]);

  useEffect(() => {
    let rafId = null;

    const updateActive = () => {
      rafId = null;
      if (Date.now() < manualLockUntil.current) return;

      if (window.scrollY < 90) {
        setActiveSection("top");
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 70;
      if (nearBottom) {
        setActiveSection("contact");
        return;
      }

      let current = "top";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 145) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const navigateTo = useCallback((id) => {
    setActiveSection(id);
    manualLockUntil.current = Date.now() + 700;

    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const behavior = reduceMotion ? "auto" : "smooth";

    if (id === "top") {
      window.scrollTo({ top: 0, behavior });
      return;
    }

    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior, block: "start" });
    }
  }, []);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-[100svh] bg-[#EEF2F7] text-slate-900 transition-colors duration-300 selection:bg-[#2563EB] selection:text-white [overflow-x:clip] dark:bg-[#09090B] dark:text-[#F4F4F6]">
          <Navbar activeSection={activeSection} onNavigate={navigateTo} />

          <main>
            <Hero onSelectSample={setSelectedSample} />
            <Services />
            <Samples onSelectSample={setSelectedSample} />
            <Pricing />
            <Process />
          </main>

          <FAQContact activeSection={activeSection} onNavigate={navigateTo} />

          <SampleModal
            sample={selectedSample}
            onClose={() => setSelectedSample(null)}
          />
        </div>
        <Analytics />
      </LanguageProvider>
    </ThemeProvider>
  );
}