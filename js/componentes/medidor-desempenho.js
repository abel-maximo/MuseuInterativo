/* =====================================================================
   COMPONENTE: medidor-desempenho  (fica na a-scene)
   ---------------------------------------------------------------------
   Mostra métricas para os testes de desempenho (RNF01, RNF02):
   FPS, chamadas de desenho (draw calls), triângulos, geometrias,
   texturas e o tempo de carregamento da cena.

   Fica desligado na visita normal. Para ligar, abra a página com
   ?desempenho no endereço:  http://localhost:8000/?desempenho

   Os mesmos números ficam disponíveis no console: MUSEU.metricas()
   ===================================================================== */

AFRAME.registerComponent('medidor-desempenho', {
  schema: {
    intervalo: { default: 500 } // ms entre atualizações do painel
  },

  init: function () {
    this.ativo = /[?&]desempenho/.test(window.location.search);
    this.quadros = 0;
    this.ultimo = performance.now();
    this.fps = 0;
    this.dados = {};

    var cena = this.el;
    var self = this;
    cena.addEventListener('loaded', function () {
      // performance.now() conta desde o início da navegação da página
      self.dados.carregamentoMs = Math.round(performance.now());
    });

    MUSEU.metricas = function () { return self.coletar(); };

    if (this.ativo) {
      this.painel = document.createElement('pre');
      this.painel.className = 'medidor';
      this.painel.setAttribute('aria-hidden', 'true');
      document.body.appendChild(this.painel);
    }
  },

  coletar: function () {
    var info = this.el.renderer.info;
    return {
      fps: this.fps,
      drawCalls: info.render.calls,
      triangulos: info.render.triangles,
      geometrias: info.memory.geometries,
      texturas: info.memory.textures,
      carregamentoMs: this.dados.carregamentoMs,
      sala: this.el.systems['estado-visita'].salaAtual
    };
  },

  tick: function () {
    this.quadros++;
    var agora = performance.now();
    var passou = agora - this.ultimo;
    if (passou < this.data.intervalo) { return; }

    this.fps = Math.round((this.quadros * 1000) / passou);
    this.quadros = 0;
    this.ultimo = agora;

    if (this.painel) {
      var m = this.coletar();
      this.painel.textContent =
        'FPS ........... ' + m.fps + '\n' +
        'Draw calls .... ' + m.drawCalls + '\n' +
        'Triângulos .... ' + m.triangulos + '\n' +
        'Geometrias .... ' + m.geometrias + '\n' +
        'Texturas ...... ' + m.texturas + '\n' +
        'Carregamento .. ' + (m.carregamentoMs || '…') + ' ms\n' +
        'Sala .......... ' + m.sala;
    }
  }
});
