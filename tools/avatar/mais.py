# pecas novas: corpo, cabelos, grisalho, rosto, roupas atuais, itens, fundos e efeitos
import math, re
from d import L,P,F,T,E
W='#C9C5BF'

# ===================== corpo (magro..musculoso, baixo..alto) =====================
CORPOS={'magro':'Magro','medio':'Médio','gordinho':'Gordinho','forte':'Forte','musculoso':'Musculoso'}
ALTURAS={'baixo':'Baixo','medio':'Médio','alto':'Alto'}
_Y=(430,500,640,800,1040)
_K={'magro':(.9,.85,.81,.85,.9),'medio':(1,1,1,1,1),'gordinho':(1.1,1.22,1.4,1.26,1.14),'forte':(1.2,1.2,1.08,1.06,1.06),'musculoso':(1.3,1.25,1.01,1.03,1.07)}
GROSSO={'magro':0,'medio':0,'gordinho':7,'forte':5,'musculoso':10}      # engrossa mangas e antebraco
PESCOCO={'magro':.9,'medio':1,'gordinho':1.3,'forte':1.22,'musculoso':1.4}
ALT={'baixo':.84,'medio':1,'alto':1.1}
def k_de(corpo,y):
    if _KF: return _KF(corpo,y)
    ks=_K[corpo]
    if y<=_Y[0]: return ks[0]
    for i in range(1,len(_Y)):
        if y<=_Y[i]:
            t=(y-_Y[i-1])/(_Y[i]-_Y[i-1]); return ks[i-1]+(ks[i]-ks[i-1])*t
    return ks[-1]
_KF=None
def ponto(corpo,alt,x,y):
    h=ALT[alt]
    return 300+(x-300)*k_de(corpo,y), (440+(y-440)*h if y>440 else y)
_TOK=re.compile(r'[MmLlHhVvCcQqZz]|-?\d*\.?\d+(?:e-?\d+)?')
def _warp_d(d,corpo,alt):
    tk=_TOK.findall(d); i=0; cmd=None; cx=cy=sx=sy=0.0; out=[]
    def num():
        nonlocal i
        v=float(tk[i]); i+=1; return v
    def pt(rel):
        x=num(); y=num()
        return (cx+x,cy+y) if rel else (x,y)
    def w(p): a,b=ponto(corpo,alt,*p); return f'{a:.1f} {b:.1f}'
    while i<len(tk):
        if tk[i].isalpha():
            cmd=tk[i]; i+=1
            if cmd in 'Zz': out.append('Z'); cx,cy=sx,sy; continue
        rel=cmd.islower(); C=cmd.upper()
        if C=='M':
            p=pt(rel); out.append('M'+w(p)); cx,cy=p; sx,sy=p; cmd='l' if rel else 'L'
        elif C=='L': p=pt(rel); out.append('L'+w(p)); cx,cy=p
        elif C=='H': v=num(); p=(cx+v if rel else v,cy); out.append('L'+w(p)); cx,cy=p
        elif C=='V': v=num(); p=(cx,cy+v if rel else v); out.append('L'+w(p)); cx,cy=p
        elif C=='C':
            a=pt(rel); b=pt(rel); p=pt(rel); out.append(f'C{w(a)} {w(b)} {w(p)}'); cx,cy=p
        elif C=='Q':
            a=pt(rel); p=pt(rel); out.append(f'Q{w(a)} {w(p)}'); cx,cy=p
        else: raise ValueError(d)
    return ''.join(out)
def deformar(svg,corpo,alt,kf=None):
    """deforma so o tronco, roupa e pernas; maos e pes nao passam por aqui"""
    global _KF; _KF=kf
    if corpo=='medio' and alt=='medio': return svg
    pes=[]
    def guarda(mt):
        x=float(mt[1]); nx=300+(x-300)*k_de(corpo,1040)
        ny=440+(1040-440)*ALT[alt]
        pes.append(f'<g transform="translate({nx:.1f} {ny:.1f}) scale({mt[2]} 1)">{mt[3]}</g>')
        return f'<pe{len(pes)-1}/>'
    svg=re.sub(r'<g transform="translate\(([\d.]+) 1040\) scale\((-?1) 1\)">(.*?)</g>',guarda,svg)
    svg=_deforma_resto(svg,corpo,alt)
    for i,p in enumerate(pes): svg=svg.replace(f'<pe{i}/>',p)
    return svg
def _deforma_resto(svg,corpo,alt):
    svg=re.sub(r' d="([^"]+)"',lambda m:' d="%s"'%_warp_d(m[1],corpo,alt),svg)
    def el(m):
        x,y,rx=float(m[1]),float(m[2]),float(m[3]); a,b=ponto(corpo,alt,x,y)
        return f'cx="{a:.1f}" cy="{b:.1f}" rx="{rx*(k_de(corpo,y) if rx>30 else 1):.1f}"'
    svg=re.sub(r'cx="([-\d.]+)" cy="([-\d.]+)" rx="([-\d.]+)"',el,svg)
    def rc(m):
        x,y=float(m[1]),float(m[2]); a,b=ponto(corpo,alt,x,y); return f'<rect x="{a:.1f}" y="{b:.1f}"'
    return re.sub(r'<rect x="([-\d.]+)" y="([-\d.]+)"',rc,svg)
def engrossar(d,cor,g,w=3.4):
    if not g: return P(d,cor,w)
    return T(d,L,w+2*g)+T(d,cor,2*g)+F(d,cor)

# ===================== grisalho =====================
GRIS={'':'Sem fios brancos','temporas':'Têmporas brancas','pouco':'Pouco grisalho','meio':'Meio grisalho','muito':'Muito grisalho'}
def _fios(uid,base,nivel):
    n,op={'pouco':(2,.8),'meio':(5,.9),'muito':(10,.95)}[nivel]
    pts=((4,2),(25,18),(14,34),(33,40),(8,22),(30,4),(20,48),(38,26),(2,46),(17,10))
    s=f'<pattern id="g{uid}" patternUnits="userSpaceOnUse" width="42" height="56"><rect width="42" height="56" fill="{base}"/>'
    for x,y in pts[:n]: s+=f'<path d="M{x} {y} q5 7 2 16" fill="none" stroke="{W}" stroke-width="3" stroke-linecap="round" opacity="{op}"/>'
    return s+'</pattern>'
def grisalhar(frag,base,nivel,uid,lados=((214,250),(386,250)),ry=62):
    if not nivel or not frag: return frag
    if nivel=='temporas':
        ds=re.findall(r'<path d="([^"]+)" fill="%s"'%base,frag)
        if not ds: return frag
        s=f'<clipPath id="gt{uid}">'+''.join(f'<path d="{d}"/>' for d in ds)+'</clipPath>'+f'<g clip-path="url(#gt{uid})">'
        for x,y in lados:
            for i,(dx,dy) in enumerate(((-14,-40),(2,-28),(-8,-12),(10,-2),(-16,8),(0,18),(-6,36),(12,26),(8,-46))):
                s+=T(f'M{x+dx} {y+dy} q-4 12 1 27',W,6,1)+T(f'M{x+dx+9} {y+dy+6} q-4 10 1 22',W,4,.9)
        return frag+s+'</g>'
    return _fios(uid,base,nivel)+frag.replace(f'fill="{base}"',f'fill="url(#g{uid})"')

_hn=0
def _mix(a,b,f):
    A=[int(a[i:i+2],16) for i in (1,3,5)]; B=[int(b[i:i+2],16) for i in (1,3,5)]
    return '#'+''.join('%02X'%round(x+(y-x)*f) for x,y in zip(A,B))
def _cab_grad(c,cl,atras=False):
    global _hn; _hn+=1; gid=f'hc{_hn}'
    esc=_mix(c,'#120804',.44 if atras else .30)
    meio=_mix(c,'#120804',.18) if atras else c
    topo=_mix(c,cl,.48) if not atras else c
    s=(f'<linearGradient id="{gid}" x1=".25" y1="0" x2=".75" y2="1">'
       f'<stop offset="0" stop-color="{topo}"/><stop offset=".48" stop-color="{meio}"/><stop offset="1" stop-color="{esc}"/></linearGradient>')
    return s,f'url(#{gid})',esc
def _bar_grad(c,cl):
    global _hn; _hn+=1; gid=f'hb{_hn}'
    topo=_mix(c,cl,.22); esc=_mix(c,'#120804',.36)
    s=(f'<linearGradient id="{gid}" x1=".2" y1="0" x2=".8" y2="1">'
       f'<stop offset="0" stop-color="{topo}"/><stop offset=".46" stop-color="{c}"/><stop offset="1" stop-color="{esc}"/></linearGradient>')
    return s,f'url(#{gid})',esc

# ===================== cabelos novos =====================
CAB_M_NOVOS={'raspado':'Raspado','degrade':'Degradê','social':'Social de lado','para_tras':'Para trás','repartido':'Repartido ao meio','pompadour':'Topete clássico','franja_m':'Franja moderna','americano':'Corte militar','entradas':'Com entradas','ralo':'Calvo com fios','moicano':'Moicano baixo','crespo':'Crespo curto','cacho_curto':'Cachos curtos','dreads':'Dreads','coque_m':'Coque samurai'}
CAB_F_NOVOS={'pixie':'Curtinho','chanel_franja':'Chanel com franja','lob':'Longo nos ombros','ondulado_curto':'Ondulado curto','franja_longa':'Longo com franja','lateral':'Longo de lado','meio_preso':'Meio preso','coque_baixo':'Coque baixo','rabo_alto':'Rabo alto','tranca_coroa':'Trança coroa','duas_trancas':'Duas tranças','nago':'Tranças nagô','puffs':'Dois coques afro','cacho_longo':'Cacheado longo','crespo_f':'Crespo curto'}
def _fios_calota(cl,esc,riscos):
    s=''
    for r in riscos:
        s+=T(r,esc,3.0,.28)+T(r,cl,2.4,.78)
    return s
def _calota(c,cl,d,riscos=(),esc=None):
    gd,fill,ec=_cab_grad(c,cl,False)
    ec=esc or ec
    return gd+P(d,fill,2.7)+_fios_calota(cl,ec,riscos)
def _bolas(pts,bojo):
    d=f'M{pts[0][0]} {pts[0][1]}'
    for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
        dx,dy=x1-x0,y1-y0; n=math.hypot(dx,dy) or 1; nx,ny=dy/n*bojo,-dx/n*bojo
        d+=f' C{x0+nx:.1f} {y0+ny:.1f} {x1+nx:.1f} {y1+ny:.1f} {x1} {y1}'
    return d
def _cc(lista,cl,esc=None):
    """cachos organicos com volume 2.5D, sombra interna e brilho em arco"""
    s=''; sb=esc or _mix(cl,'#120804',.65)
    for x,y,r in lista:
        s+=T(f'M{x-r*.88:.1f} {y+r*.18:.1f} C{x-r*.82:.1f} {y-r*.92:.1f} {x+r*.68:.1f} {y-r*.96:.1f} {x+r*.86:.1f} {y+.12*r:.1f}',cl,max(2.6,r*.28),.84)
        s+=T(f'M{x-r*.55:.1f} {y-r*.55:.1f} C{x-r*.15:.1f} {y-r*.90:.1f} {x+r*.42:.1f} {y-r*.78:.1f} {x+r*.62:.1f} {y-.25*r:.1f}','#FFFFFF',max(1.4,r*.12),.18)
        s+=T(f'M{x-r*.48:.1f} {y+r*.58:.1f} C{x-r*.08:.1f} {y+r*.92:.1f} {x+r*.56:.1f} {y+r*.56:.1f} {x+r*.42:.1f} {y-.08*r:.1f}',sb,max(2.0,r*.22),.48)
    return s
