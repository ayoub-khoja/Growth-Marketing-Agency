import { UserRound } from "lucide-react";
import { founder } from "@/content/home";

/** Le fondateur, avec sa photo et le titre « CEO & Founder » */
export function Founder() {
  return (
    <section id="fondateur" className="bg-mist py-24 sm:py-32">
      <div className="container-x grid items-center gap-12 md:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="relative mx-auto w-full max-w-sm" data-reveal>
          <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-white ring-1 ring-black/8">
            {founder.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={founder.photo} alt={`${founder.name}, ${founder.role} de Growth`} className="size-full object-cover object-top" />
            ) : (
              <div className="flex size-full flex-col items-center justify-center gap-3 text-neutral-300">
                <UserRound className="size-24" strokeWidth={1.2} />
                <span className="text-sm font-semibold text-neutral-400">Photo du fondateur à ajouter</span>
              </div>
            )}
          </div>
          <span className="bg-brand absolute -bottom-4 left-6 rounded-full px-5 py-2 text-xs font-bold tracking-[0.18em] text-white uppercase shadow-lg">
            {founder.role}
          </span>
        </div>

        <div data-reveal style={{ ["--reveal-delay" as string]: "100ms" }}>
          <p className="text-xs font-bold tracking-[0.2em] text-magenta-500 uppercase">La fondatrice</p>
          <blockquote className="mt-5 text-2xl leading-snug font-semibold text-balance sm:text-3xl">
            « {founder.quote} »
          </blockquote>
          <p className="mt-8 text-xl font-extrabold">{founder.name}</p>
          <p className="text-neutral-500">{founder.role}, Growth Marketing Agency</p>
        </div>
      </div>
    </section>
  );
}
