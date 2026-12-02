import React from "react";
import { ArrowUpRight } from "lucide-react";

/**
 * Canal secundário: software houses e agências contratam direto.
 * Não é white-label e não há comissão — a nota de autorização escrita
 * é obrigatória quando o ambiente é de um cliente delas.
 */

export default function SoftwareHousesSection() {
  return (
    <section className="section section--houses" id="software-houses">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 houses-layout">
        <div className="reveal-up">
          <div className="eyebrow">
            <span className="eyebrow__line" /> PARA SOFTWARE HOUSES E AGÊNCIAS
          </div>
          <h2>
            Você entrega o produto.
            <br />
            Eu respondo pela base.
          </h2>
        </div>

        <div className="houses-copy reveal-up reveal-up--delay-short">
          <p>
            Se você tem de 5 a 30 pessoas e seus clientes perguntam sobre custo
            de nuvem, backup ou questionário de segurança, pode contratar o
            Raio-X direto: na sua própria conta ou, com autorização escrita do
            dono da conta, na conta de um cliente seu.
          </p>
          <ul className="houses-list">
            <li>Cobrança por ambiente. Vários ambientes: sob proposta.</li>
            <li>
              Ambiente de cliente exige autorização escrita de quem é dono da
              conta. Sem exceção.
            </li>
            <li>
              O relatório é meu e vai assinado. Não é white-label e eu não falo
              com o seu cliente sem você na conversa.
            </li>
          </ul>
          <a className="text-link" href="#contato">
            Falar sobre vários ambientes <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
