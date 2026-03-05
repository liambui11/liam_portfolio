import { useRef, useLayoutEffect } from "react";
import type { FC } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skills } from "../../data/skills";

gsap.registerPlugin(ScrollTrigger);

const Skills: FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Tags stagger in: scale: 0.8, opacity: 0 | back.out(1.4) | 0.4s each
      gsap.from('[data-gsap="skill-tag"]', {
        scale: 0.8,
        opacity: 0,
        duration: 0.4,
        stagger: 0.05,
        ease: "back.out(1.4)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      });

      // Heading and label fade up
      gsap.from(['[data-gsap="skills-label"]', '[data-gsap="skills-title"]'], {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 px-10 max-w-5xl mx-auto"
      id="skills"
    >
      <div className="mb-12">
        <span
          data-gsap="skills-label"
          className="text-[11px] font-semibold tracking-[0.18em] uppercase text-red flex items-center gap-2 mb-4"
        >
          <span className="w-8 h-[1px] bg-red"></span>
          Expertise
        </span>
        <h2
          data-gsap="skills-title"
          className="font-serif text-4xl text-black leading-tight"
        >
          Technical Skills & <br /> Proficiency
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((group, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-8 border border-gray-100 hover:border-gray-300 transition-colors duration-300"
          >
            <h3 className="font-serif text-xl mb-6 text-black">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.tags.map((tag, tagIndex) => {
                const isPrimary = group.primary.includes(tag);
                return (
                  <span
                    key={tagIndex}
                    data-gsap="skill-tag"
                    className={
                      isPrimary
                        ? "bg-red text-white text-xs font-semibold px-3 py-1.5 rounded-md"
                        : "bg-gray-100 text-gray-700 text-xs font-semibold px-3 py-1.5 rounded-md"
                    }
                  >
                    {tag}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
