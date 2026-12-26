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
    # pes: so mudam de lugar, nunca de forma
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
def engrossar(d,cor,g,w=4.5):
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

# ===================== cabelos novos =====================
CAB_M_NOVOS={'raspado':'Raspado','degrade':'Degradê','social':'Social de lado','para_tras':'Para trás','repartido':'Repartido ao meio','entradas':'Com entradas','ralo':'Calvo com fios','moicano':'Moicano baixo','crespo':'Crespo curto','cacho_curto':'Cachos curtos','dreads':'Dreads','coque_m':'Coque samurai'}
CAB_F_NOVOS={'pixie':'Curtinho','chanel_franja':'Chanel com franja','franja_longa':'Longo com franja','lateral':'Longo de lado','meio_preso':'Meio preso','coque_baixo':'Coque baixo','rabo_alto':'Rabo alto','duas_trancas':'Duas tranças','nago':'Tranças nagô','puffs':'Dois coques afro','cacho_longo':'Cacheado longo','crespo_f':'Crespo curto'}
def _calota(c,cl,d,riscos=()): return P(d,c,4.5)+''.join(T(r,cl,5) for r in riscos)
def _bolas(pts,bojo):
    d=f'M{pts[0][0]} {pts[0][1]}'
    for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
        dx,dy=x1-x0,y1-y0; n=math.hypot(dx,dy); nx,ny=dy/n*bojo,-dx/n*bojo
        d+=f' C{x0+nx:.1f} {y0+ny:.1f} {x1+nx:.1f} {y1+ny:.1f} {x1} {y1}'
    return d
def _cc(lista,cl):
    return ''.join(T(f'M{x-r} {y+3} C{x-r} {y-r} {x+r} {y-r} {x+r*.8} {y+2} C{x+r*.6} {y+r*.7} {x-r*.2} {y+r*.6} {x-r*.1} {y}',cl,4.5) for x,y,r in lista)
def _lados(c,op=.5):  # laterais raspadas
    return F('M205 250 C196 200 200 160 224 140 L236 160 C222 180 216 205 214 232 L212 262Z',c,op)+F('M395 250 C404 200 400 160 376 140 L364 160 C378 180 384 205 386 232 L388 262Z',c,op)
def _pontos(c,x0,x1,y0,y1,passo,dentro):
    s=''; j=0; y=y0
    while y<y1:
        x=x0+(j%2)*passo/2
        while x<x1:
            if dentro(x,y): s+=E(x,y,1.7,1.7,c,0,.75)
            x+=passo
        y+=passo*.85; j+=1
    return s
