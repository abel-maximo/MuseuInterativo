/* Componente painel-museu
   Painel de leitura padronizado: moldura de aço, fundo grafite, título,
   subtítulo, linha divisória e texto. Pode ter pedestal (suporte: true)
   ou ficar fixo na parede (suporte: false).

   Uso:
   <a-entity painel-museu="titulo: Conservação; subtitulo: ...; texto: ..."></a-entity>
   Alterar titulo, subtitulo ou texto com setAttribute atualiza o painel. */

AFRAME.registerComponent('painel-museu', {
  schema: {
    titulo: { default: '' },
    subtitulo: { default: '' },
    texto: { default: '' },
    largura: { default: 1.6 },
    altura: { default: 1.0 },
    suporte: { default: true },
    alturaCentro: { default: 1.45 }, // altura de leitura confortável em pé
    inclinacao: { default: -8 }      // graus, inclinado para trás
  },

  init: function () {
    var d = this.data;

    if (d.suporte) {
      this.criar('a-cylinder', {
        radius: 0.32, height: 0.06, position: '0 0.03 0',
        material: 'color: #2e3236; roughness: 0.6; metalness: 0.3'
      }, this.el);
      this.criar('a-box', {
        width: 0.12, height: d.alturaCentro - d.altura / 2, depth: 0.12,
        position: '0 ' + ((d.alturaCentro - d.altura / 2) / 2) + ' 0',
        material: 'color: #3a3e42; roughness: 0.6; metalness: 0.3'
      }, this.el);
    }

    var grupo = this.criar('a-entity', {
      position: '0 ' + d.alturaCentro + ' 0',
      rotation: d.inclinacao + ' 0 0'
    }, this.el);

    this.criar('a-box', {
      mixin: 'aco', width: d.largura + 0.06, height: d.altura + 0.06, depth: 0.04
    }, grupo);
    this.criar('a-box', {
      width: d.largura, height: d.altura, depth: 0.05,
      material: 'color: #24282c; roughness: 0.85'
    }, grupo);

    var margem = 0.1;
    var esquerda = -d.largura / 2 + margem;
    var topo = d.altura / 2 - margem;
    var larguraUtil = d.largura - margem * 2;

    this.titulo = this.criarTexto(grupo, esquerda, topo - 0.06, larguraUtil, '#f3f3f0', 22);
    this.subtitulo = this.criarTexto(grupo, esquerda, topo - 0.19, larguraUtil, '#f2c230', 32);
    this.criar('a-plane', {
      width: larguraUtil, height: 0.006, position: '0 ' + (topo - 0.28) + ' 0.03',
      material: 'color: #8a9096; shader: flat'
    }, grupo);
    this.corpo = this.criarTexto(grupo, esquerda, topo - 0.34, larguraUtil, '#d6d9dc', 38);
    this.corpo.setAttribute('text', { baseline: 'top', lineHeight: 52 });
  },

  update: function () {
    if (!this.titulo) { return; }
    this.titulo.setAttribute('text', 'value', this.data.titulo);
    this.subtitulo.setAttribute('text', 'value', this.data.subtitulo);
    this.corpo.setAttribute('text', 'value', this.data.texto);
  },

  criar: function (tipo, atributos, pai) {
    var el = document.createElement(tipo);
    Object.keys(atributos).forEach(function (nome) { el.setAttribute(nome, atributos[nome]); });
    pai.appendChild(el);
    return el;
  },

  criarTexto: function (pai, x, y, largura, cor, caracteresPorLinha) {
    var el = this.criar('a-entity', { mixin: 'texto-cena', position: x + ' ' + y + ' 0.03' }, pai);
    el.setAttribute('text', { anchor: 'left', width: largura, color: cor, wrapCount: caracteresPorLinha });
    return el;
  }
});
