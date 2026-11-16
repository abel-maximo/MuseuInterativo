# Plano de testes de usabilidade e desempenho

## Objetivos

1. Verificar se o visitante entra, se orienta e troca de sala sem ajuda (O1, O3).
2. Verificar se encontra e entende as fichas, inclusive a fonte de cada informação (O2, O6).
3. Verificar se o catálogo e o teclado bastam para quem não usa mouse ou 3D (O4, RNF03).
4. Verificar conforto visual: ausência de enjoo e desconforto (RNF05).
5. Medir desempenho no PC: FPS, tempo de carregamento, draw calls, triângulos e tamanho das texturas (O5, RNF01, RNF02).

## Participantes

| Perfil (AP1 1.1) | Quantidade | Observação |
|---|---|---|
| Estudantes a partir de 14 anos | 3 a 5 | Com autorização do responsável, se menores |
| Professores | 1 a 2 | |
| Pessoa que usa só teclado ou leitor de tela | 1 | Pode ser simulação com leitor de tela (NVDA, VoiceOver) |

Nenhum dado pessoal é coletado pelo museu. Nas anotações do teste, use códigos (U1, U2...), não nomes.

## Dispositivos e navegadores

| Dispositivo | Navegadores | Uso |
|---|---|---|
| PC Windows ou Linux, monitor 1920 × 1080 | Chrome, Firefox, Edge | Testes principais |
| Mac | Safari | Compatibilidade (RNF04) |
| HMD conectado ao PC (se houver) | Navegador com WebXR | Sessão VR opcional (RF12) |

## Roteiro das tarefas

Leia a tarefa em voz alta e não ajude, a não ser que o participante desista. Cronometre.

| # | Tarefa | Sucesso quando |
|---|---|---|
| T1 | "Comece a visita em 3D." | Chega ao átrio e fecha a ajuda |
| T2 | "Descubra do que fala o painel de apresentação." | Abre a ficha da apresentação |
| T3 | "Vá até a sala de arquitetura e abra a ficha da maquete." | Ficha da maquete aberta |
| T4 | "Diga qual é a fonte dessa informação." | Encontra o campo Fonte |
| T5 | "Vá para a sala de objetos sem passar pelo átrio." | Usa o botão Mapa |
| T6 | "Volte ao átrio." | Usa a porta ou o botão Voltar ao Átrio |
| T7 | "Vá até a sala de práticas culturais e olhe em volta." | Gira a vista no panorama |
| T8 | "Abra o vídeo." | Ficha do vídeo aberta |
| T9 | Só com teclado: "Abra o catálogo e encontre o utensílio." | Chega ao utensílio sem mouse |
| T10 | "Pause a visita e depois encerre." | Usa Pausar e Encerrar visita |

## Métricas de usabilidade

| Métrica | Como medir | Meta |
|---|---|---|
| Sucesso na tarefa | Concluiu sozinho? (sim / com ajuda / não) | ≥ 80% sem ajuda |
| Tempo por tarefa | Cronômetro | Comparar entre participantes |
| Erros | Cliques errados, caminhos errados | Registrar onde acontecem |
| Facilidade (SEQ) | "De 1 a 7, quão fácil foi?" após cada tarefa | Média ≥ 5,5 |
| SUS | Questionário de 10 itens ao final | ≥ 68 |
| Conforto | "Sentiu tontura, enjoo ou cansaço visual?" (0 nada a 3 forte) | Média ≤ 1 |

## Métricas de desempenho

Abra `http://localhost:8000/?desempenho`. O painel no canto inferior esquerdo mostra os números. No console do navegador, `MUSEU.metricas()` devolve os mesmos dados.

| Métrica | Como medir | Meta |
|---|---|---|
| FPS | Painel do medidor, 30 s parado e 30 s andando em cada sala | ≥ 60 (RNF01) |
| Tempo de carregamento | DevTools > Network, sem cache, até a tela de entrada aparecer; repetir com "Fast 4G" | Poucos segundos (RNF02) |
| Draw calls | Painel do medidor, em cada sala | < 100 |
| Triângulos | Painel do medidor, em cada sala | < 100 mil |
| Tamanho das texturas | Lado maior de cada arquivo em `assets/texturas` e `assets/imagens` | ≤ 1024 px (AT03) |
| Peso total da página | DevTools > Network, coluna "transferred" | Registrar |

## Registro

Anote os resultados em `validacao/registro-testes.csv` (uma linha por participante e tarefa) e as métricas em `validacao/metricas-desempenho.csv`. O resumo vai para `documentacao/relatorio-testes.md`.
