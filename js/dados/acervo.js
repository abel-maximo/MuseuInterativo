/* Acervo do museu
   Fonte única de dados: a cena 3D, as fichas e o catálogo leem deste arquivo,
   o que garante o mesmo conteúdo nos dois modos de visita (RF07).
   Nenhum conteúdo histórico foi inventado: campos "A definir" serão preenchidos
   pela curadoria com fonte verificada. Toda mídia fica com disponivel: false
   até o arquivo ser adicionado e registrado em documentacao/curadoria/registro-ativos.md.
   Códigos A0–A3 e P01–P09 seguem o mapa da cena da AP1. */

var MUSEU = window.MUSEU = window.MUSEU || {};

const A_DEFINIR = 'A definir pela curadoria.';

/* entrada: posição (x, z) e direção (rotY) do visitante ao chegar.
   limites: área em que o visitante pode andar.
   observadorFixo: o visitante só gira a vista (panorama). */
MUSEU.salas = {
  atrio: {
    codigo: 'A0',
    nome: 'Átrio',
    descricao: 'Recepção, com painel de apresentação, mapa do museu e portas para as três salas.',
    entrada: { x: 0, z: 1, rotY: 0 },
    limites: { minX: -6.4, maxX: 6.4, minZ: -9.2, maxZ: 1.4 },
    observadorFixo: false
  },
  arquitetura: {
    codigo: 'A1',
    nome: 'Arquitetura',
    descricao: 'Maquete, imagem documental e painel sobre conservação.',
    entrada: { x: -40, z: 1, rotY: 0 },
    limites: { minX: -46.4, maxX: -33.6, minZ: -9.2, maxZ: 1.4 },
    observadorFixo: false
  },
  objetos: {
    codigo: 'A2',
    nome: 'Objetos e memória',
    descricao: 'Utensílio, ferramenta e painel sobre usos e memória.',
    entrada: { x: 40, z: 1, rotY: 0 },
    limites: { minX: 33.6, maxX: 46.4, minZ: -9.2, maxZ: 1.4 },
    observadorFixo: false
  },
  praticas: {
    codigo: 'A3',
    nome: 'Lugar e práticas culturais',
    descricao: 'Panorama 360° com observador fixo e vídeo em painel.',
    entrada: { x: 0, z: -60, rotY: 0 },
    limites: { minX: 0, maxX: 0, minZ: -60, maxZ: -60 },
    observadorFixo: true
  }
};

/* Ordem das salas no mapa e no catálogo */
MUSEU.ordemSalas = ['atrio', 'arquitetura', 'objetos', 'praticas'];

/* Mídia prevista, ainda não adicionada ao projeto. */
function midiaPendente (arquivo) {
  return { arquivo: arquivo, disponivel: false };
}

/* rotulo: nome curto exibido acima do marcador na cena.
   apresentacao: descrição do ponto conforme a AP1. */
