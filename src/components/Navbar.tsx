import { useState, useEffect } from "react";
import { Download, ArrowUpRight, Menu, X, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import LanguageSelector from "./LanguageSelector";
import { useLanguage } from "@/context/LanguageContext";
import { trackEvent } from "@/lib/analytics";

const Navbar = () => {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleActiveSectionChange = (event: Event) => {
      setActiveSection((event as CustomEvent<string>).detail);
    };
    window.addEventListener("activeSectionChange", handleActiveSectionChange);
    return () =>
      window.removeEventListener(
        "activeSectionChange",
        handleActiveSectionChange
      );
  }, []);

  const navItems = [
    { label: t.nav.services, href: "services" },
    { label: t.nav.projects, href: "projects" },
    { label: t.nav.about, href: "about" },
    { label: t.nav.experience, href: "experience" },
    { label: t.nav.pricing, href: "pricing" },
    { label: t.nav.contact, href: "contact" },
  ];

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    setIsMobileMenuOpen(false);
    if (window.location.pathname !== "/") {
      return;
    }
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const downloadCV = () => {
    trackEvent("resume_download", { source: "navbar" });
    const link = document.createElement("a");
    link.href = "/Muhammad_Saad_CV.pdf";
    link.download = "Muhammad_Saad_CV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white border-b border-line">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          className="h-16 flex items-center justify-between gap-2 sm:gap-4"
        >
          {/* ── Left: Branding + Status Pill ── */}
          <a
            href="/#hero"
            onClick={(e) => handleNavClick(e, "hero")}
            className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0 group min-w-0"
            aria-label="Muhammad Saad Portfolio Home"
          >

            <div className="flex flex-col text-left min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="font-heading font-bold text-base sm:text-lg tracking-tight text-ink group-hover:text-brand transition-colors whitespace-nowrap">
                  Muhammad Saad
                </span>
              </div>
            </div>
          </a>

          {/* ── Center: Nav Links (Desktop) ── */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.label}
                  href={`/#${item.href}`}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={cn(
                    "relative px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 whitespace-nowrap",
                    isActive
                      ? "text-brand"
                      : "text-body hover:text-ink"
                  )}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>

          {/* ── Right Actions: Language + Resume + Order Your App + Menu Toggle ── */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Language Selector Dropdown */}
            <div className="hidden min-[380px]:block">
              <LanguageSelector variant="navbar" />
            </div>

            {/* Resume button (hidden on mobile, visible from tablet up) */}
            <button
              onClick={downloadCV}
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold text-body hover:text-ink bg-mist hover:bg-line border border-line transition-all whitespace-nowrap shrink-0"
              title="Download CV"
            >
              <Download className="w-3.5 h-3.5 text-brand shrink-0" />
              <span>{t.nav.resume}</span>
            </button>

            {/* Primary Order Your App CTA (Shortened label on very small screens) */}
            <a
              href="https://wa.me/923346664252?text=Hi%20Saad,%20I%20would%20like%20to%20start%20a%20project"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("contact_whatsapp", { source: "navbar_order_app" })}
              className="inline-flex items-center gap-1 px-3 sm:px-4 py-2 rounded-lg text-sm sm:text-sm font-bold text-white transition-all whitespace-nowrap shrink-0 bg-brand hover:bg-brand-dark"
            >
              <span className="hidden sm:inline">{t.nav.orderApp}</span>
              <span className="sm:hidden">WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </a>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-9 h-9 rounded-lg bg-mist hover:bg-line border border-line flex items-center justify-center text-body hover:text-ink transition-all cursor-pointer shrink-0"
              aria-label="Toggle navigation"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="w-4 h-4 text-brand" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </nav>

        {/* ── Mobile Navigation Drawer with Backdrop ── */}
          {isMobileMenuOpen && (
            <>
              {/* Backdrop */}
              <div
                onClick={() => setIsMobileMenuOpen(false)}
                className="fixed inset-x-0 top-16 bottom-0 z-40 bg-ink/40 lg:hidden pointer-events-auto"
              />

              {/* Floating Menu Drawer */}
              <div
                className="fixed top-[4.5rem] left-3 right-3 sm:left-6 sm:right-6 z-50 lg:hidden max-w-lg mx-auto bg-white border border-line rounded-2xl p-5 overflow-hidden max-h-[calc(100vh-5rem)] flex flex-col justify-between pointer-events-auto space-y-4"
              >
                {/* Drawer Header */}
                <div className="flex items-center justify-between pb-3 border-b border-line">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-brand" />
                    <span className="text-sm font-semibold text-brand">
                      {t.nav.availableForHire}
                    </span>
                  </div>
                  <span className="text-sm text-soft font-semibold">
                    Navigation
                  </span>
                </div>

                {/* Nav links grid */}
                <div className="grid grid-cols-2 gap-2">
                  {navItems.map((item) => (
                    <a
                      key={item.label}
                      href={`/#${item.href}`}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={cn(
                        "px-3 py-2.5 rounded-lg text-sm font-semibold text-center transition-colors",
                        activeSection === item.href
                          ? "text-brand bg-brand-soft border border-brand/30 font-bold"
                          : "text-body hover:text-ink bg-mist border border-line"
                      )}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>

                {/* Language drawer selector */}
                <LanguageSelector variant="drawer" />

                {/* Drawer CTAs */}
                <div className="pt-2 flex gap-2">
                  <button
                    onClick={downloadCV}
                    className="flex-1 py-2.5 rounded-lg text-sm font-semibold text-body bg-mist hover:bg-line border border-line flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5 text-brand" />
                    <span>{t.nav.resume} (PDF)</span>
                  </button>
                  <a
                    href="https://wa.me/923346664252?text=Hi%20Saad,%20I%20would%20like%20to%20discuss%20a%20project"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 rounded-lg text-sm font-bold text-center text-white transition-all flex items-center justify-center gap-1.5 bg-brand hover:bg-brand-dark"
                  >
                    <span>Instant WhatsApp</span>
                  </a>
                </div>
              </div>
            </>
          )}
      </div>
    </header>
  );
};

export default Navbar;
