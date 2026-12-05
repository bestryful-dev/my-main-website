// src/App.jsx
import { useEffect, useState } from "react";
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

export default function App() {
  const [selectedSample, setSelectedSample] = useState(null);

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

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-[100svh] bg-[#EEF2F7] text-slate-900 transition-colors duration-300 selection:bg-[#2563EB] selection:text-white [overflow-x:clip] dark:bg-[#09090B] dark:text-[#F4F4F6]">
          <Navbar />

          <main>
            <Hero onSelectSample={setSelectedSample} />
            <Services />
            <Samples onSelectSample={setSelectedSample} />
            <Pricing />
            <Process />
          </main>

          <FAQContact />

          <SampleModal
            sample={selectedSample}
            onClose={() => setSelectedSample(null)}
          />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}