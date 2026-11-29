/* Componente porta-sala (portal entre ambientes)
   Faz de uma porta, botão 3D ou linha do mapa uma passagem para outra sala.
   No clique, a folha gira na dobradiça (.dobradica), a tela escurece e o
   sistema estado-visita leva o visitante à sala de destino (T02, T03).
   Sem dobradiça, ou com "trocar de sala sem animação", a troca é direta.

   Uso: <a-entity porta-sala="destino: arquitetura"> ... </a-entity> */

AFRAME.registerComponent('porta-sala', {
  schema: {
    destino: { type: 'string' },
    anguloAbertura: { default: -100 },
    duracaoAbertura: { default: 550 } // ms
  },

  init: function () {
    this.estado = this.el.sceneEl.systems['estado-visita'];
    this.audio = this.el.sceneEl.systems['audio-museu'];
    this.dobradica = this.el.querySelector('.dobradica');
    this.abrindo = false;

    this.aoClicar = this.aoClicar.bind(this);
    this.aoEntrar = this.aoEntrar.bind(this);
    this.aoSair = this.aoSair.bind(this);
  },

  play: function () {
    this.el.addEventListener('click', this.aoClicar);
    this.el.addEventListener('mouseenter', this.aoEntrar);
    this.el.addEventListener('mouseleave', this.aoSair);
  },

  pause: function () {
    this.el.removeEventListener('click', this.aoClicar);
    this.el.removeEventListener('mouseenter', this.aoEntrar);
    this.el.removeEventListener('mouseleave', this.aoSair);
  },

  aoEntrar: function () {
    this.definirDestaque(0.2);
    var sala = MUSEU.salas[this.data.destino];
    this.el.sceneEl.emit('porta-em-foco', { destino: this.data.destino, nome: sala ? sala.nome : '' });
  },

  aoSair: function () {
    this.definirDestaque(0);
    this.el.sceneEl.emit('porta-sem-foco', { destino: this.data.destino });
  },

  /* Clareia as partes clicáveis enquanto o cursor está sobre elas. */
  definirDestaque: function (intensidade) {
    var alvos = this.el.querySelectorAll('.clicavel, .clicavel-inativo');
    for (var i = 0; i < alvos.length; i++) {
      var malha = alvos[i].getObject3D('mesh');
      if (malha && malha.material && malha.material.emissive) {
        malha.material.emissive.setRGB(intensidade, intensidade * 0.9, intensidade * 0.6);
      }
    }
  },

  aoClicar: function () {
    if (this.abrindo) { return; }
    this.audio.bipConfirmacao();
    this.definirDestaque(0);

    if (!this.dobradica || this.estado.preferencias.trocaInstantanea) {
      this.estado.irPara(this.data.destino);
      return;
    }

    var self = this;
    this.abrindo = true;
    this.dobradica.setAttribute('animation__abrir', {
      property: 'rotation',
      from: '0 0 0',
      to: '0 ' + this.data.anguloAbertura + ' 0',
      dur: this.data.duracaoAbertura,
      easing: 'easeOutCubic'
    });

    this.dobradica.addEventListener('animationcomplete__abrir', function aoAbrir () {
      self.dobradica.removeEventListener('animationcomplete__abrir', aoAbrir);
      self.estado.irPara(self.data.destino);

      // Fecha a porta enquanto a tela está escura.
      setTimeout(function () {
        self.dobradica.removeAttribute('animation__abrir');
        self.dobradica.object3D.rotation.set(0, 0, 0);
        self.abrindo = false;
      }, self.estado.data.duracaoFade + 100);
    });
  }
});
