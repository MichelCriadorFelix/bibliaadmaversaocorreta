# v3: silhuetas, bracos, cadeira de rodas, boca, nariz, trancas, grisalho, oculos, idade
import math, re
from d import L,P,F,T,E

def mix(a,b,f):
    A=[int(a[i:i+2],16) for i in (1,3,5)]; B=[int(b[i:i+2],16) for i in (1,3,5)]
    return '#'+''.join('%02X'%round(x+(y-x)*f) for x,y in zip(A,B))

# ===================== silhuetas =====================
_Y=(430,490,570,650,800,1040)
K_M={'magro':(.82,.78,.66,.72,.76,.82),'medio':(1,)*6,'gordinho':(1.08,1.3,1.82,1.62,1.34,1.3),
     'forte':(1.28,1.3,1.38,1.3,1.22,1.24),'musculoso':(1.58,1.52,.82,.94,1.14,1.2)}
K_F={'magro':(.84,.8,.66,.8,.78,.84),'medio':(1,)*6,'gordinho':(1.06,1.24,1.66,1.7,1.36,1.24),
     'forte':(1.18,1.22,1.28,1.26,1.18,1.14),'musculoso':(1.36,1.3,.8,1.02,1.12,1.14)}
def k_de(corpo,y,fem=False):
    ks=(K_F if fem else K_M)[corpo]
    if y<=_Y[0]: return ks[0]
    for i in range(1,len(_Y)):
        if y<=_Y[i]:
            t=(y-_Y[i-1])/(_Y[i]-_Y[i-1]); return ks[i-1]+(ks[i]-ks[i-1])*t
    return ks[-1]
CABECA_SX={'magro':.94,'medio':1,'gordinho':1.12,'forte':1.04,'musculoso':1.05}
PESCOCO={'magro':.82,'medio':1,'gordinho':1.5,'forte':1.4,'musculoso':1.56}
# pernas: (coxa, joelho, tornozelo, meio-afastamento)
PERNA={'magro':(40,30,28,34),'medio':(58,46,40,44),'gordinho':(104,78,54,57),'forte':(80,60,46,46),'musculoso':(84,58,44,43)}
def inv(corpo,fem,X,y): return 300+(X-300)/k_de(corpo,y,fem)
def _f(corpo,fem,X,y): return f'{inv(corpo,fem,X,y):.1f} {y:.0f}'

def calca(estilo,cor,sombra,dobra,corpo,pele='#C98A5E'):
    """calca desenhada ja na silhueta final (compensa a deformacao); cada estilo tem silhueta propria"""
    ct,cj,ca,af=PERNA[corpo]
    fx={'social':(1,1,1.08),'slim':(.82,.68,.62),'jeans':(.96,.92,.98),'sarja':(1,.9,.82),'cargo':(1.06,1.16,.96),'larga':(1.1,1.38,2.0),'moletom':(1.08,1.3,.7)}[estilo]
    ct,cj,ca=ct*fx[0],cj*fx[1],ca*fx[2]
    q=lambda X,y:_f(corpo,False,X,y)
    base={'slim':1026,'moletom':1036,'sarja':1042,'larga':1066}.get(estilo,1056)
    hip=max(72*k_de(corpo,648), af+ct/2)
    r=''
    if base<1050:   # tornozelo a mostra
        for m in (-1,1):
            c=300+m*af; w=max(ca*.7,18)
            r+=P(f'M{q(c-w/2,base-20)} L{q(c+w/2,base-20)} L{q(c+w/2,1064)} L{q(c-w/2,1064)}Z','#EDE7DA' if estilo=='moletom' else pele,4)
    def perna(m):
        c=300+m*af
        return (q(300+m*hip,632),q(300+m*(hip+4),700),q(c+m*ct/2,740),q(c+m*cj/2,880),q(c+m*ca/2,base),q(c-m*ca/2,base),q(c-m*cj/2,880))
    a=perna(-1); b=perna(1)
    d=(f'M{a[0]} C{a[1]} {a[2]} {a[3]} L{a[4]} L{a[5]} L{a[6]} L{q(300,752)} '
       f'L{b[6]} L{b[5]} L{b[4]} L{b[3]} C{b[2]} {b[1]} {b[0]} C{q(340,646)} {q(260,646)} {a[0]}Z')
    r+=P(d,cor,5)
    for m in (-1,1):
        c=300+m*af
        r+=F(f'M{q(c+m*ct*.42,750)} L{q(c+m*cj*.44,880)} L{q(c+m*ca*.44,base-6)} L{q(c+m*ca*.16,base-6)} C{q(c+m*cj*.1,920)} {q(c+m*ct*.12,830)} {q(c+m*ct*.2,742)}Z',sombra,.85)
        if estilo=='social':
            r+=T(f'M{q(c,752)} L{q(c,880)} L{q(c,1040)}',dobra,4.5)+T(f'M{q(c+4,756)} L{q(c+4,1040)}',L,2,.6)
            r+=T(f'M{q(c-ca*.45,1040)} Q{q(c,1030)} {q(c+ca*.2,1044)}',L,3)
        if estilo=='slim':
            r+=T(f'M{q(c-m*cj*.3,872)} L{q(c+m*cj*.2,884)} M{q(c-ca*.4,base-26)} L{q(c+ca*.3,base-18)} M{q(c-ca*.4,base-14)} L{q(c+ca*.3,base-8)}',L,3,.8)
            r+=T(f'M{q(c-m*ct*.36,760)} L{q(c-m*cj*.28,870)}','#FFFFFF',5,.18)
        if estilo=='jeans':
            r+=F(f'M{q(c-ct*.2,740)} C{q(c-ct*.3,800)} {q(c-cj*.3,860)} {q(c,884)} C{q(c+cj*.3,860)} {q(c+ct*.3,800)} {q(c+ct*.2,740)}Z','#A9CBE8',.38)
            r+=T(f'M{q(c+m*ct*.34,668)} C{q(c+m*4,716)} {q(c-m*14,706)} {q(c-m*ct*.34,676)}','#E8A838',4.5)+E(float(q(c+m*ct*.3,680).split()[0]),680,5,5,'#E8A838',2)
            r+=T(f'M{q(c+m*ct*.40,720)} L{q(c+m*cj*.34,880)} L{q(c+m*ca*.34,1026)}','#E8A838',3.5)
            r+=T(f'M{q(c-m*cj*.34,866)} L{q(c+m*cj*.1,876)} M{q(c-m*cj*.34,888)} L{q(c,894)}','#A9CBE8',4)
            r+=P(f'M{q(c-ca*.62,1026)} L{q(c+ca*.62,1026)} L{q(c+ca*.6,1058)} L{q(c-ca*.6,1058)}Z','#8FB4D6',4)+T(f'M{q(c-ca*.5,1035)} L{q(c+ca*.5,1035)}','#E8A838',2.5)
        if estilo=='sarja':
            r+=T(f'M{q(c+m*ct*.02,652)} L{q(c+m*ct*.46,724)}',L,5)+T(f'M{q(c+m*ct*.08,650)} L{q(c+m*ct*.5,718)}',dobra,3)
            r+=P(f'M{q(c-ca*.6,base-18)} L{q(c+ca*.6,base-18)} L{q(c+ca*.58,base+2)} L{q(c-ca*.58,base+2)}Z',dobra,3.5)
        if estilo=='cargo':
            x0,x1=c+m*ct*.02,c+m*(cj*.5+16)
            r+=P(f'M{q(x0,790)} L{q(x1,796)} Q{q(x1+m*5,840)} {q(x1-m*6,880)} L{q(x0+m*2,872)}Z',cor,4.5)
            r+=P(f'M{q(x0-m*3,776)} L{q(x1+m*4,782)} L{q(x1+m*2,808)} L{q((x0+x1)/2,820)} L{q(x0-m*3,802)}Z',sombra,4)
            r+=E(float(q((x0+x1)/2,804).split()[0]),804,5.5,5.5,'#D9C48A',2.5)
            r+=T(f'M{q(c-ca*.5,1028)} L{q(c+ca*.5,1028)}',L,9)+T(f'M{q(c-ca*.5,1028)} L{q(c+ca*.5,1028)}','#D9C48A',3.5)+T(f'M{q(c,1030)} l-7 24 M{q(c,1030)} l9 22','#D9C48A',4)
        if estilo=='larga':
            r+=T(f'M{q(c-ct*.14,750)} L{q(c-ca*.22,1058)} M{q(c+ct*.14,750)} L{q(c+ca*.22,1058)}',dobra,4.5)+T(f'M{q(c,900)} L{q(c,1060)}',L,3,.6)
        if estilo=='moletom':
            r+=T(f'M{q(c+m*ct*.36,660)} L{q(c+m*cj*.4,880)} L{q(c+m*ca*.44,1000)}','#F4EFE4',8)
            r+=T(f'M{q(c-cj*.4,990)} q10 16 0 26 M{q(c-m*4,996)} q8 14 0 28',L,3,.7)
            r+=P(f'M{q(c-ca*.55,1008)} L{q(c+ca*.55,1008)} L{q(c+ca*.5,base+6)} L{q(c-ca*.5,base+6)}Z',sombra,4)
            r+=T(f'M{q(c-ca*.3,1012)} v24 M{q(c,1012)} v26 M{q(c+ca*.3,1012)} v24',L,2.5,.7)
    if estilo=='moletom': r+=T(f'M{q(288,646)} l-6 62 M{q(312,646)} l5 56','#F4EFE4',6)+E(300,646,8,6,sombra,2)
    return r+T(f'M{q(300,660)} L{q(300,750)}',L,3.5)
