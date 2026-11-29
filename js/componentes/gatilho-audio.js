/* Componente gatilho-audio (áudio espacial de um POI)
   Configura um <a-sound> posicional e o registra no sistema audio-museu.
   O <a-sound> fica sem arquivo no HTML: o sistema define o src só quando o
   visitante pede para ouvir. Assim nada é baixado antes da hora e não há
   erros enquanto os arquivos de áudio não existem.

   Uso: <a-sound gatilho-audio="poi: P02; tipo: narracao" autoplay="false"></a-sound>
   TODO: os caminhos esperados (assets/audio/pXX-narracao.mp3) estão em js/dados/acervo.js. */

AFRAME.registerComponent('gatilho-audio', {
  schema: {
    poi: { type: 'string' },
    tipo: { default: 'narracao', oneOf: ['narracao', 'audiodescricao'] }
  },

  init: function () {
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
