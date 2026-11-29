# Registro de fontes, licenças e autorizações (RNF06)

Todo arquivo adicionado ao museu deve ser registrado nesta tabela antes do commit.
Nenhum conteúdo histórico foi inventado: o que ainda não existe está marcado como pendente.

## Ativos em uso

| ID | Item | Autoria | Licença | Status |
|---|---|---|---|---|
| AT10 | `assets/interface/fontes/dejavu-sans.woff2`, `dejavu-sans-negrito.woff2` (recorte com os caracteres do português) | Bitstream, Inc.; projeto DejaVu | Bitstream Vera / DejaVu (`LICENCA-DejaVu.txt`) | em uso |
| AT10 | `assets/interface/fontes/dejavu-sans-sdf.json` e `.png` | Gerado a partir da DejaVu Sans | Bitstream Vera / DejaVu | em uso |
| — | A-Frame 1.7.0 (carregado de `aframe.io`) | A-Frame authors | MIT | em uso |
| AT01, AT02 | Ambientação e acervo em primitivas (salas, portas, painéis, quadros, esculturas, maquete, utensílio, ferramenta) | Abel Maximo da Silva | Uso acadêmico | em uso (provisório) |
| AT05 | Panorama provisório (esfera com gradiente, shader `ceu-gradiente`) | Abel Maximo da Silva | Uso acadêmico | em uso (provisório) |
| AT06 | Painel "Vídeo — placeholder" | Abel Maximo da Silva | Uso acadêmico | em uso (provisório) |

As peças em primitivas são representações provisórias e não reproduzem objetos reais.

## Ativos previstos na AP1 (pendentes)

| ID | Arquivo esperado | Ponto | Fonte / autoria | Licença | Autorização | Status |
|---|---|---|---|---|---|---|
| AT02 | `assets/modelos/maquete.glb`, `utensilio.glb`, `ferramenta.glb` | P02, P05, P06 | A definir | A definir | A definir | pendente |
| AT04 | `assets/imagens/imagem-documental.jpg` | P03 | A definir | A definir | A definir | pendente |
| AT05 | `assets/panoramas/lugar-praticas-360.jpg` | P08 | A definir | A definir | A definir | pendente |
| AT06 | `assets/video/p09-documental.mp4` + `p09-legendas.vtt` | P09 | A definir | A definir | Obrigatória (vídeo autorizado) | pendente |
| AT07 | `assets/audio/p01-narracao.mp3` a `p09-narracao.mp3` | P01 a P09 | A definir | A definir | A definir | pendente |
| AT08 | `assets/acessibilidade/p08-audiodescricao.mp3`, `p09-audiodescricao.mp3` | P08, P09 | A definir | A definir | A definir | pendente |
| AT09 | Textos das fichas em `js/dados/acervo.js` | P01 a P09 | A definir (curadoria) | A definir | A definir | pendente |

AT01 (kit de ambiente) e AT03 (texturas) foram substituídos por primitivas e materiais procedurais nesta etapa.

## Como registrar um ativo

1. Mover a linha do ativo para "Ativos em uso".
2. Informar autoria, origem (link ou referência), licença e, quando necessário, quem autorizou e quando.
3. Indicar se a peça é original ou réplica e repetir a informação no campo `autenticidade` de `acervo.js`.
4. Fazer o commit do arquivo e desta tabela juntos.
