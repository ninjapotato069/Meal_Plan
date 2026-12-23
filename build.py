"""Bundle src/ into one offline page: dist/index.html (also copied to android/assets/)."""
import base64, json, pathlib, re, shutil, sys
root = pathlib.Path(__file__).parent
src = root / 'src'
sys.path.insert(0, str(root / 'tools'))
import palettes
problems = palettes.check()
if problems: sys.exit('Theme contrast problems:\n' + '\n'.join(problems))
font = lambda n: base64.b64encode((src / n).read_bytes()).decode()
css = (f"@font-face{{font-family:Anek;font-weight:400 800;font-stretch:75% 125%;src:url(data:font/woff2;base64,{font('anek.woff2')}) format('woff2')}}\n"
       f"@font-face{{font-family:Anek;font-weight:400 800;font-stretch:75% 125%;unicode-range:U+20B9;src:url(data:font/woff2;base64,{font('anek-x.woff2')}) format('woff2')}}\n"
       f"@font-face{{font-family:Shrikhand;src:url(data:font/woff2;base64,{font('shrikhand.woff2')}) format('woff2')}}\n" + palettes.css() + '\n' + (src / 'style.css').read_text())
ver = json.loads((root / 'release' / 'version.json').read_text())
yml = root / 'android' / 'apktool.yml'
yml.write_text(re.sub(r"versionName: .*", f"versionName: '{ver['version']}'", re.sub(r'versionCode: .*', f"versionCode: {ver['code']}", yml.read_text())))
FILES = ('data.js', 'foods.js', 'recipes.js', 'recipes_a.js', 'recipes_b.js', 'core.js', 'log.js', 'art.js', 'dabba.js', 'kit.js', 'today.js', 'plan.js', 'track.js', 'shop.js', 'dish.js', 'you.js', 'poster.js', 'app.js')
log = json.loads((root / 'release' / 'changelog.json').read_text())
js = f"const VERSION='{ver['version']}',BUILD={ver['code']},CHANGELOG={json.dumps(log, ensure_ascii=False, separators=(',', ':'))};\n" + palettes.js() + '\n' + '\n'.join((src / f).read_text() for f in FILES)
html = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<meta name="theme-color" content="#0f4d2e">
<title>ThaliPlan</title>
<style>{css}</style></head>
<body><main id="main"></main><nav id="nav"></nav><div id="ovs"></div><div id="intro"></div><div id="toast" role="status" aria-live="polite"></div>
<script>{js}</script></body></html>"""
(root / 'dist').mkdir(exist_ok=True)
(root / 'dist' / 'index.html').write_text(html, encoding='utf-8')
(root / 'android' / 'assets').mkdir(exist_ok=True)
shutil.copy(root / 'dist' / 'index.html', root / 'android' / 'assets' / 'index.html')
print('dist/index.html', len(html) // 1024, 'KB')
