// src/components/Sidebar/Sidebar.tsx
import { type FC, useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const sections = [
  { id: "hero", label: "01" },
  { id: "about", label: "02" },
  { id: "skills", label: "03" },
  { id: "projects", label: "04" },
  { id: "achievements", label: "05" },
  { id: "contact", label: "06" },
];

const Sidebar: FC = () => {
  const sidebarRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (!trackRef.current) return;

      // Total movement: We want the first item at center at start,
      // and the last item at center at the end.
      const trackItems = trackRef.current.children;
      if (trackItems.length < 2) return;

      const firstItem = trackItems[0] as HTMLElement;
      const lastItem = trackItems[trackItems.length - 1] as HTMLElement;

      // Distance between the center of the first item and the center of the last item
      const totalDist = lastItem.offsetTop - firstItem.offsetTop;

      // Initial position: center the first item behind the logo
      // Since the logo is at 50vh, we offset the track so firstItem is at 50vh
      gsap.set(trackRef.current, { y: 0 });

      // Animate the track up as we scroll
      gsap.to(trackRef.current, {
        y: -totalDist,
        ease: "none",
        scrollTrigger: {
          trigger: "body",
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
        },
      });

      // Highlight logic
      sections.forEach((section) => {
        const target = document.getElementById(section.id);
        if (!target) return;

        ScrollTrigger.create({
          trigger: target,
          start: "top 50%",
          end: "bottom 50%",
          onToggle: (self) => {
            if (self.isActive) {
              gsap.to(`[data-section-label="${section.id}"]`, {
                color: "#C8102E",
                fontWeight: "bold",
                scale: 1.8,
                duration: 0.3,
              });
            } else {
              gsap.to(`[data-section-label="${section.id}"]`, {
                color: "#8a8480",
                fontWeight: "normal",
                scale: 1,
                duration: 0.3,
              });
            }
          },
        });
      });
    }, sidebarRef);

    return () => ctx.revert();
  }, []);

  return (
    <aside
      ref={sidebarRef}
      className="fixed left-[13%] top-0 bottom-0 w-20 hidden lg:flex flex-col items-center z-40 bg-offwhite"
    >
      {/* Vertical Timeline Line (Static background) */}
      <div className="absolute top-0 bottom-0 w-[1px] bg-gray-200 left-1/2 -translate-x-1/2"></div>

      {/* FIXED PTIT Logo - Centered in Viewport */}
      <div className="absolute top-1/3 left-1/2 -translate-x-18 z-20 pointer-events-none">
        <div className="relative flex items-center justify-center">
          {/* Subtle glow/background for the logo area */}
          <div className="absolute w-12 h-12 bg-offwhite rounded-full blur-sm"></div>
          <img
            src="/ptitlogo.png"
            alt="PTIT"
            className="w-10 h-auto relative z-10"
          />
        </div>
      </div>

      {/* MOVING TRACK of Markers */}
      <div
        ref={trackRef}
        className="flex flex-col items-center py-[30vh] relative z-10"
      >
        {sections.map((section) => (
          <div
            key={section.id}
            className="flex flex-col items-center justify-center h-32 group cursor-pointer"
            onClick={() =>
              document
                .getElementById(section.id)
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            <span
              data-section-label={section.id}
              className="text-[11px] text-gray-500 mb-3 font-mono transition-all duration-300"
            >
              {section.label}
            </span>
            <div className="w-2 h-2 bg-gray-300 rounded-full group-hover:bg-red transition-colors"></div>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
