import subprocess
D='<defs><linearGradient id="t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1d2b2f"/><stop offset="1" stop-color="#101a1c"/></linearGradient><linearGradient id="g" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#4ac774"/><stop offset="1" stop-color="#86efac"/></linearGradient><linearGradient id="y" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#facc15"/><stop offset="1" stop-color="#fde68a"/></linearGradient></defs>'
T='<rect x="10" y="10" width="492" height="492" rx="122" fill="url(#t)"/>'
def J(dx=0,dy=0,top=194): return f'<path transform="translate({dx} {dy})" d="M297 {top}V317A92 92 0 0 1 113 317" fill="none" stroke="#f4f8f6" stroke-width="56" stroke-linecap="round"/>'
def bub(f,x=294,y=186,w=146,h=132,r=60): return f'<path d="M{x} {y}V{y-h+r}a{r} {r} 0 0 1 {r} -{r}H{x+w-r}a{r} {r} 0 0 1 {r} {r}V{y-r}a{r} {r} 0 0 1 -{r} {r}Z" fill="url(#{f})"/>'
def ln(*p,c="#14532d",w=13): return ''.join(f'<path d="M{a} {b}H{d}" stroke="{c}" stroke-width="{w}" stroke-linecap="round"/>' for a,b,d in p)
leaf='<path d="M0 0C-6 -74 48 -118 120 -118C120 -48 76 8 0 0Z" fill="url(#%s)" transform="%s"/>'
O={}
O['A']=T+bub('g')+'<path d="M312 168L384 104" stroke="#32804d" stroke-width="12" stroke-linecap="round"/>'+J()
O['A2']=T+bub('g',290,196,160,146,62)+ln((342,92,402),(342,122,384),(342,152,402))+J(-6,14)
O['A3']=T+bub('g',290,196,160,146,62)+''.join(f'<circle cx="{x}" cy="123" r="11" fill="#14532d"/>' for x in(334,370,406))+J(-6,14)
# JE : arms as leaves right of stem
def arm(y,L=128,f='g'): return f'<path d="M262 {y}C290 {y-46} {262+L-30} {y-44} {262+L} {y}C{262+L-30} {y+44} 290 {y+46} 262 {y}Z" fill="url(#{f})"/>'
O['B']=T+f'<g stroke="url(#g)"></g>'+''.join(f'<path d="M262 {y}H{x}a28 28 0 0 0 28 -28v0" fill="none"/>' for y,x in())+''.join(f'<path d="M262 {y-27}H{x}Q{x+34} {y-27} {x+34} {y+7}V{y+27}H296Q262 {y+27} 262 {y}Z" transform="matrix(1 0 0 -1 0 {2*y})" fill="url(#g)"/>' for y,x in((133,386),(229,362),(325,386)))+J(-35,48,85)
# C sprout book
O['C']=T+'<path d="M256 190C250 130 210 92 128 92V152C196 152 232 166 256 190Z" fill="#4ade80" opacity=".0"/>'+'<g transform="translate(297 178)"><path d="M0 8C-6 -50 -50 -86 -124 -90V-22C-66 -20 -22 -12 0 8Z" fill="#4ac774"/><path d="M0 8C6 -50 50 -86 124 -90V-22C66 -20 22 -12 0 8Z" fill="#86efac"/></g>'+J(0,20)
O['A2y']=O['A2'].replace('url(#g)','url(#y)').replace('#14532d','#713f12')
s=''
for i,(k,v) in enumerate(O.items()):
  s+=f'<svg width="300" height="300" viewBox="0 0 512 512">{D}{v}</svg>'
s+='<br>'+''.join(''.join(f'<svg style="margin:6px" width="{z}" height="{z}" viewBox="0 0 512 512">{v}</svg>' for z in(48,32,16)) for v in O.values())+'<img src="/tmp/jl/logo.png" width=48><img src="/tmp/jl/logo.png" width=16>'
open('e.html','w').write('<body style="background:#fff;margin:10px">'+s)
