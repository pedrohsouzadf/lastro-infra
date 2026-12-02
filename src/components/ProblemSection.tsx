import React from "react";
import { Gauge, Activity, UserRoundX, ArrowUpRight } from "lucide-react";

/**
 * Os gatilhos ficam aqui, abaixo dos cards: a seção faz o visitante
 * concordar de forma abstrata e as etiquetas convertem a concordância em
 * reconhecimento pessoal, antes da oferta. São a lista, não o
 * protagonista — sem ícone, sem número e sem hierarquia entre si.
 */
const GATILHOS = [
  "Quem montou a infra saiu",
  "Questionário de segurança de cliente",
  "Due diligence de investidor",
  "Mais incêndio que feature",
];

export default function ProblemSection() {
  return (
    <section className="section section--problem" id="problema">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="section-heading section-heading--split reveal-up">
          <div>
            <div className="eyebrow">
              <span className="eyebrow__line" /> O PROBLEMA
            </div>
            <h2>
              O produto funciona.
              <br />
              <em>A base não acompanhou.</em>
            </h2>
          </div>
          <p>
            O produto subiu, os clientes chegaram e a base foi montada no
            improviso. Nada quebra, até que um destes acontece:
          </p>
        </div>

        <div className="problem-grid">
          {/* Card 01: Custos */}
          <article className="problem-card reveal-up">
            <span className="problem-card__index">/ 01</span>
            <span className="problem-card__icon">
              <Gauge size={28} />
            </span>
            <h3>
              A fatura sobe
              <br />
              e ninguém explica
            </h3>
            <p>
              Você abre a fatura da nuvem, vê um número maior que o do mês
              passado e não existe ninguém capaz de dizer o que mudou.
            </p>
          </article>

          {/* Card 02: Observabilidade (Accent Deep Green) */}
          <article className="problem-card problem-card--accent reveal-up reveal-up--delay-short">
            <span className="problem-card__index">/ 02</span>
            <span className="problem-card__icon">
              <Activity size={28} />
            </span>
            <h3>
              O cliente avisa
              <br />
              antes do alerta
            </h3>
            <p>
              Quando algo cai, quem descobre primeiro é quem está usando. Você
              fica sabendo pela mensagem de um cliente irritado.
            </p>
            <div className="problem-card__wave" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </article>

          {/* Card 03: Dependência de uma pessoa só */}
          <article className="problem-card reveal-up reveal-up--delay">
            <span className="problem-card__index">/ 03</span>
            <span className="problem-card__icon">
              <UserRoundX size={28} />
            </span>
            <h3>
              Uma pessoa só
              <br />
              sabe operar
            </h3>
            <p>
              Quem montou a infraestrutura é o único que sabe mexer nela. Se
              essa pessoa sair da empresa, o risco não vai embora com ela: fica
              com você.
            </p>
            <div className="problem-card__log">
              <span className="log-dot" />
              <span>pessoas que conseguem operar:</span> <b>1</b>
            </div>
          </article>
        </div>

        <div className="gatilhos reveal-up">
          <span className="gatilhos__label">Costuma virar urgente quando:</span>
          <ul className="gatilhos__lista">
            {GATILHOS.map((gatilho) => (
              <li className="gatilhos__item" key={gatilho}>
                {gatilho}
              </li>
            ))}
          </ul>
          <a className="text-link gatilhos__link" href="#contato">
            Conversar sobre o seu cenário <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
