"use client";

import { motion } from "framer-motion";
import { FiExternalLink, FiGithub, FiArrowUpRight } from "react-icons/fi";
import { Project } from "@/lib/data/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
  featured?: boolean;
}

export default function ProjectCard({ project, index, featured = false }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className={`glass gradient-border rounded-2xl p-5 sm:p-6 flex flex-col gap-4 transition-all duration-300 group cursor-default min-w-0 overflow-hidden
        ${featured ? "hover:glow-green" : "hover:glow-green-sm"}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <motion.div
              className="w-2 h-2 rounded-full bg-accent"
              animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ repeat: Infinity, duration: 2, delay: index * 0.3 }}
            />
            <h3 className="text-lg font-bold text-foreground group-hover:gradient-text transition-all">
              {project.name}
            </h3>
          </div>
          <p className="text-xs font-mono text-foreground/40 truncate">
            {project.role} · {project.company}
          </p>
          {project.scale && (
            <motion.span
              whileHover={{ scale: 1.05 }}
              className="inline-block mt-2 text-xs font-mono text-accent border border-accent/30 bg-accent/5 rounded-full px-2.5 py-0.5"
            >
              ⚡ {project.scale}
            </motion.span>
          )}
        </div>

        {/* Links */}
        <div className="flex gap-2 shrink-0">
          {project.github && (
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              whileHover={{ scale: 1.2, color: "#22c55e" }}
              className="glass border border-white/10 rounded-lg p-1.5 text-foreground/40 hover:text-accent hover:border-accent/40 transition-all"
            >
              <FiGithub size={15} />
            </motion.a>
          )}
          {project.live && (
            <motion.a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Live site"
              whileHover={{ scale: 1.2, color: "#38bdf8" }}
              className="glass border border-white/10 rounded-lg p-1.5 text-foreground/40 hover:text-blue hover:border-blue/40 transition-all"
            >
              <FiExternalLink size={15} />
            </motion.a>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-foreground/55 leading-relaxed break-words">{project.description}</p>

      {/* Highlights */}
      <ul className="space-y-2 flex-1">
        {project.highlights.slice(0, featured ? 4 : 3).map((h, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 + i * 0.05 }}
            className="flex gap-2 text-xs text-foreground/45 leading-relaxed"
          >
            <FiArrowUpRight size={12} className="text-accent mt-0.5 shrink-0" />
            <span>{h}</span>
          </motion.li>
        ))}
      </ul>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-1.5 mt-auto pt-3 border-t border-white/5">
        {project.tech.map((t) => (
          <motion.span
            key={t}
            whileHover={{ scale: 1.1 }}
            className="text-[10px] font-mono text-accent/70 bg-accent/8 border border-accent/15 rounded-md px-2 py-0.5 cursor-default"
          >
            {t}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}
