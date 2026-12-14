"use client";

import { useEffect, useRef, useState } from "react";
import { CelestialViewer } from "./solutions";

/* ── Ciclo de Desenvolvimento (Processo) ───────────── */
const processStages = [
  {
    step: "01",
    stageName: "Diagnóstico",
    category: "Conversa inicial",
    title: "Entendemos a sua rotina",
    text: "Em uma conversa inicial, por chamada, mensagem ou pessoalmente, conhecemos o funcionamento do seu negócio e as tarefas que mais consomem tempo. Em seguida, indicamos com transparência a solução mais adequada e o investimento necessário.",
    highlights: [
      "Conversa gratuita e sem compromisso",
      "Linguagem clara, sem termos técnicos desnecessários",
      "Recomendação honesta, mesmo que seja aguardar",
    ],
  },
  {
    step: "02",
    stageName: "Prévia",
    category: "Validação",
    title: "Apresentamos uma prévia",
    text: "Com escopo e valores definidos por escrito, desenvolvemos uma prévia navegável para que você visualize a solução antes da conclusão e possamos ajustar cada detalhe com você.",
    highlights: [
      "Escopo e valores formalizados por escrito",
      "Entrada de 50% somente após a aprovação da proposta",
      "Ajustes na prévia inclusos",
    ],
  },
  {
    step: "03",
    stageName: "Entrega",
    category: "Publicação",
    title: "Publicamos e orientamos o uso",
    text: "Publicamos o sistema ou o site, realizamos os testes finais com você e apresentamos o uso no dia a dia. O restante do pagamento é feito somente após a sua aprovação.",
    highlights: [
      "Testes finais realizados em conjunto",
      "Orientação prática para você e sua equipe",
      "Domínio próprio em seu nome ou endereço gratuito da Priz",
    ],
  },
  {
    step: "04",
    stageName: "Acompanhamento",
    category: "Continuidade",
    title: "Cuidamos da continuidade",
    text: "A mensalidade inclui hospedagem, backups, segurança e pequenos ajustes, com suporte direto sempre que precisar. Novas funcionalidades são orçadas à parte, sempre com a sua aprovação prévia.",
    highlights: [
      "Hospedagem, backups e suporte inclusos",
      "Atendimento direto com quem desenvolveu",
      "Sem fidelidade ou multa de cancelamento",
    ],
  },
];

function CosmicEvolutionArena({ stepIndex }: { stepIndex: number }) {
  return (
    <div className={`process-cosmic-arena stage--${stepIndex}`} aria-hidden data-anim>
      {/* Retículo e eixos astronômicos */}
      <div className="arena-reticle">
        <div className="reticle-ring" />
        <div className="reticle-axis-h" />
        <div className="reticle-axis-v" />
      </div>

      {/* 01: Nebulosa Caótica e Instável */}
      <div className={`arena-entity entity--nebula ${stepIndex === 0 ? "is-active" : ""}`}>
        <div className="arena-nebula-glow" />
        <div className="arena-nebula-cloud cloud--1" />
        <div className="arena-nebula-cloud cloud--2" />
        <div className="arena-nebula-cloud cloud--3" />
        <div className="arena-nebula-particles">
          <span className="dust-particle p1" />
          <span className="dust-particle p2" />
          <span className="dust-particle p3" />
          <span className="dust-particle p4" />
        </div>
        <div className="arena-nebula-spark" />
      </div>

      {/* 02: Sistema Solar (Idêntico ao do Escolha o que precisa resolver) */}
      <div className={`arena-entity entity--viewer-solar ${stepIndex === 1 ? "is-active" : ""}`}>
        <CelestialViewer activeType="solar" />
      </div>

      {/* 03: Gigante Luminosa com a estrela pulsando */}
      <div className={`arena-entity entity--giant ${stepIndex === 2 ? "is-active" : ""}`}>
        <div className="arena-giant-shockwave wave--1" />
        <div className="arena-giant-shockwave wave--2" />
        <div className="arena-giant-envelope" />
        <div className="arena-giant-core" />
      </div>

      {/* 04: Buraco Negro Supermassivo (Idêntico ao do Escolha o que precisa resolver) */}
      <div className={`arena-entity entity--viewer-bh ${stepIndex === 3 ? "is-active" : ""}`}>
        <CelestialViewer activeType="blackhole" />
      </div>
    </div>
  );
}

