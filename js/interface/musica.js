/* Música ambiente da visita: começa ao abrir o museu e pode ser desligada a qualquer momento. */

var MUSEU = window.MUSEU = window.MUSEU || {};

MUSEU.musica = (function () {
  var audio = new Audio('audio/purpose-is-glorious.mp3');
  var ligada = true;
  var suspensoes = {}; // motivos que silenciam a música temporariamente (pausa, vídeo, encerramento)

  audio.loop = true;
  audio.volume = 0.35;
  audio.preload = 'auto';

  // Sem o arquivo de música (versão publicada), os controles de música são ocultados.
  var disponivel = true;
  audio.addEventListener('error', function () {
    disponivel = false;
    ['btn-musica', 'pref-musica'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) { (el.closest('label') || el).hidden = true; }
    });
  });

  function atualizar () {
    var deveTocar = disponivel && ligada && Object.keys(suspensoes).length === 0;
    if (deveTocar && audio.paused) {
      audio.play().catch(function () { if (disponivel) { esperarInteracao(); } });
    } else if (!deveTocar && !audio.paused) {
      audio.pause();
    }
    var botao = document.getElementById('btn-musica');
    if (botao) {
      botao.setAttribute('aria-pressed', String(ligada));
      botao.querySelector('span').textContent = ligada ? 'ligada' : 'desligada';
    }
  }

  // O navegador só libera som após a primeira interação do visitante.
  function esperarInteracao () {
    function liberar () {
      document.removeEventListener('pointerdown', liberar, true);
      document.removeEventListener('keydown', liberar, true);
      atualizar();
    }
    document.addEventListener('pointerdown', liberar, true);
    document.addEventListener('keydown', liberar, true);
  }

  document.addEventListener('DOMContentLoaded', atualizar);

  return {
    definirLigada: function (valor) { ligada = valor; atualizar(); },
    alternar: function () { ligada = !ligada; atualizar(); },
    suspender: function (motivo) { suspensoes[motivo] = true; atualizar(); },
    retomar: function (motivo) { delete suspensoes[motivo]; atualizar(); },
    tocando: function () { return !audio.paused; }
  };
})();
