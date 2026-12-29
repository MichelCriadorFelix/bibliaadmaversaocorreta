# v3: silhuetas, bracos, cadeira de rodas, boca, nariz, trancas, grisalho, oculos, idade
import math, re
from d import L,P,F,T,E

def mix(a,b,f):
    A=[int(a[i:i+2],16) for i in (1,3,5)]; B=[int(b[i:i+2],16) for i in (1,3,5)]
    return '#'+''.join('%02X'%round(x+(y-x)*f) for x,y in zip(A,B))

# ===================== silhuetas =====================
_Y=(430,490,570,650,800,1040)
K_M={'magro':(.84,.80,.68,.74,.78,.84),'medio':(1,)*6,'gordinho':(1.08,1.28,1.74,1.58,1.32,1.28),
     'forte':(1.26,1.28,1.34,1.26,1.20,1.22),'musculoso':(1.52,1.46,.84,.94,1.12,1.18)}
K_F={'magro':(.85,.82,.68,.82,.80,.85),'medio':(1,)*6,'gordinho':(1.06,1.22,1.60,1.64,1.34,1.22),
     'forte':(1.16,1.20,1.24,1.24,1.16,1.12),'musculoso':(1.34,1.28,.82,1.02,1.12,1.14)}
def k_de(corpo,y,fem=False):
    ks=(K_F if fem else K_M)[corpo]
    if y<=_Y[0]: return ks[0]
    for i in range(1,len(_Y)):
        if y<=_Y[i]:
            t=(y-_Y[i-1])/(_Y[i]-_Y[i-1]); return ks[i-1]+(ks[i]-ks[i-1])*t
    return ks[-1]
CABECA_SX={'magro':.95,'medio':1,'gordinho':1.10,'forte':1.04,'musculoso':1.04}
PESCOCO={'magro':.84,'medio':1,'gordinho':1.42,'forte':1.34,'musculoso':1.48}
# pernas: (coxa, joelho, tornozelo, meio-afastamento)
PERNA={'magro':(42,32,29,34),'medio':(58,46,40,44),'gordinho':(98,74,52,55),'forte':(78,58,45,46),'musculoso':(82,56,43,43)}
def inv(corpo,fem,X,y): return 300+(X-300)/k_de(corpo,y,fem)
def _f(corpo,fem,X,y): return f'{inv(corpo,fem,X,y):.1f} {y:.0f}'

def calca(estilo,cor,sombra,dobra,corpo,pele='#C98A5E'):
    """calca desenhada ja na silhueta final (compensa a deformacao); cada estilo tem silhueta propria"""
    ct,cj,ca,af=PERNA[corpo]
    fx={'social':(1,1,1.06),'slim':(.84,.72,.66),'jeans':(.97,.93,.98),'sarja':(1,.9,.84),'cargo':(1.06,1.14,.96),'larga':(1.1,1.34,1.9),'moletom':(1.06,1.26,.72)}[estilo]
    ct,cj,ca=ct*fx[0],cj*fx[1],ca*fx[2]
    q=lambda X,y:_f(corpo,False,X,y)
    base={'slim':1026,'moletom':1036,'sarja':1042,'larga':1064}.get(estilo,1054)
    hip=max(72*k_de(corpo,648), af+ct/2)
    r=''
    if base<1050:
        for m in (-1,1):
            c=300+m*af; w=max(ca*.68,18)
            r+=P(f'M{q(c-w/2,base-18)} L{q(c+w/2,base-18)} L{q(c+w/2,1062)} L{q(c-w/2,1062)}Z','#EAE4D7' if estilo=='moletom' else pele,3.5)
    def perna(m):
        c=300+m*af
        return (q(300+m*hip,632),q(300+m*(hip+4),700),q(c+m*ct/2,740),q(c+m*cj/2,880),q(c+m*ca/2,base),q(c-m*ca/2,base),q(c-m*cj/2,880))
    a=perna(-1); b=perna(1)
    d=(f'M{a[0]} C{a[1]} {a[2]} {a[3]} L{a[4]} L{a[5]} L{a[6]} L{q(300,750)} '
       f'L{b[6]} L{b[5]} L{b[4]} L{b[3]} C{b[2]} {b[1]} {b[0]} C{q(340,646)} {q(260,646)} {a[0]}Z')
    r+=P(d,cor,3.0)
    for m in (-1,1):
        c=300+m*af
        r+=F(f'M{q(c+m*ct*.42,750)} L{q(c+m*cj*.44,880)} L{q(c+m*ca*.44,base-6)} L{q(c+m*ca*.14,base-6)} C{q(c+m*cj*.08,920)} {q(c+m*ct*.10,830)} {q(c+m*ct*.18,742)}Z',sombra,.70)
        if estilo=='social':
            r+=T(f'M{q(c,754)} L{q(c,880)} L{q(c,1036)}',dobra,2.8,.75)+T(f'M{q(c+3,758)} L{q(c+3,1036)}','#FFFFFF',1.6,.18)
            r+=T(f'M{q(c-ca*.42,1036)} Q{q(c,1028)} {q(c+ca*.22,1040)}',sombra,2.4)
        if estilo=='slim':
            r+=T(f'M{q(c-m*cj*.28,872)} Q{q(c,879)} {q(c+m*cj*.2,884)} M{q(c-ca*.36,base-22)} Q{q(c,base-16)} {q(c+ca*.28,base-16)}',sombra,2.3,.68)
            r+=T(f'M{q(c-m*ct*.30,762)} L{q(c-m*cj*.24,866)}','#FFFFFF',3.2,.16)
        if estilo=='jeans':
            lav=mix(cor,'#DCEBFF',.34)
            r+=F(f'M{q(c-ct*.24,742)} C{q(c-ct*.34,804)} {q(c-cj*.32,866)} {q(c,892)} C{q(c+cj*.32,866)} {q(c+ct*.34,804)} {q(c+ct*.24,742)}Z',lav,.36)
            r+=T(f'M{q(c+m*ct*.36,668)} C{q(c+m*8,712)} {q(c-m*12,704)} {q(c-m*ct*.34,676)}','#D89B38',2.5,.85)+E(float(q(c+m*ct*.32,680).split()[0]),680,3.5,3.5,'#E5B24C',1.5)
            r+=T(f'M{q(c+m*ct*.42,718)} L{q(c+m*cj*.36,880)} L{q(c+m*ca*.36,1024)}','#D89B38',2.0,.65)
            r+=T(f'M{q(c-m*cj*.28,864)} Q{q(c-m*cj*.05,871)} {q(c+m*cj*.12,873)} M{q(c-m*cj*.26,886)} Q{q(c-m*cj*.05,891)} {q(c+m*cj*.04,893)}',lav,2.4,.75)
            r+=P(f'M{q(c-ca*.56,1024)} L{q(c+ca*.56,1024)} L{q(c+ca*.55,1054)} L{q(c-ca*.55,1054)}Z',mix(cor,'#DCEBFF',.42),2.6)+T(f'M{q(c-ca*.46,1033)} L{q(c+ca*.46,1033)}','#D89B38',1.8)
        if estilo=='sarja':
            r+=T(f'M{q(c+m*ct*.04,656)} L{q(c+m*ct*.44,724)}',sombra,3.0)+T(f'M{q(c+m*ct*.08,654)} L{q(c+m*ct*.46,718)}',dobra,1.8)
            r+=P(f'M{q(c-ca*.56,base-16)} L{q(c+ca*.56,base-16)} L{q(c+ca*.55,base+2)} L{q(c-ca*.55,base+2)}Z',dobra,2.4)
        if estilo=='cargo':
            x0,x1=c+m*ct*.04,c+m*(cj*.48+14)
            r+=P(f'M{q(x0,792)} L{q(x1,798)} Q{q(x1+m*4,840)} {q(x1-m*5,878)} L{q(x0+m*2,870)}Z',cor,2.7)
            r+=P(f'M{q(x0-m*2,778)} L{q(x1+m*3,784)} L{q(x1+m*2,808)} L{q((x0+x1)/2,818)} L{q(x0-m*2,802)}Z',sombra,2.5)
            r+=E(float(q((x0+x1)/2,804).split()[0]),804,4.0,4.0,'#D9C48A',1.6)
            r+=T(f'M{q(c-ca*.48,1028)} L{q(c+ca*.48,1028)}',L,5.8)+T(f'M{q(c-ca*.48,1028)} L{q(c+ca*.48,1028)}','#D9C48A',2.6)
        if estilo=='larga':
            r+=T(f'M{q(c-ct*.12,754)} L{q(c-ca*.20,1054)} M{q(c+ct*.12,754)} L{q(c+ca*.20,1054)}',dobra,2.8,.75)
        if estilo=='moletom':
            r+=T(f'M{q(c+m*ct*.36,660)} L{q(c+m*cj*.4,880)} L{q(c+m*ca*.44,1000)}','#F4EFE4',5.2)
            r+=T(f'M{q(c-cj*.36,990)} q10 14 0 24',sombra,2.4,.65)
            r+=P(f'M{q(c-ca*.52,1008)} L{q(c+ca*.52,1008)} L{q(c+ca*.48,base+6)} L{q(c-ca*.48,base+6)}Z',sombra,2.6)
            r+=T(f'M{q(c-ca*.26,1012)} v22 M{q(c,1012)} v24 M{q(c+ca*.26,1012)} v22',L,1.6,.48)
    if estilo=='moletom': r+=T(f'M{q(288,646)} l-5 58 M{q(312,646)} l4 52','#F4EFE4',4.0)+E(300,646,6.5,4.5,sombra,1.8)
    return r+T(f'M{q(300,664)} L{q(300,750)}',sombra,2.6,.78)

