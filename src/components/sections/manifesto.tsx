import { Button } from "@/components/ui/button";
import { Mark } from "@/components/ui/section-heading";
import { divisions, manifesto } from "@/content/home";

/** L'agence : présentation + Growth Lab / Studio / Performance */
export function Manifesto() {
  return (
    <section id="agence" className="bg-mist py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div data-reveal>
          <p className="text-xs font-bold tracking-[0.2em] text-magenta-500 uppercase">L&apos;agence</p>
          <h2 className="mt-3 text-[2.2rem] leading-[1.08] text-balance sm:text-5xl">
            Des marques faites pour qu&apos;on s&apos;en <Mark>souvienne</Mark>
          </h2>
          <p className="mt-8 text-xl leading-relaxed font-medium text-ink">{manifesto.lead}</p>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-neutral-600">
            {manifesto.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="mt-10">
            <Button href="#contact">Nous contacter</Button>
          </div>
        </div>

        <ul className="grid content-center gap-4">
          {divisions.map((d, i) => (
            <li
              key={d.name}
              className="rounded-2xl bg-white p-7 shadow-[0_20px_50px_-30px_rgb(21_19_26/0.25)] ring-1 ring-black/5"
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
            >
              <p className="text-2xl font-extrabold">
                Growth <span className="text-gradient">{d.name.replace("Growth ", "")}</span>
              </p>
              <p className="mt-2 text-sm font-semibold text-ink">{d.role}</p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{d.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
