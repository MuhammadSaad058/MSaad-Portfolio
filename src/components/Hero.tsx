import { ArrowRight, Download } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { trackEvent } from "@/lib/analytics";

/** Keeps "Full-Stack" and "AI Developer" whole when the headline wraps. */
const keepTogether = (text: string) =>
  text.split(/(Full-Stack|AI Developer)/).map((part, i) =>
    part === "Full-Stack" || part === "AI Developer" ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    )
  );

const Hero = () => {
  const { t } = useLanguage();

  const stats = [
    { value: "11+", label: t.hero.appsShipped },
    { value: "2+", label: t.hero.experience },
    { value: "100%", label: t.hero.storePass },
  ];

  return (
    <section id="hero" className="relative pt-28 lg:pt-32 pb-12 lg:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-7 lg:pb-14">
            <p className="flex items-center gap-2.5 text-sm font-medium text-body mb-6">
              <span className="w-2 h-2 rounded-full bg-brand shrink-0" />
              {t.hero.badge}
            </p>

            <h1 className="font-heading tracking-tight">
              <span className="block text-lg sm:text-xl font-semibold text-brand mb-3 tracking-normal">
                Muhammad Saad
              </span>
              <span className="block text-4xl sm:text-5xl xl:text-6xl font-bold text-ink leading-[1.08] text-balance">
                {keepTogether(t.hero.headlinePart1)}
              </span>
              <span className="block mt-3 text-2xl sm:text-3xl xl:text-4xl font-medium text-soft leading-tight text-balance">
                {t.hero.headlinePart2}
              </span>
            </h1>

            <p className="mt-6 text-body text-base sm:text-lg max-w-2xl leading-relaxed text-pretty">
              {t.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg font-bold text-sm text-white bg-brand hover:bg-brand-dark transition-colors"
              >
                <span>{t.hero.exploreApps}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/Muhammad_Saad_CV.pdf"
                download
                onClick={() => trackEvent("resume_download", { source: "hero" })}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg font-semibold text-sm text-ink border border-line-strong hover:border-line-strong hover:bg-line transition-colors"
              >
                <Download className="w-4 h-4 text-brand" />
                <span>{t.about.downloadResume}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <img
              src="/profile-portrait.webp"
              srcSet="/profile-portrait-480.webp 480w, /profile-portrait.webp 760w"
              sizes="(min-width: 1024px) 480px, 92vw"
              alt="Muhammad Saad, full-stack AI developer"
              width={760}
              height={1013}
              fetchPriority="high"
              className="w-full max-w-md lg:max-w-none mx-auto aspect-[4/5] object-cover object-[center_15%] rounded-2xl border border-line"
            />
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-3 gap-x-4 sm:gap-x-6 border-t border-line pt-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end">
              <dt className="text-sm text-soft mt-1">{stat.label}</dt>
              <dd className="text-2xl sm:text-4xl font-bold font-heading text-ink">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Hero;
