import os, sys, re, glob
src=os.path.dirname(os.path.abspath(__file__))+'/'
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
css=open(src+'style.css').read(); data='\n'.join(open(f,encoding='utf-8').read() for f in sorted(glob.glob(src+'data*.js'),key=lambda f:int(re.search(r'data(\d*)\.js$',f).group(1) or 1))); app=open(src+'app.js').read()
import urllib.parse
logo=open(root+'logo/svg/jenglish-icon.svg').read()
icon='data:image/svg+xml,'+urllib.parse.quote(logo)
ver=open(src+'VERSION').read().strip()
vendor=open(src+'vendor-anthropic.js').read()
extra=open(src+'android.js',encoding='utf-8').read()+'\n'+open(src+'sync.js',encoding='utf-8').read()
app='const APP_VERSION = "'+ver+'";\nconst LOGO = `'+logo.replace('<svg ','<svg aria-hidden="true" ',1).replace(' role="img"','').replace('<title>JEnglish</title>','')+'`;\n'+app
html=f'''<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="je-shell" content="1"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>JEnglish – Học tiếng Anh offline</title>
<link rel="icon" href="{icon}">
<style>{css}</style></head>
<body><div id="app"></div>
<script>{vendor}</script>
<script>{extra}</script>
<script>{data}</script>
<script>{app}</script>
</body></html>'''
open(root+'JEnglish.html','w').write(html)
print(len(html))
