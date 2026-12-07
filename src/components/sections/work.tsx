import { ArrowUpRight, Camera } from "lucide-react";
import { SectionHeading, Mark } from "@/components/ui/section-heading";
import { clientLogos, projects } from "@/content/home";

/** Réalisations : logos clients + exemples (site Gloria Vector, shootings) */
export function Work() {
  const logos = [...clientLogos, ...clientLogos];
  return (
    <section id="realisations" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Réalisations"
          title={
            <>
              Nos <Mark>clients</Mark> et nos créations
            </>
          }
          text="Des marques qui nous font confiance, des sites que nous avons conçus et des shootings que nous avons réalisés."
        />
      </div>

      {/* Bande de logos qui défile */}
      <div className="mt-14 border-y border-black/6 py-8" data-reveal>
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
          <ul className="flex w-max animate-marquee items-center gap-6 pr-6">
            {logos.map((c, i) => (
              <li
                key={i}
                aria-hidden={i >= clientLogos.length}
                className="flex h-20 w-48 shrink-0 items-center justify-center rounded-xl bg-mist px-6"
              >
                {c.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.logo} alt={c.name} className="max-h-12 w-auto object-contain grayscale transition hover:grayscale-0" />
                ) : (
                  <span className="text-center text-sm font-bold tracking-wide text-neutral-400 uppercase">{c.name}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-x mt-14 grid gap-5 md:grid-cols-3">
        {projects.map((p, i) => {
          const inner = (
            <>
              <div className={`relative overflow-hidden bg-mist ${p.wide ? "aspect-[16/9] md:aspect-[2.2/1]" : "aspect-[4/5]"}`}>
                {p.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={p.image}
                    alt={`${p.kind} pour ${p.client}`}
                    className="absolute inset-0 size-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex size-full flex-col items-center justify-center gap-3 text-neutral-400">
                    <Camera className="size-8" />
                    <span className="text-sm font-semibold">Photo de shooting à ajouter</span>
                  </div>
                )}
                <span className="absolute top-4 left-4 rounded-md bg-magenta-600 px-3 py-1 text-[0.68rem] font-bold tracking-[0.16em] text-white uppercase">
                  {p.kind}
                </span>
              </div>
              <div className="flex items-start justify-between gap-4 p-6">
                <div>
                  <p className="text-lg font-bold">{p.client}</p>
                  <p className="mt-1 text-sm text-neutral-600">{p.title}</p>
                </div>
                {p.href ? <ArrowUpRight className="size-5 shrink-0 text-magenta-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /> : null}
              </div>
            </>
          );
          const cls = `group min-w-0 overflow-hidden rounded-2xl bg-white ring-1 ring-black/8 transition-shadow duration-500 hover:shadow-[0_30px_60px_-35px_rgb(21_19_26/0.35)] ${
            p.wide ? "md:col-span-3" : ""
          }`;
          return p.href ? (
            <a key={i} href={p.href} target="_blank" rel="noopener noreferrer" className={cls} data-reveal>
              {inner}
            </a>
          ) : (
            <article key={i} className={cls} data-reveal style={{ ["--reveal-delay" as string]: `${(i % 3) * 90}ms` }}>
              {inner}
            </article>
          );
        })}
      </div>
    </section>
  );
}
