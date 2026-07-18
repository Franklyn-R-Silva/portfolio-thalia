/**
 * Fonte única de conteúdo do site.
 * Importado por: Base.astro, Header, Hero, About, PracticeAreas, Approach,
 * Timeline, Contact, Footer e index.astro.
 *
 * ⚠️ PLACEHOLDERS a preencher antes de publicar (procure por "TODO"):
 *   - profile.oab        → número real de inscrição na OAB
 *   - site.domain/url    → domínio final registrado na Cloudflare
 */

const whatsappDigits = '5582996984433'; // 55 (BR) + 82 (AL) + número

export const site = {
  domain: 'thaliamoura.adv.br', // TODO: confirmar domínio registrado
  url: 'https://thaliamoura.adv.br',
  lang: 'pt-BR',
  title: 'Thalia Mirelly Moura · Advocacia',
  description:
    'Thalia Mirelly Moura de Oliveira — advocacia dedicada a Direito Civil e do Consumidor em Arapiraca (AL). Atendimento próximo, linguagem clara e acompanhamento de cada etapa.',
} as const;

export const profile = {
  name: 'Thalia Mirelly Moura de Oliveira',
  shortName: 'Thalia Mirelly Moura',
  initials: 'TM',
  role: 'Advogada',
  oab: 'OAB/AL 000.000', // TODO: substituir pela inscrição real
  city: 'Arapiraca',
  state: 'Alagoas',
  stateAbbr: 'AL',
  education: 'Bacharel em Direito · Faculdade Cesmac do Agreste',
  tagline: 'Direito Civil e do Consumidor com escuta, clareza e compromisso.',
} as const;

