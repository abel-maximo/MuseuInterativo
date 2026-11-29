/* Sistema estado-visita
   Guarda o estado compartilhado da visita:
   - salas registradas e sala atual, com o teletransporte entre elas (T02, T03);
   - preferências do visitante (troca de sala sem animação, som de confirmação);
   - bloqueio dos controles de movimento enquanto uma janela está aberta.

   Eventos emitidos na cena: sala-alterada, ficha-solicitada, controles-bloqueados.
   As preferências ficam só na memória da página (RNF07: nenhum dado é gravado). */

AFRAME.registerSystem('estado-visita', {
  schema: {
    salaInicial: { default: 'atrio' },
    duracaoFade: { default: 250 } // ms
  },

  init: function () {
    this.salas = {};
    this.salaAtual = null;
    this.trocando = false;
    this.controlesBloqueados = false;

    var reduzMovimento = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.preferencias = {
      trocaInstantanea: reduzMovimento,
      somConfirmacao: false
    };

    this.el.addEventListener('loaded', this.aoCarregarCena.bind(this));
  },

  aoCarregarCena: function () {
    this.visitante = document.getElementById('visitante');
    this.camera = document.getElementById('camera');
    this.irPara(this.data.salaInicial, { instantaneo: true });
  },

  registrarSala: function (id, el) {
    this.salas[id] = el;
  },

  /* Teletransporte. opcoes.instantaneo dispensa o escurecimento da tela. */
  irPara: function (salaId, opcoes) {
    opcoes = opcoes || {};
    var self = this;

    if (!MUSEU.salas[salaId] || !this.salas[salaId]) {
      console.warn('[estado-visita] Sala desconhecida:', salaId);
      return;
    }
    if (this.trocando) { return; }

    var cortina = document.getElementById('transicao');
    if (opcoes.instantaneo || this.preferencias.trocaInstantanea || !cortina) {
      this.aplicarTroca(salaId);
      return;
    }

    // Escurece, troca e clareia: o visitante não vê a câmera saltar (RNF05).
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

    // Só a sala de destino fica visível, o que reduz os objetos desenhados.
    Object.keys(this.salas).forEach(function (id) {
      this.salas[id].components['sala-museu'].definirAtiva(id === salaId);
    }, this);

    this.visitante.object3D.position.set(dados.entrada.x, 0, dados.entrada.z);
    this.visitante.object3D.rotation.set(0, THREE.MathUtils.degToRad(dados.entrada.rotY), 0);

    this.camera.object3D.position.set(0, 1.6, 0);
    var olhar = this.camera.components['look-controls'];
    if (olhar) {
      olhar.yawObject.rotation.y = 0;
      olhar.pitchObject.rotation.x = 0;
    }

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

  /* Pedido de abertura da ficha de um POI (T04). A interface trata o evento. */
  abrirFicha: function (poiId, origem) {
    this.el.emit('ficha-solicitada', { poi: poiId, origem: origem || 'cena' });
  },

  /* Impede que as teclas movam o visitante enquanto uma janela está aberta. */
  bloquearControles: function (bloquear) {
    this.controlesBloqueados = bloquear;
    if (this.camera) {
      this.camera.setAttribute('look-controls', 'enabled', !bloquear);
      this.camera.components['controle-navegacao'].atualizarMovimento();
    }
    this.el.emit('controles-bloqueados', { bloqueado: bloquear });
  }
});
