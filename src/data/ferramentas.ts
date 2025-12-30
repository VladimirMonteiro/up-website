export interface Ferramenta {
  id: string;
  nome: string;
  categoria: string;
  categoriaId: string;
  descricao: string;
  descricaoCompleta: string;
  caracteristicas: string[];
  imagens: string[];
  destaque?: boolean;
}

export interface Categoria {
  id: string;
  nome: string;
  descricao: string;
  icone: string;
  imagem: string;
}

export const categorias: Categoria[] = [
  {
    id: "betoneiras",
    nome: "Betoneiras",
    descricao: "Betoneiras de alta qualidade para preparo de concreto e argamassa",
    icone: "Construction",
    imagem: "/placeholder.svg"
  },
  {
    id: "andaimes",
    nome: "Andaimes",
    descricao: "Andaimes seguros e resistentes para trabalhos em altura",
    icone: "Layers",
    imagem: "/placeholder.svg"
  },
  {
    id: "compactadores",
    nome: "Compactadores",
    descricao: "Compactadores de solo para obras de terraplanagem e fundações",
    icone: "ArrowDownToLine",
    imagem: "/placeholder.svg"
  },
  {
    id: "geradores",
    nome: "Geradores",
    descricao: "Geradores de energia para obras sem acesso à rede elétrica",
    icone: "Zap",
    imagem: "/placeholder.svg"
  },
  {
    id: "ferramentas-manuais",
    nome: "Ferramentas Manuais",
    descricao: "Ferramentas manuais profissionais para diversos trabalhos",
    icone: "Wrench",
    imagem: "/placeholder.svg"
  },
  {
    id: "equipamentos-seguranca",
    nome: "Equipamentos de Segurança",
    descricao: "EPIs e equipamentos de segurança para sua obra",
    icone: "Shield",
    imagem: "/placeholder.svg"
  }
];

