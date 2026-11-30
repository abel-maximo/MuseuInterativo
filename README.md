# Museu Virtual Imersivo

Visita virtual a um museu sobre patrimônio histórico e cultural brasileiro, desenvolvida com A-Frame 1.7.0 (WebXR) para o navegador do computador.

Projeto final da disciplina **Aplicações e Experiências Imersivas** (2026/2), prof. Mykael Deolindo.
Autoria: **Abel Maximo da Silva**.

Versão publicada: https://abel-maximo.github.io/MuseuInterativo/

## Descrição

- Quatro ambientes: Átrio, Arquitetura, Objetos e memória e Lugar e práticas culturais.
- Onze pontos de interesse com descrição, incluindo maquete, pintura, vaso, enxada, pilão e lamparina.
- Acervo e ambientação construídos apenas com primitivas do A-Frame.
- Panorama 360° representado por esfera com gradiente.
- Vídeo documental "500 Anos em 25 Minutos: Toda a História do Brasil" (canal Atlas das Eras), exibido na ficha a partir do YouTube.
- Música ambiente que começa ao abrir o museu e pode ser desligada a qualquer momento.
- Catálogo em texto com o mesmo conteúdo das fichas.
- Contador de FPS no canto inferior esquerdo.
- Sem cadastro e sem coleta de dados.

## Como usar

| Ação | Como fazer |
|---|---|
| Andar | `W` `A` `S` `D` ou setas |
| Olhar em volta | Arrastar o mouse, ou `Q` e `E` |
| Abrir a ficha de uma peça | Clicar no marcador amarelo |
| Fechar uma janela | Botão "Fechar" ou `Esc` |
| Trocar de sala | Porta, mapa da parede do átrio ou botão **Mapa** (`M`) |
| Voltar ao Átrio | Porta "Voltar ao Átrio" em cada sala ou botão na barra superior |
| Catálogo, ajuda, pausa | `C`, `H`, `P` |
| Ligar ou desligar a música | Botão **Música** na barra superior |
| Sair | Botão **Encerrar visita** |

Com óculos de realidade virtual, o laser das mãos ou o olhar fixo selecionam pontos e portas.

## Execução local

A cena abre direto pelo `index.html`. Para o vídeo do YouTube funcionar:

```bash
python -m http.server 8000
# ou
npx serve .
```

Acesse `http://localhost:8000` no Chrome, Firefox, Edge ou Safari. O A-Frame é carregado de `aframe.io`, por isso a primeira abertura requer internet.

A música ambiente (`audio/purpose-is-glorious.mp3`) fica apenas no computador local e não é enviada ao repositório, por ser protegida por direitos autorais. Sem o arquivo, a visita funciona normalmente, sem música e sem o botão Música.

## Tecnologias

| Tecnologia | Uso |
|---|---|
| A-Frame 1.7.0 | Cena 3D, ECS, WebXR, cursor e raycaster |
| HTML5 e `<dialog>` | Interface acessível fora do canvas: fichas, catálogo, mapa e telas |
| CSS | Tema, contraste AA, foco visível e redução de movimento |
| JavaScript | Componentes, sistema e interface, sem etapa de build |
| YouTube (player incorporado) | Vídeo documental |

## Decisões de projeto

| Decisão | Justificativa |
|---|---|
| Acervo em primitivas geométricas | Nenhum arquivo externo de imagem, modelo ou textura; cena leve |
| Interface em HTML fora do canvas | Teclado, leitor de tela e contraste funcionam de forma nativa |
| Uma sala visível por vez | Menos objetos desenhados e menos alvos de clique |
| Teletransporte com escurecimento e opção sem animação | Evita desconforto com movimento |
| Observador fixo no panorama | Evita a falsa sensação de deslocamento |
| Fonte dos textos 3D embutida no código | Os textos aparecem mesmo com a página aberta direto do disco |
| Música com botão de liga/desliga, silenciada na pausa e no vídeo | O visitante controla o som da visita |
| Player do vídeo criado só ao abrir a ficha | Nada do YouTube é carregado antes do pedido do visitante |
| Conteúdo inserido com `textContent` | Impede que texto do acervo seja executado como código |

