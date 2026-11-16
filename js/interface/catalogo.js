/* =====================================================================
   INTERFACE: catálogo textual (RF07, transição T05)
   ---------------------------------------------------------------------
   Mostra todo o acervo em texto, sem depender do 3D: atende quem usa
   leitor de tela, quem não usa mouse e quem não pode abrir o WebGL.
   O conteúdo de cada ponto é montado pela mesma função das fichas.
   ===================================================================== */

var MUSEU = window.MUSEU = window.MUSEU || {};
MUSEU.interface = MUSEU.interface || {};

(function () {
  function montarCatalogo () {
    var indice = document.getElementById('catalogo-indice-lista');
    var corpo = document.getElementById('catalogo-salas');
    if (!indice || !corpo) { return; }

    MUSEU.ordemSalas.forEach(function (salaId) {
      var sala = MUSEU.salas[salaId];
      var idSecao = 'catalogo-' + salaId;

      // Índice lateral
      var item = document.createElement('li');
      var link = document.createElement('a');
      link.href = '#' + idSecao;
      link.textContent = sala.nome;
      item.appendChild(link);
      indice.appendChild(item);

      // Seção da sala
      var secao = document.createElement('section');
      secao.className = 'catalogo-sala';
      secao.id = idSecao;
      secao.setAttribute('aria-labelledby', idSecao + '-titulo');

      var titulo = document.createElement('h3');
      titulo.id = idSecao + '-titulo';
      titulo.textContent = sala.nome;
      secao.appendChild(titulo);

      var descricao = document.createElement('p');
      descricao.textContent = sala.descricao;
      secao.appendChild(descricao);

      // Leva direto para a sala na visita 3D (só se o 3D estiver disponível)
      var ir = document.createElement('button');
      ir.type = 'button';
      ir.className = 'catalogo-ir';
      ir.textContent = 'Ver esta sala na visita 3D';
      ir.addEventListener('click', function () { MUSEU.interface.irParaSalaPeloCatalogo(salaId); });
      secao.appendChild(ir);

      MUSEU.poisDaSala(salaId).forEach(function (poi) {
        secao.appendChild(MUSEU.interface.criarConteudoPoi(poi, { nivel: 4, modo: 'catalogo' }));
      });

      corpo.appendChild(secao);
    });
  }

  /* Links do índice: rola dentro do diálogo sem mudar o endereço da página. */
  function ligarIndice () {
    var indice = document.getElementById('catalogo-indice-lista');
    indice.addEventListener('click', function (evento) {
      var link = evento.target.closest('a');
      if (!link) { return; }
      evento.preventDefault();
      var alvo = document.querySelector(link.getAttribute('href'));
      var titulo = alvo.querySelector('h3');
      titulo.setAttribute('tabindex', '-1');
      titulo.focus();
      alvo.scrollIntoView({ block: 'start' });
    });
  }

  MUSEU.interface.abrirCatalogo = function () {
    MUSEU.interface.abrirDialogo(document.getElementById('catalogo'));
  };

  document.addEventListener('DOMContentLoaded', function () {
    montarCatalogo();
    ligarIndice();
  });
})();