FUNDO_LONGO='M300 70 C200 68 172 150 176 236 C178 330 168 420 156 500 C192 524 240 512 260 490 L340 490 C360 512 408 524 444 500 C432 420 422 330 424 236 C428 150 400 68 300 70Z'
CALOTA='M197 250 C182 138 228 80 300 80 C372 80 418 138 403 250 C396 204 384 176 356 152 C338 176 290 190 246 182 C270 172 290 156 300 136 C272 160 232 176 214 194 C204 208 200 228 197 250Z'
CURTO='M202 236 C186 130 232 82 300 82 C368 82 414 130 398 236 C392 206 388 186 376 170 C344 182 270 182 228 160 C214 178 208 204 202 236Z'
REPUXADO='M202 232 C188 130 232 78 300 78 C368 78 412 130 398 232 C392 190 380 152 340 138 C316 130 284 130 260 138 C220 152 208 190 202 232Z'
FRANJA='M199 270 C182 138 228 80 300 80 C372 80 418 138 401 270 C394 228 390 200 386 180 C356 190 332 184 320 176 C308 188 290 190 276 180 C256 190 232 188 216 180 C210 204 206 232 199 270Z'
def cabelo_novo(k,c,cl,tranca):
    if k=='raspado':
        d='M205 214 C198 134 244 100 300 100 C356 100 402 134 395 214 C388 176 374 152 352 142 C320 132 280 132 248 142 C226 152 212 176 205 214Z'
        return '',F(d,c,.55)+_pontos(c,208,394,106,212,11,lambda x,y:((x-300)/94)**2+((y-200)/97)**2<1 and (y<138 or abs(x-300)>62+(y-138)*.35))+T('M250 142 C280 132 320 132 350 142',c,3,.7)
    if k=='degrade':
        d='M222 170 C210 112 250 78 306 78 C360 76 394 114 378 170 C358 142 332 136 300 138 C270 138 244 148 222 170Z'
        return '',_lados(c)+P(d,c,4.5)+T('M246 126 C272 96 322 90 362 110',cl,5)+T('M236 148 C262 128 294 120 326 120',cl,4)
    if k=='social': return '',_calota(c,cl,CURTO,('M266 100 C300 118 340 122 380 150','M258 98 C236 114 222 136 214 164'))+T('M262 92 C258 118 250 140 240 160','#F3D9C0',4,.8)
    if k=='para_tras':
        return '',P(REPUXADO,c,4.5)+''.join(T(d,cl,4.5) for d in ('M232 158 C244 120 268 98 298 90','M268 134 C278 110 300 96 328 92','M308 132 C326 108 346 100 366 108','M346 140 C364 122 378 124 388 140'))
    if k=='repartido':
        d='M200 264 C180 140 230 78 300 90 C370 78 420 140 400 264 C392 212 382 176 344 156 C322 146 308 128 300 110 C292 128 278 146 256 156 C218 176 208 212 200 264Z'
        return '',P(d,c,4.5)+T('M286 104 C250 112 220 150 212 196 M314 104 C350 112 380 150 388 196',cl,5)
    if k=='entradas':
        d='M204 240 C188 130 238 86 300 86 C362 86 412 130 396 240 C390 200 386 172 372 152 C352 112 338 116 328 134 C318 150 308 142 300 154 C292 142 282 150 272 134 C262 116 248 112 228 152 C214 172 210 200 204 240Z'
        return '',P(d,c,4.5)+T('M262 112 C280 100 320 100 340 112',cl,5)
    if k=='ralo':
        f=P('M206 270 C190 230 192 180 214 154 C216 180 216 200 228 208 C214 214 212 244 206 270Z',c,4)+P('M394 270 C410 230 408 180 386 154 C384 180 384 200 372 208 C386 214 388 244 394 270Z',c,4)
        for d in ('M250 128 C270 100 310 100 330 108','M246 140 C276 112 320 114 350 126','M266 118 C296 96 336 102 356 118'): f+=T(d,c,3.5,.9)
        return '',f
    if k=='moicano':
        d='M246 160 C234 114 258 74 308 66 C344 76 366 112 354 160 C326 140 274 140 246 160Z'
        return '',_lados(c,.45)+F('M224 140 C240 110 264 102 270 104 L264 142 C250 146 238 152 230 160Z',c,.45)+F('M376 140 C360 110 336 102 330 104 L336 142 C350 146 362 152 370 160Z',c,.45)+P(d,c,4.5)+T('M272 138 C266 112 278 92 296 82 M302 136 C300 110 310 90 324 80 M332 140 C338 118 336 102 330 92',cl,4.5)
    if k=='crespo':
        pts=[(204,232),(200,196),(206,162),(222,132),(244,110),(270,96),(300,92),(330,96),(356,110),(378,132),(394,162),(400,196),(396,232)]
        d=_bolas(pts,7)+' C388 196 378 174 362 164 C330 154 270 154 238 164 C222 174 212 196 204 232Z'
        return '',P(d,c,4)+_pontos(cl,214,390,108,166,16,lambda x,y:((x-300)/88)**2+((y-200)/98)**2<.92)
    if k=='cacho_curto':
        pts=[(226,166),(214,136),(234,108),(262,86),(296,78),(332,82),(362,98),(384,124),(382,154),(374,166)]
        d=_bolas(pts,14)+' C350 150 330 160 304 150 C280 162 250 148 226 166Z'
        return '',_lados(c,.6)+P(d,c,4.5)+_cc(((244,128,11),(274,106,11),(308,102,11),(342,112,11),(362,138,9),(288,134,9),(322,134,9)),cl)
    if k=='dreads':
        atras=''
        for x0,x1,fim in ((214,182,400),(236,208,420),(364,392,420),(386,418,400),(204,170,350),(396,430,350)):
            d=f'M{x0} 150 C{x1} 220 {x1+(8 if x0<300 else -8)} 300 {x1} {fim}'
            atras+=T(d,L,25)+T(d,c,17)+T(d,cl,3,.8)
        f=P(CURTO,c,4.5)
        for d in ('M230 168 C224 130 250 100 280 90','M258 176 C256 134 272 108 294 92','M298 176 C298 140 302 108 310 90','M340 176 C346 140 336 110 320 92','M374 176 C384 140 364 108 342 94'): f+=T(d,L,14)+T(d,c,8)+T(d,cl,2.5)
        for x,fim in ((208,262),(392,262)):
            d=f'M{x+(10 if x<300 else -10)} 166 C{x-(6 if x<300 else -6)} 196 {x-(4 if x<300 else -4)} 230 {x} {fim}'
            f+=T(d,L,19)+T(d,c,12)+T(d,cl,3)
        return atras,f
    if k=='coque_m':
        atras=E(300,66,32,30,c,5)+T('M280 62 q20-20 40 0',cl,5)
        return atras,_lados(c,.6)+_calota(c,cl,REPUXADO,('M240 132 C262 104 284 92 298 88','M360 132 C338 104 316 92 302 88'))+T('M272 82 q28 12 56 0','#6B3A1E',8)
    if k=='pixie':
        atras=P('M300 76 C216 76 184 146 188 232 C190 270 196 300 214 322 L252 300 L348 300 L386 322 C404 300 410 270 412 232 C416 146 384 76 300 76Z',c,5)
        d='M200 270 C182 140 230 80 300 80 C372 80 420 138 400 272 C392 232 386 206 378 190 C350 200 318 196 292 182 C270 196 240 200 220 196 C210 214 206 240 200 270Z'
        return atras,_calota(c,cl,d,('M366 120 C330 108 286 128 236 182','M380 146 C350 150 316 166 290 180'))
    if k=='chanel_franja':
        atras=P('M300 72 C204 72 176 148 180 232 C182 280 180 320 164 348 C190 374 236 372 256 344 L344 344 C364 372 410 374 436 348 C420 320 418 280 420 232 C424 148 396 72 300 72Z',c,5)
        return atras,_calota(c,cl,FRANJA,('M250 118 q-10 24-18 46','M304 108 v54','M356 120 q10 22 16 44'))
    if k=='franja_longa':
        atras=P(FUNDO_LONGO,c,5)+T('M194 260 C196 320 190 380 182 440 M406 260 C404 320 410 380 418 440',cl,6)
        f=_calota(c,cl,FRANJA,('M250 118 q-10 24-18 46','M304 108 v54','M356 120 q10 22 16 44'))
        for x0,m in ((206,1),(394,-1)):
            f+=P(f'M{x0} 220 C{x0-20*m} 270 {x0-16*m} 350 {x0-26*m} 430 C{x0-8*m} 440 {x0+10*m} 420 {x0+12*m} 390 C{x0+6*m} 330 {x0+2*m} 270 {x0} 220Z',c,4)
        return atras,f
    if k=='lateral':
        atras=P('M300 72 C206 72 172 150 178 236 C180 300 168 360 180 400 C210 420 260 400 270 372 L346 356 C380 366 412 350 418 320 C408 290 420 260 420 232 C424 146 394 72 300 72Z',c,5)
        f=_calota(c,cl,CALOTA,('M236 112 C268 92 330 90 366 116',))
        f+=P('M214 196 C178 260 188 330 172 400 C154 470 170 540 214 572 C216 540 232 546 240 560 C270 500 258 430 246 390 C228 330 214 270 214 196Z',c,4.5)+T('M206 270 C204 340 180 420 196 530 M222 320 C232 390 250 450 232 520',cl,6)
        return atras,f
    if k=='meio_preso':
        atras=P(FUNDO_LONGO,c,5)+T('M194 260 C196 320 190 380 182 440 M406 260 C404 320 410 380 418 440',cl,6)+E(300,76,38,32,c,5)+T('M276 70 q24-24 48 0',cl,5)
        return atras,_calota(c,cl,REPUXADO,('M236 140 C258 108 282 94 298 90','M364 140 C342 108 318 94 302 90'))+T('M266 90 q34 14 68 0','#D9A93C',9)
    if k=='coque_baixo':
        atras=E(392,330,46,42,c,5)+T('M366 318 q28-28 54 4 M372 346 q22 16 44-6',cl,5)
        return atras,_calota(c,cl,CALOTA,('M236 112 C268 92 330 90 366 116',))+E(390,296,9,9,'#D9A93C',3.5)
    if k=='rabo_alto':
        atras=P('M286 82 C296 30 368 16 418 46 C468 80 470 180 452 250 C440 310 452 344 478 368 C438 394 396 372 394 320 C390 250 432 190 396 118 C372 84 330 80 312 96Z',c,5)+T('M320 60 C390 36 440 90 438 180 C434 260 426 320 456 366',cl,6)
        return atras,_calota(c,cl,REPUXADO,('M244 136 C268 102 300 88 330 84','M300 132 C316 110 330 100 344 94'))+T('M290 80 q20-8 38 8','#C0392B',10)
    if k=='duas_trancas':
        t=tranca(c,cl)
        atras=P('M300 74 C206 74 178 146 184 232 C186 290 180 330 196 362 C226 380 260 372 278 350 L322 350 C340 372 374 380 404 362 C420 330 414 290 416 232 C422 146 394 74 300 74Z',c,5)
        d='M200 252 C184 140 230 82 300 82 C370 82 416 140 400 252 C390 196 362 152 300 122 C238 152 210 196 200 252Z'
        return atras,P(d,c,4.5)+T('M300 86 V122',L,4)+T('M236 130 C254 112 274 100 290 96 M364 130 C346 112 326 100 310 96',cl,5)+t+f'<g transform="translate(600 0) scale(-1 1)">{t}</g>'
    if k=='nago':
        atras=''
        for x0,m in ((192,-1),(408,1)):
            for dx,fim in ((0,440),(18*-m,420)):
                d=f'M{x0+dx} 190 C{x0+dx+14*m} 270 {x0+dx+4*m} 350 {x0+dx+18*m} {fim}'
                atras+=T(d,L,19)+T(d,c,12)+T(d,cl,4,.8).replace('stroke-linecap','stroke-dasharray="3 12" stroke-linecap')+E(x0+dx+18*m,fim,9,8,'#D9A93C',3)
        f=P(CURTO,c,4.5)
        for d in ('M222 196 C220 140 246 104 282 88','M252 172 C252 130 270 100 296 88','M294 174 C296 140 300 108 304 86','M336 174 C340 140 328 106 312 88','M372 176 C380 140 354 104 322 88'): f+=T(d,'#C98A5E',3,.55)+T(d,cl,6,.6).replace('stroke-linecap','stroke-dasharray="2 10" stroke-linecap')
        return atras,f
    if k=='puffs':
        atras=''
        for cx in (196,404):
            pts=[(cx+56*math.cos(t*math.pi/5),104+54*math.sin(t*math.pi/5)) for t in range(11)]
            pts=[(round(x),round(y)) for x,y in pts]
            atras+=P(_bolas(pts,16)+'Z',c,5)+_cc(((cx-22,84,11),(cx+20,88,11),(cx-4,116,11),(cx+22,124,9),(cx-28,118,9)),cl)
        return atras,_calota(c,cl,REPUXADO,('M300 80 V132',))+E(238,122,16,9,'#D9A93C',3.5)+E(362,122,16,9,'#D9A93C',3.5)
    if k=='cacho_longo':
        v=[(250,500),(200,520),(160,494),(148,450),(164,412),(138,372),(160,330),(140,286),(162,246),(160,196),(180,146),(214,102),(260,74),(312,68),(364,82),(408,116),(434,170),(440,226),(460,270),(440,316),(462,362),(436,404),(454,446),(436,492),(398,520),(350,500)]
        atras=P(_bolas(v,17)+' Z',c,5)+_cc(((176,300,14),(180,360,14),(196,420,13),(176,462,12),(218,488,12),(424,300,14),(420,360,14),(404,420,13),(424,462,12),(382,488,12),(180,240,12),(420,240,12),(224,450,11),(376,450,11)),cl)
        fora=[(204,268),(190,230),(188,190),(200,150),(222,118),(254,96),(296,84),(340,92),(374,110),(398,142),(412,190),(410,230),(396,268)]
        d=_bolas(fora,15)+' C388 220 374 186 344 170 C318 184 298 160 280 172 C254 184 232 172 224 188 C214 206 208 234 204 268Z'
        return atras,P(d,c,4.5)+_cc(((222,160,13),(252,124,13),(292,112,13),(334,118,13),(368,142,12),(392,186,11),(206,210,11),(280,146,10),(318,144,10)),cl)
    if k=='crespo_f':
        pts=[(196,286),(180,244),(176,196),(186,150),(212,112),(250,86),(300,78),(350,86),(388,112),(414,150),(424,196),(420,244),(404,286)]
        d=_bolas(pts,8)+' C394 230 386 190 366 172 C330 154 270 154 234 172 C214 190 206 230 196 286Z'
        return '',P(d,c,4)+_pontos(cl,190,412,96,200,18,lambda x,y:((x-300)/108)**2+((y-200)/108)**2<.95 and (y<156 or abs(x-300)>92))+T('M228 150 C270 124 330 124 372 150','#D9A93C',11)
    return None

