/* =====================================================================
   COMPONENTE: porta-sala
   ---------------------------------------------------------------------
   Transforma uma porta (ou um botão 3D) em passagem para outra sala.

   Ao clicar em qualquer parte clicável da porta:
   1. a folha gira na dobradiça e a porta abre (mostra a passagem escura);
   2. a tela escurece por um instante (componente estado-visita);
   3. o visitante aparece dentro da sala de destino;
   4. a porta volta a ficar fechada, pronta para a próxima vez.

   Com a preferência "trocar de sala sem animação" ligada, ou em
   entidades sem dobradiça (botões e linhas do mapa), a troca é direta.

   Ao passar o cursor, a porta clareia um pouco e a interface mostra
   "Clique para entrar: <sala>" (evento 'porta-em-foco').

   Uso:
   <a-entity porta-sala="destino: arquitetura" position="-4.5 0 -9.94">
     <a-entity class="dobradica"> folha e maçaneta </a-entity> ...
   </a-entity>
   ===================================================================== */

AFRAME.registerComponent('porta-sala', {
  schema: {
    destino: { type: 'string' },
    anguloAbertura: { default: -100 }, // negativo: abre para o lado do visitante
    duracaoAbertura: { default: 550 }  // ms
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
    this.definirDestaque(0.18);
    var sala = MUSEU.salas[this.data.destino];
    this.el.sceneEl.emit('porta-em-foco', { destino: this.data.destino, nome: sala ? sala.nome : '' });
  },

  aoSair: function () {
    this.definirDestaque(0);
    this.el.sceneEl.emit('porta-sem-foco', { destino: this.data.destino });
  },

  /* Clareia a folha (ou o botão) quando o cursor está em cima. */
  definirDestaque: function (intensidade) {
    var alvos = this.el.querySelectorAll('.clicavel, .clicavel-inativo');
    for (var i = 0; i < alvos.length; i++) {
      var malha = alvos[i].getObject3D('mesh');
      if (malha && malha.material && malha.material.emissive) {
        malha.material.emissive.setRGB(intensidade, intensidade * 0.85, intensidade * 0.6);
      }
    }
  },

  aoClicar: function () {
    if (this.abrindo) { return; }
    this.audio.bipConfirmacao();
    this.definirDestaque(0);

    var semAnimacao = !this.dobradica || this.estado.preferencias.trocaInstantanea;
    if (semAnimacao) {
      this.estado.irPara(this.data.destino);
      return;
    }

    // Abre a porta e, ao terminar, troca de sala.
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

      // Fecha a porta depois que a tela escureceu (o visitante não vê).
      setTimeout(function () {
        self.dobradica.removeAttribute('animation__abrir');
        self.dobradica.object3D.rotation.set(0, 0, 0);
        self.abrindo = false;
      }, self.estado.data.duracaoFade + 100);
    });
  }
});
