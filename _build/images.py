"""Images du site, tirées des captures de l'app.

Lancer : python _build/images.py <dossier des captures> <Inter.ttf>
Les captures viennent du test `vitrine` de l'app (rust/app/src/screens.rs), à l'échelle 2 :
  fr/ et en/   fenêtre 1180 x 820
  mfr/ et men/ fenêtre 760 x 1000 (téléphone et gros plans)
Produit : assets/img/app/<langue>/, assets/img/app/<langue>/m/, assets/img/cut/<langue>/, assets/og-<langue>.jpg
"""
import os
import sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw, ImageFont

SRC, FONT = sys.argv[1], sys.argv[2]
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets')

# Gros plans : image du site -> capture étroite, x, y, largeur, hauteur (en pixels de la fenêtre)
CUTS = {
    'pas-note-basse': ('note-basse', 216, 86, 520, 347),
    'pas-accueil': ('accueil-2', 216, 160, 520, 347),
    'pas-mode-jeu': ('mode-jeu', 216, 236, 520, 347),
    'f-jeu': ('call-of-duty', 216, 668, 520, 212),
    'f-cores': ('cores', 216, 238, 520, 296),
    'f-fans': ('ventilateurs', 216, 646, 520, 340),
    'f-hud': ('hud', 216, 192, 520, 188),
    'f-guard': ('windows', 216, 88, 372, 236),
    'f-gpu': ('gpu', 216, 210, 372, 262),
    'f-pad': ('manette', 216, 247, 372, 262),
}
# En anglais, des textes plus courts remontent certaines cartes
EN_Y = {'pas-mode-jeu': 206, 'f-jeu': 652, 'f-gpu': 194}
H1 = {'fr': ['Des jeux plus fluides.', 'Le même PC.'], 'en': ['Smoother games.', 'Same PC.']}
SUB = {'fr': ['Optimise Windows 10 et 11 pour jouer.', 'Gratuit. Premium 30 €, à vie.'],
       'en': ['Sets up Windows 10 and 11 for gaming.', 'Free. Premium €30, for life.']}


def save(im, *path):
    file = os.path.join(OUT, *path)
    os.makedirs(os.path.dirname(file), exist_ok=True)
    im.save(file, quality=84, method=6)
    return os.path.getsize(file)


def one(job):
    kind, lang, name = job
    if kind == 'app':
        im = Image.open(f'{SRC}/{lang}/{name}.png').convert('RGB')
        return save(im.resize((1770, 1230), Image.LANCZOS), 'img', 'app', lang, f'{name}.webp')
    if kind == 'phone':
        im = Image.open(f'{SRC}/m{lang}/{name}.png').convert('RGB')
        return save(im.crop((208 * 2, 6 * 2, 746 * 2, 734 * 2)), 'img', 'app', lang, 'm', f'{name}.webp')
    src, x, y, w, h = CUTS[name]
    if lang == 'en':
        y = EN_Y.get(name, y)
    im = Image.open(f'{SRC}/m{lang}/{src}.png').convert('RGB')
    return save(im.crop((x * 2, y * 2, (x + w) * 2, (y + h) * 2)), 'img', 'cut', lang, f'{name}.webp')


def font(size, weight):
    f = ImageFont.truetype(FONT, size)
    axes = f.get_variation_axes()
    f.set_variation_by_axes([weight if b'eight' in a['name'] else min(max(size, a['minimum']), a['maximum']) for a in axes])
    return f


def backdrop(w, h):
    """Le fond de l'app : nuit et trois lueurs."""
    im = Image.new('RGB', (w, h))
    glows = [(.12, .02, .52, .56, (30, 76, 158)), (1.02, .14, .46, .60, (72, 50, 152)), (.62, 1.16, .52, .56, (9, 88, 112))]
    px = []
    for y in range(h):
        for x in range(w):
            c = (11.0, 18.0, 42.0)
            for cx, cy, rx, ry, g in glows:
                d = ((x / w - cx) / rx) ** 2 + ((y / h - cy) / ry) ** 2
                if d < 1:
                    a = (1 - d) ** 2
                    c = tuple(o + (n - o) * a for o, n in zip(c, g))
            px.append(tuple(round(v) for v in c))
    im.putdata(px)
    return im


def share(lang, back):
    im = back.copy()
    d = ImageDraw.Draw(im)
    shot = Image.open(f'{SRC}/{lang}/accueil-2.png').convert('RGB')
    shot = shot.crop((0, 0, 1700, 1640)).resize((700, 675), Image.LANCZOS)
    mask = Image.new('L', (shot.width * 2, shot.height * 2), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, mask.width + 80, mask.height + 80), 32, fill=255)
    im.paste(shot, (610, 76), mask.resize(shot.size, Image.LANCZOS))
    d.rounded_rectangle((609, 75, 1400, 900), 17, outline=(96, 106, 148), width=1)
    logo = Image.open(os.path.join(OUT, 'logo.png')).convert('RGBA').resize((60, 60), Image.LANCZOS)
    im.paste(logo, (64, 76), logo)
    d.text((140, 106), 'KarmaaOptimizer', font=font(30, 600), fill='#fff', anchor='lm')
    size = 64
    while d.textlength(H1[lang][0], font=font(size, 700)) > 505:
        size -= 1
    y = 250
    for line in H1[lang]:
        d.text((62, y), line, font=font(size, 700), fill='#fff', anchor='ls')
        y += round(size * 1.14)
    y += 14
    for line in SUB[lang]:
        d.text((64, y), line, font=font(26, 400), fill=(200, 206, 224), anchor='ls')
        y += 40
    im.save(os.path.join(OUT, f'og-{lang}.jpg'), quality=90, optimize=True)


jobs = []
for lang in ('fr', 'en'):
    names = sorted(f[:-4] for f in os.listdir(f'{SRC}/{lang}'))
    jobs += [('app', lang, n) for n in names] + [('phone', lang, n) for n in names] + [('cut', lang, n) for n in CUTS]
with ThreadPoolExecutor(4) as pool:
    sizes = list(pool.map(one, jobs))
print(f'{len(jobs)} images, {sum(sizes) / 1048576:.1f} Mo, la plus lourde {max(sizes) // 1024} Ko')
back = backdrop(1200, 630)
for lang in ('fr', 'en'):
    share(lang, back)
