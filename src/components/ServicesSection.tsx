import React from "react";
import {
  Wallet,
  DatabaseBackup,
  KeyRound,
  Activity,
  Users,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: Wallet,
    title: "Custo da nuvem sob controle",
    description:
      "Onde o dinheiro está indo, o que é desperdício e quanto dá para cortar sem derrubar nada.",
    tags: ["Mapa de custos", "Desperdício", "Alertas de gasto"],
  },
  {
    number: "02",
    icon: DatabaseBackup,
    title: "Backup que restaura de verdade",
    description:
      "Backup que nunca foi restaurado é esperança, não garantia. Testamos a restauração e documentamos o tempo.",
    tags: ["Teste de restauração", "Retenção", "Plano de recuperação"],
  },
  {
    number: "03",
    icon: KeyRound,
    title: "Quem tem acesso a quê",
    description:
      "Chaves antigas, acessos de quem já saiu e permissões amplas demais — revisados e reduzidos ao necessário.",
    tags: ["Revisão de acessos", "Chaves", "Permissões"],
  },
  {
    number: "04",
    icon: Activity,
    title: "Saber que caiu antes do cliente",
    description:
      "Alertas no que importa, no canal que seu time realmente lê, sem ruído que ninguém olha.",
    tags: ["Alertas", "Monitoramento", "Pontos únicos de falha"],
  },
  {
    number: "05",
    icon: Users,
    title: "Operação que não depende de uma pessoa",
    description:
      "Documentação viva, runbook de incidentes e acessos organizados. Seu dev continua no produto.",
    tags: ["Runbooks", "Documentação", "Continuidade"],
  },
];

export default function ServicesSection() {
  return (
    <section className="section section--services" id="servicos">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="section-heading reveal-up">
          <div className="eyebrow">
            <span className="eyebrow__line" /> O QUE FAZEMOS
          </div>
          <h2>
            O que a LASTRO
            <br />
            olha na sua base.
          </h2>
          <p>
            Cinco frentes, todas ligadas a dinheiro, risco ou tempo. Seu dev
            continua no produto; a LASTRO cuida da base.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <article
                className="service-card reveal-up"
                style={{ transitionDelay: `${index * 60}ms` }}
                key={service.number}
              >
                <div className="service-card__top">
                  <span className="service-card__number">{service.number}</span>
                  <Icon size={28} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="service-card__tags">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <ArrowUpRight className="service-card__arrow" size={18} />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
