"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ui/ProjectCard";
import { projects } from "@/lib/data/projects";

export default function Projects() {
  const [featured, ...rest] = projects;

  return (
    <SectionWrapper id="projects">
      <SectionHeading label="04. projects" title="What I've Built" />

      {/* Featured project - full width */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-6"
      >
        <div className="mb-3 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span className="font-mono text-xs text-accent/70 tracking-widest uppercase">Featured Project</span>
        </div>
        <ProjectCard project={featured} index={0} featured />
      </motion.div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 gap-5">
        {rest.map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i + 1} />
        ))}
      </div>
    </SectionWrapper>
  );
}