def _crespo_tex(pts,c,cl):
    s=''; esc=_mix(c,'#120804',.42)
    for x,y,r in pts:
        s+=T(f'M{x-r:.1f} {y:.1f} C{x-r*.6:.1f} {y-r*.92:.1f} {x+r*.6:.1f} {y-r*.92:.1f} {x+r:.1f} {y:.1f}',cl,2.4,.68)
        s+=T(f'M{x-r*.5:.1f} {y+r*.38:.1f} Q{x} {y+r*.78:.1f} {x+r*.5:.1f} {y+r*.3:.1f}',esc,2.4,.48)
    return s
def _lados(c,op=.5):
    return F('M205 250 C196 200 200 160 224 140 L236 160 C222 180 216 205 214 232 L212 262Z',c,op)+F('M395 250 C404 200 400 160 376 140 L364 160 C378 180 384 205 386 232 L388 262Z',c,op)
def _luz_corte(d,cl):
    return T(d,cl,2.8,.78)+T(d,'#FFFFFF',1.4,.18)
def _sombra_testa(d,op=.16):
    return F(d,L,op)
FUNDO_LONGO='M300 70 C200 68 172 150 176 236 C178 330 168 420 156 500 C192 524 240 512 260 490 L340 490 C360 512 408 524 444 500 C432 420 422 330 424 236 C428 150 400 68 300 70Z'
CALOTA='M197 250 C182 138 228 80 300 80 C372 80 418 138 403 250 C396 204 384 176 356 152 C338 176 290 190 246 182 C270 172 290 156 300 136 C272 160 232 176 214 194 C204 208 200 228 197 250Z'
CURTO='M202 236 C186 130 232 82 300 82 C368 82 414 130 398 236 C392 206 388 186 376 170 C344 182 270 182 228 160 C214 178 208 204 202 236Z'
REPUXADO='M202 232 C188 130 232 78 300 78 C368 78 412 130 398 232 C392 190 380 152 340 138 C316 130 284 130 260 138 C220 152 208 190 202 232Z'
FRANJA='M199 270 C182 138 228 80 300 80 C372 80 418 138 401 270 C394 228 390 200 386 180 C356 190 332 184 320 176 C308 188 290 190 276 180 C256 190 232 188 216 180 C210 204 206 232 199 270Z'
def cabelo_novo(k,c,cl,tranca):
    global _hn
    if k=='raspado':
        _hn+=1; gid=f'hr{_hn}'
        d='M205 216 C198 132 244 98 300 98 C356 98 402 132 395 216 C388 178 374 152 352 142 C320 132 280 132 248 142 C226 152 212 178 205 216Z'
        gd=(f'<linearGradient id="{gid}" x1="0" y1="0" x2="0" y2="1">'
            f'<stop offset="0" stop-color="{c}" stop-opacity=".72"/><stop offset=".68" stop-color="{c}" stop-opacity=".46"/><stop offset="1" stop-color="{c}" stop-opacity=".18"/></linearGradient>')
        sombra_lin=T('M228 164 C252 142 348 142 372 164',c,2.0,.42)
        brilho_c=T('M256 118 C280 108 318 108 342 118',cl,3.2,.32)
        micro=''
        for x,y in ((244,126),(268,116),(294,112),(320,114),(346,124),(222,150),(378,150),(214,174),(386,174)):
            micro+=E(x,y,1.1,1.3,c,0,.45)
        return '',gd+F(d,f'url(#{gid})')+brilho_c+sombra_lin+micro
    if k=='americano':
        d='M214 190 C208 122 246 84 300 84 C354 84 392 122 386 190 C374 156 346 138 300 138 C254 138 226 156 214 190Z'
        gd,fill,ec=_cab_grad(c,cl,False)
        fade=_lados(c,.26)+T('M215 190 L213 232 M385 190 L387 232',c,2.6,.22)
        sb=_sombra_testa('M218 186 C234 158 262 143 300 143 C338 143 366 158 382 186 C362 150 334 138 300 138 C266 138 238 150 218 186Z',.15)
        return '',gd+sb+fade+P(d,fill,2.6)+_luz_corte('M252 122 C282 106 318 106 348 122',cl)+T('M230 144 C264 128 336 128 370 144',ec,2.2,.35)+_luz_corte('M272 134 C290 128 310 128 328 134',cl)
    if k=='degrade':
        d='M220 174 C208 110 248 76 306 76 C362 74 394 112 380 174 C360 144 334 138 300 140 C268 140 242 150 220 174Z'
        gd,fill,ec=_cab_grad(c,cl,False)
        fade=_lados(c,.40)+F('M210 232 C204 202 206 174 222 154 L228 170 C218 186 214 208 212 246Z',c,.18)+F('M390 232 C396 202 394 174 378 154 L372 170 C382 186 386 208 388 246Z',c,.18)
        sb=_sombra_testa('M226 172 C248 152 274 144 300 144 C332 142 356 148 376 170 C356 142 332 138 300 140 C268 140 244 150 226 172Z',.17)
        return '',gd+sb+fade+P(d,fill,2.7)+_luz_corte('M246 122 C272 94 322 88 362 108',cl)+_luz_corte('M238 144 C264 126 296 118 328 118',cl)+T('M264 138 C294 128 328 128 354 136',ec,2.2,.35)
    if k=='pompadour':
        d='M204 228 C196 146 218 100 250 90 C258 44 350 32 384 78 C408 110 406 156 396 228 C388 188 372 162 344 152 C308 142 266 154 238 168 C218 178 210 198 204 228Z'
        gd,fill,ec=_cab_grad(c,cl,False)
        sb=_sombra_testa('M224 180 C248 162 292 150 338 156 C362 160 380 176 392 204 C382 170 364 154 342 148 C306 140 264 152 238 166 C228 171 222 175 224 180Z',.18)
        fios=_luz_corte('M254 124 C278 72 334 58 370 86',cl)+_luz_corte('M272 140 C304 106 344 100 374 122',cl)+T('M230 156 C244 128 264 116 286 110',cl,2.6,.75)+T('M252 146 C284 128 328 124 362 140',ec,2.4,.35)
        return '',gd+sb+_lados(c,.58)+P(d,fill,2.7)+fios
    if k=='franja_m':
        d='M200 238 C186 124 234 78 302 78 C370 78 416 124 400 238 C390 198 378 178 356 170 C338 176 318 178 294 170 C276 178 258 176 242 168 C222 178 210 202 200 238Z'
        sb=_sombra_testa('M216 196 C236 176 258 182 294 176 C318 184 340 182 362 176 C378 184 388 200 396 226 C388 190 376 174 356 168 C338 174 318 176 294 168 C276 176 258 174 242 166 C224 174 214 186 216 196Z',.17)
        return '',sb+_calota(c,cl,d,('M258 106 C248 130 244 152 246 168','M298 100 C296 128 296 150 294 168','M344 106 C352 130 358 148 360 166','M274 114 C272 136 272 154 270 172'))
    if k=='social':
        sb=_sombra_testa('M214 186 C236 166 286 184 346 184 C368 182 384 190 394 214 C386 182 372 168 354 166 C318 176 266 176 228 158 C220 168 216 176 214 186Z',.14)
        return '',sb+_calota(c,cl,CURTO,('M266 100 C300 118 340 122 380 150','M258 98 C236 114 222 136 214 164','M292 122 C320 132 346 142 368 158'))+T('M262 92 C258 118 250 140 240 160','#F3D9C0',2.4,.62)
    if k=='para_tras':
        gd,fill,ec=_cab_grad(c,cl,False)
        sb=_sombra_testa('M212 200 C226 156 260 140 300 138 C340 140 374 156 388 200 C376 154 348 134 300 132 C252 134 224 154 212 200Z',.14)
        fios=''.join(_luz_corte(d,cl) for d in ('M232 158 C244 120 268 98 298 90','M268 134 C278 110 300 96 328 92','M308 132 C326 108 346 100 366 108','M346 140 C364 122 378 124 388 140'))
        return '',gd+sb+P(REPUXADO,fill,2.6)+fios+T('M246 144 C272 122 328 122 354 144',ec,2.2,.32)
    if k=='repartido':
        d='M200 264 C180 140 230 78 300 90 C370 78 420 140 400 264 C392 212 382 176 344 156 C322 146 308 128 300 110 C292 128 278 146 256 156 C218 176 208 212 200 264Z'
        gd,fill,ec=_cab_grad(c,cl,False)
        sb=_sombra_testa('M212 224 C224 182 246 164 268 156 C284 148 294 134 300 118 C306 134 316 148 332 156 C354 164 376 182 388 224 C380 182 362 160 340 152 C320 144 308 128 300 110 C292 128 280 144 260 152 C238 160 220 182 212 224Z',.15)
        return '',gd+sb+P(d,fill,2.7)+_luz_corte('M286 104 C250 112 220 150 212 196',cl)+_luz_corte('M314 104 C350 112 380 150 388 196',cl)+T('M272 132 C252 144 236 166 226 198 M328 132 C348 144 364 166 374 198',ec,2.2,.32)+T('M300 90 V114',L,2.0,.42)
    if k=='entradas':
        d='M204 240 C188 130 238 86 300 86 C362 86 412 130 396 240 C390 200 386 172 372 152 C352 112 338 116 328 134 C318 150 308 142 300 154 C292 142 282 150 272 134 C262 116 248 112 228 152 C214 172 210 200 204 240Z'
        gd,fill,ec=_cab_grad(c,cl,False)
        sb=_sombra_testa('M224 166 C246 124 262 122 272 138 C282 154 292 146 300 158 C308 146 318 154 328 138 C338 122 354 124 376 166 C356 120 340 116 328 132 C318 148 308 142 300 154 C292 142 282 148 272 132 C260 116 244 120 224 166Z',.12)
        return '',gd+sb+P(d,fill,2.7)+_luz_corte('M262 110 C280 98 320 98 340 110',cl)+T('M276 126 C290 120 310 120 324 126',ec,2.0,.35)
    if k=='ralo':
        gd,fill,ec=_cab_grad(c,cl,False)
        f=gd+P('M206 270 C190 230 192 180 214 154 C216 180 216 200 228 208 C214 214 212 244 206 270Z',fill,2.5)+P('M394 270 C410 230 408 180 386 154 C384 180 384 200 372 208 C386 214 388 244 394 270Z',fill,2.5)
        for d in ('M244 128 C272 104 314 102 342 112','M252 140 C282 118 322 118 352 128','M266 116 C296 98 334 102 356 116','M274 148 C298 132 328 132 350 140'): f+=T(d,ec,2.2,.65)+T(d,c,1.6,.82)
        return '',f
    if k=='moicano':
        d='M246 162 C234 114 258 72 308 64 C346 74 366 112 354 162 C326 140 274 140 246 162Z'
        gd,fill,ec=_cab_grad(c,cl,False)
        sb=_sombra_testa('M248 164 C276 144 324 144 352 164 C324 138 276 138 248 164Z',.16)
        fade=_lados(c,.34)+F('M224 140 C240 110 264 102 270 104 L264 142 C250 146 238 152 230 160Z',c,.32)+F('M376 140 C360 110 336 102 330 104 L336 142 C350 146 362 152 370 160Z',c,.32)
        return '',gd+sb+fade+P(d,fill,2.7)+_luz_corte('M272 138 C266 112 278 92 296 82 M302 136 C300 110 310 90 324 80 M332 140 C338 118 336 102 330 92',cl)
    if k=='crespo':
        pts=[(204,232),(200,196),(206,162),(222,132),(244,110),(270,96),(300,92),(330,96),(356,110),(378,132),(394,162),(400,196),(396,232)]
        d=_bolas(pts,7)+' C388 196 378 174 362 164 C330 154 270 154 238 164 C222 174 212 196 204 232Z'
        gd,fill,ec=_cab_grad(c,cl,False)
        sb=_sombra_testa('M220 190 C236 164 268 158 300 158 C332 158 364 164 380 190 C366 166 334 154 300 154 C266 154 234 166 220 190Z',.16)
        return '',gd+sb+P(d,fill,2.6)+_crespo_tex(((234,142,8),(258,124,8),(286,116,8),(314,116,8),(342,126,8),(366,142,8),(272,140,7),(300,136,7),(328,140,7)),c,cl)
    if k=='cacho_curto':
        pts=[(226,166),(214,136),(234,108),(262,86),(296,78),(332,82),(362,98),(384,124),(382,154),(374,166)]
        d=_bolas(pts,14)+' C350 150 330 160 304 150 C280 162 250 148 226 166Z'
        gd,fill,ec=_cab_grad(c,cl,False)
        sb=_sombra_testa('M228 170 C252 154 282 166 304 154 C330 164 352 154 374 170 C352 148 330 158 304 148 C280 160 250 146 228 170Z',.16)
        return '',gd+sb+_lados(c,.48)+P(d,fill,2.7)+_cc(((244,128,12),(274,106,12),(308,102,12),(342,112,12),(362,138,10),(288,134,10),(322,134,10)),cl,ec)
    if k=='dreads':
        gd_a,fill_a,ec_a=_cab_grad(c,cl,True); gd_f,fill_f,ec_f=_cab_grad(c,cl,False)
        atras=gd_a
        for x0,x1,fim in ((214,182,400),(236,208,420),(364,392,420),(386,418,400),(204,170,350),(396,430,350)):
            d=f'M{x0} 150 C{x1} 220 {x1+(8 if x0<300 else -8)} 300 {x1} {fim}'
            atras+=T(d,L,20)+T(d,ec_a,15)+T(d,c,12)+T(d,cl,2.2,.65)+E(x1,fim-24,8,4.5,'#D9A93C',1.8)
        f=gd_f+P(CURTO,fill_f,2.7)
        for d in ('M230 168 C224 130 250 100 280 90','M258 176 C256 134 272 108 294 92','M298 176 C298 140 302 108 310 90','M340 176 C346 140 336 110 320 92','M374 176 C384 140 364 108 342 94'):
            f+=T(d,L,12)+T(d,ec_f,8.5)+T(d,c,6.5)+T(d,cl,2.0,.82)
        for x,fim in ((208,262),(392,262)):
            d=f'M{x+(10 if x<300 else -10)} 166 C{x-(6 if x<300 else -6)} 196 {x-(4 if x<300 else -4)} 230 {x} {fim}'
            f+=T(d,L,15)+T(d,c,10.5)+T(d,cl,2.1,.8)
        return atras,f
    if k=='coque_m':
        gd_a,fill_a,ec_a=_cab_grad(c,cl,True)
        atras=gd_a+E(300,66,32,27,fill_a,2.7)+T('M276 62 C292 44 316 44 326 62 M282 72 C296 60 310 60 320 72',cl,2.6,.82)+T('M274 78 Q300 88 326 78',ec_a,3,.6)
        return atras,_lados(c,.48)+_calota(c,cl,REPUXADO,('M240 132 C262 104 284 92 298 88','M360 132 C338 104 316 92 302 88'))+T('M272 82 q28 11 56 0',L,7.5)+T('M274 82 q26 10 52 0','#5A3118',4.5)
    if k=='pixie':
        gd_a,fill_a,ec_a=_cab_grad(c,cl,True)
        atras=gd_a+P('M300 76 C216 76 184 146 188 232 C190 270 196 300 214 322 L252 300 L348 300 L386 322 C404 300 410 270 412 232 C416 146 384 76 300 76Z',fill_a,2.9)
        d='M200 270 C182 140 230 80 300 80 C372 80 420 138 400 272 C392 232 386 206 378 190 C350 200 318 196 292 182 C270 196 240 200 220 196 C210 214 206 240 200 270Z'
        sb=_sombra_testa('M216 206 C244 204 274 198 292 188 C320 202 352 206 382 198 C378 188 370 186 350 196 C322 198 298 190 292 182 C270 196 240 200 220 196Z',.15)
        return atras,sb+_calota(c,cl,d,('M366 120 C330 108 286 128 236 182','M380 146 C350 150 316 166 290 180','M276 114 C252 130 230 152 214 182'))
    if k=='chanel_franja':
        gd_a,fill_a,ec_a=_cab_grad(c,cl,True)
        atras=gd_a+P('M300 72 C204 72 176 148 180 232 C182 280 180 320 164 348 C190 374 236 372 256 344 L344 344 C364 372 410 374 436 348 C420 320 418 280 420 232 C424 148 396 72 300 72Z',fill_a,2.9)
        atras+=T('M192 246 C194 290 186 324 176 344 M408 246 C406 290 414 324 424 344',cl,2.6,.65)
        sb=_sombra_testa('M214 186 C236 196 258 194 276 186 C290 196 308 194 320 182 C336 192 362 194 388 186 C382 178 358 188 320 176 C308 188 290 190 276 180 C256 190 232 188 216 180Z',.16)
        return atras,sb+_calota(c,cl,FRANJA,('M250 118 q-10 24-18 46','M304 108 v54','M356 120 q10 22 16 44'))
    if k=='lob':
        gd_a,fill_a,ec_a=_cab_grad(c,cl,True)
        atras=gd_a+P('M300 70 C200 68 172 150 176 236 C178 308 168 366 162 414 C194 432 238 424 256 404 L344 404 C362 424 406 432 438 414 C432 366 422 308 424 236 C428 150 400 68 300 70Z',fill_a,2.9)
        atras+=_luz_corte('M192 260 C196 310 190 356 182 394',cl)+_luz_corte('M408 260 C404 310 410 356 418 394',cl)
        return atras,_calota(c,cl,CALOTA,('M236 112 C268 92 330 90 366 116','M224 150 C252 138 278 124 294 106'))
    if k=='ondulado_curto':
        gd_a,fill_a,ec_a=_cab_grad(c,cl,True)
        atras=gd_a+P('M300 72 C204 70 168 148 176 220 C158 250 184 282 166 312 C152 340 174 362 198 360 L252 342 L348 342 L402 360 C426 362 448 340 434 312 C416 282 442 250 424 220 C432 148 396 70 300 72Z',fill_a,2.9)
        atras+=_luz_corte('M186 240 C172 268 196 294 182 326',cl)+_luz_corte('M414 240 C428 268 404 294 418 326',cl)
        return atras,_calota(c,cl,CALOTA,('M236 114 C272 94 334 94 368 122','M248 144 C274 132 300 124 318 108'))
    if k=='franja_longa':
        gd_a,fill_a,ec_a=_cab_grad(c,cl,True)
        atras=gd_a+P(FUNDO_LONGO,fill_a,2.9)+_luz_corte('M194 260 C196 320 190 380 182 440',cl)+_luz_corte('M406 260 C404 320 410 380 418 440',cl)
        sb=_sombra_testa('M214 186 C236 196 258 194 276 186 C290 196 308 194 320 182 C336 192 362 194 388 186 C382 178 358 188 320 176 C308 188 290 190 276 180 C256 190 232 188 216 180Z',.16)
        f=sb+_calota(c,cl,FRANJA,('M250 118 q-10 24-18 46','M304 108 v54','M356 120 q10 22 16 44'))
        gd_m,fill_m,ec_m=_cab_grad(c,cl,False)
        f+=gd_m
        for x0,m in ((206,1),(394,-1)):
            f+=P(f'M{x0} 220 C{x0-20*m} 270 {x0-16*m} 350 {x0-26*m} 430 C{x0-8*m} 440 {x0+10*m} 420 {x0+12*m} 390 C{x0+6*m} 330 {x0+2*m} 270 {x0} 220Z',fill_m,2.6)
            f+=T(f'M{x0-6*m} 260 C{x0-10*m} 320 {x0-12*m} 370 {x0-12*m} 410',cl,2.2,.7)
        return atras,f
    if k=='lateral':
        gd_a,fill_a,ec_a=_cab_grad(c,cl,True); gd_f,fill_f,ec_f=_cab_grad(c,cl,False)
        atras=gd_a+P('M300 72 C206 72 172 150 178 236 C180 300 168 360 180 400 C210 420 260 400 270 372 L346 356 C380 366 412 350 418 320 C408 290 420 260 420 232 C424 146 394 72 300 72Z',fill_a,2.9)
        f=_calota(c,cl,CALOTA,('M236 112 C268 92 330 90 366 116',))
        f+=gd_f+P('M214 196 C178 260 188 330 172 400 C154 470 170 540 214 572 C216 540 232 546 240 560 C270 500 258 430 246 390 C228 330 214 270 214 196Z',fill_f,2.7)+_luz_corte('M206 270 C204 340 180 420 196 530',cl)+T('M222 320 C232 390 250 450 232 520',ec_f,2.4,.5)
        return atras,f
    if k=='meio_preso':
        gd_a,fill_a,ec_a=_cab_grad(c,cl,True); gd_f,fill_f,ec_f=_cab_grad(c,cl,False)
        atras=gd_a+P(FUNDO_LONGO,fill_a,2.9)+_luz_corte('M194 260 C196 320 190 380 182 440',cl)+_luz_corte('M406 260 C404 320 410 380 418 440',cl)+P('M264 90 C258 50 282 38 300 40 C318 38 342 50 336 90Z',fill_a,2.8)+T('M278 62 q22-14 44 0',cl,2.2)
        mecha=gd_f+P('M252 104 C272 78 328 78 348 104 C332 94 268 94 252 104Z',fill_f,2.2)
        return atras,_calota(c,cl,REPUXADO,('M236 140 C258 108 282 94 298 90','M364 140 C342 108 318 94 302 88'))+mecha+T('M272 88 q28 9 56 0',L,5.6)+T('M274 88 q26 8 52 0','#D9A93C',3.4)+T('M282 86 q18 6 36 0','#FFF4B8',1.4,.75)
    if k=='tranca_coroa':
        gd_a,fill_a,ec_a=_cab_grad(c,cl,True); gd_f,fill_f,ec_f=_cab_grad(c,cl,False)
        atras=gd_a+P(FUNDO_LONGO,fill_a,2.9)+_luz_corte('M194 260 C196 320 190 380 182 440',cl)+_luz_corte('M406 260 C404 320 410 380 418 440',cl)
        topo=gd_f+P('M200 218 C194 128 240 84 300 84 C360 84 406 128 400 218 C390 176 356 150 300 148 C244 150 210 176 200 218Z',fill_f,2.7)
        coroa_t=T('M204 174 C232 104 368 104 396 174',L,20)+T('M204 174 C232 104 368 104 396 174',c,15)
        for dx in (-82,-60,-38,-14,14,38,60,82):
            y=118+(dx*dx)/185
            coroa_t+=T(f'M{300+dx-9} {y+5:.1f} q9 -12 18 0 M{300+dx-7} {y+10:.1f} q7 -9 14 0',cl,2.4,.85)
        return atras,topo+_luz_corte('M244 132 C268 106 286 96 300 92 M356 132 C332 106 314 96 300 92',cl)+coroa_t
    if k=='coque_baixo':
        gd_a,fill_a,ec_a=_cab_grad(c,cl,True)
        atras=gd_a+E(392,330,45,41,fill_a,2.9)+T('M366 318 C382 296 406 302 418 324 M372 346 C388 358 406 356 416 340 M378 332 C394 322 406 324 414 334',cl,2.6,.82)+T('M358 310 C354 330 360 350 374 362',ec_a,3,.5)
        return atras,_calota(c,cl,CALOTA,('M236 112 C268 92 330 90 366 116',))+E(390,296,8.5,8.5,'#D9A93C',2.4)+E(388,293,3,3,'#FFF6CC',0,.75)
    if k=='rabo_alto':
        gd_a,fill_a,ec_a=_cab_grad(c,cl,True)
        atras=gd_a+P('M286 82 C296 30 368 16 418 46 C468 80 470 180 452 250 C440 310 452 344 478 368 C438 394 396 372 394 320 C390 250 432 190 396 118 C372 84 330 80 312 96Z',fill_a,2.9)+_luz_corte('M320 60 C390 36 440 90 438 180 C434 260 426 320 456 366',cl)+T('M396 150 C422 200 402 266 408 324',ec_a,3,.48)
        return atras,_calota(c,cl,REPUXADO,('M244 136 C268 102 300 88 330 84','M300 132 C316 110 330 100 344 94'))+T('M290 80 q20-8 38 8',L,9.5)+T('M290 80 q20-8 38 8','#C0392B',6)+T('M296 76 q14-5 26 4','#F28B82',2,.6)
    if k=='duas_trancas':
        t=tranca(c,cl); gd_a,fill_a,ec_a=_cab_grad(c,cl,True); gd_f,fill_f,ec_f=_cab_grad(c,cl,False)
        atras=gd_a+P('M300 74 C206 74 178 146 184 232 C186 290 180 330 196 362 C226 380 260 372 278 350 L322 350 C340 372 374 380 404 362 C420 330 414 290 416 232 C422 146 394 74 300 74Z',fill_a,2.9)
        d='M200 252 C184 140 230 82 300 82 C370 82 416 140 400 252 C390 196 362 152 300 122 C238 152 210 196 200 252Z'
        return atras,gd_f+P(d,fill_f,2.7)+T('M300 86 V122',L,2.4)+_luz_corte('M236 130 C254 112 274 100 290 96 M364 130 C346 112 326 100 310 96',cl)+t+f'<g transform="translate(600 0) scale(-1 1)">{t}</g>'
    if k=='nago':
        gd_a,fill_a,ec_a=_cab_grad(c,cl,True); gd_f,fill_f,ec_f=_cab_grad(c,cl,False)
        atras=gd_a
        for x0,m in ((194,-1),(406,1)):
            for dx,fim in ((0,432),(18*-m,412)):
                d=f'M{x0+dx} 186 C{x0+dx+12*m} 266 {x0+dx+4*m} 346 {x0+dx+14*m} {fim}'
                atras+=T(d,L,14.5)+T(d,c,10)+T(d,cl,2.4,.8).replace('stroke-linecap','stroke-dasharray="4 10" stroke-linecap')+E(x0+dx+14*m,fim,7.5,6.5,'#D9A93C',2.0)
        f=gd_f+P(CURTO,fill_f,2.7)
        for d in ('M222 196 C220 140 246 104 282 88','M252 172 C252 130 270 100 296 88','M294 174 C296 140 300 108 304 86','M336 174 C340 140 328 106 312 88','M372 176 C380 140 354 104 322 88'): f+=T(d,'#C98A5E',2.4,.55)+T(d,cl,3.4,.68).replace('stroke-linecap','stroke-dasharray="3 9" stroke-linecap')
        return atras,f
    if k=='puffs':
        gd_a,fill_a,ec_a=_cab_grad(c,cl,True)
        atras=gd_a
        for cx in (196,404):
            pts=[(cx+56*math.cos(t*math.pi/5),104+54*math.sin(t*math.pi/5)) for t in range(11)]
            pts=[(round(x),round(y)) for x,y in pts]
            atras+=P(_bolas(pts,16)+'Z',fill_a,2.8)+_cc(((cx-22,84,12),(cx+20,88,12),(cx-4,116,12),(cx+22,124,10),(cx-28,118,10)),cl,ec_a)
        return atras,_calota(c,cl,REPUXADO,('M300 80 V132',))+E(238,122,16,9,'#D9A93C',2.4)+E(362,122,16,9,'#D9A93C',2.4)
    if k=='cacho_longo':
        gd_a,fill_a,ec_a=_cab_grad(c,cl,True); gd_f,fill_f,ec_f=_cab_grad(c,cl,False)
        v=[(250,500),(200,520),(160,494),(148,450),(164,412),(138,372),(160,330),(140,286),(162,246),(160,196),(180,146),(214,102),(260,74),(312,68),(364,82),(408,116),(434,170),(440,226),(460,270),(440,316),(462,362),(436,404),(454,446),(436,492),(398,520),(350,500)]
        atras=gd_a+P(_bolas(v,17)+' Z',fill_a,2.9)+_cc(((176,300,15),(180,360,15),(196,420,14),(176,462,13),(218,488,13),(424,300,15),(420,360,15),(404,420,14),(424,462,13),(382,488,13),(180,240,13),(420,240,13),(224,450,12),(376,450,12)),cl,ec_a)
        fora=[(204,268),(190,230),(188,190),(200,150),(222,118),(254,96),(296,84),(340,92),(374,110),(398,142),(412,190),(410,230),(396,268)]
        d=_bolas(fora,15)+' C388 220 374 186 344 170 C318 184 298 160 280 172 C254 184 232 172 224 188 C214 206 208 234 204 268Z'
        return atras,gd_f+P(d,fill_f,2.7)+_cc(((222,160,14),(252,124,14),(292,112,14),(334,118,14),(368,142,13),(392,186,12),(206,210,12),(280,146,11),(318,144,11)),cl,ec_f)
    if k=='crespo_f':
        gd_f,fill_f,ec_f=_cab_grad(c,cl,False)
        pts=[(196,286),(180,244),(176,196),(186,150),(212,112),(250,86),(300,78),(350,86),(388,112),(414,150),(424,196),(420,244),(404,286)]
        d=_bolas(pts,8)+' C394 230 386 190 366 172 C330 154 270 154 234 172 C214 190 206 230 196 286Z'
        sb=_sombra_testa('M216 196 C234 174 268 158 300 158 C332 158 366 174 384 196 C374 174 340 154 300 154 C260 154 226 174 216 196Z',.15)
        return '',gd_f+sb+P(d,fill_f,2.6)+_crespo_tex(((214,160,9),(242,122,9),(280,104,9),(320,104,9),(358,122,9),(386,160,9),(204,210,8),(396,210,8)),c,cl)+T('M228 150 C270 124 330 124 372 150',L,9)+T('M228 150 C270 124 330 124 372 150','#D9A93C',6.0)+T('M244 142 C276 126 324 126 356 142','#FFF4B8',2.0,.7)
    return None

