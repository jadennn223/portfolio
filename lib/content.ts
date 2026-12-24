/* Everything the site says. Source: the résumé in public/cv.pdf (VSAT comes from an earlier version of this repo). */

export const PROFILE = {
  name: "Lê Vũ Đình Duy",
  role: "Full-stack developer",
  city: "TP. Hồ Chí Minh",
  email: "duylvd2002@gmail.com",
  phone: "+84 964 987 169",
  linkedin: "https://www.linkedin.com/in/jadennn223",
  github: "https://github.com/devdoubled",
  cv: "/cv.pdf",
  url: "https://devdoubled.info.vn",
};

export type Block =
  | { kind: "text"; text: string }
  | { kind: "nums"; items: [value: string, label: string][] }
  | { kind: "list"; title: string; items: (string | [lead: string, rest: string])[] }
  | { kind: "tags"; items: string[]; title?: string; text?: string }
  | { kind: "links"; copyEmail?: boolean; items: [label: string, href: string][] };

export type Stop = {
  id: string;
  /** name on the route and on the delivery pin */
  short: string;
  /** the shopfront in the street */
  sign: string;
  sub: string;
  side: 1 | -1;
  z: number;
  color: string;
  title: string;
  meta?: string;
  blocks: Block[];
};

export const HEADLINE = "I build the app, the API behind it and the payments inside it.";

export const HEADLINE_NUMBERS: [string, string][] = [
  ["3+", "years shipping"],
  ["100K+", "users served"],
  ["170+", "countries for orders"],
];

export const EDUCATION = "FPT University, Bachelor of Software Engineering with honors, GPA 8.45/10, December 2024.";

