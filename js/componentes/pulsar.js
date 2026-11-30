/* Pulsação suave de escala. */

AFRAME.registerComponent('pulsar', {
  schema: {
    amplitude: { default: 0.15 },
    periodo: { default: 1600 } // ms
  },

  init: function () {
    this.estado = this.el.sceneEl.systems['estado-visita'];
    this.reduzMovimento = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  },

  tick: function (tempo) {
    var parado = this.reduzMovimento || this.estado.preferencias.trocaInstantanea;
    var fator = parado ? 0 : (1 - Math.cos((tempo / this.data.periodo) * Math.PI * 2)) / 2;
    this.el.object3D.scale.setScalar(1 + this.data.amplitude * fator);
  },

  remove: function () {
    this.el.object3D.scale.setScalar(1);
  }
});
