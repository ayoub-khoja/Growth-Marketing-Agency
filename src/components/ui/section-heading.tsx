/**
 * Titre de section, inspiré de convergengroup.io : petit sur-titre, gros titre en gras,
 * un mot souligné (mettez-le dans <Mark>), texte d'introduction à droite.
 */
export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "split",
  tone = "light",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  text?: string;
  /** split : titre à gauche, texte à droite. center : tout centré. left : empilé à gauche. */
  align?: "split" | "center" | "left";
  tone?: "light" | "dark";
}) {
  const onDark = tone === "dark";
  const eyebrowEl = eyebrow ? (
    <p className={`text-xs font-bold tracking-[0.2em] uppercase ${onDark ? "text-magenta-300" : "text-magenta-500"}`}>{eyebrow}</p>
  ) : null;
  const titleEl = <h2 className="mt-3 text-[2.2rem] leading-[1.08] text-balance sm:text-5xl">{title}</h2>;
  const textEl = text ? (
    <p className={`text-lg leading-relaxed text-pretty ${onDark ? "text-white/65" : "text-neutral-600"}`}>{text}</p>
  ) : null;

  if (align === "center")
    return (
      <div className="mx-auto max-w-2xl text-center" data-reveal>
        {eyebrowEl}
        {titleEl}
        {textEl ? <div className="mt-5">{textEl}</div> : null}
      </div>
    );
  if (align === "left")
    return (
      <div className="max-w-2xl" data-reveal>
        {eyebrowEl}
        {titleEl}
        {textEl ? <div className="mt-5">{textEl}</div> : null}
      </div>
    );
  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16" data-reveal>
      <div>
        {eyebrowEl}
        {titleEl}
      </div>
      {textEl ? <div className="max-w-md lg:pb-2">{textEl}</div> : null}
    </div>
  );
}

/** Mot souligné dans un titre */
export function Mark({ children }: { children: React.ReactNode }) {
  return <span className="mark-under">{children}</span>;
}
