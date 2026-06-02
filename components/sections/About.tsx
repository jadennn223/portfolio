"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";

const stats = [
  { value: 100, suffix: "K+", label: "Users Served", color: "text-accent" },
  { value: 3, suffix: "+", label: "Production Apps", color: "text-blue" },
  { value: 5, suffix: "+", label: "Tech Stacks", color: "text-purple" },
  { value: 8, suffix: ".45", label: "FPT GPA / 10", color: "text-accent" },
];

const techPills = [
  "Claude Code", "Cursor", "GitHub Copilot",
  "NestJS", "Next.js 14", "React Native",
  "Kafka", "Redis", "TypeScript",
];

const floatingBadges = [
  { label: "🤖 AI-First",       pos: "-top-4 -right-4",    border: "border-accent/30",  text: "text-accent",    dy: [0, -6, 0], delay: 0   },
  { label: "🚀 100K+ users",    pos: "-bottom-4 -left-4",  border: "border-blue/30",    text: "text-blue",      dy: [0,  6, 0], delay: 0.5 },
  { label: "🏗️ Microservices",  pos: "-top-4 -left-4",     border: "border-purple/30",  text: "text-purple",    dy: [0, -5, 0], delay: 1.0 },
  { label: "📱 Mobile Dev",     pos: "-bottom-4 -right-4", border: "border-accent/20",  text: "text-accent/70", dy: [0,  5, 0], delay: 1.5 },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let cur = 0;
    const step = 1200 / value;
    const timer = setInterval(() => {
      cur += 1;
      setDisplay(cur);
      if (cur >= value) clearInterval(timer);
    }, step);
    return () => clearInterval(timer);
  }, [inView, value]);

  return <span ref={ref}>{display}{suffix}</span>;
}

const codeLines = [
  { tokens: [{ t: "const ", c: "text-purple" }, { t: "jaden", c: "text-blue" }, { t: " = {", c: "text-foreground/50" }] },
  { tokens: [{ t: "  role: ", c: "text-foreground/50" }, { t: '"Full Stack Developer"', c: "text-accent" }, { t: ",", c: "text-foreground/50" }] },
  { tokens: [{ t: "  aiTools: ", c: "text-foreground/50" }, { t: '["Claude Code", "Cursor"]', c: "text-accent" }, { t: ",", c: "text-foreground/50" }] },
  { tokens: [{ t: "  mindset: ", c: "text-foreground/50" }, { t: '"AI as force multiplier"', c: "text-accent" }, { t: ",", c: "text-foreground/50" }] },
  { tokens: [{ t: "  scale: ", c: "text-foreground/50" }, { t: '"100K+ users"', c: "text-accent" }, { t: ",", c: "text-foreground/50" }] },
  { tokens: [{ t: "}", c: "text-foreground/50" }] },
];

export default function About() {
  return (
    <SectionWrapper id="about">
      <SectionHeading label="01. about" title="Who I Am" />

      {/* Top: Avatar + Bio */}
      <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">

        {/* ── Avatar ── */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative flex items-center justify-center py-16"
        >
          <div className="relative w-72 h-72 sm:w-80 sm:h-80">
            {/* Rotating rings */}
            <div className="absolute inset-0 rounded-3xl border border-accent/12 rotate-6 animate-float-slow" />
            <div className="absolute inset-0 rounded-3xl border border-purple/8 -rotate-6 animate-float-slow" style={{ animationDelay: "1s" }} />
            <div className="absolute inset-0 rounded-full border border-dashed border-accent/10 animate-spin-slow" />

            {/* Glow */}
            <div className="absolute inset-3 rounded-2xl glow-green opacity-35 pointer-events-none" />

            {/* Gradient border + photo */}
            <div className="absolute inset-5 rounded-2xl p-[2px] bg-gradient-to-br from-accent via-blue to-purple">
              <div
                className="w-full h-full rounded-2xl bg-background overflow-hidden"
                style={{ position: "relative" }}
              >
                <div className="scan-line" />
                <Image
                  src="/avatar.png"
                  alt="Lê Vũ Đình Duy"
                  fill
                  loading="eager"
                  className="object-cover object-top"
                  sizes="(max-width: 640px) 288px, 320px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
              </div>
            </div>

            {/* Floating info badges */}
            {floatingBadges.map((b) => (
              <motion.div
                key={b.label}
                className={`absolute ${b.pos} glass rounded-xl px-3 py-2 text-xs font-mono border ${b.border} ${b.text} z-10 whitespace-nowrap`}
                animate={{ y: b.dy }}
                transition={{ repeat: Infinity, duration: 3 + b.delay * 0.3, ease: "easeInOut", delay: b.delay }}
              >
                {b.label}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Bio ── */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="space-y-5 text-foreground/65 leading-relaxed"
        >
          <p>
            I&apos;m a <span className="text-foreground font-medium">Full Stack Developer</span> with
            production experience across backend microservices, web frontend, and cross-platform mobile.
            Comfortable owning features end-to-end — from system design and API architecture to deployment.
          </p>
          <p>
            I&apos;ve shipped event-driven systems, distributed locking, real-time communication, and
            payment gateway integrations in live products at scale — across{" "}
            <span className="text-accent font-mono">100K+ users</span>.
          </p>
          <p>
            I operate with an <span className="text-accent font-mono">AI-first mindset</span> — using
            Claude Code, Cursor, and Copilot not as shortcuts, but as force multipliers that let me move
            faster, review more critically, and deliver higher-quality output.
          </p>

          {/* Tech pills */}
          <div className="flex flex-wrap gap-2 pt-2">
            {techPills.map((pill, i) => (
              <motion.span
                key={pill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="text-xs font-mono glass border border-white/10 rounded-full px-3 py-1 text-foreground/55 hover:text-accent hover:border-accent/40 transition-colors cursor-default"
              >
                {pill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass gradient-border rounded-2xl p-5 text-center hover:glow-green-sm transition-all duration-300"
          >
            <div className={`text-3xl font-bold font-mono ${s.color} mb-1`}>
              <AnimatedCounter value={s.value} suffix={s.suffix} />
            </div>
            <div className="text-xs text-foreground/40 font-mono">{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Code block */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass gradient-border rounded-2xl overflow-hidden"
      >
        <div className="flex items-center gap-2 px-5 py-3 border-b border-white/5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-accent/60" />
          <span className="font-mono text-xs text-foreground/25 ml-2">~/about/me.ts</span>
          <div className="ml-auto flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span className="font-mono text-xs text-accent/60">live</span>
          </div>
        </div>
        <div className="p-5 font-mono text-sm leading-7 overflow-x-auto">
          {codeLines.map((line, li) => (
            <motion.div
              key={li}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: li * 0.08 }}
              className="flex"
            >
              <span className="text-foreground/15 w-6 shrink-0 text-right mr-4 select-none text-xs pt-0.5">
                {li + 1}
              </span>
              <span>
                {line.tokens.map((tok, ti) => (
                  <span key={ti} className={tok.c}>{tok.t}</span>
                ))}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
