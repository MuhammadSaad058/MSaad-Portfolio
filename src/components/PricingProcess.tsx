import SectionHeading from "@/components/SectionHeading";
import { Check, ArrowRight, ShieldCheck, Clock, Zap, MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const PricingProcess = () => {
  const { t } = useLanguage();
  const scrollToContact = () => {
    const section = document.getElementById("contact");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const tiers = [
    {
      name: "Startup MVP Sprint",
      badge: "Best for a first version",
      tagline: "Turn your concept or Figma designs into a live, investor-ready mobile app fast.",
      price: "$1,800",
      priceSub: "Starting from",
      timeline: "2 to 4 Weeks",
      idealFor: "Early-stage founders, startup ideators & entrepreneurs needing fast market validation.",
      features: [
        "Cross-platform iOS & Android single codebase (React Native / Flutter)",
        "Authentication (Email, Google, Apple Sign-In & biometrics)",
        "Cloud backend setup (Firebase or Supabase)",
        "Real-time database, cloud storage & security rules",
        "Core 5–8 screens engineered with 60fps animations",
        "App Store & Google Play Store submission & approval",
        "100% source code ownership & GitHub repo transfer",
        "14-day post-launch bug warranty",
      ],
      popular: true,
      ctaText: "Launch MVP Sprint",
    },
    {
      name: "Complete Production App",
      badge: "Full-Featured Platform",
      tagline: "End-to-end full-scale mobile ecosystem with custom web admin command center.",
      price: "$3,500",
      priceSub: "Starting from",
      timeline: "4 to 8 Weeks",
      idealFor: "Funded startups, growing businesses & companies replacing legacy mobile applications.",
      features: [
        "Everything in Startup MVP Sprint",
        "10–18 production screens with complex user flows",
        "Custom React.js web admin portal & executive analytics dashboard",
        "Stripe payments, subscriptions (IAP) & automated payout splitting",
        "Hardware sensors: GPS geofencing, camera, QR/barcode scanner",
        "Push notification campaigns via FCM & Apple APNs",
        "Role-based access control (RBAC) & audit logs",
        "30-day post-launch warranty & monitoring",
      ],
      popular: false,
      ctaText: "Build Production App",
    },
    {
      name: "Dedicated Monthly Engineering",
      badge: "Continuous Velocity",
      tagline: "Your senior engineer on demand for continuous sprints and feature releases.",
      price: "$1,500",
      priceSub: "Per month / flexible",
      timeline: "Ongoing Retainer",
      idealFor: "Scale-ups and product teams requiring dedicated senior velocity without agency fees.",
      features: [
        "Direct Slack / WhatsApp communication with sub-2hr response time",
        "Weekly TestFlight & Google Play Internal test releases",
        "Continuous feature delivery, API integrations & bug fixes",
        "Performance optimization (Hermes engine, Reanimated 3)",
        "App Store & Google Play compliance upgrades (new SDK targets)",
        "Zero long-term lock-in: pause or cancel anytime",
      ],
      popular: false,
      ctaText: "Hire on Retainer",
    },
  ];

  return (
    <section id="pricing" className="py-16 lg:py-24 relative bg-transparent border-t border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="mb-10 lg:mb-14">
          <SectionHeading title={t.pricing.title} subtitle={t.pricing.subtitle} />

          {/* Quick Unblock Pill */}
          <div className="mt-6">
            <a
              href="https://wa.me/923346664252?text=Hi%20Saad,%20I%20would%20like%20to%20book%20a%20consultation%20call%20for%20my%20app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-brand hover:text-brand-dark underline underline-offset-4"
            >
              <span>{t.pricing.unblockPill}</span>
            </a>
          </div>
        </div>

        {/* 3 Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier, idx) => (
            <div
              key={idx}
              className={`rounded-xl p-7 sm:p-8 flex flex-col justify-between relative transition-all duration-300 ${
                tier.popular
                ? "bg-white border-2 border-brand"
                : "bg-white border border-line hover:border-line-strong"
                }`}
            >

              <div>
                <span
                  className={`text-sm font-semibold px-2.5 py-1 rounded-md inline-block mb-4 ${
                    tier.popular ? "bg-brand text-white" : "bg-mist text-body"
                  }`}
                >
                  {tier.badge}
                </span>
                
                <h3 className="text-2xl font-bold font-heading text-ink mb-2">
                  {tier.name}
                </h3>
                <p className="text-sm text-soft leading-relaxed mb-6">
                  {tier.tagline}
                </p>

                {/* Price block */}
                <div className="mb-6 pb-6 border-b border-line">
                  <div className="text-sm text-soft font-semibold">
                    {tier.priceSub}
                  </div>
                  <div className="text-4xl font-bold font-heading text-ink tracking-tight mt-0.5">
                    {tier.price}
                  </div>
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-brand mt-2">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Timeline: {tier.timeline}</span>
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-3 mb-8">
                  <div className="text-sm font-semibold text-body mb-2">
                    What's included
                  </div>
                  {tier.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2.5 text-sm text-body leading-normal">
                      <div className="w-4 h-4 rounded-full bg-brand-soft text-brand flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action */}
              <button
                onClick={scrollToContact}
                className={`w-full py-3.5 px-4 rounded-lg text-sm font-bold transition-all duration-200 flex items-center justify-center gap-1.5 ${
                tier.popular
                ? "text-white bg-brand hover:bg-brand-dark"
                : "bg-white hover:bg-mist text-ink border border-line-strong"
                }`}
              >
                <span>{tier.ctaText}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PricingProcess;