def pernas_nuas(pk,corpo,fem,y0):
    ct,cj,ca,af=PERNA[corpo]; b=pk['b']
    if fem: ct,cj,ca=ct*.82,cj*.78,ca*.7
    else: cj*=.92; ca*=.74
    q=lambda X,y:_f(corpo,fem,X,y); r=''
    for m in (-1,1):
        c=300+m*af*(.82 if fem else 1)
        barr=cj*(1.28 if corpo in('forte','musculoso') else 1.07); ym=y0+(1060-y0)*.34
        r+=P(f'M{q(c-cj/2,y0)} C{q(c-barr/2-2,ym)} {q(c-ca/2,1010)} {q(c-ca/2,1060)} L{q(c+ca/2,1060)} C{q(c+ca/2,1010)} {q(c+barr/2+2,ym)} {q(c+cj/2,y0)}Z',b,2.8)
        r+=F(f'M{q(c+m*cj*.34,y0+8)} C{q(c+m*barr*.44,ym)} {q(c+m*ca*.36,1000)} {q(c+m*ca*.36,1054)} L{q(c+m*ca*.08,1054)} C{q(c+m*ca*.2,990)} {q(c+m*cj*.14,ym)} {q(c+m*cj*.1,y0+8)}Z',pk['s'],.52)
        if y0<900:
            yk=y0+32
            r+=T(f'M{q(c-cj*.18,yk)} Q{q(c,yk+8)} {q(c+cj*.16,yk)}',pk['s'],2.2,.52)
        r+=T(f'M{q(c-m*cj*.16,ym-6)} L{q(c-m*ca*.12,1022)}',pk['l'],3.5,.28)
        if corpo=='musculoso' and not fem: r+=T(f'M{q(c-m*cj*.2,ym-22)} C{q(c-m*barr*.34,ym+10)} {q(c-m*4,ym+34)} {q(c-m*3,ym+52)}',pk['s'],3.0,.72)
    return r

def detalhes_corpo(corpo,fem):
    """modelagem sutil do tronco (gordinho / forte / musculoso) por cima da roupa sem tracos duros artificiais"""
    r=''
    if corpo=='gordinho':
        rx=72*k_de(corpo,590,fem)*.84; q=12 if fem else 0
        # sombra suave da dobra inferior da blusa / cintura em vez de linha preta dura no meio da camisa
        r+=F(f'M{300-rx} {586+q} C{300-rx*.68} {648+q} {300+rx*.68} {648+q} {300+rx} {586+q} C{300+rx*.66} {624+q} {300-rx*.66} {624+q} {300-rx} {586+q}Z','#000',.13)
        r+=T(f'M{300-rx*.72} {604+q} Q300 {634+q} {300+rx*.72} {604+q}','#000',3,.18)
    if corpo=='forte' and not fem:
        rx=72*k_de(corpo,505)*.64
        r+=T(f'M{300-rx} 538 q{rx*.48} 14 {rx-16} 2 M{300+rx} 538 q{-rx*.48} 14 {-rx+16} 2','#000',3.5,.18)
    if corpo=='musculoso' and not fem:
        rx=72*k_de(corpo,505)*.68
        r+=F(f'M{300-rx} 504 C{300-rx} 538 272 544 300 528 C328 544 {300+rx} 538 {300+rx} 504 C{300+rx*.8} 526 326 530 300 516 C274 530 {300-rx*.8} 526 {300-rx} 504Z','#000',.13)
        r+=T(f'M{300-rx*.95} 506 C{300-rx*.92} 538 272 542 300 528 C328 542 {300+rx*.92} 538 {300+rx*.95} 506','#000',3.4,.22)+T('M300 494 V526','#000',2.8,.16)
        r+=T(f'M{300-rx*.9} 562 Q{300-rx*.62} 598 {300-rx*.58} 636 M{300+rx*.9} 562 Q{300+rx*.62} 598 {300+rx*.58} 636','#000',3.0,.15)
        r+=T('M300 554 V616 M280 572 q10 4 17 1 M303 573 q8 3 17-1 M282 598 q9 4 15 1 M303 599 q8 3 15-1','#000',3.0,.15)
    return r

def trapezio(cor,corpo,fem):
    if corpo!='musculoso' or fem: return ''
    r=''
    for m in (-1,1):
        X=lambda x:300+m*x
        r+=F(f'M{X(28)} 400 C{X(40)} 428 {X(68)} 432 {X(102)} 446 L{X(62)} 468 L{X(28)} 448Z',cor)+T(f'M{X(36)} 404 C{X(44)} 428 {X(68)} 432 {X(102)} 446',L,4)
    return r

# ===================== bracos parametricos =====================
BRACO={'magro':(54,44,34,38,28),'medio':(60,50,38,44,30),'gordinho':(86,82,62,62,38),'forte':(88,76,56,62,38),'musculoso':(98,94,46,72,34)}
def _u(a,b):
    dx,dy=b[0]-a[0],b[1]-a[1]; n=math.hypot(dx,dy) or 1; return dx/n,dy/n
def _lerp(a,b,t): return (a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t)
def _pt(p): return f'{p[0]:.1f} {p[1]:.1f}'
def _mais(p,v,q): return (p[0]+v[0]*q,p[1]+v[1]*q)
def _seg(a,b,wa,wm,wb,tm=.42):
    ux,uy=_u(a,b); nx,ny=-uy,ux; m=_lerp(a,b,tm)
    o=lambda p,w: (p[0]+nx*w/2,p[1]+ny*w/2)
    mm=wm*1.16-(wa+wb)*.08
    return (f'M{_pt(o(a,wa))} Q{_pt(o(m,mm))} {_pt(o(b,wb))} '
            f'C{_pt((o(b,wb)[0]+ux*wb*.55,o(b,wb)[1]+uy*wb*.55))} {_pt((o(b,-wb)[0]+ux*wb*.55,o(b,-wb)[1]+uy*wb*.55))} {_pt(o(b,-wb))} '
            f'Q{_pt(o(m,-mm))} {_pt(o(a,-wa))} '
            f'C{_pt((o(a,-wa)[0]-ux*wa*.55,o(a,-wa)[1]-uy*wa*.55))} {_pt((o(a,wa)[0]-ux*wa*.55,o(a,wa)[1]-uy*wa*.55))} {_pt(o(a,wa))}Z')
def _braco_sup(S,E_,m,om,bi,co,corpo,fim=1.0):
    u=_u(S,E_); n=(m*u[1],-m*u[0]); d=math.hypot(E_[0]-S[0],E_[1]-S[1])
    tx=abs(S[0]-300)+18
    nx0=max(46,tx-24)
    N=(300+m*nx0,434)
    topo=_mais(_mais(S,u,-om*.02),n,om*.46)
    delta=_mais(_lerp(S,E_,.26),n,om*.52)
    cint=_mais(_lerp(S,E_,.46),n,bi*(.40 if corpo=='musculoso' else .48))
    axila=_mais(_lerp(S,E_,.30),n,-bi*.44)
    d1=f'M{_pt(N)} C{_pt((300+m*(nx0+(tx-nx0)*.48),436))} {_pt((300+m*(tx+2),444))} {_pt(topo)} C{_pt(_mais(topo,u,om*.16))} {_pt(_mais(delta,u,-d*.08))} {_pt(delta)}'
    if fim>=1:
        fo=_mais(E_,n,co*.48); fi=_mais(E_,n,-co*.48)
        meio=_mais(_lerp(S,E_,.68),n,bi*(.58 if corpo=='musculoso' else .50))
        d2=f' C{_pt(_mais(delta,u,d*.08))} {_pt(_mais(cint,u,-d*.06))} {_pt(cint)} Q{_pt(meio)} {_pt(fo)}'
        d3=f' C{_pt(_mais(fo,u,co*.55))} {_pt(_mais(fi,u,co*.55))} {_pt(fi)} Q{_pt(_mais(_lerp(S,E_,.62),n,-bi*.52))} {_pt(axila)}'
    else:
        P_=_lerp(S,E_,fim); w=bi*1.04
        po=_mais(P_,n,w*.52); pi=_mais(P_,n,-w*.50)
        d2=f' C{_pt(_mais(delta,u,d*.10))} {_pt(_mais(po,u,-d*.06))} {_pt(po)}'
        d3=f' Q{_pt(_mais(P_,u,w*.12))} {_pt(pi)} L{_pt(axila)}'
    aberto=d1+d2+d3
    return aberto, aberto+f' Q{_pt((S[0]-m*om*.12,S[1]+2))} {_pt((N[0],N[1]+22))} L{_pt(N)}Z'
def _juntos(partes,cor,w=5.6):
    return (''.join(f'<path d="{c}" fill="none" stroke="{L}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"/>' for c,_ in partes)
            +''.join(F(f,cor) for _,f in partes))
