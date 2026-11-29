# Museu Virtual Imersivo

Visita virtual a um museu sobre patrimônio histórico e cultural brasileiro, desenvolvida com A-Frame 1.7.0 (WebXR) para o navegador do computador.

Projeto final da disciplina **Aplicações e Experiências Imersivas** (2026/2), prof. Mykael Deolindo.
Autoria: **Abel Maximo da Silva**.

## Escopo da cena

- Quatro ambientes: A0 Átrio, A1 Arquitetura, A2 Objetos e memória e A3 Lugar e práticas culturais.
- Nove pontos de interesse (P01 a P09), conforme o mapa da cena da AP1.
- Acervo e ambientação construídos apenas com primitivas do A-Frame, sem arquivos externos de imagem, modelo, textura ou vídeo.
- Panorama 360° (P08) representado por esfera com gradiente; vídeo (P09) representado por painel "Vídeo — placeholder".
- Áudio espacial com `a-sound` posicional, desligado por padrão.
- Contador de FPS no canto inferior esquerdo, sem meta numérica.

## Controles

| Ação | Como fazer |
|---|---|
| Andar | `W` `A` `S` `D` ou setas |
| Olhar em volta | Arrastar o mouse, ou `Q` e `E` |
| Abrir a ficha de uma peça | Clicar no marcador amarelo |
| Trocar de sala | Porta, mapa da parede do átrio ou botão **Mapa** (`M`) |
| Voltar ao Átrio | Porta "Voltar ao Átrio" em cada sala ou botão na barra superior |
| Catálogo, ajuda, pausa | `C`, `H`, `P` |

## Execução local

O projeto não tem etapa de build, mas precisa de um servidor local:

```bash
python -m http.server 8000
# ou
npx serve .
```

Acesse `http://localhost:8000` no Chrome, Firefox, Edge ou Safari. O A-Frame é carregado de `aframe.io`, por isso a primeira abertura requer internet.

## Organização em ECS

| Tipo | Nome | Função |
|---|---|---|
| Sistema | `estado-visita` | Sala atual, teletransporte, preferências e bloqueio dos controles |
| Sistema | `audio-museu` | Reprodução de áudio sob demanda, um por vez |
| Componente | `sala-museu` | Piso, teto e paredes da sala; exibe só a sala atual |
| Componente | `porta-sala` | Passagem entre salas (portas, mapa e botão de volta) |
| Componente | `ponto-interesse` | Hotspot do POI: esfera emissiva, anel, nome e luz pontual |
| Componente | `pulsar` | Pulsação do anel do hotspot |
| Componente | `painel-museu` | Painel informativo |
| Componente | `obra-quadro` | Quadro em primitivas |
| Componente | `obra-escultura` | Escultura em primitivas |
| Componente | `gatilho-audio` | `a-sound` posicional de cada POI |
| Componente | `controle-navegacao` | Movimento no plano, limites da sala e giro com Q e E |
| Componente | `controle-maos` | Seleção em sessão WebXR (RF12) |
| Componente | `ficha-vr` | Ficha 3D no modo VR |
| Componente | `medidor-desempenho` | Contador de FPS |
| Shader | `ceu-gradiente` | Gradiente do panorama provisório |

Entidades, eventos e fluxo de interação: [`documentacao/arquitetura-ecs.md`](documentacao/arquitetura-ecs.md).

## Estrutura de pastas

```
├── index.html
├── css/estilo.css
├── js/
│   ├── dados/acervo.js
│   ├── sistemas/
│   ├── componentes/
│   ├── shaders/
│   └── interface/
├── assets/
│   ├── modelos/  texturas/  imagens/  panoramas/
│   ├── audio/  video/  acessibilidade/
│   └── interface/fontes/
└── documentacao/
    ├── arquitetura-ecs.md
    ├── curadoria/registro-ativos.md
    └── validacao/plano-testes.md
```

As pastas de mídia em `assets/` estão vazias nesta etapa. Os pontos onde os ativos futuros entram estão marcados com `TODO` no código (`grep -rn TODO index.html js/`). Antes de adicionar um ativo, registre fonte e licença em [`documentacao/curadoria/registro-ativos.md`](documentacao/curadoria/registro-ativos.md) (RNF06).

## Referências

- W3C. *Web Content Accessibility Guidelines (WCAG) 2.1*. 2018. https://www.w3.org/TR/WCAG21/
- W3C. *XR Accessibility User Requirements (XAUR)*. 2021. https://www.w3.org/TR/xaur/
- A-FRAME. Documentação oficial 1.7.0. https://aframe.io/docs/1.7.0/
- MDN WEB DOCS. *WebXR Device API*. https://developer.mozilla.org/docs/Web/API/WebXR_Device_API
- TORI, R.; HOUNSELL, M. S. (org.). *Introdução a Realidade Virtual e Aumentada*. 3. ed. Porto Alegre: SBC, 2020.
- JERALD, J. *The VR Book: Human-Centered Design for Virtual Reality*. New York: ACM Books, 2015.
- BARUAH, R. *AR and VR Using the WebXR API*. Berkeley: Apress, 2021.
