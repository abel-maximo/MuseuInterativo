# Relatório de testes de usabilidade e desempenho

Este relatório separa o que **já foi medido** do que **ainda precisa ser medido** no PC e com participantes. Nenhum número abaixo foi estimado: os valores vieram das ferramentas descritas em cada seção.

## 1. Ambiente das medições automatizadas

| Item | Valor |
|---|---|
| Data | 16/11/2026 |
| Navegador | Chromium (headless) controlado por Playwright |
| Renderização | SwiftShader (WebGL emulado na CPU, sem placa de vídeo) |
| Servidor | `python -m http.server`, local |
| Resolução | 1440 × 810 |
| A-Frame | 1.7.0 (three.js r173) |

**Atenção:** com WebGL emulado na CPU, o FPS medido (entre 7 e 11) **não representa** o desempenho em um PC real. Draw calls, triângulos, geometrias e texturas não dependem da placa de vídeo, por isso esses números valem. O FPS precisa ser medido no PC (seção 4).

## 2. Testes funcionais automatizados

Roteiro executado no navegador headless, com cliques e teclas reais (mouse e teclado simulados pelo Playwright).

| # | Teste | Resultado |
|---|---|---|
| F01 | Página abre sem erros no console e mostra a tela de entrada com foco em "Começar a visita 3D" | Passou |
| F02 | "Começar a visita 3D" fecha a entrada e abre a ajuda; `Esc` fecha a ajuda | Passou |
| F03 | Com janela aberta, andar (WASD) fica desligado; ao fechar, volta | Passou |
| F04 | Passar o mouse na porta mostra "Clique para entrar: Objetos e memória" | Passou |
| F05 | Clicar na porta abre a folha, escurece a tela e leva à sala; barra mostra "Objetos e memória" e o botão "Voltar ao Átrio" | Passou |
| F06 | Andar com `W` por 4 s para no limite da sala (z = −9,2), sem atravessar a parede | Passou |
| F07 | `Q` gira a vista 30º | Passou |
| F08 | Clicar no marcador da apresentação abre a ficha lateral; "Ouvir narração" avisa que o áudio ainda não foi adicionado | Passou |
| F09 | `M` abre o mapa com "você está aqui"; escolher "Lugar e práticas culturais" teleporta | Passou |
| F10 | Na sala do panorama, andar fica desligado (observador fixo) | Passou |
| F11 | `C` abre o catálogo com os 9 pontos; o índice leva à sala escolhida | Passou |
| F12 | `P` pausa a cena; `Esc` retoma | Passou |
| F13 | "Voltar ao Átrio" na barra leva ao átrio e o botão some | Passou |
| F14 | "Encerrar visita" mostra mapa final e créditos; `Esc` não fecha; "Voltar ao início" reabre a entrada | Passou |
| F15 | Com `prefers-reduced-motion`, a troca de sala sem animação já vem marcada | Passou |
| F16 | Sem WebGL, a entrada avisa, esconde o botão 3D e o catálogo abre com os 9 pontos | Passou |
| F17 | Em modo VR simulado, o clique em um ponto mostra a ficha 3D e não abre a ficha HTML | Passou |

Observação do F16: sem WebGL, o próprio A-Frame registra erros no console ao tentar criar o contexto. A interface trata a falha e oferece o catálogo; os erros não afetam o visitante.

## 3. Métricas de desempenho medidas

Valores do componente `medidor-desempenho` (`MUSEU.metricas()`), com a câmera na entrada de cada sala.

| Sala | Draw calls | Triângulos | Geometrias | Texturas |
|---|---|---|---|---|
| Átrio | 52 | 3.108 | 35 | 1 |
| Arquitetura | 49 | 4.674 | 55 | 1 |
| Objetos e memória | 41 | 3.478 | 74 | 1 |
| Lugar e práticas culturais | 20 | 3.386 | 87 | 1 |

"Geometrias" é cumulativo: o three.js mantém na memória as geometrias de salas já visitadas.

| Peso dos arquivos | Tamanho |
|---|---|
| Arquivos do projeto (HTML, CSS, JS, fontes) | 458 KB sem compressão |
| Maior arquivo do projeto | `Lora-Variable.ttf`, 212 KB |
| A-Frame 1.7.0 (`aframe.min.js`) | 1.278 KB; 337 KB com gzip |
| Texturas e imagens do acervo | Nenhuma ainda |
| Tempo até a cena carregar (servidor local) | 380 a 476 ms entre execuções |

