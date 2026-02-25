export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  type: string;
  year: string;
  image: string;
  url?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Decreased support loading by 23% with app redesign",
    description:
      "A complete redesign of a mobile support application that reduced ticket volume by optimizing user flows and improving information architecture.",
    tags: ["User research", "Visual design", "Analytics"],
    type: "mobile app redesign",
    year: "2024–2025",
    image: "/images/projects/case-study-1.png",
    url: "#",
  },
  {
    id: 2,
    title: "Make user achieve the goal 17% faster",
    description:
      "Streamlined the user journey in a fintech product by identifying friction points through usability testing and iterating on key task flows.",
    tags: ["User research", "Visual design", "Analytics", "Design systems"],
    type: "mobile app redesign",
    year: "2024–2025",
    image: "/images/projects/case-study-3.png",
    url: "#",
  },
  {
    id: 3,
    title: "Decreased support loading by 23% with app redesign",
    description:
      "End-to-end product design for a B2B SaaS dashboard, including design system creation and component library that scaled across 5 product teams.",
    tags: ["User research", "Analytics", "Design systems"],
    type: "mobile app redesign",
    year: "2024–2025",
    image: "/images/projects/case-study-2.png",
    url: "#",
  },
  {
    id: 4,
    title: "Make user achieve the goal 17% faster",
    description:
      "Designed and validated a new onboarding experience that reduced time-to-value for new users across web and mobile platforms.",
    tags: ["User research", "Visual design", "Design systems"],
    type: "mobile app redesign",
    year: "2024–2025",
    image: "/images/projects/case-study-5.png",
    url: "#",
  },
  {
    id: 5,
    title: "Decreased support loading by 23% with app redesign",
    description:
      "Redesigned the core product experience using atomic design principles, resulting in a consistent design language across all touchpoints.",
    tags: ["User research", "Visual design", "Analytics", "Design systems"],
    type: "mobile app redesign",
    year: "2024–2025",
    image: "/images/projects/case-study-4.png",
    url: "#",
  },
];
