"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { skillGroups } from "@/lib/data/skills";

const categoryColors = [
  { border: "border-accent/30",  glow: "hover:glow-green-sm", text: "text-accent",  bg: "bg-accent/5" },
  { border: "border-blue/30",    glow: "hover:glow-purple",   text: "text-blue",    bg: "bg-blue/5" },
  { border: "border-purple/30",  glow: "hover:glow-purple",   text: "text-purple",  bg: "bg-purple/5" },
  { border: "border-accent/30",  glow: "hover:glow-green-sm", text: "text-accent",  bg: "bg-accent/5" },
  { border: "border-blue/30",    glow: "hover:glow-purple",   text: "text-blue",    bg: "bg-blue/5" },
  { border: "border-purple/30",  glow: "hover:glow-purple",   text: "text-purple",  bg: "bg-purple/5" },
];

export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <SectionHeading label="02. skills" title="Tech Stack" />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {skillGroups.map((group, gi) => {
          const c = categoryColors[gi % categoryColors.length];
          return (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: gi * 0.08 }}
              whileHover={{ y: -4 }}
              className={`glass gradient-border rounded-2xl p-6 border ${c.border} ${c.glow} transition-all duration-300 group`}
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-1.5 h-6 rounded-full ${c.bg} border ${c.border}`} />
                <p className={`font-mono text-xs tracking-widest uppercase font-bold ${c.text}`}>
                  {group.category}
                </p>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, si) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: gi * 0.08 + si * 0.04 }}
                    whileHover={{ scale: 1.08 }}
                    className={`text-xs font-mono text-foreground/60 border border-white/8 rounded-lg px-3 py-1.5 bg-white/3 hover:${c.text} hover:border-current transition-all cursor-default`}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
