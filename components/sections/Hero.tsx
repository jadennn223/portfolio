/* eslint-disable react/jsx-no-comment-textnodes */
"use client";

import { motion } from "framer-motion";
import { FiGithub, FiMail, FiLinkedin, FiDownload, FiArrowDown } from "react-icons/fi";
import {
  SiTypescript, SiNestjs, SiNextdotjs, SiReact,
  SiRedis, SiMongodb, SiPostgresql, SiDocker,
  SiVercel, SiSocketdotio, SiTurborepo,
} from "react-icons/si";
import TypingAnimation from "@/components/ui/TypingAnimation";
import ParticleBackground from "@/components/ui/ParticleBackground";

type MarqueeItem = {
  label: string;
  Icon: React.ComponentType<{ size?: number; color?: string }> | null;
  color: string;
};

const roles = ["Full Stack Developer", "Backend Engineer", "Mobile Developer", "AI-First Builder"];

const marqueeItems: MarqueeItem[] = [
  { label: "TypeScript",    Icon: SiTypescript,  color: "#3178c6" },
  { label: "NestJS",        Icon: SiNestjs,      color: "#e0234e" },
  { label: "Next.js",       Icon: SiNextdotjs,   color: "#d4d4d4" },
  { label: "React",         Icon: SiReact,       color: "#61dafb" },
  { label: "React Native",  Icon: SiReact,       color: "#61dafb" },
  { label: "Kafka",         Icon: null,          color: "#ffffff" },
  { label: "Redis",         Icon: SiRedis,       color: "#dc382d" },
  { label: "MongoDB",       Icon: SiMongodb,     color: "#47a248" },
  { label: "PostgreSQL",    Icon: SiPostgresql,  color: "#336791" },
  { label: "Docker",        Icon: SiDocker,      color: "#2496ed" },
  { label: "WebSockets",    Icon: SiSocketdotio, color: "#a8a8a8" },
  { label: "Claude API",    Icon: null,          color: "#d97706" },
  { label: "Microservices", Icon: null,          color: "#a855f7" },
  { label: "BullMQ",        Icon: null,          color: "#e11d48" },
  { label: "Turborepo",     Icon: SiTurborepo,   color: "#ef4444" },
  { label: "Vercel",        Icon: SiVercel,      color: "#d4d4d4" },
];

const decorators = [
  { text: "const scale = '100K+ users'", top: "18%", left: "2%" },
  { text: "await kafka.produce(event)", top: "28%", right: "2%" },
  { text: "// AI-first engineering", top: "68%", left: "2%" },
  { text: "@MicroserviceController()", top: "75%", right: "2%" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 md:px-12 overflow-hidden">
      {/* Backgrounds */}
      <ParticleBackground />
      <div className="absolute inset-0 tech-grid opacity-50 pointer-events-none" />

      {/* Ambient glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-accent/6 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-2/3 left-1/4 w-72 h-72 bg-purple/6 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-blue/5 rounded-full blur-[90px] pointer-events-none" />

      {/* Floating code decorators — xl only */}
      {decorators.map((d, i) => (
        <motion.div
          key={d.text}
          className="absolute hidden xl:block font-mono text-xs text-foreground/12 select-none pointer-events-none whitespace-nowrap"
          style={{ top: d.top, left: (d as { left?: string }).left, right: (d as { right?: string }).right }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 + i * 0.2, duration: 1 }}
        >
          {d.text}
        </motion.div>
      ))}

      {/* Main content */}
      <div className="relative z-10 max-w-5xl w-full mx-auto text-center pt-16">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 glass border border-accent/25 rounded-full px-4 py-1.5 mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span className="font-mono text-[10px] sm:text-xs text-accent tracking-wide sm:tracking-wider">
            <span className="sm:hidden">@ 724 Software</span>
            <span className="hidden sm:inline">Currently @ 724 Software · Ho Chi Minh City</span>
          </span>
        </motion.div>

        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <p className="font-mono text-accent/60 text-sm mb-4 tracking-widest">$ whoami</p>
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold leading-[1.05] tracking-tight mb-3">
            <span className="text-foreground">Lê Vũ </span>
            <br className="sm:hidden" />
            <span className="gradient-text text-glow">Đình Duy</span>
          </h1>
          <p className="font-mono text-sm text-foreground/30 mb-6">
            <span className="text-foreground/20">// alias </span>
            <span className="text-accent/70">Jaden</span>
          </p>
        </motion.div>

        {/* Role typing */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex items-center justify-center gap-2 text-xl md:text-2xl font-mono text-foreground/40 mb-6 h-9"
        >
          <span className="text-accent/60">›</span>
          <TypingAnimation texts={roles} className="text-blue" />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="text-foreground/45 max-w-2xl mx-auto leading-relaxed mb-10 text-base md:text-lg"
        >
          Building production systems at scale — from backend microservices to cross-platform mobile.
          AI-augmented engineering, end-to-end.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-10"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 btn-shimmer text-background font-mono font-bold px-8 py-3 rounded-xl text-sm shadow-[0_0_28px_rgba(34,197,94,0.35)] hover:shadow-[0_0_48px_rgba(34,197,94,0.55)] transition-shadow"
          >
            View Projects
            <FiArrowDown size={14} />
          </motion.a>
          <motion.a
            href="/Le_Vu_Dinh_Duy_CV.pdf"
            download
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 glass border border-white/12 hover:border-accent/40 text-foreground/65 hover:text-accent font-mono font-semibold px-8 py-3 rounded-xl text-sm transition-all"
          >
            Download CV
            <FiDownload size={14} />
          </motion.a>
        </motion.div>

        {/* Socials */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75 }}
          className="flex items-center justify-center gap-6"
        >
          {[
            { href: "https://github.com/devdoubled", icon: FiGithub, label: "GitHub" },
            { href: "https://www.linkedin.com/in/devdd/", icon: FiLinkedin, label: "LinkedIn" },
            { href: "mailto:duylvd2002@gmail.com", icon: FiMail, label: "Email" },
          ].map(({ href, icon: Icon, label }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              whileHover={{ scale: 1.2, y: -2 }}
              className="text-foreground/30 hover:text-accent transition-colors"
            >
              <Icon size={20} />
            </motion.a>
          ))}
          <div className="hidden sm:block w-px h-4 bg-white/10" />
          <span className="hidden sm:inline font-mono text-xs text-foreground/20">duylvd2002@gmail.com</span>
        </motion.div>
      </div>

      {/* Marquee strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-16 sm:bottom-24 left-0 right-0 overflow-hidden pointer-events-none"
      >
        <div className="flex gap-4 w-max" style={{ animation: "marquee 40s linear infinite" }}>
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-foreground/30 whitespace-nowrap px-3 py-1 border border-white/5 rounded-full"
              style={{ background: "rgba(255,255,255,0.02)" }}
            >
              {item.Icon ? (
                <item.Icon size={11} color={item.color} />
              ) : (
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0 inline-block"
                  style={{ background: item.color, opacity: 0.75 }}
                />
              )}
              <span style={{ color: item.color, opacity: 0.55 }}>{item.label}</span>
            </span>
          ))}
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 text-foreground/20"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
      >
        <span className="font-mono text-[10px] tracking-widest uppercase">scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-accent/40 to-transparent" />
      </motion.div>
    </section>
  );
}
