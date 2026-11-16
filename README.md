# Museu Virtual Imersivo

Visita virtual a um museu sobre patrimônio histórico e cultural brasileiro, feita com A-Frame (WebXR) para o navegador do computador.

Projeto final da disciplina **Aplicações e Experiências Imersivas** (2026/2), prof. Mykael Deolindo.
Autoria: **Abel Maximo da Silva**.

![Átrio do museu com as três portas, o painel de apresentação e o mapa](documentacao/capturas/02-atrio.jpg)

## O que a visita oferece

- **Quatro ambientes** ligados por portas que abrem de verdade: o Átrio e as salas Arquitetura, Objetos e memória e Lugar e práticas culturais.
- **Nove pontos de interesse**, cada um com marcador laranja e nome. O clique abre uma ficha com contexto, fonte, crédito, licença e se a peça é original ou réplica.
- **Catálogo em texto** com exatamente o mesmo conteúdo das fichas, para leitor de tela, teclado ou navegador sem WebGL.
- **Panorama 360º** com observador fixo e **vídeo** com legendas na sala de práticas culturais.
- **Áudio posicional sob demanda**: narração e audiodescrição só tocam quando o visitante pede.
- **Acessibilidade**: navegação completa por teclado, contraste AA, troca de sala sem animação, texto maior e foco visível.
- **WebXR opcional**: com óculos (HMD), o laser das mãos ou o olhar fixo selecionam pontos e portas.
- **Sem cadastro e sem coleta de dados** (RNF07).

| Entrada | Ficha | Catálogo |
|---|---|---|
| ![Tela de entrada](documentacao/capturas/01-entrada.jpg) | ![Ficha da maquete](documentacao/capturas/06-ficha.jpg) | ![Catálogo](documentacao/capturas/07-catalogo.jpg) |

## Como usar

| Ação | Como fazer |
|---|---|
| Andar | `W` `A` `S` `D` ou setas |
| Olhar em volta | Arrastar o mouse, ou `Q` e `E` (giro de 30º) |
| Ver uma peça | Clicar no marcador laranja |
| Entrar em uma sala | Clicar na porta, no mapa da parede ou no botão **Mapa** |
| Voltar ao Átrio | Porta "Voltar ao Átrio" na sala, ou botão na barra superior |
| Mapa / Catálogo / Ajuda / Pausar | `M` / `C` / `H` / `P` |
| Fechar uma janela | `Esc` |
| Medidor de desempenho | Abrir a página com `?desempenho` no endereço |

## Como executar localmente

O projeto é estático (HTML, CSS e JavaScript), sem etapa de build. Ele precisa de um servidor local, porque o navegador bloqueia o carregamento de fontes e modelos em páginas abertas direto do disco (`file://`).

```bash
git clone https://github.com/abel-maximo/MuseuInterativo.git
cd MuseuInterativo

# opção 1: Python 3
python -m http.server 8000

# opção 2: Node.js
npx serve .
```

Depois, abra `http://localhost:8000` (ou o endereço que o `serve` mostrar) no Chrome, Firefox, Edge ou Safari.

A biblioteca A-Frame 1.7.0 é carregada do endereço oficial (`aframe.io`), então a primeira abertura precisa de internet.

## Como publicar (GitHub Pages)

1. Envie o projeto para o repositório:
   ```bash
   git push -u origin main
   ```
2. No GitHub, abra **Settings → Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e salve.
4. Em alguns minutos o museu fica em `https://abel-maximo.github.io/MuseuInterativo/`.

O arquivo `.nojekyll` na raiz faz o GitHub Pages servir os arquivos como estão, sem processá-los.

Todos os caminhos do projeto são relativos (`assets/...`, `js/...`), então ele funciona tanto em `localhost` quanto no subcaminho `/MuseuInterativo/` do GitHub Pages.

## Tecnologias

