"use client";

import { useState } from "react";
import { onTabKeyDown } from "./tab-keys";
import Link from "next/link";

/* ── Soluções & Cosmologias ───────────────────────── */
const solutions = [
  {
    id: "agenda",
    benefit: "Menos faltas e menos tempo respondendo mensagens.",
    title: "Agendamento online",
    tag: "Clínicas, salões e consultórios",
    cosmicType: "jupiter",
    text: "Seus clientes escolhem o melhor horário por um link, recebem lembretes automáticos e você acompanha toda a agenda em um painel organizado. Menos tempo dedicado a mensagens e menos faltas.",
  },
  {
    id: "servicos",
    benefit: "Clientes informados sem precisar ligar.",
    title: "Acompanhamento de serviços",
    tag: "Assistências técnicas, oficinas e prestadores",
    cosmicType: "network",
    text: "Um painel com cada ordem de serviço, o responsável e a etapa em que se encontra. O cliente consulta o andamento por um link, com mais transparência e menos ligações.",
  },
  {
    id: "pedidos",
    benefit: "Estoque e vendas sob controle, sem planilhas.",
    title: "Gestão de pedidos e estoque",
    tag: "Lojas e pequenos comércios",
    cosmicType: "saturn",
    text: "Produtos, entradas, saídas e pedidos reunidos em um só lugar, acessível pelo celular ou pelo computador. Você acompanha vendas e reposições sem depender de planilhas.",
  },
  {
    id: "orcamentos",
    benefit: "Orçamentos padronizados em poucos minutos.",
    title: "Orçamentos profissionais",
    tag: "Prestadores de serviço",
    cosmicType: "pulsar",
    text: "Você seleciona os itens e o sistema calcula e gera o orçamento com a identidade visual da sua empresa, pronto para envio. Todo o histórico fica disponível para consulta.",
  },
  {
    id: "site",
    benefit: "Encontrado por quem procura na sua região.",
    title: "Site institucional",
    tag: "Presença no Google e na internet",
    cosmicType: "solar",
    text: "Um site que apresenta o seu negócio com clareza: serviços, fotos, localização e contato. Incluímos a organização do seu perfil no Google para que novos clientes encontrem você na sua região.",
  },
  {
    id: "outra",
    benefit: "Uma solução pensada para a sua operação.",
    title: "Projetos sob medida",
    tag: "Necessidades específicas",
    cosmicType: "blackhole",
    text: "Se a sua necessidade não está entre os exemplos acima, conte-nos sobre ela. Avaliamos sem compromisso e indicamos a solução mais adequada, inclusive quando a melhor resposta for algo mais simples que um sistema.",
  },
];

