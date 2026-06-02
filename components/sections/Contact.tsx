"use client";

import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiArrowRight } from "react-icons/fi";
import SectionWrapper from "@/components/ui/SectionWrapper";

const links = [
  { icon: FiGithub,   label: "GitHub",               href: "https://github.com/devdoubled",      color: "hover:text-foreground hover:border-white/30" },
  { icon: FiLinkedin, label: "LinkedIn",              href: "https://www.linkedin.com/in/devdd/", color: "hover:text-blue hover:border-blue/40" },
  { icon: FiPhone,    label: "+84 964 987 169",       href: "tel:+84964987169",            color: "hover:text-purple hover:border-purple/40" },
];

export default function Contact() {
  return (
    <SectionWrapper id="contact">
      <div className="relative overflow-hidden glass gradient-border rounded-3xl p-10 md:p-16 text-center">
        {/* BG glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-64 bg-accent/8 blur-[80px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-64 h-48 bg-purple/8 blur-[60px] rounded-full pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          <p className="font-mono text-xs text-accent tracking-widest uppercase mb-4">05. contact</p>

          <h2 className="text-4xl md:text-6xl font-bold mb-3">
            <span className="text-foreground">Let&apos;s </span>
            <span className="gradient-text text-glow">build something</span>
            <span className="text-foreground">.</span>
          </h2>

          <p className="text-foreground/45 mb-10 leading-relaxed max-w-lg mx-auto text-base">
            Open to new opportunities, interesting problems, and good conversations.
            Reach out — I respond fast.
          </p>

          {/* Primary CTA */}
          <motion.a
            href="mailto:duylvd2002@gmail.com"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 btn-shimmer text-background font-mono font-bold px-8 py-3.5 rounded-xl text-sm shadow-[0_0_30px_rgba(34,197,94,0.4)] hover:shadow-[0_0_50px_rgba(34,197,94,0.6)] transition-shadow mb-10"
          >
            <FiMail size={16} />
            duylvd2002@gmail.com
            <FiArrowRight size={14} />
          </motion.a>

          {/* Secondary links */}
          <div className="flex flex-wrap justify-center gap-3">
            {links.map((l, i) => (
              <motion.a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.08 }}
                whileHover={{ scale: 1.05 }}
                className={`inline-flex items-center gap-2 glass border border-white/10 text-foreground/50 font-mono text-sm px-5 py-2.5 rounded-xl transition-all ${l.color}`}
              >
                <l.icon size={15} />
                {l.label}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
