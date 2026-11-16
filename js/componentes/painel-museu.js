/* =====================================================================
   COMPONENTE: painel-museu
   ---------------------------------------------------------------------
   Painel de leitura padronizado: moldura de latão, fundo escuro,
   título, subtítulo, linha divisória e texto. É o mesmo visual do painel
   de apresentação aprovado na primeira versão do átrio.

   Uso (painel com pedestal):
   <a-entity painel-museu="titulo: Conservação; texto: ...; suporte: true"></a-entity>

   Uso (painel de parede):
   <a-entity painel-museu="titulo: ...; suporte: false; inclinacao: 0"
             position="0 2 -9.9"></a-entity>

   Mudar "titulo" ou "texto" depois (setAttribute) atualiza o painel.
   ===================================================================== */

AFRAME.registerComponent('painel-museu', {
  schema: {
    titulo: { default: '' },
    subtitulo: { default: '' },
    texto: { default: '' },
    largura: { default: 1.6 },
    altura: { default: 1.0 },
    suporte: { default: true },       // pedestal com base e coluna
    alturaCentro: { default: 1.45 },  // altura confortável de leitura em pé
    inclinacao: { default: -8 }       // leve inclinação para trás (graus)
  },

  init: function () {
    var d = this.data;

    if (d.suporte) {
      this.criar('a-cylinder', {
        radius: 0.32, height: 0.06, position: '0 0.03 0',
        material: 'color: #2a241e; roughness: 0.7'
      }, this.el);
      this.criar('a-box', {
        width: 0.12, height: d.alturaCentro - d.altura / 2, depth: 0.12,
        position: '0 ' + ((d.alturaCentro - d.altura / 2) / 2) + ' 0',
        material: 'color: #3b3229; roughness: 0.7'
      }, this.el);
    }

    // Grupo do painel: tudo dentro dele inclina junto.
    var grupo = this.criar('a-entity', {
      position: '0 ' + d.alturaCentro + ' 0',
      rotation: d.inclinacao + ' 0 0'
    }, this.el);

    // Moldura de latão e fundo escuro (contraste alto com o texto creme).
    this.criar('a-box', {
      mixin: 'latao', width: d.largura + 0.06, height: d.altura + 0.06, depth: 0.04
    }, grupo);
    this.criar('a-box', {
      width: d.largura, height: d.altura, depth: 0.05,
      material: 'color: #231d17; roughness: 0.85'
    }, grupo);

    var margem = 0.1;
    var esquerda = -d.largura / 2 + margem;
    var topo = d.altura / 2 - margem;
    var larguraUtil = d.largura - margem * 2;

    this.titulo = this.criarTexto(grupo, esquerda, topo - 0.06, larguraUtil, '#efe6d4', 22);
    this.subtitulo = this.criarTexto(grupo, esquerda, topo - 0.19, larguraUtil, '#c9a463', 32);

    // Divisória de latão
    this.criar('a-plane', {
      width: larguraUtil, height: 0.006, position: '0 ' + (topo - 0.28) + ' 0.03',
      material: 'color: #b08a4e; shader: flat'
    }, grupo);

    this.corpo = this.criarTexto(grupo, esquerda, topo - 0.34, larguraUtil, '#d8cfbf', 38);
    this.corpo.setAttribute('text', { baseline: 'top', lineHeight: 52 });
  },

  update: function () {
    if (!this.titulo) { return; }
    this.titulo.setAttribute('text', 'value', this.data.titulo);
    this.subtitulo.setAttribute('text', 'value', this.data.subtitulo);
    this.corpo.setAttribute('text', 'value', this.data.texto);
  },

  /* Cria um elemento, aplica atributos e coloca dentro de "pai". */
  criar: function (tipo, atributos, pai) {
    var el = document.createElement(tipo);
    Object.keys(atributos).forEach(function (nome) {
      el.setAttribute(nome, atributos[nome]);
    });
    pai.appendChild(el);
    return el;
  },

  /* Texto alinhado à esquerda, com quebra automática de linha. */
  criarTexto: function (pai, x, y, largura, cor, caracteresPorLinha) {
    var el = this.criar('a-entity', {
      mixin: 'texto-cena',
      position: x + ' ' + y + ' 0.03'
    }, pai);
    el.setAttribute('text', {
      anchor: 'left',
      width: largura,
      color: cor,
      wrapCount: caracteresPorLinha
    });
    return el;
  }
});
