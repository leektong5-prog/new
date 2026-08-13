import { useEffect, useState } from "react";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { HowItWorks } from "./components/HowItWorks";
import { Calculator } from "./components/Calculator";
import { WhyOpenSolar } from "./components/WhyOpenSolar";
import { Testimonials } from "./components/Testimonials";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";
import { Chatbot } from "./components/Chatbot";
import { LegalPage, type LegalPageId } from "./components/LegalPages";

const LEGAL_HASHES: Record<string, LegalPageId> = {
  "/privacy": "privacy",
  "/terms": "terms",
  "/warranty": "warranty",
  "/complaints": "complaints",
};

export default function App() {
  const [chatOpen, setChatOpen] = useState(false);
  const [legalPage, setLegalPage] = useState<LegalPageId | null>(null);

  // Hash-based routing for legal pages
  useEffect(() => {
    const read = () => {
      const h = window.location.hash;
      if (h && LEGAL_HASHES[h]) setLegalPage(LEGAL_HASHES[h]);
      else setLegalPage(null);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const openChat = () => setChatOpen(true);
  const backToMarketing = () => {
    // clear hash without reloading
    history.replaceState(null, "", window.location.pathname);
    setLegalPage(null);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  if (legalPage) {
    return <LegalPage page={legalPage} onBack={backToMarketing} />;
  }

  return (
    <div className="min-h-screen bg-ink-950 text-ink-100 font-sans overflow-x-hidden">
      <Nav onQuote={openChat} />
      <main>
        <Hero onQuote={openChat} />
        <HowItWorks />
        <Calculator />
        <WhyOpenSolar />
        <Testimonials />
        <FAQ />
      </main>
      <Footer onQuote={openChat} />
      <Chatbot open={chatOpen} setOpen={setChatOpen} />
    </div>
  );
}
