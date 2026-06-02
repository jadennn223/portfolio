"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { experiences } from "@/lib/data/experience";

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <SectionHeading label="03. experience" title="Work History" />

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-accent/50 via-purple/30 to-transparent md:left-1/2 md:-translate-x-px" />

        <div className="space-y-10">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative pl-12 md:pl-0 md:w-[46%] ${
                i % 2 === 0 ? "md:mr-auto md:pr-10" : "md:ml-auto md:pl-10"
              }`}
            >
              {/* Mobile dot */}
              <div className="absolute left-0 top-7 w-8 h-8 rounded-full glass border border-accent/40 flex items-center justify-center md:hidden glow-green-sm">
                <span className="w-2 h-2 rounded-full bg-accent" />
              </div>

              {/* Desktop dot */}
              <div
                className={`hidden md:flex absolute top-7 w-8 h-8 rounded-full glass border border-accent/40 items-center justify-center glow-green-sm ${
                  i % 2 === 0 ? "-right-4" : "-left-4"
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              </div>

              {/* Card */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="glass gradient-border rounded-2xl p-6 hover:glow-green-sm transition-all duration-300"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-foreground">{exp.company}</h3>
                    <p className="gradient-text-green font-mono text-sm font-semibold">{exp.role}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <span className="font-mono text-xs text-foreground/35">{exp.period}</span>
                    <span className="font-mono text-[10px] glass border border-white/10 rounded-full px-2.5 py-0.5 text-foreground/40">
                      {exp.type}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2.5">
                  {exp.bullets.map((b, j) => (
                    <motion.li
                      key={j}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + j * 0.06 }}
                      className="flex gap-3 text-sm text-foreground/55 leading-relaxed"
                    >
                      <span className="text-accent mt-1 shrink-0 text-xs">◆</span>
                      <span>{b}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 glass gradient-border rounded-2xl p-6"
        >
          <p className="font-mono text-xs text-purple tracking-widest uppercase mb-4">🎓 Education</p>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-foreground">FPT University</h3>
              <p className="text-sm text-foreground/55 mt-0.5">Bachelor of Software Engineering</p>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-xs font-mono glass border border-accent/30 text-accent rounded-full px-2.5 py-0.5">
                  GPA: 8.45 / 10
                </span>
                <span className="text-xs font-mono glass border border-purple/30 text-purple rounded-full px-2.5 py-0.5">
                  Graduated with honors
                </span>
              </div>
            </div>
            <span className="font-mono text-xs text-foreground/30 shrink-0">Jan 2021 – Dec 2024</span>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
