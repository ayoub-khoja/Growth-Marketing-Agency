import { SectionHeading, Mark } from "@/components/ui/section-heading";
import { steps } from "@/content/home";

const tints = [
  "bg-[linear-gradient(160deg,#15131a_0%,#3b1d3a_100%)]",
  "bg-[linear-gradient(160deg,#2a1424_0%,#6c1c57_100%)]",
  "bg-[linear-gradient(160deg,#6c1c57_0%,#a62e86_100%)]",
  "bg-[linear-gradient(160deg,#a62e86_0%,#e4467f_100%)]",
];

export function Process() {
  return (
    <section id="methode" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Méthode"
          title={
            <>
              Notre <Mark>méthode</Mark> en 4 étapes
            </>
          }
          text="Vous savez à chaque instant où on en est, ce qu'on fait et pourquoi."
        />
        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className={`flex min-h-[19rem] flex-col justify-end rounded-2xl p-7 text-white ${tints[i % tints.length]}`}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
            >
              <span className="self-start rounded-md bg-white/15 px-3 py-1 text-[0.68rem] font-bold tracking-[0.18em] uppercase">
                Étape {i + 1}
              </span>
              <h3 className="mt-4 text-3xl">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/80">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
