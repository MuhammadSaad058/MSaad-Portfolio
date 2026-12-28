import SectionHeading from "@/components/SectionHeading";
import { useState } from "react";
import { MessageCircle, Mail, Phone, MapPin, Download, Send, CheckCircle2, ArrowRight, ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const ContactCTA = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "Something else",
    platform: "Not sure yet",
    budget: "Not sure yet",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const projectTypes = [
    "AI chatbot",
    "Business website",
    "Mobile app",
    "Web app / dashboard",
    "AI automation",
    "Game",
    "Something else",
  ];

  const platforms = [
    "Web",
    "iOS & Android",
    "Web + mobile",
    "Not sure yet",
  ];

  const budgets = [
    "Not sure yet",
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
    <section id="contact" className="py-16 lg:py-24 relative bg-mist border-t border-line">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="mb-10 lg:mb-14">
          <SectionHeading title={t.contact.title} subtitle={t.contact.subtitle} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct channels (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-xl bg-white border border-line space-y-6">
              <div>
                <h3 className="text-xl font-bold font-heading text-ink mb-2">
                  Talk to me directly
                </h3>
                <p className="text-sm text-soft leading-relaxed">
                  You talk directly to me, the person who will build your project.
                </p>
              </div>

              {/* Instant WhatsApp CTA */}
              <a
                href="https://wa.me/923346664252?text=Hi%20Saad,%20I%20have%20a%20project%20and%20would%20like%20to%20discuss"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-5 rounded-lg text-sm font-bold text-white transition-all flex items-center justify-center gap-2.5 bg-brand hover:bg-brand-dark"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Instant Chat on WhatsApp</span>
              </a>

              {/* Direct Channels */}
              <div className="space-y-3 pt-2">
                <a
                  href="mailto:msaadi252gb@gmail.com"
                  className="flex items-center gap-3.5 p-3.5 rounded-lg bg-mist hover:bg-line border border-line transition-colors group"
                >
                  <div className="w-9 h-9 rounded-lg bg-brand-soft text-brand flex items-center justify-center flex-shrink-0 transition-transform">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm text-soft font-semibold">Email</div>
                    <div className="text-sm font-semibold text-ink group-hover:text-brand transition-colors">
                      msaadi252gb@gmail.com
                    </div>
                  </div>
                </a>

                <a
                  href="tel:+923346664252"
                  className="flex items-center gap-3.5 p-3.5 rounded-lg bg-mist hover:bg-line border border-line transition-colors group"
                >
                  <div className="w-9 h-9 rounded-lg bg-brand-soft text-brand flex items-center justify-center flex-shrink-0 transition-transform">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm text-soft font-semibold">Phone</div>
                    <div className="text-sm font-semibold text-ink group-hover:text-brand transition-colors">
                      +92 334 6664252
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-3.5 rounded-lg bg-mist border border-line">
                  <div className="w-9 h-9 rounded-lg bg-brand-soft text-brand flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm text-soft font-semibold">Location</div>
                    <div className="text-sm font-semibold text-ink">
                      Islamabad, Pakistan (UTC+5) • Remote Worldwide
                    </div>
                  </div>
                </div>
              </div>

              {/* Download Resume button */}
              <button
                onClick={downloadCV}
                className="w-full py-3 px-4 rounded-lg text-sm font-semibold text-body bg-mist hover:bg-line border border-line hover:border-line-strong transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Professional CV (PDF)</span>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Project Inquiry Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-8 rounded-xl bg-white border border-line">
              <div className="flex items-center gap-2 text-ink text-xl font-bold font-heading mb-6">
                <span>Send a project brief</span>
              </div>

              {submitted ? (
                <div className="p-8 rounded-lg bg-brand-soft border border-brand/30 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-brand mx-auto" />
                  <h4 className="text-lg font-bold font-heading text-ink">Your email is ready</h4>
                  <p className="text-sm text-body max-w-md mx-auto">
                    Your email client has opened with your brief pre-filled. You can also chat directly on WhatsApp for an immediate response.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-semibold text-body mb-1.5">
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
                        className="w-full px-4 py-2.5 rounded-lg bg-white border border-line text-ink text-sm placeholder:text-soft focus:outline-none focus:border-brand transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-semibold text-body mb-1.5">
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
                        className="w-full px-4 py-2.5 rounded-lg bg-white border border-line text-ink text-sm placeholder:text-soft focus:outline-none focus:border-brand transition-colors"
                      />
                    </div>
                  </div>

                  {/* 1. What do you need built? */}
                  <div className="space-y-2">
                    <label className="block text-sm text-body font-semibold">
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
                            className={`px-3 py-1.5 rounded-lg text-sm transition-all cursor-pointer ${
                active
                ? "text-white font-semibold border border-brand/30 bg-brand hover:bg-brand-dark"
                : "bg-white text-soft hover:text-ink border border-line hover:border-brand/30"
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
                    <label className="block text-sm text-body font-semibold">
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
                            className={`px-3 py-1.5 rounded-lg text-sm transition-all cursor-pointer ${
                active
                ? "text-white font-semibold border border-brand/30 bg-brand hover:bg-brand-dark"
                : "bg-white text-soft hover:text-ink border border-line hover:border-brand/30"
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
                    <label className="block text-sm text-body font-semibold">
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
                            className={`px-3 py-1.5 rounded-lg text-sm transition-all cursor-pointer ${
                active
                ? "text-white font-semibold border border-brand/30 bg-brand hover:bg-brand-dark"
                : "bg-white text-soft hover:text-ink border border-line hover:border-brand/30"
                }`}
                          >
                            {b}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-semibold text-body mb-1.5">
                      Project Details / Features Overview *
                    </label>
                    <textarea
                        id="contact-message"
                        name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="What do you want to build, who is it for, and when do you need it?"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-line text-ink text-sm placeholder:text-soft focus:outline-none focus:border-brand transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-lg font-bold text-sm text-white transition-all flex items-center justify-center gap-2 bg-brand hover:bg-brand-dark"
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

