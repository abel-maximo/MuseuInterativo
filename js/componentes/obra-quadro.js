/* Quadro feito com primitivas: moldura, tela, composição e legenda. */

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

  /* Paisagem urbana: céu ao entardecer, sol, morros, rio, casario e igreja */
  motivo_paisagem: function (d) {
    var w = d.largura, h = d.altura, z = 0.028, self = this;
    function ret (x, y, lw, lh, cor) {
      z += 0.0005;
      self.criar('a-plane', { width: w * lw, height: h * lh, position: (w * x) + ' ' + (h * y) + ' ' + z, material: 'color: ' + cor + '; roughness: 0.95' });
    }
    function tri (a, b, c, cor) {
      z += 0.0005;
      self.criar('a-triangle', {
        'vertex-a': (w * a[0]) + ' ' + (h * a[1]) + ' 0', 'vertex-b': (w * b[0]) + ' ' + (h * b[1]) + ' 0', 'vertex-c': (w * c[0]) + ' ' + (h * c[1]) + ' 0',
        position: '0 0 ' + z, material: 'color: ' + cor + '; roughness: 0.95; side: double'
      });
    }

    ret(0, 0.4, 1, 0.2, '#7f9fb8');
    ret(0, 0.2, 1, 0.2, '#b9b4a6');
    ret(0, 0.03, 1, 0.14, '#e3bf8f');
    z += 0.0005;
    this.criar('a-circle', { radius: h * 0.07, position: (w * 0.3) + ' ' + (h * 0.13) + ' ' + z, material: 'color: #f4d27a; shader: flat' });
    tri([-0.5, -0.05], [0.15, -0.05], [-0.18, 0.2], '#7d8f6a');
    tri([-0.05, -0.05], [0.5, -0.05], [0.3, 0.14], '#6d7f5c');
    ret(0, -0.28, 1, 0.46, '#8f9e70');
    ret(0, -0.4, 1, 0.07, '#6f93ad');

    var casas = [[-0.4, 0.1, 0.1, '#efe9dc'], [-0.29, 0.09, 0.08, '#e3c36e'], [-0.19, 0.1, 0.09, '#a9c2d3'],
      [0.2, 0.1, 0.09, '#e9a27a'], [0.31, 0.09, 0.1, '#efe9dc'], [0.41, 0.09, 0.08, '#e3c36e']];
    casas.forEach(function (c) {
      ret(c[0], -0.1 + c[2] / 2, c[1], c[2], c[3]);
      tri([c[0] - c[1] / 2 - 0.01, -0.1 + c[2]], [c[0] + c[1] / 2 + 0.01, -0.1 + c[2]], [c[0], -0.1 + c[2] + 0.06], '#a0522d');
      ret(c[0], -0.1 + 0.025, 0.018, 0.05, '#3b2f2a');
    });

    ret(0, -0.02, 0.16, 0.16, '#f5f2ea');
    tri([-0.08, 0.06], [0.08, 0.06], [0, 0.13], '#f5f2ea');
    ret(0.05, 0.1, 0.05, 0.24, '#f5f2ea');
    tri([0.025, 0.22], [0.075, 0.22], [0.05, 0.28], '#a0522d');
    ret(0, -0.06, 0.03, 0.08, '#3b2f2a');
    ret(0.05, 0.15, 0.02, 0.04, '#3b2f2a');

    [[-0.46, -0.12], [0.12, -0.13], [0.47, -0.12]].forEach(function (a) {
      z += 0.0005;
      self.criar('a-circle', { radius: h * 0.045, position: (w * a[0]) + ' ' + (h * a[1]) + ' ' + z, material: 'color: #4f6b45; roughness: 1' });
    });
  },

  criar: function (tipo, atributos) {
    var el = document.createElement(tipo);
    Object.keys(atributos).forEach(function (nome) { el.setAttribute(nome, atributos[nome]); });
    this.el.appendChild(el);
    return el;
  }
});