def pernas_nuas(pk,corpo,fem,y0):
    ct,cj,ca,af=PERNA[corpo]; b=pk['b']
    if fem: ct,cj,ca=ct*.8,cj*.78,ca*.7
    else: cj*=.92; ca*=.72
    q=lambda X,y:_f(corpo,fem,X,y); r=''
    for m in (-1,1):
        c=300+m*af*(.82 if fem else 1)
        barr=cj*(1.3 if corpo in('forte','musculoso') else 1.08); ym=y0+(1062-y0)*.34
        r+=P(f'M{q(c-cj/2,y0)} C{q(c-barr/2-2,ym)} {q(c-ca/2,1010)} {q(c-ca/2,1062)} L{q(c+ca/2,1062)} C{q(c+ca/2,1010)} {q(c+barr/2+2,ym)} {q(c+cj/2,y0)}Z',b,4)
        r+=F(f'M{q(c+m*cj*.34,y0+8)} C{q(c+m*barr*.46,ym)} {q(c+m*ca*.36,1000)} {q(c+m*ca*.36,1056)} L{q(c+m*ca*.08,1056)} C{q(c+m*ca*.2,990)} {q(c+m*cj*.14,ym)} {q(c+m*cj*.1,y0+8)}Z',pk['s'],.6)
        if corpo=='musculoso' and not fem: r+=T(f'M{q(c-m*cj*.2,ym-22)} C{q(c-m*barr*.36,ym+10)} {q(c-m*4,ym+34)} {q(c-m*3,ym+52)}',pk['s'],4)
    return r
def detalhes_corpo(corpo,fem):
    """barriga (gordinho) e peito (forte/musculoso) por cima da roupa"""
    r=''
    if corpo=='gordinho':
        rx=72*k_de(corpo,590,fem)*.86; q=14 if fem else 0
        r+=F(f'M{300-rx} {580+q} C{300-rx*.7} {652+q} {300+rx*.7} {652+q} {300+rx} {580+q} C{300+rx*.66} {626+q} {300-rx*.66} {626+q} {300-rx} {580+q}Z','#000',.18)
        r+=T(f'M{300-rx} {576+q} C{300-rx*.74} {650+q} {300+rx*.74} {650+q} {300+rx} {576+q}',L,4)
    if corpo=='forte' and not fem:
        rx=72*k_de(corpo,505)*.66
        r+=T(f'M{300-rx} 540 q{rx*.5} 16 {rx-14} 2 M{300+rx} 540 q{-rx*.5} 16 {-rx+14} 2',L,4,.28)
    if corpo=='musculoso' and not fem:
        rx=72*k_de(corpo,505)*.72
        r+=F(f'M{300-rx} 508 C{300-rx} 542 270 548 300 532 C330 548 {300+rx} 542 {300+rx} 508 C{300+rx*.8} 532 326 536 300 520 C274 536 {300-rx*.8} 532 {300-rx} 508Z','#000',.15)
        r+='<g opacity="0.6">'+T(f'M{300-rx} 504 C{300-rx} 542 270 548 300 532 C330 548 {300+rx} 542 {300+rx} 504',L,5.5)+T('M300 492 V532',L,4)+'</g>'
        r+='<g opacity="0.42">'+T('M300 556 V620 M276 566 q12 7 22 2 M302 568 q10 5 22-2 M279 592 q10 6 19 2 M302 594 q9 4 19-2',L,4.5)+'</g>'
        r+=T(f'M{300-rx*.96} 560 Q{300-rx*.66} 600 {300-rx*.62} 640 M{300+rx*.96} 560 Q{300+rx*.66} 600 {300+rx*.62} 640',L,4,.35)
    return r
def trapezio(cor,corpo,fem):
    if corpo!='musculoso' or fem: return ''
    r=''
    for m in (-1,1):
        X=lambda x:300+m*x
        r+=F(f'M{X(26)} 396 C{X(36)} 428 {X(66)} 432 {X(104)} 446 L{X(60)} 470 L{X(26)} 450Z',cor)+T(f'M{X(34)} 402 C{X(40)} 430 {X(66)} 432 {X(104)} 446',L,4.5)
    return r

# ===================== bracos parametricos =====================
BRACO={'magro':(58,46,36,42,36),'medio':(64,54,42,48,40),'gordinho':(92,90,70,70,48),'forte':(94,82,62,70,50),'musculoso':(106,104,48,80,44)}
def _u(a,b):
    dx,dy=b[0]-a[0],b[1]-a[1]; n=math.hypot(dx,dy) or 1; return dx/n,dy/n
def _lerp(a,b,t): return (a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t)
def _pt(p): return f'{p[0]:.1f} {p[1]:.1f}'
def _mais(p,v,q): return (p[0]+v[0]*q,p[1]+v[1]*q)
def _seg(a,b,wa,wm,wb,tm=.45):
    ux,uy=_u(a,b); nx,ny=-uy,ux; m=_lerp(a,b,tm)
    o=lambda p,w: (p[0]+nx*w/2,p[1]+ny*w/2)
    mm=wm*1.18-(wa+wb)*.09
    return (f'M{_pt(o(a,wa))} Q{_pt(o(m,mm))} {_pt(o(b,wb))} '
            f'C{_pt((o(b,wb)[0]+ux*wb*.6,o(b,wb)[1]+uy*wb*.6))} {_pt((o(b,-wb)[0]+ux*wb*.6,o(b,-wb)[1]+uy*wb*.6))} {_pt(o(b,-wb))} '
            f'Q{_pt(o(m,-mm))} {_pt(o(a,-wa))} '
            f'C{_pt((o(a,-wa)[0]-ux*wa*.6,o(a,-wa)[1]-uy*wa*.6))} {_pt((o(a,wa)[0]-ux*wa*.6,o(a,wa)[1]-uy*wa*.6))} {_pt(o(a,wa))}Z')
