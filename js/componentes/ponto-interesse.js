/* =====================================================================
   COMPONENTE: ponto-interesse  (hotspot de um POI)
   ---------------------------------------------------------------------
   Cria o marcador laranja de um ponto de interesse e cuida da interação:
   - esfera laranja + anel pulsando + nome do ponto logo acima;
   - ao passar o cursor (mouseenter): marcador cresce e brilha;
   - ao clicar (click) ou olhar fixo no HMD: abre a ficha do POI.

   O nome vem do acervo (js/dados/acervo.js), então basta informar o id:
   <a-entity ponto-interesse="poi: P02" position="0 1.9 -5"></a-entity>

   AP1 2.5: "hotspots grandes e com nome" facilitam o clique com o mouse.
   ===================================================================== */

AFRAME.registerComponent('ponto-interesse', {
  schema: {
    poi: { type: 'string' },
    cor: { type: 'color', default: '#e8892b' },
    raio: { default: 0.16 },
    rotulo: { default: true },     // mostrar o nome acima do marcador
    larguraRotulo: { default: 2.4 }
  },

  init: function () {
    var dados = MUSEU.poi(this.data.poi);
    if (!dados) {
      console.warn('[ponto-interesse] POI não encontrado no acervo:', this.data.poi);
      return;
    }
    this.dados = dados;
    this.estado = this.el.sceneEl.systems['estado-visita'];
    this.audio = this.el.sceneEl.systems['audio-museu'];

    this.criarVisual();

    this.aoEntrar = this.aoEntrar.bind(this);
    this.aoSair = this.aoSair.bind(this);
    this.aoClicar = this.aoClicar.bind(this);
  },

  criarVisual: function () {
    var d = this.data;

    // Esfera: a área clicável principal.
    this.esfera = document.createElement('a-sphere');
    this.esfera.setAttribute('radius', d.raio);
    this.esfera.setAttribute('segments-width', 16);   // poucos polígonos: é só um marcador
    this.esfera.setAttribute('segments-height', 12);
    this.esfera.setAttribute('material',
      'color: ' + d.cor + '; roughness: 0.4; emissive: ' + d.cor + '; emissiveIntensity: 0.25');
    this.esfera.classList.add('clicavel');
    this.esfera.dataset.poi = d.poi;
    this.el.appendChild(this.esfera);

    // Anel ao redor: pulsa devagar para indicar "isto é clicável".
    this.anel = document.createElement('a-ring');
    this.anel.setAttribute('radius-inner', d.raio * 1.35);
    this.anel.setAttribute('radius-outer', d.raio * 1.55);
    this.anel.setAttribute('segments-theta', 32);
    this.anel.setAttribute('segments-phi', 1);   // anel plano: 1 faixa basta (o padrão 10 gera 10x mais triângulos)
    this.anel.setAttribute('material',
      'color: ' + d.cor + '; opacity: 0.75; transparent: true; side: double; shader: flat');
    this.anel.classList.add('clicavel');
    if (!this.estado.preferencias.trocaInstantanea) {
      this.anel.setAttribute('animation__pulso',
        'property: scale; from: 1 1 1; to: 1.2 1.2 1.2; dir: alternate; loop: true; dur: 1400; easing: easeInOutSine');
    }
    this.el.appendChild(this.anel);

    // Nome do ponto (com acentos, graças à fonte MSDF do projeto).
    if (d.rotulo) {
      this.textoRotulo = document.createElement('a-entity');
      this.textoRotulo.setAttribute('mixin', 'texto-cena');
      this.textoRotulo.setAttribute('text', {
        value: this.dados.rotulo,
        align: 'center',
        width: d.larguraRotulo,
        color: '#efe6d4'
      });
      this.textoRotulo.setAttribute('position', '0 ' + (d.raio + 0.18) + ' 0');
      this.el.appendChild(this.textoRotulo);

      // Fundo escuro atrás do nome: garante contraste em qualquer parede.
      var fundo = document.createElement('a-plane');
      fundo.setAttribute('width', Math.max(0.5, this.dados.rotulo.length * 0.075 + 0.2));
      fundo.setAttribute('height', 0.17);
      fundo.setAttribute('position', '0 ' + (d.raio + 0.18) + ' -0.005');
      fundo.setAttribute('material', 'color: #231d17; opacity: 0.85; transparent: true; shader: flat');
      fundo.classList.add('clicavel');
      this.el.appendChild(fundo);
    }
  },

  play: function () {
    if (!this.dados) { return; }
    // click/mouseenter disparados em qualquer filho sobem até esta entidade.
    this.el.addEventListener('mouseenter', this.aoEntrar);
    this.el.addEventListener('mouseleave', this.aoSair);
    this.el.addEventListener('click', this.aoClicar);
  },

  pause: function () {
    this.el.removeEventListener('mouseenter', this.aoEntrar);
    this.el.removeEventListener('mouseleave', this.aoSair);
    this.el.removeEventListener('click', this.aoClicar);
  },

  /* Feedback visual: o marcador cresce e brilha mais. */
  aoEntrar: function () {
    this.esfera.object3D.scale.setScalar(1.25);
    this.esfera.setAttribute('material', 'emissiveIntensity', 0.6);
    this.el.sceneEl.emit('poi-em-foco', { poi: this.data.poi, titulo: this.dados.titulo });
  },

  aoSair: function () {
    this.esfera.object3D.scale.setScalar(1);
    this.esfera.setAttribute('material', 'emissiveIntensity', 0.25);
    this.el.sceneEl.emit('poi-sem-foco', { poi: this.data.poi });
  },

  aoClicar: function () {
    this.audio.bipConfirmacao();
    this.estado.abrirFicha(this.data.poi, 'cena');
  }
});
