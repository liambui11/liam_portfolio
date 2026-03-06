import { type FC, useRef, useLayoutEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Github, ExternalLink, ArrowLeft } from "lucide-react";
import gsap from "gsap";
import { projects } from "../../data/projects";

const ProjectDetail: FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const project = projects.find((p) => p.id === Number(id));
  const sectionRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    if (!project) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-gsap="detail-content"]', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [project]);

  if (!project) {
    return (
      <div className="h-screen flex flex-col items-center justify-center text-center px-10">
        <h1 className="font-serif text-4xl mb-4">Project not found</h1>
        <Link
          to="/"
          className="text-red font-semibold flex items-center gap-2 hover:underline"
        >
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </div>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="min-h-screen py-24 px-10 max-w-5xl mx-auto"
    >
      <button
        onClick={() => navigate("/")}
        className="mb-12 text-gray-500 hover:text-red transition-colors flex items-center gap-2 font-medium"
      >
        <ArrowLeft size={18} /> Back
      </button>

      <div data-gsap="detail-content">
        <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-red flex items-center gap-2 mb-4">
          <span className="w-8 h-px bg-red"></span>
          Project {project.num}
        </div>
        <h1 className="font-serif text-5xl md:text-6xl text-black leading-tight mb-8">
          {project.title}
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-12">
        <div className="md:col-span-2" data-gsap="detail-content">
          <h2 className="text-xl font-serif text-black mb-4">Overview</h2>
          <p className="text-gray-500 font-light leading-relaxed text-lg mb-8">
            {project.description}
          </p>

          <div className="bg-white rounded-2xl p-8 border border-gray-100 mb-12 flex items-center justify-center text-8xl grayscale hover:grayscale-0 transition-all duration-500">
            {project.emoji}
          </div>

          {project.images && project.images.length > 0 && (
            <div className="space-y-8 mt-12">
              <h2 className="text-xl font-serif text-black mb-4">Gallery</h2>
              <div className="grid grid-cols-1 gap-6">
                {project.images.map((image, index) => (
                  <div
                    key={index}
                    data-gsap="detail-content"
                    className="overflow-hidden rounded-2xl border border-gray-100 bg-white"
                  >
                    <img
                      src={image}
                      alt={`${project.title} screenshot ${index + 1}`}
                      className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-10" data-gsap="detail-content">
          <div>
            <h3 className="text-xs font-semibold tracking-wider uppercase text-black mb-4">
              Technologies
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="bg-gray-100 text-gray-700 text-[10px] font-semibold px-3 py-1.5 rounded-md uppercase tracking-wider"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider uppercase text-black mb-4">
              Links
            </h3>
            <div className="flex flex-col gap-4">
              {project.github !== "#" && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-500 hover:text-red transition-colors"
                >
                  <Github size={20} />
                  <span className="font-medium">GitHub Repository</span>
                </a>
              )}
              {project.live !== "#" && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-500 hover:text-red transition-colors"
                >
                  <ExternalLink size={20} />
                  <span className="font-medium">Live Application</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectDetail;
