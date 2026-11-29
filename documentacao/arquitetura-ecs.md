# Arquitetura Entidade-Componente-Sistema (ECS)

No A-Frame, a cena é organizada em três elementos:

- **Entidade**: objeto da cena (`<a-entity>` ou primitiva como `<a-box>`). Sozinha, não tem comportamento.
- **Componente**: aparência ou comportamento reutilizável, aplicado à entidade como atributo HTML (`ponto-interesse="poi: P02"`).
- **Sistema**: objeto único por cena que guarda estado e lógica compartilhados entre componentes.

Os dados ficam separados do código, em `js/dados/acervo.js`. A cena, as fichas e o catálogo leem o mesmo arquivo.

```
js/dados/acervo.js ──────────────┬──────────────┬─────────────────┐
                                 │              │                 │
                       componentes da cena   fichas HTML       catálogo
                                 │
                         sistemas (estado-visita, audio-museu)
                                 │
                 eventos na cena (sala-alterada, ficha-solicitada ...)
```

## Entidades

| Entidade (id) | Componentes | Papel |
|---|---|---|
| `sala-atrio` | `sala-museu` | A0: três portas, mapa, painel de apresentação, quadros e esculturas |
| `sala-arquitetura` | `sala-museu` | A1: maquete, imagem documental e painel de conservação |
| `sala-objetos` | `sala-museu` | A2: utensílio, ferramenta, painel de relações, quadros e escultura |
| `sala-praticas` | `sala-museu` (sem paredes) | A3: panorama 360° provisório e painel do vídeo |
| `porta-arquitetura`, `porta-objetos`, `porta-praticas` | `porta-sala` | Portas do átrio para as salas (T02) |
| `porta-volta-arquitetura`, `porta-volta-objetos`, `botao-volta-praticas` | `porta-sala` | Voltar ao Átrio em cada sala |
| Linhas de `mapa-atrio` | `porta-sala` | Mapa da parede: lista de destinos com teletransporte |
| Marcadores P01 a P09 | `ponto-interesse` (+ `pulsar` no anel, `light` point) | Hotspots que abrem a ficha |
| `painel-apresentacao`, `painel-conservacao`, `painel-relacoes` | `painel-museu` | Painéis informativos |
| `maquete-primitivas`, `utensilio-primitivas`, `ferramenta-primitivas` | primitivas compostas | Peças do acervo (P02, P05, P06) |
| Quadros e esculturas | `obra-quadro`, `obra-escultura` | P03 e ambientação das salas |
| `ceu-praticas` | `geometry` (esfera), `material` (`ceu-gradiente`) | Panorama 360° provisório (P08) |
| `painel-video` | primitivas + `a-text` | Vídeo provisório (P09) |
| `<a-sound>` de cada POI | `gatilho-audio` (+ `sound`) | Narração e audiodescrição posicionais |
| `visitante` | `controle-maos` | Rig movido no teletransporte; lasers e cursor por olhar em VR |
| `camera` | `camera`, `look-controls`, `wasd-controls`, `controle-navegacao` | Olhar e andar no plano horizontal |
| `cursor-mouse` | `cursor`, `raycaster` | Seleção por clique |
| `ficha-vr` | `ficha-vr`, `painel-museu` | Ficha 3D no modo VR |
| `a-scene` | `medidor-desempenho` | Contador de FPS na tela |
| Luzes | `light` (ambient, directional, point) | Iluminação geral e de destaque |

## Componentes

| Componente | Arquivo | Propriedades principais | Função |
|---|---|---|---|
| `sala-museu` | `js/componentes/sala-museu.js` | `id`, `construir`, `corParede`, `corFundo`, `corPiso`, `corTeto` | Registra a sala, monta a estrutura e alterna sua visibilidade |
| `porta-sala` | `js/componentes/porta-sala.js` | `destino`, `anguloAbertura`, `duracaoAbertura` | Destaque no hover, abertura da porta e teletransporte |
| `ponto-interesse` | `js/componentes/ponto-interesse.js` | `poi`, `cor`, `raio`, `rotulo`, `luz`, `intensidadeLuz` | Hotspot com esfera emissiva, anel, nome e luz pontual |
| `pulsar` | `js/componentes/pulsar.js` | `amplitude`, `periodo` | Pulsação de escala; parada com redução de movimento |
| `painel-museu` | `js/componentes/painel-museu.js` | `titulo`, `subtitulo`, `texto`, `largura`, `altura`, `suporte`, `inclinacao` | Painel de leitura com moldura e texto |
| `obra-quadro` | `js/componentes/obra-quadro.js` | `largura`, `altura`, `motivo`, `corTela`, `cores`, `corMoldura`, `legenda` | Quadro em primitivas (motivos: liso, faixas, blocos, paisagem) |
| `obra-escultura` | `js/componentes/obra-escultura.js` | `tipo`, `cor`, `metalness`, `roughness`, `alturaPedestal` | Escultura em primitivas (tipos: coluna, anel, equilibrio) |
| `gatilho-audio` | `js/componentes/gatilho-audio.js` | `poi`, `tipo` | Configura o `a-sound` posicional e o registra no sistema de áudio |
| `controle-navegacao` | `js/componentes/controle-navegacao.js` | `passoGiro` | Limites da sala, observador fixo e giro com Q e E |
| `controle-maos` | `js/componentes/controle-maos.js` | `passoGiro`, `tempoOlhar` | Lasers das mãos, cursor por olhar e giro pelo analógico |
| `ficha-vr` | `js/componentes/ficha-vr.js` | `distancia` | Ficha 3D à frente do visitante no modo VR |
| `medidor-desempenho` | `js/componentes/medidor-desempenho.js` | `intervalo` | Contador de FPS e `MUSEU.metricas()` |

