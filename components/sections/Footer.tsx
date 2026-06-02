export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 px-6 md:px-12">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-foreground/25">
          © 2026 <span className="gradient-text-green">Lê Vũ Đình Duy</span>
        </p>
        <p className="font-mono text-xs text-foreground/20">
          Built with{" "}
          <span className="text-accent/50">Next.js</span>
          {" · "}
          <span className="text-blue/50">Tailwind</span>
          {" · "}
          <span className="text-purple/50">Framer Motion</span>
        </p>
      </div>
    </footer>
  );
}