# ===================== olhos, sobrancelha, nariz, boca, barba =====================
OLHOS_NOVOS={'oriental':('Oriental',27,12,11,238,256,'p',1),'oriental_grande':('Oriental aberto',26,16,12.5,238,256,'p',1),'aberto':('Bem aberto',28,23,14,239,256,'a',0),
 'fechado':('Semicerrado',27,10,11.5,239,256,'a',0),'alongado':('Alongado',31,15,13,237,254,'a',0),'gatinho':('Gatinho',27,16,12.5,237,256,'p',0),'pesado':('Pálpebra caída',27,13,12,239,256,'m',1),'expressivo':('Expressivo',27,19,13.5,237,256,'a',1),'caido':('Sereno caído',27,15,12,240,256,'s',1),'feliz':('Sorridente',26,14,0,238,256,'f',0)}
SOBR_NOVAS={'angulada':'Angulada','suave':'Suave','alta':'Alta','curta':'Curta','cheia':'Cheia','unidas':'Quase unidas'}
def sobr_nova(k,c):
    cl=_mix(c,'#FFFFFF',.26)
    def par(d,fios=''):
        sb=T('M228 210 Q256 202 284 206',L,5.5,.07)
        return sb+d+fios+f'<g transform="translate(600 0) scale(-1 1)">{sb+d+fios}</g>'
    if k=='angulada': return par(P('M227 209 C240 200 252 192 262 189 L286 202 C276 200 268 197 262 198 C248 201 238 206 227 209Z',c,2.4),T('M236 204 L258 193 M264 193 L280 200',cl,1.4,.42))
    if k=='suave': return par(P('M232 206 C246 196 264 195 280 200 C272 204 252 202 232 206Z',c,2.1),T('M240 201 Q258 196 274 200',cl,1.2,.4))
    if k=='alta': return par(P('M226 194 C244 176 268 175 285 187 C272 184 250 185 226 194Z',c,2.2),T('M236 187 Q256 178 278 184',cl,1.3,.42))
    if k=='curta': return par(P('M240 204 C252 193 268 193 280 201 C268 202 252 202 240 204Z',c,2.2),T('M246 199 Q260 194 274 199',cl,1.2,.4))
    if k=='cheia': return par(P('M224 205 C234 186 270 188 287 199 C288 206 284 210 276 208 C258 204 244 204 232 212 C226 213 223 210 224 205Z',c,2.4),T('M232 199 Q254 190 278 200',cl,1.5,.45))
    if k=='unidas': return par(P('M226 206 C246 192 272 193 292 203 L292 209 C272 202 248 203 226 206Z',c,2.4),T('M236 201 Q260 194 284 203',cl,1.4,.42))+T('M288 206 q12 2 24 0',c,2.4,.52)
