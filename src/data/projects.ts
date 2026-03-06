import type { Project } from "../types";

export const projects: Project[] = [
  {
    id: 1,
    num: "01",
    featured: true,
    title: "PTIT Student Hub",
    description:
      "Full-stack web app for PTIT students to share notes, form study groups, and track academic schedules.",
    stack: ["Next.js", "TypeScript", "Tailwind", "REST API"],
    emoji: "📚",
    github: "https://github.com/liambui11/ptit-hub",
    live: "#",
    images: [
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070",
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072",
    ],
  },
  {
    id: 2,
    num: "02",
    featured: false,
    title: "Weather Dashboard",
    description:
      "Responsive weather app with 7-day forecast and animated weather icons. Integrates OpenWeather API.",
    stack: ["React", "CSS Modules", "OpenWeather API"],
    emoji: "🌤️",
    github: "#",
    live: "#",
    images: [
      "https://images.unsplash.com/photo-1592210454359-9043f067919b?q=80&w=2070",
      "https://images.unsplash.com/photo-1504370805625-d32c54b16100?q=80&w=2070",
    ],
  },
  {
    id: 3,
    num: "03",
    featured: false,
    title: "UI Component Library",
    description:
      "Reusable component library with 20+ components documented with Storybook.",
    stack: ["React", "Storybook", "SCSS"],
    emoji: "🧩",
    github: "#",
    live: "#",
    images: [
      "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?q=80&w=2070",
    ],
  },
];
