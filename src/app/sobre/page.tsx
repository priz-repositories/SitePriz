import type { Metadata } from "next";
import Link from "next/link";
import { team } from "../contact";

export const metadata: Metadata = {
  title: "Quem somos",
  alternates: { canonical: "/sobre" },
  description:
    "Estúdio independente de Florianópolis que desenvolve sistemas sob medida e sites para pequenos negócios, com atendimento próximo e transparência.",
};

export default function SobrePage() {
  return (
    <main className="subpage-container">
      <div className="subpage-header">
        <p className="eyebrow">Quem está por trás</p>
        <h1 className="subpage-title">Tecnologia sob medida, com atendimento próximo.</h1>
        <p className="subpage-lead">
          Somos um estúdio independente de Florianópolis que desenvolve sistemas e sites para
          pequenos negócios, com contato direto com quem cuida do seu projeto.
        </p>
      </div>

      <div className="subpage-body">
        <section className="subpage-section">
          <h2>Por que a Priz existe?</h2>
          <p>
            Muitos pequenos negócios ficam entre duas opções pouco adequadas: agências com custos
            elevados ou plataformas genéricas que não oferecem acompanhamento quando surge uma
            dúvida técnica. A Priz nasceu para oferecer um caminho equilibrado: soluções feitas
            para a sua rotina, com valores justos e atendimento próximo. Na prática, isso significa
            valores publicados no site, escopo definido por escrito e prévia antes da entrada.
          </p>
        </section>

        <section className="subpage-section">
          <h2>Quem faz a Priz</h2>
          <ul className="subpage-list">
            {team.map((person) => (
              <li key={person.name} style={{ alignItems: "center", gap: 16 }}>
                {/* monograma até termos fotos da equipe */}
                <span
                  aria-hidden
                  style={{
                    flex: "none",
                    display: "grid",
                    placeItems: "center",
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    border: "1px solid var(--line)",
                    background: "radial-gradient(circle at 30% 30%, rgba(240,240,234,.14), transparent 70%)",
                    fontFamily: "var(--display)",
                    fontSize: "1.5rem",
                    color: "var(--ink)",
                  }}
                >
                  {person.name[0]}
                </span>
                <span>
                  <strong>{person.name}</strong>, {person.role.toLowerCase()}. {person.bio}{" "}
                  <a href={person.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn ↗
                  </a>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="subpage-section">
          <h2>Como trabalhamos</h2>
          <ul className="subpage-list">
            <li>
              <span className="check">01.</span>
              <span>
                <strong>Clareza:</strong> Explicamos cada etapa em linguagem simples, sem termos
                técnicos desnecessários.
              </span>
            </li>
            <li>
              <span className="check">02.</span>
              <span>
                <strong>Foco no essencial:</strong> Começamos pelo que traz resultado, sem
                ferramentas ou custos supérfluos.
              </span>
            </li>
            <li>
              <span className="check">03.</span>
              <span>
                <strong>Tudo em seu nome:</strong> Domínios e contas pertencem a você. Nosso
                compromisso é com a qualidade do trabalho, não com contratos que prendem.
              </span>
            </li>
            <li>
              <span className="check">04.</span>
              <span>
                <strong>Transparência:</strong> Os valores de referência estão publicados no site, e
                o orçamento final é sempre formalizado por escrito.
              </span>
            </li>
          </ul>
        </section>

        <section className="subpage-section">
          <h2>Onde estamos</h2>
          <p>
            Florianópolis, SC. Atendemos presencialmente na Grande Florianópolis e remotamente
            em todo o Brasil, por WhatsApp, Instagram ou e-mail, com resposta em até 1 dia útil.
          </p>
        </section>

        <div className="subpage-cta-box">
          <h3>Conte-nos sobre o seu negócio.</h3>
          <p>
            Escolha o canal de sua preferência e envie uma mensagem. Retornaremos o quanto antes.
          </p>
          <Link className="button button-light" href="/contato">
            Solicitar diagnóstico gratuito <span>↗</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