NARIZ_NOVOS={'pequeno':'Pequeno','achatado':'Achatado','comprido':'Comprido','botao':'Botão','marcado':'Marcado'}
def nariz_novo(k,pk): return ''
BOCA_NOVA={'meio':'Meio sorriso','largo':'Sorriso largo','aberto':'Sorrisão','cantando':'Cantando','contente':'Contente','concentrado':'Concentrado'}
def boca_nova(k,m,cor,pk): return ''
BARBA_NOVA={'cavanhaque':'Cavanhaque','van':'Cavanhaque e bigode','ancora':'Âncora','costeletas':'Costeletas','bigode_fino':'Bigode fino','desenhada':'Desenhada'}
def barba_nova(k,c,cl,big):
    """(barba atras da boca, bigode) ; 2.5D com degrade vertical, sombra sob labio e fios finos"""
    gd,fill,ec=_bar_grad(c,cl)
    sb_labio=F('M282 346 Q300 353 318 346 Q300 356 282 346Z',L,.18)
    queixo='M266 364 C276 372 290 368 300 370 C310 368 324 372 334 364 C338 396 322 414 300 416 C278 414 262 396 266 364Z'
    if k=='cavanhaque':
        mosc='M292 346 Q300 350 308 346 L305 362 H295Z'
        return gd+sb_labio+F(mosc,fill)+P(queixo,fill,2.8)+T('M286 380 C288 394 292 402 295 408 M314 380 C312 394 308 402 305 408 M300 376 V410',cl,2.2,.82)+T('M276 384 L282 404 M324 384 L318 404',ec,2.0,.45),''
    if k=='van':
        q_vd='M270 368 C280 374 292 370 300 372 C308 370 320 374 330 368 C332 398 318 418 300 420 C282 418 268 398 270 368Z'
        mosc='M293 348 Q300 352 307 348 L304 366 H296Z'
        gdb,fillb,ecb=_bar_grad(c,cl)
        big_vd=gdb+P('M300 308 C284 299 260 304 246 322 C264 318 282 325 300 320 C318 325 336 318 354 322 C340 304 316 299 300 308Z',fillb,2.6)+T('M294 311 C278 307 264 310 256 317 M306 311 C322 307 336 310 344 317',cl,1.8,.75)
        return gd+sb_labio+F(mosc,fill)+P(q_vd,fill,2.8)+T('M286 382 L290 408 M314 382 L310 408 M300 378 V412',cl,2.1,.8)+T('M278 386 L284 406 M322 386 L316 406',ec,2.0,.45),big_vd
    if k=='ancora':
        q_an='M244 344 C264 386 286 394 300 394 C314 394 336 386 356 344 C346 384 324 414 300 416 C276 414 254 384 244 344Z'
        vert='M292 346 H308 L306 394 H294Z'
        gdb,fillb,ecb=_bar_grad(c,cl)
        big_an=gdb+P('M300 310 C284 302 268 306 258 319 C272 316 286 320 300 317 C314 320 328 316 342 319 C332 306 316 302 300 310Z',fillb,2.5)+T('M292 312 C280 309 270 312 264 316 M308 312 C320 309 330 312 336 316',cl,1.7,.72)
        return gd+sb_labio+P(q_an,fill,2.7)+P(vert,fill,2.4)+T('M282 392 Q300 402 318 392',cl,2.2,.8)+T('M260 372 Q278 394 294 402 M340 372 Q322 394 306 402',ec,2.0,.42),big_an
    if k=='costeletas':
        cs=F('M207 244 C207 278 214 310 225 332 L236 326 C228 308 222 282 219 246Z',c,.24)+P('M206 240 C206 276 212 312 224 334 L238 326 C230 308 224 282 220 242Z',fill,2.5)+T('M214 268 L226 324',cl,1.8,.65)
        return gd+cs+f'<g transform="translate(600 0) scale(-1 1)">{cs}</g>',''
    if k=='bigode_fino':
        gdb,fillb,ecb=_bar_grad(c,cl)
        return '',gdb+P('M300 312 C286 304 270 308 258 322 C272 318 286 320 300 317 C314 320 328 318 342 322 C330 308 314 304 300 312Z',fillb,2.5)+T('M293 313 Q276 310 264 318 M307 313 Q324 310 336 318',cl,1.6,.72)
    if k=='desenhada':
        d='M212 258 C216 340 254 392 300 394 C346 392 384 340 388 258 C380 318 360 346 338 344 C330 312 314 306 300 310 C286 306 270 312 262 344 C240 346 220 318 212 258Z'
        fade=F('M212 258 C222 308 242 340 262 338 C272 304 288 300 300 305 C312 300 328 304 338 338 C358 340 378 308 388 258 C380 316 360 344 338 342 C330 310 314 305 300 309 C286 305 270 310 262 342 C240 344 220 316 212 258Z',c,.26)
        return gd+sb_labio+fade+P(d,fill,2.6)+T('M244 352 Q266 372 288 378 M356 352 Q334 372 312 378',cl,2.1,.78)+T('M228 330 Q254 374 294 388 M372 330 Q346 374 306 388',ec,2.2,.4),big

