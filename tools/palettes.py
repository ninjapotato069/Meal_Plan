"""Colour themes. Each is a real food pairing: a hero colour, an accent that sits on it, and a paper tint.
Everything else (inks, lines, tints, dark mode) is derived in OKLCH and checked for contrast at build time."""
import math

# key: (name, story, hero, hero ink, accent on hero, accent ink, button colour, paper, tint, second accent, neutral hue)
P = {
 'leaf':    ('Banana leaf', 'Kela leaf green with haldi', '#0F4D2E', '#FFFCEB', '#FFC72E', '#2A1B00', '#13693A', '#F1F6EA', '#DCEFD8', '#E0A000', 140),
 'kesar':   ('Kesar pista', 'Saffron with pistachio', '#C4470A', '#FFF8E8', '#D9F0A0', '#263A00', '#B34208', '#F5F8E6', '#FFE2C8', '#7DA62E', 110),
 'haldi':   ('Haldi kumkum', 'Turmeric yellow with kumkum red', '#FFC62E', '#3A1100', '#AE1420', '#FFF6DA', '#A8141F', '#FFF8E1', '#FFE8A6', '#D08A00', 85),
 'pudina':  ('Pudina onion', 'Mint chutney with pink onion', '#BCE6C8', '#083A24', '#C2255C', '#FFFFFF', '#0A6B48', '#F3F9F1', '#D2EFDA', '#D6336C', 150),
 'tandoor': ('Tandoor', 'Brick red with lemon', '#8C2212', '#FFF2E0', '#FFD84A', '#2B1500', '#A52B16', '#FCF3EA', '#FCDDCF', '#E07A1C', 55),
 'konkan':  ('Konkan coast', 'Sea blue with prawn', '#0A5874', '#F1FBFF', '#FF9068', '#2E0E00', '#0A6788', '#EDF6F7', '#D0EBF3', '#E8673A', 215),
 'solkadhi':('Sol kadhi', 'Kokum with coconut milk', '#781D43', '#FFEFF4', '#FFC4D3', '#4A0B26', '#8C234E', '#FCF1F3', '#F9DAE4', '#6E8F2E', 0),
 'nimbu':   ('Nimbu mirchi', 'Lemon with green chilli', '#F2E04A', '#1D380B', '#2C691E', '#FFFDE0', '#386A13', '#FBFBE4', '#EAF0B2', '#D8341F', 110),
 'falooda': ('Falooda', 'Rose with pista', '#C82C66', '#FFF3F7', '#D0EE90', '#2C3A00', '#B7245E', '#FDF2F6', '#FBD8E4', '#6FA83A', 355),
 'jamun':   ('Jamun', 'Purple fruit with kesar', '#3B2467', '#F6F0FF', '#FFBA3A', '#2E1A00', '#583699', '#F5F2FB', '#E4DAF7', '#E08E00', 300),
 'chai':    ('Cutting chai', 'Milky tea with elaichi', '#67391D', '#FFF3E2', '#C8DF90', '#27330A', '#7A4420', '#F9F2E9', '#F1DFCA', '#7C9A3A', 65),
 'steel':   ('Steel dabba', 'Brushed steel with haldi', '#33414A', '#F4F8FA', '#FFC72E', '#2A1B00', '#3A4F5C', '#F1F4F5', '#DCE5EA', '#D09A00', 230),
}
# hand-picked dark-mode button and hero colours where the derived ones lose the food: ember stays orange, haldi stays yellow
DARK = {'kesar': dict(pri='#FFA45C'), 'haldi': dict(pri='#FFC62E', hero='#5A3900'), 'tandoor': dict(pri='#FF9D66'), 'chai': dict(pri='#EBB67F'), 'nimbu': dict(pri='#D6D83E', hero='#35440C'), 'steel': dict(pri='#FFC72E')}
# the palette the app wears for each kind of day when it follows the menu
DAY = {'any': 'leaf', 'vrat': 'kesar', 'paneer': 'pudina', 'chicken': 'tandoor', 'dal': 'haldi', 'fish': 'konkan', 'egg': 'nimbu',
       'mutton': 'solkadhi', 'cheat': 'falooda', 'out': 'chai', 'fast': 'jamun', 'skip': 'steel'}
