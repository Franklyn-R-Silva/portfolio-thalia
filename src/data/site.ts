/**
 * Fonte única de conteúdo: o site (index.astro) e o currículo (/curriculo e o
 * PDF gerado dele) leem tudo daqui.
 *
 * ⚠️ Em aberto (procure por "TODO"): e-mail e LinkedIn.
 * Publicidade segue o Provimento nº 205/2021 do CFOAB: tom informativo, sem
 * promessa de resultado, preço, comparação ou depoimento de cliente.
 */

const whatsappDigits = '5582996984433'; // 55 (BR) + 82 (AL) + número

export const site = {
  url: 'https://thalia.devfrs.com', // se registrar um .adv.br, troque aqui e em astro.config.mjs
  lang: 'pt-BR',
  title: 'Thalia Mirelly · Advogada · OAB/AL 24.257',
  description:
    'Thalia Mirelly de Oliveira, advogada inscrita na OAB/AL sob o nº 24.257, em Arapiraca (AL). Direito Civil e do Consumidor, formação, experiência e contato.',
} as const;

export const profile = {
  name: 'Thalia Mirelly de Oliveira',
  shortName: 'Thalia Mirelly',
  firstName: 'Thalia',
  role: 'Advogada',
  oab: 'OAB/AL 24.257',
  city: 'Arapiraca',
  state: 'Alagoas',
  stateAbbr: 'AL',
  education: 'Bacharel em Direito · Faculdade Cesmac do Agreste',
  areas: ['Direito Civil', 'Direito do Consumidor'],
  /** Ementa da folha de rosto, no formato de ementa de lei. */
  ementa: 'Dispõe sobre a atuação em Direito Civil e do Consumidor em Arapiraca e no Agreste alagoano.',
  ementaHighlight: 'Direito Civil e do Consumidor',
  /** Resumo do currículo (PDF) e da descrição. */
  summary:
    'Direito Civil e do Consumidor em Arapiraca e no Agreste alagoano, com escuta atenta, linguagem sem juridiquês e cuidado com cada documento.',
} as const;

