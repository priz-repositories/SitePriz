import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero">
      {/* Cenário Cósmico de Fundo com Púlsar Relativístico em 3D */}
      <div className="hero-cosmos" aria-hidden data-anim>
        <div className="hero-nebula-glow" />

        {/* O Púlsar de Fundo com Feixes de Radiação em Rotação Contínua */}
        <div className="hero-pulsar-system">
          <div className="hero-pulsar-lighthouse">
            <div className="pulsar-beam pulsar-beam--up" />
            <div className="pulsar-beam pulsar-beam--down" />
            <div className="pulsar-light-cone cone--up" />
            <div className="pulsar-light-cone cone--down" />
          </div>
          <div className="pulsar-magnetic-loops">
            <div className="magnetic-loop loop--1" />
            <div className="magnetic-loop loop--2" />
          </div>
          <div className="pulsar-core-sphere">
            <div className="pulsar-core-strobe" />
          </div>
        </div>

        <div className="hero-orbit-arcs">
          <div className="hero-arc arc--1" />
          <div className="hero-arc arc--2" />
        </div>
        <div className="hero-stars">
          <span className="star-dot dot--1" />
          <span className="star-dot dot--2" />
          <span className="star-dot dot--3" />
          <span className="star-dot dot--4" />
        </div>
      </div>

      <div className="hero-copy">
        <h1>
          Sistemas e sites sob medida{" "}
          <span className="light-word">para o seu negócio.</span>
        </h1>
        <p className="hero-text">
          Agendamento online, acompanhamento de serviços, gestão de pedidos e sites para clínicas,
          salões, oficinas e comércios da Grande Florianópolis.
        </p>
        <p style={{ margin: "12px 0 28px", fontFamily: "var(--display)", fontSize: "1.25rem", color: "var(--ink)" }}>
          Projetos a partir de R$ 300.
        </p>

        <div className="hero-actions">
          <Link
            className="button button-light is-highlighted"
            href="/contato"
          >
            Solicitar diagnóstico gratuito <span>↗</span>
          </Link>
          <a className="button button-quiet" href="#solucoes">
            Conhecer as soluções <span>↓</span>
          </a>
        </div>
        <p style={{ marginTop: 24, fontSize: "0.8125rem", letterSpacing: "0.02em" }}>
          Conversa inicial gratuita · Prévia antes da entrada · Sem fidelidade
        </p>
      </div>

      <div className="hero-foot">
        <span>Atendimento presencial na Grande Florianópolis e remoto em todo o Brasil.</span>
        <a href="#processo">
          Entenda o processo <b>↓</b>
        </a>
      </div>
    </section>
  );
}
