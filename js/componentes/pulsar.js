/* Componente pulsar
   Faz a entidade aumentar e diminuir de escala de forma contínua e suave.
   Usado no anel dos marcadores de POI para indicar que são clicáveis.
   Fica parado quando o visitante pede menos movimento (preferência da
   entrada ou prefers-reduced-motion do sistema operacional). */

AFRAME.registerComponent('pulsar', {
  schema: {
    amplitude: { default: 0.15 }, // variação de escala (0.15 = até 15% maior)
    periodo: { default: 1600 }    // duração de um ciclo, em ms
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
