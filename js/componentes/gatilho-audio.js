/* =====================================================================
   COMPONENTE: gatilho-audio  (spatial audio trigger)
   ---------------------------------------------------------------------
   Liga um <a-sound> posicional a um ponto de interesse.

   O <a-sound> fica SEM arquivo ("src") no HTML de propósito:
   - nada é baixado antes de o visitante pedir (carregamento mais rápido);
   - não aparecem erros 404 enquanto os áudios não existem.
   Quando o visitante clica em "Ouvir narração" na ficha, o sistema
   audio-museu coloca o arquivo do acervo no <a-sound> e toca.

   Uso:
   <a-sound gatilho-audio="poi: P02; tipo: narracao" position="0 1.6 -5"></a-sound>
   ===================================================================== */

AFRAME.registerComponent('gatilho-audio', {
  schema: {
    poi: { type: 'string' },
    tipo: { default: 'narracao', oneOf: ['narracao', 'audiodescricao'] }
  },

  init: function () {
    // Som posicional: diminui com a distância, como se viesse do objeto.
    this.el.setAttribute('sound', {
      autoplay: false,
      positional: true,
      refDistance: 2,
      rolloffFactor: 1,
      volume: 1
    });
    this.el.sceneEl.systems['audio-museu'].registrarGatilho(this.data.poi, this.data.tipo, this.el);
  }
});
