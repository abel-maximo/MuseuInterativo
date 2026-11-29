/* Componente obra-quadro
   Monta um quadro só com primitivas: moldura (a-box), tela (a-plane),
   uma composição simples sobre a tela e uma legenda (a-text) abaixo.
   Nenhuma imagem é carregada; a composição apenas ocupa o lugar da obra.

   Uso:
   <a-entity obra-quadro="largura: 1.2; altura: 0.9; motivo: faixas;
                          legenda: Obra ilustrativa" position="..."></a-entity>

   motivo: liso | faixas | blocos | paisagem
   TODO: para usar uma imagem real, declarar <img> em a-assets e trocar o
   material da tela por src: #id-da-imagem. */

AFRAME.registerComponent('obra-quadro', {
  schema: {
    largura: { default: 1.2 },
    altura: { default: 0.9 },
    motivo: { default: 'liso', oneOf: ['liso', 'faixas', 'blocos', 'paisagem'] },
    corTela: { type: 'color', default: '#e6e2d8' },
    cores: { type: 'array', default: ['#4f6478', '#8b9a7c', '#c9b27a'] },
    corMoldura: { type: 'color', default: '#2e3236' },
    legenda: { default: '' }
  },

  init: function () {
    var d = this.data;
    var borda = 0.06;

    this.criar('a-box', {
      width: d.largura + borda * 2, height: d.altura + borda * 2, depth: 0.05,
      material: 'color: ' + d.corMoldura + '; roughness: 0.6; metalness: 0.2'
    });
    this.criar('a-plane', {
      width: d.largura, height: d.altura, position: '0 0 0.026',
      material: 'color: ' + d.corTela + '; roughness: 0.95'
    });

    this['motivo_' + d.motivo](d);

    if (d.legenda) {
      var placa = this.criar('a-plane', {
        width: Math.min(d.largura, 1.4), height: 0.14,
        position: '0 ' + (-d.altura / 2 - borda - 0.14) + ' 0.01',
        material: 'color: #f3f3f0; shader: flat'
      });
      var texto = document.createElement('a-entity');
      texto.setAttribute('mixin', 'texto-cena');
      texto.setAttribute('position', '0 0 0.005');
      texto.setAttribute('text', {
        value: d.legenda, align: 'center', color: '#1e2124',
        width: Math.min(d.largura, 1.4) * 0.95, wrapCount: 26
      });
      placa.appendChild(texto);
    }
  },

  motivo_liso: function () {},

  /* Três faixas horizontais */
  motivo_faixas: function (d) {
    var h = d.altura * 0.22;
    for (var i = 0; i < 3; i++) {
      this.criar('a-plane', {
        width: d.largura * 0.8, height: h,
        position: '0 ' + ((1 - i) * h * 1.3) + ' 0.028',
        material: 'color: ' + d.cores[i % d.cores.length] + '; roughness: 0.95'
      });
    }
  },

  /* Retângulos sobrepostos, em composição geométrica */
  motivo_blocos: function (d) {
    var w = d.largura, h = d.altura;
    var blocos = [
      [-0.2, 0.15, 0.45, 0.5], [0.22, -0.05, 0.38, 0.62], [-0.05, -0.28, 0.6, 0.2]
    ];
    blocos.forEach(function (b, i) {
      this.criar('a-plane', {
        width: w * b[2], height: h * b[3],
        position: (w * b[0]) + ' ' + (h * b[1]) + ' ' + (0.028 + i * 0.001),
        material: 'color: ' + d.cores[i % d.cores.length] + '; roughness: 0.95'
      });
    }, this);
  },

  /* Céu, chão e silhuetas de construções */
  motivo_paisagem: function (d) {
    var w = d.largura, h = d.altura;
    this.criar('a-plane', {
      width: w, height: h * 0.35, position: '0 ' + (-h * 0.325) + ' 0.028',
      material: 'color: ' + d.cores[1] + '; roughness: 0.95'
    });
    var predios = [[-0.3, 0.16, 0.3], [-0.08, 0.2, 0.42], [0.18, 0.14, 0.26], [0.34, 0.1, 0.34]];
    predios.forEach(function (p) {
      var altura = h * p[2];
      this.criar('a-plane', {
        width: w * p[1], height: altura,
        position: (w * p[0]) + ' ' + (-h * 0.15 + altura / 2) + ' 0.029',
        material: 'color: ' + d.cores[0] + '; roughness: 0.95'
      });
    }, this);
  },

  criar: function (tipo, atributos) {
    var el = document.createElement(tipo);
    Object.keys(atributos).forEach(function (nome) { el.setAttribute(nome, atributos[nome]); });
    this.el.appendChild(el);
    return el;
  }
});