# ===================== olhos, sobrancelha, nariz, boca, barba =====================
# nome, rx, ry, iris, y, x, forma, dobra
OLHOS_NOVOS={'oriental':('Oriental',27,12,11,238,256,'p',1),'oriental_grande':('Oriental aberto',26,16,12.5,238,256,'p',1),'aberto':('Bem aberto',28,23,14,239,256,'a',0),
 'fechado':('Semicerrado',27,10,11.5,239,256,'a',0),'alongado':('Alongado',31,15,13,237,254,'a',0),'gatinho':('Gatinho',27,16,12.5,237,256,'p',0),'pesado':('Pálpebra caída',27,13,12,239,256,'m',1),'feliz':('Sorridente',26,14,0,238,256,'f',0)}
SOBR_NOVAS={'angulada':'Angulada','suave':'Suave','alta':'Alta','curta':'Curta','cheia':'Cheia','unidas':'Quase unidas'}
def sobr_nova(k,c):
    def par(d): return d+f'<g transform="translate(600 0) scale(-1 1)">{d}</g>'
    if k=='angulada': return par(P('M229 209 L262 190 L286 203 C274 201 268 199 262 199 C250 202 240 206 229 209Z',c,4))
    if k=='suave': return par(T('M236 204 C250 197 264 197 278 201',c,4.5,.75))
    if k=='alta': return par(T('M229 192 C245 178 268 177 284 188',c,5.5))
    if k=='curta': return par(T('M244 202 C254 196 268 196 278 201',c,7))
    if k=='cheia': return par(P('M225 205 C234 186 270 188 287 199 C288 206 284 210 276 208 C258 204 244 204 232 212 C226 213 223 210 225 205Z',c,3))
    if k=='unidas': return par(T('M229 205 C248 194 272 196 292 205',c,8))+T('M292 208 q8 3 16 0',c,3,.6)