# ===================== roupas atuais =====================
ATUAIS={'social':'Terno','terno_slim':'Terno slim','terno_classico':'Terno de pastor','sobretudo':'Sobretudo','jaleco':'Jaleco','camisa':'Camisa social','polo':'Polo e calça','camiseta':'Camiseta','blazer':'Blazer e saia','blusa_saia':'Blusa e saia','vestido_midi':'Vestido midi','vestido_social':'Vestido de gala'}
ATUAIS_M=('social','terno_slim','terno_classico','sobretudo','jaleco','camisa','polo','camiseta')
ATUAIS_F=('social','terno_slim','sobretudo','jaleco','camisa','polo','camiseta','blazer','blusa_saia','vestido_midi','vestido_social')
CURTA_MANGA=('polo','camiseta')
def _sapato(cx,lado,cor,bico):
    global _hn; _hn+=1; gid=f'sp{_hn}'
    # diferencia tenis esportivo (sola branca/camiseta/moletom) de sapato social (salto e costura) com brilho 2.5D
    tenis=cor.upper() in ('#F1EEE8','#FFFFFF','#EAE4D7')
    topo=_mix(cor,'#FFFFFF',.22); esc=_mix(cor,'#120804',.35)
    gd=f'<linearGradient id="{gid}" x1="0" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="{topo}"/><stop offset=".52" stop-color="{cor}"/><stop offset="1" stop-color="{esc}"/></linearGradient>'
    if tenis:
        b='M-22 18 C-26 26 -42 32 -40 44 C-38 52 -4 54 22 50 C30 46 28 28 22 18Z'
        s=gd+E(0,51,56,9,'#000',0,.17)+P(b,f'url(#{gid})',2.6)
        s+=F('M-40 34 C-36 30 -28 29 -23 36 L-39 42Z','#DCE1E7',.82)+T('M-34 33 C-30 31 -26 32 -23 35','#FFFFFF',1.4,.55)
        s+=P('M-40 42 C-18 48 6 48 25 42 L23 51 C4 56 -32 56 -40 47Z','#FFFFFF',2.3)
        s+=T('M-37 46 C-16 51 6 51 22 46','#CFD5DF',1.6)+F('M-38 49 C-16 54 6 54 22 49 L21 52 C4 56 -30 56 -38 49Z','#AAB2BE',.55)
        s+=T('M-22 25 L-13 28 M-25 30 L-16 33 M-28 35 L-19 38','#8E97A4',2.0)+T('M-18 22 Q-2 26 16 22',esc,1.6,.45)
        return f'<g transform="translate({cx} 1040) scale({lado} 1)">{s}</g>'
    s=gd+E(0,51,56,9,'#000',0,.17)+P(f'M-22 18 C-{26+bico} 26 -{40+bico} 34 -{38+bico} 46 C-{36+bico} 56 4 56 22 52 C32 48 30 28 22 18Z',f'url(#{gid})',2.6)
    s+=F(f'M-{36+bico} 47 C-16 54 6 54 24 48 L22 53 C4 58 -30 58 -{36+bico} 47Z','#000',.45)+F('M6 49 h18 v5 h-16Z','#000',.35)
    s+=T(f'M-{34+bico} 45 C-14 51 6 51 22 46','#9A6F44',1.5,.6)
    s+=T('M-24 31 C-10 27 2 28 12 31','#FFFFFF',2.0,.36)+T(f'M-{30+bico} 42 q10 -4 20 -2','#FFFFFF',1.8,.28)+T('M-16 20 Q0 25 18 20',L,1.6,.35)
    return f'<g transform="translate({cx} 1040) scale({lado} 1)">{s}</g>'
def _sapatilha(cx,lado,cor):
    global _hn; _hn+=1; gid=f'sa{_hn}'
    salto=cor.upper()=='#B98A34'
    topo=_mix(cor,'#FFFFFF',.28); esc=_mix(cor,'#120804',.38)
    gd=f'<linearGradient id="{gid}" x1="0" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="{topo}"/><stop offset=".55" stop-color="{cor}"/><stop offset="1" stop-color="{esc}"/></linearGradient>'
    s=gd+E(0,50,40,8.5,'#000',0,.17)
    s+=P('M-16 20 C-18 30 -34 35 -33 45 C-31 54 4 54 17 48 C23 40 18 28 16 20Z',f'url(#{gid})',2.5)
    if salto: s+=P('M12 46 L16 54 L22 53 L20 43Z',esc,2.1)
    s+=F('M-31 45 C-16 51 4 51 16 46 L15 49 C3 53 -26 53 -31 45Z','#000',.32)
    s+=T('M-17 31 C-6 38 6 36 16 26','#000',1.8,.25)+T('M-26 42 C-14 38 -3 40 8 38','#FFFFFF',2.0,.42)
    return f'<g transform="translate({cx} 1040) scale({lado} 1)">{s}</g>'
def pes_atuais(k,sexo,cor_calca):
    if sexo=='f' and k not in ('polo','camiseta'):
        cor='#3A1C14' if k!='vestido_social' else '#B98A34'
        return _sapatilha(266,1,cor)+_sapatilha(334,-1,cor)
    cor={'terno_classico':'#5A3018','camiseta':'#F1EEE8','polo':'#6B3A1E'}.get(k,'#201512')
    bico=8 if k=='terno_slim' else 0
    return _sapato(258,1,cor,bico)+_sapato(342,-1,cor,bico)
def calca(k,c,s):
    larg={'terno_slim':30,'terno_classico':52,'social':44,'sobretudo':44,'jaleco':42,'camisa':40,'polo':40,'camiseta':36}.get(k,40)
    fim=1062
    r=P(f'M228 632 C262 640 338 640 372 632 C378 720 {342+larg+2} 900 {340+larg} {fim} L{344} {fim} C336 920 314 800 302 740 L298 740 C286 800 264 920 256 {fim} L{260-larg} {fim} C{258-larg} 900 222 720 228 632Z',c,2.9)
    r+=F(f'M232 660 C228 780 {264-larg} 940 {266-larg} 1054 L{276-larg} 1054 C248 920 254 780 262 672Z',s,.72)+F('M300 740 C316 800 334 920 344 1056 L356 1056 C346 920 326 800 300 700Z',s,.72)
    r+=T(f'M{262-larg/2} 790 L{258-larg/2} 1030 M{338+larg/2} 790 L{342+larg/2} 1030',s,2.6,.78)+T('M300 660 V736',L,2.4,.85)
    return r
def saia(c,s,d,longa=1000,roda=60):
    r=P(f'M232 624 C270 640 330 640 368 624 C396 720 {368+roda} 880 {372+roda} {longa} C340 {longa+22} 260 {longa+22} {228-roda} {longa} C{232-roda} 880 204 720 232 624Z',c,2.9)
    r+=F(f'M244 660 C222 780 {236-roda} 900 {236-roda} {longa-6} L{268-roda} {longa+4} C250 900 254 780 270 668Z',s,.72)
    r+=T(f'M282 670 C270 780 262 900 {264-roda/2} {longa+4} M322 670 C336 780 340 900 {342+roda/2} {longa+4}',d,2.6,.78)
    return r
def pernas_f(pk,y0):
    b=pk['b']; sk=pk['s']; l=pk['l']; r=''
    for x in (268,332):
        r+=P(f'M{x-19} {y0} C{x-18} 1010 {x-13} 1030 {x-13} 1062 L{x+13} 1062 C{x+13} 1030 {x+18} 1010 {x+19} {y0}Z',b,2.7)
        r+=F(f'M{x-17} {y0+6} C{x-16} 990 {x-11} 1020 {x-11} 1058 L{x-4} 1058 C{x-6} 1010 {x-8} 980 {x-7} {y0+6}Z',sk,.38)
        r+=T(f'M{x-6} {y0+18} Q{x} {y0+24} {x+6} {y0+18}',sk,2.0,.42)+T(f'M{x+2} {y0+28} V1032',l,2.4,.28)
    return r
def _tronco(sexo,barra=660):
    # ombros anatomicamente arredondados (evita bicos/orelhas acima dos bracos)
    if sexo=='f':
        return f'M254 426 C272 454 286 466 300 468 C314 466 328 454 346 426 C370 432 384 450 384 480 C388 524 378 566 368 610 C376 634 380 646 380 {barra} C330 {barra+14} 270 {barra+14} 220 {barra} C220 646 224 634 232 610 C222 566 212 524 216 480 C216 450 230 432 254 426Z'
    return f'M252 426 C270 456 286 470 300 472 C314 470 330 456 348 426 C374 432 386 452 386 484 C390 540 382 600 376 {barra} C330 {barra+14} 270 {barra+14} 224 {barra} C218 600 210 540 214 484 C214 452 226 432 252 426Z'
