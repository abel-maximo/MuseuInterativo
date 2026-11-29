/* Componente sala-museu
   Representa um ambiente do museu (A0 a A3).
   - Registra a sala no sistema estado-visita.
   - Com construir: true, monta piso, teto, paredes e rodapés com primitivas.
     A parede do fundo recebe a cor de destaque da sala, para orientar o visitante.
   - Mostra ou esconde a sala: só a sala atual fica visível e clicável.

   Uso: <a-entity sala-museu="id: arquitetura; corFundo: #7f93a6" position="-40 0 0">
   Coordenadas locais: x de -7 a 7, z de -10 (fundo) a 2 (frente), altura 4,5 m. */

AFRAME.registerComponent('sala-museu', {
  schema: {
    id: { type: 'string' },
    construir: { default: true },
    largura: { default: 14 },
    profundidade: { default: 12 },
    altura: { default: 4.5 },
    corParede: { type: 'color', default: '#dcdbd6' },
    corFundo: { type: 'color', default: '#b9b6ae' },
    corPiso: { type: 'color', default: '#7b746c' },
    corTeto: { type: 'color', default: '#efefec' }
  },

  init: function () {
    this.el.sceneEl.systems['estado-visita'].registrarSala(this.data.id, this.el);
    if (this.data.construir) { this.construirEstrutura(); }
  },

  construirEstrutura: function () {
    var d = this.data;
    var meiaLargura = d.largura / 2;
    var zFrente = 2;
    var zFundo = zFrente - d.profundidade;
    var zMeio = (zFrente + zFundo) / 2;
    var meiaAltura = d.altura / 2;

    var estrutura = document.createElement('a-entity');
    estrutura.setAttribute('class', 'estrutura-sala');

    var partes = [
      { pos: [0, 0, zMeio], rot: [-90, 0, 0], w: d.largura, h: d.profundidade, cor: d.corPiso, rug: 0.85 },
      { pos: [0, d.altura, zMeio], rot: [90, 0, 0], w: d.largura, h: d.profundidade, cor: d.corTeto, rug: 1 },
      { pos: [0, meiaAltura, zFundo], rot: [0, 0, 0], w: d.largura, h: d.altura, cor: d.corFundo, rug: 1 },
      { pos: [-meiaLargura, meiaAltura, zMeio], rot: [0, 90, 0], w: d.profundidade, h: d.altura, cor: d.corParede, rug: 1 },
      { pos: [meiaLargura, meiaAltura, zMeio], rot: [0, -90, 0], w: d.profundidade, h: d.altura, cor: d.corParede, rug: 1 },
      { pos: [0, meiaAltura, zFrente], rot: [0, 180, 0], w: d.largura, h: d.altura, cor: d.corParede, rug: 1 }
    ];

    partes.forEach(function (p) {
      var el = document.createElement('a-plane');
      el.setAttribute('position', p.pos.join(' '));
      el.setAttribute('rotation', p.rot.join(' '));
      el.setAttribute('width', p.w);
      el.setAttribute('height', p.h);
      el.setAttribute('material', 'color: ' + p.cor + '; roughness: ' + p.rug + '; metalness: 0');
      estrutura.appendChild(el);
    });

    var rodapes = [
      { pos: [0, 0.075, zFundo + 0.02], rot: 0, w: d.largura },
      { pos: [-meiaLargura + 0.02, 0.075, zMeio], rot: 90, w: d.profundidade },
      { pos: [meiaLargura - 0.02, 0.075, zMeio], rot: -90, w: d.profundidade }
    ];
    rodapes.forEach(function (r) {
      var el = document.createElement('a-entity');
      el.setAttribute('mixin', 'rodape');
      el.setAttribute('geometry', 'width: ' + r.w + '; height: 0.15; depth: 0.04');
      el.setAttribute('position', r.pos.join(' '));
      el.setAttribute('rotation', '0 ' + r.rot + ' 0');
      estrutura.appendChild(el);
    });

    this.el.insertBefore(estrutura, this.el.firstChild);
  },

  /* Chamado pelo sistema estado-visita na troca de sala. */
  definirAtiva: function (ativa) {
    this.el.object3D.visible = ativa;

    var de = ativa ? 'clicavel-inativo' : 'clicavel';
    var para = ativa ? 'clicavel' : 'clicavel-inativo';
    var itens = this.el.querySelectorAll('.' + de);
    for (var i = 0; i < itens.length; i++) {
      itens[i].classList.remove(de);
      itens[i].classList.add(para);
    }
  }
});
