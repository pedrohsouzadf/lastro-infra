import React from "react";

/**
 * Esteira de logos — empresas atendidas pelo fundador da LASTRO.
 *
 * O rótulo importa: a LASTRO é marca nova, então isto é histórico de
 * quem opera, não carteira de clientes da empresa. Afirmar o contrário
 * seria prova social inventada — e é a primeira coisa que um comprador
 * técnico confere.
 *
 * Para adicionar uma marca: jogue o arquivo em `public/clientes/` e
 * acrescente uma linha abaixo. Lista vazia = seção não renderiza.
 */

type Cliente = { nome: string; arquivo: string };

const CLIENTES: Cliente[] = [
  { nome: "Clínica Delaborba", arquivo: "/clientes/clinica-delaborba.png" },
  {
    nome: "Vanessa Rosestolato — Nutricionista",
    arquivo: "/clientes/vanessa-rosestolato.png",
  },
  { nome: "EMS Corp", arquivo: "/clientes/ems-corp.png" },
];

export default function ClientMarquee() {
  if (CLIENTES.length === 0) return null;

  // A faixa precisa de duas cópias da lista: a animação desloca 50% da
  // largura total, então a segunda cópia entra na tela exatamente quando
  // a primeira sai — o laço fica sem emenda visível.
  const faixa = [...CLIENTES, ...CLIENTES];

  return (
    <section className="clients" aria-labelledby="clientes-titulo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="clients__head reveal-up">
          <div className="eyebrow">
            <span className="eyebrow__line" /> EXPERIÊNCIA
          </div>
          <h2 id="clientes-titulo">
            Empresas onde essa infraestrutura
            <br />
            <em>já esteve em produção.</em>
          </h2>
          <p>
            Trabalhos conduzidos pelo fundador da LASTRO antes e durante a
            criação da empresa.
          </p>
        </div>
      </div>

      <div className="clients__viewport">
        <ul
          className="clients__track"
          style={{ ["--qtd" as string]: CLIENTES.length }}
        >
          {faixa.map((cliente, i) => (
            <li
              className="clients__item"
              key={`${cliente.nome}-${i}`}
              /* a segunda cópia é decorativa: só a primeira vai para leitores de tela */
              aria-hidden={i >= CLIENTES.length ? true : undefined}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={cliente.arquivo}
                alt={i >= CLIENTES.length ? "" : cliente.nome}
                loading="lazy"
                decoding="async"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
