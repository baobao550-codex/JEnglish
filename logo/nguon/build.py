import subprocess,os,re,io
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from PIL import Image
exec(open('ex2.py').read().split("O=dict")[0])
OUT='/mnt/project-files/jenglish/logo/'
for d in('svg','png','phuong-an-khac'): os.makedirs(OUT+d,exist_ok=True)
F=TTFont('/tmp/jl/font/package/files/be-vietnam-pro-latin-800-normal.woff2');gs=F.getGlyphSet();cm=F.getBestCmap()
def word(txt,x,y,size,fill,track=-.015):
  k=size/F['head'].unitsPerEm;o=''
  for ch in txt:
    n=cm[ord(ch)];p=SVGPathPen(gs,lambda v:f'{v:.2f}'.rstrip('0').rstrip('.'));gs[n].draw(TransformPen(p,(k,0,0,-k,x,y)));o+=p.getCommands();x+=gs[n].width*k+track*size
  return f'<path d="{o}" fill="{fill}"/>',x-track*size
def defs(body):
  return '<defs>'+''.join(g for g in re.findall(r'<linearGradient.*?</linearGradient>',D) if 'url(#%s)'%re.search('id="(\w+)"',g)[1] in body)+'</defs>'
def svg(body,w=512,h=512,title='JEnglish'): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:g} {h:g}" role="img"><title>{title}</title>{defs(body)}{body}</svg>'
def B(tile='t',b='g',small=False):
  u=33 if small else 27; W=66 if small else 56
  def arm(y,x): return f'<path d="M280 {y-u}H{x}V{y-7}Q{x} {y+u} {x-34} {y+u}H280Z" fill="url(#{b})"/>'
  if small: # nét dày hơn cho 16-24 px
    return T.replace('#t','#'+tile)+arm(118,432)+arm(222,410)+arm(326,432)+J(-17,22,96).replace('"56"',f'"{W}"')
  return T.replace('#t','#'+tile)+arm(133,414)+arm(222,390)+arm(311,414)+J(-17,22,111)
def lock(col):
  t,x=word('JEnglish',572,356,300,col); return svg(B()+t,round(x+12),512),round(x+12)
def mono(col):
  # một màu: chữ J tách khỏi ba nhánh chữ E bằng khe hở
  arms=re.sub(r'url\(#g\)','#fff',B().split('/>',1)[1].split('<path transform')[0])
  j=J(-17,22,111)
  return svg('<mask id="k" maskUnits="userSpaceOnUse" x="0" y="0" width="512" height="512">'+arms+j.replace('#f4f8f6','#000').replace('"56"','"80"')+f'</mask><rect width="512" height="512" fill="{col}" mask="url(#k)"/>'+j.replace('#f4f8f6',col))
L,LW=lock('#0b1a12');Dk,_=lock('#effaf2')
S={'svg/jenglish-icon':svg(B()),'svg/jenglish-icon-small':svg(B(small=True)),'svg/jenglish-logo-light-bg':L,'svg/jenglish-logo-dark-bg':Dk,'svg/jenglish-mono-black':mono('#0b1a12'),'svg/jenglish-mono-white':mono('#ffffff'),'phuong-an-khac/icon-chu-JE-nen-xanh':svg(B('gt','m')),'phuong-an-khac/icon-bong-bong-nen-xanh':svg(main('gt','m')),'phuong-an-khac/icon-bong-bong-nen-toi':svg(main())}
for k,v in S.items(): open(OUT+k+'.svg','w').write(v)
def shot(html,w,h,out,bg='00000000'):
  open('s.html','w').write(f'<body style="margin:0;overflow:hidden">{html}')
  subprocess.run(['google-chrome','--headless','--no-sandbox','--allow-file-access-from-files','--hide-scrollbars',f'--default-background-color={bg}',f'--screenshot={out}',f'--window-size={max(w,600)},{max(h,400)}','file:///tmp/work/s.html'],capture_output=True)
  Image.open(out).crop((0,0,w,h)).save(out)
def r(k,w,h,out): shot(S[k].replace('<svg ',f'<svg width="{w}" height="{h}" style="display:block" ',1),w,h,out)
P=OUT+'png/'
r('svg/jenglish-icon',1024,1024,P+'jenglish-icon-1024.png')
im={}
for z in(512,256,192,128,64,48,32,24,16):
  f=P+f'jenglish-icon-{z}.png'; r('svg/jenglish-icon-small' if z<32 else 'svg/jenglish-icon',z,z,f); im[z]=Image.open(f).convert('RGBA')
im[256].save(OUT+'jenglish.ico',sizes=[(z,z) for z in(16,24,32,48,64,128,256)],append_images=[im[z] for z in(16,24,32,48,64,128)])
for n in('light','dark'): r(f'svg/jenglish-logo-{n}-bg',LW,512,P+f'jenglish-logo-{n}-bg.png')
for n in('icon-chu-JE-nen-xanh','icon-bong-bong-nen-xanh','icon-bong-bong-nen-toi'): r('phuong-an-khac/'+n,512,512,OUT+f'phuong-an-khac/{n}.png')
# bảng trình bày
def at(k,x,y,h,w=None):
  n=re.search(r'viewBox="0 0 (\S+) (\S+)"',S[k]); w=w or h*float(n[1])/float(n[2]); return S[k].replace('<svg ',f'<svg style="position:absolute;left:{x}px;top:{y}px" width="{w}" height="{h}" ',1)
def img(p,x,y,z): return f'<img src="{p}" style="position:absolute;left:{x}px;top:{y}px" width={z} height={z}>'
def tx(s,x,y,c='#5b6b62',z=20): return f'<div style="position:absolute;left:{x}px;top:{y}px;color:{c};font:400 {z}px V">{s}</div>'
ff='<style>@font-face{font-family:V;src:url(/tmp/jl/font/package/files/be-vietnam-pro-latin-400-normal.woff2)}@font-face{font-family:V;src:url(/tmp/jl/font/package/files/be-vietnam-pro-vietnamese-400-normal.woff2);unicode-range:U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB}</style>'
def box(x,y,w,h,c): return f'<div style="position:absolute;left:{x}px;top:{y}px;width:{w}px;height:{h}px;background:{c}"></div>'
h=ff+box(0,0,1600,1200,'#fff')+box(800,0,800,600,'#07130d')+box(0,600,1600,600,'#f1f6f3')
h+=at('svg/jenglish-logo-light-bg',110,215,170)+at('svg/jenglish-logo-dark-bg',910,215,170)
h+=tx('Cùng họ với JLife',80,640)+img('/tmp/jl/logo.png',80,700,180)+at('svg/jenglish-icon',290,700,180)+tx('JLife',145,892)+tx('JEnglish',338,892)
h+=tx('Cỡ nhỏ',600,640)
x=600
for z in(96,48,32,24,16): h+=img(P+f'jenglish-icon-{z}.png' if z!=96 else P+'jenglish-icon-192.png',x,790-z//2,z)+tx(str(z),x+z/2-10,860,z=16); x+=z+34
h+=tx('Một màu',1130,640)+at('svg/jenglish-mono-black',1120,690,190)+box(1330,700,180,180,'#0f6b34')+at('svg/jenglish-mono-white',1340,710,160)
h+=tx('Phương án khác',80,970)
for i,n in enumerate(('icon-chu-JE-nen-xanh','icon-bong-bong-nen-xanh','icon-bong-bong-nen-toi')): h+=at('phuong-an-khac/'+n,80+i*150,1020,120)
shot(h,1600,1200,OUT+'jenglish-logo-tong-quan.png','ffffffff')