def braco(S,E_,W,corpo,fem,pk,cor,sombra,manga,punho,m=None):
    """manga: 'longa' | 'media' | 'curta'"""
    om,bi,co,an,pu=BRACO[corpo]
    if fem:
        om,bi,co,an,pu=om*.82,bi*.78,co*.82,an*.8,min(pu,32)*.92
        if corpo=='musculoso': bi*=1.04; co*=.94
    if m is None: m=-1 if S[0]<300 else 1
    ante=_seg(E_,W,co,an,pu,.36)
    s=_juntos([_braco_sup(S,E_,m,om,bi,co,corpo),(ante,ante)],pk['b'])
    s+=T(f'M{_pt(_lerp(E_,W,.14))} L{_pt(_lerp(E_,W,.64))}',pk['s'],max(4,an*.11),.28)
    u=_u(S,E_); n=(m*u[1],-m*u[0])
    def em(t,q): return _mais(_lerp(S,E_,t),n,q)
    if manga=='curta':
        s+=_juntos([_braco_sup(S,E_,m,om,bi,co,corpo,.54)],cor)
        # dobra da bainha da manga curta + sombra no braço logo abaixo
        s+=T(f'M{_pt(em(.49,bi*.51))} Q{_pt(em(.55,0))} {_pt(em(.49,-bi*.47))}',L,2.4,.45)
        s+=T(f'M{_pt(em(.56,bi*.44))} Q{_pt(em(.61,0))} {_pt(em(.56,-bi*.42))}',pk['s'],4.8,.52)
    else:
        fim=_lerp(E_,W,.82 if manga=='longa' else .44)
        wf=(co+(pu*1.12-co)*.82) if manga=='longa' else max(an*1.04,co*1.08)
        sl=_seg(E_,fim,co,max(an*(.95 if manga=='longa' else 1.04),co),wf,.4 if manga=='longa' else .5)
        s+=_juntos([_braco_sup(S,E_,m,om,bi,co,corpo),(sl,sl)],cor)
        ux,uy=_u(E_,W); nx,ny=-uy,ux
        a=(fim[0]+nx*wf*.52,fim[1]+ny*wf*.52); b=(fim[0]-nx*wf*.52,fim[1]-ny*wf*.52)
        s+=T(f'M{_pt(a)} L{_pt(b)}',L,11.5)+T(f'M{_pt(a)} L{_pt(b)}',punho,7.2)+T(f'M{_pt(a)} L{_pt(b)}','#FFFFFF',1.4,.22)
    s+=T(f'M{_pt(em(.62 if manga=="curta" else .28,-bi*.28))} Q{_pt(em(.76,-bi*.38))} {_pt(em(.92,-co*.26))}',pk['s'] if manga=='curta' else sombra,max(4.5,bi*.11),.58)
    if manga=='curta':
        s+=T(f'M{_pt(em(.18,om*.22))} Q{_pt(em(.34,bi*.22))} {_pt(em(.46,bi*.18))}','#FFFFFF',max(4,bi*.08),.18)
        s+=T(f'M{_pt(em(.60,bi*.18))} Q{_pt(em(.78,bi*.14))} {_pt(em(.94,co*.16))}',pk['l'],max(4,bi*.09),.42)
        s+=T(f'M{_pt(_lerp(E_,W,.18))} L{_pt(_lerp(E_,W,.62))}',pk['l'],max(3.5,an*.08),.34)
    else:
        s+=T(f'M{_pt(em(.18,om*.22))} Q{_pt(em(.44,bi*.25))} {_pt(em(.70,bi*.22))}','#FFFFFF',max(4,bi*.09),.16)
    # dobra sutil do cotovelo em mangas justas/curtas
    if manga!='media':
        s+=T(f'M{_pt(_lerp(S,E_,.95))} Q{_pt(_mais(E_,n,-co*.12))} {_pt(_lerp(E_,W,.08))}',pk['s'] if manga=='curta' else sombra,2.4,.35)
    if corpo=='musculoso':
        op_s=.45 if not fem else .28
        cor_d=sombra if manga!='curta' else pk['s']
        cor_l='#FFFFFF' if manga!='curta' else pk['l']
        s+=T(f'M{_pt(em(.20,om*.42))} Q{_pt(em(.48,om*.08))} {_pt(em(.34,-om*.28))}',sombra,3.8,op_s)
        if manga=='curta':
            s+=F(f'M{_pt(em(.54,-bi*.14))} Q{_pt(em(.68,-bi*.42))} {_pt(em(.84,-bi*.18))} Q{_pt(em(.68,-bi*.26))} {_pt(em(.54,-bi*.14))}Z',pk['s'],.45)
            s+=E(*em(.66,bi*.12),bi*.16,bi*.10,pk['l'],0,.38)
            s+=T(f'M{_pt(_lerp(E_,W,.14))} Q{_pt((_lerp(E_,W,.36)[0]-m*6,_lerp(E_,W,.36)[1]))} {_pt(_lerp(E_,W,.58))}',pk['s'],3.2,.52)
        else:
            s+=T(f'M{_pt(em(.50,-bi*.18))} Q{_pt(em(.66,-bi*.46))} {_pt(em(.84,-bi*.20))}',cor_d,3.2,op_s)
            s+=E(*em(.66,-bi*.10),bi*.14,bi*.09,cor_l,0,.18)
            if manga!='longa': s+=T(f'M{_pt(_lerp(E_,W,.14))} Q{_pt((_lerp(E_,W,.36)[0]-m*6,_lerp(E_,W,.36)[1]))} {_pt(_lerp(E_,W,.58))}',pk['s'],3.0,.45)
    if corpo=='gordinho':
        s+=T(f'M{_pt(em(.88,co*.36))} Q{_pt(em(1.01,0))} {_pt(em(.90,-co*.32))}',pk['s'] if manga=='curta' else sombra,2.8,.42)
    return s

def mao_solta(x,y,pk,m,esc=1.3,ang=0):
    """mao relaxada e natural, proporcoes anatomicamente equilibradas com unhas e volume"""
    d=('M-12 -8 C-17 4 -20 18 -19 32 C-19 42 -16 49 -12 51 C-10 57 -4 59 -1 56 C3 60 9 58 10 53 '
       'C13 51 14 45 13 39 C13 34 12 28 11 24 C15 30 18 37 21 39 C26 42 29 37 27 30 C25 20 19 6 12 -8Z')
    s=F(d,pk['b'])+F('M-12 -6 C-16 8 -18 22 -17 34 C-17 43 -15 48 -11 50 C-12 36 -11 16 -6 -6Z',pk['s'],.48)
    s+=T('M-3 4 C3 8 8 18 9 28',pk['l'],4,.42)+T('M-10 35 C-10 42 -10 46 -9 50 M-1 35 C0 44 0 50 -1 55 M7 35 C9 42 9 48 9 52',pk['s'],2.0,.78)
    s+=T('M-9 29 Q-4 27 1 29 M2 29 Q6 28 10 30',pk['s'],1.6,.42)
    s+=E(23,34,2.3,3.5,pk['l'],0,.75)+T('M-10 -8 L10 -8',pk['b'],3.6)
    s+=T(d[:-1],L,2.7)
    return f'<g transform="translate({x:.1f} {y:.1f}) rotate({ang:.0f}) scale({esc if m<0 else -esc} {esc})">{s}</g>'

# ===================== cadeira de rodas =====================
TUBO,LUZ='#8793A3','#E6EBF2'
def _tubo(d,w=15): return T(d,L,w+6)+T(d,TUBO,w)+T(d,LUZ,max(2.6,w*.22),.85)
def _el(x,y,rx,ry,cor,w,o=1): return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="none" stroke="{cor}" stroke-width="{w}" opacity="{o}"/>'
def _roda(x,m):
    cy=914; s=f'<g transform="rotate({m*3} {x} 1086)">'
    s+=_el(x,cy,60,170,L,32)+_el(x,cy,60,170,'#2B2F38',26)+_el(x-m*4,cy,64,174,'#788192',3.5,.85)
    s+=f'<ellipse cx="{x}" cy="{cy}" rx="46" ry="156" fill="#DCE2EA" opacity=".24"/>'+_el(x,cy,46,156,L,9)+_el(x,cy,46,156,'#C6CFD9',5.5)
    for i in range(12):
        t=i*math.pi/6+.2
        s+=T(f'M{x} {cy} L{x+44*math.cos(t):.1f} {cy+153*math.sin(t):.1f}','#8A94A4',3.0)
    s+=_el(x+m*15,cy,45,146,L,13)+_el(x+m*15,cy,45,146,'#AEB7C4',7.5)+_el(x+m*17,cy,45,146,'#F7FAFD',2.4,.92)
    s+=f'<ellipse cx="{x}" cy="{cy}" rx="15" ry="30" fill="#3A4150" stroke="{L}" stroke-width="4.5"/><ellipse cx="{x+m*3}" cy="{cy}" rx="7" ry="15" fill="#E6EBF2" stroke="{L}" stroke-width="2.6"/>'
    return s+'</g>'
