interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle?: string;
}

export default function SectionHeading({ eyebrow, title, highlight, subtitle }: SectionHeadingProps) {
  return (
    <div className="reveal text-center mb-14 max-w-2xl mx-auto">
      <span className="inline-block text-blue-400 font-semibold text-sm tracking-widest uppercase mb-3">
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
        {title} {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      <div className="section-line mx-auto mt-5" />
      {subtitle && <p className="text-gray-400 mt-5 text-base sm:text-lg leading-relaxed">{subtitle}</p>}
    </div>
  );
}
