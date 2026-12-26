import type { CentroAutomotivoPage } from './centroAutomotivoSeo';

const services = [
  { icon: 'wrench' as const, name: 'Revisão geral', description: 'Consulte a avaliação conforme o modelo, ano e histórico de manutenção.', link: '/servico/revisao-geral' },
  { icon: 'gauge' as const, name: 'Scanner automotivo', description: 'Leitura de códigos de falha como parte do diagnóstico.', link: '/servico/scanner-automotivo' },
  { icon: 'shield' as const, name: 'Freios', description: 'Avaliação de pastilhas, discos e fluido de acordo com o veículo.', link: '/servico/manutencao-de-freios' },
  { icon: 'truck' as const, name: 'Pneus', description: 'Consulte medidas e modelos novos no catálogo.', link: '/pneus' },
];

const shared = {
  eyebrow: 'Carplus Pneus e Oficina • Portão, Curitiba',
  benefits: [
    { icon: 'clock' as const, title: 'Horários habituais', description: 'Seg–Sex 8h–18h; sábado 8h–12h. Confirme antes da visita.' },
    { icon: 'mapPin' as const, title: 'Unidade física no Portão', description: 'Av. Presidente Arthur da Silva Bernardes, 1323, Curitiba.' },
    { icon: 'wrench' as const, title: 'Avaliação do veículo', description: 'Informe o sintoma e combine a avaliação com a equipe.' },
  ],
  services,
  differentials: [
    { icon: 'users' as const, title: 'Converse com a equipe', description: 'Informe modelo, ano, necessidade e histórico de manutenção.' },
    { icon: 'shield' as const, title: 'Orçamento antes de contratar', description: 'Confirme peças, mão de obra, condições de garantia e prazo após a avaliação.' },
  ],
  testimonials: [],
  ctaTitle: 'Fale com a Carplus no Portão',
  ctaSubtitle: 'Consulte o horário, a disponibilidade e o orçamento com a equipe pelo (41) 3082-7282.',
};