def cadeira_atras():
    s=f'<ellipse cx="300" cy="1094" rx="262" ry="26" fill="#000" opacity=".16"/>'
    for m in (-1,1):
        X=lambda x:300+m*x
        s+=_tubo(f'M{X(108)} 880 L{X(108)} 556 Q{X(108)} 536 {X(130)} 534 L{X(152)} 532',14)
        s+=T(f'M{X(134)} 533.5 L{X(162)} 531',L,26)+T(f'M{X(134)} 533.5 L{X(162)} 531','#1E222B',19)+T(f'M{X(138)} 528 L{X(158)} 526','#7A8396',3.5)
    s+=P('M194 566 C246 546 354 546 406 566 L410 806 C340 824 260 824 190 806Z','#2F3A52',4.5)
    s+=F('M194 572 C200 660 200 740 194 802 L226 810 C220 720 222 640 230 566Z','#1B2336')+F('M260 558 C300 552 340 556 382 568 L374 620 C330 606 286 606 254 614Z','#FFFFFF',.07)
    s+=T('M210 578 C260 562 340 562 390 578 M210 792 C260 806 340 806 390 792','#8FA0C0',2.8,.82)
    for m in (-1,1):
        X=lambda x:300+m*x
        s+=P(f'M{X(100)} 782 L{X(154)} 782 C{X(162)} 830 {X(154)} 866 {X(128)} 884 L{X(104)} 884Z','#3C465E',4.0)
    s+=_roda(148,-1)+_roda(452,1)
    s+=_tubo('M186 884 H414',14)+_tubo('M194 884 L406 1000',10)+_tubo('M406 884 L194 1000',10)
    s+=P('M182 806 C240 794 360 794 418 806 L424 846 C424 862 414 868 400 868 L200 868 C186 868 176 862 176 846Z','#2F3A52',4.5)
    s+=F('M182 844 C240 852 360 852 418 844 L418 860 L182 860Z','#1A2030')+T('M192 814 C248 804 352 804 408 814','#98A9C8',3.4,.85)
    return s
def apoios():
    r=''
    for m in (-1,1):
        X=lambda x:300+m*x
        r+=_tubo(f'M{X(132)} 796 L{X(132)} 846',12)
        r+=P(f'M{X(102)} 772 C{X(104)} 764 {X(154)} 764 {X(160)} 774 L{X(158)} 794 C{X(154)} 802 {X(106)} 802 {X(102)} 794Z','#20242E',4.0)+T(f'M{X(110)} 773 H{X(152)}','#788296',3.2)
    return r
def pousa_pes():
    s=''
    for m in (-1,1):
        X=lambda x:300+m*x
        s+=_tubo(f'M{X(100)} 858 C{X(104)} 930 {X(98)} 990 {X(86)} 1048',13)
        s+=_tubo(f'M{X(110)} 884 L{X(122)} 1040',11)
        s+=P(f'M{X(108)} 1030 h{m*28} l{m*2} 30 h{-m*10} l{-m*2} -18 h{-m*18}Z','#8793A3',4)
        s+=E(X(134),1064,19,29,'#2B2F38',5.5)+E(X(134),1064,8,13,'#D5DBE4',3)
        s+=P(f'M{X(14)} 1040 L{X(98)} 1040 L{X(108)} 1066 L{X(8)} 1066Z','#59627A',4.5)+P(f'M{X(8)} 1066 L{X(108)} 1066 L{X(106)} 1078 L{X(10)} 1078Z','#2F3545',4)
        s+=T(f'M{X(22)} 1047 H{X(92)}','#AEB7C4',3,.8)
    return s
def colo_calca(cor,sombra,corpo):
    ct,cj,ca,af=PERNA[corpo]; af=max(af,48)
    hip=min(max(78*k_de(corpo,650), 82), 108)
    s=P(f'M{300-hip} 720 C{300-hip*.5} 704 {300+hip*.5} 704 {300+hip} 720 L{300+af+ct*.62} 830 C{300+af+ct*.3} 890 {300+af-ct*.4} 880 300 836 C{300-af+ct*.4} 880 {300-af-ct*.3} 890 {300-af-ct*.62} 830Z',cor,2.9)
    for m in (-1,1):
        c=300+m*(af+4)
        s+=F(f'M{c-ct*.25} 760 Q{c} 790 {c+ct*.25} 760 C{c+ct*.2} 830 {c-ct*.2} 830 {c-ct*.25} 760Z','#FFFFFF',.12)
        s+=P(f'M{c-cj/2} 846 C{c-cj/2} 920 {c-ca/2} 990 {c-ca/2} 1040 L{c+ca/2} 1040 C{c+ca/2} 990 {c+cj/2} 920 {c+cj/2} 846 C{c+cj*.3} 876 {c-cj*.3} 876 {c-cj/2} 846Z',cor,2.9)
        s+=F(f'M{c+m*cj*.3} 872 C{c+m*cj*.34} 930 {c+m*ca*.34} 990 {c+m*ca*.36} 1034 L{c+m*ca*.08} 1034 L{c+m*cj*.06} 876Z',sombra,.72)
        s+=T(f'M{c-cj*.40} 838 C{c-cj*.18} 866 {c+cj*.18} 866 {c+cj*.40} 838',L,2.6)+T(f'M{c-cj*.25} 826 Q{c} 838 {c+cj*.25} 826','#FFFFFF',2.4,.20)
    return s+T('M300 724 V832',L,2.6)
def colo_saia(cor,sombra,dobra,barra,pk,corpo,longa):
    ct,cj,ca,af=PERNA[corpo]; af=max(af*.8,34); s=''
    hip=min(max(76*k_de(corpo,650,True), 82), 108); fim=1020 if longa else 940
    if not longa:
        for m in (-1,1):
            c=300+m*af
            s+=P(f'M{c-cj*.36} 920 C{c-cj*.4} 970 {c-ca*.34} 1000 {c-ca*.34} 1044 L{c+ca*.34} 1044 C{c+ca*.34} 1000 {c+cj*.4} 970 {c+cj*.36} 920Z',pk['b'],2.7)
    w=min(max(af+cj*.6,hip*.92), 116)
    s+=P(f'M{300-hip} 720 C{300-hip*.5} 704 {300+hip*.5} 704 {300+hip} 720 C{300+hip+20} 770 {300+w+18} 810 {300+w+10} 846 C{300+w} 890 {300+w-4} {fim-40} {300+w+4} {fim} C340 {fim+18} 260 {fim+18} {300-w-4} {fim} C{300-w+4} {fim-40} {300-w} 890 {300-w-10} 846 C{300-w-18} 810 {300-hip-20} 770 {300-hip} 720Z',cor,2.9)
    s+=F(f'M{300-w-6} 848 C{300-w+6} 900 {300-w+2} {fim-40} {300-w+2} {fim-4} L{300-w+34} {fim+6} C{300-w+24} 940 {300-w+28} 890 {300-w+40} 866Z',sombra,.72)
    s+=T(f'M{300-w-4} 848 C{300-w*.45} 866 {300+w*.45} 866 {300+w+4} 848',sombra,4.8)
    return s+T(f'M300 850 C296 910 300 {fim-40} 296 {fim+8}',dobra,2.8,.78)+T(f'M{300-w} {fim-16} C260 {fim+2} 340 {fim+2} {300+w} {fim-16}',barra,6.5)
def sapatos_sentado(tipo,cor,pk,corpo):
    ct,cj,ca,af=PERNA[corpo]; af=max(af,48)+4 if tipo=='calca' else max(af*.8,34)
    s=''
    for m in (-1,1):
        x=300+m*(af+2)
        if tipo=='sandalia':
            s+=P(f'M{x-21} 1026 C{x-23} 1044 {x-31} 1048 {x-29} 1056 C{x-24} 1068 {x+24} 1068 {x+29} 1056 C{x+31} 1048 {x+23} 1044 {x+21} 1026Z',pk['b'],3.0)
            s+=F(f'M{x-26} 1054 C{x-16} 1062 {x+16} 1062 {x+26} 1054 C{x+20} 1066 {x-20} 1066 {x-26} 1054Z',pk['s'],.38)
            for dx in (-15,-5,5,16): s+=T(f'M{x+dx} 1051 v7',pk['s'],2.0,.62)
            s+=P(f'M{x-30} 1058 C{x-12} 1068 {x+12} 1068 {x+30} 1058 L{x+29} 1066 C{x+12} 1074 {x-12} 1074 {x-29} 1066Z','#5A3118',2.4)
            s+=P(f'M{x-25} 1038 C{x-10} 1029 {x+10} 1029 {x+25} 1038 L{x+26} 1045 C{x+10} 1037 {x-10} 1037 {x-26} 1045Z','#7A4424',2.2)
            s+=T(f'M{x-16} 1036 C{x-4} 1032 {x+8} 1032 {x+16} 1036','#A86A42',2.0,.55)
        else:
            s+=P(f'M{x-21} 1030 C{x-23} 1040 {x-36} 1044 {x-34} 1056 C{x-28} 1068 {x+28} 1068 {x+34} 1056 C{x+36} 1044 {x+23} 1040 {x+21} 1030Z',cor,3.0)
            s+=F(f'M{x-32} 1058 C{x-14} 1068 {x+14} 1068 {x+32} 1058 L{x+28} 1066 C{x+12} 1071 {x-12} 1071 {x-28} 1066Z','#000',.38)
            s+=T(f'M{x-17} 1046 q17-6 34 0','#FFFFFF',2.5,.34)+E(x,1054,14,3.5,'#FFFFFF',0,.18)
    return s

