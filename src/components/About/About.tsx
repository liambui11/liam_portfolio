import { useRef, useLayoutEffect } from "react";
import type { FC } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { personal } from "../../data/personal";

gsap.registerPlugin(ScrollTrigger);

const About: FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Left text slides from x: -40, opacity: 0
      gsap.from('[data-gsap="about-content"]', {
        x: -40,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Right visual block fades up
      gsap.from('[data-gsap="about-visual"]', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 px-10 max-w-5xl mx-auto border-t border-gray-100"
      id="about"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Left Column: Content */}
        <div data-gsap="about-content">
          <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-red flex items-center gap-2 mb-4">
            <span className="w-8 h-[1px] bg-red"></span>
            About Me
          </span>
          <h2 className="font-serif text-4xl text-black leading-tight mb-8">
            Guided by curiosity, <br /> driven by design.
          </h2>
          <div className="space-y-6">
            {personal.bio.map((paragraph, index) => (
              <p
                key={index}
                className="text-base text-gray-700 leading-relaxed font-light"
              >
                {paragraph}
              </p>
            ))}
          </div>
          
          <div className="mt-10 flex flex-wrap gap-x-12 gap-y-6">
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Based In</span>
              <span className="text-sm font-medium text-black">{personal.location}</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Education</span>
              <span className="text-sm font-medium text-black">{personal.school}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Element */}
        <div data-gsap="about-visual" className="relative">
          <div className="aspect-[4/5] bg-gray-100 rounded-2xl overflow-hidden relative z-10">
            {/* Placeholder for an image or a styled block */}
            <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
                <div className="space-y-4">
                    <div className="w-20 h-20 bg-red/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <span className="text-3xl">👨‍💻</span>
                    </div>
                    <h3 className="font-serif text-2xl text-black">Frontend Developer</h3>
                    <p className="text-sm text-gray-500 italic">"Simplicity is the ultimate sophistication."</p>
                </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 p-8">
                <div className="w-12 h-12 border-t-2 border-r-2 border-red/20"></div>
            </div>
            <div className="absolute bottom-0 left-0 p-8">
                <div className="w-12 h-12 border-b-2 border-l-2 border-red/20"></div>
            </div>
          </div>
          
          {/* Background decoration */}
          <div className="absolute -top-6 -right-6 w-full h-full border border-gray-100 rounded-2xl -z-0"></div>
        </div>
      </div>
    </section>
  );
};

export default About;
