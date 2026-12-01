export function SectionHeading({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-3xl space-y-4">
      <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
        {title}
      </h1>
      {description && <p className="max-w-prose text-lg leading-relaxed text-muted-foreground">{description}</p>}
    </div>
  );
}