# ===================== tranca =====================
def tranca(c,cl,x0=214,y0=352,x1=238,y1=556,w0=25,w1=13,fita='#D9A93C'):
    n=7; h=(y1-y0)/n; esc=mix(c,'#120804',.36)
    cx=lambda y:x0+(x1-x0)*(y-y0)/(y1-y0); ww=lambda y:w0+(w1-w0)*(y-y0)/(y1-y0)
    d=f'M{cx(y0)-ww(y0)*.7:.1f} {y0}'
    for i in range(n):
        a,b=y0+i*h,y0+(i+1)*h
        d+=f' C{cx(a)-ww(a)*1.45:.1f} {a+h*.25:.1f} {cx(b)-ww(b)*1.35:.1f} {b-h*.1:.1f} {cx(b)-ww(b)*.72:.1f} {b:.1f}'
    d+=f' L{cx(y1)+w1*.72:.1f} {y1}'
    for i in range(n-1,-1,-1):
        a,b=y0+i*h,y0+(i+1)*h
        d+=f' C{cx(b)+ww(b)*1.35:.1f} {b-h*.1:.1f} {cx(a)+ww(a)*1.45:.1f} {a+h*.25:.1f} {cx(a)+ww(a)*.72:.1f} {a:.1f}'
    s=P(d+'Z',c,2.9)
    for i in range(n):
        a=y0+i*h
        for m,dy in ((-1,0),(1,h*.5)):
            y=a+dy
            if y+h*.95>y1+4: continue
            s+=T(f'M{cx(y)+m*ww(y)*.82:.1f} {y+2:.1f} C{cx(y)+m*ww(y)*.76:.1f} {y+h*.55:.1f} {cx(y)+m*ww(y)*.28:.1f} {y+h*.82:.1f} {cx(y+h)-m*ww(y)*.12:.1f} {y+h*.94:.1f}',esc,3.8,.62)
            s+=T(f'M{cx(y)+m*ww(y)*.84:.1f} {y+2:.1f} C{cx(y)+m*ww(y)*.8:.1f} {y+h*.55:.1f} {cx(y)+m*ww(y)*.3:.1f} {y+h*.8:.1f} {cx(y+h)-m*ww(y)*.12:.1f} {y+h*.92:.1f}',L,2.1,.72)
            s+=T(f'M{cx(y)+m*ww(y)*.54:.1f} {y+6:.1f} C{cx(y)+m*ww(y)*.48:.1f} {y+h*.38:.1f} {cx(y)+m*ww(y)*.22:.1f} {y+h*.55:.1f} {cx(y)+m*1:.1f} {y+h*.66:.1f}',cl,2.6,.78)
    s+=P(f'M{x1-w1*.9:.1f} {y1} h{w1*1.8:.1f} v14 h{-w1*1.8:.1f}Z',fita,2.4)+F(f'M{x1-w1*.7:.1f} {y1+3} h{w1*1.4:.1f} v4 h{-w1*1.4:.1f}Z','#FFF6CC',.45)
    return s+P(f'M{x1-w1*.8:.1f} {y1+14} C{x1-w1*1.3:.1f} {y1+38} {x1-w1*.6:.1f} {y1+52} {x1+2} {y1+64} C{x1} {y1+46} {x1+w1*.6:.1f} {y1+46} {x1+w1*.7:.1f} {y1+58} C{x1+w1*1.3:.1f} {y1+42} {x1+w1*1.2:.1f} {y1+26} {x1+w1*.8:.1f} {y1+14}Z',c,2.6)

# ===================== grisalho (vetorial 2.5D leve, sem filtro blur na GPU) =====================
CINZA='#CFCBC4'
def grisalhar(frag,base,nivel,uid,lados=((214,205),(386,205)),ry=62,barba=False):
    if not nivel or not frag: return frag
    ds=re.findall(r'<path d="([^"]+)" fill="(?:%s|url\(#[^)]+\))"'%base,frag)
    if not ds: ds=re.findall(r'<path d="([^"]+)"',frag)
    if not ds: return frag
    clip=f'<clipPath id="gt{uid}">'+''.join(f'<path d="{d}"/>' for d in ds[:8])+'</clipPath>'
    if nivel=='temporas':
        s=clip+f'<radialGradient id="gr{uid}"><stop offset="0" stop-color="#EAE7E2" stop-opacity="1"/><stop offset=".58" stop-color="#D6D2CB" stop-opacity=".82"/><stop offset="1" stop-color="#CFCBC4" stop-opacity="0"/></radialGradient><g clip-path="url(#gt{uid})">'
        for x,y in lados:
            s+=f'<ellipse cx="{x}" cy="{y}" rx="28" ry="{ry*.86:.0f}" fill="url(#gr{uid})" opacity=".86"/>'
            for dy in (-22,-6,10,24): s+=T(f'M{x-10} {y+dy} q10 10 20 2','#F4F1EC',2.0,.62)
        return frag+s+'</g>'
    f,op={'pouco':(.15,.42),'meio':(.38,.56),'muito':(.65,.72)}[nivel]
    frag=frag.replace(f'fill="{base}"',f'fill="{mix(base,CINZA,f)}"').replace(f'stop-color="{base}"',f'stop-color="{mix(base,CINZA,f)}"')
    macias=''; finas=''
    if barba:
        for x,y,rx,ry_ in ((262,372,15,40),(338,372,15,40),(300,406,18,36)):
            macias+=f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry_}"/>'
        for i,dx in enumerate((-60,-42,-24,-8,8,24,42,60,-68,68)):
            finas+=f'<path d="M{300+dx} {336+i*7%24} q{dx*.07:.0f} 22 {-dx*.08:.0f} {36+i*5%18}"/>'
    else:
        for i,dx in enumerate((-74,-26,34,82,-106,108)):
            m=1 if dx>0 else -1
            macias+=f'<path d="M{300+dx*.32:.0f} {92+i%3*8} C{300+dx*.88:.0f} 102 {300+dx+m*6} 160 {300+dx+m*4} {226+i%2*36} S{300+dx*.88:.0f} 372 {300+dx+m*10} 450" fill="none" stroke="#EAE7E2" stroke-width="11"/>'
        for i,dx in enumerate((-64,-44,-14,10,48,68,-90,94,-116,116)):
            m=1 if dx>0 else -1
            finas+=f'<path d="M{300+dx*.42:.0f} {96+i*13%36} Q{300+dx*.92:.0f} {112+i*7%28} {300+dx+m*4} {168+i*17%56}"/>'
    return (frag+clip+f'<g clip-path="url(#gt{uid})"><g opacity="{op*.55:.2f}" fill="#E4E1DB" stroke-linecap="round">{macias}</g>'
            +f'<g fill="none" stroke="#F0EDE8" stroke-width="2.1" stroke-linecap="round" opacity="{op}">{finas}</g></g>')

# ===================== boca =====================
# (meia largura, y dos cantos, y do meio, abertura, dentes, lingua, assimetria)
EXPR={'serena':(29,326,330,0,0,0,0),'sorriso':(37,318,335,0,0,0,0),'gentil':(34,321,333,0,0,0,6),'serio':(27,331,330,0,0,0,0),'meio':(33,322,332,0,0,0,12),
      'largo':(48,315,337,0,0,0,0),'dentes':(35,320,324,20,1,0,0),'riso':(42,316,322,36,1,1,0),'aberto':(48,314,319,42,1,1,0),
      'contente':(30,321,328,15,1,0,0),'cerrado':(40,319,322,22,2,0,0),'timido':(20,327,333,0,0,0,0),'torto':(31,328,327,0,0,0,-11),
      'triste':(27,336,328,0,0,0,0),'dentes_cima':(35,320,326,13,1,0,0)}
# (nome, labio de cima, labio de baixo, fator de largura)
LABIOS={'finos':('Finos',2.2,3.4,1.0),'medios':('Médios',7.2,11.2,1.0),'carnudos':('Carnudos',14.5,19.5,1.05),'coracao':('Coração',16,12,.80),
        'largos':('Boca larga',8,13,1.28),'pequenos':('Boca pequena',10.5,12.5,.68),'inferior':('De baixo cheio',3.5,22,1.0),'superior':('De cima cheio',17,6.5,1.0)}
BOCA_NOMES={'serena':'Serena','sorriso':'Sorrindo','gentil':'Sorriso gentil','largo':'Sorriso largo','meio':'Meio sorriso','torto':'Boca torta','timido':'Tímido','serio':'Séria','triste':'Tristonha','oracao':'Em oração',
    'dentes':'Com dentes','dentes_cima':'Dentes de cima','contente':'Contente','cerrado':'Sorriso aberto','riso':'Gargalhada','aberto':'Sorrisão','surpresa':'Surpresa','cantando':'Cantando','bico':'Biquinho','concentrado':'Concentrado'}
