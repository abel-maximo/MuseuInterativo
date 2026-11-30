/* Ficha de cada ponto de interesse, usada na visita e no catálogo. */

var MUSEU = window.MUSEU = window.MUSEU || {};
MUSEU.interface = MUSEU.interface || {};

(function () {
  /* Cria um elemento HTML */
  function el (tag, atributos, filhos) {
    var elemento = document.createElement(tag);
    Object.keys(atributos || {}).forEach(function (nome) {
      if (nome === 'texto') { elemento.textContent = atributos[nome]; } else { elemento.setAttribute(nome, atributos[nome]); }
    });
    (filhos || []).forEach(function (filho) { elemento.appendChild(filho); });
    return elemento;
  }

  /* Vídeo do YouTube: incorporado na ficha e com link direto */
  function criarVideo (video, incorporar) {
    var secao = el('section', { class: 'poi-video' });
    var link = 'https://www.youtube.com/watch?v=' + video.youtube;

    if (incorporar) {
      secao.appendChild(el('iframe', {
        src: 'https://www.youtube-nocookie.com/embed/' + video.youtube,
        title: video.titulo,
        allow: 'encrypted-media; picture-in-picture; fullscreen',
        allowfullscreen: '',
        referrerpolicy: 'strict-origin-when-cross-origin'
      }));
    }

    secao.appendChild(el('p', {}, [
      el('a', { href: link, target: '_blank', rel: 'noopener noreferrer', texto: 'Assistir no YouTube' })
    ]));
    secao.appendChild(el('p', { class: 'poi-fonte', texto: 'Fonte: canal ' + video.canal + ', YouTube.' }));
    return secao;
  }

  /* Conteúdo de um ponto */
  MUSEU.interface.criarConteudoPoi = function (poi, opcoes) {
    var nivel = opcoes.nivel || 2;
    var idTitulo = opcoes.idTitulo || ('titulo-' + poi.id + '-' + opcoes.modo);

    var artigo = el('article', { class: 'poi', 'aria-labelledby': idTitulo });
    artigo.appendChild(el('p', { class: 'poi-sala', texto: MUSEU.salas[poi.sala].nome }));
    artigo.appendChild(el('h' + nivel, { class: 'poi-titulo', id: idTitulo, texto: poi.titulo }));
    artigo.appendChild(el('p', { class: 'poi-descricao', texto: poi.descricao }));

    if (poi.video) {
      artigo.appendChild(criarVideo(poi.video, opcoes.modo === 'cena'));
    }
    return artigo;
  };

  /* Abre a ficha */
  MUSEU.interface.abrirFicha = function (poiId) {
    var poi = MUSEU.poi(poiId);
    var janela = document.getElementById('ficha');
    var conteudo = document.getElementById('ficha-conteudo');
    if (!poi || !janela) { return; }

    conteudo.textContent = '';
    conteudo.appendChild(MUSEU.interface.criarConteudoPoi(poi, { nivel: 2, modo: 'cena', idTitulo: 'ficha-titulo' }));
    if (poi.video) { MUSEU.musica.suspender('video'); }
    MUSEU.interface.abrirDialogo(janela);
  };

  document.addEventListener('DOMContentLoaded', function () {
    var janela = document.getElementById('ficha');
    var cena = document.querySelector('a-scene');

    // Fechar a ficha remove o vídeo e devolve a música
    janela.addEventListener('close', function () {
      document.getElementById('ficha-conteudo').textContent = '';
      MUSEU.musica.retomar('video');
    });

    cena.addEventListener('ficha-solicitada', function (evento) {
      if (cena.is('vr-mode')) { return; }
      MUSEU.interface.abrirFicha(evento.detail.poi);
    });
  });
})();
