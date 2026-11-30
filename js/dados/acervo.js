/* Dados das salas e dos pontos de interesse. */

var MUSEU = window.MUSEU = window.MUSEU || {};

/* Salas */
MUSEU.salas = {
  atrio: {
    nome: 'Átrio',
    descricao: 'Recepção, com painel de apresentação, mapa do museu e portas para as três salas.',
    entrada: { x: 0, z: 1, rotY: 0 },
    limites: { minX: -6.4, maxX: 6.4, minZ: -9.2, maxZ: 1.4 },
    observadorFixo: false
  },
  arquitetura: {
    nome: 'Arquitetura',
    descricao: 'Maquete, pintura de paisagem urbana e painel sobre conservação.',
    entrada: { x: -40, z: 1, rotY: 0 },
    limites: { minX: -46.4, maxX: -33.6, minZ: -9.2, maxZ: 1.4 },
    observadorFixo: false
  },
  objetos: {
    nome: 'Objetos e memória',
    descricao: 'Vaso de cerâmica, enxada, pilão, lamparina e painel sobre usos e memória.',
    entrada: { x: 40, z: 1, rotY: 0 },
    limites: { minX: 33.6, maxX: 46.4, minZ: -9.2, maxZ: 1.4 },
    observadorFixo: false
  },
  praticas: {
    nome: 'Lugar e práticas culturais',
    descricao: 'Ambiente aberto em 360° e vídeo documental.',
    entrada: { x: 0, z: -60, rotY: 0 },
    limites: { minX: 0, maxX: 0, minZ: -60, maxZ: -60 },
    observadorFixo: true
  }
};

/* Ordem das salas */
MUSEU.ordemSalas = ['atrio', 'arquitetura', 'objetos', 'praticas'];

/* Pontos de interesse */
MUSEU.pois = [
  {
    id: 'P01',
    sala: 'atrio',
    titulo: 'Apresentação do museu',
    rotulo: 'Apresentação',
    descricao: 'O museu apresenta, em quatro ambientes, a arquitetura, os objetos do cotidiano e as práticas culturais do Brasil. As peças expostas são representações ilustrativas construídas com formas geométricas.'
  },
  {
    id: 'P02',
    sala: 'arquitetura',
    titulo: 'Maquete do conjunto arquitetônico',
    rotulo: 'Maquete',
    descricao: 'Maquete de um conjunto de inspiração colonial: igreja com duas torres sineiras e frontão, casario com telhados de telha cerâmica, praça, rua e árvores. Permite observar como os edifícios se organizam em torno do espaço público.'
  },
  {
    id: 'P03',
    sala: 'arquitetura',
    titulo: 'Pintura: vista da cidade',
    rotulo: 'Pintura',
    descricao: 'Pintura de paisagem urbana com casario, igreja com torre, morros, rio e céu ao entardecer. Mostra a relação entre as construções e o relevo ao redor.'
  },
  {
    id: 'P04',
    sala: 'arquitetura',
    titulo: 'Conservação',
    rotulo: 'Conservação',
    descricao: 'Preservar um edifício histórico exige manutenção regular de telhados, fachadas e estruturas, além do registro documental de cada intervenção.'
  },
  {
    id: 'P05',
    sala: 'objetos',
    titulo: 'Vaso de cerâmica',
    rotulo: 'Vaso de cerâmica',
    descricao: 'Vaso de barro de corpo arredondado, gargalo estreito e borda reforçada, usado para guardar água ou alimentos.'
  },
  {
    id: 'P06',
    sala: 'objetos',
    titulo: 'Enxada',
    rotulo: 'Enxada',
    descricao: 'Ferramenta manual com lâmina de metal e cabo de madeira, usada para revolver a terra, abrir covas e capinar.'
  },
  {
    id: 'P10',
    sala: 'objetos',
    titulo: 'Pilão',
    rotulo: 'Pilão',
    descricao: 'Recipiente de madeira escavada acompanhado da mão de pilão, usado para socar e triturar grãos como milho e café.'
  },
  {
    id: 'P11',
    sala: 'objetos',
    titulo: 'Lamparina',
    rotulo: 'Lamparina',
    descricao: 'Lamparina de metal com reservatório de combustível, pavio e alça, usada para iluminar ambientes antes da energia elétrica.'
  },
  {
    id: 'P07',
    sala: 'objetos',
    titulo: 'Usos e memória',
    rotulo: 'Usos e memória',
    descricao: 'Objetos do cotidiano revelam modos de trabalhar, cozinhar e viver. Observar seus materiais e formas ajuda a compreender a memória de quem os utilizou.'
  },
  {
    id: 'P08',
    sala: 'praticas',
    titulo: 'Panorama do lugar',
    rotulo: 'Sobre este lugar',
    descricao: 'Ambiente aberto em 360°. Gire a vista com o mouse ou com as teclas Q e E para observar o entorno.'
  },
  {
    id: 'P09',
    sala: 'praticas',
    titulo: 'Vídeo documental',
    rotulo: 'Vídeo',
    descricao: 'Documentário "500 Anos em 25 Minutos: Toda a História do Brasil", que percorre a história do país em ordem cronológica.',
    video: {
      youtube: 'daNkoDIqU8E',
      titulo: '500 Anos em 25 Minutos: Toda a História do Brasil',
      canal: 'Atlas das Eras'
    }
  }
];

/* Busca um ponto pelo id */
MUSEU.poi = function (id) {
  return MUSEU.pois.find(function (p) { return p.id === id; });
};

/* Pontos de uma sala */
MUSEU.poisDaSala = function (salaId) {
  return MUSEU.pois.filter(function (p) { return p.sala === salaId; });
};
