export default function SectionHeading({ id, title, meta, description, children }) {
  return (
    <header className="mb-10 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <div className="flex items-baseline gap-3">
          <h2 id={id} className="text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
            {title}
          </h2>
          {meta && <span className="font-mono text-xs tabular-nums text-subtle">{meta}</span>}
        </div>
        {description && <p className="mt-2.5 text-sm leading-relaxed text-muted text-pretty sm:text-base">{description}</p>}
      </div>
      {children}
    </header>
  );
}
