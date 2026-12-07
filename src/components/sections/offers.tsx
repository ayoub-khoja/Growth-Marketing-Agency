import { Check } from "lucide-react";
import { SectionHeading, Mark } from "@/components/ui/section-heading";
import { offers } from "@/content/home";

/** Teintes des cartes, à la manière des cartes « services » de convergengroup.io */
const tints = [
  "bg-[linear-gradient(160deg,#2a1424_0%,#6c1c57_100%)]",
  "bg-[linear-gradient(160deg,#a62e86_0%,#e4467f_100%)]",
  "bg-[linear-gradient(160deg,#3b1d3a_0%,#8a246f_100%)]",
  "bg-[linear-gradient(160deg,#15131a_0%,#4a1b40_100%)]",
];

export function Offers() {
  return (
    <section id="offres" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Nos offres"
          title={
            <>
              Quatre offres, <Mark>un seul objectif</Mark> : votre croissance
            </>
          }
          text="Choisissez l'accompagnement qui correspond à votre étape : lancer, développer, inspirer ou sublimer votre marque."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {offers.map((o, i) => (
            <a
              key={o.name}
              href="#contact"
              className={`group relative flex min-h-[25rem] flex-col justify-end overflow-hidden rounded-2xl p-8 text-white transition-transform duration-500 hover:-translate-y-1 sm:p-10 ${tints[i % tints.length]}`}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${(i % 2) * 90}ms` }}
            >
              <span className="absolute top-8 left-8 rounded-md bg-white/15 px-3 py-1 text-[0.7rem] font-bold tracking-[0.18em] uppercase sm:left-10">
                Offre {i + 1}
                {o.featured ? " · la plus demandée" : ""}
              </span>
              <h3 className="text-3xl sm:text-4xl">{o.name}</h3>
              <p className="mt-1 text-sm font-semibold text-white/70">{o.for}</p>
              <p className="mt-4 max-w-md leading-relaxed text-white/85">{o.text}</p>
              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {o.content.map((c) => (
                  <li key={c} className="flex items-start gap-2 text-sm text-white/90">
                    <Check className="mt-0.5 size-4 shrink-0 text-magenta-200" />
                    {c}
                  </li>
                ))}
              </ul>
              <span className="mt-8 inline-flex self-start rounded-full bg-ink/80 px-6 py-3 text-sm font-semibold transition-colors group-hover:bg-white group-hover:text-ink">
                Demander un devis
              </span>
            </a>
          ))}
        </div>
        <p className="mt-10 text-center text-neutral-600" data-reveal>
          Vous avez déjà une équipe marketing ? Toutes nos prestations sont aussi disponibles{" "}
          <a href="#contact" className="font-semibold text-magenta-600 underline-offset-4 hover:underline">
            à la carte
          </a>
          .
        </p>
      </div>
    </section>
  );
}
