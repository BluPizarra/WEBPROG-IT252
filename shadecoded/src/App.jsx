import { useEffect, useRef, useState } from "react";
import CommunitySection from "./components/CommunitySection";
import CompareOverlay from "./components/CompareOverlay";
import FaqSection from "./components/FaqSection";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import IngredientChecker from "./components/IngredientChecker";
import JournalSection from "./components/JournalSection";
import Navbar from "./components/Navbar";
import RoutineBuilder from "./components/RoutineBuilder";
import ScanDialog from "./components/ScanDialog";
import ShadeMatcher from "./components/ShadeMatcher";
import { NAV_ITEMS } from "./data/shadecodedData";

const INITIAL_MATCHER_STATE = {
  tone: null,
  undertone: null,
  skinType: null,
  ownsMakeup: null,
  currentBrand: null,
  currentProduct: null,
  currentShade: "",
};

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [isScanOpen, setIsScanOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeMatcherStep, setActiveMatcherStep] = useState(1);
  const [matcherState, setMatcherState] = useState(INITIAL_MATCHER_STATE);

  const scanTriggerRef = useRef(null);
  const compareTriggerRef = useRef(null);

  useEffect(() => {
    document.body.classList.toggle("dark-lighting", isDark);
  }, [isDark]);

  useEffect(() => {
    document.body.style.overflow = isCompareOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isCompareOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleUpdateMatcher = (patch) => {
    setMatcherState((prev) => ({ ...prev, ...patch }));
  };

  const handleApplyScanMatch = (tone, undertone) => {
    setMatcherState((prev) => ({ ...prev, tone, undertone }));
    setIsScanOpen(false);
    setActiveMatcherStep(1);
    document.getElementById("matcher")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[var(--lighting-bg)] text-[var(--lighting-ink)]">
      <Navbar
        isDark={isDark}
        onToggleDark={() => setIsDark((prev) => !prev)}
        onOpenScan={() => setIsScanOpen(true)}
        scanTriggerRef={scanTriggerRef}
        navItems={NAV_ITEMS}
      />

      <ScanDialog
        isOpen={isScanOpen}
        onClose={() => setIsScanOpen(false)}
        onApplyMatch={handleApplyScanMatch}
        returnFocusRef={scanTriggerRef}
      />

      <main>
        <Hero
          onStartMatching={() => scrollToSection("matcher")}
          onBrowseMatrix={() => setIsCompareOpen(true)}
        />

        <ShadeMatcher
          matcherState={matcherState}
          onUpdateMatcher={handleUpdateMatcher}
          activeStep={activeMatcherStep}
          onStepChange={setActiveMatcherStep}
          onOpenCompare={() => setIsCompareOpen(true)}
        />

        <CompareOverlay
          isOpen={isCompareOpen}
          onOpen={() => setIsCompareOpen(true)}
          onClose={() => setIsCompareOpen(false)}
          openerRef={compareTriggerRef}
        />

        <RoutineBuilder />

        <IngredientChecker />

        <CommunitySection />

        <FaqSection />

        <JournalSection />
      </main>

      <Footer />

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-[60] flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[var(--rose)] text-lg font-bold text-[#FBF9F5] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--rose-hover)] ${
          showBackToTop ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        ↑
      </button>
    </div>
  );
}
