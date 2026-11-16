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
| `camera` | `camera`, `look-controls`, `wasd-controls`, `controle-navegacao` | Olhar e andar do visitante |
| `cursor-mouse` | `cursor`, `raycaster` | Seleção por clique do mouse |
| Luzes | `light` (ambient, directional, point) | Iluminação geral e de destaque |

## Componentes

| Componente | Arquivo | Propriedades principais | O que faz |
|---|---|---|---|
| `sala-museu` | `js/componentes/sala-museu.js` | `id`, `construir`, `largura`, `profundidade`, `altura`, cores | Registra a sala, monta piso, teto, paredes e rodapés, liga e desliga a sala |
| `porta-sala` | `js/componentes/porta-sala.js` | `destino` | Ao clicar, leva o visitante a outra sala |
| `ponto-interesse` | `js/componentes/ponto-interesse.js` | `poi`, `cor`, `raio`, `rotulo` | Cria o marcador do POI, dá retorno visual ao passar o cursor e abre a ficha no clique |
| `painel-museu` | `js/componentes/painel-museu.js` | `titulo`, `subtitulo`, `texto`, `largura`, `altura`, `suporte`, `inclinacao` | Painel de leitura com moldura, título e texto |
| `gatilho-audio` | `js/componentes/gatilho-audio.js` | `poi`, `tipo` | Prepara o `<a-sound>` posicional e o registra no sistema de áudio |
| `controle-navegacao` | `js/componentes/controle-navegacao.js` | `passoGiro` | Mantém o visitante dentro da sala, desliga o andar no panorama e gira a vista com Q e E |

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
5. A interface HTML ouve o evento e abre a ficha (Etapa 4).

Clique em uma porta:

1. `porta-sala` recebe o `click` da folha, da maçaneta ou da placa.
2. Chama `estado-visita.irPara('arquitetura')`.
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
