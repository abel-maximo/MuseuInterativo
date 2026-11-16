/* =====================================================================
   COMPONENTE: ficha-vr
   ---------------------------------------------------------------------
   Dentro do óculos (modo VR) o HTML não aparece. Este componente mostra
   uma versão 3D da ficha: um painel-museu que surge à frente do
   visitante, com título, apresentação e fonte, e um botão "Fechar".

   Fora do VR ele fica escondido e quem mostra a ficha é o HTML.
   Uso: <a-entity id="ficha-vr" ficha-vr></a-entity>
   ===================================================================== */

AFRAME.registerComponent('ficha-vr', {
  schema: {
    distancia: { default: 1.4 } // metros à frente do visitante
  },

  init: function () {
    this.el.setAttribute('visible', false);
    this.el.setAttribute('painel-museu', {
      suporte: false, inclinacao: 0, alturaCentro: 0, largura: 1.2, altura: 0.9
    });

    // Botão "Fechar" abaixo do painel
    this.botao = document.createElement('a-entity');
    this.botao.setAttribute('position', '0 -0.6 0.02');
    var caixa = document.createElement('a-box');
    caixa.setAttribute('class', 'clicavel-inativo');
    caixa.setAttribute('width', 0.5);
    caixa.setAttribute('height', 0.16);
    caixa.setAttribute('depth', 0.03);
    caixa.setAttribute('material', 'color: #e8892b; shader: flat');
    var rotulo = document.createElement('a-entity');
    rotulo.setAttribute('mixin', 'texto-cena');
    rotulo.setAttribute('position', '0 0 0.02');
    rotulo.setAttribute('text', { value: 'Fechar', align: 'center', color: '#231d17', width: 0.8, wrapCount: 12 });
    this.botao.appendChild(caixa);
    this.botao.appendChild(rotulo);
    this.el.appendChild(this.botao);
    this.caixa = caixa;

    this.posicao = new THREE.Vector3();
    this.direcao = new THREE.Vector3();

    this.aoSolicitar = this.aoSolicitar.bind(this);
    this.fechar = this.fechar.bind(this);
    this.el.sceneEl.addEventListener('ficha-solicitada', this.aoSolicitar);
    this.el.sceneEl.addEventListener('exit-vr', this.fechar);
    this.el.sceneEl.addEventListener('sala-alterada', this.fechar);
    this.botao.addEventListener('click', this.fechar);
  },

  aoSolicitar: function (evento) {
    if (!this.el.sceneEl.is('vr-mode')) { return; }
    var poi = MUSEU.poi(evento.detail.poi);
    if (!poi) { return; }

    this.el.setAttribute('painel-museu', {
      titulo: poi.titulo,
      subtitulo: MUSEU.salas[poi.sala].nome,
      texto: poi.apresentacao + '\n\nFonte: ' + poi.fonte
    });

    // Posiciona o painel à frente do olhar, na altura dos olhos, virado para o visitante.
    var camera = document.getElementById('camera').object3D;
    camera.getWorldPosition(this.posicao);
    camera.getWorldDirection(this.direcao); // no three.js, a câmera olha para -Z
    this.direcao.y = 0;
    this.direcao.normalize().multiplyScalar(-this.data.distancia);
    this.el.object3D.position.copy(this.posicao).add(this.direcao);
    this.el.object3D.lookAt(this.posicao.x, this.el.object3D.position.y, this.posicao.z);

    this.el.setAttribute('visible', true);
    this.alternarClique(true);
  },

  fechar: function () {
    this.el.setAttribute('visible', false);
    this.alternarClique(false);
  },

  /* O botão só é clicável enquanto a ficha está visível. */
  alternarClique: function (ativo) {
    this.caixa.classList.toggle('clicavel', ativo);
    this.caixa.classList.toggle('clicavel-inativo', !ativo);
    this.el.sceneEl.systems['estado-visita'].atualizarRaycasters();
  }
});
