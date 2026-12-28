import { useState, useRef, useEffect } from "react";
import { Globe, Check, ChevronDown } from "lucide-react";
import { useLanguage, languages, LanguageCode } from "@/context/LanguageContext";

interface LanguageSelectorProps {
  variant?: "navbar" | "drawer" | "footer";
}

const LanguageSelector = ({ variant = "navbar" }: LanguageSelectorProps) => {
  const { currentLanguage, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (code: LanguageCode) => {
    setLanguage(code);
    setIsOpen(false);
  };

  if (variant === "drawer") {
    return (
      <div className="space-y-2 pt-2 border-t border-line">
        <div className="flex items-center justify-between px-1">
          <span className="text-sm font-bold text-brand font-heading">
            Language / Idioma / 语言
          </span>
          <span className="text-sm text-soft font-semibold">
            {languages.length} Available
          </span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {languages.map((lang) => {
            const isSelected = currentLanguage.code === lang.code;
            return (
              <button
                key={lang.code}
                onClick={() => handleSelect(lang.code)}
                className={`flex items-center justify-between p-2 rounded-lg text-left transition-all border ${
                isSelected
                ? "bg-brand-soft border-brand/30 text-brand font-bold"
                : "bg-mist border-line hover:bg-line text-body"
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-base shrink-0">{lang.flag}</span>
                  <span className="text-sm truncate">{lang.nativeName}</span>
                </div>
                {isSelected && <Check className="w-3.5 h-3.5 text-brand shrink-0 ml-1" />}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div ref={dropdownRef} className="relative inline-block text-left">
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg text-sm font-semibold text-body hover:text-ink bg-mist hover:bg-line border border-line hover:border-brand/30 transition-all duration-200 shrink-0"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <span className="hidden sm:inline text-sm shrink-0">{currentLanguage.flag}</span>
        <span className="text-sm sm:text-sm font-bold font-heading">
          {currentLanguage.code.toUpperCase()}
        </span>
        <ChevronDown
          className={`w-3 h-3 sm:w-3.5 sm:h-3.5 text-soft transition-transform duration-200 ${
                isOpen ? "rotate-180 text-brand" : ""
                }`}
        />
      </button>

      {/* Dropdown Card Matching Screenshot Exact Design */}
        {isOpen && (
          <div
            className="absolute right-0 mt-2 w-72 rounded-xl bg-white border border-line p-3 z-50 overflow-hidden"
          >
            {/* Header: LANGUAGE — 5 AVAILABLE */}
            <div className="flex items-center justify-between px-2 pt-1 pb-2.5 border-b border-line mb-1.5">
              <span className="text-sm font-bold text-brand font-heading">
                LANGUAGE
              </span>
              <span className="text-sm font-semibold text-soft">
                {languages.length} AVAILABLE
              </span>
            </div>

            {/* Language Options List */}
            <div className="space-y-1">
              {languages.map((lang) => {
                const isSelected = currentLanguage.code === lang.code;
                return (
                  <button
                    key={lang.code}
                    onClick={() => handleSelect(lang.code)}
                    className={`w-full flex items-center justify-between p-2.5 rounded-lg text-left transition-all ${
                isSelected
                ? "bg-brand-soft border border-brand/30 text-ink font-bold"
                : "hover:bg-line text-body border border-transparent"
                }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-xl shrink-0 leading-none">{lang.flag}</span>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-ink tracking-wide">
                          {lang.nativeName}
                        </div>
                        <div className="text-sm text-soft font-normal">
                          {lang.name}
                        </div>
                      </div>
                    </div>

                    {isSelected && (
                      <Check className="w-4 h-4 text-brand shrink-0 ml-2" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
    </div>
  );
};

export default LanguageSelector;
