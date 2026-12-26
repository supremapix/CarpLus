import { GOOGLE_REVIEW_SUMMARY } from './reviewSummary';
// ════════════════════════════════════════════════════════════════
// BASE DE DADOS SEO — Páginas de Centro Automotivo (Curitiba)
// Conteúdo 100% original, focado em SEO local ético.
// As páginas "alternativa-*" posicionam a Carplus como OPÇÃO/alternativa,
// sem se passar por concorrentes (linguagem comparativa e informativa).
// ════════════════════════════════════════════════════════════════

import { LOCAL_WORKSHOP_HUBS } from './localWorkshopHubs';
import type { FaqItem, SeoLandingSection } from './seoLanding';

export const WHATSAPP_NUMBER = '554130827282';
export const PHONE_DISPLAY = '(41) 3082-7282';
export const ADDRESS_STREET = 'Av. Presidente Arthur da Silva Bernardes, 1323';
export const ADDRESS_FULL =
  'Av. Presidente Arthur da Silva Bernardes, 1323 – Portão, Curitiba – PR';
export const MAPS_EMBED =
  'https://www.google.com/maps?q=Av.+Presidente+Arthur+da+Silva+Bernardes,+1323,+Curitiba+PR&output=embed';

/** Chaves de ícones (mapeadas para lucide-react no componente). */
export type IconKey =
  | 'clock'
  | 'users'
  | 'wrench'
  | 'shield'
  | 'award'
  | 'mapPin'
  | 'star'
  | 'badgeCheck'
  | 'gauge'
  | 'truck';

export interface Benefit {
  icon: IconKey;
  title: string;
  description: string;
}

export interface Service {
  icon: IconKey;
  name: string;
  description: string;
  link: string;
}

export interface Differential {
  icon: IconKey;
  title: string;
  description: string;
}

export interface Testimonial {
  author: string;
  text: string;
  rating: number;
}

export interface CentroAutomotivoPage {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  breadcrumbName: string;
  /** Texto curto exibido no chip acima do H1. */
  eyebrow: string;
  h1: string;
  heroSubtitle: string;
  heroImage: string;
  heroImageAlt: string;
  /** Aviso de caráter comparativo (apenas páginas "alternativa-*"). */
  comparativeNotice?: string;
  benefits: Benefit[];
  services: Service[];
  differentials: Differential[];
  sections: SeoLandingSection[];
  testimonials: Testimonial[];
  faq: FaqItem[];
  ctaTitle: string;
  ctaSubtitle: string;
  /** Mensagem pré-preenchida no WhatsApp. */
  whatsappMessage: string;
}

// ─── Blocos reutilizáveis (padrão Carplus) ───────────────────────

const SERVICOS_PADRAO: Service[] = [
  { icon: 'wrench', name: 'Troca de Óleo', description: 'Óleos sintéticos e semissintéticos com filtro e descarte ecológico.', link: '/servico/troca-de-oleo' },
  { icon: 'shield', name: 'Freios', description: 'Pastilhas, discos, fluido e revisão completa do sistema de frenagem.', link: '/servico/troca-de-pastilha-de-freio' },
  { icon: 'gauge', name: 'Suspensão', description: 'Amortecedores, molas, batentes e buchas para conforto e segurança.', link: '/servico/troca-de-amortecedor' },
  { icon: 'gauge', name: 'Alinhamento', description: 'Alinhamento 3D computadorizado para evitar desgaste irregular.', link: '/servico/alinhamento' },
  { icon: 'gauge', name: 'Balanceamento', description: 'Balanceamento de rodas preciso que elimina vibrações na direção.', link: '/servico/balanceamento' },
  { icon: 'badgeCheck', name: 'Revisão Preventiva', description: 'Checklist completo do veículo antes de viagens e no dia a dia.', link: '/servicos' },
  { icon: 'gauge', name: 'Diagnóstico Eletrônico', description: 'Scanner automotivo para leitura de falhas e injeção eletrônica.', link: '/servico/injecao-eletronica' },
  { icon: 'truck', name: 'Pneus', description: 'Venda e montagem de pneus das melhores marcas, com garantia.', link: '/pneus' },
];

const DIFERENCIAIS_PADRAO: Differential[] = [
  { icon: 'award', title: 'Pirelli Performance Center', description: 'Centro certificado com equipamentos de última geração e equipe treinada.' },
  { icon: 'users', title: 'Diagnóstico Especializado', description: 'Equipe especializada em diagnóstico automotivo com scanner e equipamentos modernos.' },
  { icon: 'shield', title: 'Orçamento Transparente', description: 'Diagnóstico honesto e detalhado, sem surpresas no valor final.' },
  { icon: 'badgeCheck', title: 'Garantia em Todos os Serviços', description: 'Peças de qualidade e nota fiscal com garantia em cada atendimento.' },
];

const BENEFICIOS_PADRAO: Benefit[] = [
  { icon: 'clock', title: 'Atendimento Rápido', description: 'O prazo depende da avaliação do veículo e da agenda da oficina; confirme com a equipe antes de se deslocar.' },
  { icon: 'users', title: 'Profissionais Qualificados', description: 'Mecânicos experientes e treinados para carros nacionais e importados.' },
  { icon: 'gauge', title: 'Equipamentos Modernos', description: 'Alinhamento 3D, scanner eletrônico e ferramentas de última geração.' },
  { icon: 'shield', title: 'Garantia dos Serviços', description: 'Todos os reparos têm garantia, com nota fiscal e peças de qualidade.' },
];

const DEPOIMENTOS_PADRAO: Testimonial[] = [
  { author: 'Cliente Carplus', text: 'Atendimento honesto, me explicaram tudo antes de fazer e o preço foi justo. Recomendo o centro automotivo.', rating: 5 },
  { author: 'Cliente Carplus', text: 'Levei o carro para revisão e troca de óleo, ficou pronto rápido e com garantia. Voltarei sempre.', rating: 5 },
  { author: 'Cliente Carplus', text: 'Fiz alinhamento e balanceamento, sumiu a vibração na direção. Equipe muito atenciosa no Portão.', rating: 5 },
];

// ════════════════════════════════════════════════════════════════
// PÁGINAS
// ════════════════════════════════════════════════════════════════