| Tecnologia | Uso |
|---|---|
| A-Frame 1.7.0 (three.js por baixo) | Cena 3D, ECS, WebXR, áudio posicional, panorama e vídeo |
| HTML5 + `<dialog>` | Interface acessível fora do canvas: fichas, catálogo, mapa e telas |
| CSS | Tema da interface, contraste AA, foco visível, `prefers-reduced-motion` |
| JavaScript (ES5/ES6, sem build) | Componentes, sistemas e interface |
| Fonte SDF própria | Acentos dentro da cena 3D (as fontes padrão do A-Frame não têm) |
| Python (Pillow, NumPy, SciPy) | Só para gerar a fonte SDF (`assets/interface/fontes/gerar-fonte-sdf.py`) |

## Estrutura de pastas

```
MuseuInterativo/
├── index.html                 cena 3D + interface HTML
├── css/estilo.css             tema e acessibilidade da interface
├── js/
│   ├── dados/acervo.js        salas e pontos de interesse (fonte única de conteúdo)
│   ├── sistemas/              estado-visita, audio-museu
│   ├── componentes/           sala-museu, porta-sala, ponto-interesse, painel-museu,
│   │                          gatilho-audio, controle-navegacao, controle-maos,
│   │                          ficha-vr, medidor-desempenho
│   └── interface/             fichas, catálogo, telas e atalhos
├── assets/
│   ├── modelos/  texturas/  imagens/  panoramas/
│   ├── audio/  video/  acessibilidade/
│   └── interface/fontes/      fontes da interface e fonte SDF da cena
├── documentacao/              arquitetura ECS, relatório de testes, roteiro da apresentação
├── curadoria/                 registro de fontes, licenças e autorizações (RNF06)
└── validacao/                 plano de testes, métricas e registro dos testes
```

Cada pasta de `assets/` tem um `LEIA-ME.md` com os arquivos esperados e seus formatos.

## Decisões de projeto

| Decisão | Por quê |
|---|---|
| Interface (fichas, catálogo, mapa) em HTML, fora do canvas | Leitor de tela, teclado, contraste e texto com acento funcionam de forma nativa (AP1, seção 10) |
| Um único arquivo de dados (`acervo.js`) | Ficha e catálogo nunca divergem (RF07); a curadoria edita um só lugar |
| Uma sala visível por vez, salas afastadas no mundo | Menos objetos desenhados: no átrio, 52 draw calls contra 72 com todas visíveis |
| Portas abrem na dobradiça e a tela escurece antes do teletransporte | O visitante entende que entrou em outra sala sem ver a câmera "pular" (RNF05) |
| Opção "trocar de sala sem animação", ligada automaticamente com `prefers-reduced-motion` | Atende quem tem sensibilidade a movimento (AP1 2.5) |
| Giro com `Q`/`E` em passos de 30º | Quem não usa mouse consegue olhar em volta; passos causam menos enjoo que giro contínuo |
| Observador fixo no panorama | Evita a falsa sensação de caminhar (AP1 2.5) |
| Áudio sem arquivo no HTML até o visitante pedir | Nada é baixado antes da hora e não há erros 404 enquanto as mídias não existem |
| Vídeo tocado na ficha (`<video>` com `<track>`) | Legendas nativas do navegador (RF08) |
| Ficha 3D só dentro do óculos | O HTML não aparece em sessão WebXR |
| Fontes hospedadas no próprio projeto | Nenhuma requisição a serviços de terceiros (RNF07) |
| Conteúdo inserido com `textContent` | Um texto do acervo nunca vira código executável (prevenção de XSS) |

A organização em entidades, componentes e sistemas está em [`documentacao/arquitetura-ecs.md`](documentacao/arquitetura-ecs.md).

## Como adicionar imagens, modelos e mídias

O código já está preparado; nenhum ativo real foi adicionado ainda. Cada lugar que espera um arquivo tem um comentário `TODO` no código. Para ver todos:

```bash
grep -rn "TODO" index.html js/
```

### Imagem de uma ficha

1. Copie o arquivo para `assets/imagens/` (JPG ou PNG, lado maior até 1024 px).
2. Em `js/dados/acervo.js`, preencha o ponto:
   ```js
   imagem: { src: 'assets/imagens/maquete.jpg', alt: 'Descrição do que a imagem mostra.' },
   ```

### Imagem documental na parede (sala Arquitetura)

