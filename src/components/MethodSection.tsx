import React from "react";
import { ArrowUpRight } from "lucide-react";

const PASSOS = [
  {
    step: "01",
    title: "Raio-X",
    text: "Cinco dias úteis, acesso somente leitura, preço fixo.",
    resultado: "Você passa a saber o estado real da sua infraestrutura.",
  },
  {
    step: "02",
    title: "Correção",
    text: "Os riscos críticos primeiro, documentados e com alertas configurados.",
    resultado: "O que estava quebrado para de ser um problema seu.",
  },
  {
    step: "03",
    title: "Acompanhamento",
    text: "Relatório semanal, teste de restauração mensal e revisão de acessos.",
    resultado: "Alguém fica responsável pela base, todo mês.",
  },
];

export default function MethodSection() {
  return (
    <section className="section section--method" id="como-funciona">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 method-layout">
        <div className="method-sticky reveal-up">
          <div className="eyebrow">
            <span className="eyebrow__line" /> COMO FUNCIONA
          </div>
          <h2>
            Descobrir, corrigir,
            <br />
            e continuar cuidando.
          </h2>
          <p>
            Cada fase existe sozinha. Você pode parar no Raio-X e levar o
            relatório para o seu time executar.
          </p>
          <a className="text-link" href="#contato">
            Agendar meu Raio-X <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="workflow-list">
          {PASSOS.map((item, index) => (
            <div
              className="workflow-item reveal-up"
              style={{ transitionDelay: `${index * 80}ms` }}
              key={item.step}
            >
              <span className="workflow-item__number">{item.step}</span>
              <div className="workflow-item__content">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <p className="workflow-item__resultado">{item.resultado}</p>
              </div>
              <ArrowUpRight className="workflow-item__arrow" size={19} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
