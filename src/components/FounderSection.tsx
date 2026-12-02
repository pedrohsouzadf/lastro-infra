import React from "react";
import { Check } from "lucide-react";

/**
 * Quem está por trás.
 *
 * A LASTRO é uma pessoa. A seção assume isso em vez de esconder:
 * quem olha a sua infraestrutura é a mesma pessoa que assina o relatório.
 *
 * [PENDENTE] caso zero: um resultado real, com autorização de quem
 * contratou, para entrar abaixo da bio.
 */

const FORMACAO = [
  "Bacharel em Ciência da Computação",
  "Pós-graduação em Business Intelligence & Analytics",
  "Certificações AWS e Azure",
];

export default function FounderSection() {
  return (
    <section className="section section--founder" id="sobre">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 founder-layout">
        <div className="founder-card reveal-up">
          <div className="founder-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/pedro-souza.jpg"
              alt="Pedro Henrique de Souza, fundador da LASTRO"
              width={760}
              height={950}
            />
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
            Você fala direto
            <br />
            com quem faz o trabalho.
          </h2>
          <p>
            Quase dez anos no mercado de tecnologia. Cuido dos meus próprios
            sistemas na AWS, controlando os gastos e mantendo o sistema de pé.
          </p>
        </div>
      </div>
    </section>
  );
}
