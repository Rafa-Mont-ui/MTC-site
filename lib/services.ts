export type ServiceIcon =
  | "coil"
  | "gauge"
  | "wrench"
  | "balance"
  | "dc"
  | "pump"
  | "bobbin"
  | "panel";

export type Service = {
  slug: string;
  icon: ServiceIcon;
  code: string;
  title: string;
  short: string;
  lead: string;
  tags: string[];
  symptoms: string[];
  steps: { title: string; text: string }[];
  included: string[];
  faq: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "rebobinagem-de-motores",
    icon: "coil",
    code: "SRV-01",
    title: "Rebobinagem de motores",
    short:
      "Enrolamento novo do estator com fio de cobre esmaltado, isolação classe F ou H e impregnação em verniz.",
    lead:
      "Quando o enrolamento queima, refazemos a bobinagem do estator com os dados originais do fabricante, cobre esmaltado de procedência e cura do verniz em estufa — o motor volta a trabalhar com o rendimento de projeto.",
    tags: ["Monofásico", "Trifásico", "Alta tensão sob consulta"],
    symptoms: [
      "Motor queimado, com cheiro de verniz ou isolação queimada",
      "Disjuntor ou relé térmico desarmando logo na partida",
      "Aquecimento acima do normal mesmo com carga nominal",
      "Resistência de isolamento baixa no teste com megôhmetro",
      "Zumbido forte com o eixo travado (falta de fase)",
    ],
    steps: [
      {
        title: "Registro dos dados de bobinagem",
        text: "Antes de remover o enrolamento, anotamos número de espiras, bitola do fio, passo, ligação e número de polos.",
      },
      {
        title: "Remoção controlada do enrolamento",
        text: "Retiramos as bobinas antigas com controle de temperatura para não danificar o pacote de chapas do estator.",
      },
      {
        title: "Teste do núcleo e limpeza das ranhuras",
        text: "Verificamos pontos quentes no núcleo, limpamos as ranhuras e aplicamos nova isolação de fundo de ranhura.",
      },
      {
        title: "Bobinagem e ligação",
        text: "Bobinas novas em cobre esmaltado, fechamento conforme o esquema original e amarração das cabeças de bobina.",
      },
      {
        title: "Impregnação e cura",
        text: "Imersão em verniz isolante e cura em estufa: proteção contra umidade, vibração e aquecimento.",
      },
      {
        title: "Ensaios finais",
        text: "Resistência ôhmica por fase, isolamento, surge test e teste em vazio com medição de corrente.",
      },
    ],
    included: [
      "Laudo de entrada com fotos e causa provável da queima",
      "Troca de rolamentos quando necessária",
      "Limpeza, pintura e identificação do motor",
      "Relatório de ensaios e termo de garantia",
    ],
    faq: [
      {
        q: "O motor perde rendimento depois de rebobinado?",
        a: "Não, quando o reparo segue boas práticas como as da IEC 60034-23: mesmos dados de bobinagem, temperatura controlada na remoção do enrolamento antigo e teste de perdas no núcleo. Assim o rendimento fica praticamente igual ao original.",
      },
      {
        q: "Vale mais a pena rebobinar ou trocar o motor?",
        a: "Depende da potência, do estado do núcleo e do custo da parada. No laudo apresentamos as duas opções com valores. Em motores pequenos e antigos, trocar por um modelo de alto rendimento pode compensar.",
      },
    ],
  },
  {
    slug: "manutencao-preventiva-e-preditiva",
    icon: "gauge",
    code: "SRV-02",
    title: "Manutenção preventiva e preditiva",
    short:
      "Plano de inspeções com análise de vibração, termografia e medição de isolamento para evitar paradas.",
    lead:
      "Parada não programada custa caro. Montamos um plano de manutenção para o seu parque de motores com inspeções periódicas, histórico de medições e alertas antes que a falha aconteça.",
    tags: ["Contrato mensal", "Visita técnica", "Relatório por motor"],
    symptoms: [
      "Motores críticos sem histórico de manutenção",
      "Paradas de linha recorrentes por falha elétrica ou mecânica",
      "Rolamentos trocados com frequência acima do normal",
      "Ruído, vibração ou temperatura aumentando aos poucos",
    ],
    steps: [
      {
        title: "Levantamento do parque",
        text: "Cadastramos cada motor (placa, aplicação, criticidade) e definimos a frequência das inspeções.",
      },
      {
        title: "Medições em campo",
        text: "Análise de vibração, termografia, corrente por fase e resistência de isolamento com o motor em operação ou parado.",
      },
      {
        title: "Lubrificação e ajustes",
        text: "Relubrificação de rolamentos, reaperto de conexões, limpeza de aletas e verificação de alinhamento.",
      },
      {
        title: "Relatório e tendências",
        text: "Cada visita gera um relatório com fotos, medições e a evolução de cada motor ao longo do tempo.",
      },
    ],
    included: [
      "Cronograma de inspeções por criticidade",
      "Relatório técnico com fotos a cada visita",
      "Prioridade de atendimento em emergências",
      "Indicação antecipada de motores reserva",
    ],
    faq: [
      {
        q: "Qual a diferença entre preventiva e preditiva?",
        a: "A preventiva segue um calendário (lubrificação, limpeza, reaperto). A preditiva acompanha medições como vibração e temperatura para intervir só quando os dados mostram desgaste. As duas juntas reduzem paradas e custo.",
      },
      {
        q: "Atendem empresas com poucos motores?",
        a: "Sim. O plano é dimensionado pelo número e pela criticidade dos equipamentos, de um condomínio com bombas de recalque a uma planta industrial.",
      },
    ],
  },
  {
    slug: "conserto-e-recuperacao",
    icon: "wrench",
    code: "SRV-03",
    title: "Conserto e recuperação mecânica",
    short:
      "Recuperação de eixos, alojamentos de rolamento, tampas e carcaças com usinagem e metalização.",
    lead:
      "Nem toda falha é elétrica. Eixos empenados ou desgastados, alojamentos ovalizados e tampas trincadas são recuperados em oficina, com usinagem de precisão, sem precisar trocar o motor inteiro.",
    tags: ["Usinagem", "Metalização", "Troca de rolamentos"],
    symptoms: [
      "Ruído metálico ou vibração vindo dos rolamentos",
      "Folga no eixo ou rolamento girando no alojamento",
      "Eixo empenado, com desgaste na ponta ou no rasgo de chaveta",
      "Tampa trincada ou carcaça danificada",
    ],
    steps: [
      {
        title: "Desmontagem e metrologia",
        text: "Medimos eixo, alojamentos e encaixes e comparamos com as tolerâncias do fabricante.",
      },
      {
        title: "Recuperação",
        text: "Metalização, embuchamento ou usinagem para devolver as medidas originais às peças desgastadas.",
      },
      {
        title: "Montagem com rolamentos novos",
        text: "Rolamentos de marcas reconhecidas, montados com aquecedor indutivo e graxa adequada à rotação.",
      },
      {
        title: "Teste de vibração",
        text: "Teste em bancada com medição de vibração e temperatura dos mancais antes da entrega.",
      },
    ],
    included: [
      "Laudo dimensional com fotos",
      "Rolamentos e vedações novos",
      "Teste em bancada com vibração",
      "Garantia por escrito",
    ],
    faq: [
      {
        q: "Vocês fabricam eixos novos?",
        a: "Sim. Quando a recuperação não é viável, usinamos um eixo novo a partir da amostra ou do desenho, no material adequado à aplicação.",
      },
    ],
  },
  {
    slug: "balanceamento-dinamico",
    icon: "balance",
    code: "SRV-04",
    title: "Balanceamento dinâmico",
    short:
      "Balanceamento de rotores, ventoinhas e polias em máquina, dentro das tolerâncias da norma ISO 21940-11.",
    lead:
      "Desbalanceamento gera vibração, desgasta rolamentos e afrouxa a máquina. Fazemos o balanceamento dinâmico de rotores e componentes girantes em dois planos, com relatório de vibração residual.",
    tags: ["Dois planos", "Relatório de vibração", "ISO 21940-11"],
    symptoms: [
      "Vibração que aumenta com a rotação",
      "Rolamentos com vida útil curta",
      "Rotor substituído ou recuperado sem balanceamento",
      "Ventiladores e exaustores com ruído e trepidação",
    ],
    steps: [
      {
        title: "Medição inicial",
        text: "O rotor é montado na balanceadora e medimos o desbalanceamento residual em cada plano.",
      },
      {
        title: "Correção",
        text: "Adição ou remoção de massa nos pontos calculados até atingir o grau de qualidade especificado.",
      },
      {
        title: "Relatório",
        text: "Entregamos o relatório com os valores antes e depois e o grau de balanceamento alcançado.",
      },
    ],
    included: [
      "Balanceamento em dois planos",
      "Relatório antes e depois",
      "Grau de qualidade conforme a aplicação",
    ],
    faq: [
      {
        q: "Qual grau de balanceamento vocês aplicam?",
        a: "Seguimos a ISO 21940-11. Em motores elétricos comuns o grau mais usado é o G2.5; ventiladores e outras aplicações podem pedir graus diferentes, definidos no orçamento.",
      },
    ],
  },
  {
    slug: "motores-cc-e-servomotores",
    icon: "dc",
    code: "SRV-05",
    title: "Motores CC e servomotores",
    short:
      "Armadura, campo, comutador e escovas de motores de corrente contínua; servomotores com encoder e freio.",
    lead:
      "Motores de corrente contínua e servomotores pedem cuidado específico: torneamento do comutador, rebaixamento de mica, troca de escovas e alinhamento de encoder. Recuperamos o conjunto completo.",
    tags: ["Corrente contínua", "Servomotores", "Motofreios"],
    symptoms: [
      "Faiscamento excessivo no comutador",
      "Escovas se desgastando rápido ou de forma irregular",
      "Perda de torque ou velocidade instável",
      "Erro de encoder ou freio do servomotor travando",
    ],
    steps: [
      {
        title: "Diagnóstico de armadura e campo",
        text: "Teste de barras (growler), isolamento de armadura e campos, e inspeção do comutador.",
      },
      {
        title: "Recuperação do comutador",
        text: "Torneamento, rebaixamento de mica e acabamento para o contato correto das escovas.",
      },
      {
        title: "Escovas e porta-escovas",
        text: "Escovas no grau certo para a aplicação e ajuste da pressão das molas.",
      },
      {
        title: "Encoder e freio",
        text: "Em servomotores, verificamos encoder ou resolver, o freio e o alinhamento antes do teste final.",
      },
    ],
    included: [
      "Rebobinagem de armadura e campos quando necessária",
      "Escovas e rolamentos novos",
      "Teste em bancada com carga",
    ],
    faq: [
      {
        q: "Vocês atendem motores CC de máquinas antigas?",
        a: "Sim. Muitos equipamentos industriais antigos usam motores CC sem peça de reposição; recuperamos armadura, campos e comutador para mantê-los em operação.",
      },
    ],
  },
  {
    slug: "bombas-e-motobombas",
    icon: "pump",
    code: "SRV-06",
    title: "Bombas e motobombas",
    short:
      "Centrífugas, submersíveis, de drenagem e de recalque predial: selo mecânico, rotor e motor.",
    lead:
      "Da bomba de recalque do condomínio à motobomba de irrigação, recuperamos a parte hidráulica e a elétrica: selo mecânico, rotor, vedação, rolamentos e, se preciso, a rebobinagem do motor.",
    tags: ["Submersíveis", "Centrífugas", "Recalque predial"],
    symptoms: [
      "Bomba vazando pelo selo mecânico",
      "Vazão ou pressão abaixo do normal",
      "Motor da bomba aquecendo ou desarmando",
      "Bomba submersível com isolamento baixo",
    ],
    steps: [
      {
        title: "Inspeção hidráulica e elétrica",
        text: "Avaliamos rotor, voluta, selo e o motor com teste de isolamento.",
      },
      {
        title: "Troca de componentes",
        text: "Selo mecânico, vedações, rolamentos e rotor, com peças compatíveis com o fluido bombeado.",
      },
      {
        title: "Teste de estanqueidade e funcionamento",
        text: "Teste de vedação e de funcionamento com medição de corrente antes da entrega.",
      },
    ],
    included: [
      "Selo mecânico e vedações novos",
      "Teste de isolamento do motor",
      "Teste de funcionamento",
    ],
    faq: [
      {
        q: "Fazem a retirada e a instalação da bomba?",
        a: "Sim, para bombas prediais e de superfície fazemos a retirada, o transporte e a reinstalação. Para bombas de poço profundo, consulte disponibilidade.",
      },
    ],
  },
  {
    slug: "fabricacao-de-bobinas",
    icon: "bobbin",
    code: "SRV-07",
    title: "Fabricação de bobinas",
    short:
      "Bobinas sob medida para motores, transformadores de comando, eletroímãs, freios e solenoides.",
    lead:
      "Fabricamos bobinas a partir da amostra ou do desenho técnico: bobinas de motor, transformadores de comando, eletroímãs, freios eletromagnéticos, contatores e solenoides — com núcleo de ferro ou ao ar.",
    tags: ["Sob amostra", "Sob desenho", "Pequenos lotes"],
    symptoms: [
      "Bobina queimada sem reposição no mercado",
      "Eletroímã ou freio eletromagnético sem força",
      "Transformador de comando aberto ou em curto",
      "Necessidade de um lote pequeno de bobinas especiais",
    ],
    steps: [
      {
        title: "Levantamento técnico",
        text: "A partir da amostra medimos resistência, espiras, bitola e dimensões do carretel ou do núcleo.",
      },
      {
        title: "Enrolamento",
        text: "Bobinamento em máquina com contador de espiras e fio esmaltado na classe térmica adequada.",
      },
      {
        title: "Isolação e acabamento",
        text: "Isolação, impregnação em verniz ou encapsulamento e terminais conforme a aplicação.",
      },
      {
        title: "Teste elétrico",
        text: "Resistência ôhmica, isolamento e teste funcional na tensão de trabalho.",
      },
    ],
    included: [
      "Peça única ou lote",
      "Relatório de medições",
      "Garantia por escrito",
    ],
    faq: [
      {
        q: "Preciso enviar a bobina antiga?",
        a: "É o ideal: com a amostra levantamos todos os dados. Sem ela, conseguimos fabricar a partir de desenho técnico ou das especificações do equipamento.",
      },
    ],
  },
  {
    slug: "paineis-e-acionamentos",
    icon: "panel",
    code: "SRV-08",
    title: "Painéis e acionamentos",
    short:
      "Quadros de comando, partidas estrela-triângulo e soft-starter, inversores de frequência e comissionamento.",
    lead:
      "O motor certo com o acionamento errado queima de novo. Projetamos, montamos e fazemos a manutenção de quadros de comando e acionamentos, seguindo as exigências de segurança da NR-10.",
    tags: ["Inversor de frequência", "Soft-starter", "NR-10"],
    symptoms: [
      "Partida direta derrubando a rede ou desarmando disjuntores",
      "Quadro sem proteção adequada para o motor",
      "Necessidade de controlar velocidade e economizar energia",
      "Painel antigo, sem diagrama ou com aquecimento",
    ],
    steps: [
      {
        title: "Levantamento de carga",
        text: "Analisamos motor, aplicação e rede para definir o tipo de partida e as proteções.",
      },
      {
        title: "Projeto e montagem",
        text: "Diagrama elétrico, dimensionamento de componentes e montagem identificada.",
      },
      {
        title: "Instalação e parametrização",
        text: "Instalação em campo, parametrização de inversores e soft-starters e testes com carga.",
      },
      {
        title: "Documentação",
        text: "Entrega com diagrama atualizado, lista de componentes e orientações de operação.",
      },
    ],
    included: [
      "Diagrama elétrico atualizado",
      "Componentes de fabricantes reconhecidos",
      "Comissionamento em campo",
    ],
    faq: [
      {
        q: "Vale a pena instalar inversor de frequência?",
        a: "Em bombas, ventiladores e exaustores que não precisam de vazão máxima o tempo todo, o inversor costuma reduzir bastante o consumo de energia, além de suavizar a partida.",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