def _braco_sup(S,E_,m,om,bi,co,corpo,fim=1.0):
    """parte de cima do braco num traco so: nasce no pescoco, faz o ombro e desce (sem linha contra o tronco).
    devolve (contorno aberto, forma fechada para pintar)"""
    u=_u(S,E_); n=(m*u[1],-m*u[0]); d=math.hypot(E_[0]-S[0],E_[1]-S[1])
    N=(300+m*30,421)                                # base do pescoco (trapezio)
    tx=abs(S[0]-300)+20                             # quina do ombro do tronco: o contorno passa por fora
    topo=_mais(_mais(S,u,-om*.02),n,om*.46)
    delta=_mais(_lerp(S,E_,.26),n,om*.54)
    cint=_mais(_lerp(S,E_,.45),n,bi*(.40 if corpo=='musculoso' else .50))
    axila=_mais(_lerp(S,E_,.30),n,-bi*.46)
    d1=f'M{_pt(N)} C{_pt((300+m*(30+(tx-30)*.45),420))} {_pt((300+m*(tx+1),419))} {_pt(topo)} C{_pt(_mais(topo,u,om*.16))} {_pt(_mais(delta,u,-d*.08))} {_pt(delta)}'
    if fim>=1:
        fo=_mais(E_,n,co*.5); fi=_mais(E_,n,-co*.5)
        meio=_mais(_lerp(S,E_,.68),n,bi*(.60 if corpo=='musculoso' else .52))
        d2=f' C{_pt(_mais(delta,u,d*.08))} {_pt(_mais(cint,u,-d*.06))} {_pt(cint)} Q{_pt(meio)} {_pt(fo)}'
        d3=f' C{_pt(_mais(fo,u,co*.6))} {_pt(_mais(fi,u,co*.6))} {_pt(fi)} Q{_pt(_mais(_lerp(S,E_,.62),n,-bi*.56))} {_pt(axila)}'
    else:
        P_=_lerp(S,E_,fim); w=bi*1.04
        po=_mais(P_,n,w*.52); pi=_mais(P_,n,-w*.50)
        d2=f' C{_pt(_mais(delta,u,d*.10))} {_pt(_mais(po,u,-d*.06))} {_pt(po)}'
        d3=f' Q{_pt(_mais(P_,u,w*.12))} {_pt(pi)} L{_pt(axila)}'
    aberto=d1+d2+d3
    return aberto, aberto+f' Q{_pt((S[0]-m*om*.12,S[1]+2))} {_pt((N[0],N[1]+26))} L{_pt(N)}Z'
def _juntos(partes,cor,w=9):
    """primeiro todos os contornos, depois o preenchimento: as partes viram uma forma so"""
    return (''.join(f'<path d="{c}" fill="none" stroke="{L}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"/>' for c,_ in partes)
            +''.join(F(f,cor) for _,f in partes))
def braco(S,E_,W,corpo,fem,pk,cor,sombra,manga,punho,m=None):
    """manga: 'longa' | 'media' | 'curta'"""
    om,bi,co,an,pu=BRACO[corpo]
    if fem:
        om,bi,co,an,pu=om*.8,bi*.78,co*.82,an*.8,min(pu,40)*.95
        if corpo=='musculoso': bi*=1.04; co*=.94
    if m is None: m=-1 if S[0]<300 else 1
    ante=_seg(E_,W,co,an,pu,.34)
    s=_juntos([_braco_sup(S,E_,m,om,bi,co,corpo),(ante,ante)],pk['b'])
    s+=T(f'M{_pt(_lerp(E_,W,.14))} L{_pt(_lerp(E_,W,.60))}',pk['s'],max(5,an*.13),.3)
    u=_u(S,E_); n=(m*u[1],-m*u[0])
    def em(t,q): return _mais(_lerp(S,E_,t),n,q)
    if manga=='curta':
        s+=_juntos([_braco_sup(S,E_,m,om,bi,co,corpo,.56)],cor)
        s+=T(f'M{_pt(em(.48,bi*.46))} Q{_pt(em(.54,0))} {_pt(em(.48,-bi*.42))}',sombra,5,.8)
    else:
        fim=_lerp(E_,W,.82 if manga=='longa' else .40)
        wf=(co+(pu-co)*.82) if manga=='longa' else an*1.02
        sl=_seg(E_,fim,co,max(an*(.98 if manga=='longa' else 1.0),co),wf,.4 if manga=='longa' else .5)
        s+=_juntos([_braco_sup(S,E_,m,om,bi,co,corpo),(sl,sl)],cor)
        ux,uy=_u(E_,W); nx,ny=-uy,ux
        a=(fim[0]+nx*wf*.53,fim[1]+ny*wf*.53); b=(fim[0]-nx*wf*.53,fim[1]-ny*wf*.53)
        s+=T(f'M{_pt(a)} L{_pt(b)}',L,19)+T(f'M{_pt(a)} L{_pt(b)}',punho,11)
    # volume: sombra por baixo e luz por cima
    s+=T(f'M{_pt(em(.62 if manga=="curta" else .30,-bi*.30))} Q{_pt(em(.76,-bi*.40))} {_pt(em(.92,-co*.28))}',pk['s'] if manga=='curta' else sombra,max(6,bi*.13),.65)
    if manga!='curta': s+=T(f'M{_pt(em(.20,om*.22))} Q{_pt(em(.44,bi*.26))} {_pt(em(.70,bi*.24))}','#FFFFFF',max(5,bi*.1),.13)
    if corpo=='musculoso':
        op=.6 if not fem else .38
        s+=T(f'M{_pt(em(.20,om*.44))} Q{_pt(em(.50,om*.10))} {_pt(em(.34,-om*.30))}',L,3.4,op)          # fim do deltoide
        s+=T(f'M{_pt(em(.50,-bi*.20))} Q{_pt(em(.66,-bi*.52))} {_pt(em(.84,-bi*.22))}',L,3.4,op)          # biceps
        s+=E(*em(.66,-bi*.12),bi*.14,bi*.10,'#FFFFFF',0,.18)
        if manga!='longa': s+=T(f'M{_pt(_lerp(E_,W,.14))} Q{_pt((_lerp(E_,W,.36)[0]-m*7,_lerp(E_,W,.36)[1]))} {_pt(_lerp(E_,W,.58))}',L,3,op*.7)
    if corpo=='gordinho':
        s+=T(f'M{_pt(em(.88,co*.40))} Q{_pt(em(1.02,0))} {_pt(em(.90,-co*.34))}',L,3,.35)
    return s
