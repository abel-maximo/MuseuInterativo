/* =====================================================================
   ACERVO DO MUSEU
   ---------------------------------------------------------------------
   Fonte única de dados: a cena 3D, as fichas e o catálogo leem daqui.
   Assim o catálogo textual tem sempre o MESMO conteúdo das fichas (RF07).

   IMPORTANTE (curadoria):
   - Nenhum conteúdo histórico foi inventado. Onde está "A definir",
     a curadoria deve preencher com texto verificado e fonte confiável.
   - Toda mídia tem "disponivel: false" até o arquivo ser adicionado.
     Ao copiar o arquivo para a pasta indicada, troque para true.
   - Registre fonte e licença de cada arquivo em curadoria/registro-ativos.md.

   Os códigos (A0–A3, P01–P09) seguem o mapa da cena da AP1.
   Eles NÃO aparecem para o visitante; servem só para organizar o código.
   ===================================================================== */

/* "MUSEU" é o único objeto global do projeto; tudo fica dentro dele. */
var MUSEU = window.MUSEU = window.MUSEU || {};

const A_DEFINIR = 'A definir pela curadoria.';

/* ---------------------------------------------------------------------
   SALAS (ambientes)
   centro: ponto central da sala no mundo 3D (as salas ficam afastadas
           umas das outras e só a sala atual fica visível).
   entrada: onde o visitante aparece ao chegar (x, z) e para onde olha (rotY).
   limites: área em que o visitante pode andar (evita atravessar paredes).
   observadorFixo: true = o visitante só gira a vista, não anda (panorama).
   --------------------------------------------------------------------- */
MUSEU.salas = {
  atrio: {
    codigo: 'A0',
    nome: 'Átrio',
    descricao: 'Espaço de recepção, com o painel de apresentação, o mapa e as portas para as três salas.',
    entrada: { x: 0, z: 1, rotY: 0 },
    limites: { minX: -6.4, maxX: 6.4, minZ: -9.2, maxZ: 1.4 },
    observadorFixo: false
  },
  arquitetura: {
    codigo: 'A1',
    nome: 'Arquitetura',
    descricao: 'Maquete central, imagem documental e painel sobre conservação.',
    entrada: { x: -40, z: 1, rotY: 0 },
    limites: { minX: -46.4, maxX: -33.6, minZ: -9.2, maxZ: 1.4 },
    observadorFixo: false
  },
  objetos: {
    codigo: 'A2',
    nome: 'Objetos e memória',
    descricao: 'Dois objetos em suportes e um painel sobre usos e memória.',
    entrada: { x: 40, z: 1, rotY: 0 },
    limites: { minX: 33.6, maxX: 46.4, minZ: -9.2, maxZ: 1.4 },
    observadorFixo: false
  },
  praticas: {
    codigo: 'A3',
    nome: 'Lugar e práticas culturais',
    descricao: 'Panorama 360º com observador fixo e vídeo em painel.',
    entrada: { x: 0, z: -60, rotY: 0 },
    limites: { minX: 0, maxX: 0, minZ: -60, maxZ: -60 },
    observadorFixo: true
  }
};

/* Ordem em que as salas aparecem no mapa e no catálogo */
MUSEU.ordemSalas = ['atrio', 'arquitetura', 'objetos', 'praticas'];

/* ---------------------------------------------------------------------
   Função auxiliar para criar uma mídia "ainda não adicionada".
   arquivo: caminho esperado (relativo ao index.html).
   --------------------------------------------------------------------- */
function midiaPendente (arquivo) {
  return { arquivo: arquivo, disponivel: false };
}

/* ---------------------------------------------------------------------
   PONTOS DE INTERESSE (POIs)
   rotulo: nome curto mostrado na cena 3D, acima do marcador laranja.
   apresentacao: o que o visitante encontra no ponto (vem da AP1).
   imagem.src: null até a imagem existir. imagem.alt: texto alternativo.
   --------------------------------------------------------------------- */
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
    autenticidade: 'Réplica digital (modelo 3D). Detalhes a definir.',
    // TODO: imagem de apoio em assets/imagens/maquete.jpg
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
    autenticidade: 'Reprodução digital de documento. Detalhes a definir.',
    // TODO: assets/imagens/imagem-documental.jpg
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
    autenticidade: 'Réplica digital (modelo 3D). Detalhes a definir.',
    // TODO: assets/imagens/utensilio.jpg (opcional)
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
    autenticidade: 'Réplica digital (modelo 3D). Detalhes a definir.',
    // TODO: assets/imagens/ferramenta.jpg (opcional)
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
    apresentacao: 'Panorama 360º do lugar onde acontecem as práticas culturais. Gire a vista para observar.',
    contexto: A_DEFINIR,
    fonte: 'A definir',
    credito: 'A definir',
    licenca: 'A definir',
    autenticidade: 'Fotografia 360º. Detalhes a definir.',
    // TODO: assets/panoramas/lugar-praticas-360.jpg
    imagem: { src: null, alt: 'Panorama 360º do lugar (descrição a definir).' },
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
      // TODO: assets/video/p09-documental.mp4 + assets/video/p09-legendas.vtt
      video: { arquivo: 'assets/video/p09-documental.mp4', legendas: 'assets/video/p09-legendas.vtt', disponivel: false },
      audiodescricao: midiaPendente('assets/acessibilidade/p09-audiodescricao.mp3'),
      // TODO: assets/acessibilidade/p09-transcricao.txt (texto lido e mostrado na ficha)
      transcricao: { texto: 'Transcrição a definir junto com o vídeo.', disponivel: false }
    }
  }
];

/* Busca rápida de um POI pelo id (ex.: MUSEU.poi('P02')) */
MUSEU.poi = function (id) {
  return MUSEU.pois.find(function (p) { return p.id === id; });
};

/* Lista os POIs de uma sala, na ordem do acervo */
MUSEU.poisDaSala = function (salaId) {
  return MUSEU.pois.filter(function (p) { return p.sala === salaId; });
};
