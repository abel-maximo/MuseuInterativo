/* Componente ponto-interesse (hotspot de um POI)
   Cria o marcador de um ponto de interesse: esfera amarela emissiva,
   anel com o componente pulsar, nome do ponto e uma luz pontual sobre a peça.
   Ao passar o cursor, o marcador cresce; ao clicar, abre a ficha do POI.

   Uso: <a-entity ponto-interesse="poi: P02" position="0 2.1 -5"></a-entity>
   O nome exibido vem de js/dados/acervo.js. */

AFRAME.registerComponent('ponto-interesse', {
  schema: {
    poi: { type: 'string' },
    cor: { type: 'color', default: '#f2c230' },
    raio: { default: 0.16 },
    rotulo: { default: true },
    larguraRotulo: { default: 2.4 },
    luz: { default: true },
    intensidadeLuz: { default: 0.9 }
  },

  init: function () {
    this.dados = MUSEU.poi(this.data.poi);
    if (!this.dados) {
      console.warn('[ponto-interesse] POI não encontrado no acervo:', this.data.poi);
      return;
    }
    this.estado = this.el.sceneEl.systems['estado-visita'];
    this.audio = this.el.sceneEl.systems['audio-museu'];

    this.criarVisual();

    this.aoEntrar = this.aoEntrar.bind(this);
    this.aoSair = this.aoSair.bind(this);
    this.aoClicar = this.aoClicar.bind(this);
  },

  criarVisual: function () {
    var d = this.data;

    this.esfera = document.createElement('a-sphere');
    this.esfera.setAttribute('radius', d.raio);
    this.esfera.setAttribute('segments-width', 16);
    this.esfera.setAttribute('segments-height', 12);
    this.esfera.setAttribute('material',
      'color: ' + d.cor + '; roughness: 0.4; emissive: ' + d.cor + '; emissiveIntensity: 0.35');
    this.esfera.classList.add('clicavel');
    this.el.appendChild(this.esfera);

    var anel = document.createElement('a-ring');
    anel.setAttribute('radius-inner', d.raio * 1.35);
    anel.setAttribute('radius-outer', d.raio * 1.55);
    anel.setAttribute('segments-theta', 32);
    anel.setAttribute('segments-phi', 1);
    anel.setAttribute('material', 'color: ' + d.cor + '; side: double; shader: flat');
    anel.setAttribute('pulsar', '');
    anel.classList.add('clicavel');
    this.el.appendChild(anel);

    if (d.rotulo) {
      var y = d.raio + 0.18;
      var fundo = document.createElement('a-plane');
      fundo.setAttribute('width', Math.max(0.5, this.dados.rotulo.length * 0.075 + 0.2));
      fundo.setAttribute('height', 0.17);
      fundo.setAttribute('position', '0 ' + y + ' -0.005');
      fundo.setAttribute('material', 'color: #1e2124; shader: flat');
      fundo.classList.add('clicavel');
      this.el.appendChild(fundo);

      var texto = document.createElement('a-entity');
      texto.setAttribute('mixin', 'texto-cena');
      texto.setAttribute('text', { value: this.dados.rotulo, align: 'center', width: d.larguraRotulo, color: '#f3f3f0' });
      texto.setAttribute('position', '0 ' + y + ' 0');
      this.el.appendChild(texto);
    }

    // Luz de destaque acima e à frente do marcador, voltada para a peça.
    if (d.luz) {
      var luz = document.createElement('a-entity');
      luz.setAttribute('light', {
        type: 'point', color: '#fff3dc', intensity: d.intensidadeLuz, distance: 5, decay: 1.5
      });
      luz.setAttribute('position', '0 0.6 0.8');
      this.el.appendChild(luz);
    }
  },

  play: function () {
    if (!this.dados) { return; }
    this.el.addEventListener('mouseenter', this.aoEntrar);
    this.el.addEventListener('mouseleave', this.aoSair);
    this.el.addEventListener('click', this.aoClicar);
  },

  pause: function () {
    this.el.removeEventListener('mouseenter', this.aoEntrar);
    this.el.removeEventListener('mouseleave', this.aoSair);
    this.el.removeEventListener('click', this.aoClicar);
  },

  aoEntrar: function () {
    this.esfera.object3D.scale.setScalar(1.25);
    this.esfera.setAttribute('material', 'emissiveIntensity', 0.7);
    this.el.sceneEl.emit('poi-em-foco', { poi: this.data.poi, titulo: this.dados.titulo });
  },

  aoSair: function () {
    this.esfera.object3D.scale.setScalar(1);
    this.esfera.setAttribute('material', 'emissiveIntensity', 0.35);
    this.el.sceneEl.emit('poi-sem-foco', { poi: this.data.poi });
  },

  aoClicar: function () {
    this.audio.bipConfirmacao();
    this.estado.abrirFicha(this.data.poi, 'cena');
  }
});