## 4. Medições pendentes (fazer no PC)

Preencher em `validacao/metricas-desempenho.csv`, seguindo `validacao/plano-testes.md`.

| Métrica | Chrome | Firefox | Edge | Safari |
|---|---|---|---|---|
| FPS no átrio (parado / andando) | | | | |
| FPS na sala de arquitetura | | | | |
| FPS na sala de objetos | | | | |
| FPS no panorama | | | | |
| Tempo de carregamento sem cache | | | | |
| Tempo de carregamento em "Fast 4G" | | | | |

## 5. Otimizações aplicadas

| Otimização | Antes | Depois | Como foi medido |
|---|---|---|---|
| Uma sala visível por vez (as outras ficam escondidas e fora do raycaster) | Átrio com todas as salas visíveis: 72 draw calls, 6.494 triângulos | Átrio: 52 draw calls, 3.108 triângulos | Medidor, mesma posição de câmera |
| Anel dos marcadores com 1 faixa (`segmentsPhi: 1` em vez do padrão 10) | Átrio 4.260 / Arquitetura 8.130 / Objetos 6.934 / Práticas 5.690 triângulos | 3.108 / 4.674 / 3.478 / 3.386 | Medidor, antes e depois do commit |
| Esfera dos marcadores com 16 × 12 segmentos (padrão do A-Frame: 36 × 18) | Padrão do A-Frame | 16 × 12 | Configuração do componente |
| Céu do panorama com 48 × 24 segmentos (padrão do `a-sky`: 64 × 32) | Padrão do A-Frame | 48 × 24 | Configuração da cena |
| Fonte SDF única para todos os textos 3D | — | 1 textura de 1024 × 512 compartilhada | Medidor: 1 textura na cena |
| Mídias carregadas só a pedido (áudio sem `src` no HTML, vídeo com `preload="none"`) | — | Nada é baixado antes do clique | DevTools > Network |
| Fontes da interface hospedadas no projeto; DejaVu recortada em WOFF2 | — | 20 KB por peso da DejaVu | Tamanho dos arquivos |
| Geometrias iguais reaproveitadas | — | O A-Frame guarda em cache geometrias com os mesmos parâmetros (mixins de porta, placa, pedestal) | Código-fonte do A-Frame (`src/systems/geometry.js`) |

### Otimizações previstas para quando os ativos chegarem

| Ativo | Recomendação |
|---|---|
| Modelos GLB | Até 20 mil triângulos por peça; comprimir com Draco ou Meshopt; texturas embutidas até 1024 px |
| Texturas | Até 1024 px (AT03), potência de 2; avaliar KTX2/Basis se houver muitas |
| Panorama | Começar com 4096 × 2048; cair para 2048 × 1024 se o FPS ficar abaixo de 60 |
| Vídeo | 720p H.264, `preload="none"`, legenda WebVTT |
| Se o FPS cair | Juntar textos fixos da cena em imagens, usar `instancing` para objetos repetidos e LOD nos modelos maiores |

## 6. Testes com usuários

**Ainda não realizados.** O plano, as tarefas, as métricas (sucesso, tempo, erros, SEQ, SUS e conforto) e a planilha de registro estão em `validacao/`. Quando os testes acontecerem, resumir aqui:

| Tarefa | Sucesso sem ajuda | Tempo médio | SEQ médio | Problemas observados | Ajuste feito |
|---|---|---|---|---|---|
| T1 a T10 | | | | | |

| Questionário | Resultado |
|---|---|
| SUS (média) | |
| Conforto (0 a 3, média) | |

## 7. Problemas encontrados durante o desenvolvimento e correções

| Problema | Causa | Correção |
|---|---|---|
| Texto 3D sem acentos | As fontes padrão do A-Frame não têm esses caracteres | Fonte SDF própria gerada da DejaVu Sans |
| Pontos soltos sobre as letras na primeira fonte gerada | Artefatos do gerador MSDF usado no primeiro teste | Gerador SDF próprio em Python (`gerar-fonte-sdf.py`) |
| Chão do panorama cobria objetos mais próximos | `a-circle` com o centro exatamente sob a câmera causou falha de profundidade no rasterizador | Chão provisório trocado por `a-plane` |
| Dica de hover continuava visível com a ficha aberta | A dica não era limpa ao abrir janelas | Limpeza da dica em toda abertura de janela |
