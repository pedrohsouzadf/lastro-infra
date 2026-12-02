"use client";

import React, { useState } from "react";
import { ArrowUpRight, Menu, X, MessageCircle } from "lucide-react";
import BrandMark from "./BrandMark";
import { WHATSAPP_URL } from "@/data/contato";

const LINKS = [
  ["#problema", "O problema"],
  ["#como-funciona", "Como funciona"],
  ["#raio-x", "O Raio-X"],
  ["#acompanhamento", "Depois do Raio-X"],
  ["#sobre", "Quem está por trás"],
  ["#faq", "FAQ"],
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 site-header__inner w-full">
          <BrandMark />

          <nav
            className={`site-nav ${menuOpen ? "site-nav--open" : ""}`}
            aria-label="Navegação principal"
          >
            {LINKS.map(([href, texto]) => (
              <a href={href} onClick={closeMenu} key={href}>
                {texto}
              </a>
            ))}
            <a
              href="#contato"
              className="site-nav__mobile-cta"
              onClick={closeMenu}
            >
              Agendar Raio-X <ArrowUpRight size={15} />
            </a>
          </nav>

          <a
            className="button button--small button--outline header-cta"
            href="#contato"
          >
            Agendar Raio-X <ArrowUpRight size={15} />
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Botão flutuante de WhatsApp — só no celular */}
      <a
        className="whatsapp-float"
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle size={20} />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
