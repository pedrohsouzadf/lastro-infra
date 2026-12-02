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
  { nome: "Teledata", arquivo: "/clientes/teledata.png" },
];

export default function ClientMarquee() {
  if (CLIENTES.length === 0) return null;

  // Com poucas marcas, uma única passagem fica mais estreita que a tela e
  // deixa um vão. Repete o conjunto até encher, e só então duplica: a
  // animação desloca 50% da largura total, então a segunda metade entra
  // exatamente quando a primeira sai e o laço não tem emenda visível.
  const repeticoes = Math.max(2, Math.ceil(12 / CLIENTES.length));
  const metade = Array.from({ length: repeticoes }, () => CLIENTES).flat();
  const faixa = [...metade, ...metade];

  return (
    <section className="clients" aria-labelledby="clientes-titulo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="clients__head reveal-up">
          <div className="eyebrow">
            <span className="eyebrow__line" /> CLIENTES
          </div>
          <h2 id="clientes-titulo">
            Quem já confiou
            <br />
            no nosso trabalho.
          </h2>
        </div>
      </div>

      <div className="clients__viewport">
        <ul
          className="clients__track"
          style={{ ["--qtd" as string]: metade.length }}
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
                /* nada de lazy: numa faixa horizontal as imagens fora da
                   tela nunca entram no viewport, não carregam, e a faixa
                   colapsa sem largura. São três arquivos, custo irrelevante. */
                decoding="async"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
