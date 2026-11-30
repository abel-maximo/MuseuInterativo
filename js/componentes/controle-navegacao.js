/* Mantém o visitante dentro da sala, bloqueia o andar no panorama e gira a vista com Q e E. */

AFRAME.registerComponent('controle-navegacao', {
  schema: {
    passoGiro: { default: 30 } // graus
  },

  init: function () {
    this.estado = this.el.sceneEl.systems['estado-visita'];
    this.posicaoMundo = new THREE.Vector3();
    this.aoTeclar = this.aoTeclar.bind(this);
    this.el.sceneEl.addEventListener('sala-alterada', this.atualizarMovimento.bind(this));
  },

  play: function () {
    window.addEventListener('keydown', this.aoTeclar);
  },

  pause: function () {
    window.removeEventListener('keydown', this.aoTeclar);
  },

  atualizarMovimento: function () {
    var sala = MUSEU.salas[this.estado.salaAtual];
    var podeAndar = !!sala && !sala.observadorFixo && !this.estado.controlesBloqueados;
    this.el.setAttribute('wasd-controls', 'enabled', podeAndar);
  },

  aoTeclar: function (evento) {
    if (this.estado.controlesBloqueados) { return; }
    if (evento.target.closest && evento.target.closest('input, textarea, select, dialog')) { return; }

    var tecla = evento.key.toLowerCase();
    if (tecla !== 'q' && tecla !== 'e') { return; }

    var sentido = tecla === 'q' ? 1 : -1;
    var rig = this.el.parentNode.object3D;
    rig.rotation.y += THREE.MathUtils.degToRad(this.data.passoGiro * sentido);
  },

  /* Limites da sala */
  tick: function () {
    var sala = MUSEU.salas[this.estado.salaAtual];
    if (!sala) { return; }

    var camera = this.el.object3D;
    var rig = this.el.parentNode.object3D;
    var lim = sala.limites;

    camera.getWorldPosition(this.posicaoMundo);
    var x = THREE.MathUtils.clamp(this.posicaoMundo.x, lim.minX, lim.maxX);
    var z = THREE.MathUtils.clamp(this.posicaoMundo.z, lim.minZ, lim.maxZ);

    if (x !== this.posicaoMundo.x || z !== this.posicaoMundo.z) {
      this.posicaoMundo.set(x, this.posicaoMundo.y, z);
      rig.worldToLocal(this.posicaoMundo);
      camera.position.x = this.posicaoMundo.x;
      camera.position.z = this.posicaoMundo.z;
    }
  }
});
