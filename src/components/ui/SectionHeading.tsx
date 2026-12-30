interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

/**
 * Consistent section header with eyebrow label, Poppins headline, and optional intro copy.
 */
export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="max-w-prose flex flex-col gap-gutter-sm">
      <span className="font-label text-label-md text-teal-hover">{eyebrow}</span>
      <h2 className="font-headline text-headline-lg text-deep-blue text-balance">{title}</h2>
      {description && (
        <p className="font-body text-body-md text-slate text-pretty">{description}</p>
      )}
    </div>
  );
}
