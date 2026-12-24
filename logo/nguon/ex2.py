exec(open('explore.py').read().split("O={}")[0])
D=D.replace('</defs>','<linearGradient id="gt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22a552"/><stop offset="1" stop-color="#0f6b34"/></linearGradient><linearGradient id="m" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#a7f3c0"/><stop offset="1" stop-color="#dcfce7"/></linearGradient></defs>')
def main(tile='t',b='g',c='#0f3d22',small=False):
  t=T.replace('#t','#'+tile)
  if small: return t+bub(b,268,214,200,178,76)+ (J(-28,24,206).replace('stroke-width="56"','stroke-width="68"'))
  return t+bub(b,282,204,172,160,66)+ln((339,88,404),(339,124,384),(339,160,404),c=c,w=17)+J(-14,20)
def B(tile='t',b='g'):
  def arm(y,x): return f'<path d="M280 {y-27}H{x}V{y-7}Q{x} {y+27} {x-34} {y+27}H280Z" fill="url(#{b})"/>'
  return T.replace('#t','#'+tile)+arm(133,414)+arm(222,390)+arm(311,414)+J(-17,22,111)
O=dict(m=main(),gm=main('gt','m'),y=main('t','y','#713f12'),b=B(),bg=B('gt','m'),s=main(small=True),sg=main('gt','m',small=True))
s=''
for v in O.values(): s+=f'<svg width="300" height="300" viewBox="0 0 512 512">{D}{v}</svg>'
s+='<br>'+''.join(''.join(f'<svg style="margin:6px" width="{z}" height="{z}" viewBox="0 0 512 512">{v}</svg>' for z in(48,32,24,16)) for v in O.values())+'<img src="/tmp/jl/logo.png" width=48><img src="/tmp/jl/logo.png" width=24><img src="/tmp/jl/logo.png" width=16>'
open('e.html','w').write('<body style="background:#fff;margin:10px">'+s)
