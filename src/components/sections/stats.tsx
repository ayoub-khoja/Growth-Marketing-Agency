import { heroStats } from "@/content/home";

/** Bandeau de chiffres clés */
export function Stats() {
  return (
    <section aria-label="Chiffres clés" className="py-16 sm:py-20">
      <div className="container-x">
        <p className="text-center text-xs font-bold tracking-[0.22em] text-magenta-500 uppercase" data-reveal>
          Ils nous font confiance
        </p>
        <dl className="mt-8 grid grid-cols-2 gap-y-10 lg:grid-cols-4" data-reveal>
          {heroStats.map((s) => (
            <div key={s.label} className="text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-5xl font-extrabold tracking-tight sm:text-6xl">{s.value}</dd>
              <dd className="mx-auto mt-2 max-w-[12rem] text-xs font-semibold tracking-[0.14em] text-neutral-500 uppercase">
                {s.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
