import { useParams, Link } from "react-router-dom";
import { projectsData, ProjectItem } from "@/data/projectsData";
import { useLanguage } from "@/context/LanguageContext";
import ProjectPoster from "@/components/ProjectPoster";
import Footer from "@/components/Footer";
import NotFound from "./NotFound";
import { Apple, Play, ExternalLink, ArrowLeft, Check, ShieldCheck, Zap, Sparkles, MessageCircle, Mail } from "lucide-react";

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();

  const project: ProjectItem | undefined = projectsData.find((p) => p.id === id);

  const { t } = useLanguage();

  if (!project) return <NotFound />;

  const text = t.projectsData[project.id];
  const index = projectsData.indexOf(project);
  const related = [1, 2, 3, 4].map((step) => projectsData[(index + step) % projectsData.length]);

  return (
    <>
    <article className="pt-28 pb-20 relative bg-transparent min-h-screen">

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 text-xs text-slate-400">
            <li>
              <Link to="/" className="hover:text-cyan-400 transition-colors">
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <a href="/#projects" className="hover:text-cyan-400 transition-colors">
                Projects
              </a>
            </li>
            <li>/</li>
            <li className="text-cyan-300 font-semibold" aria-current="page">
              {project.title}
            </li>
          </ol>
        </nav>


        {/* Header Block */}
        <header className="mb-12">

          <h1 className="text-3xl sm:text-5xl font-black font-heading text-white tracking-tight leading-tight mb-4">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-cyan-300 font-medium mb-6">
            {project.roleSubtitle}
          </p>

          <p className="text-slate-300 text-base sm:text-lg max-w-3xl leading-relaxed">
            {text?.summary || project.summary}
          </p>

          {/* Store & Demo Badges */}
          <div className="flex flex-wrap gap-3 pt-6">
            {project.appStoreUrl && (
              <a
                href={project.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white border border-cyan-500/30 text-xs font-bold transition-all"
              >
                <Apple className="w-4 h-4 text-cyan-400" />
                <span>Download on App Store</span>
              </a>
            )}

            {project.playStoreUrl && (
              <a
                href={project.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white border border-emerald-400/40 text-xs font-bold transition-all"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Get it on Google Play</span>
              </a>
            )}

            {project.webUrl && (
              <a
                href={project.webUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-cyan-300 border border-cyan-500/30 text-xs font-semibold transition-all"
              >
                <ExternalLink className="w-4 h-4 text-cyan-400" />
                <span>Visit Live Platform</span>
              </a>
            )}
          </div>
        </header>

        {/* Visual Showcase & Metrics Grid */}
        <section aria-labelledby="showcase-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16 p-6 sm:p-8 rounded-3xl bg-[#0d1424] border border-white/[0.08]">
          <h2 id="showcase-heading" className="sr-only">Project Metrics and Interface Showcase</h2>

          {/* Left: Phone Preview */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-60 sm:w-68 aspect-[9/18.8] rounded-[36px] p-2.5 bg-slate-900 border-2 border-cyan-500/30 overflow-hidden relative group">
              <img
                src={project.fullImage}
                alt={project.imageAlt}
                width={300}
                height={626}
                className="w-full h-full object-cover rounded-[28px]"
                loading="eager"
              />
            </div>
          </div>

          {/* Right: Metrics & Tech Breakdown */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              {project.metrics.map((m, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                  <div className="text-xs font-semibold text-slate-400">
                    {m.label}
                  </div>
                  <div className="text-base sm:text-lg font-bold font-heading text-white mt-1">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Complete Tech Arsenal */}
            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
              <div className="text-xs font-bold text-slate-400 mb-3">
                Technologies &amp; Libraries Used
              </div>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-semibold px-3 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {project.gallery && (
          <section aria-labelledby="screens-heading" className="mb-16">
            <h2 id="screens-heading" className="text-2xl sm:text-3xl font-bold font-heading text-white">
              Inside the app
            </h2>
            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-8">
              {project.gallery.map((screen) => (
                <figure key={screen.src}>
                  <img
                    src={screen.src}
                    alt={screen.alt}
                    width={600}
                    height={1154}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto rounded-2xl border border-white/10"
                  />
                  <figcaption className="mt-3 text-sm text-slate-300">{screen.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Narrative Deep Dive: Challenge, Solution, Contribution */}
        <section aria-labelledby="technical-details-heading" className="space-y-12 mb-16">
          <h2 id="technical-details-heading" className="text-2xl sm:text-3xl font-bold font-heading text-white">
            Technical Architecture &amp; Engineering Decisions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* The Problem */}
            <div className="p-6 sm:p-7 rounded-2xl bg-[#0d1424] border border-white/[0.08]">
              <h3 className="text-lg font-bold font-heading text-slate-200 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <span>The Problem Being Solved</span>
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {text?.problem || project.problem}
              </p>
            </div>

            {/* The Solution */}
            <div className="p-6 sm:p-7 rounded-2xl bg-[#0d1424] border border-cyan-500/20">
              <h3 className="text-lg font-bold font-heading text-cyan-300 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <span>The Engineered Solution</span>
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {text?.solution || project.solution}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Challenges & Decisions */}
            <div className="p-6 sm:p-7 rounded-2xl bg-[#0d1424] border border-white/[0.08]">
              <h3 className="text-lg font-bold font-heading text-cyan-300 mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span>Key Engineering Challenges</span>
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {project.challenges}
              </p>
            </div>

            {/* Role & Contribution */}
            <div className="p-6 sm:p-7 rounded-2xl bg-[#0d1424] border border-white/[0.08]">
              <h3 className="text-lg font-bold font-heading text-emerald-300 mb-3 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>My Role &amp; Contribution</span>
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {project.roleAndContribution}
              </p>
            </div>
          </div>

          {/* Highlights List */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0d1424] border border-white/[0.08]">
            <h3 className="text-lg font-bold font-heading text-white mb-4">
              Notable System Features &amp; Implementation Highlights
            </h3>
            <div className="space-y-3">
              {(text?.highlights || project.highlights).map((h, idx) => (
                <div key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                  <Check className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Direct Conversion CTA Section */}
        <section aria-labelledby="cta-heading" className="p-8 sm:p-10 rounded-3xl bg-[#0d1424] border border-white/10 text-center relative overflow-hidden">
          <h2 id="cta-heading" className="text-2xl sm:text-3xl font-bold font-heading text-white mb-3">
            Want something like this for your business?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto mb-8">
            I build mobile apps, websites, AI chatbots and games, from the first idea to launch.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://wa.me/923346664252"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-slate-950 transition-all bg-emerald-400 hover:bg-emerald-300"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Discuss Project on WhatsApp</span>
            </a>

            <a
              href="mailto:msaadi252gb@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-200 bg-white/[0.06] hover:bg-white/[0.1] border border-cyan-500/30 transition-all"
            >
              <Mail className="w-4 h-4 text-cyan-400" />
              <span>Send Project Brief via Email</span>
            </a>
          </div>
        </section>

        <section aria-labelledby="more-heading" className="mt-20">
          <h2 id="more-heading" className="text-2xl sm:text-3xl font-bold font-heading text-white">
            More case studies
          </h2>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-10">
            {related.map((p) => (
              <ProjectPoster key={p.id} project={p} />
            ))}
          </div>
        </section>
      </div>
    </article>
    <Footer />
    </>
  );
};

export default ProjectDetail;