def mao_solta(x,y,pk,m,esc=1.5,ang=0):
    """mao relaxada, dedos juntos para baixo, polegar para dentro. m=-1 braco da esquerda na tela"""
    d=('M-15 -8 C-20 6 -23 22 -22 36 C-22 46 -19 54 -14 57 C-12 63 -6 66 -2 63 C2 68 9 66 10 60 '
       'C14 58 15 52 14 46 C14 40 13 34 12 30 C16 36 18 44 22 46 C28 49 32 44 30 36 C28 24 22 8 15 -8Z')
    s=F(d,pk['b'])+F('M-15 -6 C-19 8 -21 24 -20 36 C-20 46 -17 52 -13 55 C-14 40 -13 18 -8 -6Z',pk['s'],.55)+T(d[:-1],L,3.2)
    s+=T('M-12 40 C-12 48 -12 52 -11 56 M-2 40 C-1 50 -1 56 -2 62 M8 40 C10 48 10 54 10 59',L,2.4,.85)
    s+=T('M-12 -8 L12 -8',pk['b'],4)
    return f'<g transform="translate({x:.1f} {y:.1f}) rotate({ang:.0f}) scale({esc if m<0 else -esc} {esc})">{s}</g>'

# ===================== cadeira de rodas =====================
TUBO,LUZ='#8793A3','#E6EBF2'
def _tubo(d,w=15): return T(d,L,w+8)+T(d,TUBO,w)+T(d,LUZ,max(3,w*.22),.85)
def _el(x,y,rx,ry,cor,w,o=1): return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="none" stroke="{cor}" stroke-width="{w}" opacity="{o}"/>'
def _roda(x,m):
    cy=914; s=f'<g transform="rotate({m*3} {x} 1086)">'
    s+=_el(x,cy,60,170,L,36)+_el(x,cy,60,170,'#2B2F38',28)+_el(x-m*4,cy,64,174,'#6A7180',4,.8)      # pneu
    s+=f'<ellipse cx="{x}" cy="{cy}" rx="46" ry="156" fill="#DCE2EA" opacity=".28"/>'+_el(x,cy,46,156,L,11)+_el(x,cy,46,156,'#C3CBD6',6)   # aro
    for i in range(12):
        t=i*math.pi/6+.2
        s+=T(f'M{x} {cy} L{x+44*math.cos(t):.1f} {cy+153*math.sin(t):.1f}','#8A94A4',3.5)
    s+=_el(x+m*15,cy,45,146,L,15)+_el(x+m*15,cy,45,146,'#AEB7C4',9)+_el(x+m*17,cy,45,146,'#F4F7FA',2.5,.9)   # aro de impulso
    s+=f'<ellipse cx="{x}" cy="{cy}" rx="15" ry="30" fill="#3A4150" stroke="{L}" stroke-width="5"/><ellipse cx="{x+m*3}" cy="{cy}" rx="7" ry="15" fill="#D5DBE4" stroke="{L}" stroke-width="3"/>'
    return s+'</g>'
def cadeira_atras():
    s=f'<ellipse cx="300" cy="1094" rx="262" ry="26" fill="#000" opacity=".17"/>'
    # encosto com punhos
    for m in (-1,1):
        X=lambda x:300+m*x
        s+=_tubo(f'M{X(104)} 880 L{X(104)} 556 Q{X(104)} 536 {X(126)} 534 L{X(148)} 532',14)
        s+=T(f'M{X(130)} 533.5 L{X(158)} 531',L,30)+T(f'M{X(130)} 533.5 L{X(158)} 531','#1E222B',22)+T(f'M{X(134)} 528 L{X(154)} 526','#6A7180',4)
    s+=P('M198 566 C246 546 354 546 402 566 L406 806 C340 824 260 824 194 806Z','#2F3A52',6)
    s+=F('M198 572 C204 660 204 740 198 802 L226 810 C222 720 224 640 230 566Z','#1D2538')+T('M214 578 C262 562 338 562 386 578 M214 792 C262 806 338 806 386 792','#8FA0C0',3,.8)
    # protetores laterais
    for m in (-1,1):
        X=lambda x:300+m*x
        s+=P(f'M{X(96)} 782 L{X(150)} 782 C{X(158)} 830 {X(150)} 866 {X(124)} 884 L{X(100)} 884Z','#3C465E',5)
    s+=_roda(150,-1)+_roda(450,1)
    s+=_tubo('M188 884 H412',14)+_tubo('M196 884 L404 1000',10)+_tubo('M404 884 L196 1000',10)
    # assento com volume
    s+=P('M186 806 C240 794 360 794 414 806 L420 846 C420 862 410 868 396 868 L204 868 C190 868 180 862 180 846Z','#2F3A52',6)
    s+=F('M186 844 C240 852 360 852 414 844 L414 860 L186 860Z','#1B2233')+T('M196 814 C248 804 352 804 404 814','#8FA0C0',4,.8)
    return s
def apoios():
    r=''
    for m in (-1,1):
        X=lambda x:300+m*x
        r+=_tubo(f'M{X(128)} 796 L{X(128)} 846',12)
        r+=P(f'M{X(98)} 772 C{X(100)} 764 {X(150)} 764 {X(156)} 774 L{X(154)} 794 C{X(150)} 802 {X(102)} 802 {X(98)} 794Z','#20242E',5)+T(f'M{X(106)} 773 H{X(148)}','#6A7180',4)
    return r
def pousa_pes():
    s=''
    for m in (-1,1):
        X=lambda x:300+m*x
        # tubo que desce do assento ate o apoio e rodinha da frente
        s+=_tubo(f'M{X(98)} 858 C{X(102)} 930 {X(96)} 990 {X(84)} 1048',13)
        s+=_tubo(f'M{X(108)} 884 L{X(120)} 1040',11)
        s+=P(f'M{X(106)} 1030 h{m*28} l{m*2} 30 h{-m*10} l{-m*2} -18 h{-m*18}Z','#8793A3',4)
        s+=E(X(132),1064,19,29,'#2B2F38',6)+E(X(132),1064,8,13,'#D5DBE4',3)
        # plataforma vista um pouco de cima
        s+=P(f'M{X(14)} 1040 L{X(96)} 1040 L{X(106)} 1066 L{X(8)} 1066Z','#59627A',5)+P(f'M{X(8)} 1066 L{X(106)} 1066 L{X(104)} 1078 L{X(10)} 1078Z','#2F3545',4)
        s+=T(f'M{X(22)} 1047 H{X(90)}','#AEB7C4',3,.8)
    return s
def colo_calca(cor,sombra,corpo):
    ct,cj,ca,af=PERNA[corpo]; af=max(af,48)
    hip=max(78*k_de(corpo,650), 82)
    s=P(f'M{300-hip} 720 C{300-hip*.5} 704 {300+hip*.5} 704 {300+hip} 720 L{300+af+ct*.62} 830 C{300+af+ct*.3} 890 {300+af-ct*.4} 880 300 836 C{300-af+ct*.4} 880 {300-af-ct*.3} 890 {300-af-ct*.62} 830Z',cor,5)
    for m in (-1,1):
        c=300+m*(af+4)
        s+=P(f'M{c-cj/2} 846 C{c-cj/2} 920 {c-ca/2} 990 {c-ca/2} 1040 L{c+ca/2} 1040 C{c+ca/2} 990 {c+cj/2} 920 {c+cj/2} 846 C{c+cj*.3} 876 {c-cj*.3} 876 {c-cj/2} 846Z',cor,5)
        s+=F(f'M{c+m*cj*.3} 872 C{c+m*cj*.34} 930 {c+m*ca*.34} 990 {c+m*ca*.36} 1034 L{c+m*ca*.08} 1034 L{c+m*cj*.06} 876Z',sombra,.85)
        s+=T(f'M{c-cj*.42} 838 C{c-cj*.2} 868 {c+cj*.2} 868 {c+cj*.42} 838',L,4)
    return s+T('M300 724 V832',L,3.5)
