"use client";

import { useState } from "react";
import Link from "next/link";

/* ── Preços por categoria ─────────────────────────── */
const pricingCategories = [
  {
    id: "sistemas",
    label: "Sistemas",
    plans: [
      {
        id: "sis1",
        eyebrow: "Sistema simples",
        name: "Agendamento, orçamentos ou pedidos",
        price: "R$ 300",
        from: true,
        note: "Implantação a partir desse valor + R$ 79/mês (hospedagem, backup e suporte)",
        deadline: "5 a 10 dias úteis",
        items: [
          "Solução focada em uma rotina específica do seu negócio",
          "Identidade visual da sua empresa, no celular e no computador",
          "Prévia para a sua validação antes da publicação",
          "Pequenos ajustes inclusos na mensalidade",
        ],
        cta: "Solicitar diagnóstico gratuito",
      },
      {
        id: "sis2",
        eyebrow: "Personalizado",
        name: "Sistema sob medida",
        price: "R$ 600",
        from: true,
        note: "Implantação a partir desse valor + a partir de R$ 99/mês",
        deadline: "Combinado no diagnóstico",
        items: [
          "Funcionalidades integradas, como agenda e cadastro de clientes",
          "Regras e fluxos específicos da sua operação",
          "Notificações automáticas por e-mail ou WhatsApp",
          "Escopo e valores formalizados por escrito antes do início",
        ],
        cta: "Solicitar diagnóstico gratuito",
      },
    ],
  },
  {
    id: "sites",
    label: "Sites",
    plans: [
      {
        id: "site1",
        eyebrow: "Página única",
        name: "Página de apresentação",
        price: "R$ 300",
        note: "+ R$ 49/mês (hospedagem e ajustes)",
        deadline: "3 a 5 dias úteis",
        items: [
          "Página objetiva com serviços, fotos e contato",
          "Adaptada para celular e computador",
          "Contato direto e localização no mapa",
          "Domínio próprio ou endereço provisório gratuito (suaempresa.priz.com.br)",
        ],
        cta: "Solicitar diagnóstico gratuito",
      },
      {
        id: "site2",
        eyebrow: "Institucional",
        name: "Site institucional + Google",
        price: "R$ 500",
        note: "+ R$ 69/mês (hospedagem e ajustes)",
        deadline: "7 a 10 dias úteis",
        items: [
          "Páginas de Início, Sobre, Serviços e Contato",
          "Catálogo, fotos e diferenciais da sua empresa",
          "Ficha do Google Meu Negócio criada ou organizada",
          "Configuração básica para aparecer nas buscas",
        ],
        cta: "Solicitar diagnóstico gratuito",
      },
    ],
  },
];

export default function Pricing() {
  const [selectedPriceCat, setSelectedPriceCat] = useState("sistemas");
  const [selectedPlanId, setSelectedPlanId] = useState("sis1");

  return (
    <section id="precos" className="pricing">
      <div className="section-heading" data-reveal>
        <p className="eyebrow">Investimento</p>
        <h2>
          Valores acessíveis, condições claras.
        </h2>
      </div>

      <p data-reveal style={{ margin: "0 0 20px", color: "var(--ink)" }}>
        Preços de lançamento, válidos para os primeiros clientes. Depois deste período, os valores serão reajustados.
      </p>

      {/* Abas de categoria de serviços */}
      <div className="pricing-cats" data-reveal>
        {pricingCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            aria-pressed={selectedPriceCat === cat.id}
            className={`pricing-cat-btn ${selectedPriceCat === cat.id ? "is-active" : ""}`}
            onClick={() => {
              setSelectedPriceCat(cat.id);
              setSelectedPlanId(cat.plans[0].id);
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Lista de planos expansíveis com efeito gaveta */}
      <div data-reveal>
        {/* todas as categorias ficam no HTML; sem JS o CSS mostra todas abertas */}
        {pricingCategories.map((cat) => (
        <div
          className={`pricing-drawers ${cat.id === selectedPriceCat ? "swap-in" : "is-inactive"}`}
          key={cat.id}
        >
          {cat.plans.map((item) => {
            const isOpen = selectedPlanId === item.id;
            return (
              <div
                key={item.id}
                className={`plan-drawer-item ${isOpen ? "is-open" : ""}`}
              >
                <button
                  type="button"
                  className="plan-drawer-header"
                  onClick={() => setSelectedPlanId(isOpen ? "" : item.id)}
                  aria-expanded={isOpen}
                >
                  <div className="plan-drawer-meta">
                    <span className="plan-drawer-eyebrow">{item.eyebrow}</span>
                    <strong className="plan-drawer-name">{item.name}</strong>
                  </div>
                  <div className="plan-drawer-price-col">
                    <span className="plan-drawer-price">
                      {(item as { from?: boolean }).from && (
                        <small style={{ display: "block", fontFamily: "var(--font-sans), sans-serif", fontSize: "0.75rem", letterSpacing: "0.02em", opacity: 0.75 }}>
                          a partir de
                        </small>
                      )}
                      {item.price}
                    </span>
                    <span className="plan-drawer-icon" aria-hidden>
                      +
                    </span>
                  </div>
                </button>

                <div className="plan-drawer-body">
                  <div className="plan-drawer-inner">
                    <div className="plan-drawer-content">
                      <div className="plan-drawer-details">
                        <p className="plan-drawer-note">{item.note}</p>
                        <p className="plan-drawer-deadline">
                          Prazo estimado: {item.deadline}
                        </p>
                        <ul className="plan-drawer-items">
                          {item.items.map((it) => (
                            <li key={it}>
                              <span>✓</span> {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <Link
                        className="button button-light plan-drawer-cta"
                        href="/contato"
                      >
                        {item.cta} <span>↗</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        ))}
      </div>
      <p className="pricing-disclaimer" data-reveal>
        O investimento final é definido por escrito após o diagnóstico gratuito, antes do início do
        trabalho. Mensalidades sem fidelidade; pequenos ajustes inclusos até 30 minutos por mês.
      </p>
    </section>
  );
}