/* ── Visualizador Cósmico Dinâmico Refinado ─────────── */
export function CelestialViewer({ activeType }: { activeType: string }) {
  return (
    <div className={`celestial-viewport is-${activeType}`} role="img" aria-label="Visualizador cósmico">
      {/* Luz ambiente / Brilho estelar */}
      <div className="celestial-glow" />

      {/* Jatos polares relativísticos (Púlsar) */}
      <div className="celestial-jets">
        <div className="jet-beam jet-beam--up" />
        <div className="jet-beam jet-beam--down" />
      </div>

      {/* Disco denso de Saturno (anel largo com divisões) */}
      <div className="saturn-ring-disc" />

      {/* Disco de Acreção do Buraco Negro (estabilizado sem bug de escala) */}
      <div className="celestial-accretion">
        <div className="accretion-inner-ring" />
      </div>

      {/* Núcleo Central Dinâmico */}
      <div className="celestial-core">
        <div className="core-corona" />
        <div className="core-inner" />
        <div className="core-shadow" />
      </div>

      {/* Anéis orbitais móveis com transição contínua */}
      <div className="celestial-ring ring--1">
        <span className="orbit-body orbit-body--1" />
      </div>
      <div className="celestial-ring ring--2">
        <span className="orbit-body orbit-body--2" />
      </div>
      <div className="celestial-ring ring--3">
        <span className="orbit-body orbit-body--3" />
      </div>
      <div className="celestial-ring ring--4">
        <span className="orbit-body orbit-body--4" />
      </div>

      {/* Galáxia Espiral Autêntica (Andrômeda / Via Láctea) */}
      <div className="celestial-galaxy-arms">
        <div className="galaxy-disc-gradient" />
        <div className="galaxy-arm galaxy-arm--1">
          <span className="galaxy-star star--1" />
          <span className="galaxy-star star--2" />
          <span className="galaxy-star star--3" />
        </div>
        <div className="galaxy-arm galaxy-arm--2">
          <span className="galaxy-star star--4" />
          <span className="galaxy-star star--5" />
          <span className="galaxy-star star--6" />
        </div>
        <div className="galaxy-core-mist" />
      </div>

      {/* Sistema Binário de Pulsares: 2 pulsares no estilo do Hero, se circulando de frente em 3D sem círculos */}
      <div className="celestial-binary-pulsar">
        {/* Pulsar Alpha (Lighthouse 3D e estrobo idênticos ao do Hero) */}
        <div className="binary-pulsar-node node--alpha">
          <div className="binary-lighthouse lighthouse--alpha">
            <div className="pulsar-beam pulsar-beam--up" />
            <div className="pulsar-beam pulsar-beam--down" />
            <div className="pulsar-light-cone cone--up" />
            <div className="pulsar-light-cone cone--down" />
          </div>
          <div className="pulsar-core-sphere">
            <div className="pulsar-core-strobe" />
          </div>
        </div>

        {/* Pulsar Beta (Lighthouse 3D e estrobo idênticos ao do Hero) */}
        <div className="binary-pulsar-node node--beta">
          <div className="binary-lighthouse lighthouse--beta">
            <div className="pulsar-beam pulsar-beam--up" />
            <div className="pulsar-beam pulsar-beam--down" />
            <div className="pulsar-light-cone cone--up" />
            <div className="pulsar-light-cone cone--down" />
          </div>
          <div className="pulsar-core-sphere">
            <div className="pulsar-core-strobe" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* link principal de cada solução + exemplo ao vivo quando existe */
function SolutionLinks({ id }: { id: string }) {
  return (
    <div className="stage-links">
      <Link className="arrow-link" href="/contato">
        Solicitar diagnóstico gratuito <span>↗</span>
      </Link>
      {id === "agenda" && (
        <Link className="arrow-link is-secondary" href="/demo/agenda">
          Ver exemplo de agenda <span>↗</span>
        </Link>
      )}
    </div>
  );
}

export default function Solutions() {
  const [selectedSolutionId, setSelectedSolutionId] = useState(solutions[0].id);
  const activeSolution = solutions.find((s) => s.id === selectedSolutionId) ?? solutions[0];

  return (
    <section id="solucoes" className="solutions">
      <div className="section-heading" data-reveal>
        <h2>
          Soluções para a rotina de <em>clínicas, salões e oficinas.</em>
        </h2>
      </div>
      <div className="solution-explorer" data-reveal data-anim>
        {/* Lista tipográfica limpa */}
        <div className="solution-list" role="tablist" aria-label="Soluções da Priz">
          {solutions.map((item) => (
            <button
              key={item.id}
              id={`solution-tab-${item.id}`}
              role="tab"
              aria-selected={item.id === selectedSolutionId}
              aria-controls="solution-panel"
              tabIndex={item.id === selectedSolutionId ? 0 : -1}
              className={item.id === selectedSolutionId ? "is-active" : ""}
              onFocus={() => setSelectedSolutionId(item.id)}
              onClick={() => setSelectedSolutionId(item.id)}
              onKeyDown={onTabKeyDown}
            >
              <span className="solution-dot" aria-hidden />
              <span className="solution-name">{item.title}</span>
            </button>
          ))}
        </div>

        {/* Estágio com visualizador cósmico que se transforma organicamente */}
        <article className="solution-stage" id="solution-panel" role="tabpanel" aria-labelledby={`solution-tab-${activeSolution.id}`}>
          <div className="stage-content swap-in" key={activeSolution.id}>
            <span className="stage-tag">{activeSolution.tag}</span>
            <h3>{activeSolution.title}</h3>
            <p className="stage-benefit">{activeSolution.benefit}</p>
            <p>{activeSolution.text}</p>
            <SolutionLinks id={activeSolution.id} />
          </div>

          {/* O sistema cósmico fluido */}
          <CelestialViewer activeType={activeSolution.cosmicType} />
        </article>
      </div>

      {/* Opção 4 Mobile: Acordeão Integrado (sem botões em grade) */}
      <div className="solutions-mobile-accordion" data-reveal>
        {solutions.map((item, idx) => {
          const isOpen = selectedSolutionId === item.id;
          return (
            <div
              key={item.id}
              className={`sol-drawer-item ${isOpen ? "is-open" : ""}`}
            >
              <button
                type="button"
                className="sol-drawer-header"
                onClick={() => setSelectedSolutionId(isOpen ? "" : item.id)}
                aria-expanded={isOpen}
                aria-controls={`sol-body-${item.id}`}
              >
                <div className="sol-drawer-meta">
                  <span className="sol-drawer-num">0{idx + 1}.</span>
                  <strong className="sol-drawer-title">{item.title}</strong>
                </div>
                <span className="sol-drawer-icon" aria-hidden>
                  +
                </span>
              </button>

              <div className="sol-drawer-body" id={`sol-body-${item.id}`} inert={!isOpen}>
                <div className="sol-drawer-inner">
                  <div className="sol-drawer-content">
                    <span className="stage-tag">{item.tag}</span>
                    <p className="stage-benefit">{item.benefit}</p>
                    <p>{item.text}</p>
                    <SolutionLinks id={item.id} />
                  </div>
                  {isOpen && (
                    <div className="sol-drawer-celestial">
                      <CelestialViewer activeType={item.cosmicType} />
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
