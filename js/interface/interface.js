/* =====================================================================
   INTERFACE: telas, barra de controles e atalhos de teclado
   ---------------------------------------------------------------------
   Liga o HTML (fora do canvas) à cena 3D:
   - carregamento e falhas (RF10);
   - tela de entrada com escolha do modo e preferências (cena 1, T01);
   - orientação/ajuda, mapa de destinos, pausa e encerramento (RF11, T02, T03, T06);
   - barra superior com "Você está em" e "Voltar ao Átrio";
   - atalhos: M mapa, C catálogo, H ajuda, P pausa, Esc fecha janelas;
   - dica ao passar o cursor sobre pontos e portas.
   ===================================================================== */

var MUSEU = window.MUSEU = window.MUSEU || {};
MUSEU.interface = MUSEU.interface || {};

(function () {
  var cena, estado, audio;
  var visitaIniciada = false;
  var tem3D = true;
  var ajudaJaMostrada = false;

  function $ (id) { return document.getElementById(id); }

  function anunciar (texto) {
    var regiao = $('anuncio');
    regiao.textContent = '';
    setTimeout(function () { regiao.textContent = texto; }, 50);
  }

  /* ------------------------- Diálogos ------------------------- */
  // Abre um <dialog> como janela modal e devolve o foco a quem a abriu.
  MUSEU.interface.abrirDialogo = function (janela) {
    if (janela.open) { return; }
    var origem = document.activeElement;
    $('dica').textContent = '';
    janela.showModal();
    atualizarBloqueio();
    janela.addEventListener('close', function aoFechar () {
      janela.removeEventListener('close', aoFechar);
      atualizarBloqueio();
      if (origem && document.body.contains(origem) && origem.focus) { origem.focus(); }
    });
  };

  // Com qualquer janela aberta, WASD e mouse não movem o visitante.
  function atualizarBloqueio () {
    if (!estado) { return; }
    var algumaAberta = document.querySelector('dialog[open]') !== null;
    estado.bloquearControles(algumaAberta || !visitaIniciada);
  }

  function fecharTodas () {
    document.querySelectorAll('dialog[open]').forEach(function (janela) { janela.close(); });
  }

  /* ------------------------- Visita ------------------------- */
  function iniciarVisita3D () {
    visitaIniciada = true;
    $('tela-entrada').close();
    $('barra').hidden = false;
    atualizarBloqueio();
    if (!ajudaJaMostrada) {          // cena 2 do storyboard: orientação
      ajudaJaMostrada = true;
      MUSEU.interface.abrirDialogo($('ajuda'));
    }
  }

  MUSEU.interface.irParaSalaPeloCatalogo = function (salaId) {
    if (!tem3D) {
      anunciar('A visita 3D não está disponível neste navegador. O catálogo tem o mesmo conteúdo.');
      return;
    }
    if (!estado) {
      anunciar('A visita 3D ainda está carregando. Tente de novo em alguns segundos.');
      return;
    }
    fecharTodas();
    if (!visitaIniciada) { iniciarVisita3D(); fecharTodas(); }
    estado.irPara(salaId);
  };

  function aplicarPreferencias () {
    var instantanea = $('pref-troca-instantanea').checked;
    if (estado) {
      estado.preferencias.trocaInstantanea = instantanea;
      estado.preferencias.somConfirmacao = $('pref-som').checked;
    }
    document.documentElement.classList.toggle('texto-maior', $('pref-texto-maior').checked);
  }

  /* ------------------------- Mapa de destinos ------------------------- */
  // Lista as salas; a atual fica marcada como "você está aqui".
  function preencherListaSalas (lista, aoEscolher) {
    lista.textContent = '';
    MUSEU.ordemSalas.forEach(function (salaId) {
      var sala = MUSEU.salas[salaId];
      var item = document.createElement('li');
      var botao = document.createElement('button');
      botao.type = 'button';

      var textos = document.createElement('span');
      var nome = document.createElement('strong');
      nome.textContent = sala.nome;
      var descricao = document.createElement('small');
      descricao.textContent = sala.descricao;
      textos.appendChild(nome);
      textos.appendChild(descricao);
      botao.appendChild(textos);

      if (estado && estado.salaAtual === salaId && visitaIniciada) {
        botao.setAttribute('aria-current', 'location');
        var aqui = document.createElement('span');
        aqui.className = 'aqui';
        aqui.textContent = 'você está aqui';
        botao.appendChild(aqui);
      }
      botao.addEventListener('click', function () { aoEscolher(salaId); });
      item.appendChild(botao);
      lista.appendChild(item);
    });
  }

  function abrirMapa () {
    preencherListaSalas($('mapa-lista'), function (salaId) {
      $('mapa').close();
      if (salaId !== estado.salaAtual) { estado.irPara(salaId); }
    });
    MUSEU.interface.abrirDialogo($('mapa'));
  }

  /* ------------------------- Pausa e encerramento ------------------------- */
  function pausar () {
    if (audio) { audio.parar(); }
    cena.pause();
    MUSEU.interface.abrirDialogo($('pausa'));
  }

  function encerrar () {
    fecharTodas();
    if (audio) { audio.parar(); }
    cena.pause();
    preencherListaSalas($('encerramento-mapa'), function (salaId) {
      $('encerramento').close();
      cena.play();
      estado.irPara(salaId);
    });
    MUSEU.interface.abrirDialogo($('encerramento'));
  }

  function recomecar () {
    $('encerramento').close();
    cena.play();
    visitaIniciada = false;
    $('barra').hidden = true;
    estado.irPara('atrio', { instantaneo: true });
    MUSEU.interface.abrirDialogo($('tela-entrada'));
    atualizarBloqueio();
  }

  /* ------------------------- Atalhos de teclado ------------------------- */
  function aoTeclar (evento) {
    if (!visitaIniciada || evento.ctrlKey || evento.altKey || evento.metaKey) { return; }
    if (document.querySelector('dialog[open]')) { return; }  // Esc é tratado pelo próprio <dialog>
    var tecla = evento.key.toLowerCase();
    var acoes = {
      m: abrirMapa,
      c: MUSEU.interface.abrirCatalogo,
      h: function () { MUSEU.interface.abrirDialogo($('ajuda')); },
      p: pausar
    };
    if (acoes[tecla]) {
      evento.preventDefault();
      acoes[tecla]();
    }
  }

  /* ------------------------- Barra e dica ------------------------- */
  function aoMudarSala (evento) {
    var salaId = evento.detail.sala;
    $('local-atual').textContent = MUSEU.salas[salaId].nome;
    $('btn-voltar-atrio').hidden = salaId === 'atrio';
    $('dica').textContent = '';
  }

  function ligarDicas () {
    cena.addEventListener('poi-em-foco', function (e) { $('dica').textContent = 'Clique para abrir: ' + e.detail.titulo; });
    cena.addEventListener('porta-em-foco', function (e) { $('dica').textContent = 'Clique para entrar: ' + e.detail.nome; });
    ['poi-sem-foco', 'porta-sem-foco'].forEach(function (nome) {
      cena.addEventListener(nome, function () { $('dica').textContent = ''; });
    });
  }

  /* ------------------------- Carregamento e falhas ------------------------- */
  function webglDisponivel () {
    try {
      var teste = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (teste.getContext('webgl2') || teste.getContext('webgl')));
    } catch (erro) {
      return false;
    }
  }

  function mostrarFalha3D (mensagem) {
    tem3D = false;
    $('carregamento').hidden = true;
    $('btn-visita-3d').hidden = true;
    $('entrada-aviso').textContent = mensagem;
    $('entrada-aviso').hidden = false;
    document.querySelectorAll('.catalogo-ir').forEach(function (b) { b.hidden = true; });
    $('btn-catalogo-voltar').textContent = 'Voltar ao início';
    if (!$('tela-entrada').open) { MUSEU.interface.abrirDialogo($('tela-entrada')); }
  }

  function aoCarregarCena () {
    estado = cena.systems['estado-visita'];
    audio = cena.systems['audio-museu'];
    clearTimeout(MUSEU.interface.esperaCarregamento);

    $('carregamento').hidden = true;
    $('pref-troca-instantanea').checked = estado.preferencias.trocaInstantanea;
    atualizarBloqueio();

    cena.addEventListener('sala-alterada', aoMudarSala);
    cena.addEventListener('enter-vr', fecharTodas); // no óculos o HTML não aparece
    ligarDicas();

    MUSEU.interface.abrirDialogo($('tela-entrada'));
    $('btn-visita-3d').focus();
  }

  /* ------------------------- Inicialização ------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    cena = document.querySelector('a-scene');

    // Entrada
    $('btn-visita-3d').addEventListener('click', function () { aplicarPreferencias(); iniciarVisita3D(); });
    $('btn-entrada-catalogo').addEventListener('click', function () {
      aplicarPreferencias();
      $('tela-entrada').close();
      MUSEU.interface.abrirCatalogo();
    });
    $('tela-entrada').addEventListener('cancel', function (e) { e.preventDefault(); }); // Esc não fecha a entrada

    // Catálogo: "Voltar à visita 3D" (ou ao início, sem 3D)
    $('btn-catalogo-voltar').addEventListener('click', function () {
      $('catalogo').close();
      if (tem3D && !estado) { $('carregamento').hidden = false; return; } // 3D ainda carregando
      if (!visitaIniciada) {
        if (tem3D) { iniciarVisita3D(); } else { MUSEU.interface.abrirDialogo($('tela-entrada')); }
      }
    });
    $('catalogo').addEventListener('cancel', function (e) {
      // Esc no catálogo antes da visita começar volta para a entrada
      if (!visitaIniciada) { e.preventDefault(); $('btn-catalogo-voltar').click(); }
    });

    // Barra superior
    $('btn-voltar-atrio').addEventListener('click', function () { estado.irPara('atrio'); });
    $('btn-mapa').addEventListener('click', abrirMapa);
    $('btn-catalogo').addEventListener('click', MUSEU.interface.abrirCatalogo);
    $('btn-ajuda').addEventListener('click', function () { MUSEU.interface.abrirDialogo($('ajuda')); });
    $('btn-pausar').addEventListener('click', pausar);
    $('btn-encerrar').addEventListener('click', encerrar);

    // Pausa: fechar a janela (botão ou Esc) retoma a visita
    $('pausa').addEventListener('close', function () { cena.play(); });

    // Encerramento
    $('encerramento').addEventListener('cancel', function (e) { e.preventDefault(); });
    $('btn-recomecar').addEventListener('click', recomecar);

    // Botões genéricos "Fechar"
    document.querySelectorAll('[data-fechar]').forEach(function (botao) {
      botao.addEventListener('click', function () { botao.closest('dialog').close(); });
    });

    window.addEventListener('keydown', aoTeclar);

    // Sem WebGL não há visita 3D, mas o catálogo continua funcionando.
    if (!webglDisponivel()) {
      mostrarFalha3D('Este navegador não conseguiu abrir a visita 3D (WebGL indisponível). Use o catálogo: ele tem o mesmo conteúdo.');
      return;
    }

    if (cena.hasLoaded) { aoCarregarCena(); } else { cena.addEventListener('loaded', aoCarregarCena); }

    // Se demorar demais, avisa e oferece o catálogo (RF10).
    MUSEU.interface.esperaCarregamento = setTimeout(function () {
      var alerta = $('carregamento-alerta');
      alerta.hidden = false;
      $('btn-carregamento-catalogo').hidden = false;
    }, 15000);
    $('btn-carregamento-catalogo').addEventListener('click', function () {
      $('carregamento').hidden = true;
      MUSEU.interface.abrirCatalogo();
    });
  });
})();
