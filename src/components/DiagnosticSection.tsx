import React from "react";
import { ArrowRight, Check } from "lucide-react";

/**
 * Fase 1 — Raio-X.
 *
 * Preço fixo, escopo fechado, acesso somente leitura.
 * O painel ao lado é mockup: fica marcado como "exemplo ilustrativo"
 * enquanto não houver caso real autorizado para publicar.
 */

const ENTREGAS: [string, string, string][] = [
  [
    "01",
    "Para onde vai o dinheiro",
    "o que cada recurso custa por mês, o que está ligado sem uso e quanto dá para cortar sem derrubar nada",
  ],
  [
    "02",
    "Se o backup restaura de verdade",
    "teste de restauração de verdade: se volta, o que volta e em quanto tempo",
  ],
  [
    "03",
    "Quem tem acesso a quê",
    "contas, chaves e permissões — incluindo acessos de quem já saiu da empresa",
  ],
  [
    "04",
    "O que derruba o produto",
    "pontos únicos de falha na infraestrutura e nas pessoas que conseguem operá-la",
  ],
  [
    "05",
    "O que corrigir primeiro",
    "plano em ordem de prioridade, com esforço estimado e o que acontece se nada for feito",
  ],
];

const PAINEL: [string, string, "ok" | "alerta" | "critico"][] = [
  ["custo mensal", "R$ 7.420", "alerta"],
  ["desperdício identificado", "R$ 1.180/mês", "alerta"],
  ["último restore testado", "nunca", "critico"],
  ["acessos ativos sem uso", "4", "alerta"],
  ["pontos únicos de falha", "2", "critico"],
  ["alertas configurados", "3 de 7", "alerta"],
];

export default function DiagnosticSection() {
  return (
    <section className="diagnostic-section" id="raio-x">
      <div className="diagnostic-grid" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 diagnostic-section__inner">
        <div className="diagnostic-copy reveal-up">
          <div className="eyebrow eyebrow--dark">
            <span className="eyebrow__line" /> FASE 1 · O RAIO-X
          </div>
          <h2>
            Cinco dias úteis
            <br />
            para saber onde você está.
          </h2>
          <p>
            Você libera um acesso somente leitura. Eu olho custo, backup,
            acessos e continuidade. No quinto dia útil você recebe um relatório
            em linguagem de negócio — e uma conversa de 30 minutos para
            atravessar ele com você.
          </p>

          <div className="diagnostic-price">
            <span className="diagnostic-price__value">R$ 1.497</span>
            <span className="diagnostic-price__unit">por ambiente</span>
          </div>
          <p className="diagnostic-price__note">
            Mais de um ambiente (produção, homologação, contas separadas): sob
            proposta. Se você contratar a correção em até 15 dias, o valor do
            Raio-X entra como crédito.
          </p>

          <a className="button button--dark" href="#contato">
            Agendar meu Raio-X <ArrowRight size={17} />
          </a>

          <p className="diagnostic-copy__fine">
            Acesso somente leitura · Escopo fechado · Preço fixo
          </p>
        </div>

        <div className="diagnostic-right reveal-up reveal-up--delay-short">
          <div className="diagnostic-list">
            {ENTREGAS.map(([number, title, text]) => (
              <div className="diagnostic-item" key={number}>
                <span>{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
                <Check size={18} />
              </div>
            ))}
          </div>

          <figure className="painel">
            <figcaption className="painel__head">
              <span className="painel__title">Painel do estado atual</span>
              <span className="painel__tag">exemplo ilustrativo</span>
            </figcaption>
            <div className="painel__rows">
              {PAINEL.map(([label, valor, nivel]) => (
                <div className="painel__row" key={label}>
                  <span className="painel__label">{label}</span>
                  <span className={`painel__value painel__value--${nivel}`}>
                    {valor}
                  </span>
                </div>
              ))}
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
