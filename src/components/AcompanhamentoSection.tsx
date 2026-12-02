import React from "react";
import { ArrowUpRight } from "lucide-react";

/**
 * Fase 3 — Acompanhamento mensal.
 *
 * Preço sob proposta (o briefing proíbe publicar valores de Fase 2 e 3).
 * O cartão de relatório semanal é mockup e fica marcado como
 * "exemplo ilustrativo".
 */

const ROTINA = [
  {
    title: "Relatório semanal automático",
    text: "Custo, backup e acessos da semana no seu WhatsApp ou e-mail. Sem você precisar pedir.",
  },
  {
    title: "Teste de restauração todo mês",
    text: "O backup é restaurado de verdade e o tempo é registrado. Backup que nunca foi restaurado não é backup.",
  },
  {
    title: "Revisão de acessos todo mês",
    text: "Quem entrou, quem saiu, que chave está parada. Acesso de quem já foi embora é porta aberta.",
  },
  {
    title: "Meia hora de conversa por mês",
    text: "Trinta minutos para decidir o que entra no mês seguinte — com você e, se quiser, com o seu dev.",
  },
];

const MENSAGEM = [
  ["Custo da semana", "R$ 1.740 · 3% abaixo da semana passada"],
  ["Backup", "restaurado em 12 min · teste de ontem"],
  ["Acessos", "nenhuma mudança"],
  ["Atenção", "1 chave de API sem uso há 90 dias"],
];

export default function AcompanhamentoSection() {
  return (
    <section className="section section--acompanhamento" id="acompanhamento">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="section-heading section-heading--split reveal-up">
          <div>
            <div className="eyebrow">
              <span className="eyebrow__line" /> DEPOIS DO RAIO-X
            </div>
            <h2>
              Alguém responsável
              <br />
              pela base, todo mês.
            </h2>
          </div>
          <p>
            O Raio-X mostra onde você está. A correção resolve o que está
            quebrado. O acompanhamento é o que evita você voltar para o mesmo
            lugar em seis meses.
          </p>
        </div>

        <div className="acomp-layout">
          <div className="acomp-rotina reveal-up">
            {ROTINA.map((item, index) => (
              <div className="acomp-item" key={item.title}>
                <span className="acomp-item__num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="acomp-aside reveal-up reveal-up--delay-short">
            <figure className="zap">
              <figcaption className="zap__head">
                <span className="zap__title">Relatório semanal</span>
                <span className="zap__tag">exemplo ilustrativo</span>
              </figcaption>
              <div className="zap__bubble">
                <strong>LASTRO · segunda, 09:00</strong>
                {MENSAGEM.map(([label, valor]) => (
                  <p key={label}>
                    <span>{label}:</span> {valor}
                  </p>
                ))}
              </div>
            </figure>

            <div className="acomp-escopo">
              <h4>O que isso não é</h4>
              <p>
                Horário comercial, não plantão 24/7. Se o seu produto precisa de
                alguém de madrugada, você precisa de um time — e eu digo isso
                antes de fechar.
              </p>
              <p className="acomp-escopo__preco">
                Mensalidade sob proposta, definida depois do Raio-X. Sem fidelidade.
              </p>
              <a className="text-link" href="#contato">
                Começar pelo Raio-X <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
