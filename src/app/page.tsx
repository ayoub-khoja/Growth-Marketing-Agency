import { Hero } from "@/components/sections/hero";
import { Stats } from "@/components/sections/stats";
import { Manifesto } from "@/components/sections/manifesto";
import { Offers } from "@/components/sections/offers";
import { Services } from "@/components/sections/services";
import { Work } from "@/components/sections/work";
import { Founder } from "@/components/sections/founder";
import { Process } from "@/components/sections/process";
import { Testimonials } from "@/components/sections/testimonials";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";
import { JsonLd } from "@/components/seo/json-ld";

export default function Home() {
  return (
    <>
      <JsonLd />
      <Hero />
      <Stats />
      <Manifesto />
      <Offers />
      <Services />
      <Work />
      <Founder />
      <Process />
      <Testimonials />
      <Faq />
      <Contact />
    </>
  );
}
