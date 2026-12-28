import SectionHeading from "@/components/SectionHeading";
import { useState } from "react";
import { MessageCircle, Mail, Phone, MapPin, Download, Send, CheckCircle2, ArrowRight, Sparkles, ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const ContactCTA = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "MVP Sprint (2-4 wks)",
    platform: "iOS & Android",
    budget: "$2,500 - $5,000",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const projectTypes = [
    "MVP Sprint (2-4 wks)",
    "Complete Mobile App",
    "Agora Audio/Video WebRTC",
    "App Store Publishing / Rescue",
    "Dedicated Retainer",
  ];

  const platforms = [
    "iOS & Android",
    "iOS Only",
    "Android Only",
    "Mobile + Web",
  ];

  const budgets = [
    "< $2,500",
    "$2,500 - $5,000",
    "$5,000 - $10,000",
    "$10,000+",
  ];

  const downloadCV = () => {
    const link = document.createElement("a");
    link.href = "/Muhammad_Saad_CV.pdf";
    link.download = "Muhammad_Saad_CV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project Inquiry: ${formData.projectType} (${formData.platform}) from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nProject Type: ${formData.projectType}\nTarget Platform: ${formData.platform}\nBudget Range: ${formData.budget}\n\nProject Brief:\n${formData.message}`
    );
    window.open(`mailto:msaadi252gb@gmail.com?subject=${subject}&body=${body}`, "_blank");
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 lg:py-24 relative bg-transparent border-t border-white/[0.06]">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="mb-10 lg:mb-14">
          <SectionHeading title={t.contact.title} subtitle={t.contact.subtitle} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct channels (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-2xl bg-[#0d1424] border border-white/[0.08] space-y-6">
              <div>
                <h3 className="text-xl font-bold font-heading text-white mb-2">
                  Direct Engineering Access
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Have a question, wireframe, or urgent store publishing deadline? Reach out directly — no agency sales reps, just direct senior mobile engineering.
                </p>
              </div>

              {/* Instant WhatsApp CTA */}
              <a
                href="https://wa.me/923346664252?text=Hi%20Saad,%20I%20have%20a%20mobile%20app%20project%20and%20would%20like%20to%20discuss"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-5 rounded-xl text-sm font-bold text-slate-950 transition-all flex items-center justify-center gap-2.5 bg-emerald-400 hover:bg-emerald-300"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Instant Chat on WhatsApp</span>
              </a>

              {/* Direct Channels */}
              <div className="space-y-3 pt-2">
                <a
                  href="mailto:msaadi252gb@gmail.com"
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] transition-colors group"
                >
                  <div className="w-9 h-9 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center flex-shrink-0 transition-transform">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-semibold">Email</div>
                    <div className="text-xs font-semibold text-slate-200 group-hover:text-cyan-300 transition-colors">
                      msaadi252gb@gmail.com
                    </div>
                  </div>
                </a>

                <a
                  href="tel:+923346664252"
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] transition-colors group"
                >
                  <div className="w-9 h-9 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center flex-shrink-0 transition-transform">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-semibold">Phone</div>
                    <div className="text-xs font-semibold text-slate-200 group-hover:text-cyan-300 transition-colors">
                      +92 334 6664252
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <div className="w-9 h-9 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-semibold">Location</div>
                    <div className="text-xs font-semibold text-slate-200">
                      Islamabad, Pakistan (UTC+5) • Remote Worldwide
                    </div>
                  </div>
                </div>
              </div>

              {/* Download Resume button */}
              <button
                onClick={downloadCV}
                className="w-full py-3 px-4 rounded-xl text-xs font-semibold text-slate-300 bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-white/20 transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Professional CV (PDF)</span>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Project Inquiry Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-8 rounded-2xl bg-[#0d1424] border border-white/[0.08]">
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold font-heading mb-6">
                <Sparkles className="w-4 h-4" />
                <span>Send Direct Project Brief</span>
              </div>

              {submitted ? (
                <div className="p-8 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                  <h4 className="text-lg font-bold font-heading text-white">Inquiry Initialized!</h4>
                  <p className="text-xs text-slate-300 max-w-md mx-auto">
                    Your email client has opened with your brief pre-filled. You can also chat directly on WhatsApp for an immediate response.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Alex Morgan"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#080d19] border border-white/10 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Your Email *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@startup.io"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#080d19] border border-white/10 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 transition-colors"
                      />
                    </div>
                  </div>

                  {/* 1. What do you need built? */}
                  <div className="space-y-2">
                    <label className="block text-xs text-slate-300 font-semibold">
                      1. What do you need built?
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {projectTypes.map((type) => {
                        const active = formData.projectType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setFormData({ ...formData, projectType: type })}
                            className={`px-3 py-1.5 rounded-xl text-xs transition-all cursor-pointer ${
                active
                ? "text-slate-950 font-semibold border border-cyan-400/50 bg-cyan-400 hover:bg-cyan-300"
                : "bg-[#080d19] text-slate-400 hover:text-white border border-white/10 hover:border-cyan-500/30"
                }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 2. Target Platform */}
                  <div className="space-y-2">
                    <label className="block text-xs text-slate-300 font-semibold">
                      2. Target Platform
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {platforms.map((plat) => {
                        const active = formData.platform === plat;
                        return (
                          <button
                            key={plat}
                            type="button"
                            onClick={() => setFormData({ ...formData, platform: plat })}
                            className={`px-3 py-1.5 rounded-xl text-xs transition-all cursor-pointer ${
                active
                ? "text-slate-950 font-semibold shadow-sm border border-cyan-400/40 bg-cyan-400 hover:bg-cyan-300"
                : "bg-[#080d19] text-slate-400 hover:text-white border border-white/10 hover:border-cyan-500/30"
                }`}
                          >
                            {plat}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 3. Approximate Budget */}
                  <div className="space-y-2">
                    <label className="block text-xs text-slate-300 font-semibold">
                      3. Approximate Budget
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {budgets.map((b) => {
                        const active = formData.budget === b;
                        return (
                          <button
                            key={b}
                            type="button"
                            onClick={() => setFormData({ ...formData, budget: b })}
                            className={`px-3 py-1.5 rounded-xl text-xs transition-all cursor-pointer ${
                active
                ? "text-slate-950 font-semibold shadow-sm border border-cyan-400/40 bg-cyan-400 hover:bg-cyan-300"
                : "bg-[#080d19] text-slate-400 hover:text-white border border-white/10 hover:border-cyan-500/30"
                }`}
                          >
                            {b}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Project Details / Features Overview *
                    </label>
                    <textarea
                        id="contact-message"
                        name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your app idea, key features, target deadline, and whether you have Figma designs ready..."
                      className="w-full px-4 py-3 rounded-xl bg-[#080d19] border border-white/10 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-xl font-bold text-sm text-slate-950 transition-all flex items-center justify-center gap-2 bg-cyan-400 hover:bg-cyan-300"
                  >
                    <span>{t.contact.sendBrief}</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactCTA;

