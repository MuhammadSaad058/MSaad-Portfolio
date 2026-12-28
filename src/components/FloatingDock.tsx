import { useState, useEffect } from "react";
import { MessageCircle, ArrowUp } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const FloatingDock = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 600);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0 })}
        aria-label="Back to top"
        className="hidden sm:flex w-11 h-11 items-center justify-center rounded-full bg-[#0d1424] text-slate-300 hover:text-white border border-white/15 transition-colors"
      >
        <ArrowUp className="w-4 h-4" />
      </button>
      <a
        href="https://wa.me/923346664252?text=Hi%20Saad,%20I%20would%20like%20to%20discuss%20a%20project"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        onClick={() => trackEvent("contact_whatsapp", { source: "floating_button" })}
        className="flex items-center justify-center gap-2 w-12 h-12 sm:w-auto sm:h-11 sm:px-5 rounded-full text-sm font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors"
      >
        <MessageCircle className="w-5 h-5 sm:w-4 sm:h-4" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
};

export default FloatingDock;
