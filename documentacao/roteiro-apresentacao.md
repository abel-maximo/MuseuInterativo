# Roteiro da apresentação e da demonstração ao vivo

Duração sugerida: 10 minutos de apresentação + 5 de perguntas.

## Antes de começar (checklist)

- [ ] Abrir a versão publicada (`https://abel-maximo.github.io/MuseuInterativo/`) **e** deixar um servidor local pronto como plano B (`python -m http.server 8000`).
- [ ] Testar o projetor: resolução, brilho e se o texto da interface está legível do fundo da sala.
- [ ] Ligar o som do computador, mesmo sem áudios no acervo (para o bip de confirmação).
- [ ] Deixar uma aba com `?desempenho` aberta para mostrar as métricas.
- [ ] Deixar o `README.md` e a pasta `documentacao/` abertos no GitHub.
- [ ] Se houver HMD, testar a sessão VR antes da aula.

## Ordem da demonstração

| Tempo | O que mostrar | O que dizer | Requisito |
|---|---|---|---|
| 0:00 | Tela de entrada | Problema: distância, custo e barreiras de acesso a museus. A visita abre no navegador, sem cadastro. | RF01, O1 |
| 0:45 | Preferências da entrada | Troca de sala sem animação (liga sozinha com "reduzir movimento" do sistema), som de confirmação, texto maior. | RF09, RNF05 |
| 1:15 | "Começar a visita 3D" → ajuda | Cartão de orientação; fecha com `Esc`. | T01, O1 |
| 1:45 | Átrio | Mapa sempre visível, três portas, painel de apresentação. Andar com WASD, girar com `Q`/`E`. | RF03, RF02 |
| 2:30 | Passar o mouse no marcador laranja → clicar | Dica embaixo; ficha lateral com contexto, fonte, crédito, licença e original/réplica. Fechar com `Esc`. | RF04, RF06, T04 |
| 3:30 | Passar o mouse na porta Arquitetura → clicar | A porta abre na dobradiça, a tela escurece e o visitante entra. | T02, RNF05 |
| 4:15 | Sala Arquitetura | Maquete, imagem documental, painel de conservação. Mostrar o limite da parede andando até ela. | RF02 |
| 4:45 | `M` → "Objetos e memória" | Troca de sala pelo mapa, sem voltar ao átrio. | T03, RF05 |
| 5:15 | Ficha do utensílio → "Ouvir narração" | Áudio posicional sob demanda; avisa que o arquivo ainda não foi adicionado. | RF08 |
| 5:45 | `M` → "Lugar e práticas culturais" | Panorama com observador fixo: só gira a vista. Abrir a ficha do vídeo (legendas e transcrição). | RF08, AT05, AT06 |
| 6:30 | "Voltar ao Átrio" na barra | Botão de volta em todas as salas. | RF05 |
| 7:00 | `C` → catálogo, navegar só com `Tab` | Mesmo conteúdo das fichas, em texto, para leitor de tela e teclado. | RF07, T05, RNF03 |
| 7:45 | `P` → pausa; "Encerrar visita" | Mapa final e créditos. | RF11, T06 |
| 8:15 | Aba com `?desempenho` | Draw calls e triângulos por sala; uma sala visível por vez. | RNF01 |
| 8:45 | VR (se houver HMD) | Laser das mãos ou olhar fixo; ficha 3D. Sem HMD, mostrar o botão de VR e explicar. | RF12 |
| 9:15 | GitHub | Commits incrementais, `README`, arquitetura ECS, relatório de testes, registro de ativos. | Documentação |

## Plano B

| Problema | O que fazer |
|---|---|
| Sem internet (A-Frame vem do `aframe.io`) | Baixar `aframe.min.js` 1.7.0 antes, salvar em `js/vendor/` e trocar o `src` do `<script>` só na máquina da apresentação |
| WebGL não abre no computador da sala | A entrada avisa e o catálogo continua funcionando: apresentar por ele e mostrar as capturas em `documentacao/capturas/` |
| Projetor com pouco contraste | Marcar "Texto maior" na entrada |

## Guia para os slides (8 slides)

| # | Título | Conteúdo |
|---|---|---|
| 1 | Museu Virtual Imersivo | Nome, disciplina, autoria; captura do átrio (`capturas/02-atrio.jpg`) |
| 2 | Problema e público | Barreiras de acesso a museus; estudantes a partir de 14 anos, professores, pessoas com necessidades de acessibilidade |
| 3 | Mapa da experiência | 4 ambientes, 9 pontos de interesse, transições T01–T06 |
| 4 | Arquitetura ECS | Diagrama de `arquitetura-ecs.md`: dados → componentes → sistemas → eventos → interface |
| 5 | Interação e conforto | Portas que abrem, teletransporte com escurecimento, giro em passos, observador fixo no panorama |
| 6 | Acessibilidade | Catálogo equivalente, teclado completo, contraste AA, legendas, audiodescrição, sem coleta de dados |
| 7 | Desempenho | Tabela de draw calls e triângulos por sala; otimizações com antes e depois |
| 8 | Próximos passos | Ativos reais com a curadoria, testes com usuários, medições de FPS no PC |
