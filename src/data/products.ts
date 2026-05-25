import { Product, Review, FAQItem } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'inverno-soft',
    name: 'Conjunto Inverno Soft',
    description: 'Conforto térmico, liberdade e leveza para você se superar todos os dias.',
    longDescription: 'Desenvolvido especificamente para treinos intensificados sob clima frio, corridas matinais ou atividades diárias de alta performance. Oferece um toque macio incomparável com isolamento térmico de ponta sem comprometer a ventilação.',
    category: 'winter',
    categoryLabel: 'Coleção Inverno',
    price: 389.90,
    imageUrl: '/src/assets/images/raze_inverno_soft_1779750021876.png',
    colors: [
      { name: 'Rosa Soft', hex: '#E5A9B4' },
      { name: 'Lilás', hex: '#BCA0DC' },
      { name: 'Marfim', hex: '#EBE2D3' },
      { name: 'Preto', hex: '#1C1C1C' }
    ],
    sizes: ['P', 'M', 'G', 'GG'],
    features: [
      'Gola alta protetora contra o vento',
      'Manga com furo de segurança para o dedão',
      'Bolso interno discreto na blusa',
      'Bolso inteligente funcional na legging',
      'Acompanha elástico de cabelo (scrunchie) no mesmo tom'
    ],
    composition: '90% Poliamida, 10% Elastano de Alta Densidade',
    idealFor: ['Academia', 'Corridas Matinais', 'Dias Frios', 'Movimentos de Alta Amplitude'],
    isLimited: false,
    badge: 'Mais Vendido',
    techSpecs: {
      'Isolamento Térmico': 'Excelente calor residual',
      'Respirabilidade': 'Fibras aeradas anti-umidade',
      'Secagem': 'Secagem rápida EasyDry',
      'Elasticidade': '4-Way stretch (alta flexibilidade)'
    }
  },
  {
    id: 'inverno-performance',
    name: 'Conjunto Inverno Performance',
    description: 'Feito para seu melhor desempenho todos os dias com proteção premium.',
    longDescription: 'Um conjunto de alta performance que une corta-vento avançado com forro térmico inteligente. Projetado para atletas que não param por conta do clima, chuva fina ou neblina. Une estilo tático à engenharia esportiva durável.',
    category: 'winter',
    categoryLabel: 'Coleção Inverno',
    price: 459.90,
    imageUrl: '/src/assets/images/raze_inverno_performance_1779750041853.png',
    colors: [
      { name: 'Verde Oliva', hex: '#4B533C' },
      { name: 'Preto Tático', hex: '#18181B' },
      { name: 'Rosa Queimado', hex: '#AC707C' },
      { name: 'Cinza Real', hex: '#A1A1AA' }
    ],
    sizes: ['P', 'M', 'G', 'GG'],
    features: [
      'Capuz removível ajustável anatômico',
      'Bolsos laterais na calça/legging com zíper selado',
      'Mangas táticas com passador de dedão',
      'Detalhes reflexivos e logos para corridas noturnas de segurança',
      'Tecido tecnológico corta-vento e repelente à água'
    ],
    composition: '92% Poliamida Premium, 8% Elastano Hidrofóbico Laminated',
    idealFor: ['Corridas ao Ar Livre', 'Dias Chuvosos ou de Neblina', 'Treinos Intensos', 'Montanhismo'],
    isLimited: false,
    badge: 'Alta Performance',
    techSpecs: {
      'Corta-Vento': 'Barreira de vento WindShield nível 5',
      'Impermeabilidade': 'Repelente à água (DWR)',
      'Termorregulação': 'Mantém a temperatura estável a 36.5°C',
      'Durabilidade': 'Fios de tripla costura contra atrito'
    }
  },
  {
    id: 'casual-conforto',
    name: 'Conjunto Casual Comfort',
    description: 'Seu look. Sua rotina. Seu momento de merecido conforto e estilo essencial.',
    longDescription: 'Ideal para o pré-treino, pós-treino ou viagens de relaxamento. Desenvolvido com tecido ultra-conforto flanelado que proporciona uma sensação de aconchego extraordinário com caimento estético que valoriza o corpo de forma sutil.',
    category: 'casual',
    categoryLabel: 'Coleção Casual',
    price: 349.90,
    imageUrl: '/src/assets/images/raze_casual_comfort_1779750061853.png',
    colors: [
      { name: 'Bege Claro', hex: '#DFD5C6' },
      { name: 'Preto Clássico', hex: '#1E1E1F' },
      { name: 'Azul Marinho', hex: '#242F40' },
      { name: 'Cinza Mescla', hex: '#B2B2B2' }
    ],
    sizes: ['P', 'M', 'G', 'GG'],
    features: [
      'Zíper frontal de alta estabilidade em metal fosco',
      'Cós ajustável com cadarço embutido de toque suave',
      'Capuz forrado integrado',
      'Punhos elásticos canelados super macios nas pernas e mangas',
      'Kit scrunchie premium incluso no pacote'
    ],
    composition: '80% Algodão Ecológico Extra Macio, 20% Poliéster Premium',
    idealFor: ['Viagens de Atletas', 'Dia a Dia', 'Pré ou Pós Atividade Física', 'Estações de Transição'],
    isLimited: false,
    badge: 'Ultra Conforto',
    techSpecs: {
      'Maciez': 'Fleece soft brushed interior',
      'Ajuste': 'Cordão regulador embutido',
      'Praticidade': 'Secagem facilitada',
      'Mobilidade': 'Ajuste solto respirável'
    }
  },
  {
    id: 'copa-superar-elite',
    name: 'Conjunto Raze Copa Superar',
    description: 'Edição Histórica e Limitada. Vista a energia da vitória e supere todos os limites.',
    longDescription: 'O conjunto oficial da Coleção Copa do Mundo RAZE. Produzido com fios neon especiais que capturam a luz, tecido tecnológico de altíssima drenagem de suor e formato modelador que ativa a circulação. Um design que carrega a garra brasileira para o topo.',
    category: 'copa',
    categoryLabel: 'Coleção Especial Copa',
    price: 429.90,
    imageUrl: '/src/assets/images/raze_copa_collection_1779750080627.png',
    colors: [
      { name: 'Amarelo Canarinho & Verde Copa', hex: '#E4FF00' },
      { name: 'Verde Bandeira & Amarelo Raze', hex: '#005D30' },
      { name: 'Azul Oceano & Neon Brasil', hex: '#003399' }
    ],
    sizes: ['P', 'M', 'G', 'GG'],
    features: [
      'Estampa texturizada RAZE com relâmpago estilizado nas costas',
      'Top de alta sustentação com bojo removível e alças cruzadas',
      'Shorts modelador de cintura alta anti-deslizante',
      'Costura reforçada invisível anti-marcação',
      'Edição Especial numerada de fábrica'
    ],
    composition: '88% Poliamida biodegradável, 12% Elastano Lycra Copa Tech',
    idealFor: ['Atividades Intensas', 'Comemorações e Jogos', 'Crossfit e Funcional', 'Corridas de Rua'],
    isLimited: true,
    badge: 'Edição Limitada Copa',
    techSpecs: {
      'Compressão': 'Média-Alta compressão modeladora',
      'Proteção UV': 'UFP 50+ contra raios solares',
      'Sustentação': 'Ideal para esportes de alto impacto',
      'Exclusividade': 'Certificado de Edição Limitada'
    }
  },
  {
    id: 'copa-corta-vento-champion',
    name: 'Corta-Vento Champion Brasil',
    description: 'Destaque-se na torcida e nos treinos com estilo impermeável patriota e esportivo.',
    longDescription: 'A jaqueta corta-vento leve oficial com as cores do Brasil e o toque relâmpago da RAZE. Perfeita para usar por cima do seu conjunto, protegendo contra frios repentinos com extrema leveza e estilo esportivo street sem igual.',
    category: 'copa',
    categoryLabel: 'Coleção Especial Copa',
    price: 289.90,
    imageUrl: '/src/assets/images/raze_hero_banner_1779750003037.png', // Fallback or reuse beautifully
    colors: [
      { name: 'Verde e Amarelo Neon', hex: '#008751' },
      { name: 'Amarelo Neon Raze', hex: '#E4FF00' }
    ],
    sizes: ['P', 'M', 'G', 'GG'],
    features: [
      'Zíper tricolor à prova de respingos',
      'Capuz ajustável com puxadores personalizados em neon',
      'Drenagem traseira aerada para respirabilidade máxima',
      'Dobrável - pode ser guardado no próprio bolso virando uma bag portátil'
    ],
    composition: '100% Poliéster Ripstop Premium de Alta Resistência',
    idealFor: ['Torcida Ativa', 'Treinos Noturnos', 'Dias de Vento / Chuva Fina', 'Uso casual urbano'],
    isLimited: true,
    badge: 'Novidade Copa',
    techSpecs: {
      'Peso': 'Apenas 120 gramas (Ultra Leve)',
      'Compacto': 'Sistema Pocket-Self Storage',
      'Toque': 'Silencioso anti-estouro de som',
      'Conforto': 'Acabamento soft skin na gola'
    }
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Juliana Mendes',
    role: 'Atleta de CrossFit & Maratonista',
    rating: 5,
    comment: 'O Conjunto Inverno Soft é surreal de confortável! O bolso na legging cabe o celular perfeitamente sem ficar caindo durante o treino. A cor rosa soft chama atenção pela elegância. Já quero o verde oliva do Performance!',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 'rev-2',
    name: 'Thiago Alencar',
    role: 'Preparador Físico & Corredor',
    rating: 5,
    comment: 'Fiquei impressionado com o Corta-Vento Champion. Extremamente leve e a repelência à água é real. Usei na primeira chuva do inverno aqui no Sul e me salvou. A RAZE acertou em cheio nas cores da Copa também!',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 'rev-3',
    name: 'Larissa Custódio',
    role: 'Entusiasta de Yoga & Fitness',
    rating: 5,
    comment: 'O conjunto casual bege é o meu xodó. Visto para ir à academia nos dias frios e não tiro mais o dia todo. O tecido flanelado por dentro é macio que parece um abraço. O scrunchie do mesmo tom é um charme extra maravilhoso.',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80'
  }
];