export const ferramentas: Ferramenta[] = [
  {
    id: "betoneira-400l",
    nome: "Betoneira 400 Litros",
    categoria: "Betoneiras",
    categoriaId: "betoneiras",
    descricao: "Betoneira profissional com capacidade de 400 litros, ideal para obras de médio porte.",
    descricaoCompleta: "A Betoneira 400 Litros é o equipamento ideal para obras de médio porte que necessitam de alta produtividade. Com motor potente e estrutura reforçada, garante mistura homogênea de concreto e argamassa. Sua capacidade permite otimizar o tempo de trabalho, reduzindo custos operacionais.",
    caracteristicas: [
      "Capacidade: 400 litros",
      "Motor: 2HP monofásico",
      "Rotação: 28 RPM",
      "Peso: 120 kg",
      "Estrutura em aço carbono",
      "Rodas para fácil transporte"
    ],
    imagens: ["/placeholder.svg"],
    destaque: true
  },
  {
    id: "betoneira-120l",
    nome: "Betoneira 120 Litros",
    categoria: "Betoneiras",
    categoriaId: "betoneiras",
    descricao: "Betoneira compacta para pequenas obras e reformas residenciais.",
    descricaoCompleta: "A Betoneira 120 Litros é perfeita para pequenas obras, reformas e trabalhos domésticos. Compacta e leve, oferece excelente custo-benefício para quem precisa de praticidade sem abrir mão da qualidade.",
    caracteristicas: [
      "Capacidade: 120 litros",
      "Motor: 1/2HP monofásico",
      "Rotação: 28 RPM",
      "Peso: 52 kg",
      "Estrutura tubular",
      "Fácil montagem"
    ],
    imagens: ["/placeholder.svg"],
    destaque: true
  },
  {
    id: "andaime-tubular",
    nome: "Andaime Tubular",
    categoria: "Andaimes",
    categoriaId: "andaimes",
    descricao: "Andaime tubular modular para trabalhos em altura com segurança.",
    descricaoCompleta: "O Andaime Tubular é a solução versátil para trabalhos em altura. Sistema modular que permite diversas configurações, adaptando-se às necessidades de cada obra. Fabricado em aço galvanizado, oferece máxima segurança e durabilidade.",
    caracteristicas: [
      "Altura regulável até 12m",
      "Plataforma: 1,5m x 0,9m",
      "Capacidade: 300 kg",
      "Aço galvanizado",
      "Sistema de travas",
      "Inclui guarda-corpo"
    ],
    imagens: ["/placeholder.svg"],
    destaque: true
  },
  {
    id: "andaime-fachadeiro",
    nome: "Andaime Fachadeiro",
    categoria: "Andaimes",
    categoriaId: "andaimes",
    descricao: "Andaime fachadeiro para pinturas e manutenção de fachadas.",
    descricaoCompleta: "O Andaime Fachadeiro foi projetado especialmente para trabalhos em fachadas de prédios e grandes estruturas. Com sistema de ancoragem seguro e plataformas amplas, permite que os profissionais trabalhem com conforto e segurança.",
    caracteristicas: [
      "Módulos de 1,5m",
      "Altura máxima: 30m",
      "Plataforma antiderrapante",
      "Sistema de ancoragem",
      "Rodapé de proteção",
      "Certificado NR-18"
    ],
    imagens: ["/placeholder.svg"]
  },
  {
    id: "compactador-solo",
    nome: "Compactador de Solo",
    categoria: "Compactadores",
    categoriaId: "compactadores",
    descricao: "Compactador de solo tipo sapo para compactação de valas e fundações.",
    descricaoCompleta: "O Compactador de Solo tipo sapo é essencial para compactação de valas, fundações e áreas de difícil acesso. Motor a gasolina de alta performance garante força e eficiência em qualquer tipo de solo.",
    caracteristicas: [
      "Motor: 4HP a gasolina",
      "Força de impacto: 12 kN",
      "Frequência: 600 golpes/min",
      "Peso operacional: 68 kg",
      "Sapata: 280 x 330mm",
      "Tanque: 2,5 litros"
    ],
    imagens: ["/placeholder.svg"],
    destaque: true
  },
  {
    id: "placa-vibratoria",
    nome: "Placa Vibratória",
    categoria: "Compactadores",
    categoriaId: "compactadores",
    descricao: "Placa vibratória para compactação de grandes áreas.",
    descricaoCompleta: "A Placa Vibratória é ideal para compactação de grandes áreas planas como estacionamentos, calçadas e bases de pavimentação. Seu design ergonômico facilita a operação por longos períodos.",
    caracteristicas: [
      "Motor: 5.5HP a gasolina",
      "Força centrífuga: 15 kN",
      "Frequência: 5800 VPM",
      "Placa: 500 x 400mm",
      "Velocidade: 25 m/min",
      "Profundidade: 25cm"
    ],
    imagens: ["/placeholder.svg"]
  },
  {
    id: "gerador-3kva",
    nome: "Gerador 3 KVA",
    categoria: "Geradores",
    categoriaId: "geradores",
    descricao: "Gerador portátil para pequenas obras e emergências.",
    descricaoCompleta: "O Gerador 3 KVA é a solução portátil para alimentação de ferramentas elétricas em locais sem acesso à rede. Silencioso e econômico, ideal para pequenas obras e situações de emergência.",
    caracteristicas: [
      "Potência: 3 KVA",
      "Motor: Gasolina 4 tempos",
      "Tensão: 127/220V",
      "Autonomia: 8 horas",
      "Partida manual",
      "Peso: 45 kg"
    ],
    imagens: ["/placeholder.svg"]
  },
  {
    id: "gerador-10kva",
    nome: "Gerador 10 KVA",
    categoria: "Geradores",
    categoriaId: "geradores",
    descricao: "Gerador profissional para obras de grande porte.",
    descricaoCompleta: "O Gerador 10 KVA oferece potência suficiente para alimentar múltiplos equipamentos simultaneamente em obras de grande porte. Motor diesel de alta durabilidade garante operação contínua.",
    caracteristicas: [
      "Potência: 10 KVA",
      "Motor: Diesel",
      "Tensão: 220/380V trifásico",
      "Autonomia: 12 horas",
      "Partida elétrica",
      "Painel digital"
    ],
    imagens: ["/placeholder.svg"]
  },
  {
    id: "martelete",
    nome: "Martelete Perfurador",
    categoria: "Ferramentas Manuais",
    categoriaId: "ferramentas-manuais",
    descricao: "Martelete perfurador e rompedor profissional.",
    descricaoCompleta: "O Martelete Perfurador é uma ferramenta versátil que combina as funções de furar e romper. Ideal para perfurações em concreto, alvenaria e demolições leves. Sistema SDS Plus garante troca rápida de brocas.",
    caracteristicas: [
      "Potência: 800W",
      "Energia de impacto: 2.7J",
      "Rotação: 0-1100 RPM",
      "Sistema SDS Plus",
      "3 modos de operação",
      "Maleta com acessórios"
    ],
    imagens: ["/placeholder.svg"]
  },
  {
    id: "serra-circular",
    nome: "Serra Circular",
    categoria: "Ferramentas Manuais",
    categoriaId: "ferramentas-manuais",
    descricao: "Serra circular profissional para cortes precisos em madeira.",
    descricaoCompleta: "A Serra Circular profissional oferece cortes precisos e rápidos em madeiras de diversas espessuras. Motor potente e base ajustável permitem cortes em ângulo com máxima precisão.",
    caracteristicas: [
      "Potência: 1400W",
      "Disco: 7.1/4 polegadas",
      "Rotação: 5500 RPM",
      "Profundidade: 65mm",
      "Inclinação: 0-45°",
      "Guia paralela"
    ],
    imagens: ["/placeholder.svg"]
  },
  {
    id: "capacete-seguranca",
    nome: "Capacete de Segurança",
    categoria: "Equipamentos de Segurança",
    categoriaId: "equipamentos-seguranca",
    descricao: "Capacete de segurança com aba frontal para proteção na obra.",
    descricaoCompleta: "O Capacete de Segurança oferece proteção essencial contra impactos e quedas de objetos. Fabricado em polietileno de alta densidade, possui carneira ajustável para máximo conforto durante toda a jornada de trabalho.",
    caracteristicas: [
      "Material: PEAD",
      "Classe A e B",
      "Carneira ajustável",
      "Jugular incluída",
      "Cores disponíveis",
      "Aprovado NR-6"
    ],
    imagens: ["/placeholder.svg"]
  },
  {
    id: "cinto-seguranca",
    nome: "Cinto de Segurança Tipo Paraquedista",
    categoria: "Equipamentos de Segurança",
    categoriaId: "equipamentos-seguranca",
    descricao: "Cinto paraquedista para trabalhos em altura.",
    descricaoCompleta: "O Cinto de Segurança Tipo Paraquedista é obrigatório para trabalhos em altura acima de 2 metros. Com 5 pontos de ancoragem e fitas ajustáveis, oferece segurança e conforto para o trabalhador.",
    caracteristicas: [
      "5 pontos de ancoragem",
      "Fitas em poliéster",
      "Fivelas de engate rápido",
      "Regulagem completa",
      "Capacidade: 140 kg",
      "Certificado NBR 15836"
    ],
    imagens: ["/placeholder.svg"]
  }
];

export const getFerramentasByCategoria = (categoriaId: string): Ferramenta[] => {
  return ferramentas.filter(f => f.categoriaId === categoriaId);
};

export const getFerramentaById = (id: string): Ferramenta | undefined => {
  return ferramentas.find(f => f.id === id);
};

export const getCategoriaById = (id: string): Categoria | undefined => {
  return categorias.find(c => c.id === id);
};

export const getFerramentasDestaque = (): Ferramenta[] => {
  return ferramentas.filter(f => f.destaque);
};

export const getFerramentasRelacionadas = (ferramenta: Ferramenta, limit: number = 3): Ferramenta[] => {
  return ferramentas
    .filter(f => f.categoriaId === ferramenta.categoriaId && f.id !== ferramenta.id)
    .slice(0, limit);
};