NARIZ_NOVOS={'pequeno':'Pequeno','achatado':'Achatado','comprido':'Comprido','botao':'Botão','marcado':'Marcado'}
def nariz_novo(k,pk):
    s,l=pk['s'],pk['l']
    if k=='pequeno': return T('M291 286 C295 292 305 292 309 286',s,4)+E(300,278,5,6,l,0,.8)
    if k=='achatado': return T('M284 280 C272 284 276 298 290 293 C296 300 304 300 310 293 C324 298 328 284 316 280',s,4)+E(300,284,9,6,l,0,.8)
    if k=='comprido': return T('M298 232 C296 262 292 286 288 294 C294 302 304 300 312 294',s,4)
    if k=='botao': return T('M292 280 C288 292 312 292 308 280',s,4)+E(300,279,8,6,l,0,.9)
    if k=='marcado': return T('M290 244 C292 262 288 278 282 288 C286 298 294 294 300 298 C306 294 314 298 318 288 C312 278 308 262 310 244',s,3.5,.75)+E(300,282,6,10,l,0,.8)
BOCA_NOVA={'meio':'Meio sorriso','largo':'Sorriso largo','aberto':'Sorrisão','cantando':'Cantando','contente':'Contente','concentrado':'Concentrado'}
def boca_nova(k,m,cor,pk):
    if k=='meio': return F('M274 330 C288 322 294 324 300 327 C308 322 320 318 330 318 C320 338 290 342 274 330Z',cor)+T('M272 330 C290 336 314 332 332 316 M332 309 q6 7 1 16','#5E241E',3.5)
    if k=='largo': return F(f'M256 316 C280 {318-6*m} 320 {318-6*m} 344 316 C326 {338+10*m} 274 {338+10*m} 256 316Z',cor)+T('M256 316 C278 338 322 338 344 316','#5E241E',4)+T('M253 309 q-3 8 4 13 M347 309 q3 8-4 13',pk['s'],3)
    if k=='aberto': return P('M254 316 C280 322 320 322 346 316 C340 362 260 362 254 316Z','#6E2A20',3.5)+F('M262 321 C286 327 314 327 338 321 L334 334 C312 339 288 339 266 334Z','#FFF6EA')+F('M276 346 C288 337 312 337 324 346 C312 355 288 355 276 346Z','#C4625A')
    if k=='cantando': return E(300,336,19,21,cor,3.5)+E(300,336,13,15,'#5E1F1C')+F('M289 345 C295 339 305 339 311 345 C305 352 295 352 289 345Z','#C4625A')
    if k=='contente': return P('M274 324 C290 330 310 330 326 324 C320 346 280 346 274 324Z','#6E2A20',3)+F('M281 328 C292 332 308 332 319 328 L316 334 C306 336 294 336 284 334Z','#FFF6EA')
    if k=='concentrado': return F(f'M284 332 C290 {324-4*m} 310 {324-4*m} 316 332 C310 {342+4*m} 290 {342+4*m} 284 332Z',cor)+T('M283 332 h34','#5E241E',3.5)
BARBA_NOVA={'cavanhaque':'Cavanhaque','van':'Cavanhaque e bigode','bigode_fino':'Bigode fino','desenhada':'Desenhada'}
def barba_nova(k,c,cl,big):
    """(barba atras da boca, bigode) ; a boca e desenhada por cima das duas"""
    queixo='M266 364 C276 372 290 368 300 370 C310 368 324 372 334 364 C338 396 322 414 300 416 C278 414 262 396 266 364Z'
    if k=='cavanhaque': return P(queixo,c,4)+T('M290 386 v18 M310 386 v18',cl,4),''
    if k=='van':
        aro=P('M264 312 C278 300 290 304 300 308 C310 304 322 300 336 312 C352 340 348 396 326 410 C310 420 290 420 274 410 C252 396 248 340 264 312Z',c,4)
        return aro+T('M288 394 v18 M312 394 v18',cl,4),''
    if k=='bigode_fino': return '',P('M300 312 C286 304 270 308 258 322 C272 318 286 320 300 317 C314 320 328 318 342 322 C330 308 314 304 300 312Z',c,3)
    if k=='desenhada':
        d='M212 258 C216 340 254 392 300 394 C346 392 384 340 388 258 C380 318 360 346 338 344 C330 312 314 306 300 310 C286 306 270 312 262 344 C240 346 220 318 212 258Z'
        return P(d,c,3.5),big

# ===================== roupas atuais =====================
ATUAIS={'social':'Terno','terno_slim':'Terno slim','terno_classico':'Terno de pastor','camisa':'Camisa social','polo':'Polo e calça','camiseta':'Camiseta','blazer':'Blazer e saia','blusa_saia':'Blusa e saia','vestido_midi':'Vestido midi','vestido_social':'Vestido de gala'}
ATUAIS_M=('social','terno_slim','terno_classico','camisa','polo','camiseta')
ATUAIS_F=('social','terno_slim','camisa','polo','camiseta','blazer','blusa_saia','vestido_midi','vestido_social')
CURTA_MANGA=('polo','camiseta')
def _sapato(cx,lado,cor,bico):
    return f'<g transform="translate({cx} 1040) scale({lado} 1)">'+E(0,50,56,10,'#000',0,.18)+P(f'M-22 18 C-{26+bico} 26 -{40+bico} 34 -{38+bico} 46 C-{36+bico} 56 4 56 22 52 C32 48 30 28 22 18Z',cor,4)+F(f'M-{36+bico} 47 C-20 54 6 54 24 48 L22 53 C4 58 -30 58 -{36+bico} 47Z','#000',.35)+T('M-22 32 C-10 28 0 28 10 32','#FFFFFF',3,.35)+'</g>'
def _sapatilha(cx,lado,cor):
    return f'<g transform="translate({cx} 1040) scale({lado} 1)">'+E(0,48,40,9,'#000',0,.18)+P('M-16 20 C-18 30 -32 34 -32 44 C-30 54 4 54 16 48 C22 40 18 28 16 20Z',cor,4)+T('M-18 34 C-6 40 6 38 16 30',cor,3)+T('M-24 42 C-12 38 -2 40 8 38','#FFFFFF',3,.3)+'</g>'