def _tronco_borda(sexo,barra=660):
    # contorno externo do tronco (ombros, laterais e barra) sem fechar com traco horizontal pelo pescoco
    if sexo=='f':
        return f'M346 426 C370 432 384 450 384 480 C388 524 378 566 368 610 C376 634 380 646 380 {barra} C330 {barra+14} 270 {barra+14} 220 {barra} C220 646 224 634 232 610 C222 566 212 524 216 480 C216 450 230 432 254 426'
    return f'M348 426 C374 432 386 452 386 484 C390 540 382 600 376 {barra} C330 {barra+14} 270 {barra+14} 224 {barra} C218 600 210 540 214 484 C214 452 226 432 252 426'
def roupa_atual(k,sexo,pk,cor,cor2,PANO):
    c,s,d=PANO[cor]; c2,s2,d2=PANO[cor2]; fem=sexo=='f'; r=''
    terno=k in ('social','terno_slim','terno_classico','blazer')
    saia_=fem and k in ('social','terno_slim','camisa','blazer','blusa_saia')
    if k in ('vestido_midi','vestido_social'):
        longa=1030 if k=='vestido_social' else 950
        if k=='vestido_midi': r+=pernas_f(pk,920)
        r+=pes_atuais(k,sexo,None)
        r+=saia(c,s,d,longa,78 if k=='vestido_social' else 52)
    elif saia_:
        sc=(c,s,d) if terno else (c2,s2,d2)
        r+=pernas_f(pk,920)+pes_atuais(k,sexo,None)+saia(*sc,longa=955,roda=18 if terno else 46)
    else:
        cc=(c,s) if terno else (c2,s2)
        r+=pes_atuais(k,sexo,cc[0])+calca(k,*cc)
    if terno:
        global _hn; _hn+=1; tid=f'tr{_hn}'
        barra={'terno_classico':752,'terno_slim':690,'social':722,'blazer':700}[k]
        td=_tronco(sexo,barra)
        r+=(f'<linearGradient id="{tid}" x1="0" y1="0" x2="1" y2=".15"><stop offset="0" stop-color="#000" stop-opacity=".14"/><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset=".7" stop-color="#FFF" stop-opacity=".15"/><stop offset="1" stop-color="#000" stop-opacity=".08"/></linearGradient>'
            +F(td,c)+F(td,f'url(#{tid})')+T(_tronco_borda(sexo,barra),L,3.0)+F(f'M232 470 C216 560 226 640 230 {barra-6} L248 {barra+2} C244 600 246 530 252 480Z',s,.72))
        fundo_v=590 if k!='terno_classico' else 610
        r+=P(f'M252 444 L300 {fundo_v} L348 444 C330 464 316 470 300 470 C284 470 270 464 252 444Z','#F7F5F0',2.5)
        if k=='terno_classico':
            r+=P(f'M262 512 L300 {fundo_v} L338 512 L346 {barra-30} L300 {barra-6} L254 {barra-30}Z',s,2.5)
            for y in (636,672,708): r+=E(300,y,5.6,5.6,'#D9B25A',2.0)
        if not fem:
            lg={'terno_slim':8,'social':13,'terno_classico':18,'blazer':12}[k]
            r+=P(f'M{300-lg*.7} 470 h{lg*1.4} l-3 14 L{300+lg} 566 L300 {fundo_v-4} L{300-lg} 566 L{300-lg*.7+3} 484Z',c2,2.4)
        abre={'terno_slim':22,'social':30,'terno_classico':44,'blazer':30}[k]
        for m in (1,-1):
            X=lambda x:300+(x-300)*m
            r+=P(f'M{X(250)} 440 L{X(300)} {fundo_v+4} L{X(300-abre)} {fundo_v-24} L{X(300-abre-18)} 530 L{X(300-abre-4)} 520 L{X(236)} 446Z',c,2.6)
            r+=T(f'M{X(250)} 440 L{X(300-abre-4)} 520',d,2.0,.78)
        r+=T(f'M300 {fundo_v+4} V{barra+6}',L,2.6)
        for y in ((fundo_v+40,) if k!='social' else (fundo_v+36,fundo_v+84)): r+=E(312,y,6.4,6.4,'#261812' if cor!='preto' else '#8A8A8A',2.0)+E(310,y-2,1.6,1.6,'#FFFFFF',0,.55)
        r+=T(f'M246 {barra-70} h36 M318 {barra-70} h36',s if cor!='preto' else d,3.2)
        if k in ('terno_classico','social'): r+=P('M330 536 l28 -6 v10 l-10 6 -6 -5 -6 8Z','#F7F5F0',2.2)
    return r

# ===================== roupas biblicas extras =====================
BIBLICAS_NOVAS={'pescador':'Pescador','nobre':'Nobre','viajante':'Viajante','nupcial':'Festa hebraica','centuriao':'Centurião','diaconisa':'Manto bordado'}

# ===================== itens =====================
ITENS_NOVOS={'biblia':'Bíblia','tablet':'Bíblia digital','microfone':'Microfone','baqueta':'Baquetas','violao':'Violão','pandeiro':'Pandeiro','flauta':'Flauta','flores':'Flores','calice':'Cálice','pomba':'Pomba','cruz':'Cruz','tocha':'Tocha acesa','ramo_oliveira':'Ramo de oliveira','trombeta':'Trombeta de prata','pao_peixe':'Pães e peixes'}
POSE_NOVA={'biblia':'abraco','tablet':'abraco','violao':'abraco','pandeiro':'abraco','microfone':'haste','baqueta':'haste','flauta':'haste','flores':'haste','cruz':'haste','tocha':'haste','ramo_oliveira':'haste','calice':'palma','pomba':'palma','trombeta':'palma','pao_peixe':'palma'}
def _ig(a,b,c3='',hor=True):
    global _hn; _hn+=1; gid=f'it{_hn}'
    x2,y2=('1','0') if hor else ('0','1')
    stops=(f'<stop offset="0" stop-color="{a}"/><stop offset=".52" stop-color="{b}"/><stop offset="1" stop-color="{c3}"/>' if c3 else f'<stop offset="0" stop-color="{a}"/><stop offset="1" stop-color="{b}"/>')
    return f'url(#{gid})',f'<linearGradient id="{gid}" x1="0" y1="0" x2="{x2}" y2="{y2}">{stops}</linearGradient>'
