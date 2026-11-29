/* Componente medidor-desempenho (fica na a-scene)
   Exibe um contador de FPS no canto inferior esquerdo da tela.
   O contador é informativo: o projeto não adota meta numérica de FPS.
   No console, MUSEU.metricas() retorna FPS, draw calls, triângulos e sala atual. */

AFRAME.registerComponent('medidor-desempenho', {
  schema: {
    intervalo: { default: 500 } // ms entre atualizações
  },

  init: function () {
    var self = this;
    this.quadros = 0;
    this.ultimo = performance.now();
    this.fps = 0;

    this.painel = document.createElement('p');
    this.painel.className = 'medidor';
    this.painel.setAttribute('aria-hidden', 'true');
    this.painel.textContent = 'FPS --';
    document.body.appendChild(this.painel);

    MUSEU.metricas = function () {
      var info = self.el.renderer.info;
      return {
        fps: self.fps,
        drawCalls: info.render.calls,
        triangulos: info.render.triangles,
        sala: self.el.systems['estado-visita'].salaAtual
      };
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
    this.painel.textContent = 'FPS ' + this.fps;
  },

  remove: function () {
    this.painel.remove();
  }
});
