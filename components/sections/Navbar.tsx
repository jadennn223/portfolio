"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const LOGO_TEXT = "~/jaden";
const LOGO_SPLIT = 2; // "~/" in accent, "jaden" in foreground

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState("");
  const [typed, setTyped] = useState("");
  const [typingDone, setTypingDone] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    const start = setTimeout(() => {
      let i = 0;
      const timer = setInterval(() => {
        i++;
        setTyped(LOGO_TEXT.slice(0, i));
        if (i >= LOGO_TEXT.length) {
          clearInterval(timer);
          setTypingDone(true);
        }
      }, 95);
      return () => clearInterval(timer);
    }, 350);
    return () => clearTimeout(start);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[rgba(5,5,16,0.88)] backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group select-none">
          {/* Terminal window mark */}
          <div className="relative flex flex-col w-10 h-[30px] rounded-md border border-accent/30 bg-accent/5 overflow-hidden group-hover:border-accent/55 group-hover:shadow-[0_0_14px_rgba(34,197,94,0.18)] transition-all duration-300">
            {/* Title bar */}
            <div className="flex items-center gap-[3px] px-[5px] py-[3px] border-b border-white/6 shrink-0">
              <span className="w-[5px] h-[5px] rounded-full bg-red-500/60" />
              <span className="w-[5px] h-[5px] rounded-full bg-yellow-400/50" />
              <span className="w-[5px] h-[5px] rounded-full bg-accent/60" />
            </div>
            {/* Prompt */}
            <div className="flex items-center justify-center flex-1 gap-[2px] px-1">
              <span className="font-mono text-[9px] font-bold text-accent leading-none">&gt;</span>
              <motion.span
                className="inline-block w-[5px] h-[8px] bg-accent rounded-[1px]"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              />
            </div>
          </div>
          {/* Wordmark — typed */}
          <span className="font-mono font-bold text-base tracking-wide inline-flex items-center">
            {typed.length > 0 && (
              <span className="gradient-text-green text-glow">
                {typed.slice(0, LOGO_SPLIT)}
              </span>
            )}
            {typed.length > LOGO_SPLIT && (
              <span className="text-foreground/80 font-bold">
                {typed.slice(LOGO_SPLIT)}
              </span>
            )}
            <motion.span
              className="inline-block w-[2px] h-[14px] bg-accent ml-[2px] rounded-[1px]"
              animate={{ opacity: typingDone ? [1, 0, 1] : 1 }}
              transition={
                typingDone
                  ? { repeat: Infinity, duration: 0.9, ease: "linear" }
                  : {}
              }
            />
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onMouseEnter={() => setHovered(l.href)}
                onMouseLeave={() => setHovered("")}
                className="relative text-sm font-mono text-foreground/50 hover:text-accent transition-colors duration-200"
              >
                {l.label}
                <motion.span
                  className="absolute -bottom-0.5 left-0 h-px bg-accent"
                  animate={{ width: hovered === l.href ? "100%" : "0%" }}
                  transition={{ duration: 0.2 }}
                />
              </a>
            </li>
          ))}
        </ul>

        {/* Available pill */}
        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 text-xs font-mono border border-accent/30 text-accent px-4 py-1.5 rounded-full hover:bg-accent/10 hover:border-accent transition-all duration-300 glass"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          Available for hire
        </a>

        {/* Mobile burger */}
        <button
          className="md:hidden flex flex-col gap-1.5 w-6 p-1 text-foreground/60 hover:text-accent transition-colors"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <motion.span
            animate={open ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
            className="block h-px bg-current"
          />
          <motion.span
            animate={open ? { opacity: 0 } : { opacity: 1 }}
            className="block h-px bg-current"
          />
          <motion.span
            animate={open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
            className="block h-px bg-current"
          />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/5 px-6 overflow-hidden"
          >
            <ul className="flex flex-col gap-5 py-6">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <a
                    href={l.href}
                    className="font-mono text-sm text-foreground/60 hover:text-accent transition-colors flex items-center gap-2"
                    onClick={() => setOpen(false)}
                  >
                    <span className="text-accent/50 font-mono text-xs">0{i + 1}.</span>
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