# what each tracker and meal is drawn in, everywhere (checked with a colour-blind simulator in this order)
TRACK = {'kcal': ('#DFA000', '#C79100'), 'prot': ('#CF3A2B', '#DE5949'), 'water': ('#2A86D3', '#3F8FDC'), 'habit': ('#A86A1E', '#BA7C36'),
         'move': ('#C8488A', '#D65C9B'), 'veg': ('#3C9440', '#43A04E'), 'sleep': ('#5650B8', '#7A74E2'), 'weight': ('#5B6B75', '#8FA1AC')}


def lin(c): return c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4
def gam(c): return 12.92 * c if c <= .0031308 else 1.055 * c ** (1 / 2.4) - .055
def rgb(h): return [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]


def to_oklch(h):
    r, g, b = map(lin, rgb(h))
    l = (.4122214708 * r + .5363325363 * g + .0514459929 * b) ** (1 / 3)
    m = (.2119034982 * r + .6806995451 * g + .1073969566 * b) ** (1 / 3)
    s = (.0883024619 * r + .2817188376 * g + .6299787005 * b) ** (1 / 3)
    L = .2104542553 * l + .793617785 * m - .0040720468 * s
    A = 1.9779984951 * l - 2.428592205 * m + .4505937099 * s
    B = .0259040371 * l + .7827717662 * m - .808675766 * s
    return L, math.hypot(A, B), math.degrees(math.atan2(B, A)) % 360


def ok(L, C, H):
    """OKLCH to hex, reducing chroma until the colour fits in sRGB."""
    while True:
        a, b = C * math.cos(math.radians(H)), C * math.sin(math.radians(H))
        l, m, s = (L + .3963377774 * a + .2158037573 * b) ** 3, (L - .1055613458 * a - .0638541728 * b) ** 3, (L - .0894841775 * a - 1.291485548 * b) ** 3
        v = (4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s)
        if all(-.0005 <= x <= 1.0005 for x in v) or C <= .001:
            return '#' + ''.join(f'{round(max(0, min(1, gam(max(0, min(1, x))))) * 255):02X}' for x in v)
        C -= .004


def lum(h): return sum(w * lin(c) for w, c in zip((.2126, .7152, .0722), rgb(h)))
def cr(a, b):
    x, y = sorted((lum(a), lum(b)), reverse=True)
    return (x + .05) / (y + .05)
def mix(a, b, t): return '#' + ''.join(f'{round((x + (y - x) * t) * 255):02X}' for x, y in zip(rgb(a), rgb(b)))
def until(fn, bg, need, rng):
    """First colour along rng that reaches the contrast needed on bg."""
    for v in rng:
        c = fn(v)
        if cr(c, bg) >= need: return c
    return c


