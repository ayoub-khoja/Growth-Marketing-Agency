import { Button } from "@/components/ui/button";
import { hero } from "@/content/home";
import { siteConfig } from "@/config/site";

const words = ["Créativité", "Performance", "Croissance"];

/** Grande bannière arrondie, à la manière de convergengroup.io (photo possible en fond). */
export function Hero() {
  return (
    <section id="top" className="pt-24 sm:pt-28">
      <div className="mx-auto w-full max-w-[90rem] px-3 sm:px-5">
        <div className="relative isolate flex min-h-[34rem] items-center overflow-hidden rounded-[1.75rem] bg-ink sm:min-h-[40rem]">
          {hero.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={hero.image} alt="" className="absolute inset-0 -z-20 size-full object-cover" />
          ) : null}
          <div
            aria-hidden
            className={`absolute inset-0 -z-10 ${
              hero.image
                ? "bg-gradient-to-r from-ink/85 via-ink/55 to-ink/10"
                : "bg-[linear-gradient(115deg,#15131a_0%,#2a1424_45%,#6c1c57_80%,#a62e86_105%)]"
            }`}
          />

          <div className="container-x py-20 text-white">
            <p className="text-xs font-bold tracking-[0.24em] text-white/60 uppercase" data-reveal>
              Creative &amp; Strategic Growth Agency · Tunis
            </p>
            <h1
              className="mt-6 text-[2.9rem] leading-[1.05] sm:text-7xl lg:text-[5.4rem]"
              data-reveal
              style={{ ["--reveal-delay" as string]: "80ms" }}
            >
              Votre partenaire en
              <span className="relative block h-[1.1em] overflow-hidden">
                <span className="sr-only">{words.join(", ")}</span>
                <span aria-hidden className="block animate-words">
                  {[...words, words[0]].map((w, i) => (
                    <span key={i} className="block h-[1.1em] bg-[linear-gradient(100deg,#f3cde6_0%,#e4467f_100%)] bg-clip-text text-transparent">
                      {w}
                    </span>
                  ))}
                </span>
              </span>
            </h1>
            <p
              className="mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl"
              data-reveal
              style={{ ["--reveal-delay" as string]: "160ms" }}
            >
              Branding, création, shooting et marketing digital réunis sous un même toit. {siteConfig.tagline}
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row" data-reveal style={{ ["--reveal-delay" as string]: "240ms" }}>
              <Button href="#contact">Parlons de votre marque</Button>
              <Button href="#offres" variant="light">
                Voir nos offres
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
