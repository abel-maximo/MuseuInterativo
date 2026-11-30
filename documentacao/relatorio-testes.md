# Relatório de testes de usabilidade e desempenho

O relatório separa o que foi **medido de forma automatizada** do que **ainda precisa ser testado com pessoas**. Nenhum número abaixo foi estimado.

## 1. Ambiente das medições automatizadas

| Item | Valor |
|---|---|
| Data | 29/11/2026 |
| Navegador | Chromium controlado por Playwright |
| Renderização | SwiftShader |
| Servidor | `python -m http.server`, local |
| Resolução | 1440 × 810 |
| A-Frame | 1.7.0 |

Os testes automatizados simulam cliques e teclas reais, mas não substituem testes com usuários. Por usar renderização em CPU, o ambiente serve para contar elementos da cena.

## 2. Testes funcionais automatizados

| # | Teste | Resultado |
|---|---|---|
| F01 | A página abre sem erros no console e mostra a tela de entrada | Passou |
| F02 | "Iniciar visita 3D" fecha a entrada, abre a ajuda e inicia a música | Passou |
| F03 | Os textos 3D (painéis, placas e nomes) aparecem com a página aberta direto do disco | Passou |
| F04 | Clique no marcador da apresentação abre a ficha lateral; `Esc` fecha | Passou |
| F05 | Clique na porta abre a folha, escurece a tela e leva à sala de destino | Passou |
| F06 | "Voltar ao Átrio" na barra leva ao átrio e o botão some | Passou |
| F07 | `M` abre o mapa; escolher "Lugar e práticas culturais" teletransporta | Passou |
| F08 | Na sala do panorama, andar fica desligado (observador fixo) | Passou |
| F09 | Clique na tela do vídeo abre a ficha com o player do YouTube | Passou |
| F10 | A música para enquanto a ficha do vídeo está aberta e volta ao fechar | Passou |
| F11 | `P` pausa a cena e a música; `Esc` retoma as duas | Passou |
| F12 | O botão "Música" desliga e liga a música e atualiza o texto do botão | Passou |
| F13 | `C` abre o catálogo com os 11 pontos de interesse | Passou |
| F14 | O marcador pulsa; com redução de movimento, fica parado | Passou |


## 3. Métricas medidas

Valores do renderizador (`renderer.info`) com a câmera na entrada de cada sala.

| Sala | Draw calls | Triângulos | Entidades | Componentes ativos | Luzes |
|---|---|---|---|---|---|
| Átrio | 70 | 7.862 | 95 | 247 | 2 |
| Arquitetura | 138 | 6.455 | 168 | 466 | 3 |
| Objetos e memória | 88 | 18.020 | 115 | 310 | 5 |
| Lugar e práticas culturais | 19 | 2.049 | 25 | 60 | 2 |

| Métrica | Valor |
|---|---|
| Tempo até a tela de entrada (servidor local) | 1,6 s |
| Texturas carregadas | 1 (fonte dos textos 3D) |
| Código (HTML, CSS e JavaScript) | 258 KB, dos quais 155 KB são a fonte embutida |
| Música ambiente (somente versão local) | 4,3 MB, carregada em segundo plano |
| Erros no console | 0 |

## 4. Otimizações aplicadas

| Otimização | Efeito |
|---|---|
| Só a sala atual fica visível; as outras saem do raycaster | Menos objetos desenhados e menos alvos de clique |
| Luzes pontuais apenas nos pontos de interesse, dentro de cada sala | Luzes de salas escondidas não entram no cálculo de iluminação |
| Poucos segmentos nas primitivas pequenas (marcadores, árvores, puxadores) | Menos triângulos sem perda visível |
| Anel dos marcadores com uma faixa de geometria | Menos triângulos por marcador |
| Mixins para materiais e geometrias repetidos | Código menor e materiais padronizados |
| Fonte única para todos os textos 3D | Uma só textura compartilhada |
| Player do vídeo criado só ao abrir a ficha e removido ao fechar | Nada do YouTube é carregado antes do pedido do visitante |