def item_novo(k,fase=None):
    fl=math.sin(2*math.pi*fase) if fase is not None else 0
    f2=math.cos(4*math.pi*fase) if fase is not None else 0
    if k=='biblia':
        u,df=_ig('#7E2318','#5A1A12','#3E100A'); ug,dfg=_ig('#FFF0BE','#D9A93C','#9C7220',False)
        s='<g transform="translate(350 562) rotate(8)">'+df+dfg+P('M-60 -92 h112 q10 0 10 10 v168 q0 8 -10 8 h-112Z','#F3E3BC',2.8)+T('M54 -84 v164','#C9B282',2)+T('M50 -80 v156','#FFFDF4',1.4,.8)
        s+=P('M-70 -98 h112 q8 0 8 8 v170 q0 8 -8 8 h-112 q-8 0 -8 -8 v-170 q0 -8 8 -8Z',u,3.0)
        s+=F('M-76 -92 h14 v172 h-14Z','#3E100A',.55)+T('M-60 -96 V86','#8C2418',3.4)+T('M-46 -82 h82 v150 h-82z',ug,2.6)
        s+=T('M-5 -56 v62 M-24 -36 h38',ug,8.5)+P('M10 88 h16 v30 l-8 -8 -8 8Z','#C0392B',2.4)+T('M-5 -54 v58 M-22 -36 h34','#FFF6D6',2.2,.75)
        return s+'</g>'
    if k=='tablet':
        u,df=_ig('#323846','#20242E','#151820'); up,dfp=_ig('#FFFDF6','#F8EED8')
        s='<g transform="translate(350 564) rotate(7)">'+df+dfp
        s+=P('M-66 -92 h132 q10 0 10 10 v170 q0 10 -10 10 h-132 q-10 0 -10 -10 v-170 q0 -10 10 -10Z',u,3.0)
        s+=P('M-56 -78 h112 v146 h-112Z',up,2.2)+T('M0 -76 V66','#C9B89A',2)
        for y in (-56,-40,-24,-8,8,24,40): s+=T(f'M-46 {y} h36 M10 {y} h36','#8A7860',2.4)
        s+=T('M28 -60 v16 M22 -54 h12','#B88A30',2.6)+F('M-54 -76 h36 l-16 142 h-20Z','#FFFFFF',.16)+E(0,78,5,5,'#8D97A4')
        return s+'</g>'
    if k=='violao':
        u,df=_ig('#E6A254','#C8803A','#86481E'); un,dfn=_ig('#6E3E1F','#4E2912','#34190A')
        s='<g transform="translate(356 606) rotate(-46) scale(.9)">'+df+dfn
        s+=P('M-12 -250 h24 v200 h-24Z',un,2.9)+P('M-19 -300 h38 l-4 54 h-30Z','#3A1C0C',2.9)
        for y in (-290,-272,-256): s+=E(-24,y,6,5,'#D9B25A',2.2)+E(24,y,6,5,'#D9B25A',2.2)
        s+=P('M0 -84 C50 -86 66 -52 54 -22 C46 0 54 8 76 30 C102 62 84 128 0 132 C-84 128 -102 62 -76 30 C-54 8 -46 0 -54 -22 C-66 -52 -50 -86 0 -84Z',u,3.2)
        s+=F('M-70 40 C-90 70 -70 118 -10 126 C-52 104 -66 76 -70 40Z','#7C411A',.72)+F('M36 -60 C50 -40 48 -14 68 38 C56 12 40 -20 36 -60Z','#FFE0B2',.48)
        s+=E(0,8,31,31,'#E9BC4A',2.4)+E(0,8,25,25,'#2D160A',2.8)+P('M-30 72 h60 v14 h-60Z','#3A1C0C',2.4)
        s+=T('M-7 -290 V74 M0 -290 V74 M7 -290 V74','#FFF4CC',1.6)
        return s+'</g>'
    if k=='pandeiro':
        u,df=_ig('#C67638','#A45B26','#7A3E16'); up,dfp=_ig('#FFF7E2','#EFE0BC','#D8C398',False)
        s=df+dfp+E(348,558,86,86,u,3.2)+E(348,558,66,66,up,2.8)+F('M300 520 C318 500 352 494 378 502 C346 506 318 522 304 548Z','#FFFFFF',.75)
        for a in range(0,360,45):
            x=348+76*math.cos(math.radians(a)); y=558+76*math.sin(math.radians(a))
            s+=f'<g transform="rotate({a+90} {x:.1f} {y:.1f})">'+E(x,y,15,6,'#D4A438',2.2)+E(x,y+2,13,4,'#FFE28A',1.5)+'</g>'
        return s
    if k=='microfone':
        u,df=_ig('#3A404D','#22252D','#14161B'); uc,dfc=_ig('#E4EBF2','#B9C2CD','#7D8794')
        s=df+dfc+P('M477 492 h24 l-4 138 q-8 10 -16 0Z',u,2.8)+F('M482 498 h6 l-1 124 h-4Z','#6C7384',.7)+E(489,544,4,4,'#38D399')
        s+=P('M473 480 h32 v15 h-32Z',uc,2.5)+E(489,452,30,32,uc,3.0)
        s+=T('M466 438 h46 M462 452 h54 M468 466 h42 M478 424 v54 M500 424 v54','#6E7987',2.2)+T('M472 478 h34','#D9A93C',3.2)+E(478,440,6,9,'#FFFFFF',0,.65)
        return s
    if k=='baqueta':
        s='<g transform="translate(489 558)">'
        for ang in (-8,16):
            s+=f'<g transform="rotate({ang})">'
            s+=T('M0 78 L0 -174',L,11.5)+T('M0 76 L0 -172','#D8A966',6.8)+T('M-1.5 70 L-1.5 -166','#F6DDB0',2.2)
            s+=E(0,-182,7.5,11,'#E8BE78',2.6)+E(-2,-185,2.2,4,'#FFF5DC',0,.75)+'</g>'
        return s+'</g>'
    if k=='flauta':
        u,df=_ig('#D4914E','#B47338','#7E4C1E'); ug,dfg=_ig('#FFF0A8','#E9BC4A','#B38222')
        s=df+dfg+P('M478 336 h22 v364 h-22Z',u,2.8)+F('M481 342 h5 v352 h-5Z','#F6C284',.45)+P('M474 332 h30 v20 h-30Z',ug,2.6)+P('M474 682 h30 v20 h-30Z',ug,2.6)
        for y in (386,416,446,476,646): s+=E(489,y,5.5,6.5,'#3A1C0C')+E(488,y-1.5,1.8,2,'#9E6840',0,.45)
        return s
    if k=='flores':
        u,df=_ig('#E0B078','#C89864','#986D42')
        s=df+P('M462 630 L516 630 L504 680 L474 680Z',u,2.6)
        for d in ('M489 640 C486 560 456 500 444 456','M489 640 V420','M489 640 C494 560 524 500 536 462'): s+=T(d,L,9.5)+T(d,'#4E7A30',5)
        s+=E(462,500,22,9,'#6F9E40',2.5)+E(520,510,22,9,'#6F9E40',2.5)
        for x,y,c3 in ((444,450,'#F2879B'),(536,456,'#FFD34E'),(489,414,'#E8607A'),(470,478,'#FFFFFF')):
            for a in range(0,360,72): s+=f'<g transform="rotate({a} {x} {y})">'+E(x,y-15,10,15,c3,2.2)+'</g>'
            s+=E(x,y,8,8,'#F5A623',2.2)+E(x-2,y-2,2.5,2.5,'#FFF3B0',0,.8)
        return s
    if k=='cruz':
        ug,dfg=_ig('#FFF2B8','#E0B248','#9E721E')
        s=dfg+T('M489 720 V356 M442 420 H536',L,23)+T('M489 718 V358 M444 420 H534',ug,17)
        s+=T('M484 710 V364 M448 415 H528','#FFF8D6',3.6,.85)+E(489,420,9,9,'#B3202A',2.4)+E(486,417,3,3,'#FF9AA2',0,.75)
        return s
    if k=='tocha':
        sc=1+0.07*f2 if fase is not None else 1
        uc,dfc=_ig('#A9703C','#825226','#543314')
        chama=(E(489,336,46*sc,64*sc,'#FFD76A',0,.24+.04*f2)+E(489,340,30*sc,42*sc,'#FFA43A',0,.36+.05*f2)
               +P(f'M{489+fl*5:.1f} {278-f2*4:.1f} C514 316 522 346 508 370 C500 384 478 384 470 370 C456 346 468 314 {489+fl*5:.1f} {278-f2*4:.1f}Z','#F27A24',2.6)
               +F(f'M{489+fl*3:.1f} {310-f2*3:.1f} C504 334 504 358 494 372 C486 380 480 372 478 360 C476 344 484 328 {489+fl*3:.1f} {310-f2*3:.1f}Z','#FFE9A0'))
        s=dfc+chama+P('M462 372 H516 L502 420 H476Z',uc,2.9)+T('M464 374 H514','#E9BC4A',6.5)+P('M477 420 H501 L497 654 H481Z',uc,2.9)
        return s
    if k=='ramo_oliveira':
        d='M489 656 C489 560 476 460 452 374'
        s=T(d,L,9.5)+T(d,'#6E4C24',5)
        for x,y,a in ((482,530,-48),(496,506,46),(474,474,-44),(490,448,46),(464,418,-42),(480,394,42),(454,372,-12)):
            s+=f'<g transform="rotate({a} {x} {y})">'+E(x,y,22,8,'#7DA440',2.2)+T(f'M{x-16} {y} H{x+16}','#4E6E22',1.8)+'</g>'
        return s+E(488,480,6,8,'#2E3B16',2)+E(464,438,6,8,'#2E3B16',2)
    if k=='calice':
        ug,dfg=_ig('#FFF0A8','#E9BC4A','#A97B20')
        s=dfg+P('M58 470 h82 c0 40 -18 58 -32 60 l0 22 c14 4 22 10 24 18 h-66 c2 -8 10 -14 24 -18 l0 -22 c-14 -2 -32 -20 -32 -60Z',ug,3.0)
        return s+E(99,470,41,9,'#7A1F2A',2.8)+F('M68 484 c2 22 10 34 20 40 c-4 -14 -6 -26 -4 -40Z','#FFF5C8',.85)+E(99,540,9,6,'#D4A438',2.2)+E(99,500,8,10,'#B3202A',2.2)+E(96,497,2.4,3,'#FF9AA2',0,.8)
    if k=='pomba':
        up,dfp=_ig('#FFFFFF','#F7F4EC','#DFDAD0',False)
        s=dfp+P('M50 548 C40 520 60 500 80 506 C78 484 92 470 110 474 C130 478 132 500 124 510 C150 508 170 516 188 504 C186 530 170 540 152 540 C148 566 116 578 88 572 C68 570 54 562 50 548Z',up,2.8)
        s+=P('M92 520 C110 486 144 466 176 470 C170 490 160 494 152 494 C162 500 160 508 150 510 C154 520 144 528 118 538 C104 540 94 532 92 520Z','#FFFFFF',2.6)+T('M112 520 C128 508 140 498 160 488','#C9C5BF',2.6)
        return s+E(100,492,4.5,5,'#2A1A14')+E(98.5,490.5,1.4,1.4,'#FFFFFF',0,.9)+P('M81 498 L62 504 L82 512Z','#F5A623',2.4)+T('M56 508 C40 520 30 540 34 556','#5E7A2A',3.6)+E(34,540,9,5,'#8DB544',2)+E(44,558,9,5,'#8DB544',2)
    if k=='trombeta':
        ug,dfg=_ig('#FFF2B2','#E9BC4A','#AD7D20')
        s=dfg+P('M124 574 L48 470 L18 432 C38 408 66 400 84 422 L62 464 L132 568Z',ug,2.8)
        s+=E(50,426,27,12,'#8C5E14',2.5)+T('M54 464 L124 564','#FFF8D0',3.2,.9)+P('M76 508 h28 v15 h-28Z','#B88628',2.2)
        return s+E(129,572,8,10,'#D9A438',2.5)
    if k=='pao_peixe':
        uc,dfc=_ig('#D4A462','#B88A4A','#88602C'); up,dfp=_ig('#F6C278','#D8964A','#9E6424',False)
        s=dfc+dfp+P('M30 556 H154 C146 584 122 592 92 592 C62 592 38 584 30 556Z',uc,2.8)
        s+=E(74,538,30,19,up,2.6)+T('M62 530 q8 -6 16 0 M70 542 q10 -4 16 4','#F6CE8A',3)
        s+=P('M92 534 C108 520 132 520 144 534 L156 524 V544 L144 534 C132 548 108 548 92 534Z','#7E98AE',2.5)+E(102,531,2.8,2.8,L)+T('M108 532 q10 -6 22 0','#D8E4EE',1.6,.8)
        return s
    return ''