export const FAQS: FAQItem[] = [
  {
    question: 'Como funciona a compra via WhatsApp?',
    answer: 'É extremamente simples! No nosso catálogo abaixo, selecione o produto que deseja, escolha sua cor e o seu tamanho ideal. Clique no botão de compra. Isso gerará uma mensagem personalizada automática e abrirá seu WhatsApp diretamente com nossa equipe de atendimento para fechar o pagamento e o envio de forma segura.'
  },
  {
    question: 'Quais são as opções de pagamento aceitas?',
    answer: 'Aceitamos PIX (com 5% de desconto especial), Cartões de Crédito em até 10x sem juros pelas principais bandeiras e boleto bancário.'
  },
  {
    question: 'Vocês realizam entregas para todo o Brasil? Qual o valor do frete?',
    answer: 'Sim, realizamos entregas para todos os estados do Brasil via Correios (PAC/Sedex) e transportadoras parceiras. Oferecemos FRETE GRÁTIS para compras acima de R$ 350,00.'
  },
  {
    question: 'Qual o prazo de troca caso o tamanho não sirva?',
    answer: 'Sua satisfação é nossa prioridade. Oferecemos a primeira troca gratuita em até 7 dias corridos após o recebimento do produto. O conjunto deve estar com as etiquetas originais e sem marcas de uso.'
  },
  {
    question: 'Como conservar minhas peças tecnológicas RAZE?',
    answer: 'Recomendamos lavar à mão ou em ciclo delicado na máquina com água fria e sabão neutro. Não utilize amaciantes nas peças com proteção térmica/impermeáveis, pois isso obstrui os poros inteligentes da fibra. Seque à sombra.'
  }
];
