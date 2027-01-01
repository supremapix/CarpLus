export interface BlogPost {
  slug: string; title: string; description: string; category: string;
  publishedAt: string; image: string; imageAlt: string; readMinutes: number;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  sources: { label: string; url: string }[];
  relatedLinks: { label: string; href: string }[];
  video?: { id: string; title: string; caption: string; uploadDate?: string };
  faqs?: { question: string; answer: string }[];
}

// Datas REAIS de publicação no YouTube (canal @Carplus-automotiva), por ID do vídeo.
// O Google Search Console exige o campo uploadDate no VideoObject (alerta crítico de 29/12/2026).
// Preencher SOMENTE com a data confirmada na página do vídeo no YouTube ou no YouTube Studio
// (formato AAAA-MM-DD) — nunca estimar. Enquanto um ID não estiver neste mapa (nem no campo
// uploadDate do próprio post), o VideoObject daquele artigo sai sem uploadDate.
export const VIDEO_UPLOAD_DATES: Record<string, string> = {
  "FRSVvo-NW84": "2026-09-24",
  "3DCLHYZjBnw": "2026-09-24",
  "a0C8kpc_eKs": "2026-10-27",
  "_psm6rgS4yQ": "2026-12-11",
  "bk9FPJlmgik": "2026-12-09",
  "YWQAkM1LjQw": "2026-11-25",
};

