export interface SkillGroup {
  category: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["TypeScript", "JavaScript", "Golang", "HTML/CSS"],
  },
  {
    category: "Frameworks",
    skills: ["NestJS", "Next.js", "React", "React Native", "Node.js", "UniApp"],
  },
  {
    category: "Databases",
    skills: ["PostgreSQL", "MongoDB", "Redis"],
  },
  {
    category: "Messaging & Infra",
    skills: ["Kafka", "BullMQ", "WebSockets", "LiveKit", "Docker", "Vercel", "Cloudflare"],
  },
  {
    category: "Auth & Payments",
    skills: ["JWT", "OAuth 2.0", "Toss Payments", "Apple IAP", "Google IAP"],
  },
  {
    category: "AI & Tools",
    skills: ["Claude API", "ChatGPT API", "GitHub Copilot", "Cursor", "Claude Code"],
  },
];
