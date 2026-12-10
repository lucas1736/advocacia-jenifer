/*
 * ==========================================================================
 * CENTRAL "ENTENDA SEUS DIREITOS" — artigos informativos e gratuitos.
 *
 * Para adicionar um artigo, copie um bloco existente, altere o "slug"
 * (usado na URL: artigo.html?id=slug), a categoria e o conteúdo.
 * Categorias válidas: familia, consumidor, previdenciario,
 * penal, civil, imobiliario (ver "CATEGORIAS" abaixo).
 * ==========================================================================
 */
window.CATEGORIAS = {
  penal: "Penal",
  familia: "Família",
  consumidor: "Consumidor",
  previdenciario: "Previdenciário",
  civil: "Civil",
  imobiliario: "Imobiliário"
};

window.ARTIGOS = [
  // ------------------------------------------------------------ PENAL
  {
    slug: "o-que-fazer-ao-ser-intimado-para-depor",
    categoria: "penal",
    pergunta: "O que fazer ao ser intimado para depor na polícia?",
    resumo: "Compareça no dia marcado, saiba que você tem direitos e procure orientação antes de falar.",
    explicacao: [
      "A intimação para depor é um chamado da autoridade para prestar esclarecimentos. Não é, por si só, uma acusação formal.",
      "Antes do depoimento, vale buscar orientação, sobretudo quando você já aparece como suspeito ou investigado."
    ],
    direitos: [
      "Você tem direito ao silêncio e não é obrigado a produzir prova contra si mesmo.",
      "Pode ser acompanhado por advogado durante o depoimento."
    ],
    passos: [
      "Leia a intimação e confirme o motivo, a data e o local.",
      "Reúna documentos e informações relacionadas ao fato.",
      "Converse com um advogado antes de comparecer, principalmente se houver risco de ser investigado."
    ],
    documentos: [
      "Documento de identidade",
      "Intimação ou notificação recebida",
      "Documentos relacionados ao fato, se houver"
    ],
    quandoProcurar: "Sempre que você for intimado como suspeito, investigado ou acusado, ou tiver dúvida sobre o que dizer.",
    tags: ["intimação", "depoimento", "polícia", "investigação"]
  },
  {
    slug: "inquerito-policial-o-que-e",
    categoria: "penal",
    pergunta: "O que é um inquérito policial?",
    resumo: "É a investigação preliminar conduzida pela polícia para apurar um crime e sua autoria.",
    explicacao: [
      "O inquérito reúne provas sobre um fato possivelmente criminoso, como depoimentos, perícias e documentos. Pode começar de ofício pela polícia, por requisição do juiz ou do Ministério Público, ou por requerimento da vítima.",
      "Ele serve de base para o Ministério Público decidir se apresenta denúncia. Nem todo inquérito termina em processo."
    ],
    direitos: [
      "O investigado tem direito de acompanhar o andamento por meio de advogado e de ter acesso aos autos, nos limites da lei.",
      "A investigação deve respeitar a presunção de inocência."
    ],
    passos: [
      "Verifique se você é investigado, testemunha ou vítima.",
      "Anote os atos que foram praticados e os prazos informados.",
      "Busque orientação para acompanhar o inquérito."
    ],
    documentos: [
      "Número do inquérito ou boletim de ocorrência",
      "Intimações recebidas",
      "Documentos relacionados ao fato"
    ],
    quandoProcurar: "Quando você for citado em um inquérito ou tiver conhecimento de uma investigação contra você.",
    tags: ["inquérito", "investigação", "polícia", "presunção de inocência"]
  },
  {
    slug: "prisao-em-flagrante-o-que-acontece",
    categoria: "penal",
    pergunta: "O que acontece após uma prisão em flagrante?",
    resumo: "A pessoa é levada à delegacia, que decide sobre a prisão e pode conceder liberdade provisória.",
    explicacao: [
      "Na prisão em flagrante, a pessoa é apresentada à autoridade policial logo após o fato. Em até 24 horas, um juiz deve analisar a legalidade da prisão em audiência de custódia.",
      "O juiz pode manter a prisão, conceder liberdade provisória ou aplicar medidas cautelares diferentes."
    ],
    direitos: [
      "Toda pessoa presa tem direito a permanecer em silêncio.",
      "Tem direito a comunicar a família e a ser assistida por advogado.",
      "Tem direito a não ser submetida a tortura ou tratamento degradante."
    ],
    passos: [
      "Solicite contato imediato com advogado ou defensoria pública.",
      "Informe um familiar sobre o local em que a pessoa se encontra.",
      "Acompanhe a audiência de custódia e os prazos informados."
    ],
    documentos: [
      "Documento de identidade do preso ou de quem vai acompanhar",
      "Informações sobre a unidade de custódia ou delegacia"
    ],
    quandoProcurar: "Imediatamente, sempre que houver prisão, para acompanhar a audiência de custódia e avaliar a liberdade provisória.",
    tags: ["flagrante", "prisão", "audiência de custódia", "liberdade provisória"]
  },
  {
    slug: "direito-ao-silencio-e-presuncao-de-inocencia",
    categoria: "penal",
    pergunta: "Qual a diferença entre direito ao silêncio e presunção de inocência?",
    resumo: "O silêncio é uma garantia de quem é investigado. A presunção de inocência diz que ninguém é culpado antes de sentença definitiva.",
    explicacao: [
      "O direito ao silêncio protege a pessoa de produzir prova contra si mesma. Ela pode escolher não responder perguntas que possam incriminá-la.",
      "A presunção de inocência é um princípio constitucional: ninguém é considerado culpado até o trânsito em julgado de sentença penal condenatória."
    ],
    direitos: [
      "Ninguém é obrigado a se autoincriminar.",
      "A acusação precisa provar a culpa; cabe a ela o ônus da prova."
    ],
    passos: [
      "Antes de falar, converse com seu advogado.",
      "Responda apenas o que for necessário e com cautela.",
      "Peça que suas declarações sejam registradas com precisão."
    ],
    documentos: [
      "Documentos relacionados ao caso, para apoiar a defesa"
    ],
    quandoProcurar: "Sempre que houver investigação ou processo criminal em andamento.",
    tags: ["silêncio", "presunção de inocência", "constituição", "defesa"]
  },
  {
    slug: "audiencia-de-custodia-para-que-serve",
    categoria: "penal",
    pergunta: "Para que serve a audiência de custódia?",
    resumo: "É a apresentação da pessoa presa a um juiz em até 24 horas, para verificar a legalidade da prisão.",
    explicacao: [
      "Na audiência de custódia, o juiz ouve a pessoa presa, na presença do Ministério Público e da defesa.",
      "O objetivo é checar se a prisão foi legal e necessária, e se houve maus-tratos ou tortura. Nessa audiência não se discute a tese de defesa nem o mérito da acusação."
    ],
    direitos: [
      "A pessoa tem direito a ser apresentada ao juiz em até 24 horas.",
      "Após a audiência, o juiz pode relaxar a prisão ilegal, conceder liberdade provisória com ou sem medidas cautelares (como comparecimento periódico em juízo) ou converter a prisão em preventiva, quando necessária."
    ],
    passos: [
      "Confirme com a defesa a data e o horário da audiência.",
      "Converse com o advogado antes da audiência.",
      "Informe à defesa eventuais sinais de maus-tratos."
    ],
    documentos: [
      "Documento de identidade",
      "Informações sobre residência, trabalho e família, se houver"
    ],
    quandoProcurar: "Sempre que houver prisão em flagrante ou prisão preventiva, para acompanhar a audiência.",
    tags: ["audiência de custódia", "prisão", "juiz", "liberdade"]
  },

  // ------------------------------------------------------------ FAMÍLIA
  {
    slug: "pensao-alimenticia-sem-divorcio",
    categoria: "familia",
    pergunta: "Posso pedir pensão alimentícia mesmo sem estar divorciado?",
    resumo: "Sim. O pedido de alimentos não depende do divórcio e pode ser feito a qualquer momento.",
    explicacao: [
      "A pensão alimentícia é o auxílio financeiro destinado a quem não consegue se sustentar sozinho. Ela não depende do divórcio: filhos, e em certos casos cônjuges e companheiros, podem pedi-la mesmo antes de qualquer separação formal.",
      "Em regra, o valor considera duas medidas: a necessidade de quem recebe e a possibilidade financeira de quem paga, sempre de forma proporcional."
    ],
    direitos: [
      "Filhos menores têm direito a alimentos, que incluem não só a alimentação, mas também moradia, saúde, educação, vestuário e lazer compatíveis com a condição familiar.",
      "É possível pedir alimentos provisórios no início do processo, para atender necessidades urgentes enquanto o caso é analisado."
    ],
    passos: [
      "Reúna informações sobre os gastos mensais da criança ou de quem precisa da pensão.",
      "Organize provas da renda do outro responsável, quando souber delas (holerites, contratos, extratos).",
      "Busque orientação para avaliar a melhor forma de ajuizar a ação, inclusive o pedido de valor provisório."
    ],
    documentos: [
      "Certidão de nascimento dos filhos ou documento que comprove o vínculo",
      "Documentos pessoais e comprovante de residência",
      "Comprovantes de despesas (escola, saúde, moradia, transporte)",
      "Informações sobre a renda do outro responsável"
    ],
    quandoProcurar: "Recomendável sempre que houver necessidade de valor urgente, dúvida sobre o cálculo ou conflito com o outro responsável.",
    tags: ["pensão", "alimentos", "filhos", "divórcio"]
  },
  {
    slug: "guarda-compartilhada",
    categoria: "familia",
    pergunta: "Como funciona a guarda compartilhada?",
    resumo: "Pais dividem responsabilidades e decisões sobre os filhos, mesmo vivendo em casas diferentes.",
    explicacao: [
      "Na guarda compartilhada, ambos os pais exercem igualmente os direitos e deveres em relação aos filhos. Decisões importantes, como escola, saúde e viagens, são tomadas em conjunto.",
      "A lei estabelece a guarda compartilhada como regra quando ambos os genitores estão aptos a exercê-la. Compartilhar a guarda não significa, necessariamente, dividir o tempo de moradia da criança de forma idêntica: o convívio é organizado conforme o melhor interesse dos filhos."
    ],
    direitos: [
      "Participação nas decisões sobre educação, saúde e rotina da criança.",
      "Convívio equilibrado com os filhos, respeitando a rotina e a segurança deles.",
      "Acesso direto às informações escolares e médicas."
    ],
    passos: [
      "Avalie se há acordo entre os responsáveis sobre a rotina e as decisões dos filhos.",
      "Registre o plano de convivência por escrito, ainda que informal, para evitar conflitos.",
      "Se não houver acordo, busque orientação para levar o tema ao Judiciário."
    ],
    documentos: [
      "Certidão de nascimento dos filhos",
      "Documentos pessoais dos responsáveis",
      "Comprovantes de residência e da rotina escolar e de saúde"
    ],
    quandoProcurar: "Quando há divergência sobre a rotina dos filhos, mudança de cidade ou recusa de um dos responsáveis em participar das decisões.",
    tags: ["guarda", "filhos", "convivência"]
  },
  {
    slug: "pai-nao-paga-pensao",
    categoria: "familia",
    pergunta: "O que acontece quando o responsável não paga a pensão?",
    resumo: "O atraso pode levar à cobrança judicial, com penhora de bens e, em certos casos, prisão civil.",
    explicacao: [
      "Quando a pensão fixada não é paga, o credor pode ingressar com a execução de alimentos. A lei prevê medidas como a penhora de bens e o desconto em folha de pagamento.",
      "Nas hipóteses previstas em lei, quando a dívida se refere às últimas prestações, pode ser pedida a prisão civil pelo prazo legal, que é cumprida em regime próprio e não substitui o pagamento da dívida."
    ],
    direitos: [
      "Cobrança judicial das prestações em atraso, com atualização dos valores.",
      "Possibilidade de desconto direto em folha de pagamento ou em rendimentos.",
      "Inclusão do débito em cadastros de inadimplentes, conforme o procedimento legal."
    ],
    passos: [
      "Reúna a decisão ou o acordo que fixou a pensão.",
      "Calcule o valor devido, mês a mês, com os comprovantes do que deixou de ser pago.",
      "Procure orientação para escolher o procedimento de cobrança mais adequado ao caso."
    ],
    documentos: [
      "Acordo homologado ou decisão que fixou a pensão",
      "Comprovantes de pagamentos feitos e demonstrativo das parcelas em atraso",
      "Documentos dos filhos e do responsável"
    ],
    quandoProcurar: "Logo após o primeiro atraso, para que a cobrança seja feita dentro do prazo e com a estratégia adequada.",
    tags: ["pensão", "inadimplência", "execução", "alimentos"]
  },
  {
    slug: "divorcio-consensual",
    categoria: "familia",
    pergunta: "Como funciona o divórcio consensual?",
    resumo: "Quando há acordo entre o casal, o divórcio pode ser rápido e menos desgastante.",
    explicacao: [
      "No divórcio consensual, as partes concordam com o fim do casamento e com os temas relacionados: partilha de bens, pensão, guarda e convivência com os filhos, quando houver.",
      "Sem filhos menores ou incapazes e com acordo completo, o divórcio pode ser feito por escritura pública em cartório, com a presença de advogado. Havendo filhos menores, o procedimento é judicial e o acordo precisa tratar da guarda, da convivência e dos alimentos."
    ],
    direitos: [
      "Não é preciso comprovar culpa de nenhum dos cônjuges.",
      "Possibilidade de definir a partilha de bens de forma consensual.",
      "Liberdade para acertar as condições do acordo, respeitados os direitos dos filhos."
    ],
    passos: [
      "Converse com o outro cônjuge e liste os bens e dívidas do casal.",
      "Defina os termos do acordo sobre filhos, pensão e partilha.",
      "Procure orientação para formalizar o divórcio no formato adequado à sua situação."
    ],
    documentos: [
      "Certidão de casamento atualizada",
      "Documentos pessoais de ambos os cônjuges",
      "Certidões de nascimento dos filhos, quando houver",
      "Relação de bens e dívidas e documentos que comprovem a propriedade"
    ],
    quandoProcurar: "Sempre que houver bens, filhos menores ou dúvidas sobre o acordo, para evitar prejuízos futuros.",
    tags: ["divórcio", "consensual", "partilha", "cartório"]
  },

  // ------------------------------------------------------------ CONSUMIDOR
  {
    slug: "negativacao-indevida",
    categoria: "consumidor",
    pergunta: "Meu nome foi negativado indevidamente, o que posso fazer?",
    resumo: "Você pode pedir a exclusão do registro e, em alguns casos, indenização por danos morais.",
    explicacao: [
      "Quando a dívida não existe, já foi paga ou foi incluída sem prévia notificação, a negativação é indevida. O Código de Defesa do Consumidor exige comunicação prévia antes da inscrição em cadastros de proteção ao crédito.",
      "Além da exclusão do nome, a cobrança de dívida indevida pode gerar a devolução de valores e a indenização por danos morais, conforme as circunstâncias do caso."
    ],
    direitos: [
      "Exclusão imediata do registro indevido.",
      "Devolução de valores cobrados indevidamente.",
      "Indenização por danos morais, quando comprovado o prejuízo."
    ],
    passos: [
      "Consulte seu nome nos órgãos de proteção ao crédito e guarde o comprovante.",
      "Solicite o cancelamento à empresa credora e registre protocolo.",
      "Conteste a inscrição pelos canais oficiais, como o site consumidor.gov.br."
    ],
    documentos: [
      "Comprovante da negativação (consulta ao cadastro)",
      "Contrato ou comprovante de pagamento, se houver",
      "Protocolos de atendimento e notificações recebidas",
      "Documento de identidade e CPF"
    ],
    quandoProcurar: "Se a empresa não retirar o registro após o contato ou se a negativação causou prejuízos relevantes.",
    tags: ["negativação", "nome sujo", "SPC", "Serasa", "danos morais"]
  },
  {
    slug: "cancelar-compra-internet",
    categoria: "consumidor",
    pergunta: "Posso cancelar uma compra feita pela internet?",
    resumo: "Em regra, sim: o Código de Defesa do Consumidor garante 7 dias para desistir de compras feitas à distância.",
    explicacao: [
      "Nas compras feitas fora do estabelecimento comercial, como pela internet ou por telefone, o consumidor pode desistir da compra no prazo de 7 dias a contar do recebimento do produto ou da contratação do serviço.",
      "Nesse caso, o valor pago deve ser devolvido de forma imediata e atualizada, inclusive o frete, quando cobrado."
    ],
    direitos: [
      "Direito de arrependimento no prazo de 7 dias.",
      "Devolução integral dos valores pagos, com atualização.",
      "Ressarcimento do frete, quando aplicável."
    ],
    passos: [
      "Comunique a desistência à loja pelo canal oficial, preferencialmente por escrito.",
      "Guarde o protocolo e devolva o produto, se a loja solicitar, conforme as instruções.",
      "Acompanhe o estorno ou a devolução do valor."
    ],
    documentos: [
      "Pedido de compra e comprovante de pagamento",
      "Nota fiscal e data de recebimento do produto",
      "Protocolo da comunicação de desistência"
    ],
    quandoProcurar: "Se a loja se recusar a devolver o valor ou exigir condições fora da lei.",
    tags: ["compra online", "arrependimento", "devolução", "7 dias"]
  },
  {
    slug: "cobranca-nao-reconhecida",
    categoria: "consumidor",
    pergunta: "Sou obrigado a pagar uma cobrança que não reconheço?",
    resumo: "Não. É preciso verificar a origem da dívida antes de pagar, e a cobrança indevida pode gerar devolução em dobro.",
    explicacao: [
      "Ninguém é obrigado a pagar uma dívida que não contratou ou que não reconhece. Antes de qualquer pagamento, é possível solicitar a comprovação da origem do débito.",
      "Quando a cobrança é indevida e o pagamento já foi feito, o Código de Defesa do Consumidor prevê a devolução em dobro do valor pago, salvo engano justificável."
    ],
    direitos: [
      "Solicitar o contrato e a comprovação da dívida.",
      "Contestar a cobrança perante a empresa e os órgãos de defesa do consumidor.",
      "Devolução em dobro de valores pagos indevidamente, nas hipóteses legais."
    ],
    passos: [
      "Peça por escrito a comprovação da dívida, com contrato e demonstrativo.",
      "Não efetue pagamento antes de verificar a origem da cobrança.",
      "Registre reclamação pelos canais oficiais e guarde os protocolos."
    ],
    documentos: [
      "Boletos, mensagens ou notificações de cobrança",
      "Extratos bancários ou comprovantes de pagamentos anteriores",
      "Protocolos de contestação"
    ],
    quandoProcurar: "Se a cobrança continuar após a contestação, se houver inscrição em cadastros ou se houver golpe ou fraude envolvida.",
    tags: ["cobrança", "dívida", "golpe", "devolução em dobro"]
  },
  {
    slug: "bancos-cobrar-tarifas",
    categoria: "consumidor",
    pergunta: "O banco pode cobrar tarifas sem minha autorização?",
    resumo: "Não. As tarifas devem corresponder a serviços efetivamente contratados e informados previamente.",
    explicacao: [
      "As instituições financeiras só podem cobrar tarifas por serviços contratados, com informação prévia e clara. A regulamentação do Banco Central limita as tarifas a determinados serviços essenciais, como a conta básica e alguns serviços de uso frequente.",
      "Cobranças sem contratação ou sem comunicação podem ser contestadas e, havendo prejuízo, podem gerar a devolução dos valores."
    ],
    direitos: [
      "Informação clara sobre as tarifas antes da cobrança.",
      "Cancelamento de serviços não contratados e estorno dos valores.",
      "Reclamação perante o banco, a Ouvidoria e o Banco Central."
    ],
    passos: [
      "Confira o extrato e identifique as tarifas cobradas.",
      "Solicite à instituição a justificativa e a comprovação da contratação.",
      "Registre a contestação e peça o estorno dos valores indevidos."
    ],
    documentos: [
      "Extratos bancários dos últimos meses",
      "Contrato ou proposta do serviço, quando houver",
      "Protocolos de reclamação e respostas do banco"
    ],
    quandoProcurar: "Se o banco não estornar os valores após a reclamação ou se houver descontos recorrentes sem autorização.",
    tags: ["banco", "tarifas", "conta corrente", "estorno"]
  },

  // ------------------------------------------------------------ PREVIDENCIÁRIO
  {
    slug: "bpc-loas",
    categoria: "previdenciario",
    pergunta: "Quem tem direito ao BPC/LOAS?",
    resumo: "O benefício assistencial é destinado a pessoas idosas ou com deficiência em situação de vulnerabilidade, conforme critérios legais.",
    explicacao: [
      "O BPC/LOAS é um benefício assistencial de um salário mínimo, pago pelo INSS a pessoas idosas, com 65 anos ou mais, e a pessoas com deficiência, em situação de vulnerabilidade social. Não exige contribuição prévia ao INSS.",
      "A legislação fixa critérios de renda familiar por pessoa, e a análise também considera a composição da família e as condições de vida. Cada caso é verificado individualmente."
    ],
    direitos: [
      "Pagamento mensal de um salário mínimo, quando reconhecido.",
      "Possibilidade de recurso em caso de indeferimento.",
      "Revisão do benefício quando houver alteração das condições."
    ],
    passos: [
      "Verifique a inscrição no Cadastro Único (CadÚnico) da família.",
      "Reúna laudos médicos, quando a solicitação for por deficiência.",
      "Faça o requerimento pelo Meu INSS ou pela Central 135 e guarde o protocolo."
    ],
    documentos: [
      "Documentos pessoais de todos os membros da família",
      "Comprovante de renda e de residência",
      "Número do NIS e inscrição no CadÚnico",
      "Laudos e exames médicos, quando aplicável"
    ],
    quandoProcurar: "Se o pedido for negado, se a renda estiver próxima do limite ou se for necessário recorrer.",
    tags: ["BPC", "LOAS", "assistencial", "deficiência", "idoso", "INSS"]
  },
  {
    slug: "como-funciona-aposentadoria",
    categoria: "previdenciario",
    pergunta: "Como funciona a aposentadoria?",
    resumo: "As regras dependem da data de filiação ao INSS, da idade, do tempo de contribuição e das regras de transição.",
    explicacao: [
      "A aposentadoria exige, em regra, idade mínima e tempo de contribuição, além da carência, que é o número mínimo de contribuições. Após a Emenda Constitucional 103/2019, as regras mudaram e passaram a prever transições para quem já contribuía.",
      "Há modalidades diferentes, como aposentadoria por idade, por tempo de contribuição, especial e para pessoa com deficiência. Por isso, o melhor caminho depende do histórico contributivo de cada pessoa."
    ],
    direitos: [
      "Direito ao benefício quando cumpridos os requisitos de cada regra.",
      "Possibilidade de comparar regras e escolher a mais vantajosa, quando houver mais de uma.",
      "Revisão de valores e de tempo de contribuição, quando houver erros."
    ],
    passos: [
      "Consulte seu extrato previdenciário (CNIS) no Meu INSS.",
      "Confira se todos os vínculos e contribuições estão registrados.",
      "Faça uma simulação com orientação antes de dar entrada no pedido."
    ],
    documentos: [
      "Documento de identidade e CPF",
      "Carteira de trabalho (CTPS) e contratos de trabalho",
      "Carnês ou comprovantes de contribuição, se houver",
      "Extrato previdenciário (CNIS)"
    ],
    quandoProcurar: "Antes de dar entrada, para evitar perda de tempo de contribuição ou escolha de regra menos vantajosa.",
    tags: ["aposentadoria", "INSS", "contribuição", "reforma da previdência"]
  },
  {
    slug: "receber-beneficio-sem-trabalhar",
    categoria: "previdenciario",
    pergunta: "Posso receber benefício mesmo sem estar trabalhando?",
    resumo: "Depende do tipo de benefício. Alguns exigem incapacidade comprovada; outros, apenas o cumprimento de requisitos de idade e contribuição.",
    explicacao: [
      "Aposentadorias programadas, por idade ou tempo de contribuição, não exigem que a pessoa deixe de trabalhar. Já os auxílios por incapacidade exigem a comprovação de que a pessoa não pode exercer sua atividade habitual.",
      "O BPC/LOAS e a pensão por morte têm requisitos próprios e não dependem de estar trabalhando ou não, mas sim das condições de renda, dependência e vínculo previdenciário."
    ],
    direitos: [
      "Acesso aos benefícios para os quais a pessoa cumpre os requisitos legais.",
      "Possibilidade de recurso administrativo ou judicial em caso de negativa."
    ],
    passos: [
      "Identifique qual benefício se aplica à sua situação.",
      "Verifique seus vínculos e contribuições no Meu INSS.",
      "Reúna documentos médicos ou de renda, conforme o benefício."
    ],
    documentos: [
      "Documento de identidade e CPF",
      "Laudos e atestados médicos, quando houver incapacidade",
      "Comprovantes de renda e de vínculo"
    ],
    quandoProcurar: "Se o INSS negar o pedido, se houver perícia médica contestada ou se a situação de saúde impedir o trabalho.",
    tags: ["benefício", "auxílio", "incapacidade", "aposentadoria"]
  },
  {
    slug: "consultar-beneficio-inss",
    categoria: "previdenciario",
    pergunta: "Como consultar meu benefício do INSS?",
    resumo: "Pelo aplicativo ou site Meu INSS, com login gov.br, ou pela Central 135.",
    explicacao: [
      "A consulta do benefício pode ser feita de forma online pelo aplicativo Meu INSS ou pelo site meu.inss.gov.br, com login na conta gov.br. Pelo sistema, é possível ver o andamento do pedido, o extrato de pagamentos e os dados do benefício.",
      "Também é possível consultar pela Central 135, em atendimento telefônico."
    ],
    direitos: [
      "Acesso às informações do próprio benefício.",
      "Acesso ao extrato de pagamentos e ao histórico de contribuições."
    ],
    passos: [
      "Crie ou acesse sua conta gov.br com nível adequado de segurança.",
      "Entre no Meu INSS e procure a opção de consulta de benefícios.",
      "Anote o número do protocolo, caso precise acompanhar um pedido."
    ],
    documentos: [
      "Número do benefício ou protocolo do pedido",
      "Documento de identidade e CPF"
    ],
    quandoProcurar: "Se o pedido estiver parado por muito tempo, se houver exigência não cumprida ou se o benefício for suspenso sem explicação.",
    tags: ["INSS", "Meu INSS", "consulta", "benefício"]
  },

  // ------------------------------------------------------------ CIVIL
  {
    slug: "indenizacao-danos-morais",
    categoria: "civil",
    pergunta: "Como funciona um pedido de indenização por danos morais?",
    resumo: "O dano moral atinge a dignidade e os direitos da personalidade, e seu valor é fixado com base nas circunstâncias do caso.",
    explicacao: [
      "Dano moral é a lesão a direitos da personalidade, como honra, imagem e dignidade. Não precisa ser comprovado por um prejuízo financeiro, mas é necessário demonstrar a situação que causou o abalo.",
      "O valor da indenização é fixado pelo juiz, com base nas circunstâncias do caso, na gravidade do dano e nos parâmetros da jurisprudência. O prazo para pedir a reparação civil é, em regra, de três anos."
    ],
    direitos: [
      "Reparação por ofensa à honra, imagem ou dignidade.",
      "Indenização pelos prejuízos materiais que tenham decorrido do mesmo fato.",
      "Possibilidade de pedido de tutela de urgência para cessar a ofensa."
    ],
    passos: [
      "Reúna provas do fato: prints, documentos, e-mails e testemunhas.",
      "Registre o ocorrido por escrito e, quando cabível, faça boletim de ocorrência.",
      "Busque orientação para avaliar o pedido e o prazo aplicável."
    ],
    documentos: [
      "Provas do fato (prints, documentos, e-mails, gravações lícitas)",
      "Laudos ou atestados, quando houver abalo à saúde",
      "Testemunhas, quando houver"
    ],
    quandoProcurar: "Logo após o ocorrido, para preservar provas e respeitar o prazo prescricional.",
    tags: ["danos morais", "indenização", "responsabilidade civil"]
  },
  {
    slug: "contrato-verbal",
    categoria: "civil",
    pergunta: "Um contrato verbal tem validade?",
    resumo: "Em regra, sim. O maior desafio é provar o que foi combinado, por isso o ideal é formalizar por escrito.",
    explicacao: [
      "Em regra, o contrato não exige forma específica e pode ser verbal, salvo quando a lei exigir escritura ou documento formal, como na compra de imóveis.",
      "O problema prático está na prova. Sem documento, o conteúdo do acordo pode ser demonstrado por mensagens, testemunhas, pagamentos e outros meios admitidos."
    ],
    direitos: [
      "Cumprimento do que foi acordado pelas partes.",
      "Possibilidade de cobrar a obrigação assumida, desde que haja meios de prova."
    ],
    passos: [
      "Guarde mensagens, comprovantes de pagamento e recibos.",
      "Formalize por escrito, mesmo que de forma simples, os principais termos do acordo.",
      "Em caso de descumprimento, notifique a outra parte por escrito."
    ],
    documentos: [
      "Mensagens, e-mails e propostas",
      "Comprovantes de pagamento e recibos",
      "Testemunhas do acordo"
    ],
    quandoProcurar: "Quando o valor for relevante ou quando a outra parte negar o acordo.",
    tags: ["contrato", "verbal", "prova", "obrigação"]
  },
  {
    slug: "produto-com-defeito-prazo",
    categoria: "civil",
    pergunta: "Qual é o prazo para reclamar de um produto com defeito?",
    resumo: "O Código de Defesa do Consumidor fixa prazos para reclamar de vícios: 30 dias para produtos não duráveis e 90 dias para duráveis.",
    explicacao: [
      "Para vícios aparentes ou de fácil constatação, o consumidor tem 30 dias, para produtos e serviços não duráveis, e 90 dias, para duráveis. O prazo começa após a entrega do produto ou a conclusão do serviço.",
      "Em regra, o fornecedor tem até 30 dias para sanar o vício. Não sendo sanado, o consumidor pode pedir a troca do produto, a devolução do valor ou o abatimento proporcional do preço."
    ],
    direitos: [
      "Conserto, troca do produto ou devolução do valor pago.",
      "Abatimento proporcional do preço, quando cabível."
    ],
    passos: [
      "Registre o defeito por escrito e guarde a nota fiscal.",
      "Solicite o conserto ou a troca dentro do prazo.",
      "Anote os protocolos e prazos de atendimento."
    ],
    documentos: [
      "Nota fiscal ou comprovante de compra",
      "Termo de garantia",
      "Protocolos de atendimento e fotos do defeito"
    ],
    quandoProcurar: "Se o fornecedor não resolver o problema no prazo ou se houver recusa de troca ou reembolso.",
    tags: ["produto", "defeito", "vício", "garantia", "prazo"]
  },

  // ------------------------------------------------------------ IMOBILIÁRIO
  {
    slug: "despejo-falta-pagamento",
    categoria: "imobiliario",
    pergunta: "Como funciona o despejo por falta de pagamento?",
    resumo: "É a ação judicial para retomada do imóvel alugado quando o inquilino deixa de pagar, com regras específicas da Lei do Inquilinato.",
    explicacao: [
      "Quando o locatário deixa de pagar aluguel e encargos, o locador pode buscar a retomada do imóvel por meio de ação de despejo. A Lei do Inquilinato prevê procedimentos, prazos e hipóteses em que a desocupação pode ser solicitada em caráter liminar.",
      "Muitas vezes, a negociação ou a notificação prévia resolvem a questão antes da ação judicial. O contrato e as garantias locatícias são elementos centrais do caso."
    ],
    direitos: [
      "Retomada do imóvel nas hipóteses previstas em lei.",
      "Cobrança dos aluguéis e encargos em atraso.",
      "Possibilidade de acordo entre as partes para pagamento parcelado."
    ],
    passos: [
      "Reúna o contrato de locação e o demonstrativo dos pagamentos em atraso.",
      "Envie notificação formal ao locatário, preferencialmente com comprovação de recebimento.",
      "Avalie a possibilidade de acordo antes de ajuizar a ação."
    ],
    documentos: [
      "Contrato de locação e aditivos",
      "Comprovantes de pagamento e demonstrativo do débito",
      "Documentos das garantias locatícias (fiança, caução ou seguro)"
    ],
    quandoProcurar: "Assim que houver atraso, para que a cobrança e a eventual ação sejam conduzidas com a estratégia adequada.",
    tags: ["despejo", "aluguel", "locação", "inquilino", "locador"]
  },
  {
    slug: "usucapiao",
    categoria: "imobiliario",
    pergunta: "O que é usucapião e quais são os requisitos?",
    resumo: "É a aquisição da propriedade pela posse prolongada, mansa e contínua, nas condições previstas em lei.",
    explicacao: [
      "A usucapião permite que quem possui um imóvel de forma contínua, pacífica e com ânimo de dono, pelo tempo previsto em lei, adquira a propriedade. Existem modalidades diferentes, como a ordinária, a extraordinária, a especial urbana e a familiar, cada uma com prazos e requisitos próprios.",
      "O procedimento pode ser judicial ou extrajudicial, conforme as características do imóvel e da posse."
    ],
    direitos: [
      "Reconhecimento da propriedade após o cumprimento dos requisitos legais.",
      "Regularização do imóvel no registro de imóveis."
    ],
    passos: [
      "Reúna provas da posse ao longo do tempo: contas de consumo, IPTU e testemunhas.",
      "Levante a matrícula do imóvel e verifique se há restrições ou dívidas.",
      "Avalie a modalidade de usucapião mais adequada ao caso."
    ],
    documentos: [
      "Documentos pessoais e comprovante de residência",
      "Matrícula atualizada do imóvel, quando houver",
      "Contas de consumo, IPTU e outros comprovantes de posse",
      "Planta e memorial descritivo, quando exigidos"
    ],
    quandoProcurar: "Antes de iniciar o procedimento, para verificar se a posse atende aos requisitos e se a modalidade é a mais adequada.",
    tags: ["usucapião", "posse", "regularização", "imóvel"]
  },
  {
    slug: "compra-e-venda-imovel-cuidados",
    categoria: "imobiliario",
    pergunta: "Quais cuidados ter na compra e venda de um imóvel?",
    resumo: "Verificar a matrícula, as certidões e a documentação é o que evita problemas futuros.",
    explicacao: [
      "Antes de fechar negócio, é importante verificar a matrícula atualizada no cartório de registro de imóveis, que indica o proprietário e eventuais ônus, como hipotecas, penhoras e restrições.",
      "Também devem ser conferidos IPTU, condomínio e certidões dos vendedores. A transferência do imóvel é formalizada por escritura pública e registro, e há tributos envolvidos, como o ITBI."
    ],
    direitos: [
      "Receber o imóvel livre de ônus não informados.",
      "Ter o contrato redigido com clareza sobre preço, prazos e condições de pagamento.",
      "Registrar a propriedade no cartório competente."
    ],
    passos: [
      "Solicite a matrícula atualizada e certidões dos vendedores.",
      "Confira débitos de IPTU e condomínio.",
      "Revise o contrato de promessa e a escritura antes da assinatura."
    ],
    documentos: [
      "Matrícula atualizada do imóvel",
      "Certidões negativas dos vendedores",
      "Comprovantes de quitação de IPTU e condomínio",
      "Documentos pessoais de compradores e vendedores"
    ],
    quandoProcurar: "Antes de assinar qualquer contrato ou pagar sinal, para evitar negócios com pendências ocultas.",
    tags: ["compra", "venda", "escritura", "matrícula", "ITBI"]
  }
];
