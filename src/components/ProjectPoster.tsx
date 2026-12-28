import { Link } from "react-router-dom";
import { ProjectItem } from "@/data/projectsData";
import { useLanguage } from "@/context/LanguageContext";
import { trackEvent } from "@/lib/analytics";

/** App-store style poster that links to the project's own case-study page. */
const ProjectPoster = ({ project }: { project: ProjectItem }) => {
  const { t } = useLanguage();
  const badges = t.projects.badges;
  const store = {
    both: badges.iosAndroidLive,
    appStore: badges.appStoreLive,
    googlePlay: badges.googlePlayLive,
    production: badges.productionApp,
  }[project.liveStoreType];
  const field = project.roleSubtitle.split("•").pop()?.trim();

  return (
    <Link
      to={`/projects/${project.id}`}
      onClick={() =>
        trackEvent("project_case_study_view", { project_id: project.id, project_title: project.title })
      }
      className="group block rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
    >
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1424]">
        <img
          src={project.posterImage}
          alt={project.imageAlt}
          width={480}
          height={1040}
          loading="lazy"
          decoding="async"
          className="w-full aspect-[6/13] object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
        />
      </div>
      <h3 className="mt-4 text-lg font-bold font-heading text-white group-hover:text-cyan-300 transition-colors">
        {project.title}
      </h3>
      <p className="mt-0.5 text-sm text-slate-400 leading-snug">{field}</p>
      <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-emerald-300">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
        {store}
      </p>
    </Link>
  );
};

export default ProjectPoster;
