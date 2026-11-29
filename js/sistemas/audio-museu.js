/* Sistema audio-museu
   Controla o som da visita:
   - o áudio começa desligado e só toca quando o visitante pede;
   - toca um som por vez;
   - na visita 3D usa o <a-sound> posicional do POI; no catálogo, um <audio> comum;
   - emite um bipe curto de confirmação, apenas se o visitante ativar essa opção.

   Eventos emitidos na cena: audio-iniciado, audio-parado. */

AFRAME.registerSystem('audio-museu', {
  init: function () {
    this.gatilhos = {};   // "P02:narracao" -> <a-sound>
    this.atual = null;
    this.contexto = null; // AudioContext do bipe, criado sob demanda
  },

  registrarGatilho: function (poiId, tipo, el) {
    this.gatilhos[poiId + ':' + tipo] = el;
  },

  /* tipo: narracao | audiodescricao. modo: cena | catalogo.
     Retorna { ok, mensagem } para a interface exibir. */
  tocar: function (poiId, tipo, modo) {
    var poi = MUSEU.poi(poiId);
    var midia = poi && poi.midia[tipo];

    if (!midia) {
      return { ok: false, mensagem: 'Este ponto não tem esse tipo de áudio.' };
    }
    if (!midia.disponivel) {
      return { ok: false, mensagem: 'Áudio ainda não disponível.' };
    }

    this.parar();

    var gatilho = this.gatilhos[poiId + ':' + tipo];
    if (modo !== 'catalogo' && gatilho) {
      gatilho.setAttribute('sound', 'src', 'url(' + midia.arquivo + ')');
      gatilho.components.sound.playSound();
      this.atual = { tipo: 'posicional', el: gatilho };
    } else {
      var audio = new Audio(midia.arquivo);
      audio.play().catch(function (erro) {
        console.warn('[audio-museu] Não foi possível tocar:', erro);
      });
      this.atual = { tipo: 'html', audio: audio };
    }

    this.el.emit('audio-iniciado', { poi: poiId, tipo: tipo });
    return { ok: true, mensagem: 'Reproduzindo. Use "Parar áudio" para interromper.' };
  },

  parar: function () {
    if (!this.atual) { return; }
    if (this.atual.tipo === 'posicional') {
      this.atual.el.components.sound.stopSound();
    } else {
      this.atual.audio.pause();
    }
    this.atual = null;
    this.el.emit('audio-parado');
  },

  /* Bipe gerado com Web Audio, sem arquivo. */
  bipConfirmacao: function () {
    if (!this.el.systems['estado-visita'].preferencias.somConfirmacao) { return; }

    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) { return; }
    this.contexto = this.contexto || new Ctx();

    var agora = this.contexto.currentTime;
    var oscilador = this.contexto.createOscillator();
    var volume = this.contexto.createGain();
    oscilador.type = 'sine';
    oscilador.frequency.value = 660;
    volume.gain.setValueAtTime(0.0001, agora);
    volume.gain.exponentialRampToValueAtTime(0.08, agora + 0.01);
    volume.gain.exponentialRampToValueAtTime(0.0001, agora + 0.12);
    oscilador.connect(volume).connect(this.contexto.destination);
    oscilador.start(agora);
    oscilador.stop(agora + 0.13);
  }
});