export const contact = {
  whatsappDigits,
  whatsappDisplay: '(82) 9 9698-4433',
  /** Monta um link wa.me com mensagem pré-preenchida. */
  whatsappLink(message = 'Olá, Thalia! Vim pelo seu site e gostaria de conversar.') {
    return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}`;
  },
  location: 'Arapiraca, Alagoas',
} as const;

export const nav = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#atuacao', label: 'Atuação' },
  { href: '#trajetoria', label: 'Trajetória' },
  { href: '#contato', label: 'Contato' },
] as const;

export const hero = {
  kicker: profile.education,
  headline: 'Advocacia próxima, para decisões seguras.',
  subhead:
    'Assessoria em Direito Civil e do Consumidor com atendimento humano, linguagem sem juridiquês e acompanhamento de cada etapa do seu caso.',
  primaryCta: 'Conversar no WhatsApp',
  secondaryCta: 'Áreas de atuação',
} as const;

export const about = {
  title: 'Sobre',
  lead: 'Sou a Thalia Mirelly, advogada em Arapiraca (AL).',
  paragraphs: [
    'Bacharel em Direito pela Faculdade Cesmac do Agreste, construí minha trajetória unindo a técnica jurídica a algo que aprendi cedo, na prática administrativa: a organização e o cuidado com cada documento fazem diferença no resultado.',
    'Acredito em uma advocacia que ouve antes de responder. Cada pessoa chega com uma história e uma preocupação — e o meu papel é traduzir o Direito em orientações claras, para que você entenda suas opções e decida com segurança.',
    'Atuo com atenção aos detalhes, comunicação transparente e respeito pelo seu tempo. Do primeiro contato ao desfecho, você acompanha cada passo.',
  ],
  values: [
    { label: 'Escuta', text: 'Entender o seu caso antes de propor caminhos.' },
    { label: 'Clareza', text: 'Explicar o Direito em linguagem que você entende.' },
    { label: 'Cuidado', text: 'Organização e atenção a cada detalhe do processo.' },
  ],
} as const;

export const practiceAreas = {
  title: 'Áreas de atuação',
  intro:
    'Atuação concentrada, para oferecer profundidade e acompanhamento próximo em cada demanda.',
  areas: [
    {
      id: 'civil',
      name: 'Direito Civil',
      summary:
        'Orientação e atuação nas relações do dia a dia — contratos, família, patrimônio e responsabilidade civil.',
      items: [
        'Contratos: elaboração, revisão e cobrança',
        'Família e sucessões: divórcio, pensão, inventário',
        'Responsabilidade civil e indenizações',
        'Questões patrimoniais e obrigações',
      ],
    },
    {
      id: 'consumidor',
      name: 'Direito do Consumidor',
      summary:
        'Defesa dos seus direitos nas relações de consumo, com base no Código de Defesa do Consumidor.',
      items: [
        'Cobranças indevidas e negativação irregular',
        'Produtos e serviços com vício ou defeito',
        'Problemas com bancos, planos e operadoras',
        'Práticas abusivas e revisão contratual',
      ],
    },
  ],
} as const;

export const approach = {
  title: 'Como eu trabalho',
  intro: 'Um jeito de atender pensado para deixar você seguro em cada etapa.',
  steps: [
    {
      title: 'Escuta e diagnóstico',
      text: 'Conversamos com calma sobre o seu caso para entender o cenário completo e reunir os documentos certos.',
    },
    {
      title: 'Estratégia clara',
      text: 'Apresento os caminhos possíveis, riscos e prazos em linguagem simples — sem promessas vazias.',
    },
    {
      title: 'Acompanhamento próximo',
      text: 'Você recebe atualizações e pode falar comigo pelo WhatsApp durante todo o andamento.',
    },
  ],
} as const;

export const timeline = {
  title: 'Trajetória',
  intro:
    'Formação jurídica somada a anos de experiência em rotinas administrativas, organização documental e atendimento.',
  formation: {
    heading: 'Formação',
    items: [
      {
        period: '2018 — 2023',
        title: 'Bacharelado em Direito',
        org: 'Faculdade Cesmac do Agreste',
      },
    ],
  },
  experience: {
    heading: 'Experiência',
    items: [
      {
        period: 'Set — Dez / 2025',
        title: 'Assistente Administrativa',
        org: 'Zap Consultoria em Recursos Humanos',
        detail:
          'Atendimento a clientes, análise e conferência de documentos e organização de registros.',
      },
      {
        period: 'Mar — Set / 2020',
        title: 'Auxiliar Administrativa',
        org: 'Comercial Arapiraquense de Produtos Agrícolas',
        detail:
          'Rotinas de admissão e demissão, controle de documentos e apoio à folha de pagamento.',
      },
      {
        period: '2017 — 2019',
        title: 'Jovem Aprendiz',
        org: 'Comercial Arapiraquense de Produtos Agrícolas',
        detail:
          'Organização e revisão de documentação, cadastro e atendimento a novos colaboradores.',
      },
    ],
  },
  courses: {
    heading: 'Cursos e aperfeiçoamentos',
    items: [
      'Microsoft Word 2016 Avançado — Fundação Bradesco',
      'Microsoft PowerPoint 2016 Avançado — Fundação Bradesco',
      'Gestão Empresarial — Click Aki',
      'Operador de Informática — Click Aki',
    ],
  },
  skills: {
    heading: 'Competências',
    items: [
      'Organização documental',
      'Análise de documentos',
      'Atendimento ao público',
      'Elaboração de relatórios',
      'Controle de informações',
      'Comunicação profissional',
      'Atenção aos detalhes',
    ],
  },
} as const;

export const contactSection = {
  title: 'Vamos conversar sobre o seu caso',
  intro:
    'Conte, sem compromisso, o que está acontecendo. O primeiro passo é entender a sua situação para orientar o melhor caminho.',
  formNote:
    'Ao enviar, você será direcionado ao WhatsApp com a mensagem já preenchida.',
} as const;

/**
 * Aviso de conformidade com o Provimento nº 205/2021 do Conselho Federal da
 * OAB (publicidade e informação na advocacia). Mantém o tom informativo e
 * evita promessa de resultado ou captação de clientela.
 */
export const legalNotice =
  'Este site tem caráter meramente informativo, em conformidade com o Provimento nº 205/2021 do Conselho Federal da OAB. Não constitui oferta de serviços, captação de clientela ou promessa de resultado.';