export const CENTRO_AUTOMOTIVO_PAGES: CentroAutomotivoPage[] = [
  ...LOCAL_WORKSHOP_HUBS,
  // ─────────────────────────────────────────────────────────────
  // 1) Centro Automotivo no Portão (alternativa / região)
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'alternativa-centro-automotivo-portao',
    metaTitle: 'Centro Automotivo no Portão em Curitiba | Revisão e Mecânica Especializada',
    metaDescription:
      'Centro automotivo no Portão em Curitiba: revisão preventiva, troca de óleo, freios, suspensão, alinhamento e balanceamento. Orçamento sem compromisso no WhatsApp (41) 3082-7282.',
    keywords: [
      'centro automotivo portão',
      'centro automotivo portão curitiba',
      'oficina mecânica portão',
      'revisão portão curitiba',
      'alinhamento balanceamento portão',
    ],
    breadcrumbName: 'Centro Automotivo no Portão',
    eyebrow: 'Bairro Portão • Curitiba',
    h1: 'Procurando um Centro Automotivo no Portão?',
    heroSubtitle:
      'A Carplus é um centro automotivo completo no bairro Portão, em Curitiba. Revisão, mecânica especializada, pneus e alinhamento 3D com atendimento de confiança.',
    heroImage: '/images/centro-automotivo/oficina-elevadores.webp',
    heroImageAlt: 'Centro automotivo no Portão em Curitiba com elevadores e equipe especializada',
    benefits: BENEFICIOS_PADRAO,
    services: SERVICOS_PADRAO,
    differentials: DIFERENCIAIS_PADRAO,
    sections: [
      {
        title: 'Um centro automotivo completo no coração do Portão',
        content:
          'Se você mora ou trabalha na região do Portão e procura um centro automotivo de confiança, a Carplus reúne em um só endereço tudo o que o seu carro precisa. Estamos na Avenida Presidente Arthur da Silva Bernardes, 1323, um ponto de fácil acesso para quem vem da Água Verde, Fazendinha, Novo Mundo, Santa Quitéria, Capão Raso e de toda a região sul de Curitiba. Em vez de levar o veículo a vários lugares diferentes, aqui você resolve pneus, mecânica, suspensão, freios e revisão no mesmo atendimento, com diagnóstico transparente e orçamento sem compromisso.',
      },
      {
        title: 'Revisão preventiva: economia que cabe no bolso',
        content:
          'A revisão preventiva é o melhor investimento para quem quer evitar gastos altos e panes inesperadas. No nosso centro automotivo no Portão, fazemos um checklist completo: nível e qualidade do óleo, filtros, correias, sistema de arrefecimento, freios, suspensão, pneus e parte elétrica. Identificar um problema cedo custa muito menos do que consertá-lo depois que o estrago já aconteceu. Por isso recomendamos a revisão a cada 10.000 km ou conforme o manual do fabricante, e sempre antes de viagens longas pela BR-116 ou pela Régis Bittencourt.',
      },
      {
        title: 'Troca de óleo, freios e suspensão com peças de qualidade',
        content:
          'A troca de óleo é feita com lubrificantes sintéticos e semissintéticos compatíveis com a especificação do seu motor, incluindo a troca do filtro e o descarte ecológico do óleo usado. No sistema de freios, trabalhamos com pastilhas, discos e fluido de qualidade, sempre testando a frenagem após o serviço. Já a suspensão — amortecedores, molas, batentes e buchas — recebe atenção especial nas ruas de Curitiba, onde o asfalto irregular e os paralelepípedos exigem componentes em bom estado para garantir conforto e segurança.',
      },
      {
        title: 'Alinhamento e balanceamento computadorizado',
        content:
          'O alinhamento 3D computadorizado corrige os ângulos das rodas, evitando que o carro puxe para os lados e que os pneus se desgastem de forma irregular. Já o balanceamento elimina aquela vibração incômoda no volante em velocidade. Recomendamos os dois serviços a cada troca de pneus ou sempre que perceber desgaste desigual, direção tremendo ou o carro saindo de linha. O prazo depende da avaliação do veículo e da agenda da oficina; confirme com a equipe antes de se deslocar.',
      },
    ],
    testimonials: DEPOIMENTOS_PADRAO,
    faq: [
      { question: 'Onde fica o centro automotivo no Portão?', answer: 'A Carplus fica na Av. Presidente Arthur da Silva Bernardes, 1323, bairro Portão, em Curitiba, com fácil acesso de toda a região sul da cidade.' },
      { question: 'Quais serviços o centro automotivo oferece?', answer: 'Oferecemos revisão preventiva, troca de óleo, freios, suspensão, alinhamento 3D, balanceamento, diagnóstico eletrônico e venda e montagem de pneus.' },
      { question: 'Preciso agendar para ser atendido?', answer: 'Atendemos por ordem de chegada e também com hora marcada. Para serviços mais longos, como revisão completa, recomendamos agendar pelo WhatsApp (41) 3082-7282.' },
      { question: 'Quanto tempo leva uma revisão?', answer: 'O prazo depende da avaliação do veículo e da agenda da oficina; confirme com a equipe antes de se deslocar. Revisões completas dependem do que for encontrado, mas sempre informamos o prazo antes de iniciar.' },
      { question: 'Vocês atendem carros importados?', answer: 'Sim. Atendemos todas as marcas e modelos, nacionais e importados, com equipamentos e diagnóstico adequados para cada veículo.' },
      { question: 'O orçamento é gratuito?', answer: 'Sim, o orçamento é sem compromisso. Avaliamos o veículo e apresentamos os valores antes de qualquer serviço, com total transparência.' },
    ],
    ctaTitle: 'Cuide do seu carro no centro automotivo do Portão',
    ctaSubtitle: 'Agende uma avaliação ou peça seu orçamento sem compromisso. Estamos prontos para atender você no Portão, em Curitiba.',
    whatsappMessage: 'Olá! Vi a página do Centro Automotivo no Portão e gostaria de um orçamento.',
  },

  // ─────────────────────────────────────────────────────────────
  // 2) Centro Automotivo em Curitiba
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'centro-automotivo-curitiba',
    metaTitle: 'Centro Automotivo em Curitiba | Revisão Completa e Atendimento Especializado',
    metaDescription:
      'Centro automotivo em Curitiba com revisão completa, troca de óleo, freios, suspensão, alinhamento, balanceamento e pneus. Garantia e orçamento sem compromisso. WhatsApp (41) 3082-7282.',
    keywords: [
      'centro automotivo em curitiba',
      'centro automotivo curitiba',
      'oficina mecânica curitiba',
      'revisão automotiva curitiba',
      'mecânica curitiba',
    ],
    breadcrumbName: 'Centro Automotivo em Curitiba',
    eyebrow: 'Atendemos toda Curitiba',
    h1: 'Centro Automotivo em Curitiba para Todas as Necessidades do Seu Veículo',
    heroSubtitle:
      'Da revisão preventiva à troca de pneus, a Carplus é o centro automotivo em Curitiba que cuida do seu carro com tecnologia, garantia e atendimento transparente.',
    heroImage: '/images/galeria/fachada-fullservice.webp',
    heroImageAlt: 'Fachada do centro automotivo Carplus em Curitiba',
    benefits: BENEFICIOS_PADRAO,
    services: SERVICOS_PADRAO,
    differentials: DIFERENCIAIS_PADRAO,
    sections: [
      {
        title: 'O centro automotivo que Curitiba confia',
        content:
          'Encontrar um centro automotivo completo em Curitiba, que reúna mecânica, pneus e serviços especializados com preço justo, faz toda a diferença na rotina de quem depende do carro. A Carplus atende motoristas de toda a cidade — do Centro ao Boqueirão, do Batel ao Cajuru — a partir da nossa estrutura no bairro Portão. Somos um Pirelli Performance Center certificado, o que garante equipamentos modernos, profissionais treinados e acesso às melhores linhas de pneus do mercado, tudo com nota fiscal e garantia.',
      },
      {
        title: 'Serviços principais para o seu dia a dia',
        content:
          'Reunimos em um só lugar os serviços que o seu veículo mais precisa: troca de óleo e filtros, revisão de freios, suspensão e amortecedores, alinhamento 3D, balanceamento, diagnóstico eletrônico e a venda e montagem de pneus das melhores marcas. Essa estrutura completa economiza o seu tempo, porque você não precisa rodar Curitiba inteira atrás de oficinas diferentes para cada problema. Tudo é executado por uma equipe que conhece carros nacionais e importados.',
      },
      {
        title: 'Garantia, transparência e avaliações reais',
        content:
          `Trabalhamos com peças de qualidade e oferecemos garantia em todos os serviços. Antes de iniciar qualquer reparo, apresentamos um orçamento detalhado, explicando o que é urgente e o que pode esperar — sem empurrar serviços desnecessários. Essa transparência é o que sustenta nossa reputação: somos um centro automotivo no Portão, em Curitiba, com nota média ${GOOGLE_REVIEW_SUMMARY.ratingDisplay} no Google (conferido em ${GOOGLE_REVIEW_SUMMARY.checkedDateDisplay}; ${GOOGLE_REVIEW_SUMMARY.count} avaliações) e centenas de clientes satisfeitos que voltam e indicam a Carplus.`,
      },
      {
        title: 'Localização e fácil acesso em Curitiba',
        content:
          'Nosso centro automotivo fica na Avenida Presidente Arthur da Silva Bernardes, 1323, no bairro Portão, uma região de fácil acesso e bem servida por vias importantes de Curitiba. Atendemos quem vem da região sul, central e até da região metropolitana — Colombo, Pinhais, São José dos Pinhais e Araucária. Você pode chegar de carro com estacionamento próximo, agendar pelo WhatsApp ou simplesmente passar na loja. Funcionamos de segunda a sexta das 8h às 18h e aos sábados das 8h às 13h.',
      },
    ],
    testimonials: DEPOIMENTOS_PADRAO,
    faq: [
      { question: 'Qual o melhor centro automotivo em Curitiba?', answer: `A Carplus é um centro automotivo no Portão, em Curitiba, com nota ${GOOGLE_REVIEW_SUMMARY.ratingDisplay} no Google (conferido em ${GOOGLE_REVIEW_SUMMARY.checkedDateDisplay}; ${GOOGLE_REVIEW_SUMMARY.count} avaliações), estrutura completa de mecânica e pneus e certificação Pirelli Performance Center.` },
      { question: 'O centro automotivo atende toda Curitiba?', answer: 'Sim. Embora nossa loja fique no bairro Portão, atendemos motoristas de toda Curitiba e da região metropolitana.' },
      { question: 'Quais serviços estão disponíveis?', answer: 'Revisão completa, troca de óleo, freios, suspensão, alinhamento 3D, balanceamento, diagnóstico eletrônico e venda e montagem de pneus.' },
      { question: 'Os serviços têm garantia?', answer: 'Sim, todos os serviços têm garantia, com nota fiscal e peças de qualidade.' },
      { question: 'Como faço um orçamento?', answer: 'Você pode pedir um orçamento sem compromisso pelo WhatsApp (41) 3082-7282 ou presencialmente na loja, no bairro Portão.' },
      { question: 'Qual o horário de funcionamento?', answer: 'Funcionamos de segunda a sexta das 8h às 18h e aos sábados das 8h às 13h.' },
    ],
    ctaTitle: 'Seu centro automotivo de confiança em Curitiba',
    ctaSubtitle: 'Agende sua revisão ou peça um orçamento sem compromisso. Atendemos toda Curitiba a partir do bairro Portão.',
    whatsappMessage: 'Olá! Vi a página do Centro Automotivo em Curitiba e gostaria de um orçamento.',
  },

  // ─────────────────────────────────────────────────────────────
  // 3) Região João Bettega
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'centro-automotivo-joao-bettega',
    metaTitle: 'Centro Automotivo Próximo à João Bettega em Curitiba',
    metaDescription:
      'Centro automotivo próximo à Av. João Bettega em Curitiba. Mecânica, pneus, alinhamento, balanceamento e revisão com atendimento rápido. Orçamento no WhatsApp (41) 3082-7282.',
    keywords: [
      'centro automotivo bettega',
      'centro automotivo joão bettega',
      'oficina joão bettega curitiba',
      'mecânica avenida joão bettega',
      'pneus joão bettega',
    ],
    breadcrumbName: 'Centro Automotivo João Bettega',
    eyebrow: 'Região João Bettega • Curitiba',
    h1: 'Oficina Especializada na Região da João Bettega',
    heroSubtitle:
      'Localização estratégica e atendimento rápido para quem circula pela Av. João Bettega e região. Mecânica, pneus e revisão na Carplus, no Portão.',
    heroImage: '/images/centro-automotivo/oficina-elevadores.webp',
    heroImageAlt: 'Oficina especializada próxima à João Bettega em Curitiba',
    benefits: BENEFICIOS_PADRAO,
    services: SERVICOS_PADRAO,
    differentials: DIFERENCIAIS_PADRAO,
    sections: [
      {
        title: 'Centro automotivo perto da Av. João Bettega',
        content:
          'A Avenida João Bettega é uma das principais ligações entre a Cidade Industrial, o Portão e a região central de Curitiba, com tráfego intenso de carros, utilitários e veículos de trabalho todos os dias. Quem circula por ali precisa de um centro automotivo próximo, ágil e confiável para não perder tempo. A Carplus está a poucos minutos da João Bettega, no bairro Portão, pronta para atender com mecânica completa, pneus e serviços de manutenção que cabem na sua rotina corrida.',
      },
      {
        title: 'Localização estratégica e rapidez no atendimento',
        content:
          'Nossa posição no Portão é uma vantagem para quem vive na região da João Bettega: chega-se rápido, sem enfrentar o trânsito do centro, e com acesso fácil de quem vem da CIC, Fazendinha e Novo Mundo. O prazo depende da avaliação do veículo e da agenda da oficina; confirme com a equipe antes de se deslocar. Quando o serviço é mais longo, informamos o prazo com antecedência e mantemos você atualizado.',
      },
      {
        title: 'Serviços oferecidos para carros e utilitários',
        content:
          'Na região da João Bettega circula de tudo: carros de passeio, SUVs e utilitários leves usados no trabalho. Por isso, oferecemos uma gama completa de serviços — troca de óleo, freios, suspensão reforçada, alinhamento 3D, balanceamento, diagnóstico eletrônico e pneus de várias medidas e marcas. Seja para a manutenção preventiva do carro da família ou para manter o utilitário de trabalho sempre rodando, temos a estrutura e a experiência necessárias.',
      },
      {
        title: 'Por que escolher a Carplus na região',
        content:
          'Além da localização estratégica, oferecemos o que mais importa: orçamento transparente, garantia em todos os serviços e diagnóstico automotivo especializado. Somos um Pirelli Performance Center certificado, com equipamentos modernos e equipe treinada. Para quem trabalha ou mora perto da João Bettega, isso significa resolver os problemas do carro perto de casa, com a confiança de uma oficina no Portão, em Curitiba.',
      },
    ],
    testimonials: DEPOIMENTOS_PADRAO,
    faq: [
      { question: 'O centro automotivo fica na João Bettega?', answer: 'Estamos a poucos minutos da Av. João Bettega, no bairro Portão (Av. Presidente Arthur da Silva Bernardes, 1323), com acesso fácil para quem circula pela região.' },
      { question: 'Vocês atendem utilitários de trabalho?', answer: 'Sim. Atendemos carros de passeio, SUVs e utilitários leves, com serviços de manutenção e pneus adequados a cada tipo de uso.' },
      { question: 'O atendimento é rápido?', answer: 'Sim. O prazo depende da avaliação do veículo e da agenda da oficina; confirme com a equipe antes de se deslocar.' },
      { question: 'Preciso agendar?', answer: 'Atendemos por ordem de chegada e com hora marcada. Para agilizar, recomendamos agendar pelo WhatsApp (41) 3082-7282.' },
      { question: 'Quais serviços estão disponíveis?', answer: 'Troca de óleo, freios, suspensão, alinhamento 3D, balanceamento, diagnóstico eletrônico, revisão preventiva e pneus.' },
      { question: 'Tem garantia nos serviços?', answer: 'Sim, todos os serviços têm garantia com nota fiscal e peças de qualidade.' },
    ],
    ctaTitle: 'Oficina rápida e confiável perto da João Bettega',
    ctaSubtitle: 'Não perca tempo: agende seu serviço ou peça um orçamento sem compromisso. Estamos pertinho da João Bettega.',
    whatsappMessage: 'Olá! Vi a página da região da João Bettega e gostaria de um orçamento.',
  },

  // ─────────────────────────────────────────────────────────────
  // 4) Alternativa ao Sete Centro Automotivo
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'alternativa-sete-centro-automotivo',
    metaTitle: 'Procurando uma Alternativa ao Sete Centro Automotivo?',
    metaDescription:
      'Conheça a Carplus, uma opção de centro automotivo em Curitiba com mecânica completa, pneus, alinhamento e garantia. Compare diferenciais e peça seu orçamento: (41) 3082-7282.',
    keywords: [
      'sete centro automotivo',
      'alternativa centro automotivo curitiba',
      'centro automotivo curitiba',
      'oficina mecânica curitiba',
    ],
    breadcrumbName: 'Alternativa de Centro Automotivo',
    eyebrow: 'Comparativo • Curitiba',
    h1: 'Compare Antes de Escolher Seu Centro Automotivo',
    heroSubtitle:
      'Antes de decidir, vale comparar. A Carplus é uma opção de centro automotivo em Curitiba com mecânica completa, pneus, garantia e atendimento transparente.',
    heroImage: '/images/loja/carplus-oficina-interior.webp',
    heroImageAlt: 'Interior do centro automotivo Carplus, uma opção em Curitiba',
    comparativeNotice:
      'Esta página possui caráter comparativo e informativo. Não há qualquer vínculo com outras empresas mencionadas.',
    benefits: BENEFICIOS_PADRAO,
    services: SERVICOS_PADRAO,
    differentials: DIFERENCIAIS_PADRAO,
    sections: [
      {
        title: 'Por que comparar opções de centro automotivo',
        content:
          'Escolher onde cuidar do seu carro é uma decisão importante e que merece comparação. Existem diversas oficinas em Curitiba — entre elas o Sete Centro Automotivo — e cada motorista tem prioridades diferentes: preço, prazo, garantia, atendimento ou proximidade. Por isso, antes de fechar, vale conhecer os diferenciais de cada opção. A Carplus se apresenta como uma alternativa de centro automotivo completo, no bairro Portão, e nesta página reunimos informações para ajudar você a decidir com tranquilidade.',
      },
      {
        title: 'Os diferenciais reais da Carplus',
        content:
          'A Carplus é um Pirelli Performance Center certificado, com equipamentos modernos e equipe especializada em diagnóstico automotivo. Oferecemos orçamento transparente — explicamos o que é urgente e o que pode esperar — e garantia em todos os serviços, sempre com nota fiscal. Reunimos mecânica completa, alinhamento 3D, balanceamento, diagnóstico eletrônico e a venda e montagem de pneus das melhores marcas em um só endereço.',
      },
      {
        title: 'Atendimento transparente e bem avaliado',
        content:
          `Nossa reputação é construída sobre confiança: somos uma oficina no Portão, em Curitiba, com nota média ${GOOGLE_REVIEW_SUMMARY.ratingDisplay} no Google (conferido em ${GOOGLE_REVIEW_SUMMARY.checkedDateDisplay}; ${GOOGLE_REVIEW_SUMMARY.count} avaliações). Acreditamos que um bom centro automotivo não empurra serviços desnecessários — ele explica, orienta e entrega o que foi combinado. Quando você traz o carro à Carplus, recebe um diagnóstico honesto e um orçamento detalhado antes de qualquer reparo, para que a decisão seja sempre sua.`,
      },
      {
        title: 'Faça sua escolha com informação',
        content:
          'Comparar é um direito seu, e a melhor escolha é a que combina com a sua necessidade. Se você valoriza estrutura completa, certificação Pirelli, garantia e atendimento transparente, vale conhecer a Carplus de perto. Estamos no bairro Portão, em Curitiba, prontos para avaliar seu veículo e apresentar um orçamento sem compromisso. Visite a loja, fale com a nossa equipe e compare — a decisão final é sempre sua.',
      },
    ],
    testimonials: DEPOIMENTOS_PADRAO,
    faq: [
      { question: 'A Carplus tem vínculo com outras empresas mencionadas?', answer: 'Não. Esta página tem caráter exclusivamente comparativo e informativo. A Carplus é uma empresa independente, sem qualquer vínculo com outras oficinas citadas.' },
      { question: 'Quais os diferenciais da Carplus?', answer: 'Certificação Pirelli Performance Center, orçamento transparente, garantia em todos os serviços e estrutura completa de mecânica e pneus.' },
      { question: 'Onde fica a Carplus?', answer: 'Na Av. Presidente Arthur da Silva Bernardes, 1323, bairro Portão, em Curitiba.' },
      { question: 'O orçamento é gratuito?', answer: 'Sim, o orçamento é sem compromisso. Avaliamos o veículo e apresentamos os valores antes de qualquer serviço.' },
      { question: 'Quais serviços a Carplus oferece?', answer: 'Revisão preventiva, troca de óleo, freios, suspensão, alinhamento 3D, balanceamento, diagnóstico eletrônico e pneus.' },
      { question: 'A Carplus é bem avaliada?', answer: `Sim. A Carplus tem nota média ${GOOGLE_REVIEW_SUMMARY.ratingDisplay} no Google (conferido em ${GOOGLE_REVIEW_SUMMARY.checkedDateDisplay}; ${GOOGLE_REVIEW_SUMMARY.count} avaliações) e centenas de clientes satisfeitos em Curitiba.` },
    ],
    ctaTitle: 'Conheça a Carplus e compare por conta própria',
    ctaSubtitle: 'Peça um orçamento sem compromisso e avalie nossos diferenciais. A decisão final é sempre sua.',
    whatsappMessage: 'Olá! Estou comparando centros automotivos em Curitiba e gostaria de um orçamento da Carplus.',
  },

  // ─────────────────────────────────────────────────────────────
  // 5) Alternativa ao DW Centro Automotivo
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'alternativa-dw-centro-automotivo',
    metaTitle: 'Conheça Outra Opção ao DW Centro Automotivo em Curitiba',
    metaDescription:
      'A Carplus é uma opção de centro automotivo em Curitiba: mecânica completa, pneus, alinhamento, balanceamento e garantia. Conheça os diferenciais e peça orçamento: (41) 3082-7282.',
    keywords: [
      'dw centro automotivo',
      'alternativa centro automotivo curitiba',
      'centro automotivo curitiba',
      'oficina mecânica curitiba',
    ],
    breadcrumbName: 'Outra Opção de Centro Automotivo',
    eyebrow: 'Comparativo • Curitiba',
    h1: 'Uma Alternativa para Quem Busca Serviços Automotivos de Qualidade',
    heroSubtitle:
      'Procurando serviços automotivos de qualidade em Curitiba? Conheça a Carplus, um centro automotivo completo com garantia e atendimento transparente.',
    heroImage: '/images/loja/oficina-carplus-pneus.webp',
    heroImageAlt: 'Centro automotivo Carplus, uma opção de qualidade em Curitiba',
    comparativeNotice:
      'Esta página possui caráter comparativo e informativo. Não há qualquer vínculo com outras empresas mencionadas.',
    benefits: BENEFICIOS_PADRAO,
    services: SERVICOS_PADRAO,
    differentials: DIFERENCIAIS_PADRAO,
    sections: [
      {
        title: 'Outra opção de centro automotivo em Curitiba',
        content:
          'O mercado de centros automotivos em Curitiba é amplo e oferece várias opções ao motorista — entre elas o DW Centro Automotivo. Quando o assunto é a saúde do seu veículo, ter alternativas para comparar é sempre positivo. A Carplus se posiciona como uma opção de centro automotivo completo, no bairro Portão, reunindo mecânica, pneus e serviços especializados com foco em qualidade e confiança. Nesta página, apresentamos nossos diferenciais para ajudar você a tomar a melhor decisão.',
      },
      {
        title: 'Serviços automotivos de qualidade em um só lugar',
        content:
          'Qualidade, para nós, começa pela estrutura. Somos um Pirelli Performance Center certificado, com alinhamento 3D, scanner de diagnóstico eletrônico e ferramentas modernas. Oferecemos troca de óleo, revisão de freios e suspensão, balanceamento, revisão preventiva e a montagem de pneus das melhores marcas. Reunir tudo em um só endereço economiza o seu tempo e garante que cada serviço seja feito por quem realmente entende de carros nacionais e importados.',
      },
      {
        title: 'Garantia, experiência e transparência',
        content:
          `O diagnóstico automotivo permite investigar os sintomas e orientar os próximos passos da avaliação. Consulte os procedimentos, as peças e as condições de garantia no orçamento. E, antes de qualquer reparo, apresentamos um orçamento detalhado e transparente — você só autoriza o que faz sentido para o seu carro e para o seu bolso. Essa postura honesta é o que mantém nossa avaliação em ${GOOGLE_REVIEW_SUMMARY.ratingDisplay} no Google (conferido em ${GOOGLE_REVIEW_SUMMARY.checkedDateDisplay}; ${GOOGLE_REVIEW_SUMMARY.count} avaliações).`,
      },
      {
        title: 'Visite a Carplus e compare',
        content:
          'A melhor forma de avaliar um centro automotivo é conhecê-lo de perto. Estamos no bairro Portão, em Curitiba, com fácil acesso de toda a cidade e da região metropolitana. Traga seu veículo para uma avaliação, converse com a nossa equipe e peça um orçamento sem compromisso. Comparar opções é inteligente, e queremos que você escolha com base em informação e confiança — a decisão final é sempre sua.',
      },
    ],
    testimonials: DEPOIMENTOS_PADRAO,
    faq: [
      { question: 'A Carplus tem vínculo com outras empresas mencionadas?', answer: 'Não. Esta página tem caráter comparativo e informativo. A Carplus é uma empresa independente, sem qualquer vínculo comercial com outras oficinas citadas.' },
      { question: 'O que torna a Carplus uma boa opção?', answer: 'Certificação Pirelli Performance Center, garantia em todos os serviços, orçamento transparente e estrutura completa de mecânica e pneus.' },
      { question: 'Quais serviços a Carplus oferece?', answer: 'Troca de óleo, freios, suspensão, alinhamento 3D, balanceamento, diagnóstico eletrônico, revisão preventiva e pneus.' },
      { question: 'Onde fica a Carplus?', answer: 'Na Av. Presidente Arthur da Silva Bernardes, 1323, bairro Portão, em Curitiba.' },
      { question: 'Os serviços têm garantia?', answer: 'Sim, todos os serviços têm garantia, com nota fiscal e peças de qualidade.' },
      { question: 'Como peço um orçamento?', answer: 'Pelo WhatsApp (41) 3082-7282 ou presencialmente na loja, no bairro Portão. O orçamento é sem compromisso.' },
    ],
    ctaTitle: 'Conheça a Carplus e decida com confiança',
    ctaSubtitle: 'Peça um orçamento sem compromisso e avalie nossos diferenciais de qualidade. A decisão final é sua.',
    whatsappMessage: 'Olá! Estou pesquisando centros automotivos em Curitiba e gostaria de um orçamento da Carplus.',
  },

  // ─────────────────────────────────────────────────────────────
  // 6) Veículos MAN
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'oficina-veiculos-man',
    metaTitle: 'Oficina Especializada em Veículos MAN em Curitiba',
    metaDescription:
      'Manutenção especializada para veículos MAN em Curitiba: manutenção preventiva, diagnóstico, revisão e serviços especializados. Orçamento no WhatsApp (41) 3082-7282.',
    keywords: [
      'centro automotivo man',
      'oficina veículos man curitiba',
      'manutenção man curitiba',
      'revisão man',
      'mecânica man curitiba',
    ],
    breadcrumbName: 'Oficina Veículos MAN',
    eyebrow: 'Veículos MAN • Curitiba',
    h1: 'Manutenção Especializada para Veículos MAN',
    heroSubtitle:
      'Diagnóstico, manutenção preventiva e revisão para veículos MAN em Curitiba, com equipamentos modernos e equipe experiente. Mantenha sua frota rodando.',
    heroImage: '/images/centro-automotivo/oficina-elevadores.webp',
    heroImageAlt: 'Oficina especializada em veículos MAN em Curitiba',
    benefits: [
      { icon: 'clock', title: 'Menos Tempo Parado', description: 'Diagnóstico ágil para reduzir o tempo de imobilização do veículo.' },
      { icon: 'users', title: 'Equipe Experiente', description: 'Profissionais habituados a veículos robustos e de trabalho.' },
      { icon: 'gauge', title: 'Diagnóstico Eletrônico', description: 'Leitura de falhas e sistemas eletrônicos com scanner moderno.' },
      { icon: 'shield', title: 'Garantia dos Serviços', description: 'Reparos com garantia, nota fiscal e peças de qualidade.' },
    ],
    services: [
      { icon: 'badgeCheck', name: 'Manutenção Preventiva', description: 'Planos de manutenção para evitar paradas inesperadas.', link: '/servicos' },
      { icon: 'gauge', name: 'Diagnóstico Eletrônico', description: 'Leitura de falhas e checagem dos sistemas eletrônicos.', link: '/servico/injecao-eletronica' },
      { icon: 'wrench', name: 'Troca de Óleo e Filtros', description: 'Lubrificantes e filtros adequados à especificação do veículo.', link: '/servico/troca-de-oleo' },
      { icon: 'shield', name: 'Freios', description: 'Revisão e manutenção completa do sistema de frenagem.', link: '/servico/troca-de-pastilha-de-freio' },
      { icon: 'gauge', name: 'Suspensão', description: 'Componentes de suspensão para uso intenso e cargas.', link: '/servico/troca-de-amortecedor' },
      { icon: 'truck', name: 'Pneus', description: 'Montagem e balanceamento de pneus para veículos pesados e utilitários.', link: '/pneus' },
    ],
    differentials: [
      { icon: 'award', title: 'Estrutura Especializada', description: 'Equipamentos modernos preparados para veículos robustos.' },
      { icon: 'users', title: 'Diagnóstico Especializado', description: 'Equipe especializada em diagnóstico automotivo antes do orçamento.' },
      { icon: 'shield', title: 'Orçamento Transparente', description: 'Avaliação detalhada antes de qualquer serviço, sem surpresas.' },
      { icon: 'gauge', title: 'Diagnóstico de Precisão', description: 'Scanner eletrônico para identificar falhas com exatidão.' },
    ],
    sections: [
      {
        title: 'Manutenção especializada para veículos MAN',
        content:
          'Os veículos MAN são reconhecidos pela robustez e pela tecnologia embarcada, e exigem manutenção feita com critério para manter o desempenho e a confiabilidade. Na Carplus, em Curitiba, oferecemos atendimento especializado para veículos MAN, unindo diagnóstico eletrônico de precisão, manutenção preventiva e a experiência de uma equipe acostumada a lidar com veículos de trabalho. O objetivo é simples: manter o seu MAN rodando com segurança e reduzir ao máximo o tempo parado.',
      },
      {
        title: 'Manutenção preventiva que evita prejuízos',
        content:
          'Para quem depende do veículo para trabalhar, cada dia parado representa prejuízo. Por isso, a manutenção preventiva é fundamental nos veículos MAN. Verificamos óleo e filtros, sistema de arrefecimento, freios, suspensão e os principais pontos de desgaste, sempre seguindo os intervalos recomendados. Identificar e corrigir problemas antes que se agravem é o caminho mais econômico para manter a confiabilidade e prolongar a vida útil do veículo.',
      },
      {
        title: 'Diagnóstico eletrônico e revisão',
        content:
          'A eletrônica embarcada dos veículos MAN exige um diagnóstico preciso. Com scanner moderno, fazemos a leitura de falhas e a checagem dos sistemas, identificando a origem do problema sem tentativa e erro. A revisão completa cobre os itens essenciais de segurança e desempenho, e tudo é executado com orçamento transparente: você sabe exatamente o que será feito e por quê, antes de autorizar qualquer serviço.',
      },
      {
        title: 'Serviços especializados em Curitiba',
        content:
          'Além da manutenção e do diagnóstico, oferecemos serviços especializados como revisão de freios, suspensão preparada para uso intenso, troca de óleo e filtros e montagem e balanceamento de pneus. Nossa estrutura no bairro Portão, em Curitiba, conta com equipamentos modernos e equipe experiente. Se você procura uma oficina de confiança para o seu veículo MAN, fale com a nossa equipe e solicite um orçamento sem compromisso.',
      },
    ],
    testimonials: DEPOIMENTOS_PADRAO,
    faq: [
      { question: 'A Carplus atende veículos MAN?', answer: 'Sim. Oferecemos manutenção preventiva, diagnóstico eletrônico, revisão e serviços especializados para veículos MAN em Curitiba.' },
      { question: 'Vocês fazem diagnóstico eletrônico em veículos MAN?', answer: 'Sim, utilizamos scanner moderno para leitura de falhas e checagem dos sistemas eletrônicos do veículo.' },
      { question: 'Como funciona a manutenção preventiva?', answer: 'Seguimos os intervalos recomendados, verificando óleo, filtros, arrefecimento, freios e suspensão para evitar paradas inesperadas.' },
      { question: 'Quanto tempo o veículo fica parado?', answer: 'Buscamos reduzir ao máximo o tempo de imobilização. Após o diagnóstico, informamos o prazo estimado antes de iniciar o serviço.' },
      { question: 'Os serviços têm garantia?', answer: 'Sim, todos os serviços têm garantia, com nota fiscal e peças de qualidade.' },
      { question: 'Onde fica a oficina?', answer: 'Na Av. Presidente Arthur da Silva Bernardes, 1323, bairro Portão, em Curitiba.' },
    ],
    ctaTitle: 'Mantenha seu veículo MAN sempre rodando',
    ctaSubtitle: 'Agende uma avaliação ou peça um orçamento sem compromisso para o seu veículo MAN em Curitiba.',
    whatsappMessage: 'Olá! Tenho um veículo MAN e gostaria de um orçamento de manutenção.',
  },

  // Intenções distintas: proximidade/rota e disponibilidade/expediente.
  {
    "slug": "centro-automotivo-perto-de-mim",
    "metaTitle": "Auto Center Perto de Mim em Curitiba | Carplus Portão",
    "metaDescription": "Procurando auto center perto de mim em Curitiba? Veja rota no Google Maps e Waze para a Carplus no Portão, telefone, horários e fotos reais da oficina.",
    "keywords": [
      "auto center perto de mim",
      "auto center perto de mim Curitiba",
      "centro automotivo perto de mim",
      "auto center mais próximo",
      "oficina mecânica perto de mim",
      "auto center no Portão",
      "centro automotivo próximo",
      "auto center GPS Curitiba"
    ],
    "breadcrumbName": "Auto Center Perto de Mim",
    "eyebrow": "Rota e endereço • Portão, Curitiba",
    "h1": "Auto Center Perto de Mim em Curitiba",
    "heroSubtitle": "Procurando um auto center próximo pelo GPS? A Carplus Pneus e Oficina fica na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão. Abra a rota a partir de onde você está e confirme o atendimento antes de ir.",
    "heroImage": "/images/galeria/fachada-fullservice.webp",
    "heroImageAlt": "Fachada da Carplus Pneus e Oficina Full Service no Portão, Curitiba",
    "benefits": [
      {
        "icon": "mapPin",
        "title": "Endereço confirmado",
        "description": "Uma unidade no Portão, Curitiba. Use o mapa para comparar a distância do seu ponto de partida."
      },
      {
        "icon": "clock",
        "title": "Horário habitual",
        "description": "Segunda a sexta: 8h às 18h. Sábado: 8h às 12h. Domingos e feriados fechado; confirme exceções."
      },
      {
        "icon": "users",
        "title": "Contato direto",
        "description": "Telefone e WhatsApp (41) 3082-7282. Confirme disponibilidade antes de sair."
      },
      {
        "icon": "wrench",
        "title": "Pneus e oficina",
        "description": "Conheça os serviços e solicite avaliação e orçamento no mesmo endereço."
      }
    ],
    "services": [
      {
        "icon": "truck",
        "name": "Pneus e montagem",
        "description": "Consulte medida, estoque e montagem no mesmo endereço.",
        "link": "/pneus"
      },
      {
        "icon": "gauge",
        "name": "Alinhamento 3D",
        "description": "Medição da geometria e orientação conforme avaliação.",
        "link": "/servico/alinhamento"
      },
      {
        "icon": "gauge",
        "name": "Balanceamento",
        "description": "Avaliação de vibração e equilíbrio do conjunto roda-pneu.",
        "link": "/servico/balanceamento"
      },
      {
        "icon": "shield",
        "name": "Freios",
        "description": "Avaliação das pastilhas, discos e demais componentes.",
        "link": "/servico/troca-de-pastilha-de-freio"
      },
      {
        "icon": "wrench",
        "name": "Suspensão",
        "description": "Verificação de ruídos e componentes de suspensão.",
        "link": "/servico/troca-de-amortecedor"
      },
      {
        "icon": "wrench",
        "name": "Troca de óleo",
        "description": "Consulte especificação do veículo e disponibilidade.",
        "link": "/servico/troca-de-oleo"
      }
    ],
    "differentials": [
      {
        "icon": "mapPin",
        "title": "Rota até a unidade real",
        "description": "Google Maps ou Waze calculam a rota conforme seu ponto de partida e trânsito; não afirmamos estar a uma distância fixa."
      },
      {
        "icon": "badgeCheck",
        "title": "Avalie antes de autorizar",
        "description": "Informe o sintoma e peça a orientação da equipe, com orçamento e previsão após avaliar."
      }
    ],
    "sections": [
      {
        "title": "Como encontrar um auto center próximo usando o GPS?",
        "content": "Com o carro estacionado em segurança, toque em Traçar rota no Google Maps ou Abrir no Waze. O aplicativo calcula o caminho até a unidade Carplus no Portão usando sua localização, se você permitir, ou o endereço que você informar. Não é preciso compartilhar sua posição com este site. Confira distância, trânsito, horário e se o atendimento está disponível."
      },
      {
        "title": "De quais bairros é possível chegar à Carplus?",
        "content": "A unidade está na Avenida Presidente Arthur da Silva Bernardes, no Portão. Se estiver no Novo Mundo, Água Verde, Vila Izabel, Guaíra, Fanny, Lindóia, Santa Quitéria, Seminário, Fazendinha ou Capão Raso, use o mapa para conferir o trajeto real. Quem sai do Centro, Batel ou da região metropolitana deve fazer a mesma consulta: a Carplus não tem filial nesses locais."
      },
      {
        "title": "Que tipo de oficina automotiva você precisa?",
        "content": "Se você está comparando lojas de pneus, informe a medida completa e quantos pneus deseja. Para alinhamento, balanceamento, freios, suspensão ou óleo, descreva o sintoma, o modelo e o ano. A Carplus pode orientar a avaliação no local e informar o orçamento conforme o serviço. Não presuma que toda intervenção pode ser feita na hora."
      },
      {
        "title": "O carro apresentou uma falha durante o trajeto?",
        "content": "Priorize a segurança. Não use o celular enquanto dirige e não continue rodando se o veículo não puder circular de forma segura. Pare em local seguro e solicite assistência de trânsito ou guincho quando necessário. A Carplus é uma oficina fixa, não um serviço de socorro móvel ou atendimento 24 horas."
      }
    ],
    "testimonials": [],
    "faq": [
      {
        "question": "Qual auto center fica perto de mim em Curitiba?",
        "answer": "A Carplus Pneus e Oficina está no Portão, na Av. Presidente Arthur da Silva Bernardes, 1323. A distância depende do local onde você está; use o botão de rota e compare o percurso."
      },
      {
        "question": "Como usar o GPS para chegar à Carplus?",
        "answer": "Abra a rota no Google Maps ou Waze e informe ou autorize seu ponto de partida no próprio aplicativo. O destino é a unidade Carplus no Portão, Curitiba."
      },
      {
        "question": "O auto center atende hoje?",
        "answer": "O horário habitual é de segunda a sexta das 8h às 18h e aos sábados das 8h às 12h. Domingos e feriados fechado. Confirme possíveis alterações pelo (41) 3082-7282."
      },
      {
        "question": "A Carplus atende sem agendamento?",
        "answer": "Consulte a equipe pelo telefone ou WhatsApp (41) 3082-7282 para confirmar disponibilidade e a necessidade de agendamento."
      },
      {
        "question": "A Carplus tem auto center no Centro de Curitiba?",
        "answer": "Não. A unidade indicada neste site fica no bairro Portão. Consulte o percurso real a partir de onde estiver."
      }
    ],
    "ctaTitle": "Trace a rota até a Carplus no Portão",
    "ctaSubtitle": "Confirme o horário e a disponibilidade antes de se deslocar. Veja a rota no Google Maps ou Waze.",
    "whatsappMessage": "Olá! Encontrei a Carplus ao pesquisar auto center perto de mim. Gostaria de confirmar o atendimento."
  },
  {
    "slug": "auto-center-aberto-hoje-curitiba",
    "metaTitle": "Auto Center Aberto Hoje em Curitiba? Horários e Rota | Carplus",
    "metaDescription": "Auto center aberto hoje perto de mim? Consulte os horários habituais da Carplus no Portão, Curitiba, telefone, Google Maps e Waze. Confirme antes de sair.",
    "keywords": [
      "auto center aberto hoje perto de mim",
      "auto center aberto agora",
      "auto center aberto hoje Curitiba",
      "auto center aberto sábado Curitiba",
      "oficina aberta hoje perto de mim",
      "centro automotivo aberto agora",
      "oficina mecânica aberta sábado Portão"
    ],
    "breadcrumbName": "Auto Center Aberto Hoje",
    "eyebrow": "Horários e confirmação • Curitiba",
    "h1": "Auto Center Aberto Hoje Perto de Mim? Curitiba",
    "heroSubtitle": "Antes de dirigir até a oficina, consulte o horário habitual da Carplus Pneus e Oficina no Portão e fale com a equipe para confirmar se há atendimento hoje. A unidade não funciona 24 horas.",
    "heroImage": "/images/galeria/oficina-carros.webp",
    "heroImageAlt": "Veículos nos elevadores da oficina Carplus Pneus e Oficina no Portão, Curitiba",
    "benefits": [
      {
        "icon": "mapPin",
        "title": "Endereço confirmado",
        "description": "Uma unidade no Portão, Curitiba. Use o mapa para comparar a distância do seu ponto de partida."
      },
      {
        "icon": "clock",
        "title": "Horário habitual",
        "description": "Segunda a sexta: 8h às 18h. Sábado: 8h às 12h. Domingos e feriados fechado; confirme exceções."
      },
      {
        "icon": "users",
        "title": "Contato direto",
        "description": "Telefone e WhatsApp (41) 3082-7282. Confirme disponibilidade antes de sair."
      },
      {
        "icon": "wrench",
        "title": "Pneus e oficina",
        "description": "Conheça os serviços e solicite avaliação e orçamento no mesmo endereço."
      }
    ],
    "services": [
      {
        "icon": "truck",
        "name": "Pneus e montagem",
        "description": "Consulte medida, estoque e montagem no mesmo endereço.",
        "link": "/pneus"
      },
      {
        "icon": "gauge",
        "name": "Alinhamento 3D",
        "description": "Medição da geometria e orientação conforme avaliação.",
        "link": "/servico/alinhamento"
      },
      {
        "icon": "gauge",
        "name": "Balanceamento",
        "description": "Avaliação de vibração e equilíbrio do conjunto roda-pneu.",
        "link": "/servico/balanceamento"
      },
      {
        "icon": "shield",
        "name": "Freios",
        "description": "Avaliação das pastilhas, discos e demais componentes.",
        "link": "/servico/troca-de-pastilha-de-freio"
      },
      {
        "icon": "wrench",
        "name": "Suspensão",
        "description": "Verificação de ruídos e componentes de suspensão.",
        "link": "/servico/troca-de-amortecedor"
      },
      {
        "icon": "wrench",
        "name": "Troca de óleo",
        "description": "Consulte especificação do veículo e disponibilidade.",
        "link": "/servico/troca-de-oleo"
      }
    ],
    "differentials": [
      {
        "icon": "mapPin",
        "title": "Rota até a unidade real",
        "description": "Google Maps ou Waze calculam a rota conforme seu ponto de partida e trânsito; não afirmamos estar a uma distância fixa."
      },
      {
        "icon": "badgeCheck",
        "title": "Avalie antes de autorizar",
        "description": "Informe o sintoma e peça a orientação da equipe, com orçamento e previsão após avaliar."
      }
    ],
    "sections": [
      {
        "title": "Qual é o horário do auto center Carplus hoje?",
        "content": "O expediente habitual em Curitiba é de segunda a sexta-feira das 8h às 18h e sábado das 8h às 12h. Aos domingos e feriados a oficina fecha. Datas especiais, alterações de expediente e disponibilidade por serviço precisam ser confirmadas diretamente pelo telefone ou WhatsApp (41) 3082-7282; esta página não afirma ter uma vaga ou estar aberta em tempo real."
      },
      {
        "title": "Auto center aberto no sábado: o que confirmar?",
        "content": "Se o seu carro precisa de atendimento no sábado, consulte com antecedência o horário de chegada, a possibilidade de avaliação e o tempo necessário para o serviço. Para pneus, tenha em mãos a medida e quantidade; para manutenção, informe modelo, ano e sintoma. O término do expediente habitual é ao meio-dia, por isso não deixe para chegar sem confirmar."
      },
      {
        "title": "Encontre a rota quando estiver procurando uma oficina aberta agora",
        "content": "Abra o Google Maps ou o Waze com destino à Av. Presidente Arthur da Silva Bernardes, 1323, Portão, Curitiba. Confira o horário exibido no perfil e ligue para confirmar se é possível atender o seu caso. A rota leva à única unidade indicada neste site, não a uma filial no bairro onde você se encontra."
      },
      {
        "title": "Se precisar de atendimento fora do expediente",
        "content": "A Carplus não anuncia atendimento 24 horas, guincho ou socorro móvel. Se estiver em uma situação em que não seja seguro dirigir, pare em segurança e procure assistência adequada. Para manutenção agendada, entre em contato com a oficina no horário habitual."
      }
    ],
    "testimonials": [],
    "faq": [
      {
        "question": "A Carplus está aberta hoje ou agora?",
        "answer": "Consulte o dia e o horário: segunda a sexta, 8h às 18h; sábado, 8h às 12h; domingos e feriados, fechado. Confirme o funcionamento e a disponibilidade no (41) 3082-7282 antes de sair."
      },
      {
        "question": "Tem auto center aberto no sábado no Portão?",
        "answer": "O horário habitual da Carplus aos sábados é das 8h às 12h. Confirme se não há alteração de expediente e se conseguem avaliar o veículo."
      },
      {
        "question": "A Carplus é auto center 24 horas ou abre aos domingos?",
        "answer": "Não. O expediente habitual é de segunda a sábado, com fechamento aos domingos e feriados."
      },
      {
        "question": "Como localizar uma oficina aberta perto de mim pelo GPS?",
        "answer": "Use Google Maps ou Waze para calcular a rota até o endereço da Carplus no Portão e confirme se o estabelecimento está atendendo. A distância e o tempo variam conforme seu ponto de partida."
      },
      {
        "question": "Posso solicitar atendimento de pneus ou mecânica para hoje?",
        "answer": "Sim, você pode consultar a equipe pelo telefone ou WhatsApp (41) 3082-7282. A disponibilidade e o prazo dependem da demanda e da avaliação do veículo."
      }
    ],
    "ctaTitle": "Confirme o atendimento de hoje antes de vir",
    "ctaSubtitle": "Ligue ou fale pelo WhatsApp e abra o GPS somente quando estiver estacionado em segurança.",
    "whatsappMessage": "Olá! Encontrei a Carplus ao pesquisar auto center aberto hoje. Gostaria de confirmar o horário e a disponibilidade."
  },
];

/** Lookup rápido por slug. */
export function getCentroAutomotivoPage(slug: string): CentroAutomotivoPage | undefined {
  return CENTRO_AUTOMOTIVO_PAGES.find((p) => p.slug === slug);
}