def pes_atuais(k,sexo,cor_calca):
    if sexo=='f' and k not in ('polo','camiseta'):
        cor='#3A1C14' if k!='vestido_social' else '#B98A34'
        return _sapatilha(266,1,cor)+_sapatilha(334,-1,cor)
    cor={'terno_classico':'#5A3018','camiseta':'#F1EEE8','polo':'#6B3A1E'}.get(k,'#201512')
    bico=8 if k=='terno_slim' else 0
    return _sapato(258,1,cor,bico)+_sapato(342,-1,cor,bico)
def calca(k,c,s):
    larg={'terno_slim':30,'terno_classico':52,'social':44,'camisa':40,'polo':40,'camiseta':36}.get(k,40)
    fim=1062
    r=P(f'M228 632 C262 640 338 640 372 632 C378 720 {342+larg+2} 900 {340+larg} {fim} L{344} {fim} C336 920 314 800 302 740 L298 740 C286 800 264 920 256 {fim} L{260-larg} {fim} C{258-larg} 900 222 720 228 632Z',c,5)
    r+=F(f'M232 660 C228 780 {264-larg} 940 {266-larg} 1054 L{276-larg} 1054 C248 920 254 780 262 672Z',s)+F('M300 740 C316 800 334 920 344 1056 L356 1056 C346 920 326 800 300 700Z',s)
    r+=T(f'M{262-larg/2} 790 L{258-larg/2} 1030 M{338+larg/2} 790 L{342+larg/2} 1030',s,4)+T('M300 660 V736',L,3.5)
    return r
def saia(c,s,d,longa=1000,roda=60):
    r=P(f'M232 624 C270 640 330 640 368 624 C396 720 {368+roda} 880 {372+roda} {longa} C340 {longa+22} 260 {longa+22} {228-roda} {longa} C{232-roda} 880 204 720 232 624Z',c,5)
    r+=F(f'M244 660 C222 780 {236-roda} 900 {236-roda} {longa-6} L{268-roda} {longa+4} C250 900 254 780 270 668Z',s)
    r+=T(f'M282 670 C270 780 262 900 {264-roda/2} {longa+4} M322 670 C336 780 340 900 {342+roda/2} {longa+4}',d,4.5)
    return r
def pernas_f(pk,y0):
    b=pk['b']; r=''
    for x in (268,332): r+=P(f'M{x-19} {y0} C{x-18} 1010 {x-13} 1030 {x-13} 1062 L{x+13} 1062 C{x+13} 1030 {x+18} 1010 {x+19} {y0}Z',b,4)
    return r
def _tronco(sexo,barra=660):
    if sexo=='f': return f'M224 424 C244 452 272 466 300 468 C328 466 356 452 376 424 C396 488 382 552 368 610 C376 634 380 646 380 {barra} C330 {barra+14} 270 {barra+14} 220 {barra} C220 646 224 634 232 610 C218 552 204 488 224 424Z'
    return f'M222 424 C244 456 272 470 300 472 C328 470 356 456 378 424 C398 500 384 590 376 {barra} C330 {barra+14} 270 {barra+14} 224 {barra} C216 590 202 500 222 424Z'
def roupa_atual(k,sexo,pk,cor,cor2,PANO):
    c,s,d=PANO[cor]; c2,s2,d2=PANO[cor2]; fem=sexo=='f'; r=''
    terno=k in ('social','terno_slim','terno_classico','blazer')
    saia_=fem and k in ('social','terno_slim','camisa','blazer','blusa_saia')
    # parte de baixo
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
    # parte de cima
    if terno:
        barra={'terno_classico':752,'terno_slim':690,'social':722,'blazer':700}[k]
        r+=P(_tronco(sexo,barra),c,5)+F(f'M232 470 C216 560 226 640 230 {barra-6} L248 {barra+2} C244 600 246 530 252 480Z',s)
        fundo_v=590 if k!='terno_classico' else 610
        r+=P(f'M252 444 L300 {fundo_v} L348 444 C330 464 316 470 300 470 C284 470 270 464 252 444Z','#F7F5F0',4)
        if k=='terno_classico':
            r+=P(f'M262 512 L300 {fundo_v} L338 512 L346 {barra-30} L300 {barra-6} L254 {barra-30}Z',s,4)
            for y in (636,672,708): r+=E(300,y,6,6,'#D9B25A',2.5)
        if not fem:
            lg={'terno_slim':8,'social':13,'terno_classico':18,'blazer':12}[k]
            r+=P(f'M{300-lg*.7} 470 h{lg*1.4} l-3 14 L{300+lg} 566 L300 {fundo_v-4} L{300-lg} 566 L{300-lg*.7+3} 484Z',c2,3.5)
        abre={'terno_slim':22,'social':30,'terno_classico':44,'blazer':30}[k]
        for m in (1,-1):
            X=lambda x:300+(x-300)*m
            r+=P(f'M{X(250)} 440 L{X(300)} {fundo_v+4} L{X(300-abre)} {fundo_v-24} L{X(300-abre-18)} 530 L{X(300-abre-4)} 520 L{X(236)} 446Z',c,4)
            r+=T(f'M{X(250)} 440 L{X(300-abre-4)} 520',d,3)
        r+=T(f'M300 {fundo_v+4} V{barra+6}',L,4)
        for y in ((fundo_v+40,) if k!='social' else (fundo_v+36,fundo_v+84)): r+=E(312,y,7,7,'#201410' if cor!='preto' else '#8A8A8A',2.5)
        r+=T(f'M246 {barra-70} h36 M318 {barra-70} h36',s if cor!='preto' else d,5)
        if k in ('terno_classico','social'): r+=P('M330 536 l28 -6 v10 l-10 6 -6 -5 -6 8Z','#F7F5F0',3)
    elif k in ('camisa','polo','camiseta','blusa_saia'):
        barra=652 if not fem else 640
        r+=P(_tronco(sexo,barra),c,5)+F(f'M232 472 C218 550 226 610 230 {barra-6} L248 {barra+2} C244 590 246 530 252 482Z',s)
        r+=T('M262 620 q14 10 26 2 M344 560 q-12 14-26 14',d,4)
        if k=='camiseta':
            r+=P('M258 436 C268 476 332 476 342 436 C326 452 312 458 300 458 C288 458 274 452 258 436Z',pk['b'],3.5)+T('M250 440 C262 490 338 490 350 440',s,9)+T('M276 560 h48 M300 534 v66','#F7F5F0',11)
        else:
            r+=P('M270 444 L300 500 L330 444 C318 456 310 460 300 460 C290 460 282 456 270 444Z',pk['b'],3)
            if k=='blusa_saia':
                r+=T('M252 438 C270 494 330 494 348 438','#F7F5F0',9)+E(300,508,9,9,'#E9BC4A',3.5)
            else:
                for m in (1,-1):
                    X=lambda x:300+(x-300)*m
                    r+=P(f'M{X(254)} 434 L{X(300)} 500 L{X(276)} 512 L{X(236)} 452Z',c,4)
                fim=barra+4 if k=='camisa' else 570
                r+=T(f'M300 500 V{fim}',L,3.5)
                for y in range(522,int(fim)-10,38): r+=E(300,y,5,5,'#F7F5F0',2.5)
                if k=='camisa': r+=T('M322 540 h34 v30 h-34z',d,3.5)
                else: r+=T('M322 540 h30',d,4)
        if not fem or k=='polo': r+=P(f'M226 {barra-20} C270 {barra-6} 330 {barra-6} 374 {barra-20} L375 {barra+6} C330 {barra+20} 270 {barra+20} 225 {barra+6}Z','#3A2216' if k!='camiseta' else s,4)+P(f'M288 {barra-10} h24 v24 h-24Z','#D9A93C' if k!='camiseta' else s,3)
    elif k=='vestido_midi':
        r+=P(_tronco('f',640),c,5)+F('M232 472 C218 550 226 610 230 634 L248 642 C244 590 246 530 252 482Z',s)
        r+=P('M262 440 C270 470 330 470 338 440 C322 452 312 456 300 456 C288 456 278 452 262 440Z',pk['b'],3.5)+T('M254 444 C268 486 332 486 346 444','#F7F5F0',8)
        r+=P('M228 618 C270 634 330 634 372 618 L376 650 C330 668 270 668 224 650Z',c2,4)
        for y in (510,552,594): r+=E(300,y,6,6,'#F7F5F0',2.5)
    else:
        r+=P(_tronco('f',640),c,5)+F('M232 472 C218 550 226 610 230 634 L248 642 C244 590 246 530 252 482Z',s)
        r+=P('M248 436 C264 500 336 500 352 436 C330 458 314 464 300 464 C286 464 270 458 248 436Z',pk['b'],3.5)+T('M242 442 C260 516 340 516 358 442','#E9BC4A',9)
        r+=P('M228 616 C270 632 330 632 372 616 L376 650 C330 668 270 668 224 650Z','#E9BC4A',4)
        for x,y in ((262,540),(338,546),(300,580),(254,730),(344,780),(286,860),(236,930),(370,900),(316,960)): r+=T(f'M{x} {y-9} v18 M{x-9} {y} h18','#FFE9A0',3.5)
    return r

