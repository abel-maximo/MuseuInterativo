"""Gera uma fonte SDF (BMFont JSON + PNG) com acentos do português
para o componente text do A-Frame (shader: sdf).

As fontes padrão do A-Frame não têm acentos. Esta fonte resolve isso
para os textos dentro da cena 3D (placas, rótulos e painéis).

Uso (Python 3 com Pillow, NumPy e SciPy):
    python3 gerar-fonte-sdf.py /caminho/DejaVuSans.ttf dejavu-sans-sdf

Gera dejavu-sans-sdf.json e dejavu-sans-sdf.png (1024 x 512).
Para adicionar caracteres, edite a variável "chars"."""
import json, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import distance_transform_edt

TTF, SAIDA = sys.argv[1], sys.argv[2]          # SAIDA sem extensão
TAM, K, RANGE, ATLAS, ATLAS_H = 48, 4, 6, 1024, 512            # tamanho, supersample, alcance SDF (px), atlas
chars = ''.join(chr(c) for c in range(32, 127)) + \
    'ÁÀÂÃÄÉÈÊËÍÌÎÏÓÒÔÕÖÚÙÛÜÇÑáàâãäéèêëíìîïóòôõöúùûüçñºª°–—“”‘’…·'

f_out = ImageFont.truetype(TTF, TAM)
f_hi = ImageFont.truetype(TTF, TAM * K)
ascent, descent = f_out.getmetrics()
pad = RANGE + 1

glifos = []
for ch in chars:
    adv = f_out.getlength(ch)
    bb = f_hi.getbbox(ch, anchor='ls')
    if ch == ' ' or bb[2] <= bb[0]:
        glifos.append(dict(ch=ch, img=None, x0=0, y0=0, adv=adv)); continue
    # alinha a caixa a múltiplos de K para a reamostragem cair certinha
    x0 = (bb[0] // K) * K; y0 = (bb[1] // K) * K
    x1 = -(-bb[2] // K) * K; y1 = -(-bb[3] // K) * K
    w, h = x1 - x0 + 2 * pad * K, y1 - y0 + 2 * pad * K
    mask = Image.new('L', (w, h), 0)
    ImageDraw.Draw(mask).text((pad * K - x0, pad * K - y0), ch, font=f_hi, fill=255, anchor='ls')
    m = np.array(mask) > 127
    dentro = distance_transform_edt(m)
    fora = distance_transform_edt(~m)
    sdf = (dentro - fora) / K                      # em px da saída
    sdf = sdf[K // 2::K, K // 2::K]                # amostra no centro de cada pixel
    alfa = np.clip(0.5 + sdf / (2 * RANGE), 0, 1)
    glifos.append(dict(ch=ch, img=(alfa * 255).astype(np.uint8), x0=x0 // K - pad, y0=y0 // K - pad, adv=adv))

# empacotamento em prateleiras
atlas = np.zeros((ATLAS_H, ATLAS), np.uint8)
x = y = linha = 0
saida = []
for g in sorted(glifos, key=lambda g: -(g['img'].shape[0] if g['img'] is not None else 0)):
    if g['img'] is None:
        saida.append(dict(id=ord(g['ch']), x=0, y=0, width=0, height=0, xoffset=0, yoffset=0,
                          xadvance=round(g['adv']), page=0, chnl=15)); continue
    h, w = g['img'].shape
    if x + w > ATLAS: x, y, linha = 0, y + linha + 1, 0
    if y + h > ATLAS_H: raise SystemExit('atlas pequeno demais')
    atlas[y:y + h, x:x + w] = g['img']
    saida.append(dict(id=ord(g['ch']), x=x, y=y, width=w, height=h, xoffset=g['x0'],
                      yoffset=ascent + g['y0'], xadvance=round(g['adv']), page=0, chnl=15))
    x += w + 1; linha = max(linha, h)

nome_png = SAIDA.split('/')[-1] + '.png'
rgba = np.dstack([np.full_like(atlas, 255)] * 3 + [atlas])
Image.fromarray(rgba, 'RGBA').save(SAIDA + '.png', optimize=True)
fonte = dict(pages=[nome_png], chars=saida,
             info=dict(face='DejaVu Sans', size=TAM, bold=0, italic=0, charset=[], unicode=1,
                       stretchH=100, smooth=1, aa=1, padding=[0, 0, 0, 0], spacing=[0, 0]),
             common=dict(lineHeight=ascent + descent, base=ascent, scaleW=ATLAS, scaleH=ATLAS_H,
                         pages=1, packed=0),
             distanceField=dict(fieldType='sdf', distanceRange=RANGE * 2), kernings=[])
json.dump(fonte, open(SAIDA + '.json', 'w'), separators=(',', ':'))
print('ok', len(saida), 'glifos; altura usada', y + linha)
