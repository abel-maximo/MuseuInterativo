/* Componente obra-escultura
   Monta uma escultura abstrata com primitivas (esfera, cilindro, cone e
   toro) sobre um pedestal. As formas são ilustrativas e não representam
   peças reais do acervo.

   Uso:
   <a-entity obra-escultura="tipo: coluna; cor: #8a9096" position="..."></a-entity>

   tipo: coluna | anel | equilibrio
   TODO: para usar um modelo real, trocar as primitivas por
   <a-gltf-model src="#id-do-modelo"> declarado em a-assets. */

AFRAME.registerComponent('obra-escultura', {
  schema: {
    tipo: { default: 'coluna', oneOf: ['coluna', 'anel', 'equilibrio'] },
    cor: { type: 'color', default: '#8a9096' },
    metalness: { default: 0.5 },
    roughness: { default: 0.4 },
    alturaPedestal: { default: 0.9 }
  },

  init: function () {
    var d = this.data;
    this.material = 'color: ' + d.cor + '; metalness: ' + d.metalness + '; roughness: ' + d.roughness;

    this.criar('a-box', {
      width: 0.6, height: d.alturaPedestal, depth: 0.6,
      position: '0 ' + (d.alturaPedestal / 2) + ' 0',
      material: 'color: #e4e3df; roughness: 0.9'
    }, this.el);

    var obra = this.criar('a-entity', { position: '0 ' + d.alturaPedestal + ' 0' }, this.el);
    this['tipo_' + d.tipo](obra);
  },

  /* Cilindro com anéis e esfera no topo */
  tipo_coluna: function (obra) {
    this.criar('a-cylinder', { radius: 0.09, height: 0.7, position: '0 0.35 0', 'segments-radial': 16, material: this.material }, obra);
    this.criar('a-torus', { radius: 0.12, 'radius-tubular': 0.02, position: '0 0.25 0', rotation: '90 0 0', 'segments-tubular': 24, material: this.material }, obra);
    this.criar('a-torus', { radius: 0.12, 'radius-tubular': 0.02, position: '0 0.5 0', rotation: '90 0 0', 'segments-tubular': 24, material: this.material }, obra);
    this.criar('a-sphere', { radius: 0.13, position: '0 0.83 0', 'segments-width': 20, 'segments-height': 14, material: this.material }, obra);
  },

  /* Toro na vertical apoiado em uma base cônica */
  tipo_anel: function (obra) {
    this.criar('a-cone', { 'radius-bottom': 0.16, 'radius-top': 0.05, height: 0.18, position: '0 0.09 0', 'segments-radial': 16, material: this.material }, obra);
    this.criar('a-torus', { radius: 0.24, 'radius-tubular': 0.045, position: '0 0.42 0', rotation: '0 30 0', 'segments-tubular': 32, material: this.material }, obra);
  },

  /* Formas empilhadas e giradas */
  tipo_equilibrio: function (obra) {
    this.criar('a-box', { width: 0.3, height: 0.12, depth: 0.3, position: '0 0.06 0', rotation: '0 20 0', material: this.material }, obra);
    this.criar('a-cone', { 'radius-bottom': 0.12, 'radius-top': 0, height: 0.32, position: '0.03 0.28 0', rotation: '0 0 -12', 'segments-radial': 12, material: this.material }, obra);
    this.criar('a-sphere', { radius: 0.09, position: '0.08 0.5 0', 'segments-width': 16, 'segments-height': 12, material: this.material }, obra);
    this.criar('a-cylinder', { radius: 0.02, height: 0.4, position: '-0.06 0.62 0', rotation: '0 0 35', 'segments-radial': 8, material: this.material }, obra);
  },

  criar: function (tipo, atributos, pai) {
    var el = document.createElement(tipo);
    Object.keys(atributos).forEach(function (nome) { el.setAttribute(nome, atributos[nome]); });
    pai.appendChild(el);
    return el;
  }
});
