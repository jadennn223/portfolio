interface SectionHeadingProps {
  label: string;
  title: string;
}

export default function SectionHeading({ label, title }: SectionHeadingProps) {
  return (
    <div className="mb-14">
      <p className="font-mono text-xs text-accent/70 tracking-widest uppercase mb-3">{label}</p>
      <h2 className="text-3xl md:text-5xl font-bold">
        <span className="gradient-text">{title}</span>
      </h2>
      <div className="mt-4 flex items-center gap-3">
        <div className="h-px w-12 bg-gradient-to-r from-accent to-transparent" />
        <div className="h-px w-4 bg-gradient-to-r from-purple/50 to-transparent" />
      </div>
    </div>
  );
}
