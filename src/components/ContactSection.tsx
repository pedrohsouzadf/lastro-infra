"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { WHATSAPP_NUMERO, WHATSAPP_URL } from "@/data/contato";

const CAMPO =
  "w-full px-3.5 py-2.5 bg-[#0b1110] border border-[rgba(210,232,216,0.15)] text-paper text-xs placeholder:text-[#526359] focus:outline-none focus:border-accent";

/** select ganha cor de placeholder enquanto está vazio */
function selectClass(valor: string) {
  return `w-full px-3.5 py-2.5 bg-[#0b1110] border border-[rgba(210,232,216,0.15)] text-xs focus:outline-none focus:border-accent ${
    valor === "" ? "text-[#526359]" : "text-paper"
  }`;
}

const VAZIO = {
  nome: "",
  empresa: "",
  contato: "",
  tipo: "",
  provedor: "",
  gasto: "",
  ambientes: "",
  operadores: "",
  incomodo: "",
};

export default function ContactSection() {
  const [formData, setFormData] = useState(VAZIO);
  const [status, setStatus] = useState<"idle" | "enviando" | "ok" | "erro">(
    "idle"
  );
  // honeypot: bots preenchem tudo, inclusive campos que humanos não veem
  const [website, setWebsite] = useState("");

  const submitted = status === "ok";
  const set = (campo: keyof typeof VAZIO) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setFormData({ ...formData, [campo]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "enviando") return;
    setStatus("enviando");

    try {
      const r = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, website }),
      });
      setStatus(r.ok ? "ok" : "erro");
    } catch {
      setStatus("erro");
    }
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(
    `Olá! Quero agendar o Raio-X de infraestrutura${
      formData.empresa ? ` para a ${formData.empresa}` : ""
    }.`
  )}`;

  return (
    <section className="contact-section" id="contato">
      <div className="contact-section__grid" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 contact-section__inner">
        <div className="contact-copy reveal-up">
          <div className="eyebrow">
            <span className="eyebrow__line" /> PRÓXIMO PASSO
          </div>
          <h2>
            Antes da próxima fatura.
            <br />
            <em>Antes da próxima queda.</em>
          </h2>
          <p>
            E antes do próximo questionário de segurança. Conte onde a sua
            infraestrutura está hoje — a primeira conversa é técnica, direta e
            sem compromisso.
          </p>

          <div className="pt-8">
            <a
              className="button button--primary button--large"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Falar no WhatsApp <ArrowUpRight size={18} />
            </a>
          </div>
        </div>

        <div className="contact-card reveal-up reveal-up--delay-short">
          {submitted ? (
            <div className="py-8 text-center space-y-3">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#153e2b] text-accent">
                <Check size={20} />
              </div>
              <h3 className="font-heading font-semibold text-lg text-paper">
                Pedido recebido
              </h3>
              <p className="font-body text-xs text-[#84928a]">
                Respondo em até 4 horas úteis.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono text-accent hover:underline pt-2"
              >
                Falar pelo WhatsApp agora ↗
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 relative">
              <div className="font-mono text-[11px] text-accent uppercase tracking-wider">
                Agendar o Raio-X
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Seu nome"
                  value={formData.nome}
                  onChange={set("nome")}
                  className={CAMPO}
                />
                <input
                  type="text"
                  required
                  placeholder="Sua empresa"
                  value={formData.empresa}
                  onChange={set("empresa")}
                  className={CAMPO}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="WhatsApp ou e-mail"
                  value={formData.contato}
                  onChange={set("contato")}
                  className={CAMPO}
                />
                <select
                  required
                  value={formData.tipo}
                  onChange={set("tipo")}
                  aria-label="Tipo de empresa"
                  className={selectClass(formData.tipo)}
                >
                  <option value="" disabled>
                    Tipo de empresa
                  </option>
                  <option value="SaaS ou produto próprio">
                    SaaS ou produto próprio
                  </option>
                  <option value="Software house ou agência">
                    Software house ou agência
                  </option>
                  <option value="Outro">Outro</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select
                  required
                  value={formData.provedor}
                  onChange={set("provedor")}
                  aria-label="Onde roda hoje"
                  className={selectClass(formData.provedor)}
                >
                  <option value="" disabled>
                    Onde roda hoje?
                  </option>
                  <option value="AWS">AWS</option>
                  <option value="Vercel">Vercel</option>
                  <option value="Supabase">Supabase</option>
                  <option value="Mais de um (AWS + Vercel/Supabase)">
                    Mais de um
                  </option>
                  <option value="Outro / Não sei">Outro / Não sei</option>
                </select>

                <select
                  required
                  value={formData.gasto}
                  onChange={set("gasto")}
                  aria-label="Gasto mensal em nuvem"
                  className={selectClass(formData.gasto)}
                >
                  <option value="" disabled>
                    Gasto mensal em nuvem
                  </option>
                  <option value="Até R$ 2 mil">Até R$ 2 mil</option>
                  <option value="R$ 2–10 mil">R$ 2–10 mil</option>
                  <option value="R$ 10–30 mil">R$ 10–30 mil</option>
                  <option value="Acima de R$ 30 mil">Acima de R$ 30 mil</option>
                  <option value="Não sei">Não sei</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select
                  required
                  value={formData.ambientes}
                  onChange={set("ambientes")}
                  aria-label="Quantos ambientes"
                  className={selectClass(formData.ambientes)}
                >
                  <option value="" disabled>
                    Quantos ambientes?
                  </option>
                  <option value="1">1</option>
                  <option value="2 a 3">2 a 3</option>
                  <option value="Mais de 3 (sob proposta)">Mais de 3</option>
                </select>

                <select
                  required
                  value={formData.operadores}
                  onChange={set("operadores")}
                  aria-label="Quem opera a infraestrutura hoje"
                  className={selectClass(formData.operadores)}
                >
                  <option value="" disabled>
                    Quem opera hoje?
                  </option>
                  <option value="Uma pessoa">Uma pessoa</option>
                  <option value="Duas ou três">Duas ou três</option>
                  <option value="Time dedicado">Time dedicado</option>
                  <option value="Ninguém">Ninguém</option>
                </select>
              </div>

              <textarea
                rows={2}
                placeholder="O que mais incomoda hoje? (opcional)"
                value={formData.incomodo}
                onChange={set("incomodo")}
                className={`${CAMPO} resize-none`}
              />

              {/* honeypot — invisível para humanos, irresistível para bots */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="absolute left-[-9999px] w-px h-px opacity-0"
              />

              <button
                type="submit"
                disabled={status === "enviando"}
                className="w-full py-3 text-xs font-semibold uppercase tracking-wider text-[#09110a] bg-accent hover:bg-[#4ce066] transition-colors cursor-pointer font-mono disabled:opacity-60 disabled:cursor-wait"
              >
                {status === "enviando" ? "Enviando…" : "Agendar Raio-X"}
              </button>

              {status === "erro" && (
                <div
                  role="alert"
                  className="text-center font-mono text-[10px] text-[#e0745f] leading-relaxed"
                >
                  Não consegui registrar seu pedido.{" "}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent underline"
                  >
                    Fale pelo WhatsApp
                  </a>{" "}
                  que eu respondo direto.
                </div>
              )}

              <div className="text-center font-mono text-[10px] text-[#6c7b73]">
                Acesso somente leitura · Relatório em 5 dias úteis
              </div>

              <p className="form-consent">
                Ao enviar, você autoriza a LASTRO a usar estes dados para entrar
                em contato sobre o diagnóstico. Não compartilhamos com terceiros
                e você pode pedir a exclusão a qualquer momento.{" "}
                <a href="/privacidade">Política de privacidade</a>.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
