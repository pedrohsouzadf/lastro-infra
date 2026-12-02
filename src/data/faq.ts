export interface FAQItem {
  question: string;
  answer: string;
}

/** Parágrafos separados por "\n\n" — o FAQSection quebra em <p>. */
export const faqItems: FAQItem[] = [
  {
    question: "Isso substitui o meu desenvolvedor?",
    answer:
      "Não. Ele conhece o produto e as regras de negócio melhor do que eu vou conhecer em cinco dias. A pergunta é outra: quanto da operação depende exclusivamente dele?\n\nQuem opera a infraestrutura se ele estiver de férias? Quem sabe restaurar um backup? Quem revoga um acesso? Quem investiga uma queda às duas da manhã?\n\nEu entro como segunda camada. Ele continua construindo o que traz receita; eu cuido de custo, acessos, backup e continuidade — e documento o que hoje está só na cabeça dele. Quem ganha mais com isso é ele.",
  },
  {
    question: "Não temos problema aparente hoje. Por que olhar agora?",
    answer:
      "Porque é mais barato. Quando a fatura dobra no meio de um lançamento ou o banco cai numa sexta, a correção vira emergência e você paga pelo urgente.\n\nE tem uma categoria de problema que não dá sinal: backup que nunca foi restaurado, chave de acesso de quem saiu há um ano, alerta que ninguém configurou. Nada disso aparece até o dia em que importa.",
  },
  {
    question: "O console da AWS já não mostra isso?",
    answer:
      "Mostra dados. O console tem centenas de métricas, nenhuma ordenada por quanto custa a você.\n\nO que você recebe é diferente: o que está em risco, quanto custa deixar como está e em que ordem corrigir — escrito para você decidir, não para um engenheiro interpretar. E cobre AWS, Vercel e Supabase juntos, que é como sua operação realmente roda.",
  },
  {
    question: "Precisa de acesso de administrador?",
    answer:
      "Não. O Raio-X roda com acesso somente leitura ou em sessão compartilhada com o seu dev na tela.\n\nEu não altero recurso, não mexo em código e não crio nada no seu ambiente durante o diagnóstico. Se alguma correção exigir acesso de escrita, isso é Fase 2 e você autoriza por escrito, item por item.",
  },
  {
    question: "Sou obrigado a contratar algo depois?",
    answer:
      "Não. O Raio-X é fechado e vive sozinho: R$ 1.497 por ambiente, relatório na mão, fim.\n\nVocê pode executar com o seu próprio time, com outro fornecedor, ou deixar na gaveta. Se escolher contratar a correção comigo em até 15 dias, o valor do Raio-X entra como crédito.",
  },
  {
    question: "Posso contratar para a conta de um cliente meu?",
    answer:
      "Pode, com uma condição: autorização escrita de quem é dono da conta. Sem exceção, inclusive para agências e software houses que administram o ambiente.\n\nO relatório vai assinado por mim e entregue a você. Não é white-label e eu não falo com o seu cliente sem você na conversa.",
  },
  {
    question: "Vocês usam IA no diagnóstico?",
    answer:
      "Uso IA como apoio de análise, do mesmo jeito que uso uma planilha ou um script: para cruzar volume de dados mais rápido.\n\nO que não acontece: credenciais, chaves ou dados dos seus usuários não são enviados para nenhum modelo. Isso fica declarado em contrato. A leitura, a priorização e o relatório são meus — e eu assino embaixo.",
  },
  {
    question: "O que a LASTRO não faz?",
    answer:
      "Teste de invasão (pentest). Rede física e servidor no escritório. Kubernetes em produção. Certificação formal de compliance — ISO, SOC 2 e afins.\n\nTambém não faço plantão 24 horas. O acompanhamento é em horário comercial. Se o seu produto precisa de alguém de madrugada, você precisa de um time dedicado, e eu digo isso na primeira conversa em vez de aceitar o trabalho.",
  },
];
