import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ContactForm } from "./contact-form";

export function Contact() {
  const items = [
    { icon: Phone, label: "Téléphone", value: siteConfig.phoneDisplay, href: siteConfig.phoneHref },
    { icon: Mail, label: "E-mail", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: MapPin, label: "Adresse", value: siteConfig.address },
    { icon: Clock, label: "Horaires", value: siteConfig.hours },
  ];
  return (
    <section id="contact" className="bg-mist py-24 sm:py-32">
            <div className="container-x">
        <div className="overflow-hidden rounded-2xl bg-white shadow-[0_40px_100px_-40px_rgb(21_19_26/0.3)]">
          <div className="grid lg:grid-cols-[1fr_1.25fr]">
            <div className="relative bg-[linear-gradient(160deg,#2a1424_0%,#6c1c57_60%,#a62e86_100%)] p-8 text-white sm:p-12">
                            <div className="relative">
                <p className="text-xs font-bold tracking-[0.2em] text-magenta-200 uppercase">Contact</p>
                <h2 className="mt-4 text-4xl leading-[1.08] sm:text-5xl">
                  Vous voulez faire de Growth votre partenaire ?
                </h2>
                <p className="mt-5 text-lg text-white/85">
                  Réservez un premier échange de 30 minutes, gratuit et sans engagement. Vous repartez avec un diagnostic et des pistes concrètes.
                </p>
                <ul className="mt-10 space-y-5">
                  {items.map(({ icon: Icon, label, value, href }) => (
                    <li key={label} className="flex items-center gap-4">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-white/15">
                        <Icon className="size-5" />
                      </span>
                      <span>
                        <span className="block text-xs text-white/70">{label}</span>
                        {href ? (
                          <a href={href} className="font-semibold underline-offset-4 hover:underline">
                            {value}
                          </a>
                        ) : (
                          <span className="font-semibold">{value}</span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="p-8 sm:p-12">
              <h3 className="text-2xl">Parlez-nous de votre projet</h3>
              <p className="mt-2 mb-8 text-neutral-500">Réponse sous 24 h ouvrées.</p>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
