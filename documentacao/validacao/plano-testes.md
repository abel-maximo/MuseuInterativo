# Plano de testes de usabilidade

## Objetivos

1. Verificar se o visitante entra, se orienta e troca de sala sem ajuda (O1, O3).
2. Verificar se encontra e compreende as fichas, inclusive a fonte de cada informação (O2, O6).
3. Verificar se o catálogo e o teclado atendem quem não usa mouse ou 3D (O4, RNF03).
4. Verificar conforto visual: ausência de enjoo e desconforto (RNF05).
5. Verificar carregamento e compatibilidade nos navegadores-alvo (RNF02, RNF04).

## Participantes

| Perfil (AP1, seção 1.1) | Quantidade | Observação |
|---|---|---|
| Estudantes a partir de 14 anos | 3 a 5 | Com autorização do responsável, se menores |
| Professores | 1 a 2 | |
| Pessoa que usa apenas teclado ou leitor de tela | 1 | Pode ser simulado com NVDA ou VoiceOver |

O museu não coleta dados pessoais. Nas anotações, os participantes são identificados por códigos (U1, U2...).

## Dispositivos e navegadores

| Dispositivo | Navegadores | Uso |
|---|---|---|
| PC Windows ou Linux, monitor 1920 × 1080 | Chrome, Firefox, Edge | Testes principais |
| Mac | Safari | Compatibilidade (RNF04) |
| HMD conectado ao PC (se disponível) | Navegador com WebXR | Sessão VR opcional (RF12) |

## Roteiro de tarefas

O aplicador lê a tarefa em voz alta, cronometra e não ajuda, salvo se o participante desistir.

| # | Tarefa | Critério de sucesso |
|---|---|---|
| T1 | "Inicie a visita em 3D." | Chega ao átrio e fecha a ajuda |
| T2 | "Descubra do que trata o painel de apresentação." | Abre a ficha da apresentação |
| T3 | "Vá até a sala de arquitetura e abra a ficha da maquete." | Ficha da maquete aberta |
| T4 | "Informe a fonte dessa informação." | Localiza o campo Fonte |
| T5 | "Vá para a sala de objetos sem passar pelo átrio." | Usa o botão Mapa |
| T6 | "Volte ao átrio." | Usa a porta ou o botão Voltar ao Átrio |
| T7 | "Vá até a sala de práticas culturais e olhe em volta." | Gira a vista no panorama |
| T8 | "Abra a ficha do vídeo." | Ficha do vídeo aberta |
| T9 | Só com teclado: "Abra o catálogo e encontre o utensílio." | Chega ao utensílio sem mouse |
| T10 | "Pause a visita e depois encerre." | Usa Pausar e Encerrar visita |

## Métricas

| Métrica | Como medir | Meta |
|---|---|---|
| Sucesso na tarefa | Concluiu sozinho? (sim / com ajuda / não) | ≥ 80% sem ajuda |
| Tempo por tarefa | Cronômetro | Comparar entre participantes |
| Erros | Cliques e caminhos errados | Registrar onde ocorrem |
| Facilidade (SEQ) | "De 1 a 7, quão fácil foi?" após cada tarefa | Média ≥ 5,5 |
| SUS | Questionário de 10 itens ao final | ≥ 68 |
| Conforto | "Sentiu tontura, enjoo ou cansaço visual?" (0 nada a 3 forte) | Média ≤ 1 |
| Carregamento | DevTools > Network, sem cache, até a tela de entrada | Poucos segundos (RNF02) |

O contador de FPS no canto da tela pode ser anotado como observação; o projeto não adota meta numérica de FPS.

## Registro

Os resultados são registrados por participante e tarefa, identificando cada participante por código.
