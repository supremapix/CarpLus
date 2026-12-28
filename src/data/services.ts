import { GOOGLE_REVIEW_SUMMARY } from './reviewSummary';
// Dados completos de serviços da Carplus Centro Automotivo
// Organizados por categoria conforme especificação de SEO

export interface Service {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  estimatedTime: string | null;
  icon: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  emoji: string;
  services: Service[];
}

export const BUSINESS_INFO = {
  name: "Carplus Centro Automotivo",
  fullName: "Carplus Pneus e Oficina Mecânica",
  tagline: "Oficina Mecânica Full Service",
  address: "Av. Presidente Arthur da Silva Bernardes, 1323 – Portão, Curitiba – PR, 80320-300",
  phone: "(41) 3082-7282",
  whatsapp: "554130827282",
  website: "https://www.carpluspneuseoficina.com.br",
  hours: "Seg–Sex 8h–18h | Sáb 8h–12h",
  rating: GOOGLE_REVIEW_SUMMARY.rating,
  totalReviews: GOOGLE_REVIEW_SUMMARY.count,
  stats: [
    { value: `${GOOGLE_REVIEW_SUMMARY.ratingDisplay} ★`, label: "No Google", icon: "Star" },
    { value: String(GOOGLE_REVIEW_SUMMARY.count), label: `Avaliações · ${GOOGLE_REVIEW_SUMMARY.checkedDateDisplay}`, icon: "Trophy" },
    { value: "Garantia", label: "Conforme Avaliação", icon: "ShieldCheck" },
    { value: "10x", label: "Sem Juros nos Pneus", icon: "CreditCard" },
  ]
};