export default function Process() {
  const processContainerRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const [activeProcessStep, setActiveProcessStep] = useState(0);
  /* direção da troca: o card novo entra vindo do lado para onde a rolagem vai */
  const prevStepRef = useRef(0);
  const swapY = activeProcessStep >= prevStepRef.current ? "10px" : "-10px";
  useEffect(() => {
    prevStepRef.current = activeProcessStep;
  }, [activeProcessStep]);

  /* Scroll lock / Scrollytelling para o ciclo de desenvolvimento */
  useEffect(() => {
    let frameId: number;

    const handleProcessScroll = () => {
      frameId = window.requestAnimationFrame(() => {
        const el = processContainerRef.current;
        if (!el) return;

        const rect = el.getBoundingClientRect();
        const total = el.offsetHeight - window.innerHeight;

        if (total > 0) {
          const scrolled = -rect.top;
          const progress = Math.max(0, Math.min(1, scrolled / total));
          if (progressFillRef.current) progressFillRef.current.style.width = `${Math.round(progress * 100)}%`;

          let step = 0;
          if (progress >= 0.75) {
            step = 3;
          } else if (progress >= 0.5) {
            step = 2;
          } else if (progress >= 0.25) {
            step = 1;
          } else {
            step = 0;
          }
          setActiveProcessStep(step);
        }
      });
    };

    window.addEventListener("scroll", handleProcessScroll, { passive: true });
    window.addEventListener("resize", handleProcessScroll, { passive: true });
    handleProcessScroll();

    return () => {
      window.removeEventListener("scroll", handleProcessScroll);
      window.removeEventListener("resize", handleProcessScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  const scrollToProcessStep = (stepIdx: number) => {
    const el = processContainerRef.current;
    if (!el) return;
    const containerTop = el.getBoundingClientRect().top + window.scrollY;
    const total = el.offsetHeight - window.innerHeight;
    const targetProgress = (stepIdx + 0.5) / 4;
    const targetY = containerTop + targetProgress * total;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <section id="processo" className="process-pinned-container" ref={processContainerRef}>
      <div className="process-sticky-track">
        {/* Top: Header e Barra de Navegação de Etapas */}
        <div className="process-track-header">
          <div className="section-heading process-heading">
            <p className="eyebrow">Como funciona</p>
            <h2>Um processo claro, do primeiro contato à entrega.</h2>
          </div>

          {/* Barra de Progresso Interativa com 4 Estágios */}
          <nav className="process-progress-bar" aria-label="Etapas do processo">
            <div className="process-progress-fill" ref={progressFillRef} />
            <ol>
              {processStages.map((stage, idx) => (
                <li key={stage.step}>
                  <button
                    type="button"
                    aria-current={activeProcessStep === idx ? "step" : undefined}
                    className={`process-step-tab ${activeProcessStep === idx ? "is-active" : ""} ${
                      activeProcessStep > idx ? "is-passed" : ""
                    }`}
                    onClick={() => scrollToProcessStep(idx)}
                  >
                    <span className="step-tab-num">{stage.step}</span>
                    <span className="step-tab-name">{stage.stageName}</span>
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        {/* Centro: Arena Cósmica + Card da Etapa Ativa */}
        <div className="process-stage-theater">
          {/* Coluna Visual: Arena Cósmica */}
          <div className="process-arena-col">
            <CosmicEvolutionArena stepIndex={activeProcessStep} />
          </div>

          {/* Coluna Conteúdo: Informações Detalhadas com Transição Fluida */}
          <div aria-live="polite">
          <div
            className="process-details-col swap-in"
            key={activeProcessStep}
            style={{ "--swap-y": swapY } as React.CSSProperties}
          >
            <h3 className="process-card-title">{processStages[activeProcessStep].title}</h3>

            <p className="process-card-text">{processStages[activeProcessStep].text}</p>

            <ul className="process-highlights-list">
              {processStages[activeProcessStep].highlights.map((item, i) => (
                <li key={i}>
                  <span className="highlight-check">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          </div>
        </div>
      </div>

      {/* Celular: as 4 etapas empilhadas, sem prender a rolagem */}
      <div className="process-mobile-list">
        {processStages.map((stage) => (
          <article key={stage.step}>
            <p className="eyebrow">
              {stage.step} · {stage.stageName}
            </p>
            <h3>{stage.title}</h3>
            <p>{stage.text}</p>
            <ul>
              {stage.highlights.map((item) => (
                <li key={item}>
                  <span>✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