MUSEU.pois = [
  {
    id: 'P01',
    sala: 'atrio',
    titulo: 'Apresentação do museu',
    rotulo: 'Apresentação',
    apresentacao: 'Apresenta o recorte do acervo e as fontes consultadas.',
    contexto: A_DEFINIR,
    fonte: 'A definir',
    credito: 'A definir',
    licenca: 'A definir',
    autenticidade: 'Não se aplica (texto de apresentação).',
    imagem: { src: null, alt: '' },
    midia: { narracao: midiaPendente('assets/audio/p01-narracao.mp3') }
  },
  {
    id: 'P02',
    sala: 'arquitetura',
    titulo: 'Maquete',
    rotulo: 'Maquete',
    apresentacao: 'Maquete do bem arquitetônico, no centro da sala.',
    contexto: A_DEFINIR,
    fonte: 'A definir',
    credito: 'A definir',
    licenca: 'A definir',
    autenticidade: 'Representação provisória em primitivas geométricas; não é a peça real.',
    imagem: { src: null, alt: 'Maquete do bem arquitetônico (descrição a definir).' },
    midia: { narracao: midiaPendente('assets/audio/p02-narracao.mp3') }
  },
  {
    id: 'P03',
    sala: 'arquitetura',
    titulo: 'Imagem documental',
    rotulo: 'Imagem documental',
    apresentacao: 'Imagem histórica do bem arquitetônico, exposta na parede.',
    contexto: A_DEFINIR,
    fonte: 'A definir',
    credito: 'A definir',
    licenca: 'A definir',
    autenticidade: 'Representação provisória em primitivas; a imagem documental será definida pela curadoria.',
    imagem: { src: null, alt: 'Imagem documental (descrição a definir).' },
    midia: { narracao: midiaPendente('assets/audio/p03-narracao.mp3') }
  },
  {
    id: 'P04',
    sala: 'arquitetura',
    titulo: 'Conservação',
    rotulo: 'Conservação',
    apresentacao: 'Painel sobre a conservação do bem arquitetônico.',
    contexto: A_DEFINIR,
    fonte: 'A definir',
    credito: 'A definir',
    licenca: 'A definir',
    autenticidade: 'Não se aplica (painel informativo).',
    imagem: { src: null, alt: '' },
    midia: { narracao: midiaPendente('assets/audio/p04-narracao.mp3') }
  },
  {
    id: 'P05',
    sala: 'objetos',
    titulo: 'Utensílio',
    rotulo: 'Utensílio',
    apresentacao: 'Utensílio exposto em suporte.',
    contexto: A_DEFINIR,
    fonte: 'A definir',
    credito: 'A definir',
    licenca: 'A definir',
    autenticidade: 'Representação provisória em primitivas geométricas; não é a peça real.',
    imagem: { src: null, alt: 'Utensílio (descrição a definir).' },
    midia: { narracao: midiaPendente('assets/audio/p05-narracao.mp3') }
  },
  {
    id: 'P06',
    sala: 'objetos',
    titulo: 'Ferramenta',
    rotulo: 'Ferramenta',
    apresentacao: 'Ferramenta exposta em suporte.',
    contexto: A_DEFINIR,
    fonte: 'A definir',
    credito: 'A definir',
    licenca: 'A definir',
    autenticidade: 'Representação provisória em primitivas geométricas; não é a peça real.',
    imagem: { src: null, alt: 'Ferramenta (descrição a definir).' },
    midia: { narracao: midiaPendente('assets/audio/p06-narracao.mp3') }
  },
  {
    id: 'P07',
    sala: 'objetos',
    titulo: 'Usos e memória',
    rotulo: 'Usos e memória',
    apresentacao: 'Painel sobre as relações entre os objetos, seus usos e a memória.',
    contexto: A_DEFINIR,
    fonte: 'A definir',
    credito: 'A definir',
    licenca: 'A definir',
    autenticidade: 'Não se aplica (painel informativo).',
    imagem: { src: null, alt: '' },
    midia: { narracao: midiaPendente('assets/audio/p07-narracao.mp3') }
  },
  {
    id: 'P08',
    sala: 'praticas',
    titulo: 'Panorama do lugar',
    rotulo: 'Sobre este lugar',
    apresentacao: 'Panorama 360° do lugar onde acontecem as práticas culturais. Gire a vista para observar.',
    contexto: A_DEFINIR,
    fonte: 'A definir',
    credito: 'A definir',
    licenca: 'A definir',
    autenticidade: 'Representação provisória (céu em gradiente); a fotografia 360° será definida pela curadoria.',
    imagem: { src: null, alt: 'Panorama 360° do lugar (descrição a definir).' },
    midia: {
      narracao: midiaPendente('assets/audio/p08-narracao.mp3'),
      audiodescricao: midiaPendente('assets/acessibilidade/p08-audiodescricao.mp3')
    }
  },
  {
    id: 'P09',
    sala: 'praticas',
    titulo: 'Vídeo documental',
    rotulo: 'Vídeo',
    apresentacao: 'Vídeo documental curto, com legendas, sobre as práticas culturais.',
    contexto: A_DEFINIR,
    fonte: 'A definir',
    credito: 'A definir',
    licenca: 'A definir (o vídeo precisa de autorização de uso).',
    autenticidade: 'Registro audiovisual. Detalhes a definir.',
    imagem: { src: null, alt: '' },
    midia: {
      video: { arquivo: 'assets/video/p09-documental.mp4', legendas: 'assets/video/p09-legendas.vtt', disponivel: false },
      audiodescricao: midiaPendente('assets/acessibilidade/p09-audiodescricao.mp3'),
      transcricao: { texto: 'Transcrição a definir junto com o vídeo.', disponivel: false }
    }
  }
];

/* Busca um POI pelo id, por exemplo MUSEU.poi('P02'). */
MUSEU.poi = function (id) {
  return MUSEU.pois.find(function (p) { return p.id === id; });
};

/* POIs de uma sala, na ordem do acervo. */
MUSEU.poisDaSala = function (salaId) {
  return MUSEU.pois.filter(function (p) { return p.sala === salaId; });
};