def colo_saia(cor,sombra,dobra,barra,pk,corpo,longa):
    ct,cj,ca,af=PERNA[corpo]; af=max(af*.8,34); s=''
    hip=max(76*k_de(corpo,650,True), 82); fim=1020 if longa else 940
    if not longa:
        for m in (-1,1):
            c=300+m*af
            s+=P(f'M{c-cj*.36} 920 C{c-cj*.4} 970 {c-ca*.34} 1000 {c-ca*.34} 1044 L{c+ca*.34} 1044 C{c+ca*.34} 1000 {c+cj*.4} 970 {c+cj*.36} 920Z',pk['b'],4)
    w=max(af+cj*.6,hip*.92)
    s+=P(f'M{300-hip} 720 C{300-hip*.5} 704 {300+hip*.5} 704 {300+hip} 720 C{300+hip+22} 770 {300+w+20} 810 {300+w+10} 846 C{300+w} 890 {300+w-4} {fim-40} {300+w+4} {fim} C340 {fim+18} 260 {fim+18} {300-w-4} {fim} C{300-w+4} {fim-40} {300-w} 890 {300-w-10} 846 C{300-w-20} 810 {300-hip-22} 770 {300-hip} 720Z',cor,5)
    s+=F(f'M{300-w-6} 848 C{300-w+6} 900 {300-w+2} {fim-40} {300-w+2} {fim-4} L{300-w+34} {fim+6} C{300-w+24} 940 {300-w+28} 890 {300-w+40} 866Z',sombra)
    s+=T(f'M{300-w-4} 848 C{300-w*.45} 866 {300+w*.45} 866 {300+w+4} 848',sombra,8)   # uma dobra so, na altura dos joelhos
    return s+T(f'M300 850 C296 910 300 {fim-40} 296 {fim+8}',dobra,4.5)+T(f'M{300-w} {fim-16} C260 {fim+2} 340 {fim+2} {300+w} {fim-16}',barra,9)
def sapatos_sentado(tipo,cor,pk,corpo):
    ct,cj,ca,af=PERNA[corpo]; af=max(af,48)+4 if tipo=='calca' else max(af*.8,34)
    s=''
    for m in (-1,1):
        x=300+m*(af+2)
        if tipo=='sandalia':
            s+=P(f'M{x-22} 1026 C{x-24} 1044 {x-34} 1048 {x-32} 1056 C{x-28} 1068 {x+28} 1068 {x+32} 1056 C{x+34} 1048 {x+24} 1044 {x+22} 1026Z',pk['b'],4)
            for dx in (-18,-6,7,20): s+=E(x+dx,1052,7.5,8,pk['b'],3)
            s+=T(f'M{x-28} 1040 C{x-10} 1032 {x+10} 1032 {x+28} 1040','#6B3A1E',9)+T(f'M{x-33} 1062 C{x-14} 1070 {x+14} 1070 {x+33} 1062','#5A3118',9)
        else:
            s+=P(f'M{x-22} 1030 C{x-24} 1040 {x-38} 1044 {x-36} 1056 C{x-30} 1068 {x+30} 1068 {x+36} 1056 C{x+38} 1044 {x+24} 1040 {x+22} 1030Z',cor,4)+T(f'M{x-18} 1046 q18-6 36 0','#FFFFFF',3,.35)
    return s

# ===================== tranca =====================
def tranca(c,cl,x0=214,y0=352,x1=238,y1=556,w0=25,w1=13,fita='#D9A93C'):
    n=7; h=(y1-y0)/n
    cx=lambda y:x0+(x1-x0)*(y-y0)/(y1-y0); ww=lambda y:w0+(w1-w0)*(y-y0)/(y1-y0)
    d=f'M{cx(y0)-ww(y0)*.7:.1f} {y0}'
    for i in range(n):
        a,b=y0+i*h,y0+(i+1)*h
        d+=f' C{cx(a)-ww(a)*1.45:.1f} {a+h*.25:.1f} {cx(b)-ww(b)*1.35:.1f} {b-h*.1:.1f} {cx(b)-ww(b)*.72:.1f} {b:.1f}'
    d+=f' L{cx(y1)+w1*.72:.1f} {y1}'
    for i in range(n-1,-1,-1):
        a,b=y0+i*h,y0+(i+1)*h
        d+=f' C{cx(b)+ww(b)*1.35:.1f} {b-h*.1:.1f} {cx(a)+ww(a)*1.45:.1f} {a+h*.25:.1f} {cx(a)+ww(a)*.72:.1f} {a:.1f}'
    s=P(d+'Z',c,4)
    for i in range(n):
        a=y0+i*h
        for m,dy in ((-1,0),(1,h*.5)):
            y=a+dy
            if y+h*.95>y1+4: continue
            s+=T(f'M{cx(y)+m*ww(y)*.84:.1f} {y+2:.1f} C{cx(y)+m*ww(y)*.8:.1f} {y+h*.55:.1f} {cx(y)+m*ww(y)*.3:.1f} {y+h*.8:.1f} {cx(y+h)-m*ww(y)*.12:.1f} {y+h*.92:.1f}',L,3.6)
            s+=T(f'M{cx(y)+m*ww(y)*.56:.1f} {y+6:.1f} C{cx(y)+m*ww(y)*.5:.1f} {y+h*.4:.1f} {cx(y)+m*ww(y)*.25:.1f} {y+h*.55:.1f} {cx(y)+m*1:.1f} {y+h*.66:.1f}',cl,4)
    s+=P(f'M{x1-w1*.9:.1f} {y1} h{w1*1.8:.1f} v15 h{-w1*1.8:.1f}Z',fita,3.5)
    return s+P(f'M{x1-w1*.8:.1f} {y1+15} C{x1-w1*1.3:.1f} {y1+40} {x1-w1*.6:.1f} {y1+54} {x1+2} {y1+66} C{x1} {y1+48} {x1+w1*.6:.1f} {y1+48} {x1+w1*.7:.1f} {y1+60} C{x1+w1*1.3:.1f} {y1+44} {x1+w1*1.2:.1f} {y1+28} {x1+w1*.8:.1f} {y1+15}Z',c,3.5)

