/* =====================================================================
   SISTEMA: estado-visita
   ---------------------------------------------------------------------
   Em A-Frame, um "sistema" é um objeto único por cena que guarda estado
   e lógica compartilhados entre vários componentes (arquitetura ECS).

   Este sistema sabe:
   - qual sala está ativa e como trocar de sala (teletransporte);
   - quais são as preferências do visitante (troca instantânea etc.);
   - se os controles de movimento estão bloqueados (ex.: ficha aberta).

   Ele avisa o resto do projeto por eventos emitidos na cena:
   - 'sala-alterada'    detail: { sala, anterior }
   - 'ficha-solicitada' detail: { poi, origem }
   - 'controles-bloqueados' detail: { bloqueado }

   Não guarda nenhum dado pessoal do visitante (RNF07): as preferências
   ficam só na memória da página e somem ao fechar a aba.
   ===================================================================== */

AFRAME.registerSystem('estado-visita', {
  schema: {
    salaInicial: { default: 'atrio' },
    duracaoFade: { default: 250 } // ms de escurecimento na troca de sala
  },

  init: function () {
    this.salas = {};            // id da sala -> elemento <a-entity sala-museu>
    this.salaAtual = null;
    this.trocando = false;      // evita duas trocas ao mesmo tempo
    this.controlesBloqueados = false;

    // Quem prefere menos movimento no sistema operacional já começa
    // com a troca instantânea ligada (AP1 2.5: opção de troca instantânea).
    var reduzMovimento = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.preferencias = {
      trocaInstantanea: reduzMovimento,
      somConfirmacao: false
    };

    // Quando a cena termina de carregar, coloca o visitante no átrio.
    this.el.addEventListener('loaded', this.aoCarregarCena.bind(this));
  },

  aoCarregarCena: function () {
    this.visitante = document.getElementById('visitante'); // rig
    this.camera = document.getElementById('camera');
    this.irPara(this.data.salaInicial, { instantaneo: true });
  },

  /* Cada componente sala-museu se registra aqui ao iniciar */
  registrarSala: function (id, el) {
    this.salas[id] = el;
  },

  /* -------------------------------------------------------------------
     Teletransporte (transições T02 e T03 da AP1).
     opcoes.instantaneo: pula o escurecimento da tela.
     ------------------------------------------------------------------- */
  irPara: function (salaId, opcoes) {
    opcoes = opcoes || {};
    var self = this;
    var dados = MUSEU.salas[salaId];

    if (!dados || !this.salas[salaId]) {
      console.warn('[estado-visita] Sala desconhecida:', salaId);
      return;
    }
    if (this.trocando) { return; }

    var cortina = document.getElementById('transicao');
    var semAnimacao = opcoes.instantaneo || this.preferencias.trocaInstantanea || !cortina;

    if (semAnimacao) {
      this.aplicarTroca(salaId);
      return;
    }

    // Escurece, troca e clareia: o visitante não vê a câmera "pular",
    // o que reduz desconforto visual (RNF05).
    this.trocando = true;
    cortina.classList.add('ativa');
    setTimeout(function () {
      self.aplicarTroca(salaId);
      cortina.classList.remove('ativa');
      self.trocando = false;
    }, this.data.duracaoFade);
  },

  aplicarTroca: function (salaId) {
    var anterior = this.salaAtual;
    var dados = MUSEU.salas[salaId];

    // 1) Só a sala de destino fica visível (menos objetos = mais FPS).
    Object.keys(this.salas).forEach(function (id) {
      this.salas[id].components['sala-museu'].definirAtiva(id === salaId);
    }, this);

    // 2) Leva o visitante (rig) até a entrada da sala.
    this.visitante.object3D.position.set(dados.entrada.x, 0, dados.entrada.z);
    this.visitante.object3D.rotation.set(0, THREE.MathUtils.degToRad(dados.entrada.rotY), 0);

    // 3) Zera a posição e o olhar da câmera dentro do rig.
    this.camera.object3D.position.set(0, 1.6, 0);
    var olhar = this.camera.components['look-controls'];
    if (olhar) {
      olhar.yawObject.rotation.y = 0;
      olhar.pitchObject.rotation.x = 0;
    }

    // 4) Raycasters precisam saber quais objetos ficaram clicáveis.
    this.atualizarRaycasters();

    this.salaAtual = salaId;
    this.el.emit('sala-alterada', { sala: salaId, anterior: anterior });
  },

  atualizarRaycasters: function () {
    var lista = this.el.querySelectorAll('[raycaster]');
    for (var i = 0; i < lista.length; i++) {
      lista[i].components.raycaster.refreshObjects();
    }
  },

  /* Pedido para abrir a ficha de um POI (transição T04).
     A interface HTML escuta 'ficha-solicitada' e mostra a ficha. */
  abrirFicha: function (poiId, origem) {
    this.el.emit('ficha-solicitada', { poi: poiId, origem: origem || 'cena' });
  },

  /* Trava andar e girar a vista enquanto uma janela está aberta,
     para as teclas não moverem o visitante "por trás" da ficha. */
  bloquearControles: function (bloquear) {
    this.controlesBloqueados = bloquear;
    if (this.camera) {
      this.camera.setAttribute('look-controls', 'enabled', !bloquear);
      this.camera.components['controle-navegacao'].atualizarMovimento();
    }
    this.el.emit('controles-bloqueados', { bloqueado: bloquear });
  }
});
