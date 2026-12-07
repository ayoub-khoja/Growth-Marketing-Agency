import { Logo } from "@/components/brand/logo";
import { navLinks, siteConfig } from "@/config/site";
import { services } from "@/content/home";

export function Footer() {
  const socials = Object.entries(siteConfig.socials).filter(([, url]) => url);
  const labels: Record<string, string> = { instagram: "Instagram", facebook: "Facebook", linkedin: "LinkedIn", tiktok: "TikTok" };
  return (
    <footer className="border-t border-black/6 bg-white text-ink">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.3fr]">
        <div>
          <Logo tone="dark" className="h-11 w-[134px]" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-neutral-500">
            Creative &amp; Strategic Growth Agency basée à {siteConfig.city}. Branding, création, performance et
            technologie pour les marques ambitieuses.
          </p>
        </div>
        <FooterCol title="Navigation">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-magenta-600">{l.label}</a>
            </li>
          ))}
        </FooterCol>
        <FooterCol title="Expertises">
          {services.map((s) => (
            <li key={s.title}>
              <a href="#expertises" className="hover:text-magenta-600">{s.title}</a>
            </li>
          ))}
        </FooterCol>
        <FooterCol title="Contact">
          <li><a href={siteConfig.phoneHref} className="hover:text-magenta-600">{siteConfig.phoneDisplay}</a></li>
          <li><a href={`mailto:${siteConfig.email}`} className="hover:text-magenta-600 [overflow-wrap:anywhere]">{siteConfig.email}</a></li>
          <li>{siteConfig.address}</li>
          {socials.map(([k, url]) => (
            <li key={k}>
              <a href={url} target="_blank" rel="noopener noreferrer" className="hover:text-magenta-600">{labels[k]}</a>
            </li>
          ))}
        </FooterCol>
      </div>
      <div className="border-t border-black/6">
        <div className="container-x flex flex-col justify-between gap-2 py-6 text-xs text-neutral-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.name}. Tous droits réservés.</p>
          <p className="text-sm font-semibold text-magenta-600">{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-sm font-semibold">{title}</p>
      <ul className="mt-5 space-y-3 text-sm text-neutral-500">{children}</ul>
    </div>
  );
}