export const contact = {
  whatsappDigits,
  whatsappDisplay: '(82) 9 9698-4433',
  /** Link wa.me com mensagem pré-preenchida. */
  whatsappLink(message = 'Olá, Thalia! Vim pelo seu site e gostaria de conversar.') {
    return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}`;
  },
  email: '', // TODO: e-mail da Thalia; o link só aparece quando preenchido
  linkedin: '', // TODO: URL do perfil no LinkedIn; o link só aparece quando preenchida
  cvPath: '/curriculo-thalia-mirelly.pdf',
  location: 'Arapiraca, Alagoas',
} as const;

/** Abas do índice (borda do livro). Cada cor tem um dono só. */
export const nav = [
  { href: '#sobre', label: 'Sobre', tab: 'yellow' },
  { href: '#atuacao', label: 'Atuação', tab: 'pink' },
  { href: '#trajetoria', label: 'Trajetória', tab: 'green' },
  { href: '#contato', label: 'Contato', tab: 'orange' },
] as const;

/**
 * Numeração corrida dos artigos, na ordem em que aparecem na página.
 * Mudou a ordem das seções? Mude esta lista junto.
 */
const ARTICLES = [
  'sobre-quem',
  'sobre-trajetoria',
  'sobre-jeito',
  'civil',
  'consumidor',
  'atendimento',
  'bacharelado',
  'inscricao',
  'cursos',
  'zap',
  'auxiliar',
  'aprendiz',
  'contato',
] as const;
export type ArticleId = (typeof ARTICLES)[number];

/** "1º" … "9º", depois "10", "11" (regra de numeração das leis brasileiras). */
export function art(id: ArticleId): string {
  const n = ARTICLES.indexOf(id) + 1;
  if (n === 0) throw new Error(`artigo desconhecido: ${id}`);
  return n < 10 ? `${n}º` : String(n);
}

/** Cabeço corrido: "Art. 13", "Arts. 4º e 5º" ou "Arts. 1º a 3º". */
export function artSpan(first: ArticleId, last: ArticleId = first): string {
  const gap = ARTICLES.indexOf(last) - ARTICLES.indexOf(first);
  if (gap === 0) return `Art. ${art(first)}`;
  return `Arts. ${art(first)} ${gap === 1 ? 'e' : 'a'} ${art(last)}`;
}

export const about = {
  title: 'Título I — Da advogada',
  articles: [
    {
      id: 'sobre-quem',
      text: 'Sou Thalia Mirelly de Oliveira, advogada inscrita na OAB/AL sob o nº 24.257 e formada em Direito pela Faculdade Cesmac do Agreste. Atendo em Arapiraca e região, em Direito Civil e Direito do Consumidor.',
    },
    {
      id: 'sobre-trajetoria',
      text: 'Antes da advocacia, passei anos na rotina administrativa: conferindo documentos, organizando registros, cuidando de admissões e demissões e atendendo pessoas. Esse hábito vem comigo para cada caso, com papéis em ordem e prazos acompanhados de perto.',
      highlight: 'papéis em ordem e prazos acompanhados de perto',
    },
    {
      id: 'sobre-jeito',
      text: 'Acredito numa advocacia que ouve antes de responder. Cada pessoa chega com uma história e uma preocupação, e o meu papel é traduzir o Direito em orientações claras, sem juridiquês, para que você entenda suas opções e decida com segurança.',
      highlight: 'ouve antes de responder',
    },
  ],
  principlesLead: 'O atendimento segue três princípios:',
  principles: [
    { label: 'escuta', text: 'entender o caso antes de propor caminhos;' },
    { label: 'clareza', text: 'explicar o Direito, os riscos e os prazos em linguagem simples;' },
    { label: 'cuidado', text: 'organização e atenção a cada documento do processo.' },
  ],
} as const;

export const practiceAreas = {
  title: 'Título II — Das áreas de atuação',
  areas: [
    {
      id: 'civil',
      name: 'Direito Civil',
      lead: 'Orientação e atuação nas relações do dia a dia:',
      items: [
        'contratos: elaboração, revisão e cobrança;',
        'família e sucessões: divórcio, pensão alimentícia e inventário;',
        'responsabilidade civil e indenizações;',
        'questões patrimoniais e obrigações.',
      ],
      note: 'V. Lei nº 10.406/2002 (Código Civil).',
    },
    {
      id: 'consumidor',
      name: 'Direito do Consumidor',
      lead: 'Defesa de direitos nas relações de consumo:',
      items: [
        'cobranças indevidas e negativação irregular;',
        'produtos e serviços com vício ou defeito;',
        'problemas com bancos, planos de saúde e operadoras;',
        'práticas abusivas e revisão de contratos.',
      ],
      note: 'V. Lei nº 8.078/1990 (Código de Defesa do Consumidor).',
    },
  ],
} as const;

export const approach = {
  title: 'Título III — Do atendimento',
  lead: 'Do primeiro contato ao desfecho, o atendimento passa por três etapas:',
  steps: [
    {
      title: 'escuta e diagnóstico',
      text: 'conversamos com calma sobre o caso para entender o cenário completo e reunir os documentos certos;',
    },
    {
      title: 'caminhos possíveis',
      text: 'apresento as opções, os riscos e os prazos em linguagem simples, sem promessa de resultado;',
    },
    {
      title: 'acompanhamento próximo',
      text: 'você recebe atualizações e pode falar comigo pelo WhatsApp durante todo o andamento.',
    },
  ],
} as const;

export const timeline = {
  title: 'Título IV — Da trajetória',
  formation: {
    heading: 'Seção I — Da formação',
    items: [
      {
        id: 'bacharelado',
        period: '2018–2023',
        title: 'Bacharelado em Direito',
        org: 'Faculdade Cesmac do Agreste',
      },
      {
        id: 'inscricao',
        period: '',
        title: 'Inscrição na Ordem dos Advogados do Brasil',
        org: 'OAB/AL nº 24.257',
      },
    ],
    coursesLead: 'Cursos e aperfeiçoamentos:',
    courses: [
      'Microsoft Word 2016 Avançado (Fundação Bradesco);',
      'Microsoft PowerPoint 2016 Avançado (Fundação Bradesco);',
      'Gestão Empresarial (Click Aki);',
      'Operador de Informática (Click Aki).',
    ],
  },
  experience: {
    heading: 'Seção II — Da experiência',
    items: [
      {
        id: 'zap',
        period: 'set.–dez. 2025',
        title: 'Assistente Administrativa',
        org: 'Zap Consultoria em Recursos Humanos',
        detail: 'Atendimento a clientes, análise e conferência de documentos e organização de registros.',
        highlight: 'conferência de documentos',
      },
      {
        id: 'auxiliar',
        period: 'mar.–set. 2020',
        title: 'Auxiliar Administrativa',
        org: 'Comercial Arapiraquense de Produtos Agrícolas',
        detail: 'Rotinas de admissão e demissão, controle de documentos e apoio à folha de pagamento.',
        highlight: 'admissão e demissão',
      },
      {
        id: 'aprendiz',
        period: '2017–2019',
        title: 'Jovem Aprendiz',
        org: 'Comercial Arapiraquense de Produtos Agrícolas',
        detail: 'Organização e revisão de documentação, cadastro e atendimento a novos colaboradores.',
      },
    ],
  },
  skills: {
    heading: 'Seção III — Das competências',
    /** refs: artigos que comprovam a competência (viram remissões). */
    items: [
      { label: 'Organização documental', refs: ['zap', 'aprendiz'] },
      { label: 'Análise e conferência de documentos', refs: ['zap'] },
      { label: 'Rotinas de admissão e demissão', refs: ['auxiliar'] },
      { label: 'Atendimento ao público', refs: ['zap', 'aprendiz'] },
      { label: 'Elaboração de relatórios e controle de informações', refs: [] },
      { label: 'Comunicação profissional e atenção aos detalhes', refs: [] },
    ],
  },
} as const;

export const contactSection = {
  title: 'Disposições finais — Do contato',
  text: 'Para conversar sobre um caso, uma vaga ou uma proposta profissional, fale comigo pelos canais abaixo. O primeiro passo é entender a sua situação.',
  formTitle: 'Mensagem pelo WhatsApp',
  formNote: 'Ao enviar, o WhatsApp abre com a mensagem já preenchida.',
  subjects: ['Direito Civil', 'Direito do Consumidor', 'Vaga ou proposta profissional', 'Outro assunto'],
} as const;

/** Aviso do Provimento nº 205/2021 do CFOAB (publicidade na advocacia). */
export const legalNotice =
  'Este site tem caráter meramente informativo, em conformidade com o Provimento nº 205/2021 do Conselho Federal da OAB. Não constitui oferta de serviços, captação de clientela ou promessa de resultado.';
