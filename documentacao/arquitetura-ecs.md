# Arquitetura Entidade-Componente-Sistema (ECS)

O A-Frame organiza tudo em três peças:

- **Entidade**: um objeto da cena (`<a-entity>` ou uma primitiva como `<a-box>`). Sozinha, não faz nada.
- **Componente**: um comportamento ou aparência reutilizável, ligado a uma entidade como atributo HTML (`ponto-interesse="poi: P02"`).
- **Sistema**: um objeto único por cena que guarda estado e lógica compartilhados entre vários componentes.

Neste projeto, os dados ficam separados do código, em `js/dados/acervo.js`. A cena, as fichas e o catálogo leem desse mesmo arquivo.

```
js/dados/acervo.js ──────────────┬──────────────┬─────────────────┐
                                 │              │                 │
                       componentes da cena   interface HTML    catálogo
                                 │              │                 │
                         sistemas (estado-visita, audio-museu)
                                 │
                       eventos na cena (sala-alterada, ficha-solicitada ...)
```

## Entidades da cena

| Entidade (id) | Componentes | Papel |
|---|---|---|
| `sala-atrio` | `sala-museu` | Ambiente A0: três portas, mapa e painel de apresentação |
| `sala-arquitetura` | `sala-museu` | Ambiente A1: maquete, imagem documental, painel de conservação |
| `sala-objetos` | `sala-museu` | Ambiente A2: utensílio, ferramenta, painel de relações |
| `sala-praticas` | `sala-museu` (sem paredes) | Ambiente A3: panorama 360º e vídeo |
| `porta-arquitetura`, `porta-objetos`, `porta-praticas` | `porta-sala` | Portas do átrio para as salas |
| `porta-volta-arquitetura`, `porta-volta-objetos`, `botao-volta-praticas` | `porta-sala` | Volta ao átrio em cada sala |
| Linhas do `mapa-atrio` | `porta-sala` | Mapa da parede: clicar na sala leva até ela |
| Marcadores dos POIs (9) | `ponto-interesse` | Esfera laranja, anel e nome; abrem a ficha |
| `painel-apresentacao`, `painel-conservacao`, `painel-relacoes` | `painel-museu` | Painéis de leitura |
| `<a-sound>` de cada POI | `gatilho-audio` (+ `sound`) | Narração e audiodescrição posicionais |
| `visitante` | — | Rig: é ele que se move no teletransporte |
| `visitante` | `controle-maos` | Cria os lasers das mãos e o cursor por olhar (VR) |
| `camera` | `camera`, `look-controls`, `wasd-controls`, `controle-navegacao` | Olhar e andar do visitante |
| `cursor-mouse` | `cursor`, `raycaster` | Seleção por clique do mouse |
| `mao-esquerda`, `mao-direita` (criadas por `controle-maos`) | `laser-controls`, `raycaster` | Seleção pelo gatilho do controle no HMD |
| `cursor-olhar` (criado por `controle-maos`) | `cursor` (fuse), `raycaster`, `animation` | Seleção por olhar fixo no HMD sem controles |
| `ficha-vr` | `ficha-vr`, `painel-museu` | Ficha em 3D dentro do óculos |
| `a-scene` | `medidor-desempenho` | FPS, draw calls e triângulos (com `?desempenho`) |
| Luzes | `light` (ambient, directional, point) | Iluminação geral e de destaque |

## Componentes

| Componente | Arquivo | Propriedades principais | O que faz |
|---|---|---|---|
| `sala-museu` | `js/componentes/sala-museu.js` | `id`, `construir`, `largura`, `profundidade`, `altura`, cores | Registra a sala, monta piso, teto, paredes e rodapés, liga e desliga a sala |
| `porta-sala` | `js/componentes/porta-sala.js` | `destino`, `anguloAbertura`, `duracaoAbertura` | Destaca a porta no hover, abre a folha na dobradiça e leva o visitante a outra sala |
| `ponto-interesse` | `js/componentes/ponto-interesse.js` | `poi`, `cor`, `raio`, `rotulo` | Cria o marcador do POI, dá retorno visual ao passar o cursor e abre a ficha no clique |
| `painel-museu` | `js/componentes/painel-museu.js` | `titulo`, `subtitulo`, `texto`, `largura`, `altura`, `suporte`, `inclinacao` | Painel de leitura com moldura, título e texto |
| `gatilho-audio` | `js/componentes/gatilho-audio.js` | `poi`, `tipo` | Prepara o `<a-sound>` posicional e o registra no sistema de áudio |
| `controle-navegacao` | `js/componentes/controle-navegacao.js` | `passoGiro` | Mantém o visitante dentro da sala, desliga o andar no panorama e gira a vista com Q e E |
| `controle-maos` | `js/componentes/controle-maos.js` | `passoGiro`, `tempoOlhar` | Lasers das mãos, cursor por olhar sem controles, giro de 30º pelo analógico |
| `ficha-vr` | `js/componentes/ficha-vr.js` | `distancia` | Mostra a ficha em 3D à frente do visitante quando está no óculos |
| `medidor-desempenho` | `js/componentes/medidor-desempenho.js` | `intervalo` | Painel de métricas e `MUSEU.metricas()` para os testes |

