# Registro de fontes, licenças e autorizações (RNF06)

Todo arquivo que entra no museu precisa de uma linha nesta tabela **antes do commit**.
Nada de conteúdo histórico foi inventado: o que ainda não existe está marcado como pendente.

Status possíveis: **em uso**, **pendente** (ativo previsto, ainda não adicionado), **aguardando autorização**.

## Ativos em uso

| ID | Arquivo | Origem / autoria | Licença | Autorização | Status |
|---|---|---|---|---|---|
| AT10 | `assets/interface/fontes/Lora-Variable.ttf` | The Lora Project Authors | SIL OFL 1.1 (`LICENCA-Lora-OFL.txt`) | Não precisa (licença livre) | em uso |
| AT10 | `assets/interface/fontes/dejavu-sans.woff2`, `dejavu-sans-negrito.woff2` | Bitstream, Inc.; projeto DejaVu. Recorte com os caracteres do português | Bitstream Vera / DejaVu (`LICENCA-DejaVu.txt`) | Não precisa | em uso |
| AT10 | `assets/interface/fontes/dejavu-sans-sdf.json` e `.png` | Gerado pelo projeto a partir da DejaVu Sans (`gerar-fonte-sdf.py`) | Bitstream Vera / DejaVu | Não precisa | em uso |
| — | A-Frame 1.7.0 (carregado de `aframe.io`) | A-Frame authors | MIT | Não precisa | em uso |
| — | Primitivas 3D (paredes, portas, pedestais, maquete, utensílio e ferramenta provisórios) | Abel Maximo da Silva | Uso acadêmico | — | em uso (provisório) |

## Ativos previstos na AP1 (pendentes)

| ID | Arquivo esperado | Ponto | Fonte / autoria | Licença | Autorização | Original ou réplica | Status |
|---|---|---|---|---|---|---|---|
| AT01 | `assets/modelos/kit-ambiente.glb` | Todas as salas | A definir | A definir | A definir | — | pendente |
| AT02 | `assets/modelos/maquete.glb` | Maquete | A definir | A definir | A definir | A definir | pendente |
| AT02 | `assets/modelos/utensilio.glb` | Utensílio | A definir | A definir | A definir | A definir | pendente |
| AT02 | `assets/modelos/ferramenta.glb` | Ferramenta | A definir | A definir | A definir | A definir | pendente |
| AT03 | `assets/texturas/*.jpg` | Materiais das salas | A definir | A definir | A definir | — | pendente |
| AT04 | `assets/imagens/imagem-documental.jpg` | Imagem documental | A definir | A definir | A definir | A definir | pendente |
| AT05 | `assets/panoramas/lugar-praticas-360.jpg` | Panorama do lugar | A definir | A definir | A definir | A definir | pendente |
| AT06 | `assets/video/p09-documental.mp4` + `p09-legendas.vtt` | Vídeo documental | A definir | A definir | **Obrigatória** (AP1: vídeo autorizado) | A definir | pendente |
| AT07 | `assets/audio/p01..p09-narracao.mp3` | Todos os pontos | A definir | A definir | A definir | — | pendente |
| AT08 | `assets/acessibilidade/p08-audiodescricao.mp3`, `p09-audiodescricao.mp3` | Panorama e vídeo | A definir | A definir | A definir | — | pendente |
| AT09 | Textos das fichas em `js/dados/acervo.js` | Todos os pontos | A definir (curadoria) | A definir | A definir | — | pendente |

## Como registrar um ativo novo

1. Copie a linha do ativo para a tabela "Ativos em uso".
2. Preencha: quem fez, de onde veio (link ou referência), licença exata e, se for preciso, quem autorizou e quando.
3. Diga se a peça mostrada é original ou réplica e repita essa informação na ficha (`acervo.js`, campo `autenticidade`).
4. Faça o commit do arquivo e desta tabela juntos.

Fontes sugeridas na bibliografia da disciplina para ativos livres: Poly Haven (texturas, HDRIs e modelos) e Khronos glTF (formato).
Sempre confira a licença de cada arquivo individualmente.
