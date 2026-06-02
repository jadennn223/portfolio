export interface Project {
  name: string;
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
  tech: string[];
  github?: string;
  live?: string;
  scale?: string;
}

export const projects: Project[] = [
  {
    name: "Higher",
    role: "Full Stack Developer",
    company: "724 Software",
    period: "Sep 2025 – Present",
    scale: "100K+ users · iOS & Android",
    description:
      "K-pop fan entertainment platform featuring photocard trading, fan voting, in-app purchases, print-on-demand merchandise, and a match-3 puzzle game. Owned features across the full stack in a production monorepo.",
    highlights: [
      "Built full Puzzle Game module with 3 play modes, score-based rewards, daily limits via Redis counters, and Redlock for race-condition prevention",
      "Architected Print-on-Demand microservice from scratch with dual transport (HTTP + TCP), 170+ country shipping, and full order lifecycle with audit logging",
      "Integrated Toss Payments for end-to-end checkout with failure recovery and refund handling",
      "Built Next.js 14 checkout web app with i18n (EN/KO/JA), 100K+ translation strings, and complex Zustand state management",
    ],
    tech: ["TypeScript", "NestJS", "Next.js", "MongoDB", "Redis", "Kafka", "Toss Payments", "Docker", "React Native"],
  },
  {
    name: "Shoplike",
    role: "Front-end Developer",
    company: "724 Software",
    period: "Feb 2026 – Present",
    description:
      "B2B2C live shopping platform enabling merchants to host shoppable livestreams where viewers can watch, interact, and purchase featured products in real time.",
    highlights: [
      "Built TikTok-style vertical swipeable livestream viewer in UniApp (Vue 2) with real-time video via LiveKit WebRTC",
      "Implemented stream discovery with thumbnail grid, LIVE badge, viewer count, and 30-second polling",
      "Built React broadcaster interface with stream controls, product pinning, viewer management, and live chat",
      "Integrated LiveKit data channels for real-time chat with silent-fail API persistence and session resumption",
    ],
    tech: ["UniApp", "Vue 2", "React 18", "TypeScript", "LiveKit", "WebRTC", "Vite"],
  },
  {
    name: "VSAT",
    role: "Team Lead · Full Stack Developer",
    company: "Personal Project",
    period: "Aug 2024 – Dec 2024",
    scale: "1,000+ students",
    description:
      "Personalized Digital SAT prep platform. Led a 4-developer Agile team building adaptive practice, real-time notifications, and AI-powered content moderation.",
    highlights: [
      "Led 4-developer Scrum team delivering the full platform end-to-end",
      "Integrated ChatGPT API for dynamic content moderation, reducing manual review time",
      "Implemented Socket.IO for real-time exam update notifications",
      "Designed PostgreSQL schema handling 10K+ practice questions with optimized query performance",
    ],
    tech: ["NestJS", "React.js", "PostgreSQL", "ChatGPT API", "Socket.IO", "Docker", "Vercel", "Cloudflare"],
    github: "https://github.com/orgs/VSAT-SAT-learning-center/repositories",
  },
  {
    name: "Invited Only",
    role: "React Native Developer",
    company: "724 Software",
    period: "Sep 2025 – Nov 2025",
    description:
      "Invitation-only social platform (iOS & Android) connecting hosts and guests for exclusive VIP events and private gatherings.",
    highlights: [
      "Maintained and enhanced the React Native mobile app across iOS and Android",
      "Improved event management, guest list handling, and invitation flows",
      "Updated Node.js backend to support API changes aligned with mobile-side features",
    ],
    tech: ["React Native", "Node.js", "iOS", "Android"],
  },
  {
    name: "FPT Internship System",
    role: "Backend Developer",
    company: "FPT Software",
    period: "Dec 2024 – Jul 2025",
    description:
      "Internal web management platform for FPT Software to streamline internship and trainee program operations at enterprise scale.",
    highlights: [
      "Developed RESTful APIs for user management, RBAC, training materials, and program tracking",
      "Implemented CRUD operations for trainee progress, material assignments, and program schedules",
      "Wrote unit tests and participated in code reviews following enterprise standards",
      "Refactored legacy modules to improve performance and maintainability",
    ],
    tech: [".NET", "C#", "SQL Server", "Entity Framework", "RESTful API"],
  },
];
