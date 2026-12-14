import Link from "next/link";
import RevealObserver from "./reveal-observer";
import Hero from "./home/hero";
import Solutions from "./home/solutions";
import Projects from "./home/projects";
import Pricing from "./home/pricing";
import Process from "./home/process";
import Faq from "./home/faq";
import type { Metadata } from "next";
import { email, instagram, phoneIntl, site, team, whatsapp } from "./contact";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Priz",
  url: site,
  logo: `${site}/priz-logo.svg`,
  email,
  telephone: phoneIntl,
  sameAs: [instagram],
  address: { "@type": "PostalAddress", addressLocality: "Florianópolis", addressRegion: "SC", addressCountry: "BR" },
  areaServed: [
    { "@type": "City", name: "Florianópolis" },
    { "@type": "AdministrativeArea", name: "Grande Florianópolis" },
  ],
  employee: team.map((p) => ({ "@type": "Person", name: p.name, jobTitle: p.role, sameAs: p.linkedin })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <RevealObserver />
      <main id="top">
        <Hero />
        <Solutions />
        <Process />
        <Pricing />
        <Projects />

        <Faq />

        {/* ── CONTATO FINAL ── */}
        <section id="contato" className="closing" data-reveal>
          <p className="eyebrow">Próximo passo</p>
          <h2>
            Conte-nos o que consome <em>o tempo do seu negócio.</em>
          </h2>
          <p>
            O diagnóstico é gratuito e sem compromisso. A partir dele, indicamos a solução mais
            adequada, com prazos e valores definidos por escrito. Respondemos em até 1 dia útil,
            por WhatsApp, Instagram ou e-mail.
          </p>
          <div className="closing-actions">
            <Link className="button button-light" href="/contato">
              Solicitar diagnóstico gratuito <span>↗</span>
            </Link>
            <a className="button button-quiet" href={whatsapp} target="_blank" rel="noreferrer">
              Conversar pelo WhatsApp <span>↗</span>
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
