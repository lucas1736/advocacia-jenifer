/*
 * ==========================================================================
 * CONFIGURAÇÃO DO SITE — edite somente este arquivo para atualizar dados.
 * Todos os campos marcados com [colchetes] são placeholders e devem ser
 * substituídos pelas informações reais da advogada antes da publicação.
 * ==========================================================================
 */
window.SITE = {
  advogada: {
    nome: "Jenifer Ribeiro",
    nomeCompleto: "Jenifer Ribeiro dos Santos",
    oab: "OAB/SP 533.967",
    cidade: "Caraguatatuba - SP"
  },

  escritorio: {
    nome: "Jenifer Ribeiro",
    slogan: "Compromisso, conhecimento e dedicação na defesa dos seus direitos.",
    apresentacao:
      "Atuação jurídica personalizada, com escuta atenta, orientação clara e acompanhamento responsável em cada etapa. " +
      "Cada caso recebe análise individual, sem promessas de resultado, para que você tome decisões com segurança e informação."
  },

  contato: {
    telefone: "(12) 98103-0258",
    telefoneLink: "+5512981030258",           // Formato internacional, somente números com +
    whatsapp: "5512981030258",                // DDI + DDD + número, somente dígitos
    whatsappMensagem: "Olá! Gostaria de conversar com a advogada sobre uma orientação jurídica inicial.",
    email: "dra.jeniferribeiro@hotmail.com",
    endereco: ["R. Guarulhos, 157", "Centro", "Caraguatatuba - SP", "11660-070"],   // deixe [] para ocultar
    horario: [
      { dias: "Demais áreas: segunda a sexta", hora: "9h às 18h" },
      { dias: "Criminal", hora: "Atendimento 24 horas" }
    ],
    atendimentoOnline: true,                  // Mostra "Atendimento online disponível" na página de contato
    // Redes profissionais: deixe a url vazia ("") para ocultar a rede.
    redes: [
      { nome: "Instagram", url: "https://www.instagram.com/jeniferribeiroadv", icone: "instagram" },
      { nome: "LinkedIn", url: "", icone: "linkedin" },
      { nome: "Facebook", url: "", icone: "facebook" }
    ],
    // Endpoint de recebimento do formulário (ex.: Formspree, Getform, API própria).
    // Se vazio, o formulário abre o aplicativo de e-mail com os dados preenchidos.
    formularioEndpoint: ""
  },

  seo: {
    url: "https://www.seudominio.com.br",
    descricao:
      "Atendimento jurídico com ética, transparência e dedicação. Conheça as áreas de atuação e tire dúvidas jurídicas iniciais gratuitamente."
  },

  // ------------------------------------------------------------------------
  // ÁREAS DE ATUAÇÃO — ative (true) apenas as áreas confirmadas pela advogada.
  // Áreas com ativo: false não aparecem no site, nem no formulário de contato.
  // ------------------------------------------------------------------------
  areas: [
    {
      id: "penal",
      nome: "Direito Penal",
      icone: "gavel",
      ativo: true,
      resumo: "Orientação e defesa em procedimentos criminais, com atenção a cada etapa.",
      itens: ["Defesa em processos criminais","Acompanhamento de investigações","Orientação jurídica"],
      prioritaria: true
    },
    {
      id: "previdenciario",
      nome: "Direito Previdenciário",
      icone: "shield",
      ativo: true,
      resumo: "Orientação sobre benefícios do INSS, aposentadorias e revisões.",
      itens: ["Aposentadorias","Pensões","Auxílio-doença","BPC/LOAS","Benefícios previdenciários"]
    },
    {
      id: "civil",
      nome: "Direito Civil",
      icone: "file",
      ativo: true,
      resumo: "Proteção de direitos nas relações do dia a dia, contratos e reparações.",
      itens: ["Indenizações","Danos morais e materiais","Contratos","Cobranças indevidas","Responsabilidade civil","Direito do consumidor"]
    },
    {
      id: "familia",
      nome: "Direito de Família",
      icone: "heart",
      ativo: true,
      resumo: "Orientação sensível e cuidadosa em momentos de transição familiar.",
      itens: ["Divórcio","Pensão alimentícia","Guarda dos filhos","Regulamentação de visitas","União estável"]
    },
    {
      id: "sucessoes",
      nome: "Direito das Sucessões",
      icone: "file",
      ativo: true,
      resumo: "Organização e orientação na partilha de bens e na transmissão do patrimônio.",
      itens: ["Inventários","Partilha de bens","Heranças","Testamentos"]
    },
    {
      id: "trabalhista",
      nome: "Direito Trabalhista",
      icone: "briefcase",
      ativo: true,
      resumo: "Defesa dos direitos de trabalhadores em rescisões, jornadas e vínculos.",
      itens: ["Rescisão contratual","Verbas rescisórias","Horas extras","Assédio moral","Reconhecimento de vínculo empregatício","Direitos do trabalhador"]
    },
    {
      id: "consumidor",
      nome: "Direito do Consumidor",
      icone: "cart",
      ativo: true,
      resumo: "Soluções para problemas com bancos, compras, serviços e planos de saúde.",
      itens: ["Problemas com bancos","Cobranças indevidas","Negativação indevida","Problemas com compras","Serviços não prestados","Problemas com planos de saúde"]
    },
    {
      id: "imobiliario",
      nome: "Direito Imobiliário",
      icone: "home",
      ativo: true,
      resumo: "Segurança jurídica em negociações, locações e regularização de imóveis.",
      itens: ["Compra e venda de imóveis","Contratos de aluguel","Despejo","Regularização de imóveis","Usucapião"]
    },
    {
      id: "empresarial",
      nome: "Direito Empresarial",
      icone: "building",
      ativo: false,
      resumo: "Consultoria e suporte jurídico para empresas e empreendedores.",
      itens: ["Contratos empresariais","Consultoria jurídica","Questões societárias","Cobranças empresariais"]
    }
  ],

  diferenciais: [
    { titulo: "Atendimento humanizado", texto: "Escuta atenta e linguagem clara, respeitando o momento de cada pessoa.", icone: "users" },
    { titulo: "Ética e transparência", texto: "Informações honestas sobre caminhos, riscos e prazos, sem promessas de resultado.", icone: "eye" },
    { titulo: "Comprometimento com cada cliente", texto: "Dedicação real a cada caso, com acompanhamento e retorno constante.", icone: "target" },
    { titulo: "Orientação jurídica responsável", texto: "Análise individual e fundamentada, respeitando a legislação e a ética profissional.", icone: "book" },
    { titulo: "Atendimento personalizado", texto: "Cada demanda é tratada de forma única, considerando sua situação específica.", icone: "sliders" }
  ],

  // ------------------------------------------------------------------------
  // SOBRE A ADVOGADA — substitua os placeholders pelas informações reais.
  // ------------------------------------------------------------------------
  sobre: {
    foto: "assets/img/advogada.jpg",
    fotoAlt: "Foto profissional da advogada",
    formacao: [
      { titulo: "Graduação em Direito", instituicao: "Unicsul", periodo: "2022" }
    ],
    especializacoes: [
      "[Especialização / pós-graduação — instituição — ano]",
      "[Curso ou capacitação — instituição — ano]"
    ],
    experiencia: [
      { cargo: "[Cargo ou função]", local: "[Organização / escritório]", periodo: "[Período]" }
    ],
    trajetoria:
      "Uma advocacia pautada na ética, no comprometimento e na defesa dos seus direitos.\n" +
      "Jenifer Ribeiro dos Santos, advogada inscrita na OAB/SP sob o nº 533.967, com atuação voltada à prestação de serviços jurídicos personalizados, prezando pela ética, transparência, responsabilidade e excelência profissional.\n" +
      "Cada caso é analisado de forma individualizada, com atenção às particularidades de cada cliente, orientação jurídica clara e atuação estratégica.\n" +
      "Meu compromisso é oferecer um atendimento humanizado e responsável, proporcionando segurança jurídica e clareza na tomada de decisões.",
    filosofia:
      "Acredito que o direito deve ser acessível e compreensível. Cada pessoa merece ser ouvida com atenção, receber " +
      "informações claras sobre suas opções e ser acompanhada com responsabilidade em cada etapa.",
    valores: [
      { titulo: "Ética", texto: "Agir com integridade e respeito às normas da advocacia em todas as situações." },
      { titulo: "Transparência", texto: "Explicar caminhos, custos e riscos de forma clara e honesta." },
      { titulo: "Responsabilidade", texto: "Tratar cada demanda com seriedade, prazos e diligência." },
      { titulo: "Acolhimento", texto: "Oferecer um ambiente de respeito, discrição e escuta atenta." }
    ]
  },

  // ------------------------------------------------------------------------
  // FAQ — respostas editáveis. Revise para refletir as práticas reais do escritório.
  // ------------------------------------------------------------------------
  faq: [
    {
      pergunta: "Como funciona a primeira consulta?",
      resposta: "[Descreva o formato: presencial ou online, duração aproximada e o que o cliente deve trazer.] Na primeira conversa, a advogada ouve o relato, identifica o tema e explica, de forma geral, os caminhos possíveis."
    },
    {
      pergunta: "Preciso pagar para tirar uma dúvida?",
      resposta: "[Informe a política do escritório.] Os conteúdos da Central \"Entenda seus direitos\" são informativos e gratuitos. Orientações individualizadas, quando oferecidas, seguem as condições informadas pela advogada antes de qualquer contratação."
    },
    {
      pergunta: "Quais documentos devo apresentar?",
      resposta: "Depende do assunto. De modo geral, documentos pessoais, comprovantes e qualquer registro relacionado ao caso (contratos, holerites, extratos, decisões, mensagens). A lista específica é informada após o primeiro contato."
    },
    {
      pergunta: "Como funciona a contratação dos serviços?",
      resposta: "Os honorários são definidos após a análise do caso. A contratação só se concretiza após análise do caso e assinatura de instrumento próprio, com todas as condições esclarecidas."
    },
    {
      pergunta: "Posso receber atendimento online?",
      resposta: "Sim. O atendimento é presencial e online, com as mesmas regras de sigilo e de orientação."
    },
    {
      pergunta: "Como acompanhar meu processo?",
      resposta: "[Explique o canal de acompanhamento.] Quando houver processo judicial, o número do processo permite consultar a movimentação nos tribunais. A advogada também informa os andamentos relevantes diretamente ao cliente."
    }
  ]
};