# ===================== roupas biblicas extras =====================
BIBLICAS_NOVAS={'pescador':'Pescador','nobre':'Nobre','viajante':'Viajante','nupcial':'Festa hebraica'}

# ===================== itens =====================
ITENS_NOVOS={'biblia':'Bíblia','microfone':'Microfone','baqueta':'Baqueta','violao':'Violão','pandeiro':'Pandeiro','flauta':'Flauta','flores':'Flores','calice':'Cálice','pomba':'Pomba'}
POSE_NOVA={'biblia':'abraco','violao':'abraco','pandeiro':'abraco','microfone':'haste','baqueta':'haste','flauta':'haste','flores':'haste','calice':'palma','pomba':'palma'}
def item_novo(k):
    if k=='biblia':
        s='<g transform="translate(350 562) rotate(8)">'+P('M-60 -92 h112 q10 0 10 10 v168 q0 8 -10 8 h-112Z','#F3E3BC',4.5)+P('M-70 -98 h112 q8 0 8 8 v170 q0 8 -8 8 h-112 q-8 0 -8 -8 v-170 q0 -8 8 -8Z','#5A1A12',5)
        s+=T('M-60 -96 V86','#7F170F',5)+T('M-46 -82 h82 v150 h-82z','#D9A93C',4)+T('M-5 -56 v62 M-24 -36 h38','#EBD49A',11)+P('M10 88 h16 v30 l-8 -8 -8 8Z','#C0392B',3)
        return s+'</g>'
    if k=='violao':
        s='<g transform="translate(356 606) rotate(-46) scale(.9)">'
        s+=P('M-12 -250 h24 v200 h-24Z','#5A3118',4.5)+P('M-19 -300 h38 l-4 54 h-30Z','#3A1C0C',4.5)
        for y in (-290,-272,-256): s+=E(-24,y,6,5,'#D9B25A',3)+E(24,y,6,5,'#D9B25A',3)
        s+=P('M0 -84 C50 -86 66 -52 54 -22 C46 0 54 8 76 30 C102 62 84 128 0 132 C-84 128 -102 62 -76 30 C-54 8 -46 0 -54 -22 C-66 -52 -50 -86 0 -84Z','#C8803A',5)
        s+=F('M-70 40 C-90 70 -70 118 -10 126 C-52 104 -66 76 -70 40Z','#8F4E22')+E(0,8,26,26,'#3A1C0C',4)+E(0,8,32,32,'none',0)+P('M-30 72 h60 v14 h-60Z','#3A1C0C',3)
        s+=T('M-7 -290 V74 M0 -290 V74 M7 -290 V74','#FFF4CC',2)
        return s+'</g>'
    if k=='pandeiro':
        s=E(348,558,86,86,'#A9602A',5)+E(348,558,66,66,'#F5E6C4',4.5)+F('M300 520 C318 500 352 494 378 502 C346 506 318 522 304 548Z','#FFFFFF',.7)
        for a in range(0,360,45):
            x=348+76*math.cos(math.radians(a)); y=558+76*math.sin(math.radians(a))
            s+=f'<g transform="rotate({a+90} {x:.1f} {y:.1f})">'+E(x,y,15,7,'#E9BC4A',3)+'</g>'
        return s
    if k=='microfone':
        s=T('M489 650 C492 700 470 720 478 800 C486 880 520 900 510 1000',L,9)
        s+=P('M474 500 h30 l-5 150 h-20Z','#2B2B31',4.5)+F('M480 506 h8 l-2 138 h-4Z','#6A6A74')+P('M470 488 h38 v18 h-38Z','#B9BEC6',4)
        s+=E(489,456,36,38,'#C3CAD3',5)+T('M462 440 h54 M456 458 h66 M464 476 h50 M476 422 v68 M502 422 v68','#6E7987',3)+E(476,442,8,11,'#FFFFFF',0,.6)
        return s
    if k=='baqueta':
        s=T('M489 660 L489 330',L,24)+T('M489 658 L489 332','#D9A862',15)+T('M485 650 L485 342','#F3D29A',4)
        return s+E(489,318,15,24,'#E8BE78',4.5)
    if k=='flauta':
        s=P('M476 330 h26 v380 h-26Z','#B9783C',4.5)+F('M492 336 h7 v368 h-7Z','#8A5424')+P('M472 326 h34 v22 h-34Z','#E9BC4A',4)+P('M472 694 h34 v22 h-34Z','#E9BC4A',4)
        for y in (384,416,448,480,656): s+=E(487,y,6,7,'#3A1C0C')
        return s
    if k=='flores':
        s=''
        for d in ('M489 640 C486 560 456 500 444 456','M489 640 V420','M489 640 C494 560 524 500 536 462'): s+=T(d,L,13)+T(d,'#4E7A30',7)
        s+=E(462,500,24,10,'#6F9E40',3.5)+E(520,510,24,10,'#6F9E40',3.5)
        for x,y,c in ((444,450,'#F2879B'),(536,456,'#FFD34E'),(489,414,'#E8607A'),(470,478,'#FFFFFF')):
            for a in range(0,360,72): s+=f'<g transform="rotate({a} {x} {y})">'+E(x,y-17,11,17,c,3.5)+'</g>'
            s+=E(x,y,9,9,'#F5A623',3)
        return s
    if k=='calice':
        s=P('M58 470 h82 c0 40 -18 58 -32 60 l0 22 c14 4 22 10 24 18 h-66 c2 -8 10 -14 24 -18 l0 -22 c-14 -2 -32 -20 -32 -60Z','#E9BC4A',5)
        return s+E(99,470,41,9,'#7A1F2A',4)+F('M68 484 c2 22 10 34 20 40 c-4 -14 -6 -26 -4 -40Z','#FFF0B0')+E(99,500,8,10,'#B3202A',3)
    if k=='pomba':
        s=P('M50 548 C40 520 60 500 80 506 C78 484 92 470 110 474 C130 478 132 500 124 510 C150 508 170 516 188 504 C186 530 170 540 152 540 C148 566 116 578 88 572 C68 570 54 562 50 548Z','#FDFCF8',4.5)
        s+=P('M92 520 C110 486 144 466 176 470 C170 490 160 494 152 494 C162 500 160 508 150 510 C154 520 144 528 118 538 C104 540 94 532 92 520Z','#FFFFFF',4)+T('M112 520 C128 508 140 498 160 488','#C9C5BF',3.5)
        return s+E(100,492,4.5,5,'#2A1A14')+P('M81 498 L62 504 L82 512Z','#F5A623',3.5)+T('M56 508 C40 520 30 540 34 556','#5E7A2A',5)+E(34,540,9,5,'#8DB544',2.5)+E(44,558,9,5,'#8DB544',2.5)
    return ''

