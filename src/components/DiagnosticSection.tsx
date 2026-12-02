import React from "react";
import { ArrowRight, Check } from "lucide-react";

/**
 * Fase 1 — Raio-X.
 *
 * Preço fixo, escopo fechado, acesso somente leitura. Por isso o
 * diagnóstico VERIFICA o backup (existência, retenção, data do último
 * teste) em vez de restaurar: restaurar é escrita, e escrita é Fase 2.
 *
 * O painel é mockup e fica marcado como "exemplo ilustrativo" enquanto
 * não houver caso real autorizado para publicar.
 */

const ENTREGAS: [string, string, string][] = [
  [
    "01",
    "Para onde vai o dinheiro",
    "o que cada recurso custa por mês, o que está ligado sem uso e quanto dá para cortar sem derrubar nada",
  ],
  [
    "02",
    "O estado real do backup",
    "verificamos backup, retenção e último teste de restauração — sem tocar em nada no ambiente",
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

/** Custo mensal dos últimos 6 meses (valores fictícios). */
const SERIE: [string, number][] = [
  ["abr", 5180],
  ["mai", 5420],
  ["jun", 5900],
  ["jul", 6310],
  ["ago", 6880],
  ["set", 7420],
];

/** Composição do custo do mês corrente — soma 7.420. */
const COMPOSICAO: [string, number][] = [
  ["Banco de dados", 2980],
  ["Computação", 2240],
  ["Armazenamento", 1190],
  ["Outros", 1010],
];

/* Desperdício identificado — fatia do custo do mês (valores fictícios). */
const DESPERDICIO = { valor: 1340, total: 7420 };

const LINHAS: [string, string, "ok" | "alerta" | "critico"][] = [
  ["último teste de restauração", "nunca", "critico"],
  ["acessos ativos sem uso", "4", "alerta"],
  ["pontos únicos de falha", "2", "critico"],
  ["alertas configurados", "3 de 7", "alerta"],
];

const real = (n: number) => `R$ ${n.toLocaleString("pt-BR")}`;

export default function DiagnosticSection() {
  const teto = Math.max(...SERIE.map(([, v]) => v));
  const maiorFatia = Math.max(...COMPOSICAO.map(([, v]) => v));
  const pct = Math.round((DESPERDICIO.valor / DESPERDICIO.total) * 100);
  const volta = 2 * Math.PI * 40; // circunferência do anel no viewBox 100×100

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

            {/* Gráfico 1 — série única, barras; só o mês corrente ganha rótulo */}
            <div className="painel__bloco">
              <div className="painel__bloco-head">
                <span className="painel__bloco-titulo">
                  Custo mensal · últimos 6 meses
                </span>
                <span className="painel__delta">+43% no período</span>
              </div>
              <div className="colunas" role="img" aria-label="Custo mensal subindo de R$ 5.180 em abril para R$ 7.420 em setembro">
                {SERIE.map(([mes, valor], i) => {
                  const ultimo = i === SERIE.length - 1;
                  return (
                    <div className="coluna" key={mes}>
                      {ultimo && <span className="coluna__valor">{real(valor)}</span>}
                      <div
                        className={`coluna__barra${ultimo ? " coluna__barra--forte" : ""}`}
                        /* 84% e não 100%: sobra topo para o rótulo direto */
                        style={{ height: `${(valor / teto) * 84}%` }}
                      />
                      <span className="coluna__mes">{mes}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Gráfico 2 — barras horizontais, identidade pelo rótulo, não pela cor */}
            <div className="painel__bloco">
              <span className="painel__bloco-titulo">
                Para onde vai o dinheiro
              </span>
              <div className="barras">
                {COMPOSICAO.map(([nome, valor]) => (
                  <div className="barra" key={nome}>
                    <span className="barra__nome">{nome}</span>
                    <div className="barra__trilho">
                      <div
                        className="barra__preenchimento"
                        style={{ width: `${(valor / maiorFatia) * 100}%` }}
                      />
                    </div>
                    <span className="barra__valor">{real(valor)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Proporção única: anel com o número no centro, não pizza de
                categorias — a leitura é "quanto do total", não "quais" */}
            <div className="painel__bloco painel__rosca">
              <svg viewBox="0 0 100 100" className="rosca__svg" role="img" aria-label={`Desperdício identificado: ${pct}% do custo mensal`}>
                <circle className="rosca__trilho" cx="50" cy="50" r="40" />
                <circle
                  className="rosca__arco"
                  cx="50"
                  cy="50"
                  r="40"
                  strokeDasharray={`${(pct / 100) * volta} ${volta}`}
                />
                <text className="rosca__num" x="50" y="50">{pct}%</text>
              </svg>
              <div className="rosca__legenda">
                <span className="painel__bloco-titulo">
                  Desperdício identificado
                </span>
                <strong>{real(DESPERDICIO.valor)}/mês</strong>
                <span className="rosca__nota">
                  recurso ligado sem uso, sobredimensionado ou duplicado
                </span>
              </div>
            </div>

            <div className="painel__rows">
              {LINHAS.map(([label, valor, nivel]) => (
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
