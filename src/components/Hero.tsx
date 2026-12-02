import React from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import HeroVisual from "./HeroVisual";
import { WHATSAPP_URL } from "@/data/contato";

export default function Hero() {
  return (
    <section className="hero-section" id="top">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow hero-glow--one" aria-hidden="true" />
      <div className="hero-glow hero-glow--two" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 hero-section__inner w-full">
        <div className="hero-copy reveal-up">
          <div className="eyebrow">
            <span className="eyebrow__line" /> PARA EMPRESAS DE SOFTWARE SEM DEVOPS
          </div>

          {/* sem <em>: o verde no título fica reservado para "O problema"
              e para o CTA final, senão deixa de marcar o que importa */}
          <h1>
            Seu produto está no ar.
            <br />
            Quem cuida da base dele?
          </h1>

          <p className="hero-copy__intro">
            A LASTRO descobre onde sua nuvem custa mais do que deveria, o que
            não restaura e o que depende de uma pessoa só — e fica responsável
            por isso depois, se você quiser.
          </p>

          <div className="hero-actions">
            <a className="button button--primary" href="#contato">
              Agendar meu Raio-X <ArrowRight size={17} />
            </a>
            <a
              className="text-link"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Falar no WhatsApp <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="hero-note">
            Acesso somente leitura · Relatório em 5 dias úteis · Preço fixo
          </div>
        </div>

        <div className="hero-visual reveal-up reveal-up--delay">
          <HeroVisual />
          <div className="hero-visual__caption">
            <span>custo, backup e acesso em um lugar só</span>
            <span className="caption-arrow">↗</span>
          </div>
        </div>
      </div>

      <div className="hero-scroll hidden sm:flex">
        <span className="hero-scroll__line" /> role para explorar
      </div>
    </section>
  );
}
