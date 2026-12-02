import React from "react";
import { Check } from "lucide-react";

/**
 * Quem está por trás.
 *
 * A LASTRO é uma pessoa. A seção assume isso em vez de esconder:
 * quem olha a sua infraestrutura é a mesma pessoa que assina o relatório.
 *
 * [PENDENTE] foto do fundador (public/pedro-souza.jpg) — enquanto não
 * chegar, fica o monograma.
 * [PENDENTE] caso zero: um resultado real, com autorização de quem
 * contratou, para entrar abaixo da bio.
 */

const FORMACAO = [
  "Bacharel em Ciência da Computação",
  "Pós-graduação em BI & Analytics",
  "Certificações AWS e Azure",
];

export default function FounderSection() {
  return (
    <section className="section section--founder" id="sobre">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 founder-layout">
        <div className="founder-card reveal-up">
          <div className="founder-photo" aria-hidden="true">
            <span>PS</span>
          </div>
          <div className="founder-card__id">
            <strong>Pedro Henrique de Souza</strong>
            <small>fundador · LASTRO</small>
          </div>
          <ul className="founder-formacao">
            {FORMACAO.map((item) => (
              <li key={item}>
                <Check size={13} /> {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="founder-copy reveal-up reveal-up--delay-short">
          <div className="eyebrow">
            <span className="eyebrow__line" /> QUEM ESTÁ POR TRÁS
          </div>
          <h2>
            A LASTRO é uma
            <br />
            pessoa, não um time.
          </h2>
          <p>
            Oito anos em tecnologia da informação. Mantenho sistemas meus em
            produção na AWS — então conheço o lado de quem recebe a fatura e o
            lado de quem é acordado quando cai.
          </p>
          <p>
            Cada Raio-X é feito por mim, do primeiro acesso ao relatório. Não
            passo o trabalho para um júnior nem entrego diagrama de ferramenta
            automática. Se eu não souber resolver, eu digo.
          </p>
          <p className="founder-copy__nota">
            Trabalho com empresas de software pequenas porque é onde eu
            consigo olhar a base com atenção. Acima de um certo tamanho, você
            precisa de um time dedicado — e eu digo isso na primeira conversa.
          </p>
        </div>
      </div>
    </section>
  );
}
