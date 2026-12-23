"""Draws the app icon (a masala dabba) and writes every size Android needs. Only needed when the icon changes: pip install playwright."""
import math, os
from playwright.sync_api import sync_playwright

RES = os.path.join(os.path.dirname(__file__), '..', 'android', 'res')
BG = '#0F4D2E'
# centre first, then clockwise from the top: haldi, mirchi, kesar, dhania, rai, jeera, namak
SPICE = [('#F6B70B', '#FFCF45'), ('#C9321F', '#E2553F'), ('#EE7A14', '#FF9A3D'), ('#3E8E3B', '#63B05C'), ('#3B2A20', '#5E4737'), ('#A9681F', '#C98B3F'), ('#FFF6E0', '#FFFFFF')]
SPOT = lambda d: [(54, 54)] + [(54 + d * math.sin(math.radians(60 * i)), 54 - d * math.cos(math.radians(60 * i))) for i in range(6)]


def dabba(k=1.0):
    o = f'<g transform="translate(54 54) scale({k}) translate(-54 -54)"><circle cx="54" cy="55.4" r="30" fill="#07301B"/><circle cx="54" cy="54" r="30" fill="#F4F6F4"/><circle cx="54" cy="54" r="27.6" fill="#BFC8C3"/>'
    for (x, y), (c, l) in zip(SPOT(17.7), SPICE):
        o += f'<circle cx="{x:.2f}" cy="{y + .7:.2f}" r="8.15" fill="#94A09A"/><circle cx="{x:.2f}" cy="{y:.2f}" r="8.15" fill="#F7F9F7"/><circle cx="{x:.2f}" cy="{y:.2f}" r="6.8" fill="{c}"/><circle cx="{x - 1.1:.2f}" cy="{y - 1.2:.2f}" r="4" fill="{l}"/>'
    return o + '</g>'


def disc(x, y, r): return f'M{x - r:.2f},{y:.2f}a{r:.2f},{r:.2f} 0 1,0 {2 * r:.2f},0a{r:.2f},{r:.2f} 0 1,0 {-2 * r:.2f},0z'


def vector(size, scale, ring, width, d, r):
    """Seven bowls in a ring, one colour, for the status bar and themed icons."""
    m = lambda v: v * scale
    pts = [(size / 2 + (x - 54) / 17.7 * d, size / 2 + (y - 54) / 17.7 * d) for x, y in SPOT(17.7)]
    return f'''<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="{size}dp" android:height="{size}dp" android:viewportWidth="{size}" android:viewportHeight="{size}">
    <path android:strokeColor="#ffffffff" android:strokeWidth="{width}" android:pathData="{disc(size / 2, size / 2, ring)}"/>
    <path android:fillColor="#ffffffff" android:pathData="{''.join(disc(x, y, r) for x, y in pts)}"/>
</vector>
'''


def write(path, data):
    path = os.path.join(RES, path); os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, 'wb' if isinstance(data, bytes) else 'w').write(data)


if __name__ == '__main__':
    write('drawable/ic_note.xml', vector(24, 1, 10.6, 1.7, 6.2, 2.35))
    write('drawable/ic_mono.xml', vector(108, 1, 28.2, 3.4, 16.6, 6.2))
    fg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108">{dabba()}</svg>'
    old = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108"><rect x="6" y="6" width="96" height="96" rx="24" fill="{BG}"/>{dabba(1.3)}</svg>'
    with sync_playwright() as p:
        b = p.chromium.launch(); g = b.new_page()
        def png(svg, px):
            g.set_viewport_size({'width': px, 'height': px}); g.set_content(f'<style>*{{margin:0}}svg{{display:block;width:{px}px;height:{px}px}}</style>{svg}')
            return g.screenshot(omit_background=True)
        for name, k in (('mdpi', 1), ('hdpi', 1.5), ('xhdpi', 2), ('xxhdpi', 3), ('xxxhdpi', 4)):
            write(f'mipmap-{name}/ic_launcher_fg.png', png(fg, int(108 * k))); write(f'mipmap-{name}/ic_launcher.png', png(old, int(48 * k)))
        # a look at the result on a few launcher shapes, light and dark
        os.makedirs('out', exist_ok=True)
        inner = f'<svg viewBox="18 18 72 72" style="width:100%;height:100%;display:block"><rect width="108" height="108" fill="{BG}"/>{dabba()}</svg>'
        def tile(r, s): return f'<div style="width:{s}px;height:{s}px;border-radius:{r};overflow:hidden">{inner}</div>'
        mono = f'<svg viewBox="18 18 72 72" style="width:100%;height:100%;display:block"><rect width="108" height="108" fill="#C9E7CF"/><path d="{disc(54, 54, 28.2)}" fill="none" stroke="#14532D" stroke-width="3.4"/><path fill="#14532D" d="{"".join(disc(x, y, 6.2) for x, y in SPOT(16.6))}"/></svg>'
        note = f'<svg viewBox="0 0 24 24" style="width:24px;height:24px"><path d="{disc(12, 12, 10.6)}" fill="none" stroke="#fff" stroke-width="1.7"/><path fill="#fff" d="{"".join(disc(12 + (x - 54) / 17.7 * 6.2, 12 + (y - 54) / 17.7 * 6.2, 2.35) for x, y in SPOT(17.7))}"/></svg>'
        g.set_viewport_size({'width': 900, 'height': 420})
        row = lambda bg: f'<div style="display:flex;gap:26px;align-items:center;padding:24px;background:{bg}">{tile("50%", 144)}{tile("32%", 144)}{tile("50%", 72)}{tile("30%", 48)}<div style="width:144px;height:144px;border-radius:50%;overflow:hidden">{mono}</div><div style="background:#111;padding:10px">{note}</div><div style="background:#111;padding:10px;zoom:3">{note}</div></div>'
        g.set_content('<style>*{margin:0}</style>' + row('#e8ecf3') + row('#1c2230')); g.screenshot(path='out/icon.png'); b.close()