# ===================== grisalho =====================
CINZA='#CFCBC4'
def grisalhar(frag,base,nivel,uid,lados=((214,205),(386,205)),ry=62,barba=False):
    if not nivel or not frag: return frag
    ds=re.findall(r'<path d="([^"]+)" fill="%s"'%base,frag)
    if not ds: return frag
    clip=f'<clipPath id="gt{uid}">'+''.join(f'<path d="{d}"/>' for d in ds)+'</clipPath>'
    if nivel=='temporas':
        s=clip+f'<radialGradient id="gr{uid}"><stop offset="0" stop-color="#E4E1DB" stop-opacity="1"/><stop offset=".55" stop-color="#D5D1CA" stop-opacity=".85"/><stop offset="1" stop-color="#CFCBC4" stop-opacity="0"/></radialGradient><g clip-path="url(#gt{uid})">'
        for x,y in lados: s+=f'<ellipse cx="{x}" cy="{y}" rx="28" ry="{ry*.85:.0f}" fill="url(#gr{uid})" opacity=".85"/>'
        return frag+s+'</g>'
    f,op={'pouco':(.14,.34),'meio':(.36,.45),'muito':(.64,.55)}[nivel]
    frag=frag.replace(f'fill="{base}"',f'fill="{mix(base,CINZA,f)}"')
    # mechas largas e desfocadas (degrade suave) + fios finos discretos
    soft=f'<filter id="gb{uid}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>'
    largas=''; finas=''
    if barba:
        for x,y,rx,ry in ((262,372,17,44),(338,372,17,44),(300,408,20,40),(226,300,10,50),(374,300,10,50)):
            largas+=f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}"/>'
        for i,dx in enumerate((-58,-40,-22,-6,12,30,48,64,-66,4)):
            finas+=f'<path d="M{300+dx} {340+i*7%26} q{dx*.08:.0f} 22 {-dx*.1:.0f} {38+i*5%18}"/>'
    else:
        for i,dx in enumerate((-70,-22,40,88,-108,112)):
            m=1 if dx>0 else -1
            largas+=f'<path d="M{300+dx*.3:.0f} {90+i%3*8} C{300+dx*.9:.0f} 100 {300+dx+m*8} 160 {300+dx+m*6} {230+i%2*40} S{300+dx*.9:.0f} 380 {300+dx+m*12} 470" fill="none" stroke="#E4E1DB" stroke-width="17"/>'
        for i,dx in enumerate((-58,-44,-10,6,54,70,-92,96,-118,118)):
            m=1 if dx>0 else -1
            finas+=f'<path d="M{300+dx*.45:.0f} {96+i*13%40} Q{300+dx*.95:.0f} {112+i*7%30} {300+dx+m*5} {170+i*17%60}"/>'
    return (frag+clip+soft+f'<g clip-path="url(#gt{uid})"><g filter="url(#gb{uid})" opacity="{op}" fill="#E4E1DB" stroke-linecap="round">{largas}</g>'
            +f'<g fill="none" stroke="#EDEAE4" stroke-width="2.4" stroke-linecap="round" opacity="{min(.8,op+.2)}">{finas}</g></g>')

# ===================== boca =====================
# (meia largura, y dos cantos, y do meio, abertura, dentes, lingua, assimetria)
EXPR={'serena':(30,325,329,0,0,0,0),'sorriso':(38,317,336,0,0,0,0),'serio':(28,331,329,0,0,0,0),'meio':(33,322,332,0,0,0,13),
      'largo':(50,314,338,0,0,0,0),'dentes':(35,320,324,22,1,0,0),'riso':(42,316,322,40,1,1,0),'aberto':(50,313,318,46,1,1,0),
      'contente':(30,320,328,16,1,0,0),'cerrado':(42,318,322,24,2,0,0),'timido':(20,326,333,0,0,0,0),'torto':(32,328,327,0,0,0,-12),
      'triste':(30,338,323,0,0,0,0),'dentes_cima':(36,320,326,14,1,0,0)}
# (nome, labio de cima, labio de baixo, fator de largura)
LABIOS={'finos':('Finos',1.5,2.5,1.0),'medios':('Médios',7,11,1.0),'carnudos':('Carnudos',15,21,1.06),'coracao':('Coração',17,12,.78),
        'largos':('Boca larga',8,13,1.34),'pequenos':('Boca pequena',11,13,.66),'inferior':('De baixo cheio',3,24,1.0),'superior':('De cima cheio',18,6,1.0)}
BOCA_NOMES={'serena':'Serena','sorriso':'Sorrindo','largo':'Sorriso largo','meio':'Meio sorriso','torto':'Boca torta','timido':'Tímido','serio':'Séria','triste':'Tristonha',
    'dentes':'Com dentes','dentes_cima':'Dentes de cima','contente':'Contente','cerrado':'Sorriso aberto','riso':'Gargalhada','aberto':'Sorrisão','surpresa':'Surpresa','cantando':'Cantando','bico':'Biquinho','concentrado':'Concentrado'}
def boca(k,lab,pk,fem):
    nome,tu,tl,fw=LABIOS[lab]; cor=pk['labio']; claro=mix(cor,'#FFFFFF',.2); esc='#4E1C18'
    if k in ('surpresa','cantando','concentrado','bico'):
        t=(tu+tl)/2
        if k=='surpresa': return E(300,332,13+t*.3,15+t*.35,cor,3.5)+E(300,332,8,10,'#5E1F1C')
        if k=='cantando': return E(300,336,20*fw+t*.2,22+t*.2,cor,3.5)+E(300,336,15*fw,16,'#5E1F1C')+F('M289 346 C295 339 305 339 311 346 C305 354 295 354 289 346Z','#C4625A')
        if k=='bico': return P(f'M284 330 C286 {320-tu*.6} 298 {322-tu*.4} 300 326 C302 {322-tu*.4} 314 {320-tu*.6} 316 330 C318 {340+tl*.7} 282 {340+tl*.7} 284 330Z',cor,3.5)+E(300,331,7,4.5,esc)
        w=20*fw
        return F(f'M{300-w} 332 C{300-w*.5} {328-tu} 296 {326-tu*.7} 300 {330-tu*.4} C304 {326-tu*.7} {300+w*.5} {328-tu} {300+w} 332 C{300+w*.6} {336+tl} {300-w*.6} {336+tl} {300-w} 332Z',cor)+T(f'M{300-w} 332 H{300+w}',esc,4)
    hw,yc,ym,ab,dentes,ling,assim=EXPR[k]; w=hw*fw; x0,x1=300-w,300+w
    y0,y1=yc+assim*.5,yc-assim*.5; s=''
    if ab:
        base=ym+ab
        interior=f'M{x0} {y0} C{300-w*.5} {ym} {300+w*.5} {ym} {x1} {y1} C{300+w*.78} {base+4} {300-w*.78} {base+4} {x0} {y0}Z'
        uid=f'bc{int(w)}{int(ab)}{int(tu)}{int(tl)}'
        s+=F(interior,'#6E2A20')+f'<clipPath id="{uid}"><path d="{interior}"/></clipPath><g clip-path="url(#{uid})">'
        if dentes==2:
            s+=F(f'M{x0} {yc-6} H{x1} V{base+8} H{x0}Z','#FFF8EE')+T(f'M{x0} {yc} C{300-w*.4} {ym+ab*.62} {300+w*.4} {ym+ab*.62} {x1} {yc}','#B9A79A',3)
        elif dentes:
            s+=F(f'M{x0} {yc-8} H{x1} V{ym+min(14,ab*.45)+4} C{300+w*.4} {ym+min(14,ab*.45)+9} {300-w*.4} {ym+min(14,ab*.45)+9} {x0} {ym+min(14,ab*.45)+4}Z','#FFF8EE')
        if ling: s+=E(300,base+4,w*.6,ab*.34,'#D4706A')
        s+='</g>'
        s+=F(f'M{x0-2} {y0} C{300-w*.6} {ym-tu*1.3} 292 {ym-tu*1.35} 300 {ym-tu*.55} C308 {ym-tu*1.35} {300+w*.6} {ym-tu*1.3} {x1+2} {y1} C{300+w*.5} {ym+1} {300-w*.5} {ym+1} {x0-2} {y0}Z',cor)
        s+=F(f'M{x0} {y0} C{300-w*.78} {base+4} {300+w*.78} {base+4} {x1} {y1} C{300+w*.7} {base+4+tl*1.25} {300-w*.7} {base+4+tl*1.25} {x0} {y0}Z',claro)
        s+=T(interior,esc,3.2)
    else:
        meio=ym+(ym-yc)*.35
        s+=F(f'M{x0} {y0} C{300-w*.62} {meio-tu*1.5} 290 {meio-tu*1.55} 300 {meio-tu*.62} C310 {meio-tu*1.55} {300+w*.62} {meio-tu*1.5} {x1} {y1} C{300+w*.5} {meio+2} {300-w*.5} {meio+2} {x0} {y0}Z',cor)
        s+=F(f'M{x0+2} {y0+1} C{300-w*.5} {meio+2} {300+w*.5} {meio+2} {x1-2} {y1+1} C{300+w*.62} {meio+tl*1.5} {300-w*.62} {meio+tl*1.5} {x0+2} {y0+1}Z',claro)
        s+=T(f'M{x0} {y0} C{300-w*.5} {meio+2} {300+w*.5} {meio+2} {x1} {y1}',esc,4)
        if tl>12: s+=E(300+w*.2,meio+tl*.66,w*.2,tl*.14,'#FFFFFF',0,.4)
    if k in ('sorriso','largo','meio','riso','aberto','cerrado'):
        r=f'M{x1+4} {y1-8} q4 8 -3 15'
        if k!='meio': r+=f' M{x0-4} {y0-8} q-4 8 3 15'
        s+=T(r,pk['s'],3.2)
    return s

