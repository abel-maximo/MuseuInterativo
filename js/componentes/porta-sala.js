/* =====================================================================
   COMPONENTE: porta-sala
   ---------------------------------------------------------------------
   Transforma uma porta (ou um botão 3D) em passagem para outra sala.
   Ao clicar em qualquer parte clicável da porta, o visitante é
   teletransportado para a sala de destino.

   Uso:
   <a-entity porta-sala="destino: arquitetura" position="-4.5 0 -9.94">
     ... batente, folha, maçaneta e placa (ver index.html) ...
   </a-entity>
   ===================================================================== */

AFRAME.registerComponent('porta-sala', {
  schema: {
    destino: { type: 'string' }
  },

  init: function () {
    this.estado = this.el.sceneEl.systems['estado-visita'];
    this.aoClicar = this.aoClicar.bind(this);
  },

  play: function () {
    this.el.addEventListener('click', this.aoClicar);
  },

  pause: function () {
    this.el.removeEventListener('click', this.aoClicar);
  },

  aoClicar: function () {
    this.estado.irPara(this.data.destino);
  }
});