export const SERVICE_CATEGORIES: Category[] = [
  {
    id: "pneus",
    name: "Pneus",
    icon: "Circle",
    emoji: "🔘",
    services: [
      {
        id: "venda-pneus",
        name: "Venda de Pneus",
        slug: "venda-de-pneus",
        shortDescription: "Pneus das melhores marcas nacionais e importados para todos os tipos de veículo. Montagem e balanceamento sob consulta na compra.",
        fullDescription: "Na Carplus você encontra pneus das melhores marcas do mercado para todos os tipos de veículo — carros de passeio, SUVs, picapes, vans e tratores. Trabalhamos com pneus nacionais e importados com qualidade, segurança e preço justo. A montagem e o balanceamento são realizados no ato da compra. Parcelamento em até 10x sem juros.",
        highlights: ["Pirelli, Michelin, Goodyear, Continental", "Firestone, Bridgestone, Hankook, Yokohama", "Todos os aros do 13 ao 22", "Montagem e balanceamento sob consulta", "Parcelamento em até 10x sem juros"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "ShoppingCart"
      },
      {
        id: "alinhamento-balanceamento",
        name: "Alinhamento e Balanceamento",
        slug: "alinhamento-e-balanceamento",
        shortDescription: "Dois serviços diferentes: o alinhamento avalia ângulos das rodas; o balanceamento, o equilíbrio de massa do conjunto roda e pneu.",
        fullDescription: "Alinhamento e balanceamento são avaliações diferentes. O alinhamento verifica os ângulos das rodas em relação às especificações do veículo. O balanceamento mede diferenças de massa no conjunto roda e pneu para definir a compensação com contrapesos. Vibrações podem ter outras causas, por isso a indicação do serviço depende do diagnóstico.",
        highlights: ["Medição da geometria das rodas", "Avaliação do conjunto roda e pneu", "Ajustes conforme o fabricante", "Vibrações exigem diagnóstico"],
        estimatedTime: null,
        icon: "Target"
      },
      {
        id: "alinhamento-3d",
        name: "Alinhamento 3D Computadorizado",
        slug: "alinhamento-3d",
        shortDescription: "Verificação dos ângulos das rodas. A necessidade de ajustes depende da medição e das especificações do fabricante.",
        fullDescription: "O alinhamento verifica a geometria das rodas e compara as medições com as especificações do fabricante. Os ajustes possíveis dependem do projeto e das condições do veículo. Volante fora de centro, alterações na trajetória ou desgaste irregular precisam de avaliação; esses sinais não determinam sozinhos a causa do problema.",
        highlights: ["Ângulos conforme o fabricante", "Avaliação da geometria das rodas", "Ajustes quando tecnicamente indicados", "Consulta conforme o veículo"],
        estimatedTime: null,
        icon: "Layers"
      },
      {
        id: "montagem-pneu",
        name: "Montagem de Pneu",
        slug: "montagem-de-pneu",
        shortDescription: "Montagem precisa com equipamentos modernos, sem danos ao aro ou à borracha. Balanceamento sob consulta.",
        fullDescription: "A montagem de pneu na Carplus é realizada com equipamentos modernos e técnicos especializados, garantindo o encaixe correto do pneu na roda sem causar danos ao aro ou à borracha. Após a montagem, realizamos o balanceamento e a calibragem para garantir segurança e durabilidade máximas ao conjunto roda-pneu.",
        highlights: ["Equipamento moderno", "Sem danos ao aro", "Balanceamento sob consulta", "Todos os aros (13 ao 22)"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "Circle"
      },
      {
        id: "rodizio-pneus",
        name: "Rodízio de Pneus",
        slug: "rodizio-de-pneus",
        shortDescription: "Troca de posição dos pneus para distribuir o desgaste uniformemente, prolongando a vida útil e economizando na substituição.",
        fullDescription: "O rodízio de pneus consiste em mudar a posição dos pneus no veículo de forma técnica para distribuir o desgaste de forma uniforme entre os quatro pneus. Isso prolonga significativamente a vida útil dos pneus e gera economia na substituição a longo prazo. Na Carplus, realizamos o rodízio com agilidade e precisão, seguindo as recomendações de cada fabricante.",
        highlights: ["Desgaste uniforme nos 4 pneus", "Prolonga a vida útil", "Inclui calibragem", "Todos os modelos"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "RefreshCw"
      },
      {
        id: "conserto-pneu",
        name: "Conserto de Pneu",
        slug: "conserto-de-pneu",
        shortDescription: "Inspeção do pneu para avaliar a possibilidade de reparar furos, conforme o dano e as orientações do fabricante.",
        fullDescription: "A possibilidade de conserto depende da localização e extensão do dano, do estado interno do pneu e das orientações do fabricante. A inspeção deve ocorrer antes de definir o reparo. Bolhas e danos estruturais não devem ser tratados como um furo simples: nesses casos, orientamos sobre a substituição adequada.",
        highlights: ["Avaliação do dano", "Reparo quando tecnicamente indicado", "Orientações do fabricante", "Consulta conforme o veículo"],
        estimatedTime: null,
        icon: "Wrench"
      },
      {
        id: "manutencao-pneus",
        name: "Manutenção e Calibragem",
        slug: "manutencao-e-calibragem-de-pneus",
        shortDescription: "Consulte os valores de montagem, balanceamento, calibragem e alinhamento e confirme o que está incluído no orçamento antes de contratar.",
        fullDescription: "A manutenção preventiva de pneus é essencial para garantir segurança e reduzir custos. Consulte os valores de montagem, balanceamento, calibragem e alinhamento e confirme o que está incluído no orçamento antes de contratar. Pneus calibrados corretamente reduzem o consumo de combustível e evitam acidentes.",
        highlights: ["Calibragem com pressão correta", "Inclui pneu estepe", "Avaliação do desgaste", "Alerta preventivo"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "Gauge"
      }
    ]
  },
  {
    id: "rodas",
    name: "Rodas",
    icon: "Disc",
    emoji: "💿",
    services: [
      {
        id: "conserto-rodas",
        name: "Conserto e Recuperação de Rodas",
        slug: "conserto-de-rodas",
        shortDescription: "Reparo de rodas amassadas, trincadas, riscadas ou com corrosão. Recuperação da geometria original com equipamento especializado.",
        fullDescription: "O conserto de rodas na Carplus recupera rodas amassadas por impacto, trincadas, com fissuras, riscadas, com empenamento ou oxidação. Trabalhamos com rodas de liga leve, alumínio, aço, cromadas e diamantadas de todos os aros. Utilizamos equipamento especializado de última geração para recuperar a geometria original e o acabamento perfeito, evitando a necessidade de substituição e valorizando seu veículo.",
        highlights: ["Amassadas, trincadas e riscadas", "Liga leve, alumínio e aço", "Todos os aros", "Geometria original recuperada", "Garantia em todos os reparos"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "Disc"
      },
      {
        id: "reforma-roda",
        name: "Reforma de Roda",
        slug: "reforma-de-roda",
        shortDescription: "Restauração completa de rodas com danos estruturais mais severos. Técnicas avançadas de usinagem, solda e pintura com garantia.",
        fullDescription: "A reforma de roda na Carplus restaura rodas com danos estruturais mais severos, devolvendo seu aspecto original ou personalizado. Com técnicas avançadas de usinagem, solda e pintura, recuperamos suas rodas com qualidade e durabilidade comprovadas. Atendemos todos os modelos de rodas para carros de passeio, SUVs e utilitários.",
        highlights: ["Usinagem, solda e pintura", "Aspecto original ou personalizado", "Todos os tipos de rodas", "Acabamento durável"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "Settings"
      },
      {
        id: "diamante-roda",
        name: "Diamante de Roda (Usinagem)",
        slug: "diamante-de-roda",
        shortDescription: "Processo de usinagem de alta precisão que confere acabamento brilhante e valorizado às rodas. Renova e personaliza com estética premium.",
        fullDescription: "O diamante de roda é um processo de usinagem de alta precisão que confere às rodas um acabamento brilhante e altamente valorizado, semelhante ao cromado. Na Carplus, realizamos esse serviço especializado para renovar e personalizar suas rodas, combinando técnica e estética com a qualidade e precisão que seu veículo merece.",
        highlights: ["Usinagem de alta precisão", "Acabamento brilhante premium", "Alta valorização estética", "Personalização"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "Star"
      },
      {
        id: "pintura-roda",
        name: "Pintura de Roda",
        slug: "pintura-de-roda",
        shortDescription: "Pintura profissional com tintas de alta qualidade. Renova, personaliza e protege contra corrosão e desgaste.",
        fullDescription: "A pintura de roda na Carplus renova e personaliza suas rodas com acabamento profissional de alta durabilidade. Utilizamos tintas de alta qualidade e técnicas especializadas para garantir resultado estético impecável e proteção eficiente contra corrosão, oxidação e desgaste. Atendemos rodas de todos os tipos e tamanhos.",
        highlights: ["Tintas de alta qualidade", "Acabamento profissional", "Proteção anticorrosão", "Personalização de cor"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "Droplet"
      }
    ]
  },
  {
    id: "freios",
    name: "Freios",
    icon: "ShieldAlert",
    emoji: "🛡️",
    services: [
      {
        id: "manutencao-freios",
        name: "Manutenção Completa de Freios",
        slug: "manutencao-de-freios",
        shortDescription: "Avaliação de pastilhas, discos, fluido e demais componentes para definir a manutenção indicada para o veículo.",
        fullDescription: "A avaliação dos freios considera as condições de pastilhas, discos, fluido e demais componentes do sistema. A necessidade de reparo ou substituição depende do diagnóstico e das especificações do fabricante. A ilustração do freio a disco explica um princípio de funcionamento e não representa todos os tipos de freio ou um procedimento de manutenção.",
        highlights: ["Avaliação de discos e pastilhas", "Verificação de fluido e componentes", "Manutenção conforme o diagnóstico", "Especificações do fabricante"],
        estimatedTime: null,
        icon: "ShieldAlert"
      },
      {
        id: "retifica-disco",
        name: "Retífica de Disco de Freio",
        slug: "retifica-de-disco-de-freio",
        shortDescription: "Usinagem que restaura a superfície dos discos, eliminando ranhuras e vibrações. Solução econômica antes da troca total.",
        fullDescription: "A retífica de disco de freio na Carplus restaura as superfícies dos discos eliminando irregularidades, ranhuras e rugosidades causadas pelo desgaste. Com equipamento de usinagem de precisão próprio, devolvemos ao disco a espessura e planeza corretas, eliminando vibrações no pedal e melhorando a eficiência de frenagem. Uma alternativa econômica inteligente antes da substituição total.",
        highlights: ["Elimina vibrações e ranhuras", "Equipamento de usinagem próprio", "Mais econômico que a troca", "Resultado imediato"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "Layers"
      },
      {
        id: "troca-fluido-freio",
        name: "Troca de Fluido de Freio",
        slug: "troca-de-fluido-de-freio",
        shortDescription: "Substituição do fluido DOT3/DOT4 com sangria completa do sistema. Garante frenagem máxima e previne corrosão interna.",
        fullDescription: "A troca de fluido de freio é uma manutenção essencial e frequentemente negligenciada. O fluido absorve umidade com o tempo e perde sua eficiência, podendo causar frenagem esponjosa, perda total da frenagem em situações de emergência e corrosão interna dos componentes hidráulicos. Na Carplus, realizamos a substituição completa com fluidos DOT3 e DOT4 de alta qualidade, incluindo sangria completa do sistema e verificação de vazamentos.",
        highlights: ["Fluido DOT3 e DOT4 premium", "Sangria completa", "Verificação de vazamentos", "Previne corrosão interna"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "FlaskConical"
      },
      {
        id: "troca-pastilha",
        name: "Troca de Pastilha de Freio",
        slug: "troca-de-pastilha-de-freio",
        shortDescription: "Substituição com peças de alta qualidade para todos os veículos. Consulte a avaliação do sistema de freios e os valores no orçamento.",
        fullDescription: "Pastilhas de freio desgastadas comprometem a distância de parada e colocam em risco a segurança de todos no veículo. Na Carplus, realizamos a troca de pastilhas com peças de alta qualidade homologadas para cada modelo de veículo, incluindo verificação completa do sistema de freios — discos, pinças e fluido — garantindo frenagem eficiente e segura.",
        highlights: ["Pastilhas para todos os modelos", "Verificação completa do sistema", "Peças de qualidade com NF", "Frenagem eficiente"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "Square"
      }
    ]
  },
  {
    id: "suspensao-direcao",
    name: "Suspensão & Direção",
    icon: "Sliders",
    emoji: "⚙️",
    services: [
      {
        id: "revisao-suspensao",
        name: "Revisão e Reparo de Suspensão",
        slug: "revisao-de-suspensao",
        shortDescription: "Diagnóstico e reparo completo de amortecedores, molas, buchas, terminais e barra estabilizadora.",
        fullDescription: "A suspensão é responsável pelo conforto e pela estabilidade do veículo. Na Carplus, realizamos a revisão completa de todos os componentes: amortecedores, molas, buchas, terminais, barra estabilizadora e suportes. A avaliação identifica folgas, desgaste e danos para orientar os reparos necessários. Solicite um orçamento com as peças indicadas e a mão de obra, e confirme as condições de garantia antes de autorizar.",
        highlights: ["Amortecedores e molas", "Buchas e terminais", "Barra estabilizadora", "Diagnóstico antes do orçamento", "Garantia"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "Sliders"
      },
      {
        id: "amortecedores",
        name: "Troca de Amortecedores",
        slug: "troca-de-amortecedores",
        shortDescription: "Substituição com peças de qualidade para todas as marcas. Estabilidade direcional e conforto restaurados.",
        fullDescription: "Amortecedores defeituosos comprometem seriamente a segurança, a estabilidade direcional e o conforto do ve��culo. Na Carplus, realizamos o diagnóstico preciso e a substituição de amortecedores com peças de qualidade para todos os modelos de carros e SUVs. Após a troca, recomendamos a realização do alinhamento para garantir o melhor desempenho.",
        highlights: ["Dianteiro e traseiro", "Peças de qualidade", "Todos os modelos", "Alinhamento recomendado pós-troca"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "MoveVertical"
      },
      {
        id: "cambagem-caster",
        name: "Cambagem e Caster",
        slug: "cambagem-e-caster",
        shortDescription: "Regulagem precisa dos ângulos de inclinação das rodas para desgaste uniforme e estabilidade perfeita na direção.",
        fullDescription: "A cambagem é o ângulo de inclinação das rodas em relação ao solo. O caster é o ângulo de inclinação do pino mestre que influencia diretamente a estabilidade e o retorno da direção ao centro. Na Carplus, ajustamos cambagem e caster com equipamento computadorizado de alta precisão, prevenindo desgaste irregular dos pneus, melhorando a estabilidade direcional e reduzindo o cansaço ao dirigir.",
        highlights: ["Equipamento computadorizado 3D", "Previne desgaste irregular", "Melhora estabilidade direcional", "Reduz o cansaço ao dirigir"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "Maximize2"
      },
      {
        id: "gabaritagem-eixo",
        name: "Gabaritagem de Eixo",
        slug: "gabaritagem-de-eixo",
        shortDescription: "Medição e ajuste preciso dos eixos dianteiro e traseiro. Previne desgastes e melhora a estabilidade. Essencial pós-colisão.",
        fullDescription: "A gabaritagem de eixo é o processo de medição e ajuste preciso da geometria dos eixos dianteiro e traseiro do veículo. Na Carplus, garantimos que todos os parâmetros estejam dentro da especificação do fabricante, prevenindo desgastes irregulares e melhorando a estabilidade na direção. Serviço essencial após reparos de suspensão ou colisões.",
        highlights: ["Eixo dianteiro e traseiro", "Medição computadorizada", "Especificação do fabricante", "Essencial pós-colisão"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "AlignCenter"
      },
      {
        id: "direcao-hidraulica",
        name: "Reparo de Direção Hidráulica",
        slug: "reparo-de-direcao-hidraulica",
        shortDescription: "Correção de vazamentos, substituição de bomba e mangueiras. Direção suave e precisa restaurada.",
        fullDescription: "O reparo de direção hidráulica na Carplus restabelece a leveza e o controle na direção do veículo. Identificamos e corrigimos vazamentos, substituímos a bomba hidráulica, mangueiras e fluido, garantindo uma direção precisa, suave e segura. Atendemos todos os modelos com direção hidráulica convencional e eletro-hidráulica.",
        highlights: ["Correção de vazamentos", "Substituição de bomba e mangueiras", "Fluido de direção premium", "Direção suave restaurada"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "RotateCw"
      }
    ]
  },
  {
    id: "motor-mecanica",
    name: "Motor & Mecânica",
    icon: "Wrench",
    emoji: "🔧",
    services: [
      {
        id: "revisao-geral",
        name: "Revisão Geral do Veículo",
        slug: "revisao-geral",
        shortDescription: "Inspeção completa de motor, freios, suspensão, pneus, fluidos e elétrica. Laudo técnico detalhado.",
        fullDescription: "A revisão geral na Carplus é uma inspeção completa e detalhada do seu veículo, cobrindo motor, freios, suspensão, pneus, todos os fluidos e sistema elétrico. Identificamos e corrigimos possíveis problemas antes que se tornem sérios e caros. Indicada para revisões de fábrica, pré-viagem ou simplesmente para garantir a segurança do veículo. Emitimos laudo técnico detalhado ao final.",
        highlights: ["Motor, freios, suspensão e elétrica", "Todos os fluidos", "Revisão de fábrica e preventiva", "Laudo técnico detalhado", "Peças com NF"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "Clipboard"
      },
      {
        id: "troca-oleo",
        name: "Troca de Óleo e Filtros",
        slug: "troca-de-oleo",
        shortDescription: "Troca com óleos de alta qualidade (sintético, semissintético, mineral) adequados ao seu veículo. Lubrificação ideal e motor mais duradouro.",
        fullDescription: "A troca de óleo é uma das manutenções mais importantes para a saúde do motor. Na Carplus, realizamos a troca com óleos de alta qualidade — sintético, semissintético e mineral — adequados ao seu veículo e às recomendações do fabricante. Incluímos a troca do filtro de óleo e verificação dos demais fluidos (arrefecimento, direção, freio). O resultado é lubrificação ideal, menos desgaste e maior vida útil do motor.",
        highlights: ["Sintético, semissintético e mineral", "Consulte o filtro e os valores", "Verificação de todos os fluidos", "Conforme fabricante"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "Droplets"
      },
      {
        id: "correia-dentada",
        name: "Troca de Correia Dentada",
        slug: "troca-de-correia-dentada",
        shortDescription: "Substituição preventiva com kit completo (correia + tensor + polias). Inclui verificação da bomba d'água. Evita danos graves ao motor.",
        fullDescription: "A troca de correia dentada é uma das manutenções preventivas mais críticas do veículo. O rompimento da correia dentada pode causar danos gravíssimos ao motor, com custo de reparo muito elevado. Na Carplus, realizamos a substituição completa com kit (correia + tensor + polias) em peças de primeira linha, incluindo verificação e, quando necessário, substituição da bomba d'água. Respeitamos o intervalo recomendado pelo fabricante.",
        highlights: ["Kit completo (correia + tensor + polias)", "Verificação da bomba d'água", "Peças de primeira linha", "Garante o motor", "Garantia"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "Link"
      },
      {
        id: "injecao-eletronica",
        name: "Injeção Eletrônica e Limpeza de Bicos",
        slug: "injecao-eletronica",
        shortDescription: "Diagnóstico de sensores, limpeza ultrassônica dos bicos injetores e reparo do sistema. Desempenho e economia restaurados.",
        fullDescription: "A injeção eletrônica é o sistema responsável pelo fornecimento preciso de combustível ao motor. Com o uso, os bicos injetores acumulam depósitos que reduzem a pulverização de combustível, prejudicando o desempenho e aumentando o consumo. Na Carplus, realizamos a limpeza ultrassônica de bicos injetores, diagnóstico de sensores (MAP, TPS, lambda, temperatura) e reparo completo do sistema, restaurando o desempenho e a economia do veículo.",
        highlights: ["Limpeza ultrassônica", "Diagnóstico de sensores", "Scanner avançado", "Restaura desempenho e economia"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "Zap"
      },
      {
        id: "arrefecimento",
        name: "Sistema de Arrefecimento",
        slug: "sistema-de-arrefecimento",
        shortDescription: "Inspeção e manutenção de radiador, bomba d'água, termostato e fluido. Previne superaquecimento e danos ao motor.",
        fullDescription: "O sistema de arrefecimento é responsável por manter a temperatura ideal do motor. Falhas nesse sistema causam superaquecimento e podem gerar danos graves como a queima da junta do cabeçote. Na Carplus, inspecionamos e realizamos a manutenção completa do sistema: radiador, bomba d'água, mangueiras, termostato e fluido de arrefecimento (aditivo), prevenindo superaquecimento e protegendo seu motor.",
        highlights: ["Radiador, bomba d'água e mangueiras", "Termostato e tampas", "Troca do fluido de arrefecimento", "Previne superaquecimento"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "Thermometer"
      },
      {
        id: "troca-filtros",
        name: "Troca de Filtros",
        slug: "troca-de-filtros",
        shortDescription: "Substituição de filtros de óleo, ar do motor, combustível, cabine e ar-condicionado. Motor limpo e ar interno saudável.",
        fullDescription: "Os filtros do veículo protegem motor, combustível e ar interno de impurezas. Na Carplus, realizamos a troca de todos os tipos de filtro: óleo, ar do motor, combustível, cabine (habitáculo) e filtro do ar-condicionado. Filtros limpos melhoram o desempenho do motor, reduzem o consumo de combustível e garantem qualidade do ar dentro do veículo. Realizamos a troca conforme o plano de manutenção do fabricante.",
        highlights: ["Filtro de óleo, ar e combustível", "Filtro de cabine e ar-condicionado", "Melhora desempenho e economia"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "Filter"
      },
      {
        id: "reparo-motor",
        name: "Reparo de Motor",
        slug: "reparo-de-motor",
        shortDescription: "Diagnóstico e correção de falhas mecânicas, desgaste, vazamentos e falhas de compressão. Vida útil do motor restaurada.",
        fullDescription: "O reparo de motor na Carplus abrange diagnóstico completo e correção de falhas mecânicas, desgaste de peças, vazamentos de óleo e falhas de compressão. Nossa equipe especializada utiliza equipamentos de diagnóstico modernos para identificar a causa raiz do problema e realizar reparos com precisão e qualidade, prolongando a vida útil do motor do seu veículo.",
        highlights: ["Diagnóstico computadorizado", "Correção de vazamentos", "Falhas de compressão", "Peças de qualidade com NF"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "Cpu"
      },
      {
        id: "troca-oleo-cambio",
        name: "Troca de Óleo de Câmbio Automático",
        slug: "troca-de-oleo-de-cambio-automatico",
        shortDescription: "Substituição do fluido ATF específico para cada modelo. Trocas de marcha suaves e longevidade garantidas.",
        fullDescription: "A troca de óleo de câmbio automático é fundamental para o bom funcionamento da transmissão. O fluido ATF (Automatic Transmission Fluid) degrada com o uso e o calor, comprometendo as trocas de marcha e podendo causar danos graves ao câmbio. Na Carplus, realizamos essa manutenção com óleos ATF específicos para cada modelo de veículo, garantindo trocas de marcha suaves e longevidade ao câmbio automático.",
        highlights: ["Fluido ATF específico", "Manual e automático", "Trocas de marcha mais suaves", "Previne danos ao câmbio"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "GitBranch"
      },
      {
        id: "escapamento",
        name: "Sistema de Escapamento",
        slug: "sistema-de-escapamento",
        shortDescription: "Inspeção, reparo e substituição de canos, silencioso e catalisador. Reduz ruídos e garante conformidade ambiental.",
        fullDescription: "O sistema de escapamento é responsável por conduzir os gases do motor para fora do veículo, reduzindo ruídos e emissões. Na Carplus, inspecionamos e reparamos escapamentos, catalisadores e silenciosos com qualidade. Ruídos excessivos, perda de desempenho ou cheiro de gases indicam a necessidade de verificação. Mantemos o desempenho e a conformidade ambiental do seu veículo.",
        highlights: ["Canos, silencioso e catalisador", "Redução de ruídos", "Conformidade ambiental", "Melhora o desempenho"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "Wind"
      },
      {
        id: "ajuste-motor",
        name: "Ajuste e Regulagem de Motor",
        slug: "ajuste-de-motor",
        shortDescription: "Regulagem de válvulas, ignição, velas e correia. Maior eficiência, menor consumo e longevidade ao motor.",
        fullDescription: "O ajuste de motor na Carplus otimiza o desempenho por meio da regulagem precisa de válvulas, sistema de ignição, velas, correia dentada e demais componentes. Um motor bem ajustado opera com maior eficiência, consome menos combustível, polui menos e tem vida útil prolongada. Atendemos todos os modelos nacionais e importados.",
        highlights: ["Válvulas e ignição", "Velas e partida", "Menor consumo", "Todos os modelos"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "SlidersHorizontal"
      }
    ]
  },
  {
    id: "eletrico",
    name: "Elétrico & Diagnóstico",
    icon: "Zap",
    emoji: "⚡",
    services: [
      {
        id: "scanner-automotivo",
        name: "Scanner Automotivo (Diagnóstico Eletrônico)",
        slug: "scanner-automotivo",
        shortDescription: "Scanner multiprotocolo para diagnóstico eletrônico computadorizado, luz de injeção acesa e reset de códigos DTC.",
        fullDescription: "O scanner automotivo na Carplus utiliza equipamento multiprotocolo profissional de última geração para diagnóstico eletrônico de todos os sistemas do veículo. Lemos códigos de falha (DTC) do motor, injeção eletrônica, freios ABS, airbags e transmissão automática. Resetamos alertas de painel com transparência e laudo técnico detalhado. Compatível com carros nacionais e importados.",
        highlights: ["Scanner multiprotocolo profissional", "Diagnóstico de luz de injeção", "Motor, ABS, airbag e câmbio", "Reset de códigos DTC", "Carros nacionais e importados"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "Monitor"
      },
      {
        id: "reparo-eletrico",
        name: "Reparo Elétrico Automotivo",
        slug: "reparo-eletrico",
        shortDescription: "Diagnóstico e reparo de alternador, motor de partida, fiação, fusíveis, iluminação, sensores e módulos eletrônicos.",
        fullDescription: "O reparo elétrico na Carplus engloba diagnóstico e correção de problemas no sistema elétrico automotivo: alternador, motor de partida, fiação, fusíveis, relés, iluminação interna e externa, sensores e módulos eletrônicos. Com equipamentos de diagnóstico modernos e equipe técnica especializada, restabelecemos o funcionamento elétrico com segurança e eficiência.",
        highlights: ["Alternador e motor de partida", "Fiação, fusíveis e relés", "Iluminação e sensores", "Módulos eletrônicos"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "Zap"
      },
      {
        id: "bateria",
        name: "Bateria Automotiva",
        slug: "bateria-automotiva",
        shortDescription: "Teste de carga, manutenção e substituição. Consulte a avaliação do alternador e as condições do serviço.",
        fullDescription: "A bateria é fundamental para o funcionamento elétrico do veículo. Na Carplus, realizamos o teste de carga completo para avaliar a real condição da bateria, limpeza dos terminais, verificação do alternador (que é responsável por carregar a bateria) e substituição quando necessário. Trabalhamos com baterias das melhores marcas para garantir partida confiável e funcionamento correto de todos os sistemas elétricos.",
        highlights: ["Teste de carga completo", "Verificação do alternador", "Melhores marcas", "Limpeza de terminais"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "Battery"
      }
    ]
  },
  {
    id: "ar-condicionado",
    name: "Higienização do Ar-Condicionado e Filtro de Cabine",
    icon: "Snowflake",
    emoji: "❄️",
    services: [
      {
        id: "higienizacao-ac",
        name: "Higienização de Ar-Condicionado",
        slug: "higienizacao-de-ar-condicionado",
        shortDescription: "Higienização do sistema de ar-condicionado para ajudar a reduzir odores. Troca de filtro de cabine sob consulta. Sem recarga de gás ou conserto.",
        fullDescription: "A Carplus, no Portão, realiza higienização do sistema de ar-condicionado e troca do filtro de cabine, serviços distintos que podem ser solicitados juntos. A limpeza ajuda a reduzir odores e impurezas. Consulte o procedimento adequado, o valor e o prazo para seu veículo. Não fazemos recarga de gás, diagnóstico de refrigeração ou conserto do ar-condicionado.",
        highlights: ["Higienização do sistema", "Cuidados com odores e impurezas", "Troca de filtro de cabine sob consulta", "Orçamento conforme o veículo"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "Wind"
      },
      {
        id: "manutencao-ac",
        name: "Troca de Filtro de Cabine",
        slug: "manutencao-de-ar-condicionado",
        shortDescription: "Substituição do filtro de cabine (antipólen) do veículo. Serviço de ar-condicionado limitado à higienização e troca do filtro.",
        fullDescription: "O filtro de cabine ajuda a reter poeira e outras impurezas do ar que entra no veículo. Na Carplus do Portão, consultamos o filtro compatível com o modelo e realizamos a substituição conforme o estado da peça e orientação do fabricante. A troca pode ser combinada com a higienização do sistema. Não realizamos recarga de gás, diagnóstico da refrigeração ou reparos no ar-condicionado.",
        highlights: ["Filtro de cabine compatível", "Troca conforme o veículo", "Higienização sob consulta", "Orçamento antes do serviço"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "Snowflake"
      }
    ]
  },
  {
    id: "especiais",
    name: "Serviços Especiais",
    icon: "Award",
    emoji: "🌟",
    services: [
      {
        id: "inspecao-veicular",
        name: "Inspeção Veicular de Segurança",
        slug: "inspecao-veicular",
        shortDescription: "Avaliação completa de freios, suspensão, pneus, iluminação e mecânica. Relatório detalhado. Ideal para compra de usado.",
        fullDescription: "A inspeção veicular de segurança na Carplus avalia o estado geral do veículo, verificando freios, suspensão, pneus, iluminação, sistema elétrico e todos os componentes mecânicos relevantes. Identificamos problemas antes que se tornem perigosos, garantindo que seu carro esteja dentro dos padrões de segurança para circular com tranquilidade. Ideal para compra e venda de veículos usados.",
        highlights: ["Freios, suspensão e pneus", "Iluminação e elétrica", "Mecânica geral", "Ideal para veículos usados", "Relatório detalhado"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "CheckCircle"
      },
      {
        id: "vans-utilitarios",
        name: "Manutenção de Vans e Utilitários",
        slug: "vans-e-utilitarios",
        shortDescription: "Serviços completos para vans e veículos de carga leve. Pneus específicos, freios reforçados e manutenção preventiva para frotas.",
        fullDescription: "Na Carplus, oferecemos serviços completos para vans e veículos de carga leve. Realizamos manutenção preventiva e corretiva completa: troca de pneus específicos para vans, alinhamento, balanceamento, freios, suspensão, motor e inspeções gerais. Garantimos segurança e eficiência para sua van de passageiros ou frota de veículos comerciais.",
        highlights: ["Pneus específicos para vans", "Freios e suspensão reforçados", "Manutenção preventiva", "Segurança para frotas"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "Truck"
      },
      {
        id: "carros-classicos",
        name: "Manutenção de Carros Clássicos",
        slug: "carros-classicos",
        shortDescription: "Serviços especializados para veículos antigos com respeito à originalidade e ao valor histórico do veículo.",
        fullDescription: "A Carplus oferece serviços especializados para carros clássicos e antigos, com atenção extrema aos detalhes e respeito total pela originalidade dos veículos. Realizamos manutenção preventiva, revisão mecânica completa e reparo elétrico, garantindo que seu clássico rode com segurança e preserve todo o seu valor histórico e sentimental.",
        highlights: ["Respeito pela originalidade", "Manutenção preventiva especializada", "Revisão mecânica e elétrica", "Preserva o valor histórico"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "Clock"
      },
      {
        id: "palheta-para-brisa",
        name: "Instalação de Palhetas",
        slug: "palhetas-de-para-brisa",
        shortDescription: "Substituição rápida de palhetas de para-brisa para visibilidade plena na chuva. Todos os modelos nacionais e importados.",
        fullDescription: "A instalação de palhetas de para-brisa na Carplus garante visibilidade plena durante chuvas, prevenindo acidentes por falta de visão. Substituímos as palhetas desgastadas por modelos de qualidade com encaixe perfeito para o seu veículo, em um serviço rápido e sem complicações. Contamos com palhetas para todos os modelos nacionais e importados.",
        highlights: ["Palhetas para todos os modelos", "Encaixe perfeito", "Serviço rápido", "Visibilidade plena"],
        estimatedTime: "Consulte a agenda e o prazo após avaliação",
        icon: "Droplet"
      }
    ]
  },
  {
    id: "online",
    name: "Loja Online",
    icon: "ShoppingBag",
    emoji: "🛒",
    services: [
      {
        id: "loja-online",
        name: "Compra de Pneus Online",
        slug: "loja-online",
        shortDescription: "Compre pelo site ou WhatsApp com parcelamento em até 10x sem juros e agende a instalação na loja.",
        fullDescription: "A loja online da Carplus permite que você compre pneus e acessórios com praticidade total, de onde estiver. Consulte nosso catálogo completo, compare modelos e marcas, escolha o melhor produto para seu veículo e garanta com segurança. Parcelamos em até 10x sem juros. Após a compra, agende a instalação na nossa loja ou entre em contato pelo WhatsApp para atendimento personalizado.",
        highlights: ["Catálogo completo online", "Parcelamento em até 10x sem juros", "Atendimento pelo WhatsApp", "Agendamento da instalação"],
        estimatedTime: null,
        icon: "ShoppingBag"
      }
    ]
  }
];

// Helper para obter todos os servicos em um array flat
export function getAllServices(): (Service & { categoryId: string; categoryName: string })[] {
  return SERVICE_CATEGORIES.flatMap(category => 
    category.services.map(service => ({
      ...service,
      categoryId: category.id,
      categoryName: category.name
    }))
  );
}

// Helper para buscar um servico pelo slug
export function getServiceBySlug(slug: string): (Service & { categoryId: string; categoryName: string }) | undefined {
  return getAllServices().find(s => s.slug === slug);
}

// Helper para buscar servicos por categoria
export function getServicesByCategory(categoryId: string): Service[] {
  const category = SERVICE_CATEGORIES.find(c => c.id === categoryId);
  return category?.services || [];
}