O shader `ceu-gradiente` (`js/shaders/ceu-gradiente.js`) é registrado com `AFRAME.registerShader` e recebe `corTopo`, `corHorizonte` e `corBase`.

## Sistemas

| Sistema | Arquivo | Estado | Funções | Eventos emitidos |
|---|---|---|---|---|
| `estado-visita` | `js/sistemas/estado-visita.js` | sala atual, salas registradas, preferências, bloqueio dos controles | `irPara(sala)`, `abrirFicha(poi)`, `bloquearControles(sim/não)` | `sala-alterada`, `ficha-solicitada`, `controles-bloqueados` |
| `audio-museu` | `js/sistemas/audio-museu.js` | áudio em reprodução, gatilhos registrados | `tocar(poi, tipo, modo)`, `parar()`, `bipConfirmacao()` | `audio-iniciado`, `audio-parado` |

## Fluxo de interação

Clique em um ponto de interesse:

1. O `cursor` emite `click` na esfera do marcador; o evento sobe até a entidade com `ponto-interesse`.
2. `ponto-interesse` chama `estado-visita.abrirFicha('P02')`.
3. `estado-visita` emite `ficha-solicitada`.
4. Fora do VR, `js/interface/fichas.js` abre a ficha HTML e os controles de movimento ficam bloqueados. No VR, `ficha-vr` exibe a ficha 3D.

Clique em uma porta:

1. `porta-sala` recebe o `click` da folha, da maçaneta ou da placa.
2. A dobradiça gira (`animation__abrir`) e, ao final, chama `estado-visita.irPara('arquitetura')`.
3. O sistema escurece a tela, exibe só a sala de destino, move o rig até a entrada e reinicia o olhar.
4. `sala-alterada` é emitido; `controle-navegacao` aplica os limites e a regra de observador fixo da nova sala.

## Coordenadas

| Sala | Posição no mundo | Observação |
|---|---|---|
| Átrio | x = 0 | Paredes de x −7 a 7, z −10 a 2, altura 4,5 m |
| Arquitetura | x = −40 | Mesmas medidas |
| Objetos e memória | x = 40 | Mesmas medidas |
| Lugar e práticas | z = −60 | Sem paredes; esfera do céu com raio de 60 m |

As posições dos filhos de cada sala são locais, relativas ao centro da sala.

## Interface HTML

A interface fica fora do ECS, em HTML comum, para funcionar com leitor de tela e teclado. Ela se comunica com a cena por eventos e pelas funções públicas dos sistemas.

| Arquivo | Papel | Eventos ouvidos | Chamadas |
|---|---|---|---|
| `js/interface/fichas.js` | Monta o conteúdo de um POI (ficha e catálogo) | `ficha-solicitada` | `audio-museu.tocar()`, `audio-museu.parar()` |
| `js/interface/catalogo.js` | Monta o catálogo por sala, com índice | — | `MUSEU.interface.irParaSalaPeloCatalogo()` |
| `js/interface/interface.js` | Carregamento, entrada, ajuda, mapa, pausa, encerramento, barra e atalhos | `loaded`, `sala-alterada`, `poi-em-foco`, `porta-em-foco`, `enter-vr` | `estado-visita.irPara()`, `estado-visita.bloquearControles()` |

## Transições da AP1

| Transição | Implementação |
|---|---|
| T01 Entrada → Átrio | Botão "Iniciar visita 3D" (`interface.js`) |
| T02 Átrio ↔ Salas | Portas e mapa da parede (`porta-sala`), botão Mapa; teletransporte em `estado-visita.irPara()` |
| T03 Sala → Sala | Botão Mapa (tecla `M`) |
| T04 Ambiente → Ficha | `ponto-interesse` → `ficha-solicitada` → `fichas.js` (Etapa 4) |
| T05 Visita 3D ↔ Catálogo | Botão Catálogo (tecla `C`) (Etapa 4) |
| T06 Ambiente → Saída | Botão "Encerrar visita" (Etapa 4) |