## Sistemas

| Sistema | Arquivo | Estado | Funções | Eventos emitidos |
|---|---|---|---|---|
| `estado-visita` | `js/sistemas/estado-visita.js` | sala atual, salas registradas, preferências, controles bloqueados | `irPara(sala)`, `abrirFicha(poi)`, `bloquearControles(sim/não)` | `sala-alterada`, `ficha-solicitada`, `controles-bloqueados` |
| `audio-museu` | `js/sistemas/audio-museu.js` | som tocando agora, gatilhos registrados | `tocar(poi, tipo, modo)`, `parar()`, `bipConfirmacao()` | `audio-iniciado`, `audio-parado` |

## Fluxo de uma interação

Clique em um ponto de interesse:

1. O `cursor` do mouse emite `click` na esfera do marcador.
2. O evento sobe até a entidade com `ponto-interesse`.
3. `ponto-interesse` chama `audio-museu.bipConfirmacao()` e `estado-visita.abrirFicha('P02')`.
4. `estado-visita` emite `ficha-solicitada` na cena.
5. Fora do VR, `js/interface/fichas.js` ouve o evento e abre a ficha HTML no painel lateral; o sistema trava os controles enquanto ela está aberta.
6. No VR, `ficha-vr` ouve o mesmo evento e mostra a ficha em 3D.

Clique em uma porta:

1. `porta-sala` recebe o `click` da folha, da maçaneta ou da placa.
2. Anima a dobradiça (`animation__abrir`) e, ao terminar, chama `estado-visita.irPara('arquitetura')`.
3. O sistema escurece a tela, mostra só a sala de destino, move o rig até a entrada e zera o olhar.
4. Emite `sala-alterada`; `controle-navegacao` aplica os limites e a regra de observador fixo da nova sala.

## Coordenadas

As salas ficam afastadas no mundo e só uma fica visível por vez:

| Sala | Centro | Observação |
|---|---|---|
| Átrio | x = 0 | Paredes de x −7 a 7, z −10 a 2, altura 4,5 m |
| Arquitetura | x = −40 | Mesmas medidas |
| Objetos e memória | x = 40 | Mesmas medidas |
| Lugar e práticas | z = −60 | Sem paredes; céu com raio de 60 m |

Dentro de cada sala, as posições dos filhos são locais (relativas ao centro da sala).

## Interface HTML (fora do ECS)

A interface não é um componente A-Frame: é HTML comum, para funcionar com leitor de tela e teclado.
Ela conversa com a cena só por eventos e pelas funções públicas dos sistemas.

| Arquivo | Papel | Ouve | Chama |
|---|---|---|---|
| `js/interface/fichas.js` | Monta o conteúdo de um ponto (ficha e catálogo) e abre a ficha | `ficha-solicitada` | `audio-museu.tocar()`, `audio-museu.parar()` |
| `js/interface/catalogo.js` | Monta o catálogo por sala, com índice | — | `MUSEU.interface.irParaSalaPeloCatalogo()` |
| `js/interface/interface.js` | Carregamento, entrada, preferências, ajuda, mapa, pausa, encerramento, barra, atalhos e dicas | `loaded`, `sala-alterada`, `poi-em-foco`, `porta-em-foco`, `enter-vr` | `estado-visita.irPara()`, `estado-visita.bloquearControles()`, `cena.pause()` / `play()` |

## Transições da AP1 no código

| Transição | Onde está |
|---|---|
| T01 Entrada → Átrio | Botão "Começar a visita 3D" (`interface.js`) |
| T02 Átrio ↔ Salas | Portas e mapa da parede (`porta-sala`), botão Mapa (`interface.js`), teletransporte em `estado-visita.irPara()` |
| T03 Sala → Sala | Botão Mapa (tecla `M`) |
| T04 Ambiente → Ficha | `ponto-interesse` → `ficha-solicitada` → `fichas.js`; volta com "Fechar" ou `Esc` |
| T05 Visita 3D ↔ Catálogo | Botão Catálogo (tecla `C`) e "Voltar à visita 3D" |
| T06 Ambiente → Saída | Botão "Encerrar visita" |