_boca_n=0
def boca(k,lab,pk,fem,cova=True):
    global _boca_n; _boca_n+=1
    nome,tu,tl,fw=LABIOS[lab]; cor=pk['labio']; sup=mix(cor,'#3A140C',.10); claro=mix(cor,'#FFFFFF',.22); esc='#4E1C18'
    if k in ('surpresa','cantando','concentrado','bico','oracao'):
        t=(tu+tl)/2
        if k=='surpresa':
            rx=11+t*.18; ry=13+t*.22
            up=f'M{300-rx*1.3:.1f} 331 C{300-rx*.7:.1f} {316-tu*.6:.1f} 296 {314-tu*.5:.1f} 300 {319-tu*.35:.1f} C304 {314-tu*.5:.1f} {300+rx*.7:.1f} {316-tu*.6:.1f} {300+rx*1.3:.1f} 331 C{300+rx*.8:.1f} 325 {300-rx*.8:.1f} 325 {300-rx*1.3:.1f} 331Z'
            lo=f'M{300-rx*1.2:.1f} 332 C{300-rx*.8:.1f} {339+ry*.9+tl*.5:.1f} {300+rx*.8:.1f} {339+ry*.9+tl*.5:.1f} {300+rx*1.2:.1f} 332 C{300+rx*.6:.1f} {336+ry*.55:.1f} {300-rx*.6:.1f} {336+ry*.55:.1f} {300-rx*1.2:.1f} 332Z'
            hole=f'M{300-rx:.1f} 331 C{300-rx*.6:.1f} {331-ry*.6:.1f} {300+rx*.6:.1f} {331-ry*.6:.1f} {300+rx:.1f} 331 C{300+rx*.6:.1f} {331+ry*.7:.1f} {300-rx*.6:.1f} {331+ry*.7:.1f} {300-rx:.1f} 331Z'
            return F(hole,'#4B1714')+F(up,sup)+F(lo,claro)+T(hole,esc,2.4)+E(300,331+ry*.35+tl*.3,rx*.35,1.6,'#fff',0,.32)
        if k=='cantando':
            w=19*fw; yc=324; base=356+t*.3
            hole=f'M{300-w:.1f} {yc+3} C{300-w*.55:.1f} {yc-6} {300+w*.55:.1f} {yc-6} {300+w:.1f} {yc+3} C{300+w*.85:.1f} {base:.1f} {300-w*.85:.1f} {base:.1f} {300-w:.1f} {yc+3}Z'
            up=f'M{300-w-3:.1f} {yc+4} C{300-w*.6:.1f} {yc-tu*1.1-4:.1f} 294 {yc-tu-4:.1f} 300 {yc-tu*.5-2:.1f} C306 {yc-tu-4:.1f} {300+w*.6:.1f} {yc-tu*1.1-4:.1f} {300+w+3:.1f} {yc+4} C{300+w*.5:.1f} {yc-2} {300-w*.5:.1f} {yc-2} {300-w-3:.1f} {yc+4}Z'
            lo=f'M{300-w:.1f} {yc+4} C{300-w*.7:.1f} {base:.1f} {300+w*.7:.1f} {base:.1f} {300+w:.1f} {yc+4} C{300+w*.75:.1f} {base+tl*1.1:.1f} {300-w*.75:.1f} {base+tl*1.1:.1f} {300-w:.1f} {yc+4}Z'
            cid=f'bca{_boca_n}'
            s=F(hole,'#4B1714')+f'<clipPath id="{cid}"><path d="{hole}"/></clipPath><g clip-path="url(#{cid})">'
            s+=F(f'M{300-w:.1f} {yc-2} H{300+w:.1f} V{yc+10} C{300+w*.4:.1f} {yc+14} {300-w*.4:.1f} {yc+14} {300-w:.1f} {yc+10}Z','#FFF8EE')
            s+=E(300,base-2,w*.56,8,'#C85E58')+'</g>'
            return s+F(up,sup)+F(lo,claro)+T(hole,esc,2.8)
        if k=='bico':
            up=f'M283 331 C285 {321-tu*.65:.1f} 296 {320-tu*.4:.1f} 300 325 C304 {320-tu*.4:.1f} 315 {321-tu*.65:.1f} 317 331 C310 {328} 290 {328} 283 331Z'
            lo=f'M284 331 C292 330 308 330 316 331 C316 {341+tl*.65:.1f} 284 {341+tl*.65:.1f} 284 331Z'
            return F(up,sup)+F(lo,claro)+T('M284 331 Q300 334 316 331',esc,2.8)+E(302,334+tl*.28,5,1.8,'#FFFFFF',0,.35)
        if k=='oracao':
            w=24*fw
            up=f'M{300-w:.1f} 330 C{300-w*.58:.1f} {326-tu*1.15:.1f} 292 {325-tu*1.1:.1f} 300 {328-tu*.45:.1f} C308 {325-tu*1.1:.1f} {300+w*.58:.1f} {326-tu*1.15:.1f} {300+w:.1f} 330 C{300+w*.45:.1f} 329 {300-w*.45:.1f} 329 {300-w:.1f} 330Z'
            lo=f'M{300-w+2:.1f} 331 C{300-w*.5:.1f} 330 {300+w*.5:.1f} 330 {300+w-2:.1f} 331 C{300+w*.55:.1f} {334+tl*1.2:.1f} {300-w*.55:.1f} {334+tl*1.2:.1f} {300-w+2:.1f} 331Z'
            return F(up,sup)+F(lo,claro)+T(f'M{300-w:.1f} 330 Q300 333 {300+w:.1f} 330',esc,2.6)+E(300,331,7,2.2,'#4B1714')
        w=21*fw
        up=f'M{300-w:.1f} 331 C{300-w*.5:.1f} {327-tu*.9:.1f} 295 {326-tu*.7:.1f} 300 {329-tu*.4:.1f} C305 {326-tu*.7:.1f} {300+w*.5:.1f} {327-tu*.9:.1f} {300+w:.1f} 331Z'
        lo=f'M{300-w+2:.1f} 331 H{300+w-2:.1f} C{300+w*.55:.1f} {334+tl*.95:.1f} {300-w*.55:.1f} {334+tl*.95:.1f} {300-w+2:.1f} 331Z'
        return F(up,sup)+F(lo,claro)+T(f'M{300-w:.1f} 331 H{300+w:.1f}',esc,3.2)
    hw,yc,ym,ab,dentes,ling,assim=EXPR[k]; w=hw*fw; x0,x1=300-w,300+w
    y0,y1=yc+assim*.5,yc-assim*.5; s=''
    # filtro nasal sutil (philtrum)
    s+=F(f'M295 304 Q300 315 305 304 L303 317 Q300 319 297 317Z',pk['s'],.28)
    if ab:
        base=ym+ab
        interior=f'M{x0:.1f} {y0:.1f} C{300-w*.5:.1f} {ym} {300+w*.5:.1f} {ym} {x1:.1f} {y1:.1f} C{300+w*.76:.1f} {base+3:.1f} {300-w*.76:.1f} {base+3:.1f} {x0:.1f} {y0:.1f}Z'
        uid=f'bc{_boca_n}'
        s+=F(interior,'#561E1A')+f'<clipPath id="{uid}"><path d="{interior}"/></clipPath><g clip-path="url(#{uid})">'
        if dentes==2:
            s+=F(f'M{x0:.1f} {yc-6} H{x1:.1f} V{base+8} H{x0:.1f}Z','#FFF9F0')+T(f'M{x0:.1f} {yc} C{300-w*.4:.1f} {ym+ab*.60:.1f} {300+w*.4:.1f} {ym+ab*.60:.1f} {x1:.1f} {yc}','#C2B2A4',2.5)
        elif dentes:
            th=min(14,ab*.48)+4
            s+=F(f'M{x0:.1f} {yc-8} H{x1:.1f} V{ym+th:.1f} C{300+w*.4:.1f} {ym+th+5:.1f} {300-w*.4:.1f} {ym+th+5:.1f} {x0:.1f} {ym+th:.1f}Z','#FFF9F0')
            # divisoes ultra sutis na borda inferior dos dentes superiores + sombra dos cantos
            for dx in (-11,0,11):
                if abs(dx)<w*.65: s+=T(f'M{300+dx} {ym+th-2:.1f} v4.5','#CFC0AE',1.2,.42)
            s+=F(f'M{x0:.1f} {y0:.1f} C{300-w*.5:.1f} {ym} {300+w*.5:.1f} {ym} {x1:.1f} {y1:.1f} V{ym+5} C{300+w*.5:.1f} {ym+4} {300-w*.5:.1f} {ym+4} {x0:.1f} {y0+4:.1f}Z','#3A140C',.20)
            s+=E(x0+3,y0+4,6,8,'#2E0E08',0,.26)+E(x1-3,y1+4,6,8,'#2E0E08',0,.26)
        if ling: s+=E(300,base+3,w*.56,ab*.32,'#C85E58')+T(f'M300 {base-2:.1f} v8','#A8423C',1.6,.45)
        s+='</g>'
        s+=F(f'M{x0-2:.1f} {y0:.1f} C{300-w*.6:.1f} {ym-tu*1.22:.1f} 292 {ym-tu*1.26:.1f} 300 {ym-tu*.52:.1f} C308 {ym-tu*1.26:.1f} {300+w*.6:.1f} {ym-tu*1.22:.1f} {x1+2:.1f} {y1:.1f} C{300+w*.5:.1f} {ym+1} {300-w*.5:.1f} {ym+1} {x0-2:.1f} {y0:.1f}Z',sup)
        s+=F(f'M{x0:.1f} {y0:.1f} C{300-w*.76:.1f} {base+3:.1f} {300+w*.76:.1f} {base+3:.1f} {x1:.1f} {y1:.1f} C{300+w*.68:.1f} {base+3+tl*1.15:.1f} {300-w*.68:.1f} {base+3+tl*1.15:.1f} {x0:.1f} {y0:.1f}Z',claro)
        s+=T(f'M293 {ym-tu*.82:.1f} Q300 {ym-tu*.46:.1f} 307 {ym-tu*.82:.1f}','#FFFFFF',1.6,.22)
        s+=T(interior,esc,2.8)
        if tl>9: s+=E(300+w*.14,base+3+tl*.52,w*.18,tl*.12,'#FFFFFF',0,.34)
    else:
        meio=ym+(ym-yc)*.35
        s+=F(f'M{x0:.1f} {y0:.1f} C{300-w*.62:.1f} {meio-tu*1.38:.1f} 291 {meio-tu*1.42:.1f} 300 {meio-tu*.56:.1f} C309 {meio-tu*1.42:.1f} {300+w*.62:.1f} {meio-tu*1.38:.1f} {x1:.1f} {y1:.1f} C{300+w*.5:.1f} {meio+2:.1f} {300-w*.5:.1f} {meio+2:.1f} {x0:.1f} {y0:.1f}Z',sup)
        s+=F(f'M{x0+2:.1f} {y0+1:.1f} C{300-w*.5:.1f} {meio+2:.1f} {300+w*.5:.1f} {meio+2:.1f} {x1-2:.1f} {y1+1:.1f} C{300+w*.62:.1f} {meio+tl*1.38:.1f} {300-w*.62:.1f} {meio+tl*1.38:.1f} {x0+2:.1f} {y0+1:.1f}Z',claro)
        s+=T(f'M293 {meio-tu*.9:.1f} Q300 {meio-tu*.5:.1f} 307 {meio-tu*.9:.1f}','#FFFFFF',1.6,.22)
        s+=T(f'M{x0:.1f} {y0:.1f} C{300-w*.5:.1f} {meio+2:.1f} {300+w*.5:.1f} {meio+2:.1f} {x1:.1f} {y1:.1f}',esc,3.3)
        # cantinhos suaves da boca
        s+=E(x0,y0,2.4,2.4,esc,0,.52)+E(x1,y1,2.4,2.4,esc,0,.52)
        if tl>9: s+=E(300+w*.18,meio+tl*.62,w*.2,tl*.13,'#FFFFFF',0,.36)
        s+=F(f'M290 {meio+tl*1.4:.1f} Q300 {meio+tl*1.75:.1f} 310 {meio+tl*1.4:.1f} Q300 {meio+tl*1.55:.1f} 290 {meio+tl*1.4:.1f}Z',pk['s'],.45)
    if cova and k in ('sorriso','gentil','largo','meio','riso','aberto','cerrado'):
        r=f'M{x1+4:.1f} {y1-7:.1f} q3 7 -2 13'
        if k not in ('meio','gentil'): r+=f' M{x0-4:.1f} {y0-7:.1f} q-3 7 2 13'
        s+=T(r,pk['s'],2.6,.75)
    return s