export const LOCAL_WORKSHOP_HUBS: CentroAutomotivoPage[] = [
  {
    ...shared, slug: 'oficina-mecanica-24-horas-curitiba', breadcrumbName: 'Oficina 24 horas: guia',
    metaTitle: 'Oficina Mecânica 24 Horas em Curitiba? Guia de Atendimento | Carplus',
    metaDescription: 'Procurando mecânico 24h em Curitiba? Saiba como buscar assistência fora do horário e consultar a Carplus no Portão de segunda a sábado.',
    h1: 'Oficina mecânica 24 horas em Curitiba: como encontrar atendimento',
    heroSubtitle: 'A Carplus não funciona 24 horas e não presta socorro móvel. Saiba o que conferir se você precisa de atendimento fora do horário e como agendar a oficina no Portão.',
    heroImage: '/images/galeria/fachada-fullservice.webp', heroImageAlt: 'Fachada da Carplus Pneus e Oficina no Portão',
    keywords: ['oficina mecânica Curitiba 24 horas','mecânico 24 horas mais próximo','oficina aberta agora','oficina no sábado Curitiba','assistência veicular fora do horário'],
    sections: [
      { title: 'Preciso de mecânico agora, à noite ou no domingo', content: 'A busca por oficina mecânica 24 horas costuma acontecer quando surge uma pane inesperada. A Carplus tem uma oficina fixa no Portão e não oferece atendimento 24h, guincho ou mecânico móvel. Fora do expediente, consulte a assistência da sua seguradora ou um prestador de socorro veicular que confirme estar disponível. Em situação de risco, não permaneça na via nem tente continuar dirigindo; procure um local seguro e acione o serviço de emergência adequado.' },
      { title: 'Como confirmar uma oficina aberta antes de sair', content: 'Com o veículo estacionado em local seguro, consulte o horário no mapa e telefone para a oficina. A indicação aberta agora no aplicativo pode variar em feriados e não confirma vaga. Pergunte se o estabelecimento atende o seu modelo e necessidade, se recebe veículo por guincho e como será feito o orçamento.' },
      { title: 'Quando a Carplus recebe veículos no Portão', content: 'O expediente habitual da Carplus é de segunda a sexta das 8h às 18h e sábado das 8h às 12h, com fechamento aos domingos e feriados. Quem está próximo de Água Verde, Novo Mundo, Vila Izabel, Fazendinha ou Santa Quitéria pode consultar a rota real ao endereço da unidade. Se o carro estiver imobilizado, combine o recebimento antes de providenciar transporte.' },
      { title: 'Depois do imprevisto: diagnóstico e manutenção programada', content: 'Anote quando a falha começou, as luzes que apareceram no painel, ruídos e eventuais reparos recentes. Essas informações ajudam a orientar a avaliação da oficina; não substituem inspeção presencial. A Carplus reúne scanner, freios, suspensão, revisão e pneus. Confirme qual atendimento é indicado antes de se deslocar.' },
    ],
    faq: [
      { question: 'A Carplus é uma oficina mecânica 24 horas?', answer: 'Não. O expediente habitual é segunda a sexta das 8h às 18h e sábado das 8h às 12h.' },
      { question: 'Como achar um mecânico 24 horas mais próximo?', answer: 'Em local seguro, consulte a assistência veicular ou um prestador disponível na sua região e confirme o atendimento. A Carplus não oferece socorro móvel.' },
      { question: 'A Carplus abre domingo ou feriado?', answer: 'Não no expediente habitual. Confirme alterações pelo telefone (41) 3082-7282.' },
      { question: 'Posso agendar diagnóstico no Portão?', answer: 'Sim, fale com a equipe e combine disponibilidade e forma de recebimento do veículo.' },
    ],
    whatsappMessage: 'Olá! Vim da pesquisa sobre oficina aberta em Curitiba e gostaria de consultar o próximo horário de atendimento da Carplus.',
  },
  {
    ...shared, slug: 'oficina-peugeot-curitiba', breadcrumbName: 'Oficina para Peugeot',
    metaTitle: 'Oficina para Peugeot em Curitiba | Consulte a Carplus Portão',
    metaDescription: 'Procura oficina para Peugeot 208, 2008 ou 308 em Curitiba? Consulte revisão, freios, suspensão, pneus e diagnóstico na Carplus, oficina independente no Portão.',
    h1: 'Oficina para Peugeot em Curitiba: revisão e diagnóstico sob consulta',
    heroSubtitle: 'Tem um Peugeot e procura oficina especializada? Consulte com a Carplus a disponibilidade técnica para o modelo, ano, motorização e serviço. A Carplus é independente, não autorizada Peugeot.',
    heroImage: '/images/galeria/mecanico-motor.webp', heroImageAlt: 'Mecânico avaliando motor na oficina Carplus',
    keywords: ['oficina especializada Peugeot Curitiba','mecânico Peugeot Curitiba','revisão Peugeot 208 Curitiba','oficina Peugeot 2008 Portão','diagnóstico Peugeot 308 Curitiba'],
    sections: [
      { title: 'Como escolher uma oficina para o seu Peugeot', content: 'A manutenção de um Peugeot 208, 2008, 308 ou outro modelo não depende apenas do nome do carro. Ano, geração, motorização, câmbio e histórico de manutenção mudam as especificações. Antes de marcar, envie esses dados à equipe da Carplus. Confirme se a oficina dispõe das ferramentas, informações técnicas e peças adequadas para a intervenção desejada. Não confunda uma oficina independente com concessionária autorizada.' },
      { title: 'Revisão, óleo e filtros: siga a especificação do veículo', content: 'O manual do proprietário e o plano de manutenção da sua versão orientam quando revisar e qual especificação de lubrificante utilizar. Informe quilometragem e data da última revisão, se souber. Solicite uma proposta discriminando os componentes e o serviço; não aceite a indicação de óleo ou peça baseada apenas em uma versão semelhante do motor.' },
      { title: 'Luz no painel, ruído na suspensão ou vibração', content: 'Uma mensagem no painel não identifica por si só a peça a substituir. Descreva quando a falha aparece, se houve perda de desempenho e se o carro já passou por reparo. A leitura do scanner é parte de uma avaliação, não um diagnóstico definitivo isolado. Freios, suspensão, pneus e rodas também merecem avaliação quando surgem ruídos ou vibrações. Se houver risco ao dirigir, procure assistência adequada.' },
      { title: 'Pneus para Peugeot: confira a medida e os índices', content: 'Mesmo entre veículos da mesma família, a medida da roda pode mudar por versão. Confira o manual ou a etiqueta do veículo e consulte o catálogo da Carplus por medida completa. Peça cotação com montagem, balanceamento e alinhamento quando indicado, comparando componentes compatíveis. A unidade fica na Av. Presidente Arthur da Silva Bernardes, 1323, Portão, em Curitiba.' },
    ],
    faq: [
      { question: 'A Carplus é oficina autorizada Peugeot?', answer: 'Não. A Carplus é uma oficina independente; consulte a capacidade de atendimento para o seu modelo e serviço.' },
      { question: 'Posso consultar revisão de Peugeot 208 ou 2008?', answer: 'Sim, informe ano, versão, motor, câmbio e quilometragem para confirmar disponibilidade e especificações.' },
      { question: 'Como consultar um pneu para Peugeot?', answer: 'Confira a medida e índices recomendados no manual e envie os dados pelo (41) 3082-7282.' },
      { question: 'Onde fica a Carplus?', answer: 'Na Av. Presidente Arthur da Silva Bernardes, 1323, Portão, Curitiba. Consulte a rota e o horário antes de sair.' },
    ],
    whatsappMessage: 'Olá! Estou buscando oficina para meu Peugeot em Curitiba. Gostaria de confirmar atendimento para meu modelo, ano e serviço.',
  },
  {
    ...shared, slug: 'orcamento-oficina-mecanica-curitiba', breadcrumbName: 'Orçamento de oficina',
    metaTitle: 'Orçamento de Oficina Mecânica em Curitiba | Carplus Portão',
    metaDescription: 'Peça orçamento de mecânica em Curitiba: saiba o que informar, comparar peças e mão de obra e agendar avaliação na Carplus no Portão.',
    h1: 'Orçamento de oficina mecânica em Curitiba: o que informar antes de agendar',
    heroSubtitle: 'Precisa de mecânico, revisão ou troca de pneus e quer saber quanto custa? Organize os dados do carro e peça uma avaliação à Carplus no Portão.',
    heroImage: '/images/galeria/atendimento-cliente.webp', heroImageAlt: 'Atendimento ao cliente na Carplus Pneus e Oficina',
    keywords: ['orçamento oficina mecânica Curitiba','quanto custa revisão de carro Curitiba','mecânico orçamento WhatsApp Curitiba','revisão automotiva preço Curitiba','orçamento freios suspensão Curitiba'],
    sections: [
      { title: 'Cinco informações que ajudam a equipe a cotar', content: 'Informe marca e modelo, ano e versão, quilometragem, o serviço que procura e a descrição do sintoma. Para pneus, acrescente medida completa e quantidade. Se possível, diga quando foi a última manutenção. Uma descrição clara ajuda a diferenciar simples cotação de peça de uma necessidade de diagnóstico; nem todo reparo tem preço definido antes da avaliação presencial.' },
      { title: 'Como comparar mão de obra, peças e custo total', content: 'Compare propostas que cubram o mesmo escopo. Pergunte quais peças e marcas entram no orçamento, o valor de mão de obra, quais itens dependem de inspeção e as condições de pagamento. Em pneus, esclareça se montagem, válvulas e balanceamento estão incluídos. Em freios e suspensão, confirme se a proposta cobre ambos os lados quando necessário, sem presumir substituição antes da análise.' },
      { title: 'Revisão preventiva ou reparo de um problema específico?', content: 'Uma revisão programada segue a idade, quilometragem e plano de manutenção do carro. Uma falha, ruído ou aviso de painel pede avaliação direcionada. Não escolha a oficina apenas pelo valor de um serviço que pode não resolver o sintoma. A Carplus oferece manutenção, diagnóstico eletrônico, pneus e serviços de freios e suspensão no mesmo endereço; consulte o escopo adequado.' },
      { title: 'Agendamento e rota até a Carplus', content: 'Quem pesquisa orçamento de mecânico no Portão, Novo Mundo, Água Verde ou Fazendinha pode confirmar a disponibilidade pelo WhatsApp (41) 3082-7282. A unidade está na Avenida Presidente Arthur da Silva Bernardes, 1323. Não há preço único nem prazo garantido sem entender o veículo; combine a avaliação e confira a rota antes de vir.' },
    ],
    faq: [
      { question: 'Quanto custa uma revisão de carro na Carplus?', answer: 'O valor depende do modelo, quilometragem e serviços necessários. Consulte a equipe e peça orçamento discriminado.' },
      { question: 'Posso pedir orçamento de pneu pelo WhatsApp?', answer: 'Sim. Informe a medida recomendada, a quantidade e o veículo para consultar modelos e serviços.' },
      { question: 'Qual a diferença entre orçamento e diagnóstico?', answer: 'O orçamento apresenta os custos do escopo avaliado; o diagnóstico investiga a causa de um sintoma e pode exigir inspeção.' },
      { question: 'Como agendo avaliação no Portão?', answer: 'Ligue ou envie mensagem ao (41) 3082-7282. Atendimentos e prazos dependem da disponibilidade.' },
    ],
    whatsappMessage: 'Olá! Quero solicitar orçamento de oficina na Carplus. Meu carro é: modelo/ano, quilometragem e serviço:',
  },
];
