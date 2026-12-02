import React from "react";
import { Gauge, Activity, UserRoundX } from "lucide-react";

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
            O produto subiu, os clientes chegaram, e a base foi sendo montada no
            improviso, entre uma entrega e outra. Nada quebra — até quebrar.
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
      </div>
    </section>
  );
}
