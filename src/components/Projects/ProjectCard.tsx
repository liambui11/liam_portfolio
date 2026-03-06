import { type FC, useRef, useLayoutEffect } from "react";
import { ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import type { Project } from "../../types";

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: FC<ProjectCardProps> = ({ project }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const el = cardRef.current;
      if (!el) return;

      const onMouseEnter = () => {
        gsap.to(el, { y: -6, duration: 0.25, ease: "power2.out" });
      };
      const onMouseLeave = () => {
        gsap.to(el, { y: 0, duration: 0.25, ease: "power2.out" });
      };

      el.addEventListener("mouseenter", onMouseEnter);
      el.addEventListener("mouseleave", onMouseLeave);

      return () => {
        el.removeEventListener("mouseenter", onMouseEnter);
        el.removeEventListener("mouseleave", onMouseLeave);
      };
    }, cardRef);

    return () => ctx.revert();
  }, []);

  return (
    <Link
      to={`/project/${project.id}`}
      className={`block h-full ${project.featured ? "md:col-span-2" : ""}`}
    >
      <div
        ref={cardRef}
        data-gsap="project-card"
        className="bg-white rounded-2xl p-8 border border-gray-100 flex flex-col justify-between h-full transition-shadow hover:shadow-xl group"
      >
        <div>
          <div className="flex justify-between items-start mb-6">
            <span className="font-serif text-5xl text-gray-100 leading-none group-hover:text-red/10 transition-colors">
              {project.num}
            </span>
            <span className="text-3xl" role="img" aria-label="project-emoji">
              {/* {project.emoji} */}
            </span>
          </div>

          <h3 className="font-serif text-2xl text-black mb-3 group-hover:text-red transition-colors">
            {project.title}
          </h3>
          <p className="text-gray-500 font-light leading-relaxed mb-6">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-8">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="bg-gray-100 text-gray-700 text-[10px] font-semibold px-2.5 py-1 rounded-md uppercase tracking-wider"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xs font-semibold text-red uppercase tracking-widest flex items-center gap-2">
            View Project Details <ExternalLink size={14} />
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProjectCard;
