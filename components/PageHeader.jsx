import TypedText from "@/components/TypedText";

// The one header for every standard page: green gradient, optional eyebrow
// pill, typed-out title. Pages with their own hero layout (services,
// products, free resources) use PAGE_HEADER_BG so the colour still matches.
export const PAGE_HEADER_BG = "bg-linear-to-br from-primary-dark to-primary";

export default function PageHeader({ title, subtitle, eyebrow, id }) {
  return (
    <section className={`py-16 ${PAGE_HEADER_BG}`}>
      <div className="container mx-auto px-4 max-w-4xl text-center">
        {eyebrow && (
          <p className="inline-flex items-center px-3 py-1.5 rounded-full bg-accent/15 border border-accent/30 text-accent text-xs font-extrabold uppercase tracking-wider mb-4">
            {eyebrow}
          </p>
        )}
        <h1
          id={id}
          aria-label={title}
          className="text-4xl lg:text-5xl font-extrabold text-white mb-3 leading-tight"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          <TypedText key={title} text={title} />
        </h1>
        {subtitle && <p className="text-white/85 text-base max-w-2xl mx-auto">{subtitle}</p>}
      </div>
    </section>
  );
}
