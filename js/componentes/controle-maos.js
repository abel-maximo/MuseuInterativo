/* =====================================================================
   COMPONENTE: controle-maos  (fica no rig "visitante")
   ---------------------------------------------------------------------
   Sessão WebXR opcional com HMD (RF12), com fallback para mouse/teclado.

   - Cria um laser em cada mão (laser-controls): o gatilho do controle
     funciona como o clique do mouse em pontos, portas e botões.
   - Se o HMD não tiver controles, liga o cursor por OLHAR: olhar fixo
     em um ponto por 1,5 s seleciona (AP1: a-cursor por olhar no HMD).
   - Analógico para a esquerda/direita gira a vista em passos de 30º
     (snap turn, mais confortável que giro contínuo).
   - Fora do VR nada disso aparece: o mouse e o teclado seguem valendo.
   ===================================================================== */

AFRAME.registerComponent('controle-maos', {
  schema: {
    passoGiro: { default: 30 },
    tempoOlhar: { default: 1500 } // ms de olhar fixo para selecionar
  },

  init: function () {
    var cena = this.el.sceneEl;
    this.controlesConectados = 0;
    this.giroLiberado = true;

    // Lasers das mãos (aparecem só quando um controle se conecta)
    this.maos = ['left', 'right'].map(function (lado) {
      var mao = document.createElement('a-entity');
      mao.setAttribute('id', 'mao-' + (lado === 'left' ? 'esquerda' : 'direita'));
      mao.setAttribute('laser-controls', { hand: lado });
      mao.setAttribute('raycaster', { objects: '.clicavel', far: 30, lineColor: '#e8892b', lineOpacity: 0.8 });
      this.el.appendChild(mao);
      return mao;
    }, this);

    // Cursor por olhar: um anel no centro da visão, desligado por padrão
    this.cursorOlhar = document.createElement('a-entity');
    this.cursorOlhar.setAttribute('id', 'cursor-olhar');
    this.cursorOlhar.setAttribute('position', '0 0 -1');
    this.cursorOlhar.setAttribute('geometry', 'primitive: ring; radiusInner: 0.012; radiusOuter: 0.018');
    this.cursorOlhar.setAttribute('material', 'color: #efe6d4; shader: flat');
    this.cursorOlhar.setAttribute('cursor', { fuse: true, fuseTimeout: this.data.tempoOlhar });
    this.cursorOlhar.setAttribute('raycaster', { objects: '.clicavel', far: 30, enabled: false });
    this.cursorOlhar.setAttribute('visible', false);
    // Encolhe enquanto "carrega" a seleção por olhar
    this.cursorOlhar.setAttribute('animation__carregando',
      'property: scale; startEvents: fusing; from: 1 1 1; to: 0.3 0.3 0.3; dur: ' + this.data.tempoOlhar + '; easing: linear');
    this.cursorOlhar.setAttribute('animation__solto',
      'property: scale; startEvents: mouseleave; to: 1 1 1; dur: 200');
    document.getElementById('camera').appendChild(this.cursorOlhar);

    // Cursor fica laranja sobre algo clicável (feedback de "cursor ativo")
    this.cursorOlhar.addEventListener('mouseenter', function (e) {
      e.target.setAttribute('material', 'color', '#e8892b');
    });
    this.cursorOlhar.addEventListener('mouseleave', function (e) {
      e.target.setAttribute('material', 'color', '#efe6d4');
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

  /* Decide qual forma de seleção vale agora. */
  atualizar: function () {
    var emVR = this.el.sceneEl.is('vr-mode');
    var usarOlhar = emVR && this.controlesConectados === 0;

    this.cursorOlhar.setAttribute('raycaster', 'enabled', usarOlhar);
    this.cursorOlhar.setAttribute('visible', usarOlhar);
    // O cursor do mouse não faz sentido dentro do óculos
    document.getElementById('cursor-mouse').setAttribute('raycaster', 'enabled', !emVR);
  },

  /* Analógico para os lados: gira 30º e espera voltar ao centro. */
  aoGirar: function (evento) {
    var x = evento.detail.x;
    if (Math.abs(x) < 0.3) { this.giroLiberado = true; return; }
    if (!this.giroLiberado || Math.abs(x) < 0.75) { return; }
    this.giroLiberado = false;
    var sentido = x > 0 ? -1 : 1;
    this.el.object3D.rotation.y += THREE.MathUtils.degToRad(this.data.passoGiro * sentido);
  }
});