# ===================== narizes =====================
NARIZ_NOMES={'natural':'Natural','fino':'Fino','largo':'Largo','muito_largo':'Bem largo','alto':'Alto','grande':'Grande','comprido':'Comprido','pequeno':'Pequeno',
    'arrebitado':'Arrebitado','aquilino':'Aquilino','achatado':'Amassado','quebrado':'Quebrado (torto)','redondo':'Redondo','batata':'Batatinha','marcado':'Marcado'}
def nariz(k,pk):
    """None = desenho antigo (natural, fino, largo: aprovados)"""
    s=mix(pk['s'],'#4A2010',.18); sb=pk['s']; l=pk['l']
    if k=='muito_largo': return F('M286 262 C280 280 258 284 262 298 C272 308 328 308 338 298 C342 284 320 280 314 262 C308 284 292 284 286 262Z',sb,.55)+T('M286 250 C286 272 260 280 262 294 C264 306 280 302 286 298 C292 306 308 306 314 298 C320 302 336 306 338 294 C340 280 314 272 314 250',s,4.5)+E(277,295,7,4,'#6E3418',0,.75)+E(323,295,7,4,'#6E3418',0,.75)+E(300,281,13,9,l,0,.8)
    if k=='alto': return F('M292 214 C292 250 286 278 284 290 L294 290 C300 262 300 232 300 214Z',sb,.7)+T('M290 214 C292 250 288 272 280 286 C280 298 292 298 296 294 C300 299 308 298 314 292 M310 214 C308 250 312 272 320 286 C320 292 317 294 313 293',s,4)+F('M302 220 C302 248 303 270 305 282 C310 270 308 244 306 220Z',l,.9)
    if k=='grande': return F('M290 232 C290 262 262 282 270 298 C282 312 318 312 330 298 C338 282 312 268 310 232 C312 268 326 280 322 290 C308 302 292 302 278 290 C282 276 296 262 290 232Z',sb,.75)+T('M290 234 C292 264 268 276 268 292 C270 304 284 304 289 300 C294 308 308 308 313 300 C320 304 332 302 332 290 C332 276 310 266 310 234',s,4.5)+E(303,282,11,12,l,0,.9)
    if k=='arrebitado': return F('M292 236 C292 252 289 264 286 270 L294 270 C298 258 298 244 296 236Z',sb,.6)+T('M296 236 C295 256 286 266 284 272 C280 284 292 286 300 282 C308 286 320 284 316 272 C314 268 310 264 308 260',s,4)+E(292,277,4.5,4,'#6E3418',0,.85)+E(308,277,4.5,4,'#6E3418',0,.85)+E(300,265,7,6,l,0,.95)
    if k=='aquilino': return F('M294 228 C316 244 322 270 312 294 C308 298 302 298 298 297 C312 282 308 258 294 228Z',sb,.8)+T('M292 226 C308 236 320 254 319 272 C318 288 310 300 296 296 C292 293 289 290 287 288 M287 288 C284 290 282 286 283 282',s,4.5)+T('M303 243 C310 250 313 258 313 266',l,4)
    if k=='achatado': return F('M270 282 C274 270 326 270 330 282 C334 296 266 296 270 282Z',sb,.45)+T('M292 250 C292 262 284 268 276 274 C262 284 268 298 282 294 C290 290 292 290 300 292 C308 290 310 290 318 294 C332 298 338 284 324 274 C316 268 308 262 308 250',s,4.5)+E(281,291,6,3,'#6E3418',0,.75)+E(319,291,6,3,'#6E3418',0,.75)+E(300,276,15,7,l,0,.85)
    if k=='quebrado': return F('M292 230 C300 240 314 250 310 258 C304 266 300 276 306 290 L314 288 C310 276 312 268 318 260 C322 250 306 240 300 230Z',sb,.7)+T('M293 228 C296 240 312 248 311 256 C308 264 298 272 300 284 C302 296 292 300 284 294 C288 298 296 298 302 296 C308 300 318 296 317 288',s,4.5)+T('M300 234 q4 6 10 10',l,4)
    if k=='redondo': return F('M282 290 C290 306 310 306 318 290Z',sb,.5)+T('M295 246 C295 262 292 270 289 274',s,3.5)+f'<circle cx="300" cy="288" r="15" fill="{pk["b"]}" stroke="{s}" stroke-width="4"/>'+E(295,282,5,5,l,0,.95)
    if k=='batata': return T('M296 244 C296 258 294 264 290 270',s,3.5)+F('M284 272 C292 262 310 262 318 272 C334 276 334 300 316 300 C308 308 292 308 284 300 C266 300 266 276 284 272Z',mix(pk['b'],pk['l'],.35))+T('M290 268 C268 272 264 300 286 300 C292 308 308 308 314 300 C336 300 332 272 310 268',s,4)+E(297,280,9,8,l,0,.95)
    if k=='pequeno': return T('M293 284 C296 290 304 290 307 284',s,4)+E(300,279,4,5,l,0,.8)
    if k=='comprido': return F('M296 224 C294 260 290 290 286 304 L298 302 C304 270 302 244 302 224Z',sb,.65)+T('M296 224 C296 262 290 290 285 302 C290 312 302 308 308 312 C312 310 316 306 315 302',s,4)+T('M305 232 V288',l,4)
    if k=='marcado': return F('M286 234 C290 262 286 278 278 290 C286 300 294 296 300 300 C292 282 294 258 286 234Z',sb,.6)+T('M288 232 C292 262 288 278 280 288 C282 302 294 296 300 302 C306 296 318 302 320 288 C312 278 308 262 312 232',s,3.6)+E(300,280,7,12,l,0,.9)
    return None
ESTRABISMO={'':'Não','esquerdo':'Olho esquerdo','direito':'Olho direito','dentro':'Os dois para dentro','fora':'Um para fora'}
def desvio(k,lado,iris):
    q=iris*.62
    if k=='esquerdo' and lado<0: return q
    if k=='direito' and lado>0: return -q
    if k=='dentro': return -lado*q*.75
    if k=='fora' and lado>0: return q
    return 0