export const STOPS: Stop[] = [
  {
    id: "about", short: "Meet the shipper", sign: "CÀ PHÊ SỮA ĐÁ", sub: "Quán quen của Duy", side: 1, z: -24, color: "#8c4a24",
    title: "Hi, I'm Duy.",
    meta: "Full-stack developer in Ho Chi Minh City, open to talk",
    blocks: [
      { kind: "text", text: "I build the parts of a product that have to be right: payments, sign-in and AI features. I have shipped them to production on a K-pop fan platform and an AI mental wellness app, and I stay with a defect across services until it is fixed." },
      { kind: "nums", items: [["3+", "years in production"], ["100K+", "users on a platform I built for"], ["170+", "countries for checkout orders"]] },
      { kind: "list", title: "Highlights", items: [
        ["AI in production.", "Shipped an AI companion chat with long-term memory, usage quotas and safety checks."],
        ["Payments that stay correct.", "Automated Apple and Google subscription reconciliation, fixing states left wrong by missed webhooks."],
        ["Reliable sign-in.", "Resolved authentication race conditions between web and mobile."],
      ] },
      { kind: "list", title: "Background", items: [
        "Likelion Vietnam, 724 Software and FPT Software.",
        "Software Engineering with honors, FPT University, GPA 8.45/10.",
        "Works directly with international product owners, including Korean teams.",
      ] },
    ],
  },
  {
    id: "joi", short: "JoiApp", sign: "JOI · CHĂM SÓC TINH THẦN", sub: "Likelion Vietnam", side: -1, z: -66, color: "#5b4bd1",
    title: "JoiApp, an AI mental wellness app",
    meta: "Likelion Vietnam, full-stack developer, June 2026 to present",
    blocks: [
      { kind: "list", title: "The hard parts", items: [
        "Missed store webhooks left subscription states wrong: paid users and records disagreed.",
        "Several people could try to book the same slot at once.",
      ] },
      { kind: "list", title: "What I did", items: [
        "Built an automated service that reconciles Apple and Google purchases against internal records and corrects them, with Redis locks around purchase processing.",
        "Built booking and payment with Toss Payments, handling concurrent bookings and provider payouts.",
        "Built the AI companion on the OpenAI API: streaming replies, long-term memory, per-user quotas, premium access and safety checks.",
        "Added voice and video sessions with LiveKit.",
      ] },
      { kind: "list", title: "Result", items: [
        "Shipped two production features at the centre of the premium experience: AI chat and subscription reconciliation.",
        "Every pull request passes unit tests (Jest, pytest), type checks and lint; releases go out to TestFlight and Play.",
      ] },
      { kind: "tags", items: ["React Native", "Flask", "Firestore", "Redis", "OpenAI API", "Toss Payments", "LiveKit", "GitHub Actions"] },
    ],
  },
  {
    id: "higher", short: "Higher", sign: "HIGHER · IDOL SHOP", sub: "724 Software", side: 1, z: -108, color: "#c2255c",
    title: "Higher, a K-pop fan platform",
    meta: "724 Software, full-stack developer, Aug 2025 to Sep 2026",
    blocks: [
      { kind: "nums", items: [["100K+", "users on the platform"], ["170+", "countries for orders"], ["8", "people in the Agile team"]] },
      { kind: "list", title: "The hard parts", items: [
        "Race conditions in authentication across services made user sessions unreliable.",
        "Token handoff between the web and mobile clients broke sign-in.",
      ] },
      { kind: "list", title: "What I did", items: [
        "Traced and fixed the race conditions and the web to mobile token handoff.",
        "Built the checkout web app with several payment methods for international orders.",
        "Used Kafka event fan-out so one service’s events reach many consumers in a NestJS microservices backend.",
        "Built reusable, responsive components in English, Korean and Japanese.",
      ] },
      { kind: "list", title: "Result", items: [
        "Steadier authentication across platforms and more reliable sessions.",
        "Supported SIT, UAT and regression testing, migration and production cutover, and wrote the API docs and runbooks.",
      ] },
      { kind: "tags", items: ["NestJS", "Kafka", "Next.js", "React", "React Native", "LiveKit", "Swagger"] },
    ],
  },
  {
    id: "fpt", short: "FPT Software", sign: "FPT SOFTWARE", sub: "Văn phòng · .NET", side: -1, z: -150, color: "#1c64b0",
    title: "Internship management platform",
    meta: "FPT Software, backend developer, June 2024 to July 2025",
    blocks: [
      { kind: "list", title: "The job", items: [
        "An internal platform for interns and trainees: users, training materials and program tracking.",
        "Older modules were hard to maintain.",
      ] },
      { kind: "list", title: "What I did", items: [
        "Built RESTful APIs with .NET and SQL Server.",
        "Implemented role-based access control and the rules for permissions, training assignments and progress.",
        "Refactored legacy modules and built data access with Entity Framework.",
        "Wrote unit tests and fixed UAT defects before release.",
      ] },
      { kind: "tags", items: ["C#", ".NET", "SQL Server", "Entity Framework", "REST", "Unit testing"] },
    ],
  },
  {
    id: "vsat", short: "VSAT", sign: "LỚP LUYỆN THI VSAT", sub: "SAT kỹ thuật số", side: 1, z: -192, color: "#e67700",
    title: "VSAT, a digital SAT prep platform",
    meta: "Full-stack developer, personal project, Aug to Dec 2024",
    blocks: [
      { kind: "nums", items: [["1,000+", "students"], ["10K+", "practice questions"], ["4", "developers in the team"]] },
      { kind: "text", text: "Personalised practice for the digital SAT: students train on an adaptive question bank and are told about exam updates as they happen." },
      { kind: "list", title: "The hard parts", items: [
        "Holding more than 10,000 practice questions while keeping queries fast.",
        "Telling students about exam updates in real time.",
        "Moderating content without reviewing every item by hand.",
      ] },
      { kind: "list", title: "What I did", items: [
        "Delivered the platform end to end with a four-developer Scrum team.",
        "Designed the PostgreSQL schema for the question bank and optimised its queries.",
        "Built the real-time exam notifications with Socket.IO.",
        "Integrated the ChatGPT API to moderate content as it comes in.",
        "Built on NestJS and React, shipped with Docker, Vercel and Cloudflare.",
      ] },
      { kind: "list", title: "Result", items: [
        "A complete platform used by more than 1,000 students.",
        "Less manual review work for content moderation.",
      ] },
      { kind: "tags", items: ["NestJS", "React", "PostgreSQL", "ChatGPT API", "Socket.IO", "Docker", "Vercel", "Cloudflare"] },
      { kind: "links", items: [["Code on GitHub", "https://github.com/orgs/VSAT-SAT-learning-center/repositories"]] },
    ],
  },
  {
    id: "skills", short: "Skills", sign: "TIỆM ĐỒ NGHỀ", sub: "Sửa bug · Ráp API", side: -1, z: -234, color: "#2b8a3e",
    title: "The toolbox, and where I used it",
    blocks: [
      { kind: "tags", title: "Front end and mobile", text: "React and Next.js at 724 Software; React Native on JoiApp and Higher.", items: ["TypeScript", "JavaScript", "React", "Next.js", "React Native", "Expo", "HTML/CSS"] },
      { kind: "tags", title: "Back end", text: "Flask on JoiApp, NestJS on Higher, .NET at FPT Software.", items: ["Node.js", "NestJS", "Flask", ".NET", "Python", "C#", "REST", "Microservices", "Kafka", "Authentication"] },
      { kind: "tags", title: "Payments and services", items: ["Toss Payments", "Apple/Google IAP", "LiveKit", "OpenAI API", "Claude API"] },
      { kind: "tags", title: "Data", items: ["PostgreSQL", "SQL Server", "MongoDB", "Firestore", "Redis locks", "Entity Framework"] },
      { kind: "tags", title: "Delivery", items: ["GitHub Actions", "Docker", "Vercel", "Cloudflare", "Google Cloud", "Unit testing", "Code review", "Agile"] },
    ],
  },
  {
    id: "contact", short: "Contact", sign: "NHÀ CỦA DUY", sub: "Mời vào uống nước", side: 1, z: -276, color: "#e8590c",
    title: "Last delivery: your message",
    blocks: [
      { kind: "text", text: "Hiring a full-stack developer? Write or call." },
      { kind: "text", text: `${PROFILE.email} · ${PROFILE.phone}` },
      { kind: "links", copyEmail: true, items: [["LinkedIn", PROFILE.linkedin], ["GitHub", PROFILE.github], ["Download résumé (PDF)", PROFILE.cv]] },
    ],
  },
];
