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
          <ol className="flex items-center gap-2 text-sm text-soft">
            <li>
              <Link to="/" className="hover:text-brand transition-colors">
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <a href="/#projects" className="hover:text-brand transition-colors">
                Projects
              </a>
            </li>
            <li>/</li>
            <li className="text-brand font-semibold" aria-current="page">
              {project.title}
            </li>
          </ol>
        </nav>


        {/* Header Block */}
        <header className="mb-12">

          <h1 className="text-3xl sm:text-5xl font-bold font-heading text-ink tracking-tight leading-tight mb-4">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-brand font-medium mb-6">
            {project.roleSubtitle}
          </p>

          <p className="text-body text-base sm:text-lg max-w-3xl leading-relaxed">
            {text?.summary || project.summary}
          </p>

          {/* Store & Demo Badges */}
          <div className="flex flex-wrap gap-3 pt-6">
            {project.appStoreUrl && (
              <a
                href={project.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-ink hover:bg-brand-dark text-white border border-ink text-sm font-bold transition-all"
              >
                <Apple className="w-4 h-4" />
                <span>Download on App Store</span>
              </a>
            )}

            {project.playStoreUrl && (
              <a
                href={project.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-ink hover:bg-brand-dark text-white border border-ink text-sm font-bold transition-all"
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
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white hover:bg-mist text-ink border border-line-strong text-sm font-semibold transition-all"
              >
                <ExternalLink className="w-4 h-4 text-brand" />
                <span>Visit Live Platform</span>
              </a>
            )}
          </div>
        </header>

        {/* Visual Showcase & Metrics Grid */}
        <section aria-labelledby="showcase-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16 p-6 sm:p-8 rounded-2xl bg-white border border-line">
          <h2 id="showcase-heading" className="sr-only">Project Metrics and Interface Showcase</h2>

          {/* Left: Phone Preview */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-60 sm:w-68 aspect-[9/18.8] rounded-[36px] p-2.5 bg-ink border border-line-strong overflow-hidden relative group">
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
                <div key={idx} className="p-4 rounded-xl bg-mist border border-line">
                  <div className="text-sm font-semibold text-soft">
                    {m.label}
                  </div>
                  <div className="text-base sm:text-lg font-bold font-heading text-ink mt-1">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Complete Tech Arsenal */}
            <div className="p-5 rounded-xl bg-mist border border-line">
              <div className="text-sm font-bold text-soft mb-3">
                Built with
              </div>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="text-sm font-semibold px-3 py-1 rounded-lg bg-brand-soft border border-brand/30 text-brand"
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
            <h2 id="screens-heading" className="text-2xl sm:text-3xl font-bold font-heading text-ink">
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
                    className="w-full h-auto rounded-xl border border-line"
                  />
                  <figcaption className="mt-3 text-sm text-body">{screen.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Narrative Deep Dive: Challenge, Solution, Contribution */}
        <section aria-labelledby="technical-details-heading" className="space-y-12 mb-16">
          <h2 id="technical-details-heading" className="text-2xl sm:text-3xl font-bold font-heading text-ink">
            How it was built
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* The Problem */}
            <div className="p-6 sm:p-7 rounded-xl bg-white border border-line">
              <h3 className="text-lg font-bold font-heading text-ink mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand" />
                <span>The problem</span>
              </h3>
              <p className="text-sm text-body leading-relaxed">
                {text?.problem || project.problem}
              </p>
            </div>

            {/* The Solution */}
            <div className="p-6 sm:p-7 rounded-xl bg-white border border-brand/30">
              <h3 className="text-lg font-bold font-heading text-brand mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand" />
                <span>The solution</span>
              </h3>
              <p className="text-sm text-body leading-relaxed">
                {text?.solution || project.solution}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Challenges & Decisions */}
            <div className="p-6 sm:p-7 rounded-xl bg-white border border-line">
              <h3 className="text-lg font-bold font-heading text-brand mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-brand" />
                <span>The hard part</span>
              </h3>
              <p className="text-sm text-body leading-relaxed">
                {project.challenges}
              </p>
            </div>

            {/* Role & Contribution */}
            <div className="p-6 sm:p-7 rounded-xl bg-white border border-line">
              <h3 className="text-lg font-bold font-heading text-brand mb-3 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-brand" />
                <span>My role</span>
              </h3>
              <p className="text-sm text-body leading-relaxed">
                {project.roleAndContribution}
              </p>
            </div>
          </div>

          {/* Highlights List */}
          <div className="p-6 sm:p-8 rounded-xl bg-white border border-line">
            <h3 className="text-lg font-bold font-heading text-ink mb-4">
              Highlights
            </h3>
            <div className="space-y-3">
              {(text?.highlights || project.highlights).map((h, idx) => (
                <div key={idx} className="flex items-start gap-3 text-sm text-body">
                  <Check className="w-4 h-4 text-brand flex-shrink-0 mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Direct Conversion CTA Section */}
        <section aria-labelledby="cta-heading" className="p-8 sm:p-10 rounded-2xl bg-white border border-line text-center relative overflow-hidden">
          <h2 id="cta-heading" className="text-2xl sm:text-3xl font-bold font-heading text-ink mb-3">
            Want something like this for your business?
          </h2>
          <p className="text-body text-sm sm:text-base max-w-2xl mx-auto mb-8">
            I build mobile apps, websites, AI chatbots and games, from the first idea to launch.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://wa.me/923346664252"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg font-bold text-sm text-white transition-all bg-brand hover:bg-brand-dark"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Discuss Project on WhatsApp</span>
            </a>

            <a
              href="mailto:msaadi252gb@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg font-semibold text-sm text-ink bg-mist hover:bg-line border border-brand/30 transition-all"
            >
              <Mail className="w-4 h-4 text-brand" />
              <span>Send Project Brief via Email</span>
            </a>
          </div>
        </section>

        <section aria-labelledby="more-heading" className="mt-20">
          <h2 id="more-heading" className="text-2xl sm:text-3xl font-bold font-heading text-ink">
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
