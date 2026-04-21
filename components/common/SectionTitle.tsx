interface SectionTitleProps {
  subtitle?: string;
  title: string;
  description?: string;
}

export default function SectionTitle({
  subtitle,
  title,
  description,
}: SectionTitleProps) {
  return (
    <div className="max-w-2xl mb-8">
      {subtitle && (
        <p className="text-sm font-semibold text-primary uppercase tracking-wide mb-2">
          {subtitle}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
        {title}
      </h2>
      {description && (
        <p className="text-lg text-foreground/70 leading-relaxed text-balance">
          {description}
        </p>
      )}
    </div>
  );
}