export const BLOG_POSTS: BlogPost[] = [
{
  "slug": "quanto-custa-revisao-completa-curitiba",
  "title": "Quanto custa uma revisão completa em Curitiba: itens avaliados e fatores de preço",
  "description": "Resposta direta: não existe um valor único e fechado para uma revisão completa — o orçamento muda conforme modelo, ano e quilometragem do carro, os itens avaliados (óleo e filtros, freios, suspensão, correia, velas, fluidos, bateria, pneus e geometria) e as peças que a inspeção pode revelar. Veja cada fator, o que um orçamento sério detalha e como comparar propostas em Curitiba.",
  "category": "Manutenção preventiva",
  "publishedAt": "2027-01-01",
  "image": "/images/blog/quanto-custa-revisao-completa-carplus.jpg",
  "imageAlt": "Equipe revisando carro em revisão completa na Carplus, no Portão, em Curitiba",
  "readMinutes": 7,
  "sections": [
    {
      "heading": "Resposta direta: revisão completa não tem preço único porque cada carro chega em um estado",
      "paragraphs": [
        "Quem pesquisa quanto custa uma revisão completa em Curitiba encontra valores muito diferentes entre oficinas — e a explicação é simples: revisão completa não é um produto de prateleira, é um conjunto de inspeções e trocas que depende do carro que entra na oficina. Um hatch com 40 mil km e manutenção em dia pede basicamente os itens programados do plano de manutenção; um SUV com 120 mil km, sem histórico, pode revelar na inspeção freios no fim da vida, correia para trocar e amortecedores vazando.",
        "Por isso, nenhum orçamento sério de revisão é um número fechado anunciado sem ver o carro. Neste artigo você vê quais itens uma revisão completa avalia, quais fatores realmente compõem o valor, o que um orçamento transparente precisa detalhar item a item e como comparar duas propostas sem comparar serviços diferentes."
      ]
    },
    {
      "heading": "O que uma revisão completa avalia, item a item",
      "paragraphs": [
        "A base da revisão é o plano de manutenção do fabricante para aquela quilometragem: troca de óleo do motor e filtro de óleo, filtro de ar, filtro de combustível (quando aplicável) e filtro de cabine. Sobre essa base, a inspeção cobre o sistema de freios (pastilhas, discos, fluido e flexíveis), a suspensão e a direção (amortecedores, buchas, bieletas, terminais e coxins), a correia dentada e as correias de acessórios com seus tensionadores, e as velas e cabos de ignição.",
        "Completam a avaliação os fluidos (arrefecimento, freio, direção e câmbio, conforme o modelo), a bateria e o sistema de carga, o arrefecimento (mangueiras, válvula termostática, tampa e bomba d'água), o escapamento, as luzes e palhetas, e os pneus com a geometria: calibragem, desgaste, rodízio, alinhamento e balanceamento. É essa lista — e não um pacote genérico — que define o escopo da revisão do seu carro."
      ]
    },
    {
      "heading": "Fator 1: modelo, ano e quilometragem definem o plano de manutenção",
      "paragraphs": [
        "Cada fabricante define intervalos próprios: há carros com troca de óleo a cada 10 mil km e outros a cada 5 mil em uso severo; correias dentadas com troca prevista entre 40 mil e 100 mil km conforme o motor; velas comuns e velas de irídio com vidas úteis bem diferentes. A revisão dos 60 mil km de um modelo não é igual à dos 60 mil km de outro, e o valor acompanha essa diferença.",
        "A quilometragem também muda a probabilidade de itens de desgaste aparecerem: pastilhas, discos, amortecedores e buchas têm vida útil ligada ao uso. Dois carros do mesmo modelo, um com revisões sempre em dia e outro sem histórico, raramente recebem o mesmo orçamento — o segundo precisa primeiro recuperar o que ficou para trás."
      ]
    },
    {
      "heading": "Fator 2: o que a inspeção revela além do programado",
      "paragraphs": [
        "Revisão completa de verdade é inspeção, não só troca programada. É nela que aparecem o vazamento inicial de um amortecedor, a bucha de bandeja trincada, o disco de freio abaixo da espessura mínima, a bateria no fim da vida útil e a mangueira ressecada. Cada item desses entra no orçamento como reparo adicional — separado do programado, explicado e com a peça antiga disponível para conferência.",
        "Desconfie de revisão anunciada por um valor fechado muito abaixo das demais sem lista de itens: ou o escopo é menor do que o nome sugere, ou os itens 'descobertos' depois viram acréscimos sem transparência. O orçamento sério separa o que é manutenção programada do que é reparo revelado pela inspeção, e nada é executado sem a sua autorização."
      ]
    },
    {
      "heading": "Fator 3: peças, especificações e mão de obra",
      "paragraphs": [
        "O mesmo serviço muda de valor conforme a especificação das peças e fluidos: óleo sintético ou semissintético na viscosidade exata do manual, fluido de freio no DOT correto, velas na especificação original e peças de marcas reconhecidas custam diferente de equivalentes genéricos — e entregam durabilidade diferente. Perguntar a marca e a especificação do que será instalado faz parte de comparar orçamentos.",
        "A mão de obra reflete o tempo real de bancada e a complexidade do modelo: trocar a correia dentada de um motor transversal compacto não leva o mesmo tempo que a de um V6, e há modelos em que acessar um componente exige desmontar vários outros. Oficina que detalha horas e itens no orçamento permite comparar com justiça; número solto, sem lista, não permite comparar nada."
      ]
    },
    {
      "heading": "Como comparar orçamentos e pedir o seu no Portão, em Curitiba",
      "paragraphs": [
        "Antes de autorizar, confirme cinco pontos: quais itens do plano de manutenção daquela quilometragem estão incluídos; quais fluidos e filtros serão trocados e com qual especificação; o que a inspeção encontrou além do programado, item a item; a marca das peças orçadas; e se pneus, rodízio e geometria entram na avaliação. Com essas respostas, o menor preço deixa de ser o único critério — passa a valer a revisão que resolve sem retorno. Para itens isolados, veja também os serviços de revisão geral, troca de óleo e manutenção de freios, e o hub de pneus em Curitiba para o conjunto roda/pneu.",
        "A Carplus Pneus e Oficina fica na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, e atende de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Para um orçamento do seu carro, chame no WhatsApp (41) 3082-7282 informando modelo, ano e quilometragem: a inspeção define o valor exato, sem número inventado por telefone. Conteúdo informativo: não substitui a inspeção presencial do veículo."
      ]
    }
  ],
  "sources": [
    {
      "label": "Guia do Auto: revisão completa — itens e intervalos",
      "url": "https://guiadoauto.com.br/revisao-completa/"
    }
  ],
  "relatedLinks": [
    {
      "label": "Revisão geral na Carplus",
      "href": "/servico/revisao-geral"
    },
    {
      "label": "Troca de óleo na Carplus",
      "href": "/servico/troca-de-oleo"
    },
    {
      "label": "Manutenção de freios na Carplus",
      "href": "/servico/manutencao-de-freios"
    },
    {
      "label": "Pneus em Curitiba: hub completo da Carplus",
      "href": "/pneus-curitiba"
    },
    {
      "label": "Falar com a Carplus",
      "href": "/contato"
    }
  ],
  "faqs": [
    {
      "question": "Por que nenhuma oficina séria passa o preço fechado da revisão completa por telefone?",
      "answer": "Porque o valor depende do modelo, do ano e da quilometragem (que definem o plano de manutenção) e do que a inspeção encontra além do programado — freios, correia, suspensão e bateria variam de carro para carro. Um número fechado sem ver o carro seria inventado."
    },
    {
      "question": "O que uma revisão completa precisa incluir, no mínimo?",
      "answer": "Os itens do plano de manutenção daquela quilometragem (óleo e filtros, conforme o fabricante) e a inspeção de freios, suspensão, direção, correias, velas, fluidos, bateria, arrefecimento, escapamento, luzes e pneus com geometria — com relatório do que está bom e do que precisa de atenção."
    },
    {
      "question": "Revisão completa é a mesma coisa que revisão programada da concessionária?",
      "answer": "O escopo técnico é o mesmo: seguir o plano de manutenção do fabricante para a quilometragem. A diferença está em quem executa e no custo de mão de obra e peças. O que importa é o orçamento detalhar item a item, com especificações equivalentes às do manual."
    },
    {
      "question": "Se a inspeção encontrar peças gastas, sou obrigado a trocar na hora?",
      "answer": "Não. O orçamento sério separa o programado do que a inspeção revelou, explica a urgência de cada item (segurança, desgaste avançado ou acompanhamento) e só executa com a sua autorização. Itens de segurança, como freios, merecem prioridade; outros podem ser programados."
    }
  ],
  "video": {
    "id": "_psm6rgS4yQ",
    "title": "Agende a revisão do seu carro antes que a agenda feche! | Carplus Pneus",
    "caption": "Revisão programada evita surpresa na estrada — vídeo do canal oficial Carplus Automotiva no YouTube."
  }
},
{
  "slug": "sonda-lambda-sensor-oxigenio-sinais-quando-trocar-curitiba",
  "title": "Sonda lambda (sensor de oxigênio): consumo alto, marcha lenta irregular e quando trocar",
  "description": "Resposta direta: a sonda lambda mede o oxigênio dos gases de escape para a central ajustar a mistura ar-combustível; quando ela envelhece ou contamina, os sinais clássicos são consumo alto, marcha lenta irregular, perda de desempenho e luz de injeção acesa. Veja a função da sonda pré e pós-catalisador, as causas de falha, como é o diagnóstico com scanner e osciloscópio e quando a troca é realmente necessária.",
  "category": "Motor e injeção eletrônica",
  "publishedAt": "2027-01-01",
  "image": "/images/blog/sonda-lambda-carplus.jpg",
  "imageAlt": "Mecânico trabalhando no compartimento do motor para diagnóstico da sonda lambda na Carplus, no Portão, em Curitiba",
  "readMinutes": 6,
  "sections": [
    {
      "heading": "Resposta direta: sonda lambda cansada aparece primeiro no consumo e na marcha lenta",
      "paragraphs": [
        "A sonda lambda — também chamada de sensor de oxigênio — é o sensor que informa à central de injeção se a mistura ar-combustível está rica ou pobre. Quando ela envelhece, contamina ou tem o circuito de aquecimento queimado, a resposta fica lenta ou travada, a central passa a trabalhar com informação errada e os sintomas aparecem: consumo de combustível sobe, a marcha lenta oscila, o carro perde disposição e, em muitos casos, a luz de injeção acende no painel.",
        "Nem todo consumo alto é sonda lambda: velas gastas, filtro de ar saturado, bicos sujos e pressão de combustível fora do padrão dão sintomas parecidos. Por isso o diagnóstico correto — leitura do sinal da sonda com scanner e osciloscópio — vem antes da troca. Neste artigo você entende a função do sensor, os sintomas, as causas de falha e como se confirma a necessidade de troca."
      ]
    },
    {
      "heading": "O que a sonda lambda faz: mistura certa e catalisador protegido",
      "paragraphs": [
        "Instalada no escapamento, a sonda mede a quantidade de oxigênio que sobra nos gases queimados e envia um sinal de tensão à central várias vezes por segundo. Com essa leitura, a central corrige o tempo de injeção em tempo real para manter a mistura na proporção ideal de funcionamento — o chamado lambda 1. É esse ajuste fino contínuo que mantém consumo, desempenho e emissões sob controle.",
        "A maioria dos carros atuais tem duas sondas: a pré-catalisador, que comanda o ajuste da mistura, e a pós-catalisador, que monitora a eficiência do catalisador comparando o que entra e o que sai dele. Falha na sonda pré afeta diretamente consumo e funcionamento; falha na pós costuma acender a luz de injeção e reprovar o carro em inspeção de emissões, mesmo sem sintoma perceptível ao dirigir."
      ]
    },
    {
      "heading": "Sintomas de sonda lambda com problema",
      "paragraphs": [
        "O sinal mais comum é o consumo que sobe sem mudança no seu trajeto ou no combustível: com a leitura lenta ou travada, a central tende a enriquecer a mistura por segurança. A marcha lenta fica irregular, oscilando ou quase apagando, e o carro pode engasgar em retomadas e perder desempenho em subidas. Cheiro forte de combustível no escapamento e fumaça escura em aceleração acompanham o quadro de mistura rica.",
        "A luz de injeção acesa com códigos de falha relacionados à sonda ou à mistura (resposta lenta, sinal fora da faixa, circuito do aquecedor) é o sintoma que o scanner revela. Em inspeção veicular de emissões, sonda defeituosa é causa frequente de reprovação: sem o ajuste fino da mistura, os gases saem fora do padrão mesmo com o restante do motor em ordem."
      ]
    },
    {
      "heading": "Causas: contaminação, chicote e aquecedor interno",
      "paragraphs": [
        "A sonda trabalha mergulhada em gases quentes e sofre com o tempo: o envelhecimento natural do elemento sensor torna a resposta cada vez mais lenta. A contaminação acelera esse fim — óleo queimado por motor que consome óleo, silicone de vedantes aplicados em excesso, aditivos inadequados e combustível de má qualidade depositam resíduos no elemento sensor e encurtam sua vida.",
        "Nem toda falha é o sensor em si: chicote derretido pelo calor do escapamento, conector oxidado e o circuito do aquecedor interno interrompido produzem os mesmos códigos de falha. A sonda tem um aquecedor elétrico que a coloca em temperatura de trabalho logo após a partida; se ele queima, o sensor demora a responder e a central registra falha. Trocar a sonda sem conferir chicote e alimentação é o caminho clássico para o defeito 'voltar' com a peça nova."
      ]
    },
    {
      "heading": "Diagnóstico: scanner, osciloscópio e o que uma sonda boa mostra",
      "paragraphs": [
        "O diagnóstico começa pelo scanner: códigos de falha, leitura ao vivo do sinal da sonda e dos ajustes de mistura de curto e longo prazo. Uma sonda saudável, com o motor quente e em rotação estável, oscila o sinal de forma rápida e regular entre mistura pobre e rica; sonda cansada oscila devagar, com amplitude menor ou travada em um valor. O osciloscópio (ou o multímetro, de forma mais limitada) confirma a forma e a velocidade dessa onda.",
        "Também se confere a alimentação e o funcionamento do aquecedor, o estado do chicote e do conector e se não há outra causa para a mistura errada — vazamento de vácuo, pressão de combustível e velas entram na mesma avaliação. Só com o sinal condenado e as causas externas descartadas é que a troca é indicada: sensor de oxigênio não se troca 'por garantia' sem evidência, porque o sintoma pode estar em outro ponto da injeção eletrônica."
      ]
    },
    {
      "heading": "Troca da sonda lambda e cuidados, no Portão, em Curitiba",
      "paragraphs": [
        "A troca é feita com o escapamento em temperatura segura de trabalho, usando a sonda na especificação do modelo — rosca, conector e comprimento de chicote corretos — e torque adequado, sem forçar o sensor novo. Depois da instalação, apagam-se os códigos, confere-se o sinal da sonda nova ao vivo e faz-se o teste de rodagem observando consumo e marcha lenta. Se havia causa de contaminação, como consumo de óleo, ela precisa ser tratada para a sonda nova não ter a vida encurtada pelo mesmo motivo.",
        "A Carplus Pneus e Oficina fica na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, e atende de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Se o carro passou a gastar mais, a marcha lenta oscila ou a luz de injeção acendeu, chame no WhatsApp (41) 3082-7282 informando modelo, ano e o sintoma: o diagnóstico com scanner define se a sonda é a causa, sem troca por achismo. Conteúdo informativo: não substitui o diagnóstico presencial do veículo."
      ]
    }
  ],
  "sources": [
    {
      "label": "Guia do Auto: sonda lambda — função, sintomas e troca",
      "url": "https://guiadoauto.com.br/sonda-lambda/"
    }
  ],
  "relatedLinks": [
    {
      "label": "Injeção eletrônica na Carplus",
      "href": "/servico/injecao-eletronica"
    },
    {
      "label": "Scanner automotivo na Carplus",
      "href": "/servico/scanner-automotivo"
    },
    {
      "label": "Sistema de escapamento na Carplus",
      "href": "/servico/sistema-de-escapamento"
    },
    {
      "label": "Falar com a Carplus",
      "href": "/contato"
    }
  ],
  "faqs": [
    {
      "question": "Sonda lambda ruim aumenta mesmo o consumo de combustível?",
      "answer": "Aumenta. Com o sinal lento ou travado, a central perde a referência fina da mistura e tende a injetar mais combustível por segurança. Consumo alto com marcha lenta irregular e luz de injeção acesa é o quadro clássico — mas velas, filtro de ar e bicos precisam ser descartados no diagnóstico."
    },
    {
      "question": "Qual a diferença entre a sonda pré e a pós-catalisador?",
      "answer": "A pré-catalisador comanda o ajuste da mistura ar-combustível em tempo real; a pós-catalisador monitora a eficiência do catalisador. Falha na pré afeta consumo e funcionamento; falha na pós costuma só acender a luz de injeção e reprovar em inspeção de emissões."
    },
    {
      "question": "Posso rodar com a sonda lambda defeituosa?",
      "answer": "O carro geralmente continua andando, mas com consumo maior, emissões fora do padrão e risco de dano ao catalisador pelo excesso de combustível não queimado — um reparo bem mais caro que o sensor. O diagnóstico não deve ser adiado."
    },
    {
      "question": "Trocou a sonda e a luz de injeção voltou: o que pode ser?",
      "answer": "Chicote danificado pelo calor, conector oxidado, aquecedor sem alimentação ou a causa real em outro ponto (vazamento de vácuo, pressão de combustível, velas). Por isso o diagnóstico confere sinal, alimentação e chicote antes de condenar o sensor."
    }
  ],
  "video": {
    "id": "3DCLHYZjBnw",
    "title": "Diagnóstico honesto e transparência para o seu carro | Carplus Curitiba",
    "caption": "Diagnóstico com evidência antes de trocar qualquer peça — vídeo do canal oficial Carplus Automotiva no YouTube."
  }
},
{
  "slug": "quanto-custa-alinhamento-e-balanceamento-curitiba",
  "title": "Quanto custa alinhamento e balanceamento em Curitiba: o que influencia o valor",
  "description": "Resposta direta: não existe um valor único e fechado para alinhamento e balanceamento — o que muda o orçamento é o tipo de equipamento (alinhamento 3D ou convencional), o tamanho do aro, a necessidade de cambagem e caster, o estado da suspensão e se o rodízio entra junto. Veja cada fator, o que um orçamento sério precisa detalhar e como comparar propostas em Curitiba sem cair em cilada.",
  "category": "Pneus e geometria",
  "publishedAt": "2026-12-30",
  "image": "/images/blog/quanto-custa-alinhamento-carplus.jpg",
  "imageAlt": "Carro em alinhamento 3D na Carplus, no Portão, em Curitiba",
  "readMinutes": 6,
  "sections": [
    {
      "heading": "Resposta direta: o valor depende do carro, do equipamento e do que a inspeção encontra",
      "paragraphs": [
        "Quem pesquisa quanto custa alinhamento e balanceamento em Curitiba encontra anúncios com valores bem diferentes — e a diferença quase nunca é só margem da oficina. Alinhamento e balanceamento são serviços cujo trabalho real varia conforme o veículo e o estado dele: um carro popular com suspensão íntegra, alinhado em equipamento 3D, é um serviço; um utilitário com aro grande, cambagem fora do especificado e uma bieleta com folga é outro serviço, com mais tempo de bancada e peças envolvidas.",
        "Por isso, orçamento sério de geometria não é um número solto no anúncio: é o resultado de medir o carro. Neste artigo, em vez de um preço fechado — que seria inventado sem ver o seu carro — você vê exatamente quais fatores compõem o valor, o que perguntar antes de autorizar e como comparar dois orçamentos sem comparar coisas diferentes."
      ]
    },
    {
      "heading": "Fator 1: tipo de equipamento — alinhamento 3D ou convencional",
      "paragraphs": [
        "O alinhamento 3D mede os ângulos das rodas com câmeras e alvos refletivos, comparando cada medida com a especificação de fábrica daquele modelo, e mostra na tela o antes e o depois de cada ângulo. É um equipamento mais caro de adquirir e manter calibrado, e o serviço tende a refletir isso — em troca, o ajuste é mais preciso e o relatório prova o que foi corrigido.",
        "O alinhamento convencional, por fio ou por prumo, depende muito mais da experiência de quem executa e não gera o mesmo nível de conferência. Ao comparar orçamentos, pergunte qual equipamento será usado: dois preços diferentes podem significar dois serviços diferentes, e o mais barato nem sempre entrega a mesma medição."
      ]
    },
    {
      "heading": "Fator 2: tamanho do aro, tipo de veículo e trabalho de bancada",
      "paragraphs": [
        "Rodas maiores e pneus de perfil baixo pedem mais cuidado na fixação dos alvos e na conferência, e picapes, SUVs e utilitários têm geometria e acesso aos pontos de ajuste diferentes dos carros compactos. Carros com suspensão modificada, rebaixados ou com histórico de batida também podem exigir mais tempo de medição e tentativa de ajuste.",
        "Outro ponto que muda o trabalho: em alguns modelos, o ajuste de convergência é simples; em outros, cambagem e caster só mudam com calços, parafusos excêntricos ou intervenção em componentes. Quando o orçamento prevê esse trabalho extra, ele precisa estar descrito — ajuste que não existe no projeto do carro não pode ser 'vendido' como se existisse."
      ]
    },
    {
      "heading": "Fator 3: cambagem, caster e o estado da suspensão",
      "paragraphs": [
        "Alinhar um carro com a suspensão íntegra é ajustar ângulos dentro da faixa prevista. Se a inspeção encontra folga em bieleta, bucha rasgada, amortecedor vazando ou terminal de direção gasto, a geometria não 'segura' o ajuste: o carro volta a puxar e a comer pneu em pouco tempo. Nesses casos, o orçamento correto separa o que é alinhamento do que é reparo prévio — e o valor final muda porque o serviço real mudou.",
        "Desconfie de orçamento que promete corrigir cambagem fora do especificado sem tocar em nenhuma peça e sem explicar como: em muitos carros, cambagem muito fora é sintoma de componente empenado ou desgastado, não um simples ajuste. O diagnóstico antes do reparo é o que separa gasto necessário de gasto repetido."
      ]
    },
    {
      "heading": "Fator 4: balanceamento, rodízio e o que está (ou não) incluso",
      "paragraphs": [
        "No balanceamento, o valor varia com o tamanho da roda e com a quantidade de contrapesos necessária — e um pneu muito deformado ou uma roda empenada podem não balancear bem por mais peso que se coloque, o que também precisa ser dito na hora. Pergunte se o orçamento inclui desmontar e conferir as quatro rodas ou só as dianteiras, e se os contrapesos estão inclusos.",
        "O rodízio de pneus, quando feito junto, aproveita o carro já no elevador e as rodas já fora, e costuma sair mais em conta do que como serviço isolado depois. O mesmo vale para a calibragem e a conferência do estepe. Um orçamento completo detalha item a item: alinhamento, balanceamento das rodas, rodízio, contrapesos e eventuais reparos — é essa lista que permite comparar propostas de oficinas diferentes com justiça."
      ]
    },
    {
      "heading": "Como comparar orçamentos e pedir o seu no Portão, em Curitiba",
      "paragraphs": [
        "Antes de autorizar, confirme cinco pontos: qual equipamento será usado; quais ângulos serão medidos e ajustados; se o balanceamento cobre as quatro rodas; se há folga ou peça gasta que precise entrar no orçamento; e se você recebe a medição de antes e depois. Com essas respostas, o menor preço deixa de ser o único critério — e passa a valer o serviço que resolve sem retorno.",
        "A Carplus Pneus e Oficina fica na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, e atende de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Para um orçamento do seu carro, chame no WhatsApp (41) 3082-7282 informando modelo, ano e medida do pneu: a avaliação da geometria e da suspensão define o valor exato, sem número inventado por telefone. Conteúdo informativo: não substitui a inspeção presencial do veículo."
      ]
    }
  ],
  "sources": [
    {
      "label": "Guia do Auto: alinhamento e balanceamento — quando fazer",
      "url": "https://guiadoauto.com.br/alinhamento-e-balanceamento/"
    }
  ],
  "relatedLinks": [
    {
      "label": "Alinhamento 3D na Carplus",
      "href": "/servico/alinhamento-3d"
    },
    {
      "label": "Alinhamento e balanceamento na Carplus",
      "href": "/servico/alinhamento-e-balanceamento"
    },
    {
      "label": "Pneus em Curitiba: hub completo da Carplus",
      "href": "/pneus-curitiba"
    },
    {
      "label": "Falar com a Carplus",
      "href": "/contato"
    }
  ],
  "faqs": [
    {
      "question": "Por que os preços de alinhamento e balanceamento variam tanto em Curitiba?",
      "answer": "Porque o serviço real varia: tipo de equipamento (3D ou convencional), tamanho do aro, tipo de veículo, necessidade de ajustar cambagem e caster, estado da suspensão e o que está incluso (rodízio, contrapesos, balanceamento das quatro rodas). Dois orçamentos com valores diferentes podem ser dois serviços diferentes."
    },
    {
      "question": "Alinhamento 3D é sempre mais caro que o convencional?",
      "answer": "Tende a custar mais, porque o equipamento 3D é mais caro e gera relatório com a medição de antes e depois de cada ângulo, comparada à especificação de fábrica. A precisão e a conferência do resultado fazem parte do que está sendo pago."
    },
    {
      "question": "Cambagem fora do lugar entra no mesmo orçamento do alinhamento?",
      "answer": "Nem sempre. Em muitos carros a cambagem não tem ajuste de fábrica: se ela está muito fora, costuma haver componente desgastado ou empenado, e o reparo dessa peça é um serviço à parte, que precisa estar detalhado no orçamento antes da autorização."
    },
    {
      "question": "Vale a pena fazer rodízio junto com alinhamento e balanceamento?",
      "answer": "Em geral, sim: o carro já está no elevador e as rodas já foram retiradas para o balanceamento, então o rodízio aproveita a mesma mão de obra e mantém o desgaste dos pneus uniforme, protegendo o resultado da geometria."
    }
  ],
  "video": {
    "id": "FRSVvo-NW84",
    "title": "Carplus Pneus e Oficina Mecânica em Curitiba",
    "caption": "Conheça a estrutura da Carplus no Portão — vídeo do canal oficial Carplus Automotiva no YouTube."
  }
},
{
  "slug": "bieletas-barra-estabilizadora-sinais-quando-trocar-curitiba",
  "title": "Bieletas e barra estabilizadora: batida seca em lombada, estalos e quando trocar",
  "description": "Resposta direta: batida seca e oca ao passar em lombada, buraco ou valeta em baixa velocidade, e estalos ao manobrar ou em curvas leves, são os sintomas clássicos de bieleta com folga ou bucha da barra estabilizadora gasta. Veja a função de cada peça, como diferenciar de amortecedor e bandeja, o risco de adiar e como é o diagnóstico e a troca em Curitiba.",
  "category": "Suspensão e rodas",
  "publishedAt": "2026-12-30",
  "image": "/images/blog/bieletas-barra-estabilizadora-carplus.jpg",
  "imageAlt": "Carros no elevador para inspeção de suspensão e bieletas na Carplus, no Portão, em Curitiba",
  "readMinutes": 6,
  "sections": [
    {
      "heading": "Resposta direta: batida seca em lombada em baixa velocidade aponta para a bieleta",
      "paragraphs": [
        "O sintoma clássico da bieleta com folga é uma batida seca, oca, de 'toc-toc', que aparece ao passar em lombada, buraco, valeta ou quebra-molas em baixa velocidade — justamente quando a suspensão trabalha devagar e outros ruídos não mascaram o som. Em velocidade de avenida ou estrada, com o conjunto sob carga constante, o barulho muitas vezes some, o que faz muita gente achar que 'não é nada'.",
        "Estalos ao manobrar, ao sair de uma vaga ou em curvas leves acompanham o quadro quando a folga aumenta. Se o seu carro bate seco na frente ao passar em lombada, a bieleta e as buchas da barra estabilizadora são as primeiras peças a inspecionar — são itens de desgaste, de troca relativamente simples quando diagnosticados cedo, e que protegem o restante da suspensão."
      ]
    },
    {
      "heading": "O que a barra estabilizadora e as bieletas fazem",
      "paragraphs": [
        "A barra estabilizadora é uma barra de aço que liga os dois lados da suspensão do mesmo eixo. Em curva, quando a carroceria inclina, a barra torce e transfere parte da força para o outro lado, reduzindo a rolagem da carroceria e mantendo os pneus melhor apoiados no chão. Ela é fixada à carroceria por buchas de borracha e às suspensões pelas bieletas.",
        "A bieleta é a haste curta que faz essa ligação, com articulações nas extremidades — rótulas pequenas protegidas por coifas de borracha. É essa articulação que desgasta: a coifa rasga, entra sujeira, a graxa sai e surge a folga que produz a batida seca. As buchas da barra, por sua vez, ressecam e folgam, gerando rangido ou batida mais difusa ao torcer a barra."
      ]
    },
    {
      "heading": "Bieleta, amortecedor ou bandeja? Como diferenciar a batida",
      "paragraphs": [
        "Amortecedor desgastado costuma dar batida mais 'pesada' acompanhada de carroceria que continua balançando depois do obstáculo, além de vazamento visível no corpo do amortecedor. Bucha de bandeja rasgada tende a ranger ou bater ao arrancar e frear, com sensação de folga na direção. Coxim de amortecedor gasto bate em buraco junto com estalo ao esterçar parado.",
        "A bieleta tem assinatura própria: batida seca e repetida em piso irregular em baixa velocidade, dos dois lados do obstáculo, sem o carro balançar a mais. No elevador, a conferência é direta — força-se a bieleta com a mão e sente-se a folga na articulação, e inspecionam-se as coifas e as buchas da barra. Diagnosticar antes de trocar evita substituir amortecedor bom por causa de uma bieleta folgada."
      ]
    },
    {
      "heading": "O risco de adiar a troca",
      "paragraphs": [
        "Com a bieleta folgada, a barra estabilizadora trabalha com atraso e folga: em curva, a carroceria inclina mais, a resposta da direção fica menos precisa e os pneus apoiam pior — justamente nas situações em que estabilidade importa. A batida constante também é esforço repetido sobre os pontos de fixação e sobre as demais peças da suspensão, que passam a receber impactos que a barra deveria absorver de forma progressiva.",
        "No limite, uma bieleta muito desgastada pode se soltar da articulação, deixando a barra desconectada de um lado: o carro perde parte do controle de rolagem e o barulho vira batida forte a cada irregularidade. É o tipo de peça que custa pouco em relação ao conjunto da suspensão — adiar não economiza, só transfere o desgaste para itens mais caros."
      ]
    },
    {
      "heading": "Diagnóstico e troca: folga na articulação, par do eixo e geometria",
      "paragraphs": [
        "O diagnóstico combina o teste de rodagem em piso irregular em baixa velocidade com a inspeção no elevador: folga nas articulações das bieletas dos dois lados, estado das coifas, buchas da barra estabilizadora ressecadas ou folgadas e uma conferência geral da suspensão — buchas de bandeja, terminais e amortecedores — porque batidas na frente raramente vêm de uma peça só quando o carro já tem uso.",
        "Troca-se a bieleta com folga confirmada; quando a do outro lado do mesmo eixo apresenta desgaste próximo, a troca do par mantém o comportamento equilibrado. Se algum componente de suspensão for desmontado no processo, confere-se a geometria ao final. Depois da troca, o teste é o mesmo piso de antes: lombada e buraco em baixa velocidade, sem a batida seca."
      ]
    },
    {
      "heading": "Bieletas e barra estabilizadora no Portão, em Curitiba",
      "paragraphs": [
        "A Carplus Pneus e Oficina fica na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, e atende de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Se o carro bate seco em lombada, estala ao manobrar ou range em curva, chame no WhatsApp (41) 3082-7282 informando modelo, ano do carro e em que situação o barulho aparece. Conteúdo informativo: não substitui a inspeção presencial do veículo."
      ]
    }
  ],
  "sources": [
    {
      "label": "Guia do Auto: bieleta — sinais e troca",
      "url": "https://guiadoauto.com.br/bieleta/"
    }
  ],
  "relatedLinks": [
    {
      "label": "Revisão de suspensão na Carplus",
      "href": "/servico/revisao-de-suspensao"
    },
    {
      "label": "Suspensão e direção na Carplus",
      "href": "/servico/suspensao-direcao"
    },
    {
      "label": "Alinhamento 3D na Carplus",
      "href": "/servico/alinhamento-3d"
    },
    {
      "label": "Falar com a Carplus",
      "href": "/contato"
    }
  ],
  "faqs": [
    {
      "question": "Batida seca ao passar em lombada é sempre bieleta?",
      "answer": "É a causa mais clássica: a folga na articulação da bieleta bate justamente em baixa velocidade, em lombada, buraco e valeta. Mas bucha da barra estabilizadora, coxim de amortecedor e bucha de bandeja também batem — a inspeção no elevador, forçando cada peça, identifica a origem antes da troca."
    },
    {
      "question": "Bieleta gasta afeta a estabilidade do carro?",
      "answer": "Afeta. Com folga, a barra estabilizadora responde com atraso, a carroceria inclina mais em curva e os pneus apoiam pior. Em desgaste extremo, a bieleta pode se soltar e desconectar a barra de um lado."
    },
    {
      "question": "Precisa trocar as bieletas dos dois lados juntas?",
      "answer": "Troca-se a que tem folga confirmada. Se a do outro lado do mesmo eixo estiver com desgaste próximo, trocar o par mantém o comportamento equilibrado da barra estabilizadora e evita um retorno breve à oficina."
    },
    {
      "question": "Depois de trocar a bieleta precisa alinhar?",
      "answer": "A troca simples da bieleta, sem desmontar outros componentes, em geral não altera a geometria. Se bandeja, terminal ou outro item da suspensão for mexido no mesmo serviço, a conferência do alinhamento ao final é recomendada."
    }
  ],
  "video": {
    "id": "a0C8kpc_eKs",
    "title": "Buchas da suspensão: quando verificar e por que elas são importantes | Carplus",
    "caption": "Peças de borracha e articulações da suspensão trabalham juntas — vídeo do canal oficial Carplus Automotiva no YouTube."
  }
},
{
  "slug": "rolamento-de-roda-zumbido-quando-trocar-curitiba",
  "title": "Rolamento de roda: zumbido ou ronco que muda em curva, folga na roda e a relação com pneu e alinhamento",
  "description": "Resposta direta: zumbido ou ronco contínuo que cresce com a velocidade e muda de intensidade ao fazer curva — some ou alivia virando para um lado e aumenta para o outro — é o sintoma clássico do rolamento de roda desgastado. Veja como diferenciar de pneu e de alinhamento, o risco de rodar com folga e quando trocar em Curitiba.",
  "category": "Suspensão e rodas",
  "publishedAt": "2026-12-28",
  "image": "/images/blog/rolamento-roda-carplus.jpg",
  "imageAlt": "Roda de carro em inspeção de rolamento na Carplus, no Portão, em Curitiba",
  "readMinutes": 6,
  "sections": [
    {
      "heading": "Resposta direta: ronco que muda em curva aponta para o rolamento de roda",
      "paragraphs": [
        "O rolamento de roda é o conjunto que permite à roda girar livremente sobre o eixo, sustentando o peso do carro. Quando ele desgasta, o sintoma clássico é um zumbido ou ronco contínuo — parecido com o som de pneu fora de estrada ou de um avião distante — que começa discreto em velocidade de avenida, cresce conforme a velocidade aumenta e, principalmente, muda de intensidade ao fazer curva: ao virar para um lado o ronco alivia ou some, e ao virar para o outro ele aumenta.",
        "Isso acontece porque, em curva, o peso do carro se transfere para as rodas do lado externo: a roda carregada força o rolamento defeituoso e o ruído cresce; a roda aliviada silencia. É essa combinação — ronco proporcional à velocidade, que muda em curva e não muda ao tirar o pé do acelerador — que separa o rolamento de outros ruídos de transmissão e de suspensão."
      ]
    },
    {
      "heading": "Rolamento, pneu ou alinhamento? Como diferenciar o ronco",
      "paragraphs": [
        "Pneu também ronca: pneu com desgaste irregular em escamas (serrilhado), pneu muito rodado ou de desenho agressivo produz ruído que acompanha a velocidade — mas ele não muda de forma tão nítida em curva e costuma mudar de tom conforme o tipo de asfalto. Se o ronco muda ao trocar de pista ou de rua, desconfie primeiro do pneu; se muda em curva no mesmo asfalto, desconfie do rolamento.",
        "Desalinhamento, por si, não faz ronco: ele desgasta o pneu de forma irregular — e é esse desgaste que passa a roncar. Por isso rolamento e alinhamento se confundem: um pneu serrilhado por falta de geometria imita o sintoma. A inspeção levanta a roda, gira à mão sentindo aspereza e vibração no rolamento, confere folga e examina a banda de rodagem do pneu antes de condenar qualquer peça."
      ]
    },
    {
      "heading": "Folga na roda e outros sinais que acompanham o ronco",
      "paragraphs": [
        "Com o desgaste avançado, surge folga: com o carro no elevador, a roda balança quando forçada com as mãos na vertical e na horizontal, além do movimento normal da direção. Outros sinais que podem acompanhar são vibração leve no volante ou no assoalho em velocidade de estrada, aquecimento anormal do cubo após rodar e, nos carros com ABS, luz de ABS acendendo — o sensor de velocidade da roda lê o anel magnético que fica no próprio rolamento, e a folga gera leitura errada.",
        "No início, porém, pode não haver folga nenhuma perceptível à mão — só o ronco. Rolamento moderno é unidade selada (cubo com rolamento integrado): não se desmonta, não se engraxa e não se 'aperta'; quando apresenta ruído ou folga, a solução é a substituição do conjunto daquela roda."
      ]
    },
    {
      "heading": "O risco de adiar: do ronco ao travamento da roda",
      "paragraphs": [
        "O rolamento com desgaste piora de forma progressiva e cada vez mais rápida: as esferas e as pistas internas vão se marcando, a folga aumenta e o calor gerado acelera a degradação da graxa interna. No estágio final, o rolamento pode travar ou se desintegrar — e uma roda que trava ou se solta em movimento é situação de perda de controle do veículo.",
        "Mesmo antes desse extremo, rodar meses com o rolamento roncando cobra de outros componentes: a vibração e a folga castigam o pneu (desgaste irregular), o sensor do ABS e o próprio cubo. Ronco novo que muda em curva é problema de agendamento próximo, não de deixar para a próxima revisão anual."
      ]
    },
    {
      "heading": "Diagnóstico e troca: teste de curva, elevador e geometria depois",
      "paragraphs": [
        "O diagnóstico combina o teste de rodagem — ouvir o ronco em velocidade constante e em curvas suaves para os dois lados, para localizar a roda — com a inspeção no elevador: girar cada roda à mão sentindo aspereza, conferir folga e verificar o estado e o desgaste dos pneus, que podem ser causa ou consequência do problema.",
        "Confirmado o rolamento, troca-se o conjunto da roda afetada (não é obrigatório trocar o par do mesmo eixo, a menos que o outro lado apresente os mesmos sinais) e confere-se a geometria do carro ao final se algum componente de suspensão ou direção tiver sido desmontado — e porque o alinhamento correto protege o pneu novo e o rolamento novo de desgaste precoce."
      ]
    },
    {
      "heading": "Rolamento de roda no Portão, em Curitiba",
      "paragraphs": [
        "A Carplus Pneus e Oficina fica na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, e atende de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Se o carro está roncando em velocidade, o ruído muda em curva ou apareceu folga na roda, chame no WhatsApp (41) 3082-7282 informando modelo, ano do carro e o sintoma percebido. Conteúdo informativo: não substitui a inspeção presencial do veículo."
      ]
    }
  ],
  "sources": [
    {
      "label": "Guia do Auto: rolamento de roda — sinais e troca",
      "url": "https://guiadoauto.com.br/rolamento-de-roda/"
    }
  ],
  "relatedLinks": [
    {
      "label": "Revisão de suspensão na Carplus",
      "href": "/servico/revisao-de-suspensao"
    },
    {
      "label": "Suspensão e direção na Carplus",
      "href": "/servico/suspensao-direcao"
    },
    {
      "label": "Alinhamento 3D na Carplus",
      "href": "/servico/alinhamento-3d"
    },
    {
      "label": "Falar com a Carplus",
      "href": "/contato"
    }
  ],
  "faqs": [
    {
      "question": "Zumbido que muda em curva é sempre rolamento de roda?",
      "answer": "É a causa mais clássica: o ronco cresce com a velocidade e muda quando o peso se transfere em curva. Mas pneu com desgaste serrilhado também ronca e pode imitar o sintoma — o teste de rodagem e a inspeção da roda no elevador diferenciam rolamento, pneu e geometria."
    },
    {
      "question": "Rolamento de roda tem conserto ou só troca?",
      "answer": "Nos carros atuais o rolamento é uma unidade selada integrada ao cubo: não se desmonta, não se engraxa e não se ajusta. Com ruído ou folga confirmados, a solução é substituir o conjunto daquela roda."
    },
    {
      "question": "Precisa trocar os rolamentos dos dois lados juntos?",
      "answer": "Não é obrigatório. Troca-se a roda com defeito confirmado; o outro lado só entra na troca se apresentar os mesmos sinais de ruído ou folga na inspeção."
    },
    {
      "question": "Posso continuar rodando com o rolamento roncando?",
      "answer": "Por pouco tempo e sem adiar: o desgaste acelera, surgem folga e vibração e, no estágio final, o rolamento pode travar. Agende a inspeção nos próximos dias ao perceber o ronco que muda em curva."
    }
  ],
  "video": {
    "id": "3DCLHYZjBnw",
    "title": "Diagnóstico honesto e transparência para o seu carro | Carplus Curitiba",
    "caption": "Diagnóstico antes do reparo na Carplus — vídeo do canal oficial Carplus Automotiva no YouTube."
  }
},
{
  "slug": "coxim-do-motor-vibracao-sinais-quando-trocar-curitiba",
  "title": "Coxim do motor: vibração em marcha lenta, tranco ao engatar e o que faz o coxim hidráulico",
  "description": "Resposta direta: vibração excessiva em marcha lenta, sentida no volante, no banco e nos retrovisores, que diminui ao acelerar, e tranco ou 'soco' ao engatar a marcha ou ao tirar o pé do acelerador são os sintomas clássicos de coxim do motor rompido. Veja os tipos de coxim, o hidráulico, os sinais visuais e quando trocar em Curitiba.",
  "category": "Motor e manutenção",
  "publishedAt": "2026-12-28",
  "image": "/images/blog/coxim-motor-carplus.jpg",
  "imageAlt": "Mecânico da Carplus inspecionando o compartimento do motor e os coxins, no Portão, em Curitiba",
  "readMinutes": 6,
  "sections": [
    {
      "heading": "Resposta direta: vibração em marcha lenta que some ao acelerar aponta para o coxim",
      "paragraphs": [
        "Os coxins são os apoios que prendem o motor e o câmbio à carroceria, com uma parte de borracha (e, em muitos modelos, uma câmara hidráulica interna) que absorve a vibração natural do motor. Quando um coxim rasga, afunda ou perde o fluido interno, o motor passa a transmitir a vibração direto para a carroceria: o carro vibra parado em marcha lenta — no volante, no banco, nos retrovisores e até no painel — e a vibração diminui ou some ao acelerar, quando o motor se apoia de outro jeito.",
        "O segundo sintoma clássico é o tranco: um 'soco' seco ao engatar o D ou a ré no câmbio automático, ao soltar a embreagem ou nas transições de acelera e desacelera. É o motor se deslocando mais do que deveria dentro do cofre, porque o apoio que deveria segurá-lo está rompido."
      ]
    },
    {
      "heading": "Coxim de borracha, coxim hidráulico e coxim do câmbio",
      "paragraphs": [
        "O coxim simples é um bloco de borracha vulcanizada entre suportes de metal: com anos de calor, óleo e esforço, a borracha resseca, trinca e rasga, e o suporte afunda — o motor fica visivelmente mais baixo ou torto de um lado. O coxim hidráulico, comum em carros médios e automáticos, tem uma câmara com fluido interno que amortece melhor a vibração em marcha lenta; quando ele vaza ou a membrana interna rompe, o sintoma aparece justamente parado, em lenta, e pode haver mancha de fluido sob o suporte.",
        "Além dos coxins do motor (geralmente dois ou três), há o coxim do câmbio e, em muitos modelos, um coxim inferior tipo 'tirante' ou 'raquete', que limita o balanço do conjunto ao acelerar e frear o motor. Tranco ao engatar costuma envolver esse coxim inferior ou o do câmbio; vibração em lenta, os laterais do motor. A inspeção identifica qual — trocar todos sem diagnóstico é gasto desnecessário."
      ]
    },
    {
      "heading": "Sinais visuais e o que a vibração NÃO é",
      "paragraphs": [
        "Na inspeção visual e com o motor sendo forçado com segurança (freio acionado, engatando D e ré em carro automático), observa-se o deslocamento excessivo do motor, borracha trincada ou rasgada, suporte afundado, vazamento no coxim hidráulico e batida de metal com metal. Motor 'pulando' ao engatar é sinal forte de coxim rompido.",
        "Mas nem toda vibração é coxim: marcha lenta irregular por velas, bobinas, injeção ou corpo de borboleta sujo também faz o carro vibrar parado — só que, nesse caso, o motor oscila a rotação e pode falhar, e a vibração acompanha a falha. Volante vibrando em velocidade, por sua vez, costuma ser balanceamento ou pneu. Separar vibração de motor desregulado, de coxim e de roda é o papel do diagnóstico antes da troca."
      ]
    },
    {
      "heading": "O que acontece se rodar com o coxim rompido",
      "paragraphs": [
        "Com um coxim rompido, os demais coxins passam a receber o esforço que não era deles e desgastam em cadeia — adiar a troca de um costuma virar a troca de dois ou três depois. O deslocamento excessivo do motor também força componentes vizinhos: mangueiras, chicotes, tubulações, escapamento e as juntas homocinéticas trabalham fora do ângulo previsto e desgastam mais rápido.",
        "No limite, o tranco constante incomoda, a vibração se espalha pela carroceria e podem surgir ruídos de batida a cada saída e a cada troca de marcha. Coxim é peça de desgaste silenciosa até romper — por isso entra na inspeção visual das revisões, principalmente em carros com mais anos de uso."
      ]
    },
    {
      "heading": "Troca do coxim: peça correta, posição e torque",
      "paragraphs": [
        "A troca exige apoiar o motor com equipamento adequado, substituir o coxim defeituoso pelo modelo correto para aquele motor e câmbio (há variações por motorização no mesmo carro) e reapertar os suportes com o torque especificado. Coxim de qualidade inferior ou fora da especificação devolve a vibração em pouco tempo — é peça em que a especificação importa mais do que parece.",
        "Depois da troca, a conferência é prática: marcha lenta sem vibração anormal na carroceria, engates sem tranco e motor sem deslocamento excessivo ao forçar. Se a vibração persistir, a investigação volta ao funcionamento do motor (ignição e injeção), porque coxim novo não corrige lenta irregular de motor desregulado."
      ]
    },
    {
      "heading": "Coxim do motor no Portão, em Curitiba",
      "paragraphs": [
        "A Carplus Pneus e Oficina fica na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, e atende de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Se o carro vibra em marcha lenta, dá tranco ao engatar ou o motor parece solto ao acelerar, chame no WhatsApp (41) 3082-7282 informando modelo, ano do carro e o sintoma percebido. Conteúdo informativo: não substitui a inspeção presencial do veículo."
      ]
    }
  ],
  "sources": [
    {
      "label": "Guia do Auto: coxim do motor — sinais e troca",
      "url": "https://guiadoauto.com.br/coxim-do-motor/"
    }
  ],
  "relatedLinks": [
    {
      "label": "Manutenção de motor na Carplus",
      "href": "/servico/manutencao-motor"
    },
    {
      "label": "Ajuste de motor na Carplus",
      "href": "/servico/ajuste-de-motor"
    },
    {
      "label": "Revisão geral na Carplus",
      "href": "/servico/revisao-geral"
    },
    {
      "label": "Falar com a Carplus",
      "href": "/contato"
    }
  ],
  "faqs": [
    {
      "question": "Vibração em marcha lenta é sempre coxim do motor?",
      "answer": "Não. É o sintoma clássico do coxim rompido ou afundado, mas marcha lenta irregular por velas, bobinas ou injeção também vibra — nesse caso a rotação oscila e o motor pode falhar. A inspeção do deslocamento do motor e dos suportes diferencia as causas."
    },
    {
      "question": "Tranco ao engatar o D ou a ré pode ser coxim?",
      "answer": "Sim. Com o coxim do câmbio ou o coxim inferior (tirante) rompido, o conjunto motor/câmbio se desloca demais ao engatar e ao acelerar, produzindo o 'soco' seco. O teste forçando o motor com o freio acionado mostra o deslocamento."
    },
    {
      "question": "Coxim hidráulico tem diferença do coxim comum?",
      "answer": "Tem: ele possui uma câmara interna com fluido que amortece melhor a vibração em marcha lenta. Quando vaza ou a membrana rompe, a vibração aparece justamente com o carro parado em lenta, e pode haver mancha de fluido sob o suporte."
    },
    {
      "question": "Precisa trocar todos os coxins de uma vez?",
      "answer": "Não necessariamente. Troca-se o coxim com defeito confirmado; os demais são inspecionados. Mas rodar muito tempo com um rompido sobrecarrega os outros, que podem acabar precisando de troca em seguida."
    }
  ],
  "video": {
    "id": "_psm6rgS4yQ",
    "title": "Agende a revisão do seu carro antes que a agenda feche! | Carplus Pneus",
    "caption": "Revisão preventiva em dia evita desgaste em cadeia — vídeo do canal oficial Carplus Automotiva no YouTube."
  }
},
{
  "slug": "correia-de-acessorios-serpentina-quando-trocar-curitiba",
  "title": "Correia de acessórios (serpentina/poly-V): o que ela toca, sinais de desgaste e por que ela não é a correia dentada",
  "description": "Resposta direta: a correia de acessórios — também chamada de serpentina ou poly-V — é a correia externa que toca alternador, bomba da direção, compressor do ar-condicionado e, em alguns motores, a bomba d'água. Chiado ao ligar, rachaduras, direção pesada e bateria descarregando são sinais de desgaste. Veja a diferença para a correia dentada e quando trocar em Curitiba.",
  "category": "Motor e manutenção",
  "publishedAt": "2026-12-27",
  "image": "/images/blog/correia-acessorios-carplus.jpg",
  "imageAlt": "Mecânico da Carplus verificando a correia de acessórios no compartimento do motor, no Portão, em Curitiba",
  "readMinutes": 6,
  "sections": [
    {
      "heading": "Resposta direta: a correia de acessórios toca os periféricos do motor — se ela arrebenta, o carro para",
      "paragraphs": [
        "A correia de acessórios, também chamada de correia serpentina ou poly-V, é a correia longa e externa, visível no compartimento do motor, que recebe o giro do virabrequim e toca os periféricos: alternador (que carrega a bateria), bomba da direção hidráulica, compressor do ar-condicionado e, em alguns motores, também a bomba d'água. Nos motores atuais, uma única correia serpenteia por todas essas polias — daí o nome serpentina.",
        "Ela é diferente da correia dentada: a dentada fica protegida por capa, sincroniza o comando de válvulas com o virabrequim e a sua quebra pode danificar o motor por dentro. A de acessórios não sincroniza nada — mas, se arrebentar, o carro perde na hora direção assistida, ar-condicionado e carga da bateria (e o arrefecimento, nos motores em que ela toca a bomba d'água). É peça de desgaste com troca preventiva prevista no plano de manutenção."
      ]
    },
    {
      "heading": "Sinais de desgaste: chiado, rachaduras, brilho e direção pesada",
      "paragraphs": [
        "O sinal mais conhecido é o chiado ou assobio ao ligar o motor frio, ao esterçar até o fim ou ao ligar o ar-condicionado: é a correia patinando sobre a polia, por desgaste, perda de tensão ou contaminação com óleo e fluido. Chiado que some depois que o motor esquenta também conta — é o estágio inicial do mesmo problema.",
        "Na inspeção visual, os sinais são rachaduras e ressecamento na parte estriada, fios ou pedaços faltando nas bordas, superfície brilhante e 'vidrada' e folga excessiva. Sintomas no uso completam o quadro: direção que pesa de repente, ar-condicionado que para de gelar com o motor em marcha lenta e luz da bateria acendendo (alternador sem giro) podem ser a correia — ou o tensor dela — falhando, e não defeito no componente que parou."
      ]
    },
    {
      "heading": "Tensor e polias: trocar só a correia pode não resolver",
      "paragraphs": [
        "A tensão da correia é mantida por um tensor, automático na maioria dos motores atuais, e o conjunto passa por polias guias. Tensor com mola cansada ou rolamento ruidoso e polia com folga fazem a correia nova chiar, patinar e desgastar em pouco tempo — por isso a troca correta avalia o conjunto inteiro: correia, tensor e polias.",
        "Rolamento de polia ou de periférico travando também arrebenta correia nova em poucos dias. Se a correia arrebentou ou saiu do lugar, a pergunta certa não é só 'qual correia vai no lugar', e sim 'o que fez ela sair': alinhar as polias, testar cada rolamento à mão e conferir vazamentos de óleo ou fluido sobre a correia fazem parte do serviço."
      ]
    },
    {
      "heading": "O que acontece se a correia de acessórios arrebentar rodando",
      "paragraphs": [
        "Com a correia rompida, a direção hidráulica fica pesada de imediato (o carro continua dirigível, mas exige força bem maior no volante), o ar-condicionado para, a luz da bateria acende e a bateria passa a alimentar sozinha toda a parte elétrica — em poucos quilômetros ela descarrega e o motor apaga. Nos motores em que a correia toca a bomba d'água, soma-se o risco mais sério: sem circulação, o motor superaquece em minutos.",
        "A conduta é parar em local seguro assim que possível, sem insistir em 'chegar em casa': rodar sem carga de bateria termina em pane elétrica, e rodar superaquecendo pode transformar a troca de uma correia em reparo de cabeçote. Pedaços da correia rompida também podem enroscar em outras partes do cofre — mais um motivo para não continuar rodando."
      ]
    },
    {
      "heading": "Quando trocar: manual, inspeção a cada revisão e troca junto com a dentada",
      "paragraphs": [
        "O intervalo de troca está no plano de manutenção do manual de cada veículo e varia por modelo e motorização. Independentemente do número, a correia deve ser inspecionada visualmente a cada revisão: rachadura, ressecamento ou contaminação com óleo antecipam a troca, mesmo antes do prazo — óleo e fluido de direção vazando sobre a correia degradam a borracha e são causa frequente de chiado e rompimento precoce.",
        "Um momento prático para avaliar o conjunto é a troca da correia dentada, quando o mecânico já está trabalhando na frente do motor: conferir tensor, polias e a correia de acessórios na mesma intervenção evita pagar duas vezes pela mesma desmontagem parcial. O que não existe é 'correia vitalícia': borracha envelhece com calor e tempo, mesmo em carro que roda pouco."
      ]
    },
    {
      "heading": "Correia de acessórios no Portão, em Curitiba",
      "paragraphs": [
        "A Carplus Pneus e Oficina fica na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, e atende de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Se o carro está chiando ao ligar, a direção pesou ou a luz da bateria acendeu, chame no WhatsApp (41) 3082-7282 informando modelo, ano do carro e o sintoma percebido. Conteúdo informativo: não substitui a inspeção presencial do veículo."
      ]
    }
  ],
  "sources": [
    {
      "label": "Guia do Auto: correia de acessórios — sinais e troca",
      "url": "https://guiadoauto.com.br/correia-de-acessorios/"
    }
  ],
  "relatedLinks": [
    {
      "label": "Troca de correia dentada na Carplus",
      "href": "/servico/troca-de-correia-dentada"
    },
    {
      "label": "Reparo elétrico na Carplus",
      "href": "/servico/reparo-eletrico"
    },
    {
      "label": "Troca de filtro de cabine na Carplus",
      "href": "/servico/manutencao-de-ar-condicionado"
    },
    {
      "label": "Falar com a Carplus",
      "href": "/contato"
    }
  ],
  "faqs": [
    {
      "question": "Correia de acessórios e correia dentada são a mesma peça?",
      "answer": "Não. A dentada fica protegida por capa e sincroniza o comando de válvulas com o virabrequim — se quebra, pode danificar o motor por dentro. A de acessórios é externa e visível, e toca alternador, direção, ar-condicionado e, em alguns motores, a bomba d'água. As duas têm troca preventiva, em intervalos definidos pelo manual."
    },
    {
      "question": "Chiado ao ligar o carro de manhã é sempre a correia?",
      "answer": "É a causa mais comum: correia desgastada, tensor com pouca pressão ou contaminação com óleo fazem a correia patinar na polia, principalmente a frio. Mas rolamento de polia ou de periférico também chia — a inspeção identifica se é a correia, o tensor ou um rolamento."
    },
    {
      "question": "Posso continuar rodando se a correia de acessórios arrebentar?",
      "answer": "Não é recomendado. A direção fica pesada, a bateria descarrega em poucos quilômetros e o motor apaga; nos motores em que a correia toca a bomba d'água, o motor superaquece em minutos. Pare em local seguro e procure atendimento."
    },
    {
      "question": "Ao trocar a correia precisa trocar o tensor também?",
      "answer": "Precisa avaliar o conjunto. Tensor com mola cansada ou rolamento ruidoso faz a correia nova chiar e desgastar rápido. Na troca, correia, tensor e polias são inspecionados e substituídos conforme o estado de cada um."
    }
  ],
  "video": {
    "id": "_psm6rgS4yQ",
    "title": "Agende a revisão do seu carro antes que a agenda feche! | Carplus Pneus",
    "caption": "Revisão preventiva em dia evita pane na estrada — vídeo do canal oficial Carplus Automotiva no YouTube."
  }
},
{
  "slug": "junta-homocinetica-estalo-ao-virar-sinais-curitiba",
  "title": "Junta homocinética: estalo ao virar e acelerar, coifa rasgada e o risco de rodar com a junta no fim",
  "description": "Resposta direta: estalo ritmado ('tec-tec-tec') ao virar o volante e acelerar, que aumenta com o ângulo da curva, é o sintoma clássico da junta homocinética externa desgastada; coifa de borracha rasgada é a causa mais comum, porque perde a graxa e entra sujeira. Veja os sinais, o que é junta fixa e deslizante e quando parar em Curitiba.",
  "category": "Transmissão e suspensão",
  "publishedAt": "2026-12-27",
  "image": "/images/blog/homocinetica-carplus.jpg",
  "imageAlt": "Roda e conjunto de transmissão de carro em inspeção na Carplus, no Portão, em Curitiba",
  "readMinutes": 6,
  "sections": [
    {
      "heading": "Resposta direta: estalo ao virar e acelerar é a assinatura da junta homocinética",
      "paragraphs": [
        "A junta homocinética é a articulação que transmite o giro do câmbio para as rodas dianteiras permitindo que elas estercem e acompanhem o sobe e desce da suspensão sem trancos. O sintoma clássico de desgaste é o estalo ritmado — 'tec-tec-tec' que acompanha a velocidade da roda — ao virar o volante e acelerar ao mesmo tempo, como ao sair de uma vaga, fazer uma conversão fechada ou uma rotatória. Quanto mais fechada a curva e mais aceleração, mais alto o estalo.",
        "Em linha reta e sem acelerar, a junta gasta costuma ficar silenciosa — é justamente essa combinação (curva + tração) que separa o estalo da homocinética de outros ruídos de suspensão. Identificar de qual lado vem é simples de testar: o estalo aparece mais na curva para o lado oposto ao da junta desgastada, quando ela trabalha com mais ângulo e carga."
      ]
    },
    {
      "heading": "Coifa rasgada: a causa número um do desgaste prematuro",
      "paragraphs": [
        "A junta trabalha banhada em graxa especial, protegida por uma coifa de borracha sanfonada. Quando a coifa rasga — por idade, ressecamento ou impacto —, a graxa é centrifugada para fora e entram água e sujeira: a mistura vira uma pasta abrasiva que destrói as esferas e as pistas da junta em pouco tempo. Graxa espalhada por dentro da roda e da caixa de roda é o sinal visível de coifa rompida.",
        "Por isso, coifa rasgada descoberta na revisão, antes de qualquer estalo, tem conserto barato e preserva a junta: limpa-se, troca-se a coifa e renova-se a graxa. Depois que o estalo começou, o desgaste interno já aconteceu e trocar só a coifa não devolve as folgas — a junta precisa ser substituída. Coifa é item de inspeção visual a cada revisão e a cada troca de óleo."
      ]
    },
    {
      "heading": "Junta externa (fixa) e junta interna (deslizante): sintomas diferentes",
      "paragraphs": [
        "Na maioria dos carros de tração dianteira há duas juntas por semieixo: a externa, junto à roda, que articula com o esterçamento — é a do estalo em curva —, e a interna, junto ao câmbio, do tipo deslizante, que absorve a variação de comprimento do semieixo quando a suspensão se move.",
        "A junta interna desgastada dá sintomas diferentes: vibração ao acelerar em linha reta, principalmente entre 40 e 80 km/h, que some ao tirar o pé do acelerador, e tranco ou 'soco' ao engatar a marcha e sair. Vibração sob aceleração também pode ser semieixo empenado ou tulipa gasta — o diagnóstico diferencia junta, tulipa e semieixo antes da troca."
      ]
    },
    {
      "heading": "O risco de adiar: do estalo à perda de tração",
      "paragraphs": [
        "A junta com folga piora progressivamente: o estalo que só aparecia em curva fechada passa a surgir em curvas leves e, no estágio final, a junta pode travar ou se desmontar — e o carro perde a tração naquela roda, parando onde estiver. Não é defeito que 'estabiliza': cada quilômetro com sujeira dentro da junta aumenta a folga.",
        "Há também o efeito vizinho: a vibração e os trancos da junta gasta castigam retentores do câmbio (com vazamento de óleo), rolamento de roda e os próprios pneus. Estalo novo em manobra é problema de agendamento próximo, não de próxima revisão daqui a meses."
      ]
    },
    {
      "heading": "Diagnóstico: teste de manobra, inspeção da coifa e folga do semieixo",
      "paragraphs": [
        "O diagnóstico combina o teste dinâmico — manobras em curva fechada acelerando, para um lado e para o outro, para localizar a junta — com a inspeção no elevador: estado das coifas, presença de graxa vazada, folga axial e radial do semieixo e sinais de vazamento nos retentores do câmbio.",
        "Confirmada a junta desgastada, a substituição usa junta nova com coifa e graxa novas, e a geometria deve ser conferida se algum componente de suspensão ou direção tiver sido desmontado. Se a coifa rasgou mas a junta ainda não estala nem tem folga, a troca preventiva da coifa com graxa nova preserva a peça original — decisão que só a inspeção, junta por junta, permite tomar com segurança."
      ]
    },
    {
      "heading": "Junta homocinética no Portão, em Curitiba",
      "paragraphs": [
        "A Carplus Pneus e Oficina fica na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, e atende de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Se o carro estala ao virar e acelerar, vibra ao acelerar em linha reta ou apareceu graxa dentro da roda, chame no WhatsApp (41) 3082-7282 informando modelo, ano do carro e o sintoma percebido. Conteúdo informativo: não substitui a inspeção presencial do veículo."
      ]
    }
  ],
  "sources": [
    {
      "label": "Guia do Auto: junta homocinética — estalos, coifa e troca",
      "url": "https://guiadoauto.com.br/junta-homocinetica/"
    }
  ],
  "relatedLinks": [
    {
      "label": "Revisão de suspensão na Carplus",
      "href": "/servico/revisao-de-suspensao"
    },
    {
      "label": "Suspensão e direção na Carplus",
      "href": "/servico/suspensao-direcao"
    },
    {
      "label": "Falar com a Carplus",
      "href": "/contato"
    }
  ],
  "faqs": [
    {
      "question": "Estalo ao virar e acelerar é sempre junta homocinética?",
      "answer": "É a causa mais clássica: estalo ritmado que acompanha a velocidade da roda, aparece em curva com aceleração e some em linha reta. Mas pivôs, terminais e rolamento do coxim também estalam — o teste de manobra e a inspeção das coifas e folgas confirmam a origem."
    },
    {
      "question": "Coifa rasgada sem estalo precisa trocar a junta?",
      "answer": "Geralmente não: se a junta ainda não tem folga nem estalo, trocar a coifa, limpar e renovar a graxa preserva a peça. Depois que o estalo começa, o desgaste interno já ocorreu e a solução passa a ser a substituição da junta."
    },
    {
      "question": "Posso continuar rodando com a homocinética estalando?",
      "answer": "Por pouco tempo e sem adiar: a folga aumenta progressivamente e, no estágio final, a junta pode travar ou se desmontar e o carro perde a tração. Agende a inspeção nos próximos dias e evite manobras fechadas com aceleração forte até lá."
    },
    {
      "question": "Vibração ao acelerar em linha reta pode ser homocinética?",
      "answer": "Sim — da junta interna (deslizante) ou da tulipa do câmbio: vibra sob aceleração, tipicamente entre 40 e 80 km/h, e some ao aliviar o acelerador. O diagnóstico diferencia junta interna, semieixo e rolamento antes de trocar qualquer peça."
    }
  ],
  "video": {
    "id": "3DCLHYZjBnw",
    "title": "Diagnóstico honesto e transparência para o seu carro | Carplus Curitiba",
    "caption": "Diagnóstico antes do reparo na Carplus — vídeo do canal oficial Carplus Automotiva no YouTube."
  }
},
{
  "slug": "barulhos-na-suspensao-o-que-cada-ruido-indica-curitiba",
  "title": "Barulhos na suspensão: o que cada ruído indica — batida seca, rangido, estalo e toc-toc",
  "description": "Resposta direta: cada barulho da suspensão aponta para um componente — batida seca em buraco sugere amortecedor ou batente, rangido indica buchas ressecadas, estalo ao esterçar aponta para pivôs, terminais ou rolamento do coxim, e toc-toc em lombada é clássico de bieleta gasta. Veja o que cada ruído indica, o que não fazer e quando parar em Curitiba.",
  "category": "Suspensão e direção",
  "publishedAt": "2026-12-25",
  "image": "/images/blog/barulhos-na-suspensao-carplus.jpg",
  "imageAlt": "Carro da Carplus no elevador em revisão de suspensão, no Portão, em Curitiba",
  "readMinutes": 7,
  "sections": [
    {
      "heading": "Resposta direta: o tipo de barulho é a primeira pista do componente com problema",
      "paragraphs": [
        "A suspensão trabalha com dezenas de peças móveis — amortecedores, buchas, bieletas, pivôs, terminais, batentes e coxins — e cada uma, quando gasta ou com folga, produz um ruído característico em uma situação característica. Batida seca ao passar em buraco costuma envolver amortecedor, batente ou coxim; rangido em baixa velocidade aponta para buchas ressecadas; estalo ao esterçar parado ou em manobra sugere pivô, terminal de direção ou rolamento do coxim; e o toc-toc ritmado em lombadas e ruas irregulares é o sintoma clássico da bieleta da barra estabilizadora com folga.",
        "O ruído sozinho não fecha diagnóstico: ele indica onde começar a inspeção. O que ele nunca deve ser é ignorado — componente de suspensão com folga tende a desgastar o vizinho, desalinhar o carro e aumentar o desgaste irregular dos pneus. Barulho novo na suspensão é motivo de inspeção, não de aumentar o volume do rádio."
      ]
    },
    {
      "heading": "Batida seca em buraco e rangido: amortecedores, batentes, coxins e buchas",
      "paragraphs": [
        "A batida seca e metálica ao passar em buraco, quebra-molas ou emenda de pista costuma vir de amortecedor no fim da vida, batente de suspensão destruído ou coxim do amortecedor com folga. Sem o batente íntegro, o fim de curso da suspensão vira impacto direto na estrutura — e cada buraco cobra mais caro. Amortecedor vazando ou sem ação também deixa a roda 'quicando' após o obstáculo, o que aparece como instabilidade e desgaste em ondas na banda de rodagem do pneu.",
        "Já o rangido — aquele som de borracha atritando, mais audível em baixa velocidade, ao esterçar ou ao passar devagar por uma lombada — é típico de buchas ressecadas ou trincadas. Buchas são os elementos de borracha que isolam bandejas, barra estabilizadora e agregados; com os anos, calor e sujeira, elas ressecam, racham e perdem a capacidade de absorver movimento e ruído."
      ]
    },
    {
      "heading": "Estalo ao esterçar e toc-toc em lombada: pivôs, terminais e bieletas",
      "paragraphs": [
        "Estalo ou 'clique' ao esterçar o volante, principalmente em manobra e ao sair de uma vaga, levanta suspeita sobre pivôs da bandeja, terminais de direção e o rolamento do coxim do amortecedor. São componentes de articulação: com folga, eles 'pulam' de uma posição para outra ao mudar a carga — daí o estalo seco, que tende a se repetir sempre na mesma situação.",
        "O toc-toc em lombadas, valetas e asfalto irregular, por sua vez, é quase assinatura da bieleta: a haste que liga a barra estabilizadora à suspensão tem articulações nas pontas e, com folga, bate a cada oscilação da carroceria. Bieleta é peça relativamente simples, mas a mesma folga pode existir em buchas da barra estabilizadora — por isso a inspeção levanta o carro e testa componente por componente, com a suspensão carregada e descarregada."
      ]
    },
    {
      "heading": "O que NÃO fazer: ignorar o barulho, rodar assim ou trocar peça no chute",
      "paragraphs": [
        "O primeiro erro é acostumar-se com o ruído e adiar a inspeção: folga em pivô ou terminal é item de segurança — em estágio avançado, a articulação pode se soltar, e a direção e a estabilidade do carro dependem diretamente dessas peças. O segundo erro é trocar peças no chute, pela descrição do barulho: ruídos parecidos têm causas diferentes, e trocar o componente errado não resolve o sintoma nem a folga real.",
        "Também não adianta apenas apertar ou lubrificar por fora articulações que são seladas e sem manutenção: pivôs, terminais e bieletas com folga se substituem, não se recuperam. E depois de qualquer troca de componente de suspensão ou direção, a geometria precisa ser medida e ajustada — peça nova com ângulo fora do especificado continua gastando pneu de forma irregular."
      ]
    },
    {
      "heading": "Quando parar: os sinais de que o carro não deve continuar rodando",
      "paragraphs": [
        "Pare de rodar e procure atendimento imediato quando o barulho vier acompanhado de: volante puxando ou folga nova na direção, carro instável ou 'flutuando' em curva, batida forte seguida de ruído permanente (possível quebra de mola ou componente), roda visivelmente torta ou pneu raspando em alguma parte do carro. São situações em que o componente pode ter rompido, e continuar rodando transforma um reparo localizado em risco e em dano maior.",
        "Nos demais casos — ruído intermitente, sem mudança no comportamento do carro — a orientação é agendar a inspeção para os próximos dias e evitar longos deslocamentos e estradas até lá. Anote quando o barulho acontece (buraco, lombada, esterçar, frear) e de qual lado parece vir: essa informação encurta o diagnóstico na oficina."
      ]
    },
    {
      "heading": "Revisão de suspensão no Portão, em Curitiba",
      "paragraphs": [
        "A Carplus Pneus e Oficina fica na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, e atende de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Se o carro começou a bater, ranger ou estalar, chame no WhatsApp (41) 3082-7282 informando modelo, ano do carro e em que situação o barulho aparece. Conteúdo informativo: não substitui a inspeção presencial da suspensão do veículo."
      ]
    }
  ],
  "sources": [
    {
      "label": "Guia do Auto: suspensão e direção — guia completo",
      "url": "https://guiadoauto.com.br/barulho-na-suspensao/"
    }
  ],
  "relatedLinks": [
    {
      "label": "Revisão de suspensão na Carplus",
      "href": "/servico/revisao-de-suspensao"
    },
    {
      "label": "Troca de amortecedores na Carplus",
      "href": "/servico/troca-de-amortecedores"
    },
    {
      "label": "Falar com a Carplus",
      "href": "/contato"
    }
  ],
  "faqs": [
    {
      "question": "Toc-toc ao passar em lombada é sempre bieleta?",
      "answer": "É a causa mais comum: a bieleta da barra estabilizadora com folga bate a cada oscilação da carroceria. Mas buchas da barra estabilizadora e outros componentes com folga produzem ruído parecido — a confirmação vem da inspeção com o carro no elevador, testando componente por componente."
    },
    {
      "question": "Rangido na suspensão é grave?",
      "answer": "Geralmente indica buchas ressecadas ou trincadas, que ainda não são emergência, mas mostram envelhecimento do conjunto. Bucha rompida gera folga, ruído e desgaste irregular de pneu; o rangido é o aviso para agendar a revisão, não para ignorar."
    },
    {
      "question": "Posso continuar rodando com barulho na suspensão?",
      "answer": "Se o barulho vier com folga na direção, instabilidade, roda torta ou surgir de repente após uma batida forte, pare de rodar e procure atendimento. Ruído leve e intermitente, sem mudança de comportamento, pede inspeção agendada nos próximos dias — não meses de adiamento."
    },
    {
      "question": "Depois de trocar peça da suspensão precisa alinhar?",
      "answer": "Sim. Trocar amortecedores, bandejas, terminais ou buchas altera os ângulos da geometria. Sem medir e ajustar, o carro pode puxar para um lado e o pneu continua desgastando de forma irregular, mesmo com peças novas."
    }
  ],
  "video": {
    "id": "a0C8kpc_eKs",
    "title": "Buchas da suspensão: quando verificar e por que elas são importantes | Carplus",
    "caption": "Buchas da suspensão: quando verificar e por que importam — vídeo do canal oficial Carplus Automotiva no YouTube."
  }
},
{
  "slug": "escapamento-barulho-furo-consumo-sinais-curitiba",
  "title": "Escapamento com barulho, furo ou cheiro de gases: sinais, riscos e o papel do catalisador e da sonda lambda",
  "description": "Resposta direta: escapamento saudável é silencioso e veda os gases do motor até a saída traseira; ronco alto, sopro, cheiro de gases dentro do carro, perda de desempenho e consumo maior indicam furo, junta queimada, catalisador comprometido ou leitura errada da sonda lambda. Veja os sinais, os riscos e o que é verificado em Curitiba.",
  "category": "Motor e escapamento",
  "publishedAt": "2026-12-25",
  "image": "/images/blog/escapamento-carplus.jpg",
  "imageAlt": "Carros da Carplus em oficina para verificação do sistema de escapamento, no Portão, em Curitiba",
  "readMinutes": 6,
  "sections": [
    {
      "heading": "Resposta direta: barulho alto, sopro ou cheiro de gases significam vazamento no sistema",
      "paragraphs": [
        "O sistema de escapamento conduz os gases do motor do coletor até a saída traseira, passando por catalisador, tubulações, abafadores e silencioso, que reduzem o ruído e tratam parte dos poluentes. Quando qualquer trecho fura, trinca ou perde a vedação das juntas, o sintoma aparece na hora: ronco mais alto que o normal, sopro ou 'assobio' ao acelerar e, nos casos mais sérios, cheiro de gases dentro do habitáculo.",
        "O sistema trabalha quente e exposto a água, sal de pista e impactos na parte inferior do carro, por isso corrosão e furo são desgaste esperado com os anos — principalmente em silenciosos e tubulações. O que não é normal é conviver com o vazamento: além do ruído, ele pode alterar a leitura dos sensores do motor e deixar gases entrarem onde não devem."
      ]
    },
    {
      "heading": "Furo, junta queimada e silencioso furado: de onde vem o ronco",
      "paragraphs": [
        "O ronco que aumenta com a aceleração costuma vir de furo no silencioso ou no abafador intermediário, corroídos de dentro para fora pela condensação dos gases. Já o sopro ritmado, que acompanha o giro do motor e aparece mais com o motor frio, aponta para o início do sistema: junta do coletor queimada, trinca no coletor ou furo no tubo primário, antes do catalisador.",
        "A localização importa: vazamento antes da sonda lambda permite entrada de ar falso no escapamento, a sonda lê mistura errada e a injeção compensa enriquecendo a mistura — resultado, consumo maior e desempenho pior sem nenhum defeito no motor em si. Por isso barulho de escapamento e consumo alto, quando surgem juntos, devem ser investigados como um problema só."
      ]
    },
    {
      "heading": "Catalisador e sonda lambda: desempenho, consumo e luz de injeção",
      "paragraphs": [
        "O catalisador converte parte dos gases nocivos em compostos menos agressivos e depende de temperatura e mistura corretas para trabalhar. Catalisador entupido ou derretido internamente — consequência comum de falhas de ignição e mistura rica por muito tempo — restringe a saída dos gases: o carro perde força, principalmente em subida e retomada, esquenta mais e pode apresentar cheiro forte e ruído oco ou de peças soltas dentro da carcaça.",
        "A sonda lambda mede o oxigênio dos gases e alimenta o cálculo da mistura pela injeção eletrônica. Sonda lenta ou com defeito gera consumo elevado, marcha lenta irregular e luz de injeção acesa. Nem toda luz de injeção é sonda, e nem todo catalisador condenado está condenado de fato: o diagnóstico com scanner e a leitura dos parâmetros é o que separa a causa do sintoma antes de trocar qualquer peça."
      ]
    },
    {
      "heading": "Os riscos de rodar com o escapamento vazando",
      "paragraphs": [
        "O risco mais sério é a entrada de gases no habitáculo: o monóxido de carbono é inodoro e tóxico, e vazamento próximo ao assoalho ou ao cofre, com o carro parado ou em baixa velocidade, favorece essa entrada — cheiro de gases dentro do carro é sinal para ventilar, parar em local aberto e procurar inspeção, não para continuar a viagem com os vidros fechados.",
        "Há também os riscos práticos: ruído acima do padrão original pode gerar autuação e reprovação em inspeção, o calor de um vazamento próximo a mangueiras, chicotes ou ao assoalho danifica componentes vizinhos, e um silencioso ou tubo com a fixação comprometida pode se soltar em movimento. Escapamento vazando não é defeito 'só estético' nem 'só de barulho'."
      ]
    },
    {
      "heading": "O que é verificado na inspeção do escapamento",
      "paragraphs": [
        "A inspeção levanta o carro e percorre o sistema inteiro: coletor e juntas, catalisador, sondas, tubulações, abafadores, silencioso, coxins de borracha que sustentam o conjunto e sinais de corrosão ou impacto. Com o motor ligado, o técnico procura sopros e vazamentos por som e por proximidade; com o scanner, confere leitura das sondas e códigos de falha quando há luz de injeção ou consumo alterado.",
        "Nem sempre o reparo é a troca do sistema inteiro: furo localizado em tubo íntegro pode admitir reparo pontual, enquanto silencioso corroído por dentro e catalisador com o elemento interno comprometido pedem substituição da peça. A decisão correta depende do estado real de cada trecho — e é mostrada ao cliente no elevador, peça por peça."
      ]
    },
    {
      "heading": "Sistema de escapamento no Portão, em Curitiba",
      "paragraphs": [
        "A Carplus Pneus e Oficina fica na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, e atende de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Se o carro ficou barulhento, está com cheiro de gases, perdeu força ou passou a consumir mais, chame no WhatsApp (41) 3082-7282 informando modelo, ano do carro e o sintoma percebido. Conteúdo informativo: não substitui a inspeção presencial do veículo."
      ]
    }
  ],
  "sources": [
    {
      "label": "Guia do Auto: emissões, escape e catalisador",
      "url": "https://guiadoauto.com.br/escapamento/"
    }
  ],
  "relatedLinks": [
    {
      "label": "Sistema de escapamento na Carplus",
      "href": "/servico/sistema-de-escapamento"
    },
    {
      "label": "Reparo de motor na Carplus",
      "href": "/servico/reparo-de-motor"
    },
    {
      "label": "Revisão geral na Carplus",
      "href": "/servico/revisao-geral"
    },
    {
      "label": "Falar com a Carplus",
      "href": "/contato"
    }
  ],
  "faqs": [
    {
      "question": "Escapamento furado aumenta o consumo de combustível?",
      "answer": "Pode aumentar. Vazamento antes da sonda lambda admite ar falso, a sonda lê mistura pobre e a injeção compensa injetando mais combustível. Além disso, catalisador obstruído faz o motor trabalhar forçado. Barulho novo e consumo maior ao mesmo tempo devem ser investigados juntos."
    },
    {
      "question": "Cheiro de gases dentro do carro é perigoso?",
      "answer": "Sim. Indica vazamento no sistema e possível entrada de gases no habitáculo — o monóxido de carbono é inodoro e tóxico. Ventile o carro, evite continuar rodando com os vidros fechados e procure inspeção o quanto antes."
    },
    {
      "question": "Luz de injeção acesa significa catalisador condenado?",
      "answer": "Não necessariamente. Sonda lambda com defeito, falha de ignição e vazamento no escapamento geram códigos parecidos. O diagnóstico com scanner e a leitura dos parâmetros ao vivo mostram se o catalisador realmente perdeu eficiência ou se a causa está antes dele."
    },
    {
      "question": "Furo no escapamento pode ser reparado ou precisa trocar tudo?",
      "answer": "Depende do trecho e do estado do metal. Furo localizado em tubo íntegro pode admitir reparo pontual; silencioso corroído de dentro para fora ou catalisador com o elemento interno comprometido pedem substituição da peça. A inspeção no elevador define o reparo correto, trecho por trecho."
    }
  ],
  "video": {
    "id": "3DCLHYZjBnw",
    "title": "Diagnóstico honesto e transparência para o seu carro | Carplus Curitiba",
    "caption": "Diagnóstico antes do reparo na Carplus — vídeo do canal oficial Carplus Automotiva no YouTube."
  }
},
{
  "slug": "geometria-veicular-cambagem-caster-curitiba",
  "title": "Geometria veicular: o que são cambagem e caster, sinais de ângulos fora do especificado e a diferença para o alinhamento 3D",
  "description": "Resposta direta: cambagem é a inclinação vertical da roda e caster é a inclinação do eixo de direção; quando saem do especificado pelo fabricante, o carro puxa para um lado, o volante fica torto e o pneu desgasta de forma irregular. Veja os sinais, quando verificar e a diferença para o alinhamento 3D em Curitiba.",
  "category": "Alinhamento e geometria",
  "publishedAt": "2026-12-23",
  "image": "/images/blog/geometria-cambagem-caster-carplus.jpg",
  "imageAlt": "Carro da Carplus em serviço de alinhamento e geometria veicular, no Portão, em Curitiba",
  "readMinutes": 7,
  "sections": [
    {
      "heading": "Resposta direta: cambagem e caster são ângulos da geometria — fora do especificado, o pneu paga a conta",
      "paragraphs": [
        "Geometria veicular é o conjunto de ângulos que posiciona as rodas em relação ao solo, à carroceria e entre si, conforme o projeto de cada carro. Dois desses ângulos são os mais citados na oficina: a cambagem, que é a inclinação vertical da roda vista de frente (para dentro ou para fora), e o caster, que é a inclinação do eixo em torno do qual a roda esterça, visto de lado.",
        "Quando cambagem ou caster saem da faixa especificada pelo fabricante, os sintomas aparecem rápido: desgaste irregular do pneu (mais de um lado do que do outro), carro puxando para um lado, volante torto ou pesado e retorno fraco do volante após a curva. Geometria não é 'deixar a roda reta a olho': é medir cada ângulo com equipamento e comparar com a tabela do modelo e ano do veículo."
      ]
    },
    {
      "heading": "Cambagem: o que é e o que o desgaste do pneu revela",
      "paragraphs": [
        "Com a cambagem fora do especificado, o pneu apoia mais uma das bordas da banda de rodagem: desgaste concentrado na borda interna ou na externa é o sinal clássico. Em muitos carros de passeio atuais, a cambagem dianteira tem pouca ou nenhuma regulagem de fábrica — nesses casos, ângulo fora da faixa costuma indicar componente empenado ou desgastado (bandeja, manga de eixo, amortecedor, buchas), e o correto é trocar ou reparar a peça causadora, não 'forçar' um ajuste.",
        "Por isso, diante de cambagem fora do padrão, o diagnóstico vem antes do ajuste: medir, identificar a causa e só então corrigir. Ajustar o ângulo sem tratar a peça danificada apenas mascara o problema por pouco tempo — e o desgaste irregular do pneu continua."
      ]
    },
    {
      "heading": "Caster: estabilidade em linha reta e retorno do volante",
      "paragraphs": [
        "O caster funciona como o ângulo da forquilha de uma bicicleta: é ele que dá estabilidade direcional em linha reta e faz o volante retornar sozinho ao centro depois da curva. Caster fora do especificado — ou diferente entre os lados — deixa a direção leve ou pesada demais, o volante sem retorno e o carro instável ou puxando para um lado, mesmo com a convergência correta.",
        "Como o caster também depende da integridade de bandejas, buchas e torres do amortecedor, diferença grande entre os lados após uma batida forte em buraco ou guia levanta a suspeita de componente empenado. A medição completa da geometria é o que separa um simples ajuste de um reparo de suspensão."
      ]
    },
    {
      "heading": "Geometria x alinhamento 3D: não são a mesma coisa",
      "paragraphs": [
        "O alinhamento 3D mede, com sensores e câmeras, todos os ângulos das quatro rodas — convergência, cambagem e caster — e compara cada um com a especificação do fabricante. É o equipamento que revela se o problema é só convergência (o ajuste mais comum) ou se há cambagem/caster fora da faixa pedindo investigação de suspensão.",
        "Na prática: alinhamento é o serviço de medir e ajustar os ângulos reguláveis; geometria é o conjunto completo desses ângulos. Quando a oficina fala em 'fazer a geometria', está falando da medição completa — e é ela que deve acompanhar qualquer intervenção em suspensão ou direção, porque trocar uma peça altera os ângulos medidos."
      ]
    },
    {
      "heading": "Quando verificar a geometria: os momentos certos",
      "paragraphs": [
        "Verifique a geometria sempre que: trocar componentes de suspensão ou direção (amortecedores, bandejas, terminais, buchas); bater forte em buraco, guia ou meio-fio; notar desgaste irregular nos pneus; o carro puxar para um lado ou o volante ficar torto; e após qualquer reparo estrutural na frente do carro. São as situações em que os ângulos mudam sem avisar.",
        "Também vale incluir a medição na revisão periódica de quem roda muito em ruas esburacadas: o custo de um jogo de pneus perdido por desgaste irregular é sempre maior do que o da verificação feita a tempo. Pneu desgastado de um lado só não se recupera com rodízio — rodízio distribui desgaste uniforme, não corrige ângulo errado."
      ]
    },
    {
      "heading": "Geometria, cambagem e caster no Portão, em Curitiba",
      "paragraphs": [
        "A Carplus Pneus e Oficina fica na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, e atende de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Se o pneu está gastando de um lado, o carro puxa ou o volante ficou torto depois de um buraco, chame no WhatsApp (41) 3082-7282 informando modelo, ano do carro e o sintoma percebido. Conteúdo informativo: não substitui a medição presencial da geometria do veículo."
      ]
    }
  ],
  "sources": [
    {
      "label": "Guia do Auto: cambagem — o que é e quando verificar",
      "url": "https://guiadoauto.com.br/cambagem/"
    }
  ],
  "relatedLinks": [
    {
      "label": "Cambagem e caster na Carplus",
      "href": "/servico/cambagem-e-caster"
    },
    {
      "label": "Alinhamento 3D na Carplus",
      "href": "/servico/alinhamento-3d"
    },
    {
      "label": "Alinhamento e balanceamento na Carplus",
      "href": "/servico/alinhamento-e-balanceamento"
    },
    {
      "label": "Revisão de suspensão na Carplus",
      "href": "/servico/revisao-de-suspensao"
    },
    {
      "label": "Falar com a Carplus",
      "href": "/contato"
    }
  ],
  "faqs": [
    {
      "question": "Cambagem fora do especificado sempre tem regulagem?",
      "answer": "Não. Em muitos carros atuais a cambagem dianteira não tem regulagem de fábrica; ângulo fora da faixa costuma indicar peça empenada ou desgastada, como bandeja, manga de eixo ou amortecedor. O correto é diagnosticar e corrigir a causa, não forçar o ajuste."
    },
    {
      "question": "Qual a diferença entre geometria e alinhamento 3D?",
      "answer": "Geometria é o conjunto de ângulos das rodas (convergência, cambagem e caster). O alinhamento 3D é o equipamento e o serviço que medem esses ângulos nas quatro rodas e ajustam os que têm regulagem, comparando tudo com a especificação do fabricante."
    },
    {
      "question": "Bater num buraco pode tirar a geometria do carro?",
      "answer": "Sim. Impacto forte em buraco, guia ou meio-fio pode alterar os ângulos e até empenar componentes. Volante torto, carro puxando ou desgaste irregular depois do impacto são sinais para medir a geometria."
    },
    {
      "question": "Rodízio resolve pneu gastando só de um lado?",
      "answer": "Não. Desgaste concentrado numa borda indica ângulo fora do especificado; o rodízio só distribui desgaste uniforme. Primeiro corrige-se a geometria e a causa, depois o rodízio volta a fazer sentido."
    }
  ],
  "video": {
    "id": "FRSVvo-NW84",
    "title": "Carplus Pneus e Oficina Mecânica em Curitiba",
    "caption": "Conheça a Carplus Pneus e Oficina, no Portão — vídeo do canal oficial Carplus Automotiva no YouTube."
  }
},
{
  "slug": "fluido-de-freio-por-que-trocar-dot-curitiba",
  "title": "Fluido de freio: por que ele vence, sinais de fluido contaminado e o que significam DOT 3, DOT 4 e DOT 5.1",
  "description": "Resposta direta: o fluido de freio é higroscópico — absorve a umidade do ar com o tempo, o ponto de ebulição cai e o pedal pode ficar esponjoso e perder eficiência justamente na frenagem forte. Veja os sinais de fluido vencido, o intervalo do manual e a diferença entre DOT 3, 4 e 5.1 em Curitiba.",
  "category": "Freios e segurança",
  "publishedAt": "2026-12-23",
  "image": "/images/blog/fluido-de-freio-carplus.jpg",
  "imageAlt": "Mecânico da Carplus em serviço no compartimento do motor e no sistema de freios, no Portão, em Curitiba",
  "readMinutes": 6,
  "sections": [
    {
      "heading": "Resposta direta: fluido de freio vence porque absorve água — e freio não avisa duas vezes",
      "paragraphs": [
        "O fluido de freio é higroscópico: mesmo com o sistema fechado, ele absorve gradualmente a umidade do ar através de respiros e vedações. Com água misturada, o ponto de ebulição do fluido cai. Numa frenagem longa ou repetida — descida de serra, trânsito pesado — o calor nas pinças pode ferver esse fluido contaminado, formar bolhas de vapor no circuito e o pedal afunda sem frear como deveria: é o chamado fading por vapor.",
        "Além disso, a umidade acelera a corrosão interna de cilindros, pinças e do módulo do ABS. Por isso o fluido tem prazo de troca definido no plano de manutenção do manual do veículo, mesmo que o carro rode pouco: o envelhecimento é por tempo, não só por quilometragem."
      ]
    },
    {
      "heading": "Sinais de fluido vencido ou contaminado",
      "paragraphs": [
        "Os sinais mais comuns são: pedal esponjoso ou 'borrachudo', pedal que desce mais do que o normal, necessidade de bombear o pedal para frear, fluido escurecido no reservatório (novo, ele é claro, levemente amarelado) e nível baixando sem vazamento visível — o que também pode indicar pastilhas gastas, já que o nível acompanha o desgaste delas.",
        "Pedal esponjoso também pode ser ar no circuito, vazamento ou problema no cilindro mestre: o sintoma não fecha diagnóstico sozinho. O que ele sempre significa é uma coisa só — sistema de freio pedindo inspeção imediata, porque freio é item de segurança e não entra em lista de espera."
      ]
    },
    {
      "heading": "DOT 3, DOT 4 e DOT 5.1: o que muda entre as especificações",
      "paragraphs": [
        "DOT 3, DOT 4 e DOT 5.1 são especificações de desempenho, principalmente de ponto de ebulição (seco e úmido): quanto maior o número, maior a resistência ao calor. Os três são à base de glicol e, em regra, miscíveis entre si — mas isso não é convite para trocar a especificação por conta própria: o correto é usar exatamente o DOT indicado pelo fabricante do veículo, que considera o projeto do sistema, vedações e o ABS.",
        "Atenção ao nome parecido: DOT 5 (sem o .1) é outro produto, à base de silicone, incompatível com os demais e não indicado para a maioria dos carros de passeio. Confundir DOT 5 com DOT 5.1 é um erro clássico — confira sempre o rótulo completo e a especificação do manual antes de completar ou trocar o fluido."
      ]
    },
    {
      "heading": "Completar o nível não é trocar o fluido",
      "paragraphs": [
        "Completar o reservatório repõe volume, mas não remove a água já absorvida pelo fluido que está no circuito — é nas pinças, onde o calor é maior, que o fluido velho faz diferença. A troca correta substitui o fluido de todo o sistema, com sangria nas quatro rodas na ordem indicada pelo fabricante, até sair fluido novo e limpo em cada sangrador.",
        "Também não se reaproveita fluido de embalagem aberta guardada há muito tempo: aberto, ele começa a absorver umidade ainda na prateleira. E nível baixando repetidamente pede investigação de vazamento ou de desgaste de pastilhas — completar sem procurar a causa só adia o problema."
      ]
    },
    {
      "heading": "Troca do fluido dentro da manutenção completa dos freios",
      "paragraphs": [
        "A troca do fluido é o momento ideal para avaliar o sistema inteiro: espessura de pastilhas e discos, estado de flexíveis (mangueiras) — que ressecam e trincam com os anos —, pinças, cilindros de roda e sinais de vazamento. Fluido novo em sistema com flexível trincado ou pinça travando não devolve a segurança esperada.",
        "Quem desce serra com frequência, carrega peso ou usa o carro em trânsito pesado todos os dias exige mais do freio e deve respeitar o intervalo do manual sem esticar. Em caso de pedal estranho em qualquer situação, a orientação é reduzir o uso do carro e procurar a oficina — freio com sintoma não se testa na estrada."
      ]
    },
    {
      "heading": "Fluido de freio e manutenção de freios no Portão, em Curitiba",
      "paragraphs": [
        "A Carplus Pneus e Oficina fica na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, e atende de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Se o pedal está esponjoso, o fluido escureceu ou a troca está vencida pelo manual, chame no WhatsApp (41) 3082-7282 informando modelo, ano do carro e o sintoma percebido. Conteúdo informativo: não substitui a inspeção presencial do sistema de freios."
      ]
    }
  ],
  "sources": [
    {
      "label": "Guia do Auto: fluido de freio — troca, DOT e sinais de contaminação",
      "url": "https://guiadoauto.com.br/fluido-de-freio/"
    }
  ],
  "relatedLinks": [
    {
      "label": "Troca de fluido de freio na Carplus",
      "href": "/servico/troca-de-fluido-de-freio"
    },
    {
      "label": "Manutenção de freios na Carplus",
      "href": "/servico/manutencao-de-freios"
    },
    {
      "label": "Troca de pastilha de freio na Carplus",
      "href": "/servico/troca-de-pastilha-de-freio"
    },
    {
      "label": "Falar com a Carplus",
      "href": "/contato"
    }
  ],
  "faqs": [
    {
      "question": "Por que o fluido de freio precisa ser trocado se o sistema é fechado?",
      "answer": "Porque ele é higroscópico: absorve umidade do ar com o tempo, mesmo em sistema fechado. A água reduz o ponto de ebulição do fluido — em frenagem forte ele pode ferver, formar vapor e deixar o pedal sem resposta — e ainda corrói componentes internos e o módulo do ABS."
    },
    {
      "question": "Pedal esponjoso é sempre fluido vencido?",
      "answer": "Não. Ar no circuito, vazamento, flexível danificado e cilindro mestre com problema causam o mesmo sintoma. Pedal esponjoso é sempre sinal de inspeção imediata do sistema de freios, qualquer que seja a causa."
    },
    {
      "question": "Posso trocar DOT 3 por DOT 4 para melhorar o freio?",
      "answer": "Use sempre a especificação indicada pelo fabricante no manual. DOT 3, 4 e 5.1 diferem principalmente pelo ponto de ebulição, mas a escolha considera o projeto do sistema e do ABS. E nunca confunda DOT 5.1 com DOT 5, que é à base de silicone e incompatível."
    },
    {
      "question": "Completar o nível do fluido resolve?",
      "answer": "Não. Completar repõe volume, mas não tira a água absorvida pelo fluido que está no circuito. A troca substitui o fluido de todo o sistema, com sangria nas quatro rodas. Nível baixando repetidamente também pede investigação de vazamento ou pastilhas gastas."
    }
  ],
  "video": {
    "id": "3DCLHYZjBnw",
    "title": "Diagnóstico honesto e transparência para o seu carro | Carplus Curitiba",
    "caption": "Diagnóstico antes do reparo na Carplus — vídeo do canal oficial Carplus Automotiva no YouTube."
  }
},
{
  "slug": "velas-de-ignicao-quando-trocar-sinais-curitiba",
  "title": "Velas e cabos de ignição: sinais de falha, quando trocar e o efeito no consumo",
  "description": "Resposta direta: vela gasta ou cabo de ignição danificado causa partida difícil, falhas, perda de força e aumento de consumo — e o intervalo de troca está no manual do carro. Veja os sinais, a diferença entre vela comum, platina e irídio e o que é verificado na oficina em Curitiba.",
  "category": "Motor e diagnóstico",
  "publishedAt": "2026-12-21",
  "image": "/images/blog/velas-ignicao-carplus.jpg",
  "imageAlt": "Mecânico da Carplus trabalhando no compartimento do motor, no Portão, em Curitiba",
  "readMinutes": 6,
  "sections": [
    {
      "heading": "Resposta direta: vela gasta faz o carro falhar, gastar mais e partir mal",
      "paragraphs": [
        "A vela de ignição é a peça que produz a faísca que inflama a mistura de ar e combustível dentro do cilindro. Quando ela está gasta, com folga fora do especificado ou suja de óleo/carbono, a faísca enfraquece e a combustão fica incompleta: o carro falha, perde força, consome mais e pode ter dificuldade para partir, principalmente a frio ou em dias úmidos.",
        "Não existe um quilômetro único válido para todos os carros: o intervalo de troca das velas está no plano de manutenção do manual do veículo e varia conforme o tipo de vela (comum, platina ou irídio) e o motor. A regra segura é seguir o manual e inspecionar o conjunto — velas, cabos ou bobinas — sempre que surgir sintoma de ignição, em vez de esperar o carro parar de funcionar."
      ]
    },
    {
      "heading": "Os sinais clássicos de vela ou cabo de ignição com problema",
      "paragraphs": [
        "Os sinais mais comuns são: partida longa ou difícil, marcha lenta irregular (o motor 'treme' parado), falhas e engasgos ao acelerar, perda de força em subida ou com o ar-condicionado ligado, aumento perceptível de consumo, cheiro de combustível não queimado no escapamento e luz de injeção acesa no painel.",
        "Nos carros com cabos de vela, cabo ressecado, rachado ou com fuga de corrente pode provocar falha só em dias de chuva ou umidade — a faísca 'escapa' pelo cabo em vez de chegar à vela. Já nos sistemas com bobina sobre cada vela (coil-on-plug), não há cabos: o sintoma parecido costuma vir da bobina ou da própria vela. Identificar qual sistema equipa o carro é o primeiro passo do diagnóstico."
      ]
    },
    {
      "heading": "Vela comum, platina ou irídio: o que muda e por que não 'melhorar' por conta própria",
      "paragraphs": [
        "Velas convencionais (eletrodo de cobre/níquel) têm vida útil menor; as de platina duram mais; e as de irídio, com eletrodo fino e material nobre, têm a maior durabilidade e faísca mais concentrada — por isso equipam muitos motores modernos de fábrica. A durabilidade maior não é convite para ignorar o manual: é o fabricante que define tipo, grau térmico e folga (gap) para cada motor.",
        "Trocar por uma vela 'mais fria', 'mais quente' ou de outro modelo sem seguir a especificação pode causar pré-ignição, falhas e até dano ao motor. O correto é usar exatamente a vela especificada para o modelo e ano do carro — e, ao trocar, verificar o estado das velas removidas: a cor e os depósitos do eletrodo contam como o motor está queimando (mistura rica, consumo de óleo, superaquecimento)."
      ]
    },
    {
      "heading": "O que a vela gasta faz com consumo, catalisador e partida",
      "paragraphs": [
        "Com combustão incompleta, parte do combustível não vira trabalho: o consumo sobe e o combustível não queimado chega ao escapamento, onde pode superaquecer e danificar o catalisador — peça cara. Falhas de ignição repetidas (misfire) também são registradas pela central e acendem a luz de injeção; insistir rodando assim transforma uma manutenção simples em reparo maior.",
        "Na partida, vela gasta exige mais da bateria e do motor de arranque, porque o motor precisa girar mais tempo até pegar. Por isso, em carro que 'custa a pegar', o diagnóstico não olha só a bateria: velas, cabos/bobinas e alimentação de combustível entram no mesmo roteiro de verificação."
      ]
    },
    {
      "heading": "Diagnóstico: nem toda falha é vela — e nem toda vela ruim aparece no scanner",
      "paragraphs": [
        "Falha de cilindro também pode vir de bico injetor sujo ou defeituoso, bobina queimada, baixa compressão, sensor com problema ou combustível de má qualidade. O scanner aponta o cilindro e o código da falha, mas a confirmação vem do teste cruzado: trocar vela/bobina de posição entre cilindros e ver se a falha acompanha a peça, medir resistência dos cabos quando existem e inspecionar visualmente cada vela removida.",
        "Esse cuidado evita a troca em sequência de peças boas. E atenção: vela apertada com torque errado (frouxa vaza compressão; apertada demais pode danificar a rosca do cabeçote) é causa conhecida de problema criado na manutenção — a troca deve seguir o torque do fabricante."
      ]
    },
    {
      "heading": "Velas e ignição no Portão, em Curitiba",
      "paragraphs": [
        "A Carplus Pneus e Oficina fica na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, e atende de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Se o carro está falhando, gastando mais ou custando a partir, chame no WhatsApp (41) 3082-7282 informando modelo, ano e quilometragem do carro e o sintoma percebido. Conteúdo informativo: não substitui o diagnóstico presencial do sistema de ignição."
      ]
    }
  ],
  "sources": [
    {
      "label": "Guia do Auto: velas de ignição — sinais de desgaste e troca",
      "url": "https://guiadoauto.com.br/velas-de-ignicao/"
    }
  ],
  "relatedLinks": [
    {
      "label": "Injeção eletrônica na Carplus",
      "href": "/servico/injecao-eletronica"
    },
    {
      "label": "Scanner automotivo na Carplus",
      "href": "/servico/scanner-automotivo"
    },
    {
      "label": "Ajuste de motor na Carplus",
      "href": "/servico/ajuste-de-motor"
    },
    {
      "label": "Falar com a Carplus",
      "href": "/contato"
    }
  ],
  "faqs": [
    {
      "question": "De quanto em quanto tempo se trocam as velas de ignição?",
      "answer": "O intervalo está no plano de manutenção do manual do veículo e varia com o tipo de vela: convencionais duram menos, platina e irídio duram mais. Sintomas como falha, partida difícil e consumo alto pedem inspeção imediata, independentemente do intervalo."
    },
    {
      "question": "Vela gasta aumenta o consumo de combustível?",
      "answer": "Sim. Com a faísca enfraquecida, a combustão fica incompleta: parte do combustível não gera trabalho, o consumo sobe e combustível não queimado pode ainda danificar o catalisador."
    },
    {
      "question": "Carro falhando é sempre vela ou cabo?",
      "answer": "Não. Bico injetor, bobina, combustível de má qualidade, sensores e baixa compressão causam sintomas parecidos. O diagnóstico com scanner e testes cruzados identifica a peça realmente defeituosa antes da troca."
    },
    {
      "question": "Posso colocar vela de irídio no lugar da comum para durar mais?",
      "answer": "Só se o fabricante especificar esse tipo para o seu motor. Tipo, grau térmico e folga da vela são definidos por projeto; trocar por conta própria pode causar falhas e pré-ignição. Siga a especificação do manual."
    }
  ],
  "video": {
    "id": "3DCLHYZjBnw",
    "title": "Diagnóstico honesto e transparência para o seu carro | Carplus Curitiba",
    "caption": "Diagnóstico antes do reparo na Carplus — vídeo do canal oficial Carplus Automotiva no YouTube."
  }
},
{
  "slug": "revisao-de-ferias-viagem-checklist-curitiba",
  "title": "Revisão de férias: checklist completo do carro antes de viajar no fim de ano",
  "description": "Resposta direta: antes de viajar, o carro precisa passar por um checklist que cobre pneus (incluindo o estepe), freios, fluidos, bateria, ar-condicionado, iluminação e limpadores — feito com alguns dias de antecedência, não na véspera. Veja o roteiro completo usado na revisão pré-viagem em Curitiba.",
  "category": "Manutenção preventiva",
  "publishedAt": "2026-12-21",
  "image": "/images/blog/revisao-ferias-viagem-carplus.jpg",
  "imageAlt": "Equipe da Carplus revisando carros na oficina antes das viagens de férias, no Portão, em Curitiba",
  "readMinutes": 7,
  "sections": [
    {
      "heading": "Resposta direta: revisão de viagem se faz com dias de antecedência, não na véspera",
      "paragraphs": [
        "Viagem de fim de ano significa carro carregado, estrada longa, calor e, muitas vezes, trânsito parado — combinação que exige do carro bem mais do que o uso urbano do dia a dia. A revisão pré-viagem existe para encontrar, ainda na cidade, o item que falharia a 300 km de casa: um pneu no fim da vida, uma pastilha gasta, uma bateria no limite ou um fluido vencido.",
        "O momento certo é alguns dias antes de partir: se a revisão apontar uma troca de peça, há tempo de fazer o serviço com calma e rodar um pouco com o carro antes da estrada para confirmar que está tudo normal. Deixar para a véspera transforma qualquer achado em correria — ou em viagem com o problema junto."
      ]
    },
    {
      "heading": "Pneus e estepe: o item número um do checklist",
      "paragraphs": [
        "Confira os quatro pneus de rodagem: profundidade dos sulcos (o indicador TWI mostra o limite legal de 1,6 mm — para viajar, o ideal é estar bem acima disso), desgaste irregular (sinal de alinhamento ou suspensão), bolhas e cortes nas laterais e a calibragem feita com os pneus frios, já considerando a carga da viagem conforme o manual do carro. Desgaste irregular ou vibração pedem alinhamento e balanceamento antes da estrada.",
        "E não esqueça o estepe: ele também perde pressão parado e também envelhece. Verifique calibragem (estepes temporários usam pressão bem mais alta, indicada na lateral e no manual), estado da borracha e a presença e o funcionamento de macaco, chave de roda e triângulo. Estepe murcho ou vencido descoberto no acostamento não ajuda em nada."
      ]
    },
    {
      "heading": "Freios, fluidos e correias: o que entra na inspeção",
      "paragraphs": [
        "Freios: pastilhas e discos (espessura e desgaste), nível e estado do fluido de freio — fluido é higroscópico, absorve umidade com o tempo e perde eficiência; a troca segue o intervalo do manual. Em descida de serra carregado, freio é o sistema mais exigido da viagem.",
        "Fluidos e filtros: nível e prazo do óleo do motor e do filtro (se a troca vence durante a viagem, antecipe), fluido de arrefecimento no nível e com aditivo na proporção correta, fluido da direção e água do limpador de para-brisa. Correia de acessórios (e a dentada, se estiver no intervalo do manual) entram na inspeção visual e pelo histórico: correia não avisa antes de romper."
      ]
    },
    {
      "heading": "Bateria, iluminação, limpadores e ar-condicionado",
      "paragraphs": [
        "Bateria: a maioria das panes em viagem começa numa bateria que já vinha dando sinais (partida pesada, luzes fracas ao dar partida). O teste de carga e do sistema de recarga leva minutos e evita a pane no posto ou na praia. Iluminação: faróis, lanternas, setas, luz de freio e de ré — lâmpada queimada em estrada é risco e multa. Limpadores: palhetas ressecadas não limpam sob chuva de verão; a troca é barata e rápida.",
        "Ar-condicionado: antes de viajar, confira se a ventilação funciona e se há odores. A Carplus faz somente higienização do sistema e troca de filtro de cabine; em caso de falta de refrigeração, recarga de gás ou reparo, procure uma oficina especializada."
      ]
    },
    {
      "heading": "Documentos, itens de emergência e o que levar no carro",
      "paragraphs": [
        "Além do carro, revise o kit: triângulo em condições, macaco e chave de roda testados, cabo de transferência (chupeta), lanterna, colete refletivo quando houver, e os contatos de emergência e do seguro/guincho salvos no celular. Confira documento do veículo e habilitação (também nas versões digitais) e a validade do licenciamento.",
        "Na véspera, o básico que o próprio motorista faz: calibrar os pneus frios já com a carga prevista, completar a água do limpador, testar todas as luzes com ajuda de alguém, conferir o nível do óleo pela vareta (nos carros que a têm) e planejar paradas — a revisão cuida do carro; o descanso cuida de quem dirige."
      ]
    },
    {
      "heading": "Revisão de férias no Portão, em Curitiba",
      "paragraphs": [
        "A Carplus Pneus e Oficina fica na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, e atende de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Para agendar a revisão antes da viagem, chame no WhatsApp (41) 3082-7282 informando modelo, ano do carro e a data prevista da viagem — assim o checklist completo entra na agenda com folga. Conteúdo informativo: não substitui a inspeção presencial do veículo."
      ]
    }
  ],
  "sources": [
    {
      "label": "Guia do Auto: revisão de férias e checklist de viagem",
      "url": "https://guiadoauto.com.br/revisao-de-ferias/"
    }
  ],
  "relatedLinks": [
    {
      "label": "Revisão geral na Carplus",
      "href": "/servico/revisao-geral"
    },
    {
      "label": "Inspeção veicular na Carplus",
      "href": "/servico/inspecao-veicular"
    },
    {
      "label": "Manutenção de freios na Carplus",
      "href": "/servico/manutencao-de-freios"
    },
    {
      "label": "Bateria automotiva na Carplus",
      "href": "/servico/bateria-automotiva"
    },
    {
      "label": "Falar com a Carplus",
      "href": "/contato"
    }
  ],
  "faqs": [
    {
      "question": "Com quanta antecedência devo fazer a revisão antes de viajar?",
      "answer": "Alguns dias antes da viagem. Se a inspeção apontar troca de peça, há tempo de fazer o serviço com calma e rodar com o carro na cidade antes da estrada, confirmando que está tudo normal."
    },
    {
      "question": "O estepe também entra na revisão de viagem?",
      "answer": "Sim, e é um dos itens mais esquecidos. Estepe perde pressão parado e a borracha envelhece: confira calibragem, estado geral e a presença e o funcionamento de macaco, chave de roda e triângulo."
    },
    {
      "question": "Se a troca de óleo vence durante a viagem, antecipo?",
      "answer": "Sim. Viajar com óleo vencido ou no limite, com o carro carregado e em uso intenso, não vale o risco. O mesmo vale para fluido de freio e correia dentada próximos do intervalo do manual."
    },
    {
      "question": "A revisão de férias inclui ar-condicionado?",
      "answer": "Para o ar-condicionado, a Carplus realiza somente higienização e troca do filtro de cabine, sob consulta. Falhas de refrigeração devem ser tratadas em oficina especializada."
    }
  ],
  "video": {
    "id": "bk9FPJlmgik",
    "title": "Não deixe para a última hora! Agende sua revisão de fim de ano | Carplus Pneus",
    "caption": "Revisão de fim de ano antes das viagens de férias — vídeo do canal oficial Carplus Automotiva no YouTube."
  }
},
{
  "slug": "direcao-dura-barulho-vazamento-sinais-curitiba",
  "title": "Direção dura, com barulho ou vazando: sinais na direção hidráulica e elétrica",
  "description": "Resposta direta: direção pesada, ruído ao esterçar, fluido baixando ou folga no volante pedem inspeção — direção é item de segurança e não se adia. Veja como diferenciar direção hidráulica, elétrica e eletro-hidráulica e o que é verificado na oficina em Curitiba.",
  "category": "Suspensão e direção",
  "publishedAt": "2026-12-20",
  "image": "/images/blog/direcao-hidraulica-eletrica-carplus.jpg",
  "imageAlt": "Mecânico da Carplus inspecionando o carro no elevador, no Portão, em Curitiba",
  "readMinutes": 6,
  "sections": [
    {
      "heading": "Resposta direta: direção é segurança — sintoma nela não se adia",
      "paragraphs": [
        "A direção é o sistema que liga o volante às rodas e permite controlar a trajetória do carro. Quando ela fica dura de repente, faz barulho ao esterçar, apresenta folga ou vaza fluido, o carro está avisando que algo saiu do padrão — e direção não é item para 'ir levando': uma falha em curva ou em desvio rápido compromete diretamente o controle do veículo.",
        "O sintoma mais urgente é a direção que endurece de forma súbita ou intermitente (pesada em manobra, normal em seguida): pode indicar bomba hidráulica fraca, correia de acessórios patinando ou, nos sistemas elétricos, falha no motor ou no sensor de torque. Nesses casos, reduza a velocidade, evite manobras bruscas e leve o carro à oficina sem forçar o volante."
      ]
    },
    {
      "heading": "Hidráulica, elétrica ou eletro-hidráulica: qual é a do seu carro?",
      "paragraphs": [
        "Na direção hidráulica, uma bomba acionada por correia pressuriza o fluido que ajuda a girar a caixa de direção. Sinais típicos de problema: chiado ou ronco ao esterçar até o fim do curso, fluido baixando no reservatório, manchas avermelhadas sob o carro e volante pesado em baixa velocidade.",
        "Na direção elétrica (EPS), um motor elétrico faz a assistência e não há fluido nem bomba hidráulica. Os sintomas mudam: luz de direção/EPS acesa no painel, assistência que some e volta, volante 'puxando' para um lado ou tremendo. Já a eletro-hidráulica combina bomba elétrica com circuito hidráulico — e pode apresentar os dois tipos de sintoma. Identificar o sistema do carro é o primeiro passo do diagnóstico, porque as causas e os testes são diferentes."
      ]
    },
    {
      "heading": "As causas mais comuns de direção dura e barulhenta",
      "paragraphs": [
        "No sistema hidráulico, as causas frequentes são: nível baixo de fluido por vazamento em mangueiras, retentores da caixa ou da bomba; fluido vencido ou contaminado; bomba desgastada; e correia de acessórios frouxa, gasta ou contaminada com óleo. Um detalhe importante: fluido não baixa em sistema fechado e íntegro — completar o nível sem achar o vazamento só adia a falha e pode deixar a bomba trabalhar seca.",
        "No sistema elétrico, entram sensor de torque, motor da coluna ou da caixa, chicote e conectores, bateria/alternador fracos (a EPS é grande consumidora de energia) e necessidade de calibração após alinhamento ou troca de componentes. Por isso 'direção dura' não tem peça única: o diagnóstico separa causa mecânica, hidráulica e elétrica antes de condenar qualquer componente."
      ]
    },
    {
      "heading": "Folga no volante e carro puxando: nem tudo é direção",
      "paragraphs": [
        "Folga excessiva no volante e desgaste irregular dos pneus também aparecem quando há folga em terminais de direção, barras axiais, buchas ou na própria caixa — componentes que trabalham junto com a suspensão. E carro puxando para um lado pode ser alinhamento fora do especificado, pressão desigual dos pneus ou problema de freio, não necessariamente da direção.",
        "É por isso que a inspeção séria levanta o carro e verifica o conjunto: caixa, terminais, axiais, coifas, correia, fluido e, no sistema elétrico, leitura de falhas com scanner. Trocar a caixa de direção — peça cara — sem esse roteiro é o caminho mais rápido para gastar muito e não resolver."
      ]
    },
    {
      "heading": "O que NÃO fazer com a direção apresentando sintoma",
      "paragraphs": [
        "Não complete fluido hidráulico com produto fora da especificação do fabricante: fluidos de direção têm especificações próprias e o produto errado ataca retentores e acelera vazamentos. Não use 'veda-vazamento' como solução definitiva — no máximo mascara o sintoma enquanto o desgaste continua. Não force o volante parado com o carro desligado, hábito que sobrecarrega caixa e terminais.",
        "E não adie: direção que vaza perde assistência progressivamente, e direção elétrica com falha intermitente pode perder a assistência justamente numa manobra. Anote quando o sintoma aparece (a frio, em manobra, ao esterçar tudo, em velocidade) — essa informação encurta o diagnóstico."
      ]
    },
    {
      "heading": "Inspeção de direção no Portão, em Curitiba",
      "paragraphs": [
        "A Carplus Pneus e Oficina fica na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, e atende de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Se a direção está dura, barulhenta, com folga ou vazando, chame no WhatsApp (41) 3082-7282 informando modelo, ano do carro e o sintoma: pesa em manobra, faz ruído ao esterçar ou está baixando fluido. Conteúdo informativo: não substitui a inspeção presencial do sistema de direção."
      ]
    }
  ],
  "sources": [
    {
      "label": "Guia do Auto: direção hidráulica e elétrica — sinais e manutenção",
      "url": "https://guiadoauto.com.br/direcao-hidraulica-eletrica/"
    }
  ],
  "relatedLinks": [
    {
      "label": "Reparo de direção hidráulica na Carplus",
      "href": "/servico/reparo-de-direcao-hidraulica"
    },
    {
      "label": "Direção hidráulica na Carplus",
      "href": "/servico/direcao-hidraulica"
    },
    {
      "label": "Suspensão e direção na Carplus",
      "href": "/servico/suspensao-direcao"
    },
    {
      "label": "Falar com a Carplus",
      "href": "/contato"
    }
  ],
  "faqs": [
    {
      "question": "Direção hidráulica pesada em manobra: o que pode ser?",
      "answer": "As causas mais comuns são nível baixo de fluido por vazamento, bomba hidráulica desgastada, fluido vencido ou correia de acessórios patinando. Como fluido não baixa em sistema íntegro, é preciso achar o vazamento — só completar o nível não resolve."
    },
    {
      "question": "Posso andar com a direção vazando fluido?",
      "answer": "Não é recomendado. O vazamento tende a aumentar, a bomba pode trabalhar seca e a assistência pode falhar de forma progressiva ou súbita. Direção é item de segurança: agende a inspeção o quanto antes."
    },
    {
      "question": "Direção elétrica não usa fluido?",
      "answer": "A direção elétrica pura (EPS) não usa fluido nem bomba hidráulica: a assistência vem de um motor elétrico. Os sintomas típicos são luz de EPS no painel, assistência intermitente e volante puxando. Já a eletro-hidráulica usa bomba elétrica com circuito hidráulico e fluido."
    },
    {
      "question": "Barulho ao esterçar é sempre da direção?",
      "answer": "Não necessariamente. Ruído ao esterçar também pode vir de buchas, rolamento do amortecedor (prato), terminais ou da suspensão. A inspeção no elevador separa a origem antes de qualquer troca de peça."
    }
  ],
  "video": {
    "id": "3DCLHYZjBnw",
    "title": "Diagnóstico honesto e transparência para o seu carro | Carplus Curitiba",
    "caption": "Diagnóstico antes do reparo na Carplus — vídeo do canal oficial Carplus Automotiva no YouTube."
  }
},
{
  "slug": "troca-de-oleo-do-cambio-automatico-quando-fazer-curitiba",
  "title": "Troca de óleo do câmbio automático: quando fazer e por que não é 'vitalício'",
  "description": "Resposta direta: o fluido do câmbio automático envelhece com calor e uso e deve ser trocado no intervalo do manual do veículo — a ideia de fluido 'vitalício' vale para condições ideais, não para o trânsito urbano. Veja os sinais de fluido vencido e como a troca é feita em Curitiba.",
  "category": "Motor e diagnóstico",
  "publishedAt": "2026-12-20",
  "image": "/images/blog/oleo-cambio-automatico-carplus.jpg",
  "imageAlt": "Equipe da Carplus trabalhando em carros na oficina, no Portão, em Curitiba",
  "readMinutes": 6,
  "sections": [
    {
      "heading": "Resposta direta: fluido de câmbio envelhece — siga o manual do seu carro",
      "paragraphs": [
        "O fluido do câmbio automático (ATF) não serve só para lubrificar: ele transmite força no conversor de torque, refrigera o conjunto, protege engrenagens e alimenta o corpo de válvulas que comanda as trocas. Com calor, tempo e quilometragem, o fluido oxida, perde aditivos e carrega partículas do desgaste natural — e câmbio que trabalha com fluido vencido troca marcha pior e desgasta mais rápido.",
        "Alguns fabricantes anunciam fluido 'vitalício' ou intervalos longos, mas essas recomendações pressupõem uso em condições ideais. Trânsito urbano pesado, anda-e-para, subidas e calor — o uso real em Curitiba e em qualquer capital — é classificado pelos próprios manuais como uso severo, que encurta intervalos. A referência segura é o plano de manutenção do manual do seu veículo, interpretado conforme o uso que o carro realmente tem."
      ]
    },
    {
      "heading": "Sinais de que o fluido do câmbio pode estar vencido",
      "paragraphs": [
        "Os sinais clássicos são: trocas de marcha com tranco ou atraso, patinação (giro sobe e o carro demora a responder), hesitação ao engatar D ou R, ruídos incomuns do câmbio, vibração em velocidade constante e, em carros com vareta ou em inspeção, fluido escuro e com cheiro de queimado — fluido novo é avermelhado e translúcido.",
        "Importante: esses sintomas também aparecem em falhas eletrônicas e mecânicas do câmbio. Fluido vencido é a causa mais simples e barata de verificar primeiro, mas trocar o fluido não conserta câmbio já danificado — por isso o sintoma pede avaliação, não apenas a troca automática do fluido."
      ]
    },
    {
      "heading": "Troca parcial, total e o filtro: o que muda",
      "paragraphs": [
        "Na troca parcial (por gravidade), sai apenas parte do fluido — o que está no cárter — e o restante fica no conversor e no corpo de válvulas. É melhor do que nada, mas dilui fluido novo em fluido velho. Na troca total com máquina de diálise (flush controlado), o equipamento substitui praticamente todo o fluido do circuito enquanto o motor funciona, com o câmbio operando nas marchas.",
        "Alguns câmbios têm filtro interno substituível, outros apenas tela lavável, e há modelos selados sem vareta, em que nível e troca exigem procedimento e temperatura controlados por scanner. O método correto depende do modelo do câmbio — seguir o procedimento do fabricante é o que separa uma manutenção preventiva de um problema criado na oficina."
      ]
    },
    {
      "heading": "O fluido certo: especificação não é detalhe",
      "paragraphs": [
        "ATF não é tudo igual: cada câmbio exige uma especificação (como Dexron, Mercon, CVT fluid ou fluidos proprietários de cada montadora), e câmbios CVT e automatizados de dupla embreagem usam fluidos completamente diferentes dos automáticos convencionais. Usar fluido fora da especificação altera o atrito das embreagens internas e pode causar patinação, trancos e desgaste acelerado.",
        "Também não se resolve sintoma com aditivo 'milagroso' no câmbio: se há tranco ou patinação, o caminho é diagnóstico. A manutenção correta registra qual fluido foi usado, a quantidade e a quilometragem — informação que valoriza o histórico do carro, inclusive na revenda."
      ]
    },
    {
      "heading": "Quando trocar: intervalo, uso severo e histórico desconhecido",
      "paragraphs": [
        "Sem uma regra única para todos os carros, o roteiro prudente é: siga o intervalo do manual; considere uso severo (trânsito diário pesado, trajetos curtos, reboque) como motivo para antecipar; e, em carro usado recém-comprado sem histórico comprovado, inclua a avaliação do fluido do câmbio na primeira revisão — é um dos itens mais esquecidos pelos donos anteriores.",
        "Se o câmbio já apresenta sintomas fortes (patinação intensa, trancos severos, luz de falha), a avaliação vem antes da troca: em câmbios muito desgastados, a decisão sobre o fluido faz parte do diagnóstico, não um passo automático. Transparência aqui evita gastar com troca quando o problema já é mecânico."
      ]
    },
    {
      "heading": "Câmbio automático no Portão, em Curitiba",
      "paragraphs": [
        "A Carplus Pneus e Oficina fica na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, e atende de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Para avaliar o fluido do câmbio automático, chame no WhatsApp (41) 3082-7282 informando modelo, ano, motorização e quilometragem do carro, e se há algum sintoma nas trocas de marcha. Conteúdo informativo: não substitui a avaliação presencial do câmbio."
      ]
    }
  ],
  "sources": [
    {
      "label": "Guia do Auto: óleo do câmbio automático — troca e intervalos",
      "url": "https://guiadoauto.com.br/oleo-cambio-automatico/"
    }
  ],
  "relatedLinks": [
    {
      "label": "Troca de óleo de câmbio automático na Carplus",
      "href": "/servico/troca-de-oleo-de-cambio-automatico"
    },
    {
      "label": "Oficina especializada em câmbio automático em Curitiba",
      "href": "/oficina/oficina-especializada-cambio-automatico-curitiba"
    },
    {
      "label": "Revisão geral na Carplus",
      "href": "/servico/revisao-geral"
    },
    {
      "label": "Falar com a Carplus",
      "href": "/contato"
    }
  ],
  "faqs": [
    {
      "question": "Óleo de câmbio automático é vitalício mesmo?",
      "answer": "A recomendação de fluido 'vitalício' pressupõe condições ideais de uso. No trânsito urbano — anda-e-para, calor e trajetos curtos — os manuais classificam o uso como severo e os intervalos caem. A referência segura é o plano de manutenção do manual do seu carro, interpretado pelo uso real."
    },
    {
      "question": "Quais os sinais de fluido de câmbio vencido?",
      "answer": "Trancos ou atraso nas trocas, patinação, hesitação ao engatar D ou R, vibração em velocidade constante e fluido escuro com cheiro de queimado. Os mesmos sintomas podem indicar falha eletrônica ou mecânica, por isso pedem avaliação — o fluido é o primeiro item a verificar."
    },
    {
      "question": "Troca parcial ou total do fluido: qual a diferença?",
      "answer": "Na parcial, sai só o fluido do cárter e parte do fluido velho permanece no conversor e no corpo de válvulas. Na total, com máquina apropriada, praticamente todo o fluido do circuito é substituído. O método indicado depende do modelo do câmbio e do procedimento do fabricante."
    },
    {
      "question": "Posso usar qualquer ATF no meu câmbio?",
      "answer": "Não. Cada câmbio exige uma especificação de fluido, e CVT e dupla embreagem usam fluidos próprios. Fluido fora da especificação altera o atrito interno e pode causar patinação, trancos e desgaste acelerado."
    }
  ],
  "video": {
    "id": "_psm6rgS4yQ",
    "title": "Agende a revisão do seu carro antes que a agenda feche! | Carplus Pneus",
    "caption": "Revisão preventiva em dia evita imprevistos com o seu carro — vídeo do canal oficial Carplus Automotiva no YouTube."
  }
},
{
  "slug": "luz-de-injecao-acesa-o-que-pode-ser-curitiba",
  "title": "Luz de injeção acesa no painel: o que pode ser e quando parar o carro",
  "description": "Resposta direta: luz de injeção acesa fixa pede diagnóstico com scanner o quanto antes; se estiver piscando, o motor está falhando e o certo é parar e não forçar o carro. Veja as causas mais comuns e como é feito o diagnóstico em Curitiba.",
  "category": "Motor e diagnóstico",
  "publishedAt": "2026-12-18",
  "image": "/images/blog/luz-injecao-acesa-carplus.jpg",
  "imageAlt": "Mecânico da Carplus trabalhando no compartimento do motor, no Portão, em Curitiba",
  "readMinutes": 6,
  "sections": [
    {
      "heading": "Resposta direta: acesa fixa é aviso; piscando é urgência",
      "paragraphs": [
        "A luz de injeção — aquele símbolo de motor no painel — acende quando a central eletrônica do carro detecta algo fora do padrão no motor ou nas emissões e grava um código de falha. Se a luz fica acesa de forma fixa e o carro anda normalmente, o problema costuma permitir rodar com cautela até a oficina, mas não é para ignorar: a falha tende a piorar, aumentar o consumo e pode danificar peças caras, como o catalisador.",
        "Se a luz está piscando, a situação muda: em geral indica falha de combustão ativa (misfire), com combustível sem queimar chegando ao escapamento. Nesse caso, reduza a velocidade, evite acelerar forte e pare o carro em local seguro — continuar rodando pode superaquecer e destruir o catalisador. O mesmo vale se, junto da luz, o carro perde força, falha, trepida ou a temperatura sobe."
      ]
    },
    {
      "heading": "As causas mais comuns (e por que chute não resolve)",
      "paragraphs": [
        "Entre as causas frequentes da luz de injeção acesa estão: velas e cabos de vela gastos, bobinas de ignição, bicos injetores sujos ou com defeito, sonda lambda (sensor de oxigênio), sensor de fluxo de ar (MAF) ou de pressão (MAP), corpo de borboleta (TBI) sujo, combustível de má qualidade, tampa do tanque mal vedada e falhas no catalisador. Em carros flex, combustível adulterado é causa recorrente no Brasil.",
        "O ponto é que o mesmo sintoma — luz acesa — pode vir de dezenas de componentes diferentes. Trocar peça por tentativa sai caro e nem sempre resolve: o diagnóstico correto começa lendo o código de falha gravado na central e interpretando os parâmetros ao vivo, não substituindo o primeiro suspeito da lista."
      ]
    },
    {
      "heading": "Como é feito o diagnóstico com scanner",
      "paragraphs": [
        "O diagnóstico eletrônico liga o scanner na tomada OBD do carro e lê os códigos de falha (DTCs) gravados pela central. Mas o código é só o ponto de partida: ele indica o circuito ou sistema que saiu do padrão, não necessariamente a peça culpada. Um código de mistura pobre, por exemplo, pode vir de entrada falsa de ar, bico entupido, bomba de combustível fraca ou sonda com leitura errada.",
        "Por isso o diagnóstico sério cruza o código com leituras ao vivo (sondas, sensores, avanço de ignição, correções de mistura), testes de atuadores e inspeção visual de chicotes, conectores e mangueiras. Só depois dessa etapa é que se define o reparo — e é isso que separa diagnóstico de 'apagar a luz': apagar o código sem corrigir a causa só faz a luz voltar dias depois."
      ]
    },
    {
      "heading": "Luz acesa aumenta consumo e reprova na inspeção de emissões",
      "paragraphs": [
        "Muitas falhas que acendem a luz fazem a central trabalhar com estratégias de emergência: mistura mais rica para proteger o motor, avanço de ignição conservador e, em alguns casos, limitação de potência. O resultado prático é consumo maior, desempenho pior e emissões acima do normal.",
        "Além do bolso, há o aspecto legal: veículo com luz de injeção acesa indica falha no sistema de controle de emissões, o que pode reprovar em inspeções veiculares de emissões onde elas são exigidas. Resolver a causa cedo costuma sair mais barato do que esperar a falha evoluir para o catalisador ou para o motor."
      ]
    },
    {
      "heading": "O que NÃO fazer quando a luz acender",
      "paragraphs": [
        "Não desconecte a bateria para 'resetar' a luz: isso apaga códigos e aprendizados da central, apaga também as evidências que o diagnóstico precisa e a luz volta assim que a falha reaparece. Não ignore a luz por semanas contando que 'o carro está andando bem' — falhas de ignição silenciosas destroem o catalisador aos poucos. E desconfie de quem condena uma peça cara sem mostrar o código de falha e os testes feitos.",
        "O que fazer: observe se a luz pisca ou fica fixa, note sintomas (falha, perda de força, consumo, cheiro), verifique se a tampa do tanque está bem fechada — causa simples e real — e agende o diagnóstico. Anotar quando a luz acendeu (após abastecer? em viagem? na partida a frio?) ajuda muito a investigação."
      ]
    },
    {
      "heading": "Diagnóstico de injeção eletrônica no Portão, em Curitiba",
      "paragraphs": [
        "A Carplus Pneus e Oficina fica na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, e atende de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Se a luz de injeção acendeu, chame no WhatsApp (41) 3082-7282 informando modelo, ano e motor do carro e descrevendo o comportamento: luz fixa ou piscando, falha ou não, e se acendeu depois de abastecer. Conteúdo informativo: não substitui o diagnóstico presencial com scanner."
      ]
    }
  ],
  "sources": [
    {
      "label": "Guia do Auto: luz de injeção acesa — causas e diagnóstico",
      "url": "https://guiadoauto.com.br/luz-injecao-acesa/"
    }
  ],
  "relatedLinks": [
    {
      "label": "Injeção eletrônica na Carplus",
      "href": "/servico/injecao-eletronica"
    },
    {
      "label": "Scanner automotivo na Carplus",
      "href": "/servico/scanner-automotivo"
    },
    {
      "label": "Diagnóstico eletrônico na Carplus",
      "href": "/servico/diagnostico-eletronico"
    },
    {
      "label": "Falar com a Carplus",
      "href": "/contato"
    }
  ],
  "faqs": [
    {
      "question": "Posso andar com a luz de injeção acesa?",
      "answer": "Se a luz está fixa e o carro anda normalmente, dá para rodar com cautela até a oficina — mas agende o diagnóstico logo, porque a falha pode piorar, aumentar o consumo e danificar o catalisador. Se a luz estiver piscando, pare o carro: indica falha de combustão ativa."
    },
    {
      "question": "Luz de injeção piscando é grave?",
      "answer": "Sim. Piscar costuma indicar falha de combustão (misfire) em curso, com combustível sem queimar indo para o escapamento, o que pode superaquecer e destruir o catalisador. Reduza, pare em local seguro e não force o motor."
    },
    {
      "question": "Apagar o código de falha resolve o problema?",
      "answer": "Não. Apagar o código só apaga o registro: sem corrigir a causa, a central detecta a falha de novo e a luz volta. O diagnóstico lê o código, interpreta os parâmetros ao vivo e testa os componentes antes de definir o reparo."
    },
    {
      "question": "Combustível ruim acende a luz de injeção?",
      "answer": "Pode acender. Combustível adulterado ou fora do padrão altera a mistura e a combustão, e a central registra falha. Se a luz acendeu logo depois de abastecer, informe isso na oficina — é uma pista importante para o diagnóstico."
    }
  ],
  "video": {
    "id": "3DCLHYZjBnw",
    "title": "Diagnóstico honesto e transparência para o seu carro | Carplus Curitiba",
    "caption": "Diagnóstico antes do reparo na Carplus — vídeo do canal oficial Carplus Automotiva no YouTube."
  }
},
{
  "slug": "motor-esquentando-superaquecimento-arrefecimento-curitiba",
  "title": "Motor esquentando demais: superaquecimento, arrefecimento e o que fazer",
  "description": "Resposta direta: ponteiro de temperatura subindo ou luz de temperatura acesa pede parada imediata em local seguro — nunca abra a tampa do reservatório com o motor quente. Veja as causas do superaquecimento e o papel do fluido de arrefecimento em Curitiba.",
  "category": "Motor e diagnóstico",
  "publishedAt": "2026-12-18",
  "image": "/images/blog/superaquecimento-arrefecimento-carplus.jpg",
  "imageAlt": "Mecânico da Carplus inspecionando o compartimento do motor e o reservatório de arrefecimento, no Portão, em Curitiba",
  "readMinutes": 6,
  "sections": [
    {
      "heading": "Resposta direta: temperatura subiu, pare o carro",
      "paragraphs": [
        "O sistema de arrefecimento mantém o motor na faixa ideal de trabalho. Quando o ponteiro de temperatura passa do meio, entra na zona vermelha ou a luz de temperatura acende, o motor está superaquecendo — e continuar rodando, mesmo 'só mais um pouquinho', pode empenar o cabeçote e transformar um reparo simples em retífica de motor.",
        "Pare em local seguro, desligue o motor e não abra a tampa do reservatório nem do radiador com o sistema quente: o líquido pressurizado pode jorrar e causar queimaduras graves. Espere o motor esfriar por completo antes de qualquer verificação — e nunca jogue água fria em motor quente, o choque térmico também danifica componentes."
      ]
    },
    {
      "heading": "As causas mais comuns do superaquecimento",
      "paragraphs": [
        "Superaquecimento quase sempre nasce de um destes pontos: nível baixo de fluido (por vazamento em mangueiras, radiador, bomba d'água ou reservatório), válvula termostática travada, eletroventilador que não arma (motor elétrico, relé, fusível ou sensor), radiador obstruído por sujeira interna ou externa, bomba d'água desgastada, correia de acessórios rompida ou ar no sistema após uma manutenção mal sangrada.",
        "O sintoma ajuda a separar: esquenta no trânsito parado mas normaliza andando aponta para o eletroventilador; esquenta em qualquer situação, com nível baixando, aponta para vazamento ou válvula termostática; vapor saindo do capô indica vazamento sob pressão. Em todos os casos, completar o nível sem achar a causa só adia o problema — fluido não some sozinho de um sistema fechado e íntegro."
      ]
    },
    {
      "heading": "Fluido de arrefecimento não é 'água com corante'",
      "paragraphs": [
        "O fluido correto é a mistura de água desmineralizada com aditivo (etilenoglicol ou orgânico, conforme a especificação do fabricante do veículo), na proporção indicada. O aditivo eleva o ponto de ebulição, baixa o de congelamento, inibe a corrosão interna de radiador, bomba e galerias do motor e lubrifica a bomba d'água.",
        "Usar só água de torneira acelera corrosão e ferrugem interna, que entopem o radiador e reduzem a troca de calor — o carro passa a trabalhar cada vez mais quente. E misturar aditivos de tecnologias diferentes, ou completar com produto fora da especificação, pode gerar reação e borra no sistema. A troca do fluido segue o prazo do manual do veículo; fluido escuro, com ferrugem ou partículas é sinal de que a troca está atrasada."
      ]
    },
    {
      "heading": "Sinais de alerta antes do superaquecimento",
      "paragraphs": [
        "O sistema costuma avisar antes de ferver: ponteiro de temperatura oscilando acima do normal, necessidade frequente de completar o reservatório, manchas de fluido colorido (verde, rosa ou laranja, conforme o aditivo) sob o carro, mangueiras estufadas ou ressecadas, cheiro adocicado no compartimento do motor e ar quente do aquecedor interno que para de funcionar.",
        "Qualquer um desses sinais merece inspeção com teste de pressão do sistema, que revela vazamentos que a olho nu não aparecem. Diagnosticar nessa fase custa uma fração do que custa um cabeçote empenado."
      ]
    },
    {
      "heading": "Ferveu: o que fazer (e o que nunca fazer)",
      "paragraphs": [
        "Ferveu no trânsito? Ligue o alerta, pare em local seguro e desligue o motor. Se houver vapor, não abra o capô de imediato — espere dissipar. Nunca abra o reservatório quente, nunca complete com água fria em motor quente e não insista em rodar 'devagarinho' até em casa: superaquecimento sustentado queima a junta do cabeçote e pode fundir componentes internos.",
        "Depois de frio, se o nível estiver muito baixo e não houver oficina por perto, a saída segura é o guincho. Se o carro ferveu uma vez, ele precisa de diagnóstico antes de voltar ao uso normal — mesmo que a temperatura 'volte ao normal' depois de completar o nível."
      ]
    },
    {
      "heading": "Arrefecimento e revisão no Portão, em Curitiba",
      "paragraphs": [
        "A Carplus Pneus e Oficina fica na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, e atende de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Se o carro está esquentando, baixando fluido ou com o ponteiro oscilando, chame no WhatsApp (41) 3082-7282 informando modelo, ano e motor e descrevendo o sintoma: esquenta parado, andando, ou está baixando nível. Conteúdo informativo: não substitui a inspeção presencial do sistema de arrefecimento."
      ]
    }
  ],
  "sources": [
    {
      "label": "Guia do Auto: arrefecimento e superaquecimento — causas e cuidados",
      "url": "https://guiadoauto.com.br/arrefecimento-superaquecimento/"
    }
  ],
  "relatedLinks": [
    {
      "label": "Troca de fluido de arrefecimento na Carplus",
      "href": "/servico/troca-de-fluido-de-arrefecimento"
    },
    {
      "label": "Manutenção de motor na Carplus",
      "href": "/servico/manutencao-motor"
    },
    {
      "label": "Revisão geral na Carplus",
      "href": "/servico/revisao-geral"
    },
    {
      "label": "Falar com a Carplus",
      "href": "/contato"
    }
  ],
  "faqs": [
    {
      "question": "Posso abrir a tampa do reservatório com o motor quente?",
      "answer": "Não, nunca. O sistema trabalha pressurizado e o fluido quente pode jorrar e causar queimaduras graves. Espere o motor esfriar por completo antes de abrir o reservatório ou o radiador."
    },
    {
      "question": "Posso usar só água no lugar do fluido de arrefecimento?",
      "answer": "Não como prática permanente. O correto é água desmineralizada com o aditivo especificado pelo fabricante, na proporção indicada: o aditivo evita corrosão, eleva o ponto de ebulição e protege bomba e radiador. Água de torneira sozinha acelera ferrugem e entupimento interno."
    },
    {
      "question": "O carro esquenta no trânsito, mas andando normaliza. O que pode ser?",
      "answer": "Esse padrão aponta para o eletroventilador (motor, relé, fusível ou sensor) ou para o radiador com troca de calor prejudicada: parado, o sistema depende do ventilador; andando, o vento faz o trabalho. Precisa de diagnóstico para confirmar."
    },
    {
      "question": "Completei o fluido e a temperatura normalizou. Está resolvido?",
      "answer": "Não necessariamente. Fluido não baixa em sistema fechado e íntegro: se baixou, há vazamento ou consumo anormal a investigar. Rodar sem diagnóstico arrisca novo superaquecimento e danos ao cabeçote."
    }
  ],
  "video": {
    "id": "_psm6rgS4yQ",
    "title": "Agende a revisão do seu carro antes que a agenda feche! | Carplus Pneus",
    "caption": "Revisão preventiva em dia evita imprevistos com o seu carro — vídeo do canal oficial Carplus Automotiva no YouTube."
  }
},
{
  "slug": "rodizio-de-pneus-quando-fazer-esquema-curitiba",
  "title": "Rodízio de pneus: quando fazer, esquema por tração e cuidados",
  "description": "Resposta direta: faça o rodízio no intervalo do manual do carro — em geral a cada 8 a 10 mil km — seguindo o esquema da tração e do tipo de pneu, com calibragem reajustada no fim. Veja como funciona em Curitiba.",
  "category": "Pneus e segurança",
  "publishedAt": "2026-12-16",
  "image": "/images/blog/rodizio-pneus-carplus.jpg",
  "imageAlt": "Mecânico da Carplus manuseando um pneu na montadora, no Portão, em Curitiba",
  "readMinutes": 6,
  "sections": [
    {
      "heading": "Resposta direta: a cada 8 a 10 mil km, ou no prazo do manual",
      "paragraphs": [
        "O rodízio de pneus deve seguir primeiro o intervalo do manual do proprietário. Na falta de uma indicação específica, fabricantes como a Michelin orientam rodar os pneus aproximadamente a cada 8.000 a 10.000 km. O objetivo é simples: igualar o desgaste entre os quatro pneus, porque cada posição do carro gasta a banda de rodagem de um jeito diferente.",
        "Nos carros de tração dianteira — a maioria no Brasil — os pneus da frente dirigem, tracionam e concentram a maior parte da frenagem, então gastam bem mais rápido que os traseiros. Sem rodízio, os dianteiros acabam muito antes, o conjunto fica desequilibrado e a troca de apenas dois pneus vira rotina. Com o rodízio em dia, os quatro envelhecem juntos e a vida útil do jogo aumenta."
      ]
    },
    {
      "heading": "O esquema depende da tração do carro",
      "paragraphs": [
        "Não existe um desenho único de rodízio: o esquema correto depende de qual eixo traciona o veículo. Para pneus da mesma medida nas quatro rodas, os padrões mais usados são:"
      ],
      "bullets": [
        "Tração dianteira: os dianteiros vão retos para trás, no mesmo lado; os traseiros cruzam de lado ao vir para a frente.",
        "Tração traseira: o inverso — os traseiros vão retos para a frente, no mesmo lado; os dianteiros cruzam de lado ao ir para trás.",
        "Tração integral ou 4x4: em geral o cruzamento em X, com cada pneu indo para o canto oposto, salvo orientação diferente do fabricante do veículo.",
        "O manual do carro sempre prevalece: se ele indicar um esquema próprio, é esse que deve ser seguido."
      ]
    },
    {
      "heading": "Pneu direcional e assimétrico mudam a regra",
      "paragraphs": [
        "Pneus direcionais, identificados pela seta de sentido de rotação na lateral, só podem trocar de posição entre frente e trás do mesmo lado — nunca cruzar de lado sem desmontar o pneu da roda e remontar no sentido correto. Rodar um pneu direcional ao contrário compromete a drenagem de água e o comportamento em piso molhado.",
        "Pneus assimétricos têm lado externo definido, marcado como OUTSIDE na lateral: ao trocar a roda inteira de posição, o lado de fora continua para fora, o que permite os esquemas usuais conforme a tração. Em qualquer caso, quem faz o serviço deve conferir as marcações da lateral antes de definir o desenho — é um detalhe de segundos que evita erro de montagem."
      ]
    },
    {
      "heading": "Quando o rodízio NÃO resolve (e o que olhar junto)",
      "paragraphs": [
        "Rodízio iguala desgaste normal entre posições; ele não corrige desgaste irregular causado por outro problema. Se um pneu está gastando só por dentro, só por fora, em escamas ou em manchas, a causa pode ser alinhamento fora do padrão, pressão incorreta, amortecedor gasto ou folga na suspensão e na direção. Nesses casos, rodar os pneus sem diagnosticar só transfere o problema para outra posição.",
        "Por isso o rodízio rende mais quando vem acompanhado de inspeção: profundidade dos sulcos dos quatro pneus, estado das laterais, calibragem, e conferência de alinhamento e balanceamento quando houver sintoma — vibração no volante, carro puxando para um lado ou desgaste desigual. Se o pneu é desmontado da roda no processo, o balanceamento deve ser refeito; se a roda troca de lugar inteira, ele se mantém."
      ]
    },
    {
      "heading": "Medidas diferentes, estepe e pneu novo: exceções importantes",
      "paragraphs": [
        "Carros com medidas diferentes entre dianteira e traseira não fazem rodízio entre eixos — no máximo trocam de lado, se o tipo de pneu permitir e o manual autorizar. O estepe temporário, aquele mais fino, não entra no rodízio: ele é só para emergência, com limites de velocidade e distância indicados pelo fabricante.",
        "E quando só dois pneus são trocados, a recomendação dos fabricantes é montar os novos — ou os menos gastos — no eixo traseiro, para preservar a estabilidade do carro em piso molhado e em manobras de emergência, mesmo em carros de tração dianteira. Parece contraintuitivo, mas é a orientação consolidada da indústria."
      ]
    },
    {
      "heading": "Rodízio de pneus no Portão, em Curitiba",
      "paragraphs": [
        "A Carplus Pneus e Oficina fica na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, e atende de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Para organizar o rodízio, chame no WhatsApp (41) 3082-7282 informando modelo, ano e medida dos pneus — e, se souber, há quantos quilômetros foi o último rodízio. No fim do serviço, a calibragem é reajustada para a pressão indicada para cada eixo. Conteúdo informativo: não substitui a inspeção presencial dos pneus."
      ]
    }
  ],
  "sources": [
    {
      "label": "Michelin: rotação de pneus — intervalo e esquemas por tração",
      "url": "https://www.michelin.pt/auto/conselhos/cuidar-dos-pneus/rotacao-pneus"
    }
  ],
  "relatedLinks": [
    {
      "label": "Rodízio de pneus na Carplus",
      "href": "/servico/rodizio-de-pneus"
    },
    {
      "label": "Alinhamento 3D e balanceamento: quando fazer",
      "href": "/blog/alinhamento-3d-e-balanceamento-quando-fazer-curitiba"
    },
    {
      "label": "Quando trocar os pneus: TWI, idade e desgaste",
      "href": "/blog/quando-trocar-os-pneus-twi-idade-desgaste"
    },
    {
      "label": "Falar com a Carplus",
      "href": "/contato"
    }
  ],
  "faqs": [
    {
      "question": "De quantos em quantos quilômetros faz rodízio de pneus?",
      "answer": "Vale primeiro o manual do carro. Como referência geral, fabricantes como a Michelin orientam aproximadamente a cada 8.000 a 10.000 km, para igualar o desgaste entre os quatro pneus."
    },
    {
      "question": "Pneu direcional pode cruzar de lado no rodízio?",
      "answer": "Não sem desmontar: pneu direcional só troca entre frente e trás do mesmo lado, mantendo o sentido de rotação da seta na lateral. Cruzar de lado exige desmontar e remontar o pneu na roda."
    },
    {
      "question": "Depois do rodízio precisa balancear e alinhar?",
      "answer": "Se a roda trocou de lugar inteira, o balanceamento se mantém; se o pneu foi desmontado da roda, balanceia de novo. O alinhamento é conferido quando há sintoma ou desgaste irregular — e a calibragem sempre é reajustada por eixo no fim."
    },
    {
      "question": "Troquei só dois pneus: eles vão na frente ou atrás?",
      "answer": "Atrás. Fabricantes recomendam os pneus novos ou menos gastos no eixo traseiro para preservar a estabilidade em piso molhado e em manobras de emergência, inclusive em carros de tração dianteira."
    }
  ],
  "video": {
    "id": "FRSVvo-NW84",
    "title": "Carplus Pneus e Oficina Mecânica em Curitiba",
    "caption": "Conheça a Carplus Pneus e Oficina no Portão, em Curitiba — vídeo do canal oficial Carplus Automotiva no YouTube."
  }
},
{
  "slug": "ar-condicionado-automotivo-nao-gela-causas-curitiba",
  "title": "Higienização do ar-condicionado e filtro de cabine em Curitiba: quando fazer",
  "description": "Ar do carro com mau cheiro ou ventilação fraca? Saiba quando consultar higienização e troca do filtro de cabine na Carplus Portão. Não fazemos recarga de gás nem conserto.",
  "category": "Conforto e climatização",
  "publishedAt": "2026-12-16",
  "image": "/images/blog/ar-condicionado-automotivo-carplus.jpg",
  "imageAlt": "Mecânico da Carplus verificando o compartimento do motor com o capô aberto, no Portão, em Curitiba",
  "readMinutes": 3,
  "sections": [
    {
      "heading": "O que a Carplus faz no ar-condicionado automotivo",
      "paragraphs": [
        "A Carplus realiza exclusivamente higienização do sistema de ar-condicionado e troca do filtro de cabine. Não realiza recarga de gás, diagnóstico ou reparo do sistema de refrigeração.",
        "Se o ar sai morno ou não resfria como antes, procure uma oficina especializada em refrigeração automotiva. A higienização e a troca do filtro não corrigem perda de gás, vazamentos ou defeitos do circuito."
      ]
    },
    {
      "heading": "Diferença entre ventilação fraca e falta de refrigeração",
      "paragraphs": [
        "Um filtro de cabine com sujeira pode reduzir a passagem de ar e contribuir para odores. A falta de ar frio, por outro lado, exige avaliação do sistema de refrigeração em local especializado. Se houver odor e ar quente juntos, não presuma que um único serviço resolverá ambos."
      ]
    },
    {
      "heading": "Quando solicitar higienização",
      "paragraphs": [
        "Se sentir cheiro desagradável ao ligar a ventilação, observe quando ocorre e consulte a higienização do sistema. O procedimento deve ser combinado conforme o veículo e pode ajudar a reduzir a sujeira e os odores. Não há garantia de que todo odor seja causado pelo sistema."
      ]
    },
    {
      "heading": "Troca do filtro de cabine (antipólen)",
      "paragraphs": [
        "O filtro de cabine ajuda a reter partículas do ar que entra no veículo; não é o mesmo filtro de ar do motor. Siga a orientação do manual e o estado da peça para decidir a troca. Informe modelo, ano e versão do carro para consultar compatibilidade."
      ]
    },
    {
      "heading": "Higienização e filtro de cabine no Portão, em Curitiba",
      "paragraphs": [
        "A Carplus Pneus e Oficina fica na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão, Curitiba. Peça pelo WhatsApp (41) 3082-7282 o orçamento de higienização ou troca do filtro de cabine, informando modelo, ano e versão. Se o seu problema é falta de refrigeração, procure uma empresa especializada."
      ]
    }
  ],
  "sources": [
    {
      "label": "Garagem do Cristhian: ar-condicionado do carro fraco — causas e diagnóstico",
      "url": "https://garagemdocristhian.com.br/blog/ar-condicionado-do-carro-fraco/"
    }
  ],
  "relatedLinks": [
    {
      "label": "Troca de filtro de cabine na Carplus",
      "href": "/servico/manutencao-de-ar-condicionado"
    },
    {
      "label": "Higienização de ar-condicionado na Carplus",
      "href": "/servico/higienizacao-de-ar-condicionado"
    },
    {
      "label": "Troca de óleo e filtros: quando fazer",
      "href": "/blog/troca-de-oleo-e-filtros-quando-fazer-curitiba"
    },
    {
      "label": "Falar com a Carplus",
      "href": "/contato"
    }
  ],
  "faqs": [
    {
      "question": "Quais serviços de ar-condicionado a Carplus realiza?",
      "answer": "A Carplus realiza exclusivamente higienização do sistema de ar-condicionado e troca do filtro de cabine. Não realiza recarga de gás, diagnóstico ou reparo do sistema de refrigeração."
    },
    {
      "question": "A Carplus faz carga de gás ou conserta o ar-condicionado?",
      "answer": "Não. Para falhas de refrigeração, vazamentos ou compressor, procure uma oficina especializada. Na Carplus fazemos somente higienização e troca do filtro de cabine."
    },
    {
      "question": "O ar não está gelando. Higienização resolve?",
      "answer": "Não necessariamente. A limpeza e a troca de filtro não corrigem falhas do circuito de refrigeração. Procure uma oficina especializada se o ar sai quente."
    },
    {
      "question": "O que fazer se o ar apresenta mau cheiro?",
      "answer": "Odor pode estar relacionado à sujeira ou umidade do sistema e ao filtro de cabine. Consulte a higienização e a troca do filtro na Carplus."
    },
    {
      "question": "Quando trocar o filtro de cabine?",
      "answer": "Siga o manual do veículo e o estado do filtro. Poeira, pouca vazão ou odor podem indicar necessidade de troca."
    },
    {
      "question": "Quanto custa o serviço?",
      "answer": "Informe modelo, ano e versão do veículo. A Carplus consulta o valor, a disponibilidade e o prazo da higienização ou troca de filtro."
    }
  ]
},
{
  "slug": "amortecedores-quando-trocar-sinais-curitiba",
  "title": "Amortecedores: quando trocar, sinais de desgaste e troca em pares",
  "description": "Resposta direta: não existe quilometragem fixa para trocar amortecedores — a troca é indicada quando a inspeção confirma perda de eficiência, vazamento ou dano, sempre em pares no mesmo eixo e com o kit avaliado. Veja os sinais em Curitiba.",
  "category": "Suspensão e segurança",
  "publishedAt": "2026-12-14",
  "image": "/images/blog/amortecedores-carplus.jpg",
  "imageAlt": "Mecânico da Carplus inspecionando a suspensão dianteira com a roda removida e o carro no elevador, no Portão, em Curitiba",
  "readMinutes": 6,
  "sections": [
    {
      "heading": "Resposta direta: sem km fixo, quem decide é a inspeção",
      "paragraphs": [
        "Não existe uma quilometragem universal para a troca dos amortecedores. Fabricantes como Cofap e Monroe orientam revisão periódica da suspensão — em geral ao menos uma vez por ano — e a substituição quando a avaliação confirma perda de eficiência, vazamento de óleo ou dano na peça. O desgaste depende do piso por onde o carro roda, da carga transportada, do estilo de condução e do estado dos demais componentes da suspensão.",
        "Isso significa que dois carros com a mesma quilometragem podem estar em situações bem diferentes: um que roda em asfalto bom e sem carga pode manter os amortecedores eficientes por muito mais tempo que outro que enfrenta buracos, lombadas e estradas ruins todos os dias em Curitiba e na região. Por isso, desconfie de prazos fechados sem inspeção: o diagnóstico é visual e funcional, com o carro no elevador."
      ]
    },
    {
      "heading": "O que o amortecedor faz (e por que ele é item de segurança)",
      "paragraphs": [
        "Quem sustenta o peso do carro é a mola; o amortecedor controla a velocidade com que a suspensão sobe e desce, mantendo o pneu em contato firme com o solo. Quando ele perde eficiência, a roda passa a quicar sobre as irregularidades, o contato com o piso fica intermitente e o carro perde estabilidade em curvas, em frenagens e em piso molhado.",
        "Testes de fabricantes mostram que amortecedores desgastados aumentam a distância de frenagem e antecipam a aquaplanagem. Ou seja: amortecedor gasto não é só desconforto — é segurança, e também é custo, porque acelera o desgaste irregular dos pneus."
      ]
    },
    {
      "heading": "Sinais de amortecedor gasto no dia a dia",
      "paragraphs": [
        "Os sinais costumam aparecer aos poucos, e o motorista se acostuma. Preste atenção a mudanças de comportamento do carro:"
      ],
      "bullets": [
        "Carroceria que continua balançando depois de lombadas, valetas e ondulações, em vez de estabilizar de imediato.",
        "Frente que mergulha demais nas frenagens ou carro que desvia ao frear.",
        "Inclinação exagerada nas curvas e sensação de instabilidade, inclusive com vento lateral.",
        "Batidas secas ou ruídos novos na suspensão ao passar por buracos.",
        "Óleo escorrendo pelo corpo do amortecedor, com poeira grudada na película oleosa.",
        "Pneus com desgaste irregular em manchas ou escamas, mesmo com alinhamento em dia.",
        "Volante vibrando ou carro difícil de manter em linha reta em piso irregular."
      ]
    },
    {
      "heading": "Teste do balanço ajuda, mas não substitui a inspeção",
      "paragraphs": [
        "O teste clássico de empurrar cada canto do carro para baixo e soltar pode indicar amortecedor muito fraco quando a carroceria oscila várias vezes, mas ele tem limites: amortecedor parcialmente desgastado pode passar no teste da garagem e ainda assim comprometer frenagem e estabilidade. A avaliação completa verifica vazamentos, fixações, coxins, batentes, coifas, buchas e folgas do conjunto, porque sintomas parecidos podem vir de outros componentes da suspensão.",
        "Se houver vazamento intenso, peça danificada ou solta, batidas fortes ou instabilidade que dificulte manter a trajetória, procure avaliação o quanto antes e evite rodar normalmente até lá."
      ]
    },
    {
      "heading": "Troca em pares e kit: o que conferir junto",
      "paragraphs": [
        "Quando a troca é indicada, ela deve ser feita em pares no mesmo eixo — os dois dianteiros ou os dois traseiros — para manter o comportamento equilibrado dos dois lados. Trocar um só deixa o carro com respostas diferentes em cada roda.",
        "Junto com os amortecedores, avalie o kit de montagem: coxim (que pode incluir rolamento, na dianteira de muitos modelos), batente e coifa. Coifa rasgada deixa entrar sujeira e água e encurta a vida do amortecedor novo; batente deteriorado não protege no fim de curso. Depois do serviço, o alinhamento deve ser conferido, porque a desmontagem da suspensão altera a geometria — e é também a hora de olhar o desgaste dos pneus.",
        "Para caminhonetes e uso fora de estrada, existem conjuntos específicos, como os kits de suspensão Ironman 4x4 trabalhados pela Carplus: a composição de cada kit varia por aplicação e deve ser confirmada para o seu veículo antes de qualquer decisão, sem presumir itens ou altura final."
      ]
    },
    {
      "heading": "Amortecedores no Portão, em Curitiba",
      "paragraphs": [
        "A Carplus Pneus e Oficina fica na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, e atende de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Para organizar a avaliação, chame no WhatsApp (41) 3082-7282 informando modelo, ano e versão do carro e descrevendo o sintoma: balanço, ruído, vazamento ou desgaste de pneu. Conteúdo informativo: não substitui uma inspeção presencial."
      ]
    }
  ],
  "sources": [
    {
      "label": "Guia do Auto: amortecedor gasto — sinais, revisão e troca em pares",
      "url": "https://guiadoauto.com.br/amortecedores-suspensao-sintomas-troca/"
    }
  ],
  "relatedLinks": [
    {
      "label": "Troca de amortecedores na Carplus",
      "href": "/servico/troca-de-amortecedores"
    },
    {
      "label": "Revisão de suspensão na Carplus",
      "href": "/servico/revisao-de-suspensao"
    },
    {
      "label": "Buchas da suspensão: sinais e quando trocar",
      "href": "/blog/buchas-da-suspensao-sinais-quando-trocar-curitiba"
    },
    {
      "label": "Falar com a Carplus",
      "href": "/contato"
    }
  ],
  "faqs": [
    {
      "question": "Com quantos quilômetros troca o amortecedor?",
      "answer": "Não há quilometragem fixa: fabricantes orientam revisão periódica, em geral ao menos uma vez por ano, e a troca quando a inspeção confirma perda de eficiência, vazamento ou dano. Piso, carga e estilo de condução mudam muito a vida útil."
    },
    {
      "question": "Posso trocar um amortecedor só?",
      "answer": "A recomendação é trocar em pares no mesmo eixo, para os dois lados responderem igual. Um amortecedor novo ao lado de um gasto deixa o comportamento do carro desequilibrado em curvas e frenagens."
    },
    {
      "question": "Precisa trocar coxim, batente e coifa junto?",
      "answer": "O kit deve ser avaliado na desmontagem: coifa rasgada deixa entrar sujeira e encurta a vida da peça nova, e batente ou coxim deteriorados comprometem o conjunto. A decisão segue o estado encontrado na inspeção do seu carro."
    },
    {
      "question": "Amortecedor gasto gasta o pneu?",
      "answer": "Sim. Sem controle do sobe e desce da roda, o pneu perde contato firme com o solo e desgasta de forma irregular, em manchas ou escamas. Depois da troca, confira o alinhamento e o estado dos pneus."
    }
  ],
  "video": {
    "id": "YWQAkM1LjQw",
    "title": "Kit de Suspensão Ironman 4x4: Mais Altura, Conforto e Estabilidade para sua Caminhonete!",
    "caption": "Kit de suspensão Ironman 4x4 para caminhonetes — vídeo do canal oficial Carplus Automotiva no YouTube. A composição de cada kit é confirmada por aplicação."
  }
},
{
  "slug": "bateria-automotiva-sinais-teste-quando-trocar-curitiba",
  "title": "Bateria automotiva: sinais de fim de vida, teste e quando trocar",
  "description": "Resposta direta: partida pesada de manhã, painel piscando e luzes fracas indicam bateria fraca — mas teste antes de trocar, porque luz da bateria acesa rodando costuma ser alternador. Veja como diferenciar em Curitiba.",
  "category": "Elétrica e partida",
  "publishedAt": "2026-12-14",
  "image": "/images/blog/bateria-automotiva-carplus.jpg",
  "imageAlt": "Mecânico da Carplus verificando o compartimento do motor e a bateria com o capô aberto, no Portão, em Curitiba",
  "readMinutes": 6,
  "sections": [
    {
      "heading": "Resposta direta: teste antes de trocar",
      "paragraphs": [
        "A bateria raramente morre sem avisar: partida pesada, principalmente na primeira partida do dia, painel piscando, rádio reiniciando e luzes fracas são os sinais clássicos de fim de vida. Fabricantes citam vida útil média de 2 a 4 anos, com verificações periódicas a partir de 2 a 3 anos de uso — mas o número que decide é o teste, não a idade sozinha.",
        "Testar antes de trocar evita gastar à toa: o mesmo sintoma de partida fraca pode vir de terminal com zinabre ou frouxo, de alternador que não carrega ou de consumo elétrico com o carro parado. A troca só se justifica quando o teste confirma que a bateria não segura carga ou não entrega a corrente de partida."
      ]
    },
    {
      "heading": "Sinais de bateria fraca",
      "paragraphs": [
        "Segundo fabricantes como Moura e Heliar, os sinais mais comuns evoluem aos poucos:"
      ],
      "bullets": [
        "Partida lenta, com o motor girando arrastado, pior de manhã e em dias frios.",
        "Só um estalo ao virar a chave, sem o motor girar.",
        "Painel piscando, multimídia reiniciando ou vidros lentos durante a partida.",
        "Faróis e luzes internas fracos ou oscilando em marcha lenta.",
        "Precisar de chupeta repetidas vezes em pouco tempo: a bateria não segura a carga.",
        "Zinabre (pó branco ou esverdeado) nos polos, que causa mau contato.",
        "Carcaça inchada, rachada, vazando ou com cheiro forte de enxofre: nesses casos, não tente recarregar — a bateria está comprometida."
      ]
    },
    {
      "heading": "Bateria, alternador ou mau contato? A luz do painel separa",
      "paragraphs": [
        "A confusão mais comum é a luz da bateria acesa com o motor ligado: na maioria das vezes ela indica falha no sistema de carga — alternador ou correia — e não bateria ruim. Com essa luz acesa rodando, o carro passa a andar só com a carga que restou, que costuma durar poucos minutos: desligue acessórios desnecessários e procure a oficina mais próxima, sem desligar o motor antes de chegar.",
        "O teste de tensão separa as causas: com o motor desligado há cerca de uma hora, uma bateria carregada marca em torno de 12,6 V ou mais; com o motor ligado, o sistema de carga deve manter algo na faixa de 13,5 V a 14,5 V. Abaixo disso, o alternador não está carregando direito; muito acima, há risco de sobrecarga. A leitura correta e a interpretação são feitas com o equipamento e o procedimento adequados — valores isolados, sem contexto, podem enganar."
      ]
    },
    {
      "heading": "O que encurta a vida da bateria",
      "paragraphs": [
        "Trajetos muito curtos e repetidos não dão tempo para o alternador repor a energia gasta na partida, e o carro que fica parado por semanas também perde carga aos poucos. Som e acessórios ligados com o motor desligado, alarmes e módulos com consumo anormal e calor excessivo no compartimento do motor completam a lista.",
        "Se o carro fica parado por longos períodos, rodar regularmente por alguns minutos ajuda a manter a carga — e, se a bateria descarrega mesmo com uso normal, vale investigar consumo parasita e sistema de carga antes de condenar a peça."
      ]
    },
    {
      "heading": "Na troca: especificação certa e descarte correto",
      "paragraphs": [
        "A bateria nova deve seguir a especificação do fabricante do veículo: capacidade (Ah), corrente de partida (CCA), polaridade e dimensões. Amperagem muito maior que a especificada não é vantagem automática: ela pode viver em carga parcial e durar menos. Carros com start-stop usam tecnologias específicas (EFB ou AGM, conforme a aplicação) e podem exigir procedimento de registro no sistema do veículo.",
        "A troca é feita com motor e acessórios desligados, soltando primeiro o polo negativo e reconectando primeiro o positivo — trocar com o motor ligado pode danificar módulos eletrônicos. E a bateria velha não vai para o lixo comum: quem vende recebe a usada para reciclagem, conforme a logística reversa prevista na Resolução CONAMA 401/2008."
      ]
    },
    {
      "heading": "Teste de bateria no Portão, em Curitiba",
      "paragraphs": [
        "A Carplus Pneus e Oficina fica na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, e atende de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Se a partida ficou pesada ou a luz da bateria acendeu, chame no WhatsApp (41) 3082-7282 informando modelo, ano e versão do carro e o sintoma percebido. Conteúdo informativo: não substitui o teste presencial do sistema elétrico."
      ]
    }
  ],
  "sources": [
    {
      "label": "Guia do Auto: bateria fraca — sintomas e teste de tensão",
      "url": "https://guiadoauto.com.br/sinais-bateria-fraca-teste/"
    },
    {
      "label": "Guia do Auto: alternador do carro — falhou ou é a bateria?",
      "url": "https://guiadoauto.com.br/alternador-sistema-carga-luz-bateria/"
    }
  ],
  "relatedLinks": [
    {
      "label": "Bateria automotiva na Carplus",
      "href": "/servico/bateria-automotiva"
    },
    {
      "label": "Reparo elétrico na Carplus",
      "href": "/servico/reparo-eletrico"
    },
    {
      "label": "Troca de óleo e filtros: quando fazer",
      "href": "/blog/troca-de-oleo-e-filtros-quando-fazer-curitiba"
    },
    {
      "label": "Falar com a Carplus",
      "href": "/contato"
    }
  ],
  "faqs": [
    {
      "question": "Quanto tempo dura uma bateria de carro?",
      "answer": "Fabricantes citam média de 2 a 4 anos, dependendo do uso. A partir de 2 a 3 anos, vale fazer verificações periódicas e testar diante de qualquer sinal de partida pesada."
    },
    {
      "question": "Luz da bateria acesa com o carro andando é bateria ruim?",
      "answer": "Na maioria das vezes, não: indica falha no sistema de carga, como alternador ou correia. O carro roda só com a carga restante por poucos minutos, então desligue acessórios e procure a oficina mais próxima sem desligar o motor."
    },
    {
      "question": "Posso colocar uma bateria de amperagem maior?",
      "answer": "Nem sempre é vantagem: a especificação correta é a do fabricante do veículo, incluindo Ah, CCA, polaridade e tecnologia. Bateria muito acima do especificado pode viver em carga parcial e durar menos; carros com start-stop exigem EFB ou AGM conforme a aplicação."
    },
    {
      "question": "O que faço com a bateria velha?",
      "answer": "Ela deve voltar para a cadeia de reciclagem: quem vende a bateria nova recebe a usada, conforme a logística reversa da Resolução CONAMA 401/2008. Nunca descarte no lixo comum."
    }
  ],
  "video": {
    "id": "3DCLHYZjBnw",
    "title": "Diagnóstico honesto e transparência para o seu carro | Carplus Curitiba",
    "caption": "Diagnóstico antes da troca de peças na Carplus — vídeo do canal oficial Carplus Automotiva no YouTube."
  }
},
{
  "slug": "troca-de-oleo-e-filtros-quando-fazer-curitiba",
  "title": "Troca de óleo e filtros: quando fazer, uso severo e o que conferir",
  "description": "Resposta direta: troque o óleo e o filtro pelo prazo do manual do carro, por quilometragem ou por tempo, o que vier primeiro — em uso severo, muitos manuais reduzem o intervalo. Entenda viscosidade, especificação e sinais de alerta em Curitiba.",
  "category": "Revisão e manutenção preventiva",
  "publishedAt": "2026-12-13",
  "image": "/images/blog/troca-oleo-filtros-carplus.jpg",
  "imageAlt": "Frascos de óleo de motor sintético na prateleira da Carplus Pneus e Oficina, no Portão, em Curitiba",
  "readMinutes": 6,
  "sections": [
    {
      "heading": "Resposta direta: o prazo é do manual, por km ou por tempo",
      "paragraphs": [
        "A troca de óleo do motor deve seguir o plano de manutenção do manual do seu carro, por quilometragem ou por tempo, o que ocorrer primeiro. Não é o rótulo da embalagem que define o prazo: quem estabelece o intervalo é o fabricante do veículo, para aquele motor e aquele uso.",
        "Como referência geral, muitos manuais de carros de passeio no Brasil trabalham com até 10.000 km ou 12 meses no uso normal e reduzem para cerca de 5.000 km ou 6 meses no uso severo — mas há exceções para os dois lados, e o número que vale é o do manual do seu modelo, ano e motor. O filtro de óleo é trocado junto, na mesma visita: filtro velho com óleo novo contamina o lubrificante recém-colocado e anula parte do serviço."
      ]
    },
    {
      "heading": "Uso severo: o dia a dia de Curitiba costuma entrar nessa conta",
      "paragraphs": [
        "Muita gente acredita rodar em condição normal, mas o uso urbano típico se enquadra no que os manuais chamam de uso severo. Nessa condição o óleo se contamina mais rápido, o motor trabalha mais tempo frio e o intervalo encurta."
      ],
      "bullets": [
        "Trânsito intenso de anda e para, com o motor ligado e o carro parado por longos períodos.",
        "Trajetos curtos repetidos, em que o motor não atinge a temperatura ideal de funcionamento.",
        "Uso em aplicativo de transporte, entregas ou trabalho com carga e reboque.",
        "Estradas de terra, poeira constante ou regiões muito empoeiradas.",
        "Carro que roda pouco e fica parado por semanas: o tempo também vence, mesmo sem quilometragem."
      ]
    },
    {
      "heading": "Viscosidade não é tudo: a especificação do manual manda",
      "paragraphs": [
        "Na hora de escolher o óleo, a viscosidade (como 5W-30 ou 0W-20) é só parte da história. O manual também indica a especificação e a homologação exigidas para aquele motor — normas de desempenho e, em alguns casos, aprovação específica da montadora. Usar um óleo com a viscosidade certa, mas fora da especificação, pode comprometer a proteção, o consumo e até sistemas como o comando variável de válvulas e a correia banhada a óleo, nos motores que a utilizam.",
        "Óleo sintético, semissintético e mineral não são intercambiáveis por preferência: o tipo correto é o que atende à especificação do fabricante. Se o histórico do carro é desconhecido — compra de usado, por exemplo —, vale antecipar a primeira troca e registrar data, quilometragem e produto utilizado para criar uma referência confiável."
      ]
    },
    {
      "heading": "Sinais de que não dá para esperar o prazo",
      "paragraphs": [
        "O prazo do manual é o limite máximo, não uma garantia de que está tudo bem até lá. Alguns sinais pedem avaliação imediata, sem esperar a próxima revisão."
      ],
      "bullets": [
        "Luz de pressão de óleo acesa no painel: pare o carro em local seguro e não continue rodando; falta de pressão pode danificar o motor em minutos.",
        "Nível abaixo do mínimo na vareta, ou nível subindo entre conferências (possível contaminação).",
        "Óleo com cheiro forte de combustível, aspecto leitoso ou partículas metálicas visíveis.",
        "Vazamento novo sob o carro, no cárter, no filtro ou nas juntas.",
        "Ruído metálico novo na partida a frio ou com o motor quente."
      ]
    },
    {
      "heading": "O que conferir junto na mesma visita",
      "paragraphs": [
        "A troca de óleo é uma boa oportunidade de revisão rápida: nível e estado dos demais fluidos (arrefecimento, freio e direção, quando aplicável), filtro de ar do motor, filtro de cabine, filtro de combustível conforme o plano do manual, correias visíveis, vazamentos e o estado geral sob o carro, com ele no elevador. Nem todo filtro vence junto com o óleo — cada um tem prazo próprio no plano de manutenção —, mas conferir evita voltar à oficina poucos meses depois por um item esquecido.",
        "Guarde o registro da troca: data, quilometragem, óleo e filtro utilizados. Esse histórico é o que permite planejar a próxima troca sem chute e valoriza o carro na revenda."
      ]
    },
    {
      "heading": "Troca de óleo no Portão, em Curitiba",
      "paragraphs": [
        "A Carplus Pneus e Oficina fica na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, e atende de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Para organizar o atendimento, envie pelo WhatsApp (41) 3082-7282 o modelo, o ano e o motor do carro e, se souber, a data e a quilometragem da última troca. Conteúdo informativo: não substitui o manual do veículo nem uma inspeção presencial."
      ]
    }
  ],
  "sources": [
    {
      "label": "Guia do Auto: quando trocar o óleo do motor — km, tempo e uso severo",
      "url": "https://guiadoauto.com.br/quando-trocar-oleo-motor/"
    }
  ],
  "relatedLinks": [
    {
      "label": "Troca de óleo e filtros na Carplus",
      "href": "/servico/troca-de-oleo"
    },
    {
      "label": "Correia dentada: quando trocar e o que entra no kit",
      "href": "/blog/correia-dentada-quando-trocar-kit-curitiba"
    },
    {
      "label": "Falar com a Carplus",
      "href": "/contato"
    }
  ],
  "faqs": [
    {
      "question": "Troca de óleo é por quilometragem ou por tempo?",
      "answer": "Pelos dois, valendo o que ocorrer primeiro, conforme o manual do carro. Quem roda pouco também precisa trocar pelo prazo em meses, porque o óleo envelhece e se contamina mesmo com o carro parado."
    },
    {
      "question": "Precisa trocar o filtro de óleo junto?",
      "answer": "Sim. O filtro retém as impurezas do lubrificante e deve ser substituído na mesma visita; manter o filtro velho contamina o óleo novo e reduz a proteção do motor."
    },
    {
      "question": "Posso usar qualquer óleo com a mesma viscosidade?",
      "answer": "Não basta a viscosidade: o óleo precisa atender à especificação e à homologação indicadas no manual para o seu motor. Em caso de dúvida, confirme modelo, ano e motor antes da troca."
    },
    {
      "question": "O que é uso severo e por que ele encurta o prazo?",
      "answer": "É o uso com trânsito de anda e para, trajetos curtos, carga, poeira ou motor ligado parado por muito tempo. Nessas condições o óleo degrada mais rápido, e muitos manuais reduzem o intervalo — em geral, para cerca de metade do prazo do uso normal."
    }
  ],
  "video": {
    "id": "_psm6rgS4yQ",
    "title": "Agende a revisão do seu carro antes que a agenda feche! | Carplus Pneus",
    "caption": "Revisão preventiva do carro na Carplus — vídeo do canal oficial Carplus Automotiva no YouTube."
  }
},
{
  "slug": "correia-dentada-quando-trocar-kit-curitiba",
  "title": "Correia dentada: quando trocar, o que entra no kit e os riscos de adiar",
  "description": "Resposta direta: a correia dentada é trocada pelo prazo do manual, por quilometragem ou por idade, o que vier primeiro — e sempre com tensor e polias do kit, avaliando a bomba d'água. Sem histórico confiável, trate como vencida e inspecione em Curitiba.",
  "category": "Motor e revisão preventiva",
  "publishedAt": "2026-12-13",
  "image": "/images/blog/correia-dentada-carplus.jpg",
  "imageAlt": "Mecânico da Carplus trabalhando no compartimento do motor com o capô aberto, em Curitiba",
  "readMinutes": 6,
  "sections": [
    {
      "heading": "Resposta direta: prazo do manual, por km ou por idade",
      "paragraphs": [
        "A correia dentada deve ser substituída no intervalo definido pelo fabricante do veículo, por quilometragem ou por tempo de uso, o que ocorrer primeiro. Não existe um número único para todos os carros: os prazos variam muito entre modelos e motores — há aplicações com troca programada relativamente cedo e motores modernos com intervalos bem mais longos, inclusive com correia banhada a óleo. Por isso, a referência é sempre o manual do seu carro, identificado por modelo, ano, versão e motor.",
        "O tempo conta tanto quanto a quilometragem: a borracha envelhece mesmo com o carro rodando pouco. E quando não há registro confiável da última troca — carro comprado usado, histórico perdido —, a conduta segura é tratar a correia como vencida e programar a inspeção e a troca preventiva, em vez de apostar que ela ainda aguenta."
      ]
    },
    {
      "heading": "O que a correia dentada faz (e por que o rompimento é tão grave)",
      "paragraphs": [
        "A correia dentada sincroniza o virabrequim com o comando de válvulas: é ela que garante que pistões e válvulas se movam em coreografia, sem se encontrarem. Se a correia pula dentes, o motor sai do ponto e perde força, falha ou não pega. Se ela rompe com o motor girando, em muitos motores as válvulas colidem com os pistões, entortando válvulas e causando um reparo de cabeçote muito mais caro que a troca preventiva.",
        "Nem todo carro usa correia: alguns motores usam corrente de comando, outros, correia banhada a óleo. A cilindrada sozinha não identifica o sistema — a confirmação vem do manual e da identificação do motor."
      ]
    },
    {
      "heading": "Sinais de alerta — e por que eles não substituem o prazo",
      "paragraphs": [
        "A correia dentada costuma trabalhar escondida sob capas de proteção, e o desgaste nem sempre é visível por fora: aparência externa boa não prova que ela está dentro do prazo. Ainda assim, alguns sinais pedem inspeção imediata."
      ],
      "bullets": [
        "Ruído novo vindo da frente do motor: chiado, assobio ou batida ritmada que muda com a rotação.",
        "Vazamento de óleo ou de líquido de arrefecimento na região da correia: contaminação encurta a vida dela.",
        "Motor falhando, sem força ou com dificuldade de partida após um ruído estranho.",
        "Histórico desconhecido em carro usado, ou prazo vencido por tempo, mesmo com baixa quilometragem.",
        "Rachaduras, desfiamento nas bordas ou dentes danificados, quando a correia é inspecionada com as capas removidas."
      ]
    },
    {
      "heading": "Trocar só a correia é economia que sai caro: o kit completo",
      "paragraphs": [
        "A troca correta é do conjunto: correia nova com tensor e polias (roletes) novos. Tensor e polias têm rolamentos com vida útil semelhante à da correia; se um deles travar ou folgar depois, a correia nova pode pular dentes ou romper — e todo o serviço precisa ser refeito. Fabricantes de componentes de sincronismo recomendam a troca do kit completo justamente por isso.",
        "A bomba d'água entra na avaliação: em muitos motores ela é acionada pela própria correia dentada ou fica atrás dela, exigindo a mesma desmontagem para acesso. Quando é esse o caso, trocá-la no mesmo serviço evita pagar a desmontagem de novo meses depois por um vazamento. A decisão segue a aplicação do seu motor e o estado encontrado na inspeção.",
        "O serviço também exige o sincronismo exato do motor, com ferramentas e procedimentos específicos de cada aplicação. Depois da montagem, o ponto é conferido antes da entrega — um dente fora do lugar já muda o funcionamento do motor."
      ]
    },
    {
      "heading": "Como se preparar para o orçamento",
      "paragraphs": [
        "Para organizar o orçamento, informe modelo, ano, versão e motor do carro e, se tiver, a data e a quilometragem da última troca registrada. Pergunte o que está incluído — kit completo com tensor e polias, eventual bomba d'água, líquido de arrefecimento e mão de obra — para comparar propostas equivalentes. Sem identificar o motor e o histórico, nenhum prazo ou valor fechado por mensagem é confiável."
      ]
    },
    {
      "heading": "Correia dentada no Portão, em Curitiba",
      "paragraphs": [
        "A Carplus Pneus e Oficina fica na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, e atende de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Para organizar a avaliação, chame no WhatsApp (41) 3082-7282 com o modelo, o ano e o motor do carro. Se o motor fez um ruído forte e parou, não tente dar partida repetidamente: procure assistência. Conteúdo informativo: não substitui o manual do veículo nem uma inspeção presencial."
      ]
    }
  ],
  "sources": [
    {
      "label": "Guia do Auto: sincronismo do motor — correia, corrente, tensor e prazos",
      "url": "https://guiadoauto.com.br/sincronismo-do-motor-ponto/"
    }
  ],
  "relatedLinks": [
    {
      "label": "Troca de correia dentada na Carplus",
      "href": "/servico/troca-de-correia-dentada"
    },
    {
      "label": "Troca de óleo e filtros: quando fazer",
      "href": "/blog/troca-de-oleo-e-filtros-quando-fazer-curitiba"
    },
    {
      "label": "Falar com a Carplus",
      "href": "/contato"
    }
  ],
  "faqs": [
    {
      "question": "Com quantos quilômetros troca a correia dentada?",
      "answer": "Depende do motor: o prazo é o do manual do seu carro, por quilometragem ou por idade, o que vier primeiro. Os intervalos variam muito entre aplicações, por isso não existe um número único seguro para todos os carros."
    },
    {
      "question": "Carro que roda pouco também precisa trocar a correia?",
      "answer": "Sim. A borracha envelhece com o tempo, mesmo com baixa quilometragem. Se o prazo em anos venceu, a troca preventiva é indicada ainda que o odômetro esteja baixo."
    },
    {
      "question": "Precisa trocar tensor, polias e bomba d'água junto?",
      "answer": "Tensor e polias fazem parte do kit e devem ser trocados com a correia, pois os rolamentos têm vida útil semelhante. A bomba d'água é avaliada: quando é acionada pela correia ou fica atrás dela, trocá-la no mesmo serviço evita repetir a desmontagem depois."
    },
    {
      "question": "Comprei um carro usado sem histórico. E agora?",
      "answer": "Sem registro confiável da última troca, trate a correia como vencida: programe a inspeção e a troca preventiva do kit. É a forma segura de evitar um rompimento, que pode danificar válvulas e cabeçote."
    }
  ],
  "video": {
    "id": "bk9FPJlmgik",
    "title": "Não deixe para a última hora! Agende sua revisão de fim de ano | Carplus Pneus",
    "caption": "Revisão preventiva de fim de ano na Carplus — vídeo do canal oficial Carplus Automotiva no YouTube."
  }
},
{
  "slug": "buchas-da-suspensao-sinais-quando-trocar-curitiba",
  "title": "Buchas da suspensão: sinais de desgaste, riscos e quando trocar",
  "description": "Resposta direta: bucha rachada, deformada ou com folga deve ser trocada após inspeção no elevador. Entenda os sinais — batida seca, rangido, direção imprecisa e desgaste irregular dos pneus — e por que adiar sai mais caro em Curitiba.",
  "category": "Suspensão e direção",
  "publishedAt": "2026-12-11",
  "image": "/images/blog/buchas-suspensao-carplus.jpg",
  "imageAlt": "Suspensão traseira de carro no elevador da Carplus, com amortecedor e conjunto da roda expostos para inspeção das buchas",
  "readMinutes": 6,
  "sections": [
    {
      "heading": "Resposta direta: quando a bucha precisa ser trocada",
      "paragraphs": [
        "A bucha da suspensão deve ser substituída quando a inspeção confirma rachadura relevante, deformação, separação entre a borracha e a parte metálica ou folga além do previsto para aquela aplicação. Não existe uma quilometragem universal de troca: a durabilidade depende do veículo, do material, da carga, das condições das vias e do estado dos demais componentes da suspensão.",
        "Na prática, quem avisa é o carro: batida seca ou estalo ao passar por buraco, valeta e lombada; rangido em piso irregular; ruído ao acelerar, frear ou esterçar; sensação de folga ou imprecisão no volante; carro puxando para um lado ou pedindo correções constantes; e desgaste irregular dos pneus. Um sintoma isolado não fecha diagnóstico — bieletas, pivôs, amortecedores e coxins produzem sinais parecidos —, mas o conjunto pede inspeção sem demora."
      ]
    },
    {
      "heading": "O que a bucha faz (e por que uma peça pequena muda o carro todo)",
      "paragraphs": [
        "A bucha é um elemento de borracha (elastômero), combinado ou não com partes metálicas, que une componentes da suspensão — como bandejas, braços e barra estabilizadora — à carroceria ou ao subchassi. Ela permite o movimento controlado da suspensão, absorve vibrações e ruídos e ajuda a manter a geometria das rodas dentro do projetado.",
        "Quando a borracha resseca, racha ou perde a aderência ao metal, o componente passa a se mover mais do que deveria. O resultado é folga: a roda muda de posição sob carga, a direção fica imprecisa, o alinhamento não se sustenta e o pneu gasta de forma irregular. É por isso que trocar pneu ou alinhar sem corrigir a bucha gasta costuma só adiar o problema — o desgaste volta."
      ]
    },
    {
      "heading": "Sinais para observar no dia a dia em Curitiba",
      "paragraphs": [
        "Buraco, remendo de asfalto e lombada fazem parte da rotina de quem roda em Curitiba, e a suspensão sente esse uso. Fique atento a mudanças no comportamento do carro, principalmente quando surgem depois de um impacto forte."
      ],
      "bullets": [
        "Batida seca ou estalo em buracos, valetas e lombadas.",
        "Rangido ao passar por piso irregular ou ao manobrar devagar.",
        "Direção com folga, imprecisa ou pedindo correções constantes em linha reta.",
        "Carro puxando para um lado, inclusive na frenagem.",
        "Desgaste irregular ou acelerado dos pneus, mesmo com calibragem correta.",
        "Vibração ou instabilidade acima do normal em curvas e frenagens."
      ]
    },
    {
      "heading": "Como o diagnóstico é feito na oficina",
      "paragraphs": [
        "A confirmação exige inspeção visual e verificação de folgas com o veículo apoiado com segurança, de preferência no elevador. O profissional procura rachaduras, deformação, separação entre borracha e metal, deslocamento do conjunto e marcas de contato entre peças. Como a suspensão trabalha sob carga, algumas folgas não aparecem com o carro parado no chão — é preciso movimentar os componentes de forma controlada.",
        "Antes do serviço, vale confirmar se a bucha é vendida separadamente ou se faz parte de um conjunto, como uma bandeja completa, porque isso muda a peça e o orçamento. Também é recomendável inspecionar o lado oposto: se um lado gastou, o outro, com a mesma idade e o mesmo uso, merece conferência — a troca em par, porém, segue o diagnóstico e a orientação técnica da aplicação, não uma regra automática.",
        "Depois de mexer em bandejas, pivôs ou buchas que afetam a geometria, o alinhamento deve ser conferido e, quando necessário, refeito. Sem isso, o carro pode sair da oficina com a peça nova e continuar gastando pneu de forma irregular."
      ]
    },
    {
      "heading": "O que acontece se adiar a troca",
      "paragraphs": [
        "Rodar com bucha estourada acelera o desgaste de outras peças da suspensão e da direção, compromete a estabilidade em frenagens e curvas e encurta a vida útil dos pneus. O barulho que hoje é só um incômodo pode virar um conjunto de trocas maiores depois. Em sinais acompanhados de instabilidade, mudança repentina na direção ou desgaste forte do pneu, a inspeção não deve esperar a próxima revisão programada."
      ]
    },
    {
      "heading": "Avaliação no Portão, em Curitiba",
      "paragraphs": [
        "Se o seu carro apresenta batidas, rangidos ou direção imprecisa, a Carplus Pneus e Oficina fica na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, e atende de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Para organizar o atendimento, envie pelo WhatsApp (41) 3082-7282 o modelo e o ano do carro e descreva o sintoma: quando aparece, em que situação e desde quando. Conteúdo informativo: não substitui o manual do veículo nem uma inspeção presencial."
      ]
    }
  ],
  "sources": [
    {
      "label": "KarHub: bucha de suspensão estourada — sintomas e quando trocar",
      "url": "https://blog.karhub.com.br/bucha-de-suspensao-estourada/"
    },
    {
      "label": "Guia do Auto: manutenção da suspensão e revisão preventiva",
      "url": "https://guiadoauto.com.br/buchas-graxa-manutencao-suspensao/"
    }
  ],
  "relatedLinks": [
    {
      "label": "Revisão de suspensão na Carplus",
      "href": "/servico/revisao-de-suspensao"
    },
    {
      "label": "Alinhamento 3D e balanceamento: quando fazer",
      "href": "/blog/alinhamento-3d-e-balanceamento-quando-fazer-curitiba"
    },
    {
      "label": "Falar com a Carplus",
      "href": "/contato"
    }
  ],
  "faqs": [
    {
      "question": "Bucha da suspensão tem prazo ou quilometragem certa para trocar?",
      "answer": "Não há uma quilometragem universal. A troca é indicada quando a inspeção confirma rachadura, deformação, separação do material ou folga fora do especificado. Revisões periódicas da suspensão ajudam a identificar o desgaste antes que ele afete outras peças e os pneus."
    },
    {
      "question": "Barulho na suspensão é sempre bucha?",
      "answer": "Não. Bieletas, pivôs, amortecedores, coxins e até itens soltos produzem ruídos parecidos. Por isso o diagnóstico no elevador, com verificação de folgas, vem antes da troca de qualquer peça."
    },
    {
      "question": "Precisa trocar as buchas dos dois lados?",
      "answer": "É recomendável inspecionar o lado oposto, porque idade e uso são os mesmos. A troca em par deve seguir o diagnóstico e a orientação técnica para o modelo, e não ser automática."
    },
    {
      "question": "Depois de trocar a bucha, precisa alinhar?",
      "answer": "Quando o serviço mexe em bandejas, pivôs ou buchas que influenciam a geometria das rodas, a conferência do alinhamento é recomendada — e o ajuste, quando necessário, protege os pneus e a dirigibilidade."
    }
  ],
  "video": {
    "id": "a0C8kpc_eKs",
    "title": "Buchas da suspensão: quando verificar e por que elas são importantes | Carplus",
    "caption": "Quando verificar as buchas da suspensão e por que elas são importantes — vídeo do canal oficial Carplus Automotiva no YouTube."
  }
},
{
  "slug": "pastilha-de-freio-quando-trocar-sinais-curitiba",
  "title": "Pastilha de freio: quando trocar, sinais de desgaste e o que conferir junto",
  "description": "Resposta direta: troque a pastilha quando o material de atrito chegar perto do limite (em geral 2 a 3 mm) ou quando houver aviso sonoro/eletrônico, raspado metálico ou perda de eficiência. Veja os sinais e o que revisar junto em Curitiba.",
  "category": "Freios e segurança",
  "publishedAt": "2026-12-11",
  "image": "/images/blog/pastilha-freio-carplus.jpg",
  "imageAlt": "Disco e pinça de freio expostos com a roda removida em carro no elevador da Carplus, em Curitiba",
  "readMinutes": 6,
  "sections": [
    {
      "heading": "Resposta direta: o limite da pastilha e os sinais de troca",
      "paragraphs": [
        "A pastilha de freio deve ser substituída quando a espessura do material de atrito se aproxima do limite mínimo — em geral, fabricantes de material de atrito indicam algo entre 2 e 3 mm — ou quando o veículo aciona o aviso de desgaste, seja o sensor eletrônico no painel, seja o batente metálico que passa a raspar no disco e produzir um ruído característico.",
        "Não existe uma quilometragem única de troca: a vida útil depende do veículo, do uso (cidade com anda e para gasta mais que estrada), do estilo de direção e do estado do conjunto. Por isso, a verificação periódica do desgaste faz parte das revisões — e sinais como raspado metálico, pedal mais fundo ou luz de freio acesa pedem avaliação sem esperar o prazo."
      ]
    },
    {
      "heading": "Sinais de que a pastilha chegou ao fim",
      "paragraphs": [
        "O sistema de freio costuma avisar antes de falhar. Alguns sinais são apenas incômodo; outros pedem oficina hoje."
      ],
      "bullets": [
        "Raspado agudo ao frear que, com o tempo, aparece mesmo sem pisar no pedal: é o aviso de desgaste encostando no disco.",
        "Luz ou mensagem de desgaste de pastilha no painel, nos carros com sensor eletrônico.",
        "Chiado persistente ao frear, acompanhado de perda de eficiência.",
        "Pedal mais fundo, mole ou descendo mais que o normal: pode indicar pastilha muito gasta, fluido baixo ou problema hidráulico — não siga viagem sem avaliação.",
        "Carro puxando para um lado na frenagem ou vibração no pedal e no volante ao frear.",
        "Distância de frenagem maior que a habitual."
      ]
    },
    {
      "heading": "Por que não esperar a pastilha acabar de vez",
      "paragraphs": [
        "Quando o material de atrito termina, a parte metálica da pastilha passa a atritar diretamente com o disco. Além de comprometer a frenagem, isso risca e desgasta o disco a ponto de inviabilizar o aproveitamento dele — a troca que seria só de pastilhas vira pastilhas mais discos. Inspecionar antes do limite é o que separa manutenção preventiva de conserto maior.",
        "Na troca, as superfícies do disco devem ser verificadas quanto a desgaste, riscos e espessura mínima (gravada no próprio disco). Disco abaixo do mínimo ou danificado precisa ser substituído; a retífica, quando aplicável, só faz sentido dentro das medidas permitidas pelo fabricante."
      ]
    },
    {
      "heading": "O que conferir junto na mesma visita",
      "paragraphs": [
        "Freio é um sistema, não uma peça isolada. Ao trocar as pastilhas, vale revisar o conjunto: discos (ou lonas e tambores, nos carros com freio a tambor traseiro), pinças e seus pinos deslizantes, flexíveis, nível e estado do fluido de freio e funcionamento do freio de estacionamento. Fluido velho absorve umidade com o tempo e perde desempenho; a troca segue o prazo do manual do veículo.",
        "Pastilha nova também precisa de um período de assentamento: nos primeiros quilômetros, evite frenagens bruscas desnecessárias para o material se acomodar ao disco, seguindo a orientação da oficina e do fabricante da peça."
      ]
    },
    {
      "heading": "Como pedir orçamento sem surpresa",
      "paragraphs": [
        "Para organizar o orçamento, informe modelo, ano e versão do carro e descreva o sintoma: ruído, luz no painel, pedal diferente. Pergunte o que está incluído — pastilhas, mão de obra, eventual troca ou retífica de discos e fluido — para comparar propostas equivalentes. Sem inspeção, ninguém consegue confirmar por mensagem se é só pastilha ou se o disco também entrou na conta."
      ]
    },
    {
      "heading": "Freios no Portão, em Curitiba",
      "paragraphs": [
        "A Carplus Pneus e Oficina fica na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, e atende de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Para organizar o atendimento, chame no WhatsApp (41) 3082-7282 com o modelo e o ano do carro. Se o pedal estiver mole, a luz vermelha do freio acesa ou houver vazamento, não rode com o carro: procure assistência. Conteúdo informativo: não substitui o manual do veículo nem uma inspeção presencial."
      ]
    }
  ],
  "sources": [
    {
      "label": "AutoPapo/Bosch e Cesvi: quando trocar pastilhas, disco e fluido",
      "url": "https://autopapo.com.br/noticia/freio-de-carro-manutencao-troca-disco-pastilha-fluido/"
    },
    {
      "label": "Guia do Auto: freio de carro — como funciona e quando revisar",
      "url": "https://guiadoauto.com.br/freios-do-carro-guia/"
    },
    {
      "label": "Guia do Auto: barulho no freio e pedal baixo",
      "url": "https://guiadoauto.com.br/barulho-freio-pedal-baixo/"
    }
  ],
  "relatedLinks": [
    {
      "label": "Manutenção de freios na Carplus",
      "href": "/servico/manutencao-de-freios"
    },
    {
      "label": "Troca de pastilha de freio",
      "href": "/servico/troca-de-pastilha-de-freio"
    },
    {
      "label": "Falar com a Carplus",
      "href": "/contato"
    }
  ],
  "faqs": [
    {
      "question": "Qual é a espessura mínima da pastilha de freio?",
      "answer": "Em geral, fabricantes de material de atrito indicam a troca quando restam cerca de 2 a 3 mm de material. O valor exato e o procedimento seguem o manual do veículo e a orientação do fabricante da peça."
    },
    {
      "question": "Chiado ao frear significa que a pastilha acabou?",
      "answer": "Nem sempre: chiado pode vir da vibração entre pastilha, disco e pinça. Já o raspado metálico contínuo, que aparece até sem frear, costuma ser o aviso de desgaste — esse pede avaliação imediata."
    },
    {
      "question": "Troca-se pastilha de um lado só?",
      "answer": "Não: as pastilhas são trocadas por eixo (os dois lados), para manter a frenagem equilibrada. Se um lado gastou muito mais que o outro, a causa — como pinça travando — precisa ser investigada."
    },
    {
      "question": "Preciso trocar o disco junto com a pastilha?",
      "answer": "Depende da inspeção: espessura, riscos e empenamento decidem. Disco dentro das medidas pode ser mantido ou retificado quando aplicável; abaixo da espessura mínima gravada nele, deve ser substituído."
    }
  ],
  "video": {
    "id": "3DCLHYZjBnw",
    "title": "Diagnóstico honesto e transparência para o seu carro | Carplus Curitiba",
    "caption": "Diagnóstico honesto e transparência na avaliação do carro — vídeo do canal oficial Carplus Automotiva no YouTube."
  }
},
{
    "slug": "quando-trocar-os-pneus-twi-idade-desgaste",
    "title": "Quando trocar os pneus do carro: TWI, idade e sinais de desgaste",
    "description": "Resposta direta: troque o pneu quando o sulco atingir o indicador TWI (1,6 mm), quando houver dano na estrutura ou quando a idade e o ressecamento comprometerem a borracha. Entenda como conferir em casa e quando procurar avaliação no Portão, em Curitiba.",
    "category": "Cuidados com pneus",
    "publishedAt": "2026-12-09",
    "image": "/images/blog/quando-trocar-os-pneus-carplus.jpg",
    "imageAlt": "Pneu desgastado mostrando os sulcos baixos da banda de rodagem",
    "readMinutes": 6,
    "sections": [
      {
        "heading": "Resposta direta: os três critérios para trocar o pneu",
        "paragraphs": [
          "Um pneu deve ser substituído quando qualquer um destes três critérios aparece: o sulco da banda de rodagem atinge o indicador de desgaste (TWI), que marca o limite de 1,6 mm; existe dano na estrutura, como bolha, corte profundo, deformação ou exposição da lona; ou a borracha está envelhecida e ressecada, com rachaduras visíveis, mesmo que o sulco ainda pareça alto. Rodar abaixo do limite de sulco reduz a aderência, aumenta a distância de frenagem — principalmente na pista molhada — e pode gerar autuação, porque pneu em mau estado é item de segurança fiscalizado.",
          "Não existe uma quilometragem única que sirva para todo mundo: o desgaste depende do peso do veículo, da calibragem, do alinhamento, do tipo de trajeto e do estilo de direção. Por isso a conferência visual periódica vale mais do que qualquer número decorado."
        ]
      },
      {
        "heading": "Como conferir o TWI em casa, sem ferramenta especial",
        "paragraphs": [
          "O TWI (Tread Wear Indicator) é uma pequena saliência de borracha dentro dos sulcos principais do pneu. Na lateral do pneu há uma setinha ou as letras TWI indicando onde ele fica. Quando a superfície da banda de rodagem fica nivelada com essa saliência, o sulco chegou ao limite de 1,6 mm e o pneu deve ser trocado.",
          "Confira os quatro pneus e também o estepe, olhando a banda de rodagem inteira, não só a parte de fora. Desgaste concentrado nas bordas costuma indicar calibragem baixa ou problema de alinhamento; desgaste só no centro costuma indicar pressão alta demais; desgaste em um lado só pede avaliação de geometria e suspensão antes de montar pneus novos, para o jogo novo não gastar do mesmo jeito."
        ],
        "bullets": [
          "Sulco nivelado com o TWI: trocar, sem adiar.",
          "Bolha, corte ou deformação na lateral: não rodar; procurar avaliação.",
          "Rachaduras e ressecamento na borracha: idade avançada, mesmo com sulco.",
          "Desgaste irregular: corrigir a causa (pressão, alinhamento, suspensão) junto com a troca."
        ]
      },
      {
        "heading": "Idade do pneu: o que o DOT mostra e o que ele não decide sozinho",
        "paragraphs": [
          "Na lateral do pneu existe o código DOT, e os quatro últimos números indicam a semana e o ano de fabricação (por exemplo, 2319 significa semana 23 de 2019). Esse código ajuda a saber a idade real do pneu, inclusive de um estepe que nunca rodou. Fabricantes recomendam inspeções regulares a partir de alguns anos de uso e a substituição preventiva quando a borracha mostra sinais de envelhecimento, porque o composto endurece e perde aderência com o tempo, o calor e a exposição ao sol.",
          "Idade sozinha não condena nem absolve um pneu: um pneu guardado corretamente envelhece diferente de um que roda todo dia no asfalto quente. O critério seguro é combinar idade, aspecto da borracha e profundidade do sulco — e, na dúvida, pedir uma avaliação presencial antes de uma viagem longa."
        ]
      },
      {
        "heading": "Sinais de que não dá para esperar a próxima revisão",
        "paragraphs": [
          "Alguns sinais pedem atenção imediata: vibração nova no volante ou no assoalho, carro puxando para um lado, perda de pressão repetida sem furo visível, ruído diferente vindo de uma roda e qualquer bolha na lateral. Bolha significa que a estrutura interna foi danificada, geralmente por impacto em buraco ou meio-fio, e esse pneu não deve continuar rodando.",
          "Em Curitiba, onde buraco e remendo de asfalto fazem parte da rotina, vale criar o hábito de olhar os pneus a cada calibragem. É uma conferência de dois minutos que evita o susto de descobrir o problema na estrada."
        ]
      },
      {
        "heading": "Avaliação no Portão, em Curitiba",
        "paragraphs": [
          "Se você mora ou passa pelo Portão e bairros próximos, a Carplus Pneus e Oficina fica na Av. Presidente Arthur da Silva Bernardes, 1323, em Curitiba, e atende de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Para organizar o orçamento, envie pelo WhatsApp (41) 3082-7282 a medida do pneu (está na lateral, por exemplo 185/65 R15), o modelo e o ano do carro. Conteúdo informativo: não substitui o manual do veículo nem uma inspeção presencial."
        ]
      }
    ],
    "sources": [
      {
        "label": "Michelin: causas de desgaste irregular",
        "url": "https://www.michelin.com.br/auto/conselhos/troca-de-pneus/desgaste-de-pneu"
      },
      {
        "label": "Michelin: quando um pneu pode ser reparado",
        "url": "https://www.michelin.com.br/auto/conselhos/troca-de-pneus/conserto-de-pneus"
      }
    ],
    "relatedLinks": [
      {
        "label": "Medidas de pneus em Curitiba",
        "href": "/medidas-de-pneus-curitiba"
      },
      {
        "label": "Bolha no pneu após buraco: o que fazer",
        "href": "/blog/bolha-no-pneu-apos-buraco"
      },
      {
        "label": "Falar com a Carplus",
        "href": "/contato"
      }
    ],
    "faqs": [
      {
        "question": "Posso trocar só dois pneus?",
        "answer": "Sim, é comum trocar o par do mesmo eixo, mantendo medida, índice de carga e de velocidade compatíveis com o manual do veículo. Os pneus novos costumam ser montados no eixo traseiro para preservar a estabilidade, mas a decisão final deve considerar o estado dos outros dois e a recomendação do fabricante do carro."
      },
      {
        "question": "Pneu com sulco bom, mas muito velho, pode rodar?",
        "answer": "Não é o ideal. Borracha ressecada perde aderência e pode trincar. Se há rachaduras, o correto é substituir, mesmo com sulco aparente."
      },
      {
        "question": "O estepe também vence?",
        "answer": "Sim. Estepe temporário tem limite de velocidade e distância indicados na própria lateral, e qualquer estepe envelhece parado. Confira pressão e idade dele nas revisões."
      },
      {
        "question": "Preciso alinhar e balancear ao trocar os pneus?",
        "answer": "O balanceamento faz parte da montagem. O alinhamento é recomendado quando há desgaste irregular, puxada de direção ou troca de componentes da suspensão — e ajuda o jogo novo a durar o que deve."
      }
    ],
    "video": {
      "id": "FRSVvo-NW84",
      "title": "Carplus Pneus e Oficina Mecânica em Curitiba",
      "caption": "Conheça a Carplus Pneus e Oficina, no Portão, em Curitiba — vídeo do canal oficial Carplus Automotiva no YouTube."
    }
  },
  {
    "slug": "alinhamento-3d-e-balanceamento-quando-fazer-curitiba",
    "title": "Alinhamento 3D e balanceamento: diferença, sinais e quando fazer",
    "description": "Alinhamento corrige os ângulos das rodas; balanceamento corrige a distribuição de peso do conjunto roda-pneu. Entenda os sinais de cada problema, quando fazer cada serviço e por que os dois protegem a vida útil dos pneus em Curitiba.",
    "category": "Manutenção e segurança",
    "publishedAt": "2026-12-09",
    "image": "/images/blog/alinhamento-3d-balanceamento-carplus.jpg",
    "imageAlt": "Mecânico balanceando roda e pneu em equipamento de balanceamento na oficina",
    "readMinutes": 6,
    "sections": [
      {
        "heading": "Resposta direta: alinhamento e balanceamento não são a mesma coisa",
        "paragraphs": [
          "Alinhamento (geometria) é o ajuste dos ângulos das rodas — convergência, câmber e cáster — para que o carro rode reto e os pneus gastem por igual. Balanceamento é a correção da distribuição de peso do conjunto roda e pneu, feita com pequenos pesos na roda, para eliminar vibrações. Um serviço não substitui o outro: carro alinhado pode vibrar por falta de balanceamento, e carro balanceado pode gastar pneu torto por falta de alinhamento.",
          "O alinhamento 3D usa sensores e câmeras para medir os ângulos com precisão e comparar com as especificações do fabricante de cada modelo. É o padrão atual das oficinas porque enxerga desvios pequenos que o método antigo não mostrava."
        ]
      },
      {
        "heading": "Sinais de que o carro precisa de alinhamento",
        "paragraphs": [
          "O sinal mais conhecido é o carro puxar para um lado em pista reta e plana, obrigando o motorista a segurar o volante torto para manter a trajetória. Outro sinal clássico é o volante desalinhado: rodas retas, volante virado. E o sinal que aparece no bolso é o desgaste irregular dos pneus — um lado da banda de rodagem acabando muito antes do outro.",
          "Impactos fortes, como buraco fundo ou batida em meio-fio, podem tirar a geometria do lugar de uma vez. Troca de componentes da suspensão e da direção também pede conferência do alinhamento depois do serviço."
        ],
        "bullets": [
          "Carro puxando para um lado em linha reta.",
          "Volante torto com as rodas retas.",
          "Pneu gastando mais de um lado do que do outro.",
          "Depois de impacto forte ou troca de peças da suspensão/direção."
        ]
      },
      {
        "heading": "Sinais de que o carro precisa de balanceamento",
        "paragraphs": [
          "O sintoma típico do desbalanceamento é vibração que aparece em determinada faixa de velocidade — muitas vezes entre 80 e 110 km/h — e some ou muda fora dela. Vibração no volante costuma apontar para as rodas dianteiras; vibração no assoalho e nos bancos, para as traseiras. Rodar desbalanceado acelera o desgaste dos pneus em ondulações e força rolamentos e componentes da suspensão.",
          "O balanceamento deve ser refeito toda vez que o pneu é desmontado da roda: troca de pneu, reparo de furo com desmontagem e rodízio com desmontagem entram nessa conta."
        ]
      },
      {
        "heading": "Quando fazer cada um: uma rotina simples",
        "paragraphs": [
          "Não existe um intervalo único gravado em pedra, porque depende do uso e das ruas por onde o carro anda. Uma rotina prática e segura é: balancear a cada montagem de pneu; conferir o alinhamento na troca do jogo de pneus, após impactos fortes, após serviços de suspensão/direção e sempre que aparecer puxada, volante torto ou desgaste irregular. Quem roda muito em Curitiba, com remendo e buraco no caminho, ganha em conferir a geometria nas revisões periódicas em vez de esperar o pneu denunciar.",
          "O custo de adiar aparece no pneu: um jogo que poderia durar anos pode acabar em poucos meses com a geometria fora do lugar. Alinhar e balancear é, antes de tudo, proteção do investimento nos pneus."
        ]
      },
      {
        "heading": "Alinhamento 3D no Portão, em Curitiba",
        "paragraphs": [
          "A Carplus Pneus e Oficina realiza alinhamento 3D e balanceamento na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Para pedir orçamento, chame no WhatsApp (41) 3082-7282 informando modelo e ano do carro e o sintoma que você percebeu (puxada, vibração, desgaste). Conteúdo informativo: não substitui o manual do veículo nem uma inspeção presencial."
        ]
      }
    ],
    "sources": [
      {
        "label": "Michelin: causas de desgaste irregular",
        "url": "https://www.michelin.com.br/auto/conselhos/troca-de-pneus/desgaste-de-pneu"
      }
    ],
    "relatedLinks": [
      {
        "label": "Serviços da Carplus",
        "href": "/servicos"
      },
      {
        "label": "Quando trocar os pneus: TWI, idade e desgaste",
        "href": "/blog/quando-trocar-os-pneus-twi-idade-desgaste"
      },
      {
        "label": "Falar com a Carplus",
        "href": "/contato"
      }
    ],
    "faqs": [
      {
        "question": "Preciso fazer os dois juntos?",
        "answer": "Nem sempre, mas é comum aproveitar a mesma visita: ao trocar pneus, o balanceamento é obrigatório e a conferência do alinhamento é recomendada. O diagnóstico indica o que o seu carro realmente precisa."
      },
      {
        "question": "Alinhamento 3D é melhor que o comum?",
        "answer": "A medição 3D é mais precisa e rápida, e compara os ângulos com a especificação do modelo. Para carros atuais, com geometria mais sensível, faz diferença."
      },
      {
        "question": "Vibração sempre é balanceamento?",
        "answer": "Não. Roda empenada, pneu deformado, rolamento e até disco de freio podem vibrar. Por isso o correto é diagnosticar antes de sair trocando peça."
      },
      {
        "question": "Depois do rodízio de pneus, precisa balancear de novo?",
        "answer": "Se o rodízio foi feito sem desmontar o pneu da roda, o balanceamento se mantém. Se houve desmontagem, balanceia de novo."
      }
    ],
    "video": {
      "id": "a0C8kpc_eKs",
      "title": "Buchas da suspensão: quando verificar e por que elas são importantes | Carplus",
      "caption": "Buchas da suspensão gastas também afetam a geometria e o desgaste dos pneus — vídeo do canal oficial Carplus Automotiva no YouTube."
    }
  },
{
  "slug": "pneus-carros-eletricos-duvidas-curitiba",
  "title": "Pneus para elétricos e híbridos em Curitiba: desgaste, autonomia e escolha",
  "description": "Entenda o que conferir antes de trocar pneus de um elétrico ou híbrido: especificação, desgaste irregular, ruído e orçamento sem promessas de autonomia.",
  "category": "Carros elétricos e híbridos",
  "publishedAt": "2026-11-18",
  "image": "/images/galeria/display-pneus.webp",
  "imageAlt": "Exposição de pneus da Carplus; consulte a compatibilidade com seu veículo",
  "readMinutes": 4,
  "sections": [
    {
      "heading": "Preciso comprar um pneu com a palavra EV?",
      "paragraphs": [
        "A identificação comercial não basta para decidir. A Michelin explica que carros elétricos podem se beneficiar de pneus desenvolvidos para suas características, mas isso não transforma uma marcação EV em requisito universal. Confira primeiro as especificações exigidas para o modelo e a versão do veículo.",
        "O mesmo cuidado vale para híbridos. Não escolha apenas pelo aro: peça a medida completa, os índices de carga e velocidade e a confirmação de eventuais exigências da montadora. Uma recomendação para outro carro não substitui o manual do seu."
      ]
    },
    {
      "heading": "Por que o pneu parece estar acabando rápido?",
      "paragraphs": [
        "Carga, torque e condução influenciam o trabalho dos pneus; não há uma quilometragem única de duração para todo elétrico. Aceleradas intensas, condições de uso e manutenção também entram na avaliação. Evite concluir que o problema é simplesmente a propulsão elétrica.",
        "A Michelin relaciona desgaste irregular a causas como pressão inadequada e problemas de geometria. Uma região mais gasta precisa ser examinada, não apenas escondida com a troca do pneu. Peça avaliação do conjunto e um registro do padrão de desgaste encontrado."
      ]
    },
    {
      "heading": "Como comparar silêncio e autonomia sem cair em promessas?",
      "paragraphs": [
        "Solicite a ficha da medida exata e pergunte qual característica sustenta a recomendação. Pneus projetados para elétricos podem priorizar eficiência e conforto acústico, mas uma promessa de ganho fixo de autonomia não considera todas as condições do seu trajeto.",
        "Na conversa com a loja, explique se o incômodo é ruído, vibração, desgaste ou custo da troca. São perguntas diferentes: comparar só o preço da unidade pode deixar de fora o problema que motivou a compra."
      ]
    },
    {
      "heading": "Um pedido de orçamento útil para quem roda em Curitiba",
      "paragraphs": [
        "Antes de procurar atendimento no Portão ou programar uma parada entre compromissos, envie dados que permitam identificar a aplicação. Uma foto legível da lateral do pneu e da etiqueta do veículo ajuda a evitar proposta para uma medida parecida, mas diferente.",
        "Peça que disponibilidade, compatibilidade e serviços incluídos sejam confirmados antes do deslocamento. Este guia não afirma estoque imediato nem atendimento especializado para qualquer modelo elétrico."
      ],
      "bullets": [
        "Marca, modelo, ano e versão do carro.",
        "Medida completa dos pneus dianteiros e traseiros, se diferentes.",
        "Motivo da procura: troca preventiva, desgaste, ruído ou dano.",
        "Quantidade desejada e uso principal: cidade, estrada ou ambos.",
        "Solicitação de orçamento discriminando pneus, montagem e demais serviços."
      ]
    },
    {
      "heading": "Perguntas para levar à avaliação",
      "paragraphs": [
        "Vale anotar: o desgaste é uniforme? A recomendação atende ao manual? O preço inclui quais etapas? Há alguma condição do veículo que precisa ser corrigida antes da troca? O objetivo é sair com uma explicação verificável, não apenas com o nome de um produto.",
        "Para calibragem, utilize a referência do fabricante do veículo e siga as orientações de medição a frio. No manual do Model Y consultado, a monitorização de pressão auxilia o motorista, mas exige compreender a configuração do sistema. Procedimentos de um modelo não devem ser transplantados para outro."
      ]
    }
  ],
  "sources": [
    {
      "label": "Michelin: pneus para carro elétrico",
      "url": "https://www.michelin.com.br/auto/conselhos/guia-veiculo-eletrico/pneus-para-carro-eletrico"
    },
    {
      "label": "Michelin: causas de desgaste irregular",
      "url": "https://www.michelin.com.br/auto/conselhos/troca-de-pneus/desgaste-de-pneu"
    },
    {
      "label": "Tesla Model Y: cuidados com os pneus, exemplo específico de modelo",
      "url": "https://www.tesla.com/ownersmanual/modely/pt_pt/GUID-94F63B13-EA2C-45D9-83AB-5DCA6295D587.html"
    }
  ],
  "relatedLinks": [
    {
      "label": "Pneu elétrico furado e aviso de pressão",
      "href": "/blog/pneu-eletrico-furado-tpms-orcamento"
    },
    {
      "label": "Consultar a Carplus",
      "href": "/contato"
    },
    {
      "label": "Comparar pneus por medida",
      "href": "/medidas-de-pneus-curitiba"
    }
  ]
},
{
  "slug": "pneu-eletrico-furado-tpms-orcamento",
  "title": "Pneu de elétrico furado: espuma acústica, TPMS e o que perguntar à oficina",
  "description": "Saiba por que a reparação depende de inspeção, como explicar um alerta de pressão e quais informações enviar antes de levar seu elétrico ou híbrido à oficina.",
  "category": "Carros elétricos e híbridos",
  "publishedAt": "2026-11-18",
  "image": "/images/centro-automotivo/mecanico-pneus.webp",
  "imageAlt": "Área de atendimento de pneus da Carplus; imagem ilustrativa de manutenção",
  "readMinutes": 4,
  "sections": [
    {
      "heading": "Um pneu com espuma pode ser reparado?",
      "paragraphs": [
        "Não existe resposta única para todo pneu de elétrico. Um boletim da Kia para pneus com espuma do EV6 2022 descreve reparação com etapas específicas e condições que impedem o conserto. Isso demonstra que a espuma não significa descarte automático, mas também não autoriza qualquer reparo em qualquer modelo.",
        "A oficina precisa identificar o pneu e consultar as orientações aplicáveis. Não remova espuma nem improvise reparos em casa com base em vídeos ou relatos de outros proprietários."
      ]
    },
    {
      "heading": "O que decide entre reparar e substituir?",
      "paragraphs": [
        "Segundo a Michelin, localização do furo, condição interna e danos causados por rodar com pressão baixa precisam ser avaliados. Ver apenas o objeto preso na borracha não permite concluir que o pneu está seguro. A inspeção interna é importante para descobrir danos que a fotografia não mostra.",
        "Peça a explicação da decisão: onde está o dano, qual condição inviabiliza o reparo e qual orientação técnica foi utilizada. Não continue rodando com pneu vazio ou dano visível para tentar economizar o deslocamento de assistência. Pare em local seguro e procure ajuda adequada à situação."
      ]
    },
    {
      "heading": "A luz do TPMS acendeu: o sensor está quebrado?",
      "paragraphs": [
        "O alerta não deve ser tratado automaticamente como defeito eletrônico. O manual do Model Y distingue configurações de monitoramento direto e indireto e orienta verificar a pressão diante do aviso. O procedimento para calibrar ou reinicializar varia conforme o veículo.",
        "Anote a mensagem exata, quando surgiu e se houve troca de pneus ou rodas. Não apague o aviso como primeira solução: confirme a pressão e investigue perdas. A instrução do seu manual tem prioridade sobre um passo a passo feito para outro carro."
      ]
    },
    {
      "heading": "Por que proprietários procuram uma segunda avaliação?",
      "paragraphs": [
        "Em um relato público no fórum BoltEV, um proprietário descreve dificuldade para encontrar quem avaliasse um pneu com espuma acústica. O relato ajuda a identificar uma dúvida real, mas não é prova de que toda oficina possa realizar o serviço nem de que seu pneu seja reparável.",
        "Ao telefonar, pergunte se a equipe avalia a especificação exata e quais informações precisa receber. Confirmar capacidade de atendimento antes de sair evita chegar esperando um procedimento que não foi combinado."
      ]
    },
    {
      "heading": "Mensagem pronta para organizar o orçamento",
      "paragraphs": [
        "Você pode escrever: ‘Tenho um [modelo, ano e versão], com pneu [medida e identificação]. Apareceu [descrever alerta ou dano]. O veículo [está parado ou apresentou perda de pressão]. Vocês conseguem avaliar essa aplicação? Qual é a orientação para levar o carro com segurança e quais etapas entram no orçamento?’.",
        "Não envie senhas ou documentos pessoais para uma consulta inicial. Identificação do carro, fotos do pneu e descrição do problema normalmente são mais úteis para começar a conversa. A confirmação do diagnóstico depende de avaliação, não de um orçamento por mensagem."
      ],
      "bullets": [
        "Avise se utilizou selante ou kit emergencial.",
        "Informe se o pneu tem espuma acústica, quando souber.",
        "Pergunte sobre inspeção interna e condições de reparabilidade.",
        "Confirme previamente os serviços disponíveis para seu modelo.",
        "Se houver risco para rodar, combine assistência em vez de conduzir até a loja."
      ]
    },
    {
      "heading": "Atendimento em Curitiba sem diagnóstico à distância",
      "paragraphs": [
        "Use os canais da Carplus para consultar a possibilidade de avaliação e obter orientação sobre o próximo passo. Este conteúdo não representa promessa de reparo de espuma acústica, manutenção de bateria ou intervenção em sistemas de alta tensão.",
        "Para escolher pneus novos, veja também o guia de desgaste e especificações de elétricos e híbridos. Ele ajuda a organizar as perguntas antes da compra, sem atribuir a todos os carros a mesma calibragem, duração ou autonomia."
      ]
    }
  ],
  "sources": [
    {
      "label": "Kia: boletim técnico sobre pneus com espuma do EV6 2022",
      "url": "https://static.nhtsa.gov/odi/tsbs/2022/MC-10212201-0001.pdf"
    },
    {
      "label": "Michelin: quando um pneu pode ser reparado",
      "url": "https://www.michelin.com.br/auto/conselhos/troca-de-pneus/conserto-de-pneus"
    },
    {
      "label": "Tesla Model Y: cuidados e monitoramento de pressão",
      "url": "https://www.tesla.com/ownersmanual/modely/pt_pt/GUID-94F63B13-EA2C-45D9-83AB-5DCA6295D587.html"
    },
    {
      "label": "Relato de proprietário no BoltEV: inspiração editorial, não orientação técnica",
      "url": "https://www.reddit.com/r/BoltEV/comments/1wixnyb/had_a_slow_leak_flat_on_my_bolt_goodyear_electric/"
    }
  ],
  "relatedLinks": [
    {
      "label": "Pneus de elétricos: desgaste e escolha",
      "href": "/blog/pneus-carros-eletricos-duvidas-curitiba"
    },
    {
      "label": "Consultar atendimento",
      "href": "/contato"
    },
    {
      "label": "Serviços da Carplus",
      "href": "/servicos"
    }
  ],
  "video": { "id": "3DCLHYZjBnw", "title": "Diagnóstico honesto e transparência para o seu carro | Carplus Curitiba", "caption": "Diagnóstico honesto e transparência na avaliação do carro — vídeo do canal oficial Carplus Automotiva no YouTube." }
},
  {
    slug: 'calibragem-pneus-frios-carga',
    title: 'Calibragem dos pneus: como acertar a pressão a frio e com carga',
    description: 'Saiba onde encontrar a pressão correta, por que calibrar a frio e o que conferir quando o carro vai viajar carregado.',
    category: 'Cuidados com os pneus', publishedAt: '2026-10-18', readMinutes: 3,
    image: '/images/centro-automotivo/mecanico-pneus.webp', imageAlt: 'Atendimento de pneus na oficina Carplus',
    sections: [
      { heading: 'A medida do pneu não define sozinha a calibragem', paragraphs: ['Dois carros com pneus da mesma medida podem exigir pressões diferentes. O ponto de partida é a indicação da montadora para o veículo, não o número usado no carro anterior ou a sugestão de outro motorista. Procure a etiqueta na região da porta, na tampa do combustível ou consulte o manual.', 'Confira também a unidade indicada: PSI, bar e kPa não são números intercambiáveis. No calibrador, selecione a unidade correspondente. A inscrição de pressão máxima na lateral do pneu não substitui a recomendação do veículo.'] },
      { heading: 'Por que fazer a conferência com os pneus frios?', paragraphs: ['O ar se aquece durante a rodagem e a pressão aumenta. Por isso, a referência da montadora normalmente é a pressão a frio. Planeje a conferência antes de sair, respeitando a definição de pneu frio do manual. Não retire ar de um pneu quente apenas para alcançar o valor recomendado a frio.', 'Se você só conseguiu medir depois de rodar, siga a orientação do fabricante para essa condição e faça nova conferência a frio. Não crie uma compensação própria para a temperatura.'] },
      { heading: 'Vai levar passageiros e bagagem?', paragraphs: ['Antes de uma viagem saindo de Curitiba, consulte a tabela do manual para a carga prevista. Alguns veículos têm recomendações distintas para os eixos e para uso carregado. Isso não significa que todo carro deva receber uma quantidade fixa de pressão extra.', 'Organize a conferência antes de carregar o porta-malas. Assim você consegue acessar o estepe, verificar sua condição e consultar a pressão específica sem retirar as malas depois. Respeite também os limites de carga do veículo.'], bullets: ['Identifique o modelo, a versão e a medida homologada.', 'Confira os valores para os pneus dianteiros, traseiros e estepe.', 'Verifique a pressão periodicamente e antes de viagens ou de levar carga adicional.', 'Anote perdas recorrentes e peça uma inspeção, em vez de apenas completar o ar repetidamente.'] },
      { heading: 'A luz de pressão não substitui a verificação', paragraphs: ['O sistema de monitoramento de pressão, quando presente, é uma ajuda, não uma dispensa da manutenção. Consulte o manual para saber como interpretar o aviso e quando fazer a reinicialização. Se o alerta reaparecer, investigue a causa.', 'Para pedir orientação, tenha em mãos uma foto legível da etiqueta de pressão e a identificação do carro. Se houver perda rápida, deformação ou outro dano visível, não trate o problema apenas como falta de calibragem: procure avaliação profissional antes de continuar a rodagem.'] }
    ],
    sources: [
      { label: 'Michelin: como calibrar pneus', url: 'https://www.michelin.com.br/auto/conselhos/calibragem-do-pneu/calibrar-pneus' },
      { label: 'Continental: pressão dos pneus e carga do veículo', url: 'https://www.continental-tires.com/pt/pt/tire-knowledge/tire-pressure/' }
    ], relatedLinks: [{ label: 'Conheça nossos serviços', href: '/servicos' }, { label: 'Fale com a Carplus', href: '/contato' }, { label: 'Pneu de elétrico furado: o que fazer diante do alerta de pressão', href: '/blog/pneu-eletrico-furado-tpms-orcamento' }]
  },
  {
    slug: 'bolha-no-pneu-apos-buraco', title: 'Bolha no pneu após um buraco: o que fazer e o que não tentar',
    description: 'Entenda por que uma bolha na lateral exige atenção imediata e por que um reparo de furo não resolve dano estrutural.',
    category: 'Segurança', publishedAt: '2026-10-18', readMinutes: 3,
    image: '/images/borracharia/pneu-desgastado.webp', imageAlt: 'Pneu usado em inspeção; imagem ilustrativa, não é diagnóstico de bolha',
    sections: [
      { heading: 'Uma saliência nova não é apenas um defeito visual', paragraphs: ['Uma bolha que aparece na lateral depois de um impacto pode indicar ruptura da estrutura interna do pneu. O problema não se resume à borracha externa: há risco de perda repentina de pressão. Não é seguro decidir continuar porque o pneu ainda parece cheio.', 'A Michelin alerta que esse dano pode estar na lateral interna, que não fica visível numa olhada rápida ao lado do carro. Uma avaliação depois de um impacto deve considerar o conjunto, e não apenas a área mais fácil de fotografar.'] },
      { heading: 'Priorize um local seguro e assistência', paragraphs: ['Se perceber uma deformação ou comportamento anormal durante o trajeto, procure interromper a circulação em local seguro, sem manobras bruscas. Não continue a viagem para ver se a bolha aumenta. Quando não houver condições seguras para resolver a situação, acione assistência.', 'Trocar pelo estepe só é uma alternativa quando o local, o equipamento e as instruções do veículo permitem executar a troca com segurança. O estepe também precisa estar em condições de uso. Em uma via movimentada, a prioridade é a proteção das pessoas, não a rapidez do reparo.'] },
      { heading: 'Por que remendo e calibragem não resolvem?', paragraphs: ['Um furo reparável na banda de rodagem é diferente de uma bolha causada por dano à carcaça. A estrutura comprometida não é recuperada simplesmente vedando a saída de ar. Um pneu com esse dano precisa ser substituído; remendo, câmara ou ajuste de pressão não devem ser apresentados como solução para a bolha.', 'Mesmo um furo aparentemente pequeno precisa de inspeção. A Michelin orienta desmontar o pneu para avaliar o interior, pois rodar com pouca pressão pode provocar danos que não aparecem por fora. O local e a extensão do dano, além das orientações do fabricante, determinam a possibilidade de reparo.'] },
      { heading: 'O que informar na avaliação', paragraphs: ['Conte quando ocorreu o impacto, se houve perda de pressão e se surgiram vibrações ou mudança na direção. Se você já tiver parado em segurança, uma fotografia pode ajudar a explicar o ocorrido, mas não comprova que o pneu está apto a rodar.', 'Peça que a avaliação diferencie o dano no pneu de possíveis problemas da roda ou de outros componentes. A troca de uma peça não deve ser uma conclusão automática sobre todo o conjunto. O diagnóstico é que deve orientar os próximos passos.'], bullets: ['Não perfure, aperte ou tente achatar a bolha.', 'Não use ausência de vazamento como prova de segurança.', 'Não combine uma distância ou velocidade “segura” para rodar com o dano.', 'Na substituição, confira a especificação aprovada para o veículo.'] }
    ], sources: [
      { label: 'Michelin: danos no flanco do pneu', url: 'https://www.michelin.com.br/auto/conselhos/troca-de-pneus/danos-no-flanco-do-pneu' },
      { label: 'Michelin: quando um pneu pode ser reparado', url: 'https://www.michelin.com.br/auto/conselhos/troca-de-pneus/conserto-de-pneus' }
    ], relatedLinks: [{ label: 'Avaliação para conserto de pneu', href: '/servico/conserto-de-pneu' }, { label: 'Catálogo de pneus', href: '/pneus' }],
    video: { id: 'FRSVvo-NW84', title: 'Carplus Pneus e Oficina Mecânica em Curitiba', caption: 'Conheça a Carplus Pneus e Oficina, no Portão, em Curitiba — vídeo do canal oficial Carplus Automotiva no YouTube.' }
  },
  {
    slug: 'etiqueta-inmetro-pneus-como-ler', title: 'Etiqueta do pneu: como comparar aderência, eficiência e ruído',
    description: 'Aprenda a ler os três critérios da etiqueta do Inmetro sem confundir classificação com garantia de economia ou durabilidade.',
    category: 'Escolha do pneu', publishedAt: '2026-10-18', readMinutes: 3,
    image: '/images/galeria/display-pneus.webp', imageAlt: 'Exposição de pneus na Carplus para escolha da medida e do modelo',
    sections: [
      { heading: 'Compare primeiro produtos compatíveis com seu carro', paragraphs: ['A etiqueta ajuda na comparação, mas não decide se um pneu serve no veículo. Antes de olhar as classes, confirme a medida, os índices de carga e velocidade e eventuais requisitos específicos no manual. Uma boa classificação não torna uma especificação incompatível adequada.', 'Para evitar confusão no orçamento, peça a identificação completa do pneu: marca, modelo, medida e índices. Não compare apenas nomes de linhas ou fotografias genéricas. A informação precisa corresponder ao produto que será fornecido.'] },
      { heading: 'O que os três campos informam?', paragraphs: ['Segundo o Inmetro, a etiqueta reúne resultados de resistência ao rolamento, aderência em pista molhada e emissão sonora, avaliados por métodos padronizados. Cada campo responde a uma pergunta diferente; não existe uma nota única que resuma todas as características do pneu.'], bullets: ['Resistência ao rolamento: indica o comportamento ligado à eficiência energética. Não é uma promessa de um percentual fixo de economia no seu carro.', 'Aderência em pista molhada: permite comparar o desempenho nesse ensaio. Não significa que seja possível manter qualquer velocidade na chuva.', 'Ruído: informa a emissão sonora externa em decibéis. Não é uma medição direta do silêncio dentro da cabine.'] },
      { heading: 'O que a etiqueta não conta', paragraphs: ['A Michelin destaca que outros critérios precisam ser pesquisados em materiais do fabricante e com assistência técnica. A etiqueta não fornece, por si só, uma previsão de quilometragem, uma garantia de resistência a buracos ou um diagnóstico de conforto no seu veículo.', 'Também não substitui os cuidados de uso. Pressão, carga, manutenção e modo de conduzir continuam relevantes. Na chuva, uma classificação melhor não elimina a necessidade de reduzir a velocidade de acordo com as condições e manter distância de segurança.'] },
      { heading: 'Um roteiro simples para pedir orçamento', paragraphs: ['Comece pela aplicação correta e depois compare as prioridades. Para quem enfrenta trajetos urbanos e rodoviários em Curitiba, pode ser útil discutir aderência no molhado junto com os demais atributos, sem transformar uma classificação isolada em recomendação universal.', 'Peça para ver a etiqueta da medida exata, registre as três informações e solicite a descrição do que está incluído no orçamento. Se faltar algum dado, confirme antes de decidir. Um preço sem modelo e medida completos dificulta saber se as propostas são equivalentes.'], bullets: ['Meu veículo aceita esta medida e estes índices?', 'A etiqueta corresponde exatamente a este produto?', 'Quais são as classes de aderência e resistência ao rolamento?', 'Qual é o valor de ruído externo declarado?', 'Quais serviços e condições estão descritos no orçamento?'] },
      { heading: 'Decisão informada, sem promessas genéricas', paragraphs: ['A etiqueta funciona melhor como parte da decisão. Combine os dados com a compatibilidade e o uso real do carro. Se duas propostas diferirem, peça a explicação da diferença em termos concretos, em vez de aceitar apenas expressões como “mais econômico” ou “o mais seguro”.'] }
    ], sources: [
      { label: 'Inmetro: critérios avaliados na etiqueta de pneus', url: 'https://www.gov.br/inmetro/pt-br/acesso-a-informacao/perguntas-frequentes/avaliacao-da-conformidade/pneus-novos/quais-sao-e-como-sao-avaliados-os-criterios-de-desempenho-presentes-na-etiqueta-de-pneus-2' },
      { label: 'Michelin: como conferir a etiqueta do Inmetro', url: 'https://pro.michelin.com.br/blog/articles/aprenda-a-conferir-a-etiqueta-do-inmetro-antes-de-escolher-o-pneu' },
      { label: 'ANIP: escolha segura dos pneus', url: 'https://www.anip.org.br/releases/como-escolher-seu-pneu-de-forma-segura/' }
    ], relatedLinks: [{ label: 'Compare opções no catálogo', href: '/pneus' }, { label: 'Encontre pneus por medida', href: '/medidas-de-pneus-curitiba' }, { label: 'Pneus para elétricos e híbridos: como comparar sem promessas de autonomia', href: '/blog/pneus-carros-eletricos-duvidas-curitiba' }]
  },
  {
    slug: 'estepe-temporario-cuidados-viagem', title: 'Estepe temporário: o que conferir antes de viajar',
    description: 'Prepare o estepe e os equipamentos antes de sair e entenda por que os limites de uso dependem do manual do veículo.',
    category: 'Antes da viagem', publishedAt: '2026-10-18', readMinutes: 3,
    image: '/images/centro-automotivo/oficina-elevadores.webp', imageAlt: 'Área de atendimento da Carplus para manutenção antes da viagem',
    sections: [
      { heading: 'O estepe não deve ser lembrado só na emergência', paragraphs: ['É comum conferir os pneus que estão rodando e esquecer o que está guardado no porta-malas. Antes de viajar, reserve um momento para verificar se o conjunto de emergência está acessível e em condições de uso. Fazer isso antes de colocar a bagagem evita descobrir um problema no acostamento.', 'Primeiro identifique a solução prevista para o seu veículo: estepe convencional, temporário ou outro sistema. Não suponha que o equipamento do carro anterior seja igual. Procure no manual a seção de emergência e leia as instruções com antecedência.'] },
      { heading: 'Temporário significa uso restrito', paragraphs: ['Um estepe temporário não foi pensado para substituir indefinidamente o conjunto normal. Respeite as instruções da montadora e as marcações do próprio estepe, inclusive pressão, velocidade e demais restrições. Não existe um limite único que possa ser aplicado sem conferir o modelo.', 'Como exemplo da importância dessa leitura, o manual do Honda Fit 2020 alerta que o estepe temporário altera o conforto e pode oferecer menos tração em alguns pavimentos. Essa orientação é do veículo citado, não uma autorização para transplantar seus limites para outro carro.'] },
      { heading: 'Checklist antes de fechar o porta-malas', paragraphs: ['Confira a pressão específica do estepe, em vez de repetir automaticamente o valor dos pneus em uso. A Michelin recomenda verificar também esse pneu, mesmo que ele não esteja rodando. Observe sinais de dano e procure avaliação quando houver dúvida sobre sua condição.'], bullets: ['Localize o estepe ou a solução de emergência prevista pelo fabricante.', 'Confira pressão e estado do conjunto conforme o manual.', 'Verifique se macaco, chave de roda e adaptador de parafuso antifurto, quando aplicável, estão presentes.', 'Leia onde ficam os pontos de apoio do macaco e as restrições de uso.', 'Mantenha os contatos de assistência e os equipamentos de sinalização acessíveis.'] },
      { heading: 'Na estrada, não improvise para ganhar tempo', paragraphs: ['A existência de um estepe não significa que qualquer local seja apropriado para trocar a roda. Considere o trânsito, a superfície e as instruções de segurança do veículo. Se você não consegue executar a operação com segurança, peça assistência. Nunca entre sob um carro sustentado apenas pelo macaco.', 'Depois de uma substituição emergencial, procure atendimento para restabelecer o conjunto adequado e conferir a instalação conforme as orientações do fabricante. Não transforme o uso temporário em parte da rotina porque o carro parece estar rodando normalmente.'] },
      { heading: 'Leve informações, não só ferramentas', paragraphs: ['Uma preparação útil é salvar o manual oficial no celular e conferir como acessar a assistência contratada. Na hora de pedir ajuda, informe o modelo do veículo, sua localização e o que aconteceu. Isso reduz dúvidas sobre o equipamento necessário, sem exigir que você faça um diagnóstico à distância.', 'Se estiver organizando a revisão antes de sair de Curitiba, inclua o estepe na lista de itens a conferir. O objetivo é descobrir limitações antes da viagem, quando ainda há tempo para resolver o problema com tranquilidade.'] }
    ], sources: [
      { label: 'Honda Fit 2020: manual do proprietário, emergência e estepe', url: 'https://www.honda.com.br/pos-venda/automoveis/sites/customer_service/files/2020-08/Fit%202020%20-%20Manual%20do%20propriet%C3%A1rio_20200805.pdf' },
      { label: 'Michelin: calibragem e verificação do estepe', url: 'https://www.michelin.com.br/auto/conselhos/calibragem-do-pneu/calibrar-pneus' }
    ], relatedLinks: [{ label: 'Manutenção automotiva em Curitiba', href: '/manutencao-automotiva-curitiba' }, { label: 'Entre em contato antes da viagem', href: '/contato' }]
  }
];