1. Copie para `assets/imagens/imagem-documental.jpg`.
2. Em `index.html`, dentro de `<a-assets>`, adicione `<img id="img-documental" src="assets/imagens/imagem-documental.jpg">`.
3. No plano da `#imagem-documental`, troque o material por `material="src: #img-documental; shader: flat"` e apague o texto provisório.

### Modelo 3D (maquete, utensílio ou ferramenta)

1. Copie o `.glb` para `assets/modelos/`.
2. Em `<a-assets>`: `<a-asset-item id="modelo-maquete" src="assets/modelos/maquete.glb"></a-asset-item>`.
3. Troque a entidade `#maquete-placeholder` por `<a-gltf-model src="#modelo-maquete" position="0 0.9 0"></a-gltf-model>`.

### Panorama 360º

1. Copie para `assets/panoramas/lugar-praticas-360.jpg` (equirretangular 2:1).
2. Em `<a-assets>`: `<img id="panorama-praticas" src="assets/panoramas/lugar-praticas-360.jpg">`.
3. Na `#sala-praticas`, troque o `<a-sky color=...>` por `<a-sky src="#panorama-praticas">` e remova o chão e o texto provisórios.

### Narração, audiodescrição e vídeo

1. Copie o arquivo para a pasta indicada no `acervo.js` (ex.: `assets/audio/p02-narracao.mp3`).
2. No ponto correspondente, troque `disponivel: false` por `disponivel: true`.
3. Para o vídeo, adicione também o arquivo de legendas `.vtt` e preencha a transcrição.

Os botões "Ouvir narração" e "Ouvir audiodescrição" passam a tocar o arquivo; antes disso, avisam que o áudio ainda não foi adicionado.

### Texturas

1. Copie para `assets/texturas/` (até 1024 px).
2. Declare em `<a-assets>` (há um bloco comentado pronto) e aplique: `material="src: #tex-piso; normalMap: #tex-piso-normal; repeat: 4 4"`.

**Antes de cada commit com ativo novo**, registre fonte, autor e licença em [`curadoria/registro-ativos.md`](curadoria/registro-ativos.md) (RNF06).

## Testes e desempenho

- Plano de testes com usuários e dispositivos: [`validacao/plano-testes.md`](validacao/plano-testes.md)
- Relatório com métricas medidas e otimizações: [`documentacao/relatorio-testes.md`](documentacao/relatorio-testes.md)
- Roteiro da apresentação e da demonstração: [`documentacao/roteiro-apresentacao.md`](documentacao/roteiro-apresentacao.md)

## Créditos e fontes

| Item | Autoria | Licença |
|---|---|---|
| Código, cena e interface | Abel Maximo da Silva | Uso acadêmico |
| A-Frame 1.7.0 | A-Frame authors | MIT |
| Fonte Lora | The Lora Project Authors | SIL Open Font License 1.1 |
| Fonte DejaVu Sans (WOFF2 e SDF) | Bitstream, Inc.; projeto DejaVu | Licença Bitstream Vera / DejaVu |
| Acervo (textos, imagens, modelos, mídias) | A definir pela curadoria | A definir |

O registro completo está em [`curadoria/registro-ativos.md`](curadoria/registro-ativos.md).

### Referências

- W3C. *Web Content Accessibility Guidelines (WCAG) 2.1*. 2018. https://www.w3.org/TR/WCAG21/
- W3C. *XR Accessibility User Requirements (XAUR)*. 2021. https://www.w3.org/TR/xaur/
- A-Frame. Documentação oficial 1.7.0. https://aframe.io/docs/1.7.0/
- MDN Web Docs. *WebXR Device API*. https://developer.mozilla.org/docs/Web/API/WebXR_Device_API
- TORI, R.; HOUNSELL, M. S. (org.). *Introdução a Realidade Virtual e Aumentada*. 3. ed. Porto Alegre: SBC, 2020.
- JERALD, J. *The VR Book: Human-Centered Design for Virtual Reality*. New York: ACM Books, 2015.
- BARUAH, R. *AR and VR Using the WebXR API*. Berkeley: Apress, 2021.