# ===================== narizes =====================
NARIZ_NOMES={'natural':'Natural','fino':'Fino','largo':'Largo','muito_largo':'Bem largo','alto':'Alto','grande':'Grande','comprido':'Comprido','pequeno':'Pequeno',
    'arrebitado':'Arrebitado','aquilino':'Aquilino','grego':'Reto clássico','delicado':'Delicado','achatado':'Achatado','quebrado':'Marcante','redondo':'Redondo','batata':'Largo redondo','marcado':'Esculpido'}
def _nariz_base(pk,yb,yt,w,asa,narina,ponta_y,curva=0):
    """desenho anatomico com dorso suave, ponta iluminada, asas laterais e narinas"""
    sb=pk['s']; sc=mix(sb,'#3A1608',.32); l=pk['l']; nar=mix(sb,'#2A1006',.55)
    r=''
    # sombra lateral da ponte nasal (esculpida e suave)
    r+=F(f'M{300-w*.45:.1f} {yb} C{300-w*.55+curva:.1f} {(yb+yt)/2:.1f} {300-w*.8:.1f} {yt-8} {300-w*.9:.1f} {ponta_y} L{300-w*.1:.1f} {ponta_y+2} C{300-w*.15+curva:.1f} {yt-10} {300-w*.15:.1f} {(yb+yt)/2:.1f} {300-w*.2:.1f} {yb}Z',sb,.40)
    # sombra sob a ponta do nariz
    r+=F(f'M{300-asa*.7:.1f} {ponta_y-1} Q300 {ponta_y+9} {300+asa*.7:.1f} {ponta_y-1} Q300 {ponta_y+4} {300-asa*.7:.1f} {ponta_y-1}Z',sb,.58)
    # linha sutil do dorso e base da ponta (suavizada para peles claras)
    r+=T(f'M{300-w*.55:.1f} {yb+8} C{300-w*.6+curva:.1f} {yt-10} {300-w*.8:.1f} {yt-2} {300-w*.7:.1f} {ponta_y-2}',sc,2.1,.34)
    # asas das narinas e ponta
    r+=T(f'M{300-asa:.1f} {ponta_y-9} C{300-asa-4:.1f} {ponta_y-1} {300-asa+1:.1f} {ponta_y+4} {300-asa*.42:.1f} {ponta_y+2} M{300+asa:.1f} {ponta_y-9} C{300+asa+4:.1f} {ponta_y-1} {300+asa-1:.1f} {ponta_y+4} {300+asa*.42:.1f} {ponta_y+2}',sc,2.6,.78)
    r+=T(f'M{300-w*.45:.1f} {ponta_y+3} Q300 {ponta_y+6.5} {300+w*.45:.1f} {ponta_y+3}',sc,2.5,.75)
    # narinas sutis
    if narina>0:
        r+=E(300-asa*.52,ponta_y+1,narina,narina*.52,nar,0,.64)+E(300+asa*.52,ponta_y+1,narina,narina*.52,nar,0,.64)
    # brilho na ponta e dorso
    r+=E(300,ponta_y-4,max(4.5,w*.65),max(4.5,w*.55),l,0,.58)+E(301,ponta_y-5,max(2.2,w*.28),max(2.2,w*.24),l,0,.72)+T(f'M{300+1.5} {yb+12} L{300+1.5} {ponta_y-12}',l,3.0,.46)
    return r
def nariz(k,pk):
    sb=pk['s']; sc=mix(sb,'#3A1608',.32); l=pk['l']; nar=mix(sb,'#2A1006',.55)
    if k=='natural': return _nariz_base(pk,240,282,8.5,14,4.2,292)
    if k=='fino': return _nariz_base(pk,242,282,6,10.5,3.2,292)
    if k=='largo': return _nariz_base(pk,236,280,11.5,19.5,5.4,293)
    if k=='muito_largo': return _nariz_base(pk,242,280,13.5,24,6.2,294)
    if k=='alto': return _nariz_base(pk,222,282,8,14,4.0,294)
    if k=='grande': return _nariz_base(pk,232,284,12,20,5.2,296)
    if k=='comprido': return _nariz_base(pk,226,288,7.5,13,3.8,300)
    if k=='pequeno': return _nariz_base(pk,256,280,6,10,2.8,288)
    if k=='arrebitado': return _nariz_base(pk,244,274,7.5,13,4.2,284,-1.5)+E(300,278,6.5,5,l,0,.6)
    if k=='aquilino': return _nariz_base(pk,228,282,8.5,13.5,3.8,295,6.5)
    if k=='grego': return _nariz_base(pk,216,280,7,12,3.4,292)+T('M297 216 L296 286 M303 216 L304 284',sb,2,.45)
    if k=='delicado': return _nariz_base(pk,250,280,5.5,10,2.4,289)
    if k=='achatado': return _nariz_base(pk,248,278,12,21,5.2,289)
    if k=='quebrado': return _nariz_base(pk,232,280,9,14,4.2,293,4)+T('M296 248 q6 6 -4 14',sc,2.4,.65)
    if k=='redondo': return _nariz_base(pk,246,278,10.5,16,4.0,291)+E(300,283,9.5,8,l,0,.48)
    if k=='batata': return _nariz_base(pk,244,280,12.5,20,4.6,294)+E(300,285,11,9,l,0,.5)
    if k=='marcado': return _nariz_base(pk,232,282,9.5,16,4.6,294)+T('M309 236 C308 260 310 274 314 282',sb,2.6,.55)
    return _nariz_base(pk,240,282,8.5,14,4.2,292)

ESTRABISMO={'':'Não','esquerdo':'Olho esquerdo','direito':'Olho direito','dentro':'Os dois para dentro','fora':'Um para fora'}
def desvio(k,lado,iris):
    q=iris*.60
    if k=='esquerdo' and lado<0: return q
    if k=='direito' and lado>0: return -q
    if k=='dentro': return -lado*q*.72
    if k=='fora' and lado>0: return q
    return 0

