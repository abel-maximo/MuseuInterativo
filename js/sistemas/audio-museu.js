/* =====================================================================
   SISTEMA: audio-museu
   ---------------------------------------------------------------------
   Controla todo o som do museu:
   - O áudio começa DESLIGADO e só toca quando o visitante pede (AP1 2.5),
     para não atrapalhar quem usa leitor de tela.
   - Toca um som por vez: pedir outro para o anterior.
   - Na visita 3D, usa o <a-sound> posicional do POI (som "vem" do objeto).
     No catálogo, usa um <audio> comum (sem posição).
   - Emite um "bip" curto de confirmação, só se o visitante ligar essa opção.

   Eventos emitidos na cena:
   - 'audio-iniciado'  detail: { poi, tipo }
   - 'audio-parado'
   ===================================================================== */

AFRAME.registerSystem('audio-museu', {
  init: function () {
    this.gatilhos = {};      // "P02:narracao" -> elemento <a-sound>
    this.atual = null;       // { tipo: 'posicional' | 'html', el | audio }
    this.contexto = null;    // AudioContext do bip (criado sob demanda)
  },

  /* Chamado pelo componente gatilho-audio de cada <a-sound> */
  registrarGatilho: function (poiId, tipo, el) {
    this.gatilhos[poiId + ':' + tipo] = el;
  },

  /* -------------------------------------------------------------------
     Toca a mídia de um POI. tipo: 'narracao' | 'audiodescricao'.
     modo: 'cena' (posicional) ou 'catalogo' (sem posição).
     Retorna { ok, mensagem } para a interface mostrar o resultado.
     ------------------------------------------------------------------- */
  tocar: function (poiId, tipo, modo) {
    var poi = MUSEU.poi(poiId);
    var midia = poi && poi.midia[tipo];

    if (!midia) {
      return { ok: false, mensagem: 'Este ponto não tem esse tipo de áudio.' };
    }
    if (!midia.disponivel) {
      return { ok: false, mensagem: 'Este áudio ainda não foi adicionado ao museu.' };
    }

    this.parar();

    var gatilho = this.gatilhos[poiId + ':' + tipo];
    if (modo !== 'catalogo' && gatilho) {
      // Define o arquivo só agora: nada é baixado antes de o visitante pedir.
      gatilho.setAttribute('sound', 'src', 'url(' + midia.arquivo + ')');
      gatilho.components.sound.playSound(); // toca assim que terminar de carregar
      this.atual = { tipo: 'posicional', el: gatilho };
    } else {
      var audio = new Audio(midia.arquivo);
      audio.play().catch(function (erro) {
        console.warn('[audio-museu] Não foi possível tocar:', erro);
      });
      this.atual = { tipo: 'html', audio: audio };
    }

    this.el.emit('audio-iniciado', { poi: poiId, tipo: tipo });
    return { ok: true, mensagem: 'Tocando. Use "Parar áudio" para interromper.' };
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

  /* Bip curto gerado por código (não precisa de arquivo de áudio). */
  bipConfirmacao: function () {
    var estado = this.el.systems['estado-visita'];
    if (!estado.preferencias.somConfirmacao) { return; }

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