def tokens(k):
    name, story, hero, hi, ha, hai, pri, paper, tint, acc, nh = P[k]
    pl, pc, ph = to_oklch(pri)
    hl, hc, hh = to_oklch(hero)
    al, ac, ah = to_oklch(ha)
    bright = hl > .7
    down = [x / 100 for x in range(60, 20, -1)]
    up = [x / 100 for x in range(60, 96)]
    light = dict(paper=paper, surf='#FFFFFF', sunk=mix(paper, ok(.80, .05, nh), .28), line=mix(paper, ok(.55, .04, nh), .20), ink=ok(.235, .03, nh), ink2=until(lambda v: ok(v, .028, nh), mix(paper, ok(.80, .05, nh), .28), 4.7, down),
                 hero=hero, hi=hi, hi2=until(lambda t: mix(hero, hi, t), hero, 4.6, [x / 100 for x in range(78, 101, 2)]), ha=ha, hai=hai, hs=mix(hero, '#000000', .16) if .5 < hl <= .7 else mix(hero, hi, .12), pri=pri, pi='#FFFFFF', pt=pri, tint=tint, ti=until(lambda v: ok(v, pc, ph), tint, 5.2, down), acc=acc)
    dpaper, dsurf, dsunk = ok(.175, .018, nh), ok(.225, .022, nh), ok(.145, .015, nh)
    dhero = ok(.335, min(hc, .085), hh) if bright else ok(max(.29, min(hl, .37)), min(hc, .13), hh)
    dpri = ok(.80, max(.10, min(pc, .15)), ph)
    dark = dict(paper=dpaper, surf=dsurf, sunk=dsunk, line=ok(.335, .025, nh), ink=ok(.95, .012, nh), ink2=ok(.755, .02, nh),
                hero=dhero, hi=ok(.965, .015, hh), hi2=ok(.85, .03, hh), ha=(hero if bright else ha), hai=(hi if bright else hai), hs=mix(dhero, '#FFFFFF', .10), pri=dpri, pi=ok(.20, .05, ph), pt=ok(.83, max(.09, min(pc, .13)), ph), tint=ok(.315, .05, ph), ti=ok(.90, .07, ph), acc=ok(.78, .13, to_oklch(acc)[2]))
    if k in DARK:
        o = DARK[k]
        dark.update(o)
        l2, c2, h2 = to_oklch(o['pri'])
        dark.update(pi=ok(.20, .05, h2), pt=ok(.85, min(c2, .13), h2), tint=ok(.315, .05, h2), ti=ok(.91, .07, h2))
        if 'hero' in o: dark.update(hi2=until(lambda t: mix(o['hero'], dark['hi'], t), o['hero'], 5, [x / 100 for x in range(76, 101, 2)]), hs=mix(o['hero'], '#FFFFFF', .12))
    return light, dark


def check():
    bad = []
    for k in P:
        for mode, t in zip(('light', 'dark'), tokens(k)):
            for a, b, need in (('ink', 'paper', 7), ('ink', 'surf', 7), ('ink2', 'paper', 4.5), ('ink2', 'surf', 4.5), ('ink2', 'sunk', 4.5), ('hi', 'hero', 4.6), ('hi2', 'hero', 4.5), ('hi', 'hs', 4.5),
                               ('ha', 'hero', 3), ('hai', 'ha', 4.5), ('pi', 'pri', 4.5), ('pt', 'paper', 4.5), ('pt', 'surf', 4.5), ('pt', 'sunk', 4.5), ('ti', 'tint', 4.5)):
                r = cr(t[a], t[b])
                if r < need: bad.append(f'{k} {mode}: {a} on {b} is {r:.2f}, needs {need}')
    return bad


def css():
    out = []
    v = lambda t: ';'.join(f'--{a}:{c}' for a, c in t.items())
    for k in P:
        l, d = tokens(k)
        out.append(f'[data-pal={k}]{{{v(l)}}}\n[data-theme=dark][data-pal={k}],[data-theme=dark] [data-pal={k}]{{{v(d)}}}')
    out.append(':root{' + ';'.join(f'--t-{k}:{a}' for k, (a, b) in TRACK.items()) + '}\n[data-theme=dark]{' + ';'.join(f'--t-{k}:{b}' for k, (a, b) in TRACK.items()) + '}')
    return '\n'.join(out)


def js():
    import json
    pal = {k: dict(name=P[k][0], story=P[k][1], l=[tokens(k)[0][x] for x in ('hero', 'hi', 'ha', 'paper', 'pri')], d=[tokens(k)[1][x] for x in ('hero', 'hi', 'ha', 'paper', 'pri')], t=tokens(k)[0]['tint']) for k in P}
    return f'const PAL={json.dumps(pal, separators=(",", ":"))};\nconst DAYPAL={json.dumps(DAY, separators=(",", ":"))};\nconst TCOL={json.dumps({k: a for k, (a, b) in TRACK.items()}, separators=(",", ":"))};'


if __name__ == '__main__':
    print('\n'.join(check()) or 'all themes pass')