# ===================== fundos (coordenadas do boneco) =====================
FUNDOS_NOVOS={'igreja':'Igreja','pulpito':'Púlpito','louvor':'Palco de louvor','gabinete':'Gabinete','sala_ebd':'Sala de EBD','jerusalem':'Jerusalém','jordao':'Rio Jordão','galileia':'Mar da Galileia','campo':'Campo ao entardecer','ceu':'Céu','vinho':'Vinho','azul':'Azul'}
def _grad(i,a,b): return f'<linearGradient id="{i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{a}"/><stop offset="1" stop-color="{b}"/></linearGradient>'
def _r(x,y,w,h,f,o=1,rx=0): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{f}" opacity="{o}"/>'
def _chao(c): return _r(-200,1010,1000,300,c)
def fundo_novo(k):
    ceu={'igreja':('#F6E7C4','#E3C58E'),'pulpito':('#5E140E','#2E0806'),'louvor':('#120A2E','#3B1D63'),'gabinete':('#7A5234','#5A3A24'),'sala_ebd':('#EFE2C6','#D9C398'),'jerusalem':('#5B8FC4','#F7D9A0'),'jordao':('#6FB0D8','#E2F0E0'),'galileia':('#3F7AA6','#F6CE8E'),'campo':('#6B3F7A','#F7A650'),'ceu':('#4C93D6','#D8EEFC'),'vinho':('#8E2016','#3E0906'),'azul':('#2F5C9A','#152A4E')}[k]
    s=_grad('f'+k,*ceu)+_r(-200,-150,1000,1500,f'url(#f{k})')
    s+=f'<radialGradient id="fn{k}" cx=".5" cy=".36" r=".66"><stop offset="0" stop-color="#FFF" stop-opacity=".16"/><stop offset=".6" stop-color="#FFF" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></radialGradient>'
    if k=='igreja':
        for x in (30,450):
            s+=F(f'M{x+60} 310 L{x-30} 1010 H{x+210}Z','#FFF4CC',.16)
            s+=P(f'M{x} 720 V330 Q{x+60} 220 {x+120} 330 V720Z','#A8D4F0',3.0)
            s+=F(f'M{x+8} 340 Q{x+60} 240 {x+112} 340 V420 H{x+8}Z','#F7D97E',.48)
            s+=_r(x+6,422,52,136,'#5E9CE0',.34)+_r(x+62,422,52,136,'#E07860',.30)+_r(x+6,562,52,152,'#E8B84E',.30)+_r(x+62,562,52,152,'#5FA67A',.30)
            s+=T(f'M{x+60} 270 V720 M{x} 420 h120 M{x} 560 h120','#7A5A34',5)
        s+=_r(80,70,18,120,'#8A6231')+_r(48,100,82,18,'#8A6231')+_r(83,74,6,112,'#D4AA68',.55)+_chao('#8A5A30')+T('M-100 1060 h800 M-100 1110 h800 M60 1010 L-20 1160 M220 1010 L170 1160 M380 1010 L430 1160 M540 1010 L620 1160','#6E4522',3.5,.72)
    if k=='pulpito':
        for x in range(-60,700,90): s+=F(f'M{x} -100 C{x+40} 300 {x-10} 700 {x+30} 1010 L{x+70} 1010 C{x+40} 600 {x+80} 300 {x+45} -100Z','#7F170F',.82)+F(f'M{x+18} -100 C{x+46} 300 {x+16} 700 {x+44} 1010 L{x+56} 1010 C{x+32} 600 {x+60} 300 {x+32} -100Z','#B83428',.28)
        s+=_chao('#4A2614')+P('M420 760 h160 l-18 340 h-124Z','#8A5A30',3.0)+P('M408 736 h184 v30 h-184Z','#A9702C',3.0)+T('M500 800 v120 M466 836 h68','#EBD49A',9.5)+_r(414,740,172,5,'#E0B06A',.4)
        s+=P('M456 716 Q500 726 544 716 L548 736 Q500 744 452 736Z','#5A1A12',2.5)+P('M462 714 Q481 720 500 715 Q519 720 538 714 L540 731 Q500 738 460 731Z','#FAF2DE',2.0)
    if k=='louvor':
        for x,c3 in ((40,'#7C4DFF'),(300,'#FFC857'),(560,'#2EC4B6')): s+=F(f'M{x} -150 L{x-170} 1010 H{x+170}Z',c3,.24)+E(x,0,24,24,c3,0,.9)
        for x,y in ((60,300),(120,160),(500,220),(540,420),(420,90),(180,520),(470,600)): s+=E(x,y,5,5,'#FFF4CC',0,.82)
        s+=_chao('#1C1230')+T('M-100 1014 h800','#C29B52',7)+_r(30,780,100,240,'#14101F',1,10)+E(80,850,32,32,'#3A3350')+E(80,950,42,42,'#3A3350')+E(80,950,18,18,'#241F32')
    if k=='gabinete':
        for y in (120,330,540,750):
            s+=_r(-100,y+160,800,18,'#3A2414')+_r(-100,y+160,800,4,'#6B4226',.65)
            x=-40
            for i,c3 in enumerate(('#7F170F','#2F4A7A','#4B5C29','#C9A04A','#5E3478','#8A4A2C')*4):
                w=26+(i*7)%16; h=110+(i*29)%48; s+=_r(x,y+160-h,w,h,c3,1,3)+_r(x+3,y+162-h,4,h-4,'#FFFFFF',.16)+_r(x+4,y+170-h,w-8,6,'#EBD49A',.75)+_r(x+4,y+146,w-8,4,'#EBD49A',.5); x+=w+6
                if x>650: break
        s+=_chao('#6B4226')+T('M-100 1060 h800','#4E2F1A',4,.65)
    if k=='sala_ebd':
        s+=F('M-40 -100 L180 -100 L420 1010 L110 1010Z','#FFF9DF',.14)
        s+=_r(20,160,560,340,'#214A34',1,12)+f'<rect x="20" y="160" width="560" height="340" rx="12" fill="none" stroke="#8A5A2B" stroke-width="14"/>'
        s+=_r(28,494,544,18,'#6E4522',1,4)+_r(44,484,42,12,'#F6F4EE',1,3)+_r(104,480,58,16,'#3B2616',1,3)
        s+=T('M52 220 h140 M52 252 h110 M410 220 h130 M410 252 h96','#E6F2E8',4.5,.68)+_chao('#A97C4E')+T('M-100 1054 h800 M-100 1106 h800 M70 1010 L10 1160 M280 1010 L260 1160 M490 1010 L540 1160','#845E36',3.5,.7)
    if k=='jerusalem':
        s+=E(470,160,64,64,'#FFF4C4',0,.34)+E(470,160,48,48,'#FFF0B0')
        for x,y,w,h in ((-60,640,130,380),(60,700,90,320),(400,660,100,360),(490,580,150,440),(140,760,80,260),(340,750,80,260)):
            s+=_r(x,y,w,h,'#D8B87A')+_r(x+4,y,10,h,'#EFE0B8',.28)+''.join(_r(x+i*26,y-18,16,20,'#D8B87A') for i in range(int(w//26)))+_r(x+w/2-12,y+50,24,44,'#7A5A34',1,12)
        s+=P('M200 760 q40-90 100-90 q60 0 100 90Z','#E9BC4A',2.8)+F('M216 756 q34-70 74-76 q-26 24 -36 76Z','#FFF5BE',.42)+_r(196,760,208,260,'#E4C68C')+_chao('#C9A064')
    if k=='jordao':
        s+=F('M-100 640 C60 520 180 660 320 590 C440 540 560 600 700 540 V1010 H-100Z','#7FA862')+F('M-100 800 C100 750 260 830 420 790 C540 760 620 800 700 780 V1010 H-100Z','#2F8FBF')
        s+=T('M20 850 h90 M180 900 h70 M430 860 h100 M330 960 h80 M60 970 h60','#CDEFFB',6,.65)+_chao('#C9A36A')
        for x,y in ((40,800),(560,790),(590,810),(10,815)): s+=T(f'M{x} {y} q-8-70 4-130','#4E7A30',6.5)+E(x+4,y-136,8,26,'#8A5A30')
    if k=='galileia':
        s+=E(300,590,110,110,'#FFE4A0',0,.45)+F('M-100 660 C80 560 220 620 360 590 C480 560 590 610 700 570 V780 H-100Z','#5E7F54')
        s+=_r(-100,760,800,260,'#2B78A6')+T('M40 820 h110 M410 850 h130 M180 920 h150 M60 960 h90','#BCE8FA',4.5,.58)
        s+=P('M430 740 H540 L522 770 H448Z','#7A4A22',2.6)+T('M485 740 V680','#7A4A22',3.8)+P('M485 684 L526 734 H485Z','#F4EFE4',2.2)+_chao('#C49C64')
    if k=='campo':
        s+=E(300,560,150,150,'#FFE09C',0,.35)+E(300,560,108,108,'#FFD58A',0,.85)+F('M-100 760 C80 640 220 760 360 700 C500 640 620 720 700 680 V1010 H-100Z','#8A6A2C')+_chao('#B58A3A')
        for x in range(-40,660,38): s+=T(f'M{x} 1012 q6-50 {(-1)**(x//38)*12}-92','#E9BC4A',4)+E(x+(-1)**(x//38)*12,915,6,16,'#F6D77A')
    if k=='ceu':
        for cx,cy,z in ((110,196,1.1),(490,320,1.0),(80,710,.95),(520,760,1.05)):
            for dx,dy,rx,ry in ((-42,10,46,30),(0,-6,60,40),(44,12,42,28),(0,14,76,26)): s+=E(cx+dx*z,cy+dy*z,rx*z,ry*z,'#FFFFFF',0,.9)
        s+=E(150,1100,260,90,'#FFFFFF')+E(440,1110,260,100,'#FFFFFF')
    if k in ('vinho','azul'):
        s+=E(300,520,300,420,'#FFFFFF',0,.09)+E(300,520,200,280,'#FFFFFF',0,.08)+f'<rect x="34" y="40" width="532" height="1060" rx="40" fill="none" stroke="#C29B52" stroke-width="4.5" opacity=".72"/>'
    s+=_r(-200,-150,1000,1500,f'url(#fn{k})')
    return s

# ===================== efeitos e movimentos =====================
EFEITOS={'':'Nenhum','brilho':'Brilhos','notas':'Notas musicais','pomba':'Pomba','luz':'Luz do céu','petalas':'Pétalas','coracoes':'Corações','fogo':'Línguas de fogo'}
MOVIMENTOS={'aceno':'Tchau','bencao':'Bênção','louvor':'Em louvor','oracao':'Em oração','coracao_mao':'Mão no coração','alegria':'Alegria','atras':'Mãos para trás'}
def efeito_atras(k):
    if k=='luz':
        return ''.join(F(f'M300 -60 L{x-52} 660 L{x+52} 660Z','#FFF2B0',.26) for x in (60,180,300,420,540))+E(300,230,210,210,'#FFF6C8',0,.44)
    return ''
def efeito(k,fase=None):
    s=''; t2=2*math.pi*fase if fase is not None else 0
    if k=='brilho':
        for i,(x,y,r) in enumerate(((70,170,28),(530,240,34),(90,420,18),(520,520,22),(160,80,16),(470,90,24),(60,760,24),(545,820,18))):
            dx=(4*math.sin(t2+i*1.1) if fase is not None else 0); dy=(-6*math.cos(t2+i*1.3) if fase is not None else 0)
            sc=(.85+.25*abs(math.sin(t2+i*.9))) if fase is not None else 1
            rr=r*sc; xx,yy=x+dx,y+dy
            s+=E(xx,yy,rr*1.1,rr*1.1,'#FFE780',0,.26)+F(f'M{xx:.1f} {yy-rr:.1f} Q{xx+rr*.18:.1f} {yy-rr*.18:.1f} {xx+rr:.1f} {yy:.1f} Q{xx+rr*.18:.1f} {yy+rr*.18:.1f} {xx:.1f} {yy+rr:.1f} Q{xx-rr*.18:.1f} {yy+rr*.18:.1f} {xx-rr:.1f} {yy:.1f} Q{xx-rr*.18:.1f} {yy-rr*.18:.1f} {xx:.1f} {yy-rr:.1f}Z','#FFE88A',.94)+E(xx,yy,rr*.2,rr*.2,'#FFFFFF')
    if k=='notas':
        for i,(x,y,c3) in enumerate(((80,200,'#7F170F'),(500,150,'#2F4A7A'),(540,380,'#5E3478'),(60,390,'#2F6B45'),(130,90,'#C4762C'))):
            dx=(6*math.sin(t2+i*1.2) if fase is not None else 0); dy=(-10*math.cos(t2+i*.9) if fase is not None else 0)
            ang=(7*math.sin(t2+i) if fase is not None else 0)
            s+=f'<g transform="translate({dx:.1f} {dy:.1f}) rotate({ang:.1f} {x} {y+30})">'+E(x,y+52,16,12,c3,2.6)+E(x-5,y+49,4,3,'#FFFFFF',0,.45)+T(f'M{x+14} {y+50} V{y} q24 8 24 32',L,7.2)+T(f'M{x+14} {y+50} V{y} q24 8 24 32',c3,4.2)+'</g>'
    if k=='pomba':
        dy=(-9*math.sin(t2) if fase is not None else 0); dx=(5*math.cos(t2) if fase is not None else 0)
        s+=f'<g transform="translate({390+dx:.1f} {-440+dy:.1f}) scale(1.05)">'+item_novo('pomba')+'</g>'
    if k=='petalas':
        for i,(x,y) in enumerate(((70,120),(150,230),(520,160),(470,300),(60,520),(540,590),(90,840),(520,900),(120,60),(440,70))):
            dx=(9*math.sin(t2+i*.8) if fase is not None else 0); dy=(7*math.cos(t2+i*1.1) if fase is not None else 0)
            ang=i*47+(18*math.sin(t2+i) if fase is not None else 0)
            s+=f'<g transform="rotate({ang:.1f} {x+dx:.1f} {y+dy:.1f})">'+E(x+dx,y+dy,10,18,('#F2879B','#FFC0CB','#E8607A')[i%3],1.8,.9)+E(x+dx-3,y+dy-5,3,6,'#FFFFFF',0,.4)+'</g>'
    if k=='coracoes':
        for i,(x,y,z) in enumerate(((80,190,1.3),(510,160,1.6),(540,390,1),(70,420,.9),(150,80,.8))):
            dy=(-9*math.sin(t2+i*.9) if fase is not None else 0); sc=z*(1+.06*math.cos(t2+i) if fase is not None else 1)
            s+=f'<g transform="translate({x} {y+dy:.1f}) scale({sc:.3f})">'+P('M0 30 C-34 8 -32 -22 -14 -22 C-6 -22 -1 -16 0 -10 C1 -16 6 -22 14 -22 C32 -22 34 8 0 30Z','#D9364A',2.6)+E(-10,-8,4.5,3.2,'#FFFFFF',0,.55)+'</g>'
    if k=='fogo':
        for i,(x,y,z) in enumerate(((300,34,1.3),(150,120,.9),(450,120,.9),(90,260,.7),(510,260,.7))):
            dy=(-6*math.sin(t2+i*1.2) if fase is not None else 0); sk=(6*math.sin(t2+i*1.7) if fase is not None else 0)
            sc=z*(1+.07*math.cos(2*t2+i) if fase is not None else 1)
            s+=f'<g transform="translate({x} {y+dy:.1f}) skewX({sk:.1f}) scale({sc:.3f})">'+E(0,6,34,38,'#FFA63A',0,.24)+P('M0 -40 C14 -12 30 0 22 22 C14 42 -16 42 -22 22 C-28 2 -8 -12 0 -40Z','#F28A24',2.2)+F('M0 -10 C10 8 14 18 6 28 C-4 34 -12 24 -8 14 C-4 6 0 2 0 -10Z','#FFEFA6')+'</g>'
    return s