# ===================== oculos =====================
OCULOS={'':'Sem óculos','redondo':'Redondo','quadrado':'Quadrado','retangular':'Retangular','gatinho':'Gatinho','aviador':'Aviador','leitura':'Meia-lua (leitura)','grosso':'Armação grossa','fino':'Armação fina','sem_aro':'Sem aro'}
COR_OCULOS={'preto':'#2A1A14','tartaruga':'#8A4A1E','dourado':'#D2A23E','prata':'#8D97A4','vinho':'#8B2318','azul':'#2F5A9A','rosa':'#C85A78'}
def oculos(k,cor,escuro,ex,ey):
    """lentes centradas nos olhos (ex = x do olho esquerdo); nunca tapam: lente clara quase transparente"""
    if not k: return ''
    c=COR_OCULOS[cor]; s=''
    esp={'grosso':10,'fino':3,'sem_aro':2.2,'aviador':4,'leitura':5}.get(k,6)
    for m,x in ((-1,ex),(1,600-ex)):
        cy=ey
        if k=='redondo': d=f'M{x-35} {cy} a35 34 0 1 0 70 0 a35 34 0 1 0 -70 0'
        elif k in ('quadrado','grosso'): d=f'M{x-35} {cy-25} q0-6 6-6 h58 q6 0 6 6 v40 q0 15-15 15 h-40 q-15 0-15-15Z'
        elif k=='retangular': d=f'M{x-38} {cy-19} q0-5 5-5 h66 q5 0 5 5 v32 q0 9-9 9 h-58 q-9 0-9-9Z'
        elif k=='gatinho': d=f'M{x+m*46} {cy-34} C{x+m*44} {cy+6} {x+m*34} {cy+28} {x} {cy+28} C{x-m*30} {cy+28} {x-m*36} {cy+10} {x-m*34} {cy-16} C{x-m*6} {cy-30} {x+m*22} {cy-22} {x+m*46} {cy-34}Z'
        elif k=='aviador': d=f'M{x-m*34} {cy-24} C{x-m*6} {cy-32} {x+m*30} {cy-30} {x+m*38} {cy-20} C{x+m*42} {cy+14} {x+m*20} {cy+38} {x-m*2} {cy+36} C{x-m*26} {cy+34} {x-m*36} {cy+4} {x-m*34} {cy-24}Z'
        elif k=='leitura': d=f'M{x-34} {cy+14} H{x+34} C{x+32} {cy+50} {x-32} {cy+50} {x-34} {cy+14}Z'
        else: d=f'M{x-35} {cy-4} a35 29 0 1 0 70 0 a35 29 0 1 0 -70 0'
        if escuro and k!='leitura': s+=F(d,'#14181F',.86)+T(f'M{x-22} {cy-8} q10-14 26-14','#FFFFFF',5,.4)
        else: s+=F(d,'#BFE3F2',.14)+T(f'M{x-22} {cy+(24 if k=="leitura" else -8)} q6-10 18-12','#FFFFFF',3.5,.6)
        s+=T(d,c if k!='sem_aro' else mix(c,'#FFFFFF',.35),esp)
        if k=='aviador': pass
        yh=cy+14 if k=='leitura' else cy-8
        s+=T(f'M{x+m*(36 if k!="gatinho" else 44)} {yh if k!="gatinho" else cy-30} L{300+m*102} {cy-10}',c,max(4,esp*.7))
    yp=ey+14 if k=='leitura' else ey-8
    s+=T(f'M{ex+34} {yp} Q300 {yp-12} {600-ex-34} {yp}',c,max(3.5,esp*.75))
    if k=='aviador': s+=T(f'M{ex+28} {ey-27} H{600-ex-28}',c,4)
    return s

# ===================== idade =====================
IDADES={'jovem':'Jovem','adulto':'Adulto','idoso':'Idoso'}
def rugas(pk,q):
    s=mix(pk['s'],'#5A2A14',.15)
    r=T('M260 156 q40-9 80 0 M270 171 q30-6 60 0',s,3,.75)
    r+=T('M220 240 l-12-5 M220 250 l-13 1 M221 259 l-11 7 M380 240 l12-5 M380 250 l13 1 M379 259 l11 7',s,2.8,.8)
    r+=T('M238 265 q17 11 36 3 M362 265 q-17 11-36 3',s,2.8,.65)
    r+=T('M270 294 q-15 14-14 36 M330 294 q15 14 14 36',s,3.2,.7)
    r+=T(f'M290 {min(q-12,368)} q10 4 20 0',s,2.8,.5)
    return r

# ===================== braco da continencia =====================
def braco_sauda(m,dx,dy,corpo,fem,pk,cor,sombra,manga,punho):
    """braco levantado num contorno so: ombro sai do pescoco, cotovelo para fora, antebraco sobe ate a testa"""
    om,bi,co,an,pu=BRACO[corpo]
    if fem: om,bi,co,an,pu=om*.8,bi*.78,co*.82,an*.8,min(pu,40)*.95
    tx=abs(72*k_de(corpo,470,fem)-10)+20
    X=lambda d:300+m*d
    ex,ey=tx+106+dx*.3,526; W=(X(138),262+dy); E_=(X(ex),ey)
    hb=bi*.52
    def cima(ate=1.0):
        fx=tx+(ex-tx)*ate
        topo=f'M{X(30)} 421 C{X(tx*.7)} 423 {X(tx-4)} 422 {X(tx+18)} 438 C{X(tx+42)} 455 {X(fx-26)} {ey-hb-10} {X(fx)} {ey-hb*.96}'
        if ate>=1: d=topo+f' C{X(ex+co*.72)} {ey-co*.56} {X(ex+co*.66)} {ey+co*.6} {X(ex-4)} {ey+co*.56}'
        else: d=topo+f' L{X(fx-3)} {ey+hb*.86}'
        d+=f' C{X(tx+(ex-tx)*.55)} {ey+hb*.72} {X(tx+10)} {ey+hb*.2} {X(tx-20)} {ey+hb*.5}'
        return d, d+f' Q{X(tx-34)} 466 {X(30)} 447Z'
    ante=_seg(E_,W,co,an,pu,.34)
    s=_juntos([cima(),(ante,ante)],pk['b'])
    if manga=='curta':
        s+=_juntos([cima(.62)],cor)
    else:
        fim=_lerp(E_,W,.80 if manga=='longa' else .38)
        wf=(co+(pu-co)*.80) if manga=='longa' else an*1.04
        sl=_seg(E_,fim,co,max(an*(.98 if manga=='longa' else 1.0),co),wf,.4)
        s+=_juntos([cima(),(sl,sl)],cor)
        ux,uy=_u(E_,W); nx,ny=-uy,ux
        a=(fim[0]+nx*wf*.53,fim[1]+ny*wf*.53); b=(fim[0]-nx*wf*.53,fim[1]-ny*wf*.53)
        s+=T(f'M{_pt(a)} L{_pt(b)}',L,19)+T(f'M{_pt(a)} L{_pt(b)}',punho,11)
    s+=T(f'M{X(tx+24)} {ey+hb*.62} Q{X(ex-44)} {ey+hb*.66} {X(ex-8)} {ey+co*.28}',sombra if manga!='curta' else pk['s'],max(6,bi*.13),.7)
    if corpo=='musculoso':
        op=.6 if not fem else .38
        s+=T(f'M{X(tx+34)} 440 Q{X(tx+44)} {ey-8} {X(tx+12)} {ey+8}',L,3.4,op)+T(f'M{X(tx+52)} {ey-hb*.2} Q{X(ex-46)} {ey-hb*.8} {X(ex-22)} {ey-hb*.2}',L,3.4,op)
    return s,W
