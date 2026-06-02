export interface Experience {
  company: string;
  role: string;
  period: string;
  type: string;
  bullets: string[];
}

export const experiences: Experience[] = [
  {
    company: "724 Software",
    role: "Full Stack Developer",
    period: "Sep 2025 – Present",
    type: "Full-time",
    bullets: [
      "Designed and delivered production features across a NestJS microservices monorepo and Next.js frontend for a live K-pop fan platform serving iOS/Android users",
      "Owned features end-to-end: system design, API architecture, third-party integration, and deployment — from game mechanics to payment flows and cross-platform frontend",
      "Collaborated with the product team in an Agile environment, contributing to technical decisions and code reviews",
    ],
  },
  {
    company: "FPT Software",
    role: "Backend Developer Intern (.NET)",
    period: "Dec 2024 – Jul 2025",
    type: "Internship",
    bullets: [
      "Developed RESTful APIs and business logic for an internal web management system handling internship programs, trainee onboarding, and training materials",
      "Implemented user management, role-based access control, and material management modules following enterprise coding standards",
      "Refactored legacy modules and wrote unit tests to improve system stability and maintainability",
    ],
  },
];