# ===================== oculos =====================
OCULOS={'':'Sem óculos','redondo':'Redondo','redondo_grosso':'Redondo retrô','quadrado':'Quadrado','retangular':'Retangular','gatinho':'Gatinho','aviador':'Aviador','leitura':'Meia-lua (leitura)','grosso':'Armação grossa','fino':'Armação fina','sem_aro':'Sem aro','esportivo':'Esportivo'}
COR_OCULOS={'preto':'#2A1A14','tartaruga':'#8A4A1E','dourado':'#D2A23E','prata':'#8D97A4','vinho':'#8B2318','azul':'#2F5A9A','rosa':'#C85A78'}
def oculos(k,cor,escuro,ex,ey):
    if not k: return ''
    c=COR_OCULOS[cor]; s=''
    esp={'grosso':8.5,'redondo_grosso':8.5,'fino':2.8,'sem_aro':1.6,'aviador':3.6,'leitura':4.5,'esportivo':6.5}.get(k,5.5)
    for m,x in ((-1,ex),(1,600-ex)):
        cy=ey
        if k=='redondo': d=f'M{x-34} {cy} a34 33 0 1 0 68 0 a34 33 0 1 0 -68 0'
        elif k=='redondo_grosso': d=f'M{x-34} {cy-1} a34 32 0 1 0 68 0 a34 32 0 1 0 -68 0'
        elif k in ('quadrado','grosso'): d=f'M{x-34} {cy-22} q0-6 6-6 h56 q6 0 6 6 v34 q0 14-14 14 h-40 q-14 0-14-14Z'
        elif k=='retangular': d=f'M{x-37} {cy-18} q0-5 5-5 h64 q5 0 5 5 v29 q0 8-8 8 h-58 q-8 0-8-8Z'
        elif k=='gatinho': d=f'M{x+m*42} {cy-28} C{x+m*40} {cy+6} {x+m*32} {cy+24} {x} {cy+24} C{x-m*28} {cy+24} {x-m*34} {cy+8} {x-m*32} {cy-14} C{x-m*8} {cy-26} {x+m*18} {cy-18} {x+m*42} {cy-28}Z'
        elif k=='aviador': d=f'M{x-m*32} {cy-20} C{x-m*6} {cy-28} {x+m*28} {cy-26} {x+m*36} {cy-16} C{x+m*40} {cy+14} {x+m*18} {cy+34} {x-m*2} {cy+32} C{x-m*24} {cy+30} {x-m*34} {cy+4} {x-m*32} {cy-20}Z'
        elif k=='leitura': d=f'M{x-33} {cy+12} H{x+33} C{x+31} {cy+45} {x-31} {cy+45} {x-33} {cy+12}Z'
        elif k=='esportivo': d=f'M{x-m*32} {cy-20} Q{x} {cy-26} {x+m*38} {cy-20} L{x+m*34} {cy+14} Q{x} {cy+24} {x-m*28} {cy+16}Z'
        else: d=f'M{x-34} {cy-3} a34 27 0 1 0 68 0 a34 27 0 1 0 -68 0'
        if escuro and k!='leitura':
            s+=F(d,'#14181F',.84)+T(f'M{x-20} {cy-8} q10-12 24-12','#FFFFFF',4.2,.40)+T(f'M{x-16} {cy+14} l14-18','#FFFFFF',3.2,.14)
        else:
            s+=F(d,'#CBE8F6',.16)+T(f'M{x-20} {cy+(22 if k=="leitura" else -9)} q6-9 18-11','#FFFFFF',2.6,.62)+T(f'M{x-14} {cy+(26 if k=="leitura" else 12)} l10-14','#FFFFFF',2.2,.24)
        if k=='sem_aro':
            s+=T(d,'#DCE6EE',1.6,.68)
            s+=T(f'M{x+m*34} {cy-6} L{300+m*100} {cy-8}',c,3.0)+E(x-m*28,cy-4,3.2,5.0,mix(c,'#FFFFFF',.4))
        else:
            s+=T(d,c,esp)+T(f'M{x-22} {cy+(13 if k=="leitura" else -16)} q12-3 26 0',mix(c,'#FFFFFF',.35),1.3,.38)
            yh=cy+12 if k=='leitura' else (cy-22 if k=='gatinho' else cy-8)
            xh=x+m*(35 if k!='gatinho' else 40)
            s+=T(f'M{xh} {yh} L{300+m*100} {cy-10}',c,max(3.2,esp*.65))
        s+=E(x-m*29,cy+2,2.4,4.8,'#FFFFFF',0,.38)
    yp=ey+12 if k=='leitura' else (ey-20 if k=='aviador' else ey-7)
    s+=T(f'M{ex+32} {yp} Q300 {yp-10} {600-ex-32} {yp}',c,max(3.0,esp*.64))
    if k=='aviador': s+=T(f'M{ex+22} {ey-26} H{600-ex-22}',c,3.2)
    if k=='esportivo': s+=T(f'M{ex+30} {ey-18} H{600-ex-30}',c,4.4)
    return s

# ===================== idade =====================
IDADES={'jovem':'Jovem','adulto':'Adulto','idoso':'Idoso'}
def rugas(pk,q):
    s=mix(pk['s'],'#4A2010',.22); lh=pk['l']
    r=T('M262 156 q38-7 76 0 M272 170 q28-5 56 0',s,2.2,.52)+T('M266 159 q34-6 68 0 M274 172 q26-4 52 0',lh,1.6,.22)
    r+=T('M220 241 l-11-4 M220 249 l-12 1 M221 257 l-10 6 M380 241 l11-4 M380 249 l12 1 M379 257 l10 6',s,2.1,.56)
    r+=T('M239 264 q16 9 34 2 M361 264 q-16 9-34 2',s,2.1,.48)+T('M242 262 q15 7 30 2 M358 262 q-15 7-30 2',lh,1.5,.2)
    r+=T('M272 294 q-14 14-12 34 M328 294 q14 14 12 34',s,2.5,.52)+T('M269 294 q-13 13-11 32 M331 294 q13 13 11 32',lh,1.5,.22)
    r+=T(f'M291 {min(q-12,368)} q9 3 18 0',s,2.1,.38)
    return r

# ===================== braco da continencia =====================
def braco_sauda(m,dx,dy,corpo,fem,pk,cor,sombra,manga,punho):
    om,bi,co,an,pu=BRACO[corpo]
    if fem: om,bi,co,an,pu=om*.82,bi*.78,co*.82,an*.8,min(pu,32)*.92
    tx=abs(72*k_de(corpo,470,fem)-10)+18
    X=lambda d:300+m*d
    ex,ey=tx+102+dx*.28,524; W=(X(138),262+dy); E_=(X(ex),ey)
    hb=bi*.50
    def cima(ate=1.0):
        fx=tx+(ex-tx)*ate
        nx0=max(46,tx-24)
        topo=f'M{X(nx0)} 434 C{X(nx0+(tx-nx0)*.48)} 436 {X(tx-2)} 440 {X(tx+18)} 446 C{X(tx+42)} 458 {X(fx-26)} {ey-hb-10} {X(fx)} {ey-hb*.96}'
        if ate>=1: d=topo+f' C{X(ex+co*.70)} {ey-co*.54} {X(ex+co*.64)} {ey+co*.58} {X(ex-4)} {ey+co*.54}'
        else: d=topo+f' Q{X(fx+4)} {ey} {X(fx-3)} {ey+hb*.84}'
        d+=f' C{X(tx+(ex-tx)*.55)} {ey+hb*.70} {X(tx+10)} {ey+hb*.2} {X(tx-20)} {ey+hb*.5}'
        return d, d+f' Q{X(tx-26)} 466 {X(nx0)} 452Z'
    ante=_seg(E_,W,co,an,pu,.36)
    s=_juntos([cima(),(ante,ante)],pk['b'])
    if manga=='curta':
        s+=_juntos([cima(.58)],cor)
        fx=tx+(ex-tx)*.58
        s+=T(f'M{X(fx)} {ey-hb*.92} Q{X(fx+6)} {ey} {X(fx-3)} {ey+hb*.80}',L,2.4,.45)
        s+=T(f'M{X(fx+7)} {ey-hb*.82} Q{X(fx+12)} {ey} {X(fx+4)} {ey+hb*.72}',pk['s'],4.8,.52)
    else:
        fim=_lerp(E_,W,.80 if manga=='longa' else .42)
        wf=(co+(pu*1.12-co)*.80) if manga=='longa' else max(an*1.04,co*1.08)
        sl=_seg(E_,fim,co,max(an*(.95 if manga=='longa' else 1.04),co),wf,.4)
        s+=_juntos([cima(),(sl,sl)],cor)
        ux,uy=_u(E_,W); nx,ny=-uy,ux
        a=(fim[0]+nx*wf*.52,fim[1]+ny*wf*.52); b=(fim[0]-nx*wf*.52,fim[1]-ny*wf*.52)
        s+=T(f'M{_pt(a)} L{_pt(b)}',L,11.5)+T(f'M{_pt(a)} L{_pt(b)}',punho,7.2)+T(f'M{_pt(a)} L{_pt(b)}','#FFFFFF',1.4,.22)
    s+=T(f'M{X(tx+24)} {ey+hb*.60} Q{X(ex-44)} {ey+hb*.64} {X(ex-8)} {ey+co*.26}',sombra if manga!='curta' else pk['s'],max(4.5,bi*.11),.60)
    if corpo=='musculoso':
        op_s=.45 if not fem else .28
        s+=T(f'M{X(tx+34)} 440 Q{X(tx+44)} {ey-8} {X(tx+12)} {ey+8}',sombra,3.5,op_s)+T(f'M{X(tx+52)} {ey-hb*.2} Q{X(ex-46)} {ey-hb*.8} {X(ex-22)} {ey-hb*.2}',sombra if manga!='curta' else pk['s'],3.4,op_s)
    return s,W
