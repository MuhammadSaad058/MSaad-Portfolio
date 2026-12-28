import SectionHeading from "@/components/SectionHeading";
import ProjectPoster from "@/components/ProjectPoster";
import { useLanguage } from "@/context/LanguageContext";
import { projectsData } from "@/data/projectsData";

const Projects = () => {
  const { t } = useLanguage();

  return (
    <section id="projects" className="py-16 lg:py-24 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title={t.projects.title} subtitle={t.projects.subtitle} />
        <div className="mt-10 lg:mt-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-4 sm:gap-x-6 gap-y-10 lg:gap-y-14">
          {projectsData.map((project) => (
            <ProjectPoster key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
