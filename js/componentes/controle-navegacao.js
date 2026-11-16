/* =====================================================================
   COMPONENTE: controle-navegacao  (fica na câmera)
   ---------------------------------------------------------------------
   Complementa os controles nativos do A-Frame:
   - wasd-controls: WASD ou setas para andar (fly: false = só no chão);
   - look-controls: arrastar o mouse para girar a vista.

   O que este componente acrescenta:
   1. Mantém o visitante dentro dos limites da sala (não atravessa paredes).
   2. Desliga o andar nas salas com observador fixo (panorama 360º).
   3. Teclas Q e E giram a vista em passos de 30º ("snap turn").
      Isso ajuda quem não usa mouse e causa menos enjoo que giro contínuo.
   ===================================================================== */

AFRAME.registerComponent('controle-navegacao', {
  schema: {
    passoGiro: { default: 30 } // graus por toque em Q ou E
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

  /* Liga ou desliga o andar conforme a sala e as janelas abertas. */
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

    var sentido = tecla === 'q' ? 1 : -1; // Q gira para a esquerda
    var rig = this.el.parentNode.object3D;
    rig.rotation.y += THREE.MathUtils.degToRad(this.data.passoGiro * sentido);
  },

  /* A cada quadro: se o visitante passou do limite, volta para dentro. */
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
      rig.worldToLocal(this.posicaoMundo);  // converte para coordenadas do rig
      camera.position.x = this.posicaoMundo.x;
      camera.position.z = this.posicaoMundo.z;
    }
  }
});
