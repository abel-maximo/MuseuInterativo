/* =====================================================================
   COMPONENTE: sala-museu
   ---------------------------------------------------------------------
   Marca uma entidade como uma sala (ambiente) do museu.

   O que faz:
   1. Registra a sala no sistema estado-visita.
   2. Se "construir: true", monta piso, teto, quatro paredes e rodapés
      com primitivas (a mesma estrutura do museu-simples.html).
   3. Liga e desliga a sala: só a sala atual fica visível e clicável.

   Uso:
   <a-entity sala-museu="id: arquitetura" position="-40 0 0"> ... </a-entity>

   As coordenadas dos filhos são locais: z vai de -10 (parede do fundo)
   a 2 (parede da frente), x de -7 a 7, altura de 0 a 4.5.
   ===================================================================== */

AFRAME.registerComponent('sala-museu', {
  schema: {
    id: { type: 'string' },
    construir: { default: true },
    largura: { default: 14 },
    profundidade: { default: 12 },
    altura: { default: 4.5 },
    corParede: { type: 'color', default: '#8b867b' },
    corParedeDireita: { type: 'color', default: '#75716a' },
    corPiso: { type: 'color', default: '#7c6a54' },
    corTeto: { type: 'color', default: '#e2ddd2' }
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

    // TODO (AT01): trocar as primitivas abaixo pelo kit de ambiente em GLB:
    //   <a-gltf-model src="#modelo-kit-ambiente"></a-gltf-model>
    // TODO (AT03): aplicar texturas quando existirem, por exemplo:
    //   material="src: #tex-piso; normalMap: #tex-piso-normal; repeat: 4 4"
    var partes = [
      // piso e teto
      { tipo: 'a-plane', pos: [0, 0, zMeio], rot: [-90, 0, 0], w: d.largura, h: d.profundidade,
        mat: 'color: ' + d.corPiso + '; roughness: 0.9' },
      { tipo: 'a-plane', pos: [0, d.altura, zMeio], rot: [90, 0, 0], w: d.largura, h: d.profundidade,
        mat: 'color: ' + d.corTeto + '; roughness: 1' },
      // paredes: fundo, esquerda, direita (tom mais escuro) e frente
      { tipo: 'a-plane', pos: [0, meiaAltura, zFundo], rot: [0, 0, 0], w: d.largura, h: d.altura,
        mat: 'color: ' + d.corParede + '; roughness: 1' },
      { tipo: 'a-plane', pos: [-meiaLargura, meiaAltura, zMeio], rot: [0, 90, 0], w: d.profundidade, h: d.altura,
        mat: 'color: ' + d.corParede + '; roughness: 1' },
      { tipo: 'a-plane', pos: [meiaLargura, meiaAltura, zMeio], rot: [0, -90, 0], w: d.profundidade, h: d.altura,
        mat: 'color: ' + d.corParedeDireita + '; roughness: 1' },
      { tipo: 'a-plane', pos: [0, meiaAltura, zFrente], rot: [0, 180, 0], w: d.largura, h: d.altura,
        mat: 'color: ' + d.corParede + '; roughness: 1' }
    ];

    partes.forEach(function (p) {
      var el = document.createElement(p.tipo);
      el.setAttribute('position', p.pos.join(' '));
      el.setAttribute('rotation', p.rot.join(' '));
      el.setAttribute('width', p.w);
      el.setAttribute('height', p.h);
      el.setAttribute('material', p.mat);
      estrutura.appendChild(el);
    });

    // Rodapés: uma faixa escura entre piso e parede ajuda a ler o espaço.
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

  /* Chamado pelo sistema estado-visita ao trocar de sala. */
  definirAtiva: function (ativa) {
    this.el.object3D.visible = ativa;

    // Objetos de salas escondidas deixam de ser clicáveis.
    var de = ativa ? 'clicavel-inativo' : 'clicavel';
    var para = ativa ? 'clicavel' : 'clicavel-inativo';
    var itens = this.el.querySelectorAll('.' + de);
    for (var i = 0; i < itens.length; i++) {
      itens[i].classList.remove(de);
      itens[i].classList.add(para);
    }
  }
});
