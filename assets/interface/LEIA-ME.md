# assets/interface

Ícones e fontes da interface (AT10).

## fontes/

| Arquivo | Uso | Licença |
|---|---|---|
| `Lora-Variable.ttf` | Títulos da interface HTML | SIL Open Font License 1.1 (`LICENCA-Lora-OFL.txt`) |
| `dejavu-sans.woff2`, `dejavu-sans-negrito.woff2` | Texto da interface HTML | Licença Bitstream Vera / DejaVu (`LICENCA-DejaVu.txt`) |
| `dejavu-sans-sdf.json` + `.png` | Textos dentro da cena 3D, com acentos | Mesma da DejaVu Sans |
| `gerar-fonte-sdf.py` | Script que gera a fonte SDF acima | Código do projeto |

Por que a Lora vai sem modificação (TTF original) e a DejaVu vai recortada (WOFF2):
a OFL da Lora reserva o nome "Lora" e versões modificadas (inclusive recortes) precisariam
de outro nome. Já a licença da DejaVu só exige novo nome se ele contiver "Bitstream" ou "Vera",
então os recortes WOFF2 com só os caracteres do português são permitidos.

Detalhes em `curadoria/registro-ativos.md`.

## icones/

TODO: ícones SVG da interface, se a curadoria quiser complementar os rótulos de texto dos botões.
