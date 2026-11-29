/* Componente controle-maos (fica no rig "visitante")
   Sessão WebXR opcional com óculos (RF12):
   - laser em cada mão (laser-controls); o gatilho funciona como o clique;
   - sem controles, liga o cursor por olhar: olhar fixo por 1,5 s seleciona;
   - analógico para os lados gira a vista em passos de 30°.
   Fora do modo VR nada disso aparece. */

AFRAME.registerComponent('controle-maos', {
  schema: {
    passoGiro: { default: 30 },
    tempoOlhar: { default: 1500 } // ms
  },

  init: function () {
    var cena = this.el.sceneEl;
    this.controlesConectados = 0;
    this.giroLiberado = true;

    this.maos = ['left', 'right'].map(function (lado) {
      var mao = document.createElement('a-entity');
      mao.setAttribute('id', 'mao-' + (lado === 'left' ? 'esquerda' : 'direita'));
      mao.setAttribute('laser-controls', { hand: lado });
      mao.setAttribute('raycaster', { objects: '.clicavel', far: 30, lineColor: '#f2c230', lineOpacity: 0.8 });
      this.el.appendChild(mao);
      return mao;
    }, this);

    // Cursor por olhar: anel no centro da visão, desligado por padrão
    this.cursorOlhar = document.createElement('a-entity');
    this.cursorOlhar.setAttribute('id', 'cursor-olhar');
    this.cursorOlhar.setAttribute('position', '0 0 -1');
    this.cursorOlhar.setAttribute('geometry', 'primitive: ring; radiusInner: 0.012; radiusOuter: 0.018');
    this.cursorOlhar.setAttribute('material', 'color: #f3f3f0; shader: flat');
    this.cursorOlhar.setAttribute('cursor', { fuse: true, fuseTimeout: this.data.tempoOlhar });
    this.cursorOlhar.setAttribute('raycaster', { objects: '.clicavel', far: 30, enabled: false });
    this.cursorOlhar.setAttribute('visible', false);
    this.cursorOlhar.setAttribute('animation__carregando',
      'property: scale; startEvents: fusing; from: 1 1 1; to: 0.3 0.3 0.3; dur: ' + this.data.tempoOlhar + '; easing: linear');
    this.cursorOlhar.setAttribute('animation__solto',
      'property: scale; startEvents: mouseleave; to: 1 1 1; dur: 200');
    document.getElementById('camera').appendChild(this.cursorOlhar);

    // Cursor fica amarelo sobre algo clicável
    this.cursorOlhar.addEventListener('mouseenter', function (e) {
      e.target.setAttribute('material', 'color', '#f2c230');
    });
    this.cursorOlhar.addEventListener('mouseleave', function (e) {
      e.target.setAttribute('material', 'color', '#f3f3f0');
    });

    this.atualizar = this.atualizar.bind(this);
    this.aoGirar = this.aoGirar.bind(this);

    cena.addEventListener('enter-vr', this.atualizar);
    cena.addEventListener('exit-vr', this.atualizar);
    this.maos.forEach(function (mao) {
      mao.addEventListener('controllerconnected', function () { this.controlesConectados++; this.atualizar(); }.bind(this));
      mao.addEventListener('controllerdisconnected', function () {
        this.controlesConectados = Math.max(0, this.controlesConectados - 1);
        this.atualizar();
      }.bind(this));
      mao.addEventListener('thumbstickmoved', this.aoGirar);
    }, this);
  },

  atualizar: function () {
    var emVR = this.el.sceneEl.is('vr-mode');
    var usarOlhar = emVR && this.controlesConectados === 0;

    this.cursorOlhar.setAttribute('raycaster', 'enabled', usarOlhar);
    this.cursorOlhar.setAttribute('visible', usarOlhar);
    document.getElementById('cursor-mouse').setAttribute('raycaster', 'enabled', !emVR);
  },

  /* Gira 30° e só libera outro giro quando o analógico volta ao centro. */
  aoGirar: function (evento) {
    var x = evento.detail.x;
    if (Math.abs(x) < 0.3) { this.giroLiberado = true; return; }
    if (!this.giroLiberado || Math.abs(x) < 0.75) { return; }
    this.giroLiberado = false;
    var sentido = x > 0 ? -1 : 1;
    this.el.object3D.rotation.y += THREE.MathUtils.degToRad(this.data.passoGiro * sentido);
  }
});
