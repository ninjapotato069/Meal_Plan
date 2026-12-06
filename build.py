"""Bundle src/ into one offline page: dist/index.html (also copied to android/assets/)."""
import base64, json, pathlib, re, shutil
root = pathlib.Path(__file__).parent
src = root / 'src'
font = base64.b64encode((src / 'baloo2.woff2').read_bytes()).decode()
css = ("@font-face{font-family:'Baloo 2';font-weight:400 800;font-display:swap;"
       f"src:url(data:font/woff2;base64,{font}) format('woff2')}}\n" + (src / 'style.css').read_text())
ver = json.loads((root / 'release' / 'version.json').read_text())
yml = root / 'android' / 'apktool.yml'
yml.write_text(re.sub(r"versionName: .*", f"versionName: '{ver['version']}'", re.sub(r'versionCode: .*', f"versionCode: {ver['code']}", yml.read_text())))
js = f"const VERSION='{ver['version']}',BUILD={ver['code']};\n" + '\n'.join((src / f).read_text() for f in ('data.js', 'recipes.js', 'recipes_a.js', 'recipes_b.js', 'core.js', 'art.js', 'ui.js', 'ui2.js', 'ui3.js'))
html = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<meta name="theme-color" content="#0c4a29">
<title>ThaliPlan</title>
<style>{css}</style></head>
<body><header id="hdr"></header><main id="main"></main><nav id="nav"></nav><div id="ovs"></div><div id="intro"></div><div id="toast" role="status" aria-live="polite"></div>
<script>{js}</script></body></html>"""
(root / 'dist').mkdir(exist_ok=True)
(root / 'dist' / 'index.html').write_text(html, encoding='utf-8')
(root / 'android' / 'assets').mkdir(exist_ok=True)
shutil.copy(root / 'dist' / 'index.html', root / 'android' / 'assets' / 'index.html')
print('dist/index.html', len(html) // 1024, 'KB')