# ===================== fundos (coordenadas do boneco) =====================
FUNDOS_NOVOS={'igreja':'Igreja','pulpito':'Púlpito','louvor':'Palco de louvor','gabinete':'Gabinete','jerusalem':'Jerusalém','jordao':'Rio Jordão','campo':'Campo ao entardecer','ceu':'Céu','vinho':'Vinho','azul':'Azul'}
def _grad(i,a,b): return f'<linearGradient id="{i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{a}"/><stop offset="1" stop-color="{b}"/></linearGradient>'
def _r(x,y,w,h,f,o=1,rx=0): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{f}" opacity="{o}"/>'
def _chao(c): return _r(-200,1010,1000,300,c)
def fundo_novo(k):
    ceu={'igreja':('#F6E7C4','#E3C58E'),'pulpito':('#5E140E','#2E0806'),'louvor':('#120A2E','#3B1D63'),'gabinete':('#7A5234','#5A3A24'),'jerusalem':('#5B8FC4','#F7D9A0'),'jordao':('#6FB0D8','#E2F0E0'),'campo':('#6B3F7A','#F7A650'),'ceu':('#4C93D6','#D8EEFC'),'vinho':('#8E2016','#3E0906'),'azul':('#2F5C9A','#152A4E')}[k]
    s=_grad('f'+k,*ceu)+_r(-200,-150,1000,1500,f'url(#f{k})')
    if k=='igreja':
        for x in (30,450): s+=P(f'M{x} 720 V330 Q{x+60} 220 {x+120} 330 V720Z','#9CC7E8',5)+T(f'M{x+60} 270 V720 M{x} 420 h120 M{x} 560 h120','#7A5A34',7)
        s+=_r(80,70,18,120,'#8A6231')+_r(48,100,82,18,'#8A6231')+_chao('#8A5A30')+T('M-100 1060 h800 M-100 1110 h800','#6E4522',4)
    if k=='pulpito':
        for x in range(-60,700,90): s+=F(f'M{x} -100 C{x+40} 300 {x-10} 700 {x+30} 1010 L{x+70} 1010 C{x+40} 600 {x+80} 300 {x+45} -100Z','#7F170F',.8)
        s+=_chao('#4A2614')+P('M420 760 h160 l-18 340 h-124Z','#8A5A30',5)+P('M408 736 h184 v30 h-184Z','#A9702C',5)+T('M500 800 v120 M466 836 h68','#EBD49A',12)
    if k=='louvor':
        for x,c in ((40,'#7C4DFF'),(300,'#FFC857'),(560,'#2EC4B6')): s+=F(f'M{x} -150 L{x-170} 1010 H{x+170}Z',c,.22)+E(x,0,24,24,c,0,.9)
        for x,y in ((60,300),(120,160),(500,220),(540,420),(420,90),(180,520),(470,600)): s+=E(x,y,5,5,'#FFF4CC',0,.8)
        s+=_chao('#1C1230')+T('M-100 1014 h800','#C29B52',8)+_r(30,780,100,240,'#14101F',1,10)+E(80,850,32,32,'#3A3350')+E(80,950,42,42,'#3A3350')
    if k=='gabinete':
        for y in (120,330,540,750):
            s+=_r(-100,y+160,800,18,'#3A2414')
            x=-40
            for i,c in enumerate(('#7F170F','#2F4A7A','#4B5C29','#C9A04A','#5E3478','#8A4A2C')*4):
                w=26+(i*7)%16; h=110+(i*29)%48; s+=_r(x,y+160-h,w,h,c,1,3)+_r(x+4,y+170-h,w-8,6,'#EBD49A',.7); x+=w+6
                if x>650: break
        s+=_chao('#6B4226')
    if k=='jerusalem':
        s+=E(470,160,52,52,'#FFF0B0')
        for x,y,w,h in ((-60,640,130,380),(60,700,90,320),(400,660,100,360),(490,580,150,440),(140,760,80,260),(340,750,80,260)):
            s+=_r(x,y,w,h,'#D8B87A')+''.join(_r(x+i*26,y-18,16,20,'#D8B87A') for i in range(int(w//26)))+_r(x+w/2-12,y+50,24,44,'#7A5A34',1,12)
        s+=P('M200 760 q40-90 100-90 q60 0 100 90Z','#E9BC4A',4)+_r(196,760,208,260,'#E4C68C')+_chao('#C9A064')
    if k=='jordao':
        s+=F('M-100 640 C60 520 180 660 320 590 C440 540 560 600 700 540 V1010 H-100Z','#7FA862')+F('M-100 800 C100 750 260 830 420 790 C540 760 620 800 700 780 V1010 H-100Z','#2F8FBF')
        s+=T('M20 850 h90 M180 900 h70 M430 860 h100 M330 960 h80 M60 970 h60','#CDEFFB',8,.8)+_chao('#C9A36A')
        for x,y in ((40,800),(560,790),(590,810),(10,815)): s+=T(f'M{x} {y} q-8-70 4-130','#4E7A30',7)+E(x+4,y-136,8,26,'#8A5A30')
    if k=='campo':
        s+=E(300,560,130,130,'#FFD58A',0,.85)+F('M-100 760 C80 640 220 760 360 700 C500 640 620 720 700 680 V1010 H-100Z','#8A6A2C')+_chao('#B58A3A')
        for x in range(-40,660,38): s+=T(f'M{x} 1012 q6-50 {(-1)**(x//38)*12}-92','#E9BC4A',5)+E(x+(-1)**(x//38)*12,915,6,16,'#F6D77A')
    if k=='ceu':
        for x,y,r in ((60,200,54),(120,180,70),(190,214,48),(430,330,50),(500,310,66),(560,346,44),(40,700,60),(560,760,70)): s+=E(x,y,r*1.2,r*.8,'#FFFFFF',0,.92)
        s+=E(150,1100,260,90,'#FFFFFF')+E(440,1110,260,100,'#FFFFFF')
    if k in ('vinho','azul'):
        s+=E(300,520,300,420,'#FFFFFF',0,.09)+E(300,520,200,280,'#FFFFFF',0,.08)+f'<rect x="34" y="40" width="532" height="1060" rx="40" fill="none" stroke="#C29B52" stroke-width="6" opacity=".7"/>'
    return s

# ===================== efeitos e movimentos =====================
EFEITOS={'':'Nenhum','brilho':'Brilhos','notas':'Notas musicais','pomba':'Pomba','luz':'Luz do céu','petalas':'Pétalas','coracoes':'Corações','fogo':'Línguas de fogo'}
MOVIMENTOS={'aceno':'Tchau','bencao':'Bênção','alegria':'Alegria','atras':'Mãos para trás'}
def efeito_atras(k):
    if k=='luz':
        return ''.join(F(f'M300 -60 L{x-46} 640 L{x+46} 640Z','#FFF2B0',.38) for x in (60,180,300,420,540))+E(300,230,190,190,'#FFF6C8',0,.55)
    return ''
def efeito(k):
    s=''
    if k=='brilho':
        for x,y,r in ((70,170,30),(530,240,36),(90,420,18),(520,520,22),(160,80,16),(470,90,24),(60,760,24),(545,820,18)):
            s+=P(f'M{x} {y-r} Q{x+r*.18} {y-r*.18} {x+r} {y} Q{x+r*.18} {y+r*.18} {x} {y+r} Q{x-r*.18} {y+r*.18} {x-r} {y} Q{x-r*.18} {y-r*.18} {x} {y-r}Z','#FFD34E',3)
    if k=='notas':
        for x,y,c in ((80,200,'#7F170F'),(500,150,'#2F4A7A'),(540,380,'#5E3478'),(60,390,'#2F6B45'),(130,90,'#C4762C')):
            s+=E(x,y+52,17,13,c,3.5)+T(f'M{x+15} {y+50} V{y} q26 8 26 34',L,11)+T(f'M{x+15} {y+50} V{y} q26 8 26 34',c,6)
    if k=='pomba':
        s+='<g transform="translate(390 -440) scale(1.05)">'+item_novo('pomba')+'</g>'
    if k=='petalas':
        for i,(x,y) in enumerate(((70,120),(150,230),(520,160),(470,300),(60,520),(540,590),(90,840),(520,900),(120,60),(440,70))):
            s+=f'<g transform="rotate({i*47} {x} {y})">'+E(x,y,11,19,('#F2879B','#FFC0CB','#E8607A')[i%3],3)+'</g>'
    if k=='coracoes':
        for x,y,z in ((80,190,1.3),(510,160,1.6),(540,390,1),(70,420,.9),(150,80,.8)):
            s+=f'<g transform="translate({x} {y}) scale({z})">'+P('M0 30 C-34 8 -32 -22 -14 -22 C-6 -22 -1 -16 0 -10 C1 -16 6 -22 14 -22 C32 -22 34 8 0 30Z','#D9364A',3.5)+'</g>'
    if k=='fogo':
        for x,y,z in ((300,34,1.3),(150,120,.9),(450,120,.9),(90,260,.7),(510,260,.7)):
            s+=f'<g transform="translate({x} {y}) scale({z})">'+P('M0 -40 C14 -12 30 0 22 22 C14 42 -16 42 -22 22 C-28 2 -8 -12 0 -40Z','#F29A2E',3.5)+F('M0 -8 C10 8 14 18 6 28 C-4 34 -12 24 -8 14 C-4 6 0 2 0 -8Z','#FFE9A0')+'</g>'
    return s
