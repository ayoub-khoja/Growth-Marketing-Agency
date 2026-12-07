import { Star } from "lucide-react";
import { SectionHeading, Mark } from "@/components/ui/section-heading";
import { testimonials } from "@/content/home";

export function Testimonials() {
  return (
    <section id="avis" className="bg-mist py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Avis clients"
          title={
            <>
              Ils nous confient <Mark>leur croissance</Mark>
            </>
          }
          text="Des marques qui ont choisi Growth pour grandir, et qui le disent."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-2xl bg-white ring-1 ring-black/6"
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
            >
              <figcaption className="flex items-center justify-between gap-4 border-b border-black/6 p-6">
                <span>
                  <span className="block font-bold">{t.name}</span>
                  <span className="block text-xs tracking-wide text-neutral-500 uppercase">{t.role}</span>
                </span>
                <span className="bg-brand flex size-11 shrink-0 items-center justify-center rounded-full text-lg font-extrabold text-white">
                  {t.name.replace("Dr ", "").charAt(0)}
                </span>
              </figcaption>
              <blockquote className="flex-1 p-6 leading-relaxed text-neutral-700">« {t.quote} »</blockquote>
              <div className="flex gap-1 px-6 pb-6 text-amber-400" aria-label="5 étoiles sur 5">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="size-4 fill-current" />
                ))}
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
