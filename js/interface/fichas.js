/* =====================================================================
   INTERFACE: fichas curatoriais
   ---------------------------------------------------------------------
   Monta o conteúdo de um ponto de interesse em HTML. A MESMA função é
   usada pela ficha (painel lateral da visita 3D) e pelo catálogo, então
   os dois mostram exatamente o mesmo conteúdo (RF06, RF07).

   Segurança: o conteúdo é inserido com textContent, nunca com innerHTML.
   Assim, mesmo que um texto do acervo tenha "<script>", ele aparece como
   texto e não é executado (prevenção de XSS, OWASP A03).
   ===================================================================== */

var MUSEU = window.MUSEU = window.MUSEU || {};
MUSEU.interface = MUSEU.interface || {};

(function () {
  var NOMES_MIDIA = {
    narracao: 'Ouvir narração',
    audiodescricao: 'Ouvir audiodescrição'
  };

  /* Cria um elemento: el('p', { class: 'x' }, ['texto', outroElemento]) */
  function el (tag, atributos, filhos) {
    var elemento = document.createElement(tag);
    Object.keys(atributos || {}).forEach(function (nome) {
      if (nome === 'texto') { elemento.textContent = atributos[nome]; } else { elemento.setAttribute(nome, atributos[nome]); }
    });
    (filhos || []).forEach(function (filho) {
      elemento.appendChild(typeof filho === 'string' ? document.createTextNode(filho) : filho);
    });
    return elemento;
  }

  /* Textos ainda não preenchidos ganham estilo "pendente" (itálico, tom suave). */
  function paragrafo (texto) {
    var pendente = /^A definir/i.test(texto);
    return el('p', { class: pendente ? 'pendente' : '', texto: texto });
  }

  function sistemaAudio () {
    var cena = document.querySelector('a-scene');
    return cena && cena.hasLoaded ? cena.systems['audio-museu'] : null;
  }

  /* Toca a mídia pelo sistema de áudio (ou por <audio> se o 3D não abriu). */
  function tocarMidia (poi, tipo, modo, status) {
    var audio = sistemaAudio();
    var resultado;
    if (audio) {
      resultado = audio.tocar(poi.id, tipo, modo);
    } else {
      var midia = poi.midia[tipo];
      if (midia && midia.disponivel) {
        new Audio(midia.arquivo).play();
        resultado = { ok: true, mensagem: 'Tocando.' };
      } else {
        resultado = { ok: false, mensagem: 'Este áudio ainda não foi adicionado ao museu.' };
      }
    }
    status.textContent = resultado.mensagem;
  }

  function criarMidia (poi, modo, nivel) {
    var secao = el('section', { class: 'poi-midia' });
    var status = el('p', { class: 'poi-midia-status', 'aria-live': 'polite' });
    var botoes = el('div', { class: 'poi-midia-botoes' });
    var temAudio = false;

    secao.appendChild(el('h' + nivel, { texto: 'Ouvir e assistir' }));

    ['narracao', 'audiodescricao'].forEach(function (tipo) {
      if (!poi.midia[tipo]) { return; }
      temAudio = true;
      var botao = el('button', { type: 'button', texto: NOMES_MIDIA[tipo] });
      botao.addEventListener('click', function () { tocarMidia(poi, tipo, modo, status); });
      botoes.appendChild(botao);
    });

    if (temAudio) {
      var parar = el('button', { type: 'button', texto: 'Parar áudio' });
      parar.addEventListener('click', function () {
        var audio = sistemaAudio();
        if (audio) { audio.parar(); }
        status.textContent = 'Áudio parado.';
      });
      botoes.appendChild(parar);
      secao.appendChild(botoes);
    }

    // Vídeo com legendas (POI do vídeo documental). Só carrega ao dar play.
    var video = poi.midia.video;
    if (video) {
      if (video.disponivel) {
        var player = el('video', { controls: '', preload: 'none', playsinline: '', src: video.arquivo });
        player.appendChild(el('track', { kind: 'captions', srclang: 'pt', label: 'Português', src: video.legendas, default: '' }));
        secao.appendChild(player);
      } else {
        secao.appendChild(el('p', { class: 'pendente', texto: 'O vídeo ainda não foi adicionado. Ele terá legendas em português.' }));
      }
    }

    var transcricao = poi.midia.transcricao;
    if (transcricao) {
      secao.appendChild(el('details', {}, [
        el('summary', { texto: 'Transcrição do vídeo' }),
        paragrafo(transcricao.texto)
      ]));
    }

    secao.appendChild(status);
    return secao;
  }

  /* -------------------------------------------------------------------
     Conteúdo completo de um POI.
     opcoes.nivel: nível do título (2 na ficha, 4 no catálogo)
     opcoes.modo:  'cena' (áudio posicional) ou 'catalogo'
     ------------------------------------------------------------------- */
  MUSEU.interface.criarConteudoPoi = function (poi, opcoes) {
    var nivel = opcoes.nivel || 2;
    var sub = nivel + 1;
    var idTitulo = opcoes.idTitulo || ('titulo-' + poi.id + '-' + opcoes.modo);
    var sala = MUSEU.salas[poi.sala];

    var artigo = el('article', { class: 'poi', 'aria-labelledby': idTitulo });
    artigo.appendChild(el('p', { class: 'poi-sala', texto: sala.nome }));
    artigo.appendChild(el('h' + nivel, { class: 'poi-titulo', id: idTitulo, texto: poi.titulo }));
    artigo.appendChild(el('p', { class: 'poi-apresentacao', texto: poi.apresentacao }));

    // Imagem (ou espaço reservado enquanto ela não existe)
    if (poi.imagem && (poi.imagem.src || poi.imagem.alt)) {
      var figura = el('figure', { class: 'poi-imagem' });
      if (poi.imagem.src) {
        figura.appendChild(el('img', { src: poi.imagem.src, alt: poi.imagem.alt, loading: 'lazy' }));
      } else {
        figura.appendChild(el('div', { class: 'poi-imagem-pendente', texto: 'Imagem a definir pela curadoria.' }));
      }
      artigo.appendChild(figura);
    }

    artigo.appendChild(el('h' + sub, { texto: 'Contexto' }));
    artigo.appendChild(paragrafo(poi.contexto));

    artigo.appendChild(el('h' + sub, { texto: 'Fonte e direitos' }));
    var dados = el('dl', { class: 'poi-dados' });
    [['Fonte', poi.fonte], ['Crédito', poi.credito], ['Licença', poi.licenca], ['Original ou réplica', poi.autenticidade]]
      .forEach(function (par) {
        dados.appendChild(el('dt', { texto: par[0] }));
        dados.appendChild(el('dd', { class: /^A definir/i.test(par[1]) ? 'pendente' : '', texto: par[1] }));
      });
    artigo.appendChild(dados);

    artigo.appendChild(criarMidia(poi, opcoes.modo, sub));
    return artigo;
  };

  /* -------------------------------------------------------------------
     Ficha: painel lateral da visita 3D (transição T04).
     Fecha com o botão "Fechar" ou com a tecla Escape (nativo do <dialog>).
     ------------------------------------------------------------------- */
  MUSEU.interface.abrirFicha = function (poiId) {
    var poi = MUSEU.poi(poiId);
    var janela = document.getElementById('ficha');
    var conteudo = document.getElementById('ficha-conteudo');
    if (!poi || !janela) { return; }

    conteudo.textContent = '';
    conteudo.appendChild(MUSEU.interface.criarConteudoPoi(poi, { nivel: 2, modo: 'cena', idTitulo: 'ficha-titulo' }));
    MUSEU.interface.abrirDialogo(janela);
  };

  document.addEventListener('DOMContentLoaded', function () {
    var janela = document.getElementById('ficha');
    var cena = document.querySelector('a-scene');

    // Ao fechar a ficha, o áudio daquele ponto para.
    janela.addEventListener('close', function () {
      var audio = sistemaAudio();
      if (audio) { audio.parar(); }
      var video = janela.querySelector('video');
      if (video) { video.pause(); }
    });

    // Clique em um POI na cena 3D -> abre a ficha.
    // Dentro do óculos (modo VR) o HTML não aparece; lá quem mostra é o componente ficha-vr.
    cena.addEventListener('ficha-solicitada', function (evento) {
      if (cena.is('vr-mode')) { return; }
      MUSEU.interface.abrirFicha(evento.detail.poi);
    });
  });
})();