## Organização em ECS

| Tipo | Nome | Função |
|---|---|---|
| Sistema | `estado-visita` | Sala atual, teletransporte, preferências e bloqueio dos controles |
| Componente | `sala-museu` | Piso, teto e paredes da sala; exibe só a sala atual |
| Componente | `porta-sala` | Passagem entre salas (portas, mapa e botão de volta) |
| Componente | `ponto-interesse` | Hotspot do ponto: esfera emissiva, anel, nome e luz pontual |
| Componente | `abre-ficha` | Abre a ficha ao clicar na tela do vídeo |
| Componente | `pulsar` | Pulsação do anel do hotspot |
| Componente | `painel-museu` | Painel informativo |
| Componente | `obra-quadro` | Quadro em primitivas |
| Componente | `obra-escultura` | Escultura em primitivas |
| Componente | `controle-navegacao` | Movimento no plano, limites da sala e giro com Q e E |
| Componente | `controle-maos` | Seleção em sessão WebXR, com mouse e teclado como alternativa |
| Componente | `ficha-vr` | Ficha 3D no modo VR |
| Componente | `medidor-desempenho` | Contador de FPS |
| Shader | `ceu-gradiente` | Gradiente do panorama |

Entidades, eventos e fluxo de interação: [`documentacao/arquitetura-ecs.md`](documentacao/arquitetura-ecs.md).

## Estrutura de pastas

```
├── index.html
├── css/estilo.css
├── audio/              música ambiente (somente local, fora do Git)
├── js/
│   ├── dados/          acervo e fonte dos textos 3D
│   ├── sistemas/
│   ├── componentes/
│   ├── shaders/
│   └── interface/      fichas, catálogo, música, telas e atalhos
└── documentacao/
    ├── arquitetura-ecs.md
    ├── relatorio-testes.md
    ├── curadoria/registro-ativos.md
    └── validacao/plano-testes.md
```

## Testes

- Plano de testes com usuários: [`documentacao/validacao/plano-testes.md`](documentacao/validacao/plano-testes.md)
- Relatório com métricas e otimizações: [`documentacao/relatorio-testes.md`](documentacao/relatorio-testes.md)

## Créditos

| Item | Autoria | Licença |
|---|---|---|
| Código, cena e interface | Abel Maximo da Silva | Uso acadêmico |
| A-Frame 1.7.0 | A-Frame authors | MIT |
| Fonte DejaVu Sans | Bitstream, Inc.; projeto DejaVu | Bitstream Vera / DejaVu |
| Vídeo "500 Anos em 25 Minutos: Toda a História do Brasil" | Canal Atlas das Eras | Player do YouTube |
| Música "Purpose Is Glorious" (trilha de *Loki*, 2ª temporada) | Natalie Holt / Marvel Music | Direitos reservados |

Registro completo: [`documentacao/curadoria/registro-ativos.md`](documentacao/curadoria/registro-ativos.md).

## Referências

- W3C. *Web Content Accessibility Guidelines (WCAG) 2.1*. 2018. https://www.w3.org/TR/WCAG21/
- W3C. *XR Accessibility User Requirements (XAUR)*. 2021. https://www.w3.org/TR/xaur/
- A-FRAME. Documentação oficial 1.7.0. https://aframe.io/docs/1.7.0/
- MDN WEB DOCS. *WebXR Device API*. https://developer.mozilla.org/docs/Web/API/WebXR_Device_API
- TORI, R.; HOUNSELL, M. S. (org.). *Introdução a Realidade Virtual e Aumentada*. 3. ed. Porto Alegre: SBC, 2020.
- JERALD, J. *The VR Book: Human-Centered Design for Virtual Reality*. New York: ACM Books, 2015.
- BARUAH, R. *AR and VR Using the WebXR API*. Berkeley: Apress, 2021.
