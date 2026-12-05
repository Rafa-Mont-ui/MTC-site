/** Conteúdo da página inicial. Itens marcados com PLACEHOLDER precisam de dados reais. */

export const motorTypes = [
  "Motores trifásicos",
  "Monofásicos",
  "Corrente contínua",
  "Servomotores",
  "Motofreios",
  "Motorredutores",
  "Motobombas",
  "Geradores",
  "Bombas submersíveis",
];

/** Etapas da seção "Anatomia do motor" (sincronizadas com o modelo 3D). */
export const anatomy = [
  {
    part: "Carcaça e tampas",
    code: "01",
    text: "Inspeção de trincas, recuperação de tampas e alojamentos, limpeza das aletas e pintura.",
    service: "Recuperação mecânica",
    href: "/servicos/conserto-e-recuperacao",
  },
  {
    part: "Estator e bobinagem",
    code: "02",
    text: "O coração elétrico do motor. Rebobinamos com cobre esmaltado, isolação classe F/H e verniz curado em estufa.",
    service: "Rebobinagem",
    href: "/servicos/rebobinagem-de-motores",
  },
  {
    part: "Rotor e eixo",
    code: "03",
    text: "Teste de barras, recuperação de eixo e balanceamento dinâmico para acabar com a vibração.",
    service: "Balanceamento dinâmico",
    href: "/servicos/balanceamento-dinamico",
  },
  {
    part: "Rolamentos e ventilação",
    code: "04",
    text: "Rolamentos novos montados com aquecedor indutivo, graxa certa para a rotação e ventoinha conferida.",
    service: "Manutenção preventiva",
    href: "/servicos/manutencao-preventiva-e-preditiva",
  },
];

export const processSteps = [
  {
    title: "Coleta ou recebimento",
    text: "Buscamos o equipamento na sua empresa ou você traz até a oficina. Cada motor recebe uma etiqueta de rastreio.",
  },
  {
    title: "Diagnóstico técnico",
    text: "Testes de isolamento, resistência ôhmica, surge test e inspeção mecânica para achar a causa real da falha, não só o sintoma.",
  },
  {
    title: "Laudo com fotos e orçamento",
    text: "Você recebe o laudo com fotos, a causa provável, a solução recomendada, o prazo e o valor antes de qualquer serviço.",
  },
  {
    title: "Execução",
    text: "Rebobinagem, recuperação mecânica ou troca de componentes, com materiais de procedência e rastreabilidade.",
  },
  {
    title: "Ensaios em bancada",
    text: "Corrente em vazio, vibração, temperatura e sentido de rotação conferidos antes de liberar o motor.",
  },
  {
    title: "Entrega com garantia",
    text: "Motor limpo, pintado e identificado, entregue com relatório de serviço e termo de garantia por escrito.",
  },
];

// PLACEHOLDER — substituir pelos números reais da empresa
export const stats = [
  { value: 500, prefix: "até ", suffix: " cv", label: "Motores a partir de 0,25 cv" },
  { value: 24, prefix: "até ", suffix: " h", label: "Para o diagnóstico inicial" },
  { value: 6, prefix: "", suffix: " meses", label: "De garantia por escrito" },
  { value: 5000, prefix: "+", suffix: "", label: "Motores recuperados" },
];

export const segments = [
  {
    icon: "factory",
    title: "Indústria",
    text: "Linhas de produção, esteiras, compressores, exaustores e máquinas operatrizes.",
  },
  {
    icon: "tractor",
    title: "Agronegócio",
    text: "Irrigação, secadores, silos, moinhos e motobombas de captação.",
  },
  {
    icon: "droplets",
    title: "Saneamento e água",
    text: "Bombas de recalque, poços, estações elevatórias e tratamento.",
  },
  {
    icon: "hardhat",
    title: "Construção civil",
    text: "Betoneiras, guinchos, elevadores de obra e vibradores.",
  },
  {
    icon: "snowflake",
    title: "Refrigeração e alimentos",
    text: "Câmaras frias, compressores, frigoríficos e cozinhas industriais.",
  },
  {
    icon: "building",
    title: "Condomínios e comércio",
    text: "Bombas prediais, portões automáticos, exaustão e ventilação.",
  },
] as const;

export const commitments = [
  {
    icon: "camera",
    title: "Laudo com fotos antes de cobrar",
    text: "Você vê o que encontramos dentro do motor e entende o porquê de cada item do orçamento.",
  },
  {
    icon: "clock",
    title: "Prazo definido no orçamento",
    text: "Data de entrega por escrito. Para linha parada, atendimento emergencial com prioridade.",
  },
  {
    icon: "shield",
    title: "Garantia por escrito",
    text: "Termo de garantia em cada serviço, com o que está coberto descrito com clareza.",
  },
  {
    icon: "activity",
    title: "Ensaio em bancada",
    text: "Nenhum motor sai sem teste de corrente, vibração e temperatura registrado no relatório.",
  },
  {
    icon: "truck",
    title: "Coleta e entrega",
    text: "Retiramos e devolvemos o equipamento na sua empresa, na região atendida.",
  },
  {
    icon: "file",
    title: "Histórico do seu motor",
    text: "Cada motor ganha uma ficha com os serviços e medições, útil para a manutenção da sua planta.",
  },
] as const;

export const brands = [
  "WEG",
  "Siemens",
  "ABB",
  "Eberle",
  "Voges",
  "Kohlbach",
  "SEW-Eurodrive",
  "Baldor",
  "Nova",
  "Schneider Motobombas",
  "KSB",
  "Thebe",
  "Dancor",
];

export const faq = [
  {
    q: "Vale mais a pena rebobinar ou comprar um motor novo?",
    a: "Depende da potência, do estado do núcleo e do custo de ficar parado. Em motores de médio e grande porte, a rebobinagem costuma custar uma fração do motor novo. Em motores pequenos e antigos, a troca por um modelo de alto rendimento pode compensar. No laudo apresentamos as duas opções com valores.",
  },
  {
    q: "O motor perde rendimento depois de rebobinado?",
    a: "Não, quando o reparo segue boas práticas como as da IEC 60034-23: mesmos dados de bobinagem do fabricante, temperatura controlada na remoção do enrolamento antigo e teste de perdas no núcleo. Assim o rendimento se mantém praticamente igual ao original.",
  },
  {
    q: "Quanto tempo leva o conserto?",
    a: "O diagnóstico inicial sai em até 24 horas úteis e o prazo do serviço vem escrito no orçamento. Para equipamentos que param a produção, temos atendimento emergencial com prioridade na oficina.",
  },
  {
    q: "Vocês buscam o motor na empresa?",
    a: "Sim. Fazemos coleta e entrega na região atendida. Para motores grandes, combinamos o transporte adequado no orçamento.",
  },
  {
    q: "Quais informações devo enviar para o orçamento?",
    a: "Uma foto da placa de identificação (potência em cv, rotação, tensão e marca) e uma descrição do problema já ajudam muito. Fotos do motor e da aplicação deixam a estimativa mais precisa.",
  },
  {
    q: "Atendem motores de qualquer marca?",
    a: "Sim. Trabalhamos com motores de todas as marcas, nacionais e importadas, monofásicos, trifásicos, de corrente contínua e servomotores.",
  },
];
