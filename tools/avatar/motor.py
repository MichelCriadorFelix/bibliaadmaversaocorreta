# Motor do avatar: pose, roupa, cabelo, rosto e acessorios sao pecas separadas.
# avatar(config) -> SVG. PRESETS guarda o pastor, a mulher e o jovem aprovados.
import json, math, os
from d import L,P,F,T,E
import mais, v3, roupas, re
from mais import engrossar

AQUI=os.path.dirname(os.path.abspath(__file__))
FUNDOS=json.load(open(os.path.join(AQUI,'fundos.json')))

def _tom(h,q):
    c=[int(h[i:i+2],16) for i in (1,3,5)]
    return '#'+''.join('%02X'%max(0,min(255,round(v*(1+q) if q<0 else v+(255-v)*q))) for v in c)

# =============== paletas ===============
def _pk(b,s,l,rubor,labio): return dict(b=b,s=s,l=l,rubor=rubor,labio=labio)
PELE={'clara':_pk('#F6D2B4','#DCA582','#FFE8D6','#E57368','#C06A5C'),
      'rosada':_pk('#EDBC94','#CF9067','#FAD5B4','#E0685A','#B9604F'),
      'oliva':_pk('#DFB686','#BC8F5C','#F2D2A8','#D7725E','#A85848'),
      'dourada':_pk('#DDA474','#BC7F52','#F0C296','#D96A55','#A95444'),
      'morena':_pk('#C98A5E','#A9663F','#E2AC80','#D9655A','#9A4A3A'),
      'escura':_pk('#8E5537','#6E3D26','#A96E4C','#B4463C','#8C3B36'),
      'negra':_pk('#6B3F2A','#4F2A1B','#8A5840','#9E3B34','#7E332F'),
      'retinta':_pk('#4F2C1D','#371C11','#6D4330','#87332D','#6B2A27')}
NOME_PELE={'clara':'Clara','rosada':'Rosada','oliva':'Oliva','dourada':'Dourada','morena':'Morena','escura':'Morena escura','negra':'Negra','retinta':'Negra retinta'}
# (base, brilho)
CAB={'escuro':('#2E1A10','#573420'),'preto':('#22140F','#4A2E24'),'castanho':('#4A2A17','#754628'),'ruivo':('#8A3D1C','#B8602E'),
     'loiro':('#B98232','#E4B660'),'grisalho':('#8E8984','#BDB8B2'),'branco':('#D9D5CE','#F6F3EE')}
NOME_CAB={'escuro':'Castanho escuro','preto':'Preto','castanho':'Castanho','ruivo':'Ruivo','loiro':'Loiro','grisalho':'Grisalho','branco':'Branco'}
OLHO_COR={'preto':'#1F120C','escuro':'#3E2210','castanho':'#5A3216','avela':'#7A5428','ambar':'#B5741C','mel':'#9A6B24','verde':'#4F6B32','azul':'#3E6FA8','cinza':'#6E7C8A'}
# (base, sombra, dobra)
PANO={'linho':('#EBDDBB','#CDB98F','#BFA878'),'vinho':('#8B2318','#5E140E','#B04A3A'),
      'petroleo':('#1F6468','#154A4F','#3F8688'),'oliva':('#64793A','#4B5C29','#88A055'),
      'azul':('#2F4A7A','#20355C','#4C6A9E'),'purpura':('#5E3478','#43235A','#80549A'),
      'ocre':('#C4762C','#9C571B','#DC9A50'),'terra':('#8A4A2C','#63321D','#A86A48'),'branco':('#F4EFE4','#D8CEB8','#C6BA9E')}
PANO.update({'preto':('#2A2A30','#17171B','#55555F'),'cinza':('#6E7178','#515359','#92969E'),'marinho':('#1F2F52','#131E36','#3C5080'),'rosa':('#C86A80','#A34F64','#E08FA2'),'bege':('#C9A87A','#A8875A','#E0C49A'),'jeans':('#3F6690','#2D4C6E','#6289B4')})
NOME_PANO={'preto':'Preto','cinza':'Cinza','marinho':'Marinho','rosa':'Rosa','bege':'Bege','jeans':'Jeans','linho':'Linho','vinho':'Vinho','petroleo':'Verde-azul','oliva':'Oliva','azul':'Azul','purpura':'Púrpura','ocre':'Ocre','terra':'Terra','branco':'Branco'}

# =============== rostos (8) ===============
# cranio igual em todos (o cabelo serve em qualquer um); muda bochecha e queixo
ROSTOS={
 'classico':dict(nome='Clássico',d='M204 195 C206 120 252 105 300 105 C348 105 394 120 396 195 C400 250 394 305 368 348 C348 378 325 390 300 390 C275 390 252 378 232 348 C206 305 200 250 204 195Z',
     orelha=(204,252,17,28),sombra='M370 170 C392 220 390 300 355 350 C385 320 398 270 396 205Z',op=.72,brilho=(278,162,48,26),rubor=(236,286,.30),sx=1.0,queixo=390),
 'suave':dict(nome='Suave',d='M208 200 C208 128 254 108 300 108 C346 108 392 128 392 200 C394 262 382 308 352 344 C334 366 318 378 300 378 C282 378 266 366 248 344 C218 308 206 262 208 200Z',
     orelha=(207,254,16,27),sombra='M372 185 C388 240 376 306 340 352 C368 330 386 290 388 240Z',op=.68,brilho=(280,160,46,24),rubor=(237,288,.28),sx=.95,queixo=378),
 'oval':dict(nome='Oval',d='M206 198 C207 126 253 106 300 106 C347 106 393 126 394 198 C396 258 390 306 364 342 C346 368 324 384 300 384 C276 384 254 368 236 342 C210 306 204 258 206 198Z',
     orelha=(207,254,16,27),sombra='M372 185 C388 240 376 306 340 352 C368 330 386 290 388 240Z',op=.68,brilho=(280,160,46,24),rubor=(237,288,.28),sx=.97,queixo=384),
 'fino':dict(nome='Fino',d='M212 200 C212 126 256 106 300 106 C344 106 388 126 388 200 C388 256 376 308 350 344 C332 370 316 388 300 388 C284 388 268 370 250 344 C224 308 212 256 212 200Z',
     orelha=(210,254,15,26),sombra='M368 186 C382 240 370 306 336 354 C362 330 380 288 382 240Z',op=.68,brilho=(282,160,42,24),rubor=(240,286,.26),sx=.90,queixo=388),
 'redondo':dict(nome='Redondo',d='M204 205 C205 128 252 106 300 106 C348 106 395 128 396 205 C402 260 396 312 370 342 C350 366 326 376 300 376 C274 376 250 366 230 342 C204 312 198 260 204 205Z',
     orelha=(204,254,16,27),sombra='M376 190 C394 250 382 312 344 348 C374 330 392 288 392 235Z',op=.68,brilho=(278,160,48,25),rubor=(235,290,.32),sx=1.03,queixo=376),
 'quadrado':dict(nome='Quadrado',d='M205 195 C206 122 252 105 300 105 C348 105 394 122 395 195 C398 250 398 300 386 338 C368 366 340 384 300 384 C260 384 232 366 214 338 C202 300 202 250 205 195Z',
     orelha=(204,252,16,27),sombra='M374 185 C390 240 392 300 376 340 C362 358 350 364 340 370 C372 362 390 336 392 300Z',op=.68,brilho=(278,160,48,25),rubor=(236,286,.26),sx=1.04,queixo=384),
 'diamante':dict(nome='Diamante',d='M208 194 C210 122 254 106 300 106 C346 106 390 122 392 194 C402 246 402 282 378 318 C354 352 324 384 300 388 C276 384 246 352 222 318 C198 282 198 246 208 194Z',
     orelha=(205,248,16,26),sombra='M374 186 C394 238 386 290 342 350 C372 324 394 282 394 234Z',op=.68,brilho=(280,160,45,24),rubor=(234,280,.28),sx=.96,queixo=388),
 'coracao':dict(nome='Coração',d='M204 195 C206 120 252 105 300 105 C348 105 394 120 396 195 C398 248 386 292 356 332 C336 362 318 388 300 388 C282 388 264 362 244 332 C214 292 202 248 204 195Z',
     orelha=(206,250,16,27),sombra='M372 180 C392 232 378 296 336 350 C366 322 390 280 392 232Z',op=.68,brilho=(278,160,46,24),rubor=(238,284,.32),sx=.94,queixo=386)}

# =============== olhos, sobrancelha, nariz, boca ===============
# (rx, ry, iris, y, x-esq, forma)
OLHOS={'amendoado':('Amendoado',26,17,13,232,256,'a'),'grande':('Grande',27,20,14.5,240,257,'a'),
       'redondo':('Redondo',27,19,13.5,238,257,'a'),'puxado':('Puxado',28,14,11.5,238,256,'p'),
       'sereno':('Sereno',26,17,12.5,239,256,'s'),'marcante':('Marcante',27,15,12,238,256,'m'),
       'pequeno':('Pequeno',20,13,10,238,258,'a')}
OLHOS={k:v+(0,) for k,v in OLHOS.items()}
OLHOS.update(mais.OLHOS_NOVOS)
def olho(cx,cy,rx,ry,iris,cor,pk,forma,lado,cilios,uid,dv=0,fechado=False):
    # lado=-1 olho da esquerda na tela, +1 direita
    def p(x,y): return f'{x:.1f} {y:.1f}'
    sd='L' if lado<0 else 'R'
    if fechado:
        s=T(f'M{cx-rx*.9} {cy-ry*.28} Q{cx} {cy-ry*.55} {cx+rx*.9} {cy-ry*.28}',pk['s'],2.2,.38)
        s+=T(f'M{cx-rx*.72} {cy+ry*.06} Q{cx} {cy+ry*.42} {cx+rx*.72} {cy+ry*.06}',pk['l'],1.8,.24)
        s+=T(f'M{cx-rx} {cy+2} Q{cx} {cy+ry*.72} {cx+rx} {cy+2}',L,5.5)
        if cilios!='sem':
            s+=T(f'M{cx+lado*rx} {cy+2} q{lado*7} 4 {lado*10} 0',L,3)
            if cilios in ('longos','volumosos'): s+=T(f'M{cx+lado*rx*.72} {cy+ry*.3} q{lado*5} 5 {lado*8} 2',L,2.6)
        return s
    if forma=='f':
        s=T(f'M{cx-rx} {cy+6} C{cx-rx*.5} {cy-ry} {cx+rx*.5} {cy-ry} {cx+rx} {cy+6}',L,6.5)
        s+=T(f'M{cx-rx*.75} {cy-ry*.4} Q{cx} {cy-ry*1.05} {cx+rx*.75} {cy-ry*.4}',pk['s'],2.2,.55)
        if cilios!='sem': s+=T(f'M{cx+lado*rx} {cy+4} q{lado*8} -1 {lado*11} -8',L,3.5)
        return s
    ye=cy+2; yd=cy
    if forma=='p': ye,yd=(cy-6,cy+5) if lado<0 else (cy+5,cy-6)
    if forma=='s': ye,yd=(cy+8,cy+1) if lado<0 else (cy+1,cy+8)
    top=ry if forma!='m' else ry*.62
    cima=f'C{p(cx-rx*.55,cy-top)} {p(cx+rx*.55,cy-top)} {p(cx+rx,yd)}'
    d=f'M{p(cx-rx,ye)} {cima} C{p(cx+rx*.5,cy+ry*.8)} {p(cx-rx*.5,cy+ry*.8)} {p(cx-rx,ye)}Z'
    cl=f'o{uid}{sd}'; irid=f'ir{uid}{sd}'
    s=f'<clipPath id="{cl}"><path d="{d}"/></clipPath>'+F(d,'#FAF6F0')
    # canto lacrimal interno discreto + profundidade da esclera e iris radial
    lx=cx+rx*.78 if lado<0 else cx-rx*.78
    ix=cx+dv; esc_ir=_tom(cor,-0.46); clr_ir=_tom(cor,0.28); topo_ir=_tom(cor,0.16)
    s+=f'<radialGradient id="{irid}" cx=".46" cy=".38" r=".58"><stop offset="0" stop-color="{topo_ir}"/><stop offset=".58" stop-color="{cor}"/><stop offset="1" stop-color="{esc_ir}"/></radialGradient>'
    s+=f'<g clip-path="url(#{cl})">'
    s+=F(f'M{cx-rx} {cy-ry} h{2*rx} v{ry*.6} q{-rx} {ry*.32} {-2*rx} 0z',pk['s'],.18)
    s+=E(cx-rx*.92,cy,rx*.22,ry*.82,pk['s'],0,.14)+E(cx+rx*.92,cy,rx*.22,ry*.82,pk['s'],0,.14)
    s+=E(lx,cy+2,4.5,3.5,pk['rubor'],0,.32)
    s+=E(ix,cy-1,iris,iris*1.05,esc_ir)+E(ix,cy-1,iris*.90,iris*.94,f'url(#{irid})')
    s+=E(ix+iris*.1,cy+iris*.18,iris*.56,iris*.44,clr_ir,0,.38)
    for k_ang in range(6):
        ang=k_ang*math.pi/3+.35; cs,sn=math.cos(ang),math.sin(ang)
        s+=T(f'M{ix+cs*iris*.48:.1f} {cy-1+sn*iris*.50:.1f} L{ix+cs*iris*.84:.1f} {cy-1+sn*iris*.88:.1f}',esc_ir,1.2,.32)
    s+=E(ix,cy-1,iris*.46,iris*.49,'#140A05')
    s+=E(ix-iris*.34,cy-iris*.44,iris*.29,iris*.29,'#FFFFFF',0,.96)+E(ix+iris*.34,cy+iris*.32,iris*.13,iris*.13,'#FFFFFF',0,.86)
    s+=F(f'M{cx-rx} {cy-ry} h{2*rx} v{ry*.50} q{-rx} {ry*.26} {-2*rx} 0z','#000',.13)+'</g>'
    # delineado superior natural + dobra da palpebra
    s+=T(f'M{p(cx-rx-1.5,ye)} C{p(cx-rx*.55,cy-top-1.8)} {p(cx+rx*.55,cy-top-1.8)} {p(cx+rx+1.5,yd)}',L,5.6)
    s+=T(f'M{p(cx-rx*.72,cy-top*.72-6)} Q{p(cx,cy-top-8.5)} {p(cx+rx*.72,cy-top*.72-6)}',pk['s'],2.1,.52)
    if cilios!='sem':
        x=cx+lado*(rx+1); y=ye if lado<0 else yd
        s+=T(f'M{x} {y} q{lado*7} -3 {lado*10} -10 M{x-lado*5} {y-6} q{lado*5} -4 {lado*6} -11',L,3.2)
        if cilios=='longos':
            s+=T(f'M{x-lado*11} {y-10} q{lado*4} -6 {lado*5} -12 M{x-lado*19} {cy-top*.74} q{lado*2} -6 {lado*2} -11 M{x-lado*27} {cy-top*.76} q{lado*1} -5 0 -10 M{x+lado*1} {y+3} q{lado*7} -1 {lado*11} -5',L,3.1)
        if cilios=='volumosos':
            s+=T(f'M{x-lado*6} {y-7} q{lado*7} -6 {lado*10} -14 M{x-lado*13} {y-11} q{lado*5} -7 {lado*6} -14 M{x-lado*21} {cy-top*.74} q{lado*3} -7 {lado*3} -13 M{x-lado*29} {cy-top*.76} q{lado*1} -6 0 -11 M{x-lado*37} {cy-top*.66} q{lado*-1} -5 {lado*-2} -9 M{x} {y} q{lado*9} -2 {lado*13} -8',L,3.6)
    s+=T(f'M{cx-rx*.58} {cy+ry*.66} C{cx-rx*.2} {cy+ry*.85} {cx+rx*.3} {cy+ry*.85} {cx+rx*.68} {cy+ry*.56}',pk['s'],2.2,.75)
    return s

SOBR={'natural':'Natural','fina':'Fina','grossa':'Grossa','arqueada':'Arqueada','reta':'Reta','firme':'Firme',**mais.SOBR_NOVAS}
def sobrancelha(k,c):
    if k in mais.SOBR_NOVAS: return mais.sobr_nova(k,c)
    cl=v3.mix(c,'#FFFFFF',.26)
    def par(d,fios=''):
        sb=T('M228 210 Q256 202 284 206',L,5.5,.07)
        return sb+d+fios+f'<g transform="translate(600 0) scale(-1 1)">{sb+d+fios}</g>'
    if k=='grossa':
        y=203
        return par(P(f'M222 {y+6} C240 {y-12} 270 {y-10} 286 {y+2} C270 {y} 245 {y-1} 222 {y+6}Z',c,2.5),T(f'M232 {y+1} Q256 {y-8} 278 {y}',cl,1.5,.45))
    if k=='natural': return par(P('M227 208 C243 195 268 196 285 204 C268 203 246 204 227 208Z',c,2.3),T('M236 203 Q258 197 278 202',cl,1.3,.42))
    if k=='arqueada': return par(P('M226 206 C243 190 267 188 285 198 C286 202 282 205 277 203 C262 195 244 198 226 206Z',c,2.2),T('M236 200 Q258 190 278 198',cl,1.3,.42))
    if k=='fina': return par(P('M229 207 C245 196 266 195 283 202 C271 203 249 203 229 207Z',c,2.0),T('M238 202 Q258 196 276 201',cl,1.1,.38))
    if k=='reta': return par(P('M227 202 C248 198 268 198 286 200 C287 205 283 208 278 207 C260 205 244 205 227 206Z',c,2.3),T('M236 202 H278',cl,1.3,.4))
    return par(P('M226 198 C246 194 268 198 286 207 C286 211 281 213 276 210 C258 203 242 201 226 203Z',c,2.3),T('M235 199 Q258 197 279 206',cl,1.3,.42))  # firme

NARIZ=v3.NARIZ_NOMES
def nariz(k,pk):
    n=v3.nariz(k,pk)
    return n if n else v3.nariz('natural',pk)

BOCA=v3.BOCA_NOMES
LABIOS=v3.LABIOS
def boca(k,lab,pk,fem,barbudo,bk='sem'):
    dy=14 if barbudo else 0
    return f'<g transform="translate(0 {dy})">'+v3.boca(k,lab,pk,fem,not barbudo)+'</g>'

_mc_n=0
MARCAS={'':'Lisa','corada':'Corada','sardas':'Sardas','pinta':'Pinta','pinta_queixo':'Pinta no queixo','covinhas':'Covinhas','cicatriz':'Cicatriz','experiente':'Experiente'}
def marcas(k,pk):
    global _mc_n; s=''
    if k=='corada':
        _mc_n+=1; gid=f'mb{_mc_n}'
        s+=(f'<radialGradient id="{gid}"><stop offset="0" stop-color="{pk["rubor"]}" stop-opacity=".40"/><stop offset=".65" stop-color="{pk["rubor"]}" stop-opacity=".16"/><stop offset="1" stop-color="{pk["rubor"]}" stop-opacity="0"/></radialGradient>'
            +E(236,288,28,15,f'url(#{gid})',0,1)+E(364,288,28,15,f'url(#{gid})',0,1))
    if k=='sardas':
        for x,y,r,op in ((240,274,1.9,.68),(252,281,1.6,.56),(236,286,2.1,.72),(247,270,1.4,.50),(260,277,1.5,.48),(360,274,1.9,.68),(348,281,1.6,.56),(364,286,2.1,.72),(353,270,1.4,.50),(340,277,1.5,.48),(292,268,1.5,.55),(308,268,1.5,.55),(300,263,1.3,.46)): s+=E(x,y,r,r*.9,pk['s'],0,op)
    if k=='pinta': s+=E(346,308,3.2,3.1,'#3A1C0E')+E(345,307,1.1,1.1,pk['l'],0,.32)
    if k=='pinta_queixo': s+=E(284,358,3.1,3.0,'#3A1C0E')+E(283,357,1.0,1.0,pk['l'],0,.30)
    if k=='covinhas': s+=T('M248 318 q-8 11 0 22 M352 318 q8 11 0 22',pk['s'],2.6,.72)+T('M245 320 q-6 9 0 18 M355 320 q6 9 0 18',pk['l'],1.6,.34)
    if k=='cicatriz': s+=T('M344 192 L360 264',pk['l'],3.8,.52)+T('M342 192 L358 264',pk['s'],2.2,.75)+T('M342 208 l7-2 M346 226 l7-2 M350 244 l7-2',pk['s'],1.8,.65)
    if k=='experiente': s+=T('M262 158 q38-11 76 0 M272 174 q28-7 56 0 M222 244 l-11-4 M222 253 l-11 3 M378 244 l11-4 M378 253 l11 3 M262 298 q-14 14-13 32 M338 298 q14 14 13 32',pk['s'],2.3,.64)+T('M266 161 q34-10 68 0 M265 301 q-12 13-11 29 M335 301 q12 13 11 29',pk['l'],1.5,.24)
    return s

# =============== barba (com opcoes refinadas 2.5D) ===============
BARBA={'sem':'Sem barba','rala':'Por fazer','bigode':'Bigode','curta':'Curta','cheia':'Cheia','longa':'Longa',**mais.BARBA_NOVA}
def barba(k,cab,f):
    """devolve (barba atras da boca, bigode por cima)"""
    c,cl=CAB[cab]; sx=f['sx']; q=f['queixo']
    gdb,fillb,ecb=mais._bar_grad(c,cl)
    big=gdb+P('M300 306 C282 296 256 303 244 328 C262 320 280 330 300 321 C320 330 338 320 356 328 C344 303 318 296 300 306Z',fillb,2.7)+T('M292 310 C276 305 262 310 253 319 M308 310 C324 305 338 310 347 319',cl,1.9,.78)+T('M274 319 Q300 325 326 319',ecb,1.8,.42)
    g=f'<g transform="translate(300 390) scale({sx} 1) translate(-300 -390) translate(0 {(q-390)*.6})">'
    if k=='sem': return '',''
    if k in mais.BARBA_NOVA:
        a,b=mais.barba_nova(k,c,cl,big)
        return (g+a+'</g>') if a else '',b
    if k=='bigode': return '',big
    if k=='rala':
        s=F('M210 264 C214 342 250 392 300 394 C350 392 386 342 390 264 C378 308 362 318 344 314 C330 300 312 302 300 306 C288 302 270 300 256 314 C238 318 222 308 210 264Z',c,.18)
        s+=F('M214 278 C222 336 254 382 300 384 C346 382 378 336 386 278 C374 312 358 322 342 318 C328 306 312 308 300 312 C288 308 272 306 258 318 C242 322 226 312 214 278Z',c,.10)
        for x,y,dx in ((220,302,1),(226,322,1),(234,340,1),(244,354,1),(256,366,.5),(270,374,.4),(286,380,0),(300,382,0),(314,380,0),(330,374,-.4),(344,366,-.5),(356,354,-1),(366,340,-1),(374,322,-1),(380,302,-1),(242,324,.6),(254,340,.5),(268,354,.3),(282,364,0),(318,364,0),(332,354,-.3),(346,340,-.5),(358,324,-.6),(276,310,0),(290,309,0),(310,309,0),(324,310,0),(300,356,0),(230,312,.8),(370,312,-.8),(262,346,.3),(338,346,-.3)):
            s+=T(f'M{x} {y} l{dx} 4.0',c,1.6,.56)
        return g+s+'</g>',''
    gd,fill,ec=mais._bar_grad(c,cl)
    sb_labio=F('M280 346 Q300 354 320 346 Q300 358 280 346Z',L,.18)
    fade_borda=F('M207 248 C212 310 232 344 254 342 C264 316 280 306 300 310 C320 306 336 316 346 342 C368 344 388 310 393 248 C382 296 364 312 344 310 C330 296 312 298 300 304 C288 298 270 296 256 310 C236 312 218 296 207 248Z',c,.22)
    if k=='curta':
        s=gd+sb_labio+fade_borda+P('M209 252 C210 340 248 404 300 406 C352 404 390 340 391 252 C380 302 362 318 344 314 C330 298 312 300 300 306 C288 300 270 298 256 314 C238 318 220 302 209 252Z',fill,2.8)
        s+=T('M240 362 q10 14 26 20 M360 362 q-10 14-26 20 M294 384 v10',cl,2.2,.8)+T('M226 326 Q256 376 296 392 M374 326 Q344 376 304 392',ec,2.2,.44)
        return g+s+'</g>',big
    if k=='cheia':
        s=gd+sb_labio+fade_borda+P('M205 245 C200 330 215 390 250 420 C262 440 285 436 300 448 C315 436 338 440 350 420 C385 390 400 330 395 245 C385 295 365 312 345 310 C330 292 312 298 300 304 C288 298 270 292 255 310 C235 312 215 295 205 245Z',fill,3.0)
        for d in ('M228 340 C235 375 250 395 265 405','M372 340 C365 375 350 395 335 405','M285 390 C288 410 296 422 300 428','M250 330 C255 355 265 370 275 378','M350 330 C345 355 335 370 325 378'): s+=T(d,cl,2.3,.82)
        for d in ('M218 318 C224 364 242 400 264 418','M382 318 C376 364 358 400 336 418','M274 374 C278 404 290 424 300 436'): s+=T(d,ec,2.4,.44)
        return g+s+'</g>',big
    s=gd+sb_labio+fade_borda+P('M205 245 C198 330 206 392 226 420 C236 476 268 510 300 532 C332 510 364 476 374 420 C394 392 402 330 395 245 C385 295 365 312 345 310 C330 292 312 298 300 304 C288 298 270 292 255 310 C235 312 215 295 205 245Z',fill,3.0)
    for d in ('M228 340 C232 390 246 420 262 440','M372 340 C368 390 354 420 338 440','M300 390 C302 440 298 480 300 510','M262 392 C264 430 276 466 284 486','M338 392 C336 430 324 466 316 486'): s+=T(d,cl,2.3,.82)
    for d in ('M218 330 C220 396 238 446 258 476','M382 330 C380 396 362 446 342 476','M286 410 C288 456 292 490 296 518'): s+=T(d,ec,2.5,.45)
    return g+s+'</g>',big

# =============== cabelos: (atras do corpo, na frente) ===============
CABELOS_F={**mais.CAB_F_NOVOS,'careca':'Sem cabelo','longo':'Liso longo','ondas':'Ondulado','cacheado':'Cacheado','franja':'Franja','rabo':'Rabo de cavalo','black':'Black power','trancinhas':'Trancinhas','tranca':'Trança','coque':'Coque','chanel':'Curto'}
CABELOS_M={**mais.CAB_M_NOVOS,'careca':'Careca','calvo':'Calvo','curto':'Curto','topete':'Topete','medio':'Médio','ondulado':'Ondulado','longo':'Comprido','cacheado':'Cacheado','black':'Black power','trancinhas':'Trancinhas'}
def _bolas(d_fora,bojo,pts):
    d=f'M{pts[0][0]} {pts[0][1]}'
    for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
        dx,dy=x1-x0,y1-y0; n=math.hypot(dx,dy) or 1; nx,ny=dy/n*bojo,-dx/n*bojo
        d+=f' C{x0+nx:.1f} {y0+ny:.1f} {x1+nx:.1f} {y1+ny:.1f} {x1} {y1}'
    return d
def _caracois(lista,cl,esc=None): return mais._cc(lista,cl,esc)
CALOTA='M197 250 C182 138 228 80 300 80 C372 80 418 138 403 250 C396 204 384 176 356 152 C338 176 290 190 246 182 C270 172 290 156 300 136 C272 160 232 176 214 194 C204 208 200 228 197 250Z'
def calota(c,cl,d=CALOTA,riscos=('M236 112 C268 92 330 90 366 116 M226 150 C250 140 276 126 292 106',)):
    return mais._calota(c,cl,d,riscos)
CURTO='M202 236 C186 130 232 82 300 82 C368 82 414 130 398 236 C392 206 388 186 376 170 C344 182 270 182 228 160 C214 178 208 204 202 236Z'
def tranca(c,cl): return v3.tranca(c,cl)
def _brilho_careca():
    global _mc_n; _mc_n+=1; gid=f'bcar{_mc_n}'
    return (f'<radialGradient id="{gid}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF" stop-opacity=".28"/>'
            '<stop offset=".6" stop-color="#FFF" stop-opacity=".10"/><stop offset="1" stop-color="#FFF" stop-opacity="0"/></radialGradient>'
            +E(268,142,30,13,f'url(#{gid})',0,1))
def cabelo(k,cor,sexo):
    c,cl=CAB[cor]; fem=sexo=='f'
    novo=mais.cabelo_novo(k,c,cl,tranca)
    if novo: return novo
    if k=='careca': return '',_brilho_careca()
    if k=='longo':
        gd_a,fill_a,ec_a=mais._cab_grad(c,cl,True)
        atras=gd_a+(P('M300 70 C200 68 172 150 176 236 C178 330 168 420 156 500 C192 524 240 512 260 490 L340 490 C360 512 408 524 444 500 C432 420 422 330 424 236 C428 150 400 68 300 70Z',fill_a,2.9) if fem else
              P('M300 72 C212 72 182 140 184 224 C186 300 178 360 164 404 C190 424 232 418 252 394 L348 394 C368 418 410 424 436 404 C422 360 414 300 416 224 C418 140 388 72 300 72Z',fill_a,2.9))
        atras+=T('M194 260 C196 320 190 380 182 440 M406 260 C404 320 410 380 418 440' if fem else 'M194 250 C196 300 192 340 184 376 M406 250 C404 300 408 340 416 376',cl,2.6,.80)
        atras+=T('M204 286 C206 348 198 414 192 480 M396 286 C394 348 402 414 408 480' if fem else 'M204 270 C204 320 200 364 194 398 M396 270 C396 320 400 364 406 398',ec_a,2.8,.48)
        sb=mais._sombra_testa('M208 192 C230 164 264 146 300 124 C336 146 370 164 392 192 C376 156 340 138 300 112 C260 138 224 156 208 192Z',.14)
        return atras,sb+calota(c,cl,'M199 280 C180 140 226 80 300 80 C374 80 420 140 401 280 C394 220 392 190 372 168 C346 146 316 134 300 110 C284 134 254 146 228 168 C208 190 206 220 199 280Z',('M232 128 C254 112 276 104 292 98 M368 128 C346 112 324 104 308 98',))
    if k=='ondas':
        gd_a,fill_a,ec_a=mais._cab_grad(c,cl,True)
        atras=gd_a+P('M300 70 C204 68 166 150 176 226 C156 260 186 290 164 322 C142 356 184 374 162 408 C150 440 172 462 158 484 C192 520 240 500 258 468 L342 468 C360 500 408 520 442 484 C428 462 450 440 438 408 C416 374 458 356 436 322 C414 290 444 260 424 226 C434 150 396 68 300 70Z',fill_a,2.9)
        atras+=T('M192 240 C176 270 204 300 184 334 C170 364 200 384 184 420 M408 240 C424 270 396 300 416 334 C430 364 400 384 416 420',cl,2.7,.82)
        atras+=T('M204 260 C192 300 212 332 198 370 M396 260 C408 300 388 332 402 370',ec_a,2.8,.48)
        return atras,calota(c,cl)
    if k=='tranca':
        gd_a,fill_a,ec_a=mais._cab_grad(c,cl,True)
        atras=gd_a+P('M300 70 C200 68 166 150 172 236 C176 300 150 336 160 392 C168 440 148 474 170 504 C198 530 240 500 252 450 L348 450 C360 500 402 530 430 504 C452 474 432 440 440 392 C450 336 424 300 428 236 C434 150 400 68 300 70Z',fill_a,2.9)
        for d in ('M184 260 C190 330 162 380 184 440','M416 260 C410 330 438 380 416 440','M208 380 C200 420 214 450 196 490','M392 380 C400 420 386 450 404 490'): atras+=T(d,cl,2.6,.82)
        atras+=T('M200 280 C200 350 180 406 196 472 M400 280 C400 350 420 406 404 472',ec_a,2.8,.48)
        return atras,calota(c,cl)+tranca(c,cl)
    if k=='franja':
        gd_a,fill_a,ec_a=mais._cab_grad(c,cl,True)
        atras=gd_a+P('M300 72 C206 72 178 150 180 236 C182 320 176 390 168 440 C196 462 236 454 256 434 L344 434 C364 454 404 462 432 440 C424 390 418 320 420 236 C422 150 394 72 300 72Z',fill_a,2.9)+T('M196 260 C196 320 192 380 186 426 M404 260 C404 320 408 380 414 426',cl,2.4,.75)+T('M208 280 V416 M392 280 V416',ec_a,2.6,.45)
        sb=mais._sombra_testa('M216 190 C236 196 264 196 286 188 C298 196 312 194 324 186 C342 196 368 196 386 188 C362 184 338 180 320 174 C306 184 290 184 276 176 C256 184 234 184 216 190Z',.15)
        return atras,sb+calota(c,cl,'M199 270 C182 138 228 80 300 80 C372 80 418 138 401 270 C394 228 390 200 386 180 C356 190 332 184 320 176 C308 188 290 190 276 180 C256 190 232 188 216 180 C210 204 206 232 199 270Z',('M250 118 q-10 24-18 46 M304 108 v54 M356 120 q10 22 16 44',))
    if k=='chanel':
        gd_a,fill_a,ec_a=mais._cab_grad(c,cl,True)
        atras=gd_a+P('M300 72 C204 72 176 148 180 232 C182 280 180 320 164 348 C190 374 236 372 256 344 L344 344 C364 372 410 374 436 348 C420 320 418 280 420 232 C424 148 396 72 300 72Z',fill_a,2.9)+T('M196 250 C196 290 192 324 182 346 M404 250 C404 290 408 324 418 346',cl,2.4,.78)+T('M206 270 C206 300 204 326 196 346 M394 270 C394 300 396 326 404 346',ec_a,2.6,.46)
        return atras,calota(c,cl)
    if k=='rabo':
        gd_a,fill_a,ec_a=mais._cab_grad(c,cl,True)
        atras=gd_a+P('M370 96 C440 92 464 160 456 240 C450 300 462 340 486 362 C452 392 408 378 398 330 C386 270 412 210 376 160Z',fill_a,2.9)+mais._luz_corte('M416 130 C446 170 436 250 440 300 C442 330 452 346 464 354',cl)+T('M402 180 C416 236 402 296 414 346',ec_a,2.8,.48)
        f=calota(c,cl,'M202 236 C186 130 232 82 300 82 C368 82 414 130 398 236 C392 190 374 156 342 140 C300 168 248 180 222 176 C210 190 206 212 202 236Z',('M240 126 C280 100 340 98 378 126 M232 154 C272 146 312 128 340 108',))
        return atras,f+P('M366 98 C380 90 394 102 390 116 C380 124 366 116 366 98Z','#D9A93C',2.5)+E(378,104,3.5,3.5,'#FFF6CC',0,.75)
    if k=='coque':
        gd_a,fill_a,ec_a=mais._cab_grad(c,cl,True)
        atras=gd_a+E(300,72,46,38,fill_a,2.8)+T('M266 72 C282 44 318 44 334 72 M276 82 C292 64 308 64 324 82',cl,2.4,.84)+T('M272 86 C290 96 310 96 328 86',ec_a,2.6,.48)
        return atras,calota(c,cl,CURTO,('M250 132 C268 108 288 98 300 94 M350 132 C332 108 312 98 300 94',))+T('M266 92 q34 14 68 0',L,7.5)+T('M266 92 q34 14 68 0','#D9A93C',5.0)+T('M276 92 q24 10 48 0','#FFF6CC',1.8,.65)
    if k=='black':
        gd_a,fill_a,ec_a=mais._cab_grad(c,cl,True); gd_f,fill_f,ec_f=mais._cab_grad(c,cl,False)
        pts=[(196,292),(164,262),(150,214),(158,164),(186,116),(228,82),(280,62),(336,66),(386,92),(424,132),(444,184),(442,236),(428,272),(404,292)]
        atras=gd_a+P(_bolas(None,17,pts)+' Z',fill_a,2.9)+_caracois(((180,200,12),(184,254,11),(196,148,12),(404,150,12),(422,200,11),(414,254,11),(232,108,11),(368,108,11)),cl,ec_a)
        sb=mais._sombra_testa('M224 186 C250 166 274 176 300 170 C326 176 350 166 376 186 C362 164 336 160 300 162 C264 160 238 164 224 186Z',.15)
        f=gd_f+sb+P('M208 246 C194 130 236 84 300 84 C364 84 406 130 392 246 C390 212 382 188 370 174 C346 160 326 172 300 164 C274 172 254 160 230 174 C218 188 210 212 208 246Z',fill_f,2.7)+_caracois(((236,130,12),(274,112,12),(318,110,12),(360,130,12),(300,140,10)),cl,ec_f)
        return atras,f
    if k=='cacheado':
        gd_a,fill_a,ec_a=mais._cab_grad(c,cl,True); gd_f,fill_f,ec_f=mais._cab_grad(c,cl,False)
        fora=[(204,268),(184,238),(180,200),(188,164),(204,132),(232,104),(266,86),(304,80),(342,88),(374,108),(398,136),(414,170),(420,206),(414,242),(396,268)]
        franja=[(396,268),(384,212),(366,178),(336,168),(306,178),(274,166),(246,180),(222,178),(214,214),(204,268)]
        d=_bolas(None,19,fora)+_bolas(None,13,franja)[len(f'M{franja[0][0]} {franja[0][1]}'):]+'Z'
        sb=mais._sombra_testa('M220 192 C250 182 280 174 306 184 C336 176 364 184 382 198 C368 176 336 168 306 176 C274 164 242 174 220 192Z',.14)
        f=gd_f+sb+P(d,fill_f,2.7)+_caracois(((214,160,13),(246,128,15),(288,112,14),(330,116,15),(366,140,13),(392,184,12),(202,208,12),(262,150,11),(316,146,12),(356,162,9),(228,148,9),(398,230,9),(200,242,9)),cl,ec_f)
        atras=''
        if fem:
            v=[(232,440),(192,436),(166,402),(174,362),(154,324),(172,284),(158,240),(174,196),(184,150),(216,104),(262,76),(312,70),(362,86),(400,122),(420,170),(440,214),(428,258),(446,300),(428,342),(440,386),(414,424),(368,440)]
            atras=gd_a+P(_bolas(None,16,v)+' Z',fill_a,2.9)+_caracois(((184,300,13),(196,356,13),(196,408,11),(416,300,13),(404,356,13),(404,408,11),(182,240,11),(418,240,11)),cl,ec_a)
        return atras,f
    if k=='trancinhas':
        gd_f,fill_f,ec_f=mais._cab_grad(c,cl,False)
        atras=''
        fim=468 if fem else 340
        for x0,dx in ((188,-10),(208,-4),(392,4),(412,10)):
            d=f'M{x0} 186 C{x0+dx*.4} 260 {x0+dx*.6} {fim-70} {x0+dx} {fim}'
            atras+=T(d,L,15)+T(d,c,10.5)+T(d,cl,2.4,.82).replace('stroke-linecap','stroke-dasharray="4 10" stroke-linecap')+E(x0+dx,fim,7.5,6,'#D9A93C',2.2)
        f=gd_f+P(CURTO,fill_f,2.7)
        for d in ('M222 190 C224 140 252 104 284 90','M254 176 C254 134 270 106 298 88','M296 174 L306 86','M338 176 C340 132 330 106 314 90','M372 176 C374 140 356 108 330 92'): f+=T(d,L,2.6)+T(d,cl,3.6,.72).replace('stroke-linecap','stroke-dasharray="3 9" stroke-linecap')
        return atras,f
    if k=='calvo':
        gd_f,fill_f,ec_f=mais._cab_grad(c,cl,False)
        f=gd_f+P('M206 270 C190 230 192 180 214 154 C216 180 216 200 228 208 C214 214 212 244 206 270Z',fill_f,2.6)+P('M394 270 C410 230 408 180 386 154 C384 180 384 200 372 208 C386 214 388 244 394 270Z',fill_f,2.6)
        f+=T('M202 224 Q206 190 214 174 M398 224 Q394 190 386 174',cl,2.0,.72)+T('M208 248 L214 214 M392 248 L386 214',ec_f,2.0,.42)
        return '',f+_brilho_careca()
    if k=='curto':
        sb=mais._sombra_testa('M214 196 C238 170 274 180 300 180 C326 180 362 174 386 194 C370 172 338 168 300 170 C262 168 232 172 214 196Z',.13)
        return '',sb+calota(c,cl,CURTO,('M240 130 C270 104 320 98 360 120 M230 156 C250 146 262 136 272 126',))
    if k=='topete':
        d='M202 236 C188 150 210 100 252 90 C262 44 352 38 384 84 C412 118 414 160 398 236 C392 204 388 184 376 168 C340 160 300 156 262 176 C244 182 230 182 226 174 C212 188 208 208 202 236Z'
        return '',calota(c,cl,d,('M256 130 C276 82 332 70 368 98 M278 150 C300 122 340 112 374 128',))
    if k=='medio':
        gd_a,fill_a,ec_a=mais._cab_grad(c,cl,True)
        atras=gd_a+P('M300 74 C206 74 174 146 180 224 C182 268 176 296 162 318 C190 342 228 340 250 316 L350 316 C372 340 410 342 438 318 C424 296 418 268 420 224 C426 146 394 74 300 74Z',fill_a,2.9)+T('M196 250 C196 286 190 308 180 322 M404 250 C404 286 410 308 420 322',cl,2.4,.78)
        f=calota(c,cl,'M198 290 C180 140 226 80 300 80 C374 80 420 140 402 290 C390 260 392 208 372 176 C348 150 316 144 300 114 C284 144 252 150 228 176 C208 208 210 260 198 290Z',('M232 132 C254 116 276 108 292 100 M368 132 C346 116 324 108 308 100',))
        return atras,f
    # ondulado
    d='M201 256 C184 140 224 82 300 80 C376 78 418 138 399 256 C394 220 392 196 380 174 C376 150 362 140 348 134 C330 168 272 170 246 162 C236 174 222 180 216 190 C208 208 204 230 201 256Z'
    return '',calota(c,cl,d,('M232 138 C252 104 292 96 320 108 C338 116 358 108 372 122 M262 150 C290 150 312 140 322 124',))

# =============== cabeca: panos, coroas, chapeus, faixas ===============
CABECA={'nada':'Nada','pano':'Pano de pastor','manto':'Manto na cabeça','veu':'Véu','lenco':'Lenço','turbante':'Turbante','coroa':'Coroa','mitra':'Mitra','elmo':'Elmo romano','capuz':'Capuz','boina':'Boina','chapeu':'Chapéu','bone':'Boné','diadema':'Diadema','faixa':'Faixa','tiara':'Tiara','flor':'Flor','louros':'Ramos','penacho':'Penacho'}
COBRE={'pano','manto','veu'}
def cabeca_atras(k,cor):
    c,s,d=PANO[cor]
    if k=='capuz':
        gd,fl=_rc_grad(s,_tom(s,-0.25),c)
        r=gd+P('M300 42 C196 46 164 140 168 236 C170 320 160 372 128 424 C180 456 420 456 472 424 C440 372 430 320 432 236 C436 140 404 46 300 42Z',fl,3.0)
        r+=P('M142 414 C190 432 232 420 300 424 C368 420 410 432 458 414 C470 448 470 468 458 484 C404 470 368 508 300 508 C232 508 196 470 142 484 C130 468 130 448 142 414Z',fl,3.0)
        return r+T('M150 470 C210 458 240 500 300 500 C360 500 390 458 450 470',L,3.0,.55)+T('M168 450 C206 446 240 486 300 488 C360 486 394 446 432 450',c,6.5)+T('M190 434 q30 30 60 40 M410 434 q-30 30 -60 40',c,4.0)
    if k=='pano':
        gd,fl=_rc_grad('#F3ECDD','#CFC3A8','#FCF8EE')
        r=gd+P('M300 62 C195 62 158 150 156 240 C154 330 128 380 112 430 C160 450 215 440 232 400 L370 400 C388 440 440 450 490 430 C472 380 446 330 444 240 C442 150 405 62 300 62Z',fl,3.0)
        r+=F('M180 170 C165 260 168 340 130 428 C170 440 205 430 222 395 C195 330 190 250 200 180Z','#CFC3A8',.72)
        return r+F('M420 170 C436 260 432 340 470 426 C430 440 395 430 378 395 C405 330 410 250 400 180Z','#CFC3A8',.72)
    if k in ('manto','veu'):
        fim=470 if k=='manto' else 540
        gd,fl=_rc_grad(c,s,d)
        r=gd+P(f'M300 62 C196 62 164 148 164 236 C164 340 146 420 126 {fim} C170 {fim+22} 222 {fim+4} 240 {fim-46} L360 {fim-46} C378 {fim+4} 430 {fim+22} 474 {fim} C454 420 436 340 436 236 C436 148 404 62 300 62Z',fl,3.0)
        return r+F(f'M184 190 C178 300 170 400 142 {fim-6} C178 {fim+6} 208 {fim-4} 224 {fim-36} C206 340 200 260 204 190Z',s,.72)+F(f'M416 190 C422 300 430 400 458 {fim-6} C422 {fim+6} 392 {fim-4} 376 {fim-36} C394 340 400 260 396 190Z',s,.72)
    return ''
def cabeca_frente(k,cor,cor2):
    c,s,d=PANO[cor]; sb_t='M202 198 C230 156 266 144 300 144 C334 144 370 156 398 198 C374 166 340 154 300 154 C260 154 226 166 202 198Z'
    if k=='capuz':
        gd,fl=_rc_grad(c,s,d)
        r=gd+F(sb_t,L,.16)+P('M300 54 C204 56 170 140 176 240 C180 320 170 372 152 420 C170 442 204 440 226 424 C206 370 196 310 198 232 C200 142 238 98 300 98 C362 98 400 142 402 232 C404 310 394 370 374 424 C396 440 430 442 448 420 C430 372 420 320 424 240 C430 140 396 56 300 54Z',fl,3.0)
        r+=T('M214 392 C204 340 204 290 206 232 C208 150 244 108 300 108 C356 108 392 150 394 232 C396 290 396 340 386 392',s,6.5,.75)
        return r+T('M232 92 C270 68 330 68 368 92',d,4.2,.8)+T('M186 190 C182 260 188 330 178 396 M414 190 C418 260 412 330 422 396',s,4.2,.7)
    if k=='pano':
        gd,fl=_rc_grad('#F8F2E6','#CFC3A8','#FFFFFF')
        r=gd+F('M202 184 C224 146 258 134 300 134 C342 134 376 146 398 184 C372 154 340 144 300 144 C260 144 228 154 202 184Z',L,.16)
        r+=P('M194 196 C190 100 240 66 300 66 C360 66 410 100 406 196 C385 140 350 128 300 130 C250 128 215 140 194 196Z',fl,2.9)
        r+=F('M205 165 C222 138 255 128 300 130 C345 128 378 138 395 165 C370 148 340 143 300 144 C260 143 230 148 205 165Z',L,.14)
        return r+P('M195 138 C234 99 366 99 405 138 L402 152 C364 115 236 115 198 152Z','#8B2318',2.7)+T('M205 135 C242 107 358 107 395 135','#E9C35A',2.4)+T('M216 142 C252 118 348 118 384 142','#FFFFFF',1.2,.25)
    if k in ('manto','veu'):
        gd,fl=_rc_grad(c,s,d)
        r=gd+F(sb_t,L,.15)+P('M194 214 C184 96 240 66 300 66 C360 66 416 96 406 214 C390 150 354 122 300 122 C246 122 210 150 194 214Z',fl,2.9)
        r+=T('M214 150 C234 104 270 90 300 90 C330 90 366 104 386 150',d,3.5,.8)
        if k=='veu': r+=T('M199 190 C214 142 252 124 300 124 C348 124 386 142 401 190','#E2B654',6.0)+T('M210 176 C230 138 262 126 300 126 C338 126 370 138 390 176','#FFF4C4',1.8,.55)
        return r
    if k=='lenco':
        gd,fl=_rc_grad(c,s,d)
        r=gd+F('M200 184 C234 134 366 134 400 184 C366 144 234 144 200 184Z',L,.14)+P('M198 178 C194 98 240 66 300 66 C360 66 406 98 402 178 C366 130 234 130 198 178Z',fl,2.8)
        r+=P('M390 140 C420 150 436 178 432 204 C416 196 402 190 394 192 C404 214 402 232 392 246 C380 220 378 180 390 140Z',fl,2.7)
        return r+T('M214 134 C250 100 350 100 386 134',d,4.2,.8)+E(394,152,10.5,12.5,s,2.5)+E(391,148,3,4,d,0,.55)
    if k=='turbante':
        gd,fl=_rc_grad(c,s,d)
        r=gd+F('M198 178 C228 134 372 134 402 178 C372 144 228 144 198 178Z',L,.15)+P('M194 172 C172 86 232 46 300 46 C368 46 428 86 406 172 C378 128 222 128 194 172Z',fl,2.9)
        r+=P('M204 148 C238 92 310 66 394 98 C350 104 256 124 204 148Z',s,.42)
        r+=T('M208 130 C250 92 330 74 394 108 M200 150 C262 118 344 108 402 140 M236 70 C290 60 348 74 384 96',L,2.4,.38)
        r+=T('M222 104 C262 76 320 66 368 76',d,4.2,.8)
        return r+E(300,122,14.5,16.5,'#E9BC4A',2.4)+E(300,122,10.5,12.5,'#B3202A',2.0)+E(295,116,3.5,4.5,'#F8B8B8',0,.8)
    if k=='coroa':
        og,of=_rc_grad('#E9BC4A','#9A6C18','#FFF2B2')
        r=og+F('M222 126 C260 112 340 112 378 126 C340 118 260 118 222 126Z',L,.18)+P('M224 114 C262 96 338 96 376 114 L378 122 C340 106 260 106 222 122Z','#8A6018',2.5)
        r+=P('M222 122 L210 40 L256 76 L300 26 L344 76 L390 40 L378 122 C340 106 260 106 222 122Z',of,2.8)
        r+=F('M230 104 C266 92 334 92 370 104 L372 116 C336 104 264 104 228 116Z','#A87A26',.85)
        for x,y in ((210,40),(300,26),(390,40)): r+=E(x,y,8.5,8.5,'#FFE08A',2.3)+E(x-2.5,y-2.5,2.4,2.4,'#FFFFFF',0,.75)
        return r+E(300,82,9.5,11.5,'#B3202A',2.2)+E(297,78,2.8,3.2,'#F8B8B8',0,.8)+E(256,94,6.5,7.5,'#2468B4',2.0)+E(254,91,2,2,'#A6D4FA',0,.8)+E(344,94,6.5,7.5,'#2468B4',2.0)+E(342,91,2,2,'#A6D4FA',0,.8)
    if k=='mitra':
        mg,mf=_rc_grad('#F7F2E4','#D5C9AD','#FFFFFF')
        r=mg+F('M214 154 C248 122 352 122 386 154 C352 130 248 130 214 154Z',L,.16)+P('M212 150 C200 60 246 24 300 24 C354 24 400 60 388 150 C354 118 246 118 212 150Z',mf,2.9)
        r+=T('M300 28 V126 M224 100 C266 80 334 80 376 100 M240 62 C270 50 330 50 360 62','#C6BA9E',3.0)
        return r+P('M236 124 C270 110 330 110 364 124 L364 142 C330 128 270 128 236 142Z','#E9BC4A',2.5)+T('M244 126 C272 115 328 115 356 126','#FFF4C4',1.5,.65)+E(300,84,8,8,'#B3202A',2.1)+E(298,81,2.2,2.2,'#F8B8B8',0,.8)
    if k=='boina':
        gd,fl=_rc_grad(c,s,d)
        r=gd+F('M198 172 C234 146 366 146 402 174 C366 154 234 154 198 172Z',L,.15)+P('M196 154 C174 88 238 48 318 52 C384 56 426 98 408 158 C374 128 228 128 196 154Z',fl,2.8)
        r+=T('M300 52 C310 38 320 38 324 52',s,4.2)+P('M196 154 C232 130 368 130 404 156 L402 170 C366 144 234 144 198 168Z',s,2.6)
        return r+T('M224 100 C268 74 338 74 382 104',d,3.2,.8)
    if k=='chapeu':
        gd,fl=_rc_grad(c,s,d); c2,s2,d2=PANO[cor2]
        r=gd+F('M148 150 C200 164 400 164 452 150 C400 172 200 172 148 150Z',L,.14)+P('M224 124 C224 58 256 42 300 42 C344 42 376 58 376 124 C340 112 260 112 224 124Z',fl,2.8)
        r+=P('M224 104 C264 96 336 96 376 104 L378 122 C338 112 262 112 222 122Z',c2,2.4)
        r+=P('M140 144 C196 108 404 108 460 144 C410 158 190 158 140 144Z',fl,2.8)
        return r+T('M160 140 C220 118 380 118 440 140',s,2.4,.75)+T('M186 138 C240 124 360 124 414 138',d,1.4,.45)
    if k=='bone':
        gd,fl=_rc_grad(c,s,d); c2,s2,d2=PANO[cor2]
        r=gd+F('M204 156 C242 168 358 168 396 156 C358 176 242 176 204 156Z',L,.15)+P('M204 148 C196 72 244 46 300 46 C356 46 404 72 396 148 C358 124 242 124 204 148Z',fl,2.8)
        r+=T('M300 48 C280 82 276 110 276 130 M300 48 C320 82 324 110 324 130',s,2.2,.75)+E(300,46,6.5,4.5,c2,2.2)
        r+=P('M204 142 C240 112 360 112 396 142 C406 160 360 166 300 160 C240 166 194 160 204 142Z',c2,2.8)
        return r+T('M224 148 C268 136 332 136 376 148',L,2.0,.35)+T('M224 134 C268 120 332 120 376 134',d2,1.6,.55)
    if k=='diadema':
        og,of=_rc_grad('#E9BC4A','#9A6C18','#FFF2B2')
        r=og+F('M204 168 C234 110 366 110 396 168 C366 118 234 118 204 168Z',L,.18)+P('M201 159 C232 100 368 100 399 159 L393 166 C364 112 236 112 207 166Z',of,2.5)
        for x,y in ((244,128),(272,116),(300,111),(328,116),(356,128)):
            rr=6.2 if x==300 else 4.8; r+=E(x,y,rr,rr,'#F7F3EA',2.0)+E(x-1.6,y-1.6,1.6,1.6,'#FFFFFF')
        return r+E(300,111,3.8,3.8,'#2468B4',1.4)+E(298.8,109.8,1.2,1.2,'#A6D4FA')
    if k=='faixa':
        gd,fl=_rc_grad(c,s,d)
        r=gd+F('M198 184 C236 128 364 128 402 184 C364 138 236 138 198 184Z',L,.16)+P('M392 150 C414 176 424 214 422 244 L400 236 C400 206 394 180 384 166Z',fl,2.6)
        r+=P('M193 170 C232 110 368 110 407 170 L396 184 C360 129 240 129 204 184Z',fl,2.6)
        return r+T('M206 166 C244 124 356 124 394 166','#E2B654',2.8)+T('M216 154 C250 122 350 122 384 154','#FFFFFF',1.3,.25)
    if k=='tiara':
        og,of=_rc_grad('#E9BC4A','#9A6C18','#FFF2B2')
        return og+F('M206 165 C240 116 360 116 394 165 C360 124 240 124 206 165Z',L,.16)+P('M203 157 C238 104 362 104 397 157 L390 164 C356 116 244 116 210 164Z',of,2.5)+E(300,122,8.5,8.5,'#1F6A70',2.2)+E(297,119,2.5,2.5,'#9AF0EE',0,.8)
    if k=='flor':
        r=E(364,166,14,7,'#5E8A32',2.3)+E(398,136,12,6,'#5E8A32',2.3)+T('M354 166 h20 M390 136 h16','#3C5C1C',1.5,.6)
        for a in range(0,360,72):
            r+=f'<g transform="rotate({a} 382 150)">'+E(382,129,12.5,20,'#F2879B',2.5)+T('M382 114 v14','#FFC2CE',2.2,.65)+'</g>'
        return r+E(382,150,10.5,10.5,'#FFD34E',2.4)+E(379,147,3,3,'#FFF8D0',0,.8)
    if k=='elmo':
        eg,ef=_rc_grad('#C3CBD4','#7C8794','#F4F8FC'); og,of=_rc_grad('#E9BC4A','#9A6C18','#FFF2B2')
        r=eg+og+P('M262 96 C262 36 338 36 338 96 L322 100 C318 66 282 66 278 100Z','#B3261E',2.8)+T('M278 74 l-6-18 M300 66 v-22 M322 74 l6-18','#7A1410',3.0)
        r+=F('M194 192 C230 156 370 156 406 192 C370 166 230 166 194 192Z',L,.18)+P('M192 186 C188 100 240 74 300 74 C360 74 412 100 408 186 C372 150 228 150 192 186Z',ef,2.9)+T('M232 108 C270 88 330 88 368 108','#FFFFFF',3.2,.55)+P('M194 178 C230 138 370 138 406 178 L406 196 C370 160 230 160 194 196Z',of,2.6)
        for x,m in ((196,1),(404,-1)): r+=P(f'M{x-6*m} 186 C{x-4*m} 240 {x+4*m} 290 {x+22*m} 312 C{x+30*m} 290 {x+22*m} 250 {x+20*m} 184Z',ef,2.8)+E(x+10*m,200,5.5,5.5,of,2.1)
        return r
    if k in ('louros','penacho'):
        r=''
        if k=='louros':
            r+=T('M208 162 C236 90 364 90 392 162','#5E7A2A',5.5)
            for x,y,a in ((212,148,-62),(230,124,-44),(256,108,-24),(282,100,-8),(318,100,8),(344,108,24),(370,124,44),(388,148,62)):
                r+=f'<g transform="rotate({a} {x} {y})">'+E(x,y,19,9.5,'#8DB544',2.4)+T(f'M{x-12} {y} h22','#5E7A2A',2.0)+'</g>'
            return r
        og,of=_rc_grad('#E9BC4A','#9A6C18','#FFF2B2')
        r=og+F('M200 174 C236 134 364 134 400 174 C364 142 236 142 200 174Z',L,.16)
        for a in (-40,-24,-8,8,24,40):
            r+=f'<g transform="rotate({a} 300 210)">'+P('M288 110 L285 40 Q300 20 315 40 L312 110Z','#B3362A' if abs(a)>20 else '#E07B24',2.6)+T('M300 44 V100',L,2.0,.4)+'</g>'
        r+=P('M198 168 C204 92 396 92 402 168 C366 126 234 126 198 168Z',of,2.8)
        return r+E(300,126,10.5,10.5,'#2468B4',2.3)+E(297,123,3,3,'#A6D4FA',0,.8)
    return ''

# =============== pes e pernas (dedao sempre para dentro) ===============
def _pe_base(cx,lado,pk,top_y,w0):
    b,sk,l=pk['b'],pk['s'],pk['l']
    g=f'<g transform="translate({cx} 1040) scale({lado} 1)">'
    s=g+E(2,53,64,10,'#000',0,.17)
    s+=P(f'M{-w0} {top_y} C{-w0-2} 4 -44 18 -47 34 C-49 46 -30 52 0 52 C34 52 50 47 49 32 C47 16 {w0+4} 4 {w0} {top_y}Z',b,2.8)
    s+=F(f'M{-w0+2} {top_y+2} C{-w0+1} 8 -40 20 -43 34 C-34 26 -24 22 -14 26 C-16 8 -14 -4 -10 {top_y+2}Z',sk,.24)
    s+=F('M-46 36 C-34 46 28 48 47 36 C45 48 24 52 0 52 C-28 52 -44 48 -46 36Z',sk,.34)
    for x,y2 in ((-31,48),(-17,50),(-1,51),(16,51)):
        s+=T(f'M{x} 36 L{x+1} {y2}',sk,2.0,.72)+T(f'M{x} 44 L{x+1} {y2}',L,1.6,.42)
    for nx,ny,rx,ry in ((-38,40,3.2,2.4),(-24,41,3.5,2.6),(-9,42,3.8,2.8),(8,42,4.2,3.0),(31,38,7.5,4.2)):
        s+=F(f'M{nx-rx} {ny} C{nx-rx} {ny-ry} {nx+rx} {ny-ry} {nx+rx} {ny} C{nx+rx} {ny+ry*.7} {nx-rx} {ny+ry*.7} {nx-rx} {ny}Z',l,.68)
    s+=P('M-50 46 C-30 62 35 64 52 44 L52 54 C34 72 -30 70 -50 56Z','#5A3118',2.7)
    s+=T('M-46 49 C-26 64 32 66 48 48','#9A6F44',1.5,.55)
    s+=T('M-39 27 C-12 17 16 17 41 27',L,9.5,.22)
    s+=T('M-39 24 C-12 14 16 14 41 24','#6B3A1E',9.5)+T('M17 36 L3 18 L-6 -14','#6B3A1E',6.5)
    s+=T('M-32 21 C-8 14 14 14 34 21 M14 32 L1 17','#A86A42',2.2,.60)
    s+=T(f'M{-w0} {top_y+22} C-8 {top_y+30} 10 {top_y+30} {w0} {top_y+22}','#6B3A1E',7.5)+T(f'M{-w0+4} {top_y+21} C-6 {top_y+27} 8 {top_y+27} {w0-4} {top_y+21}','#A86A42',2.0,.55)
    return s+'</g>'
def pe_pastor(cx,lado,pk): return _pe_base(cx,lado,pk,-20,30)
def pe(cx,lado,pk): return _pe_base(cx,lado,pk,-40,21)

# =============== roupas (ombros anatomicamente arredondados) ===============
ROUPAS={**mais.BIBLICAS_NOVAS,**mais.ATUAIS,'simples':'Simples','hebreu':'Hebreia','manto':'Manto','listrada':'Listrada','vestido':'Vestido','pastor':'De pastor','real':'Real','sacerdote':'Sacerdote','linho':'Linho','grego':'Grega','armadura':'Armadura','social':'Terno'}
def roupas_de(sexo):
    nao=('sacerdote','terno_classico') if sexo=='f' else ('vestido','nupcial','blazer','blusa_saia','vestido_midi','vestido_social')
    return [k for k in ROUPAS if k not in nao]
TUNICA_M='M252 426 C268 468 286 494 300 498 C314 494 332 468 348 426 C374 432 386 452 388 488 C400 620 408 860 420 1030 C380 1050 330 1042 300 1036 C270 1042 220 1050 180 1030 C192 860 200 620 212 488 C214 452 226 432 252 426Z'
TUNICA_F='M254 426 C272 454 286 466 300 468 C314 466 328 454 346 426 C370 432 384 450 382 486 C384 536 372 586 368 634 C396 740 418 900 432 1030 C390 1054 340 1036 300 1042 C256 1052 210 1056 168 1030 C182 900 204 740 232 634 C228 586 216 536 218 486 C216 450 230 432 254 426Z'
CINTO_F='M232 622 C270 638 330 638 368 622 L372 660 C330 678 270 678 228 660Z'
CINTO_M='M204 628 C260 646 340 646 397 628 L400 672 C340 690 260 690 201 672Z'

def _rc_grad(c,s,d):
    global _mc_n; _mc_n+=1; gid=f'rc{_mc_n}'
    return (f'<linearGradient id="{gid}" x1="0" y1="0" x2="1" y2=".18"><stop offset="0" stop-color="{s}"/>'
            f'<stop offset=".42" stop-color="{c}"/><stop offset=".72" stop-color="{d}"/><stop offset="1" stop-color="{s}"/></linearGradient>'),f'url(#{gid})'

def manto_costas(sexo,cor):
    c,s,d=PANO[cor]
    gd,fill=_rc_grad(c,s,d)
    if sexo=='f':
        return gd+P('M254 426 C174 444 128 560 126 700 C124 830 112 930 102 990 C160 1012 440 1012 498 990 C488 930 476 830 474 700 C472 560 426 444 346 426Z',fill,3.0)+F('M204 452 C154 530 152 720 136 910 L124 986 L196 1000 C190 820 190 560 226 452Z',s,.72)
    return gd+P('M252 426 C166 446 118 560 116 700 C112 830 100 930 92 990 C150 1012 450 1012 508 990 C500 930 488 830 484 700 C482 560 434 446 348 426Z',fill,3.0)+F('M200 450 C150 520 142 720 130 900 L115 988 L190 1000 C185 820 185 560 222 450Z',s,.72)

def roupa_curta(pk,cor,capa,corpo='medio'):
    c,sb,db=PANO[cor]; cp,cps,cpd=PANO[capa]; b=pk['b']; barra='#E2B654'
    gd_m,fm=_rc_grad(cp,cps,cpd); gd_t,ft=_rc_grad(c,sb,db)
    s=gd_m+gd_t+P('M254 426 C184 444 146 540 142 660 C140 760 130 830 120 880 C170 900 430 900 480 880 C470 830 460 760 458 660 C454 540 416 444 346 426Z',fm,3.0)
    s+=F('M210 450 C170 520 168 700 144 878 L200 890 C196 740 196 560 228 450Z',cps,.72)
    if corpo=='medio':
        for x,m in ((254,1),(346,-1)):
            s+=P(f'M{x-25} 860 C{x-28} 920 {x-18} 980 {x-20} 1040 L{x+20} 1040 C{x+18} 980 {x+28} 920 {x+25} 860Z',b,2.8)
            s+=F(f'M{x-25*m} 870 C{x-27*m} 920 {x-18*m} 980 {x-19*m} 1038 L{x-7*m} 1038 C{x-10*m} 980 {x-14*m} 920 {x-12*m} 870Z',pk['s'],.55)
    else: s+=v3.pernas_nuas(pk,corpo,False,860)
    s+=pe(254,1,pk)+pe(346,-1,pk)
    s+=P('M254 426 C272 456 286 472 300 474 C314 472 328 456 346 426 C370 432 384 452 382 490 C384 536 372 586 366 632 C386 720 396 810 408 920 C372 940 336 926 300 932 C264 938 228 942 192 920 C204 810 214 720 234 632 C228 586 216 536 218 490 C216 452 230 432 254 426Z',ft,3.0)
    s+=F('M238 660 C222 740 214 830 208 918 L246 928 C242 830 252 740 264 672Z',sb,.68)
    s+=T('M282 680 C276 770 284 850 270 922 M328 680 C340 770 334 850 352 918',db,2.8,.78)
    s+=T('M198 902 C232 922 268 914 300 912 C332 910 368 922 402 902',L,9.5,.2)+T('M198 902 C232 922 268 914 300 912 C332 910 368 922 402 902',barra,7.5)
    s+=P('M258 430 L300 500 L342 430 C330 450 316 458 300 458 C284 458 270 450 258 430Z','#F1E6CC',2.5)+T('M258 434 L300 500 L342 434',barra,5.5)
    s+=F('M230 660 C270 678 330 678 370 660 L370 668 C330 686 270 686 230 668Z',L,.16)
    s+=P('M232 626 C270 640 330 640 368 626 L371 662 C330 680 270 680 229 662Z','#6B3A1E',2.6)+P('M286 632 h28 v36 h-28Z','#D9A93C',2.5)+T('M291 636 h18','#FFF4CC',1.5,.55)
    return s

def roupa(k,sexo,pk,cor,cor2,uid,a=None):
    a=a or dict(BASE,sexo=sexo,cor=cor,cor2=cor2)
    if k in roupas.ATUAIS: return roupas.atual(k,a,pk,PANO,uid)
    if k in roupas.BIB: return roupas.biblica(k,a,pk,PANO,pe,uid)
    fem=sexo=='f'
    if k=='pastor' and not fem: return roupa_curta(pk,cor,cor2,a['corpo'])
    if k=='pescador':
        c,sb,db=PANO[cor]; gd_p,fp=_rc_grad(c,sb,db); r=gd_p
        r+=v3.pernas_nuas(pk,a['corpo'],False,860)
        r+=pe(254,1,pk)+pe(346,-1,pk)+P(TUNICA_F if fem else 'M252 426 C268 468 286 494 300 498 C314 494 332 468 348 426 C374 432 386 452 388 488 C400 590 404 760 412 900 C372 920 336 906 300 912 C264 918 228 922 188 900 C196 760 200 590 212 488 C214 452 226 432 252 426Z',fp,3.0)
        r+=F('M240 660 C224 740 214 830 208 896 L244 908 C242 830 252 740 264 672Z',sb,.68)+T('M282 690 C276 770 284 850 270 902 M328 690 C340 770 334 850 352 896',db,2.8,.78)
        r+=T('M244 430 C258 470 278 494 300 497 C322 494 342 470 356 430',PANO[cor2][0],8.5)
        r+=F('M224 646 C270 666 330 666 376 646 L376 656 C330 676 270 676 224 656Z',L,.16)
        r+=P('M224 632 C270 652 330 652 376 632 L378 648 C330 668 270 668 222 648Z','#C9A36A',2.5)+P('M258 652 l-12 90 12 2 10-90Z','#C9A36A',2.2)+P('M276 654 l4 80 10-2-4-78Z','#C9A36A',2.2)
        return r+P('M246 424 L300 500 L354 424 L376 436 C366 520 330 560 300 562 C270 560 234 520 224 436Z',PANO[cor2][0],2.8)
    if k in ('nobre','viajante','nupcial'):
        base=roupa({'nobre':'manto','viajante':'simples','nupcial':'vestido'}[k],sexo,pk,cor,cor2,str(uid)+'b',a)
        if k=='nobre':
            og,of=_rc_grad('#E9BC4A','#A87A20','#FFF4C4')
            base+=og+P('M266 470 L334 470 L346 1022 C316 1032 284 1032 254 1022Z',of,2.8)+T('M300 490 V1016',PANO[cor2][0],9.5)
            for y in (560,640,720,800,880,960): base+=E(300,y,8.0,8.0,'#F7F3EA',2.2)+E(298,y-2,2.2,2.2,'#FFFFFF')
            return base+P('M230 448 C260 556 340 556 370 448 L364 462 C336 568 264 568 236 462Z',of,2.6)+E(300,534,16,16,'#2468B4',2.6)+E(295,529,4.5,4.5,'#A6D4FA',0,.8)
        if k=='viajante':
            c2,s2,d2=PANO[cor2]; gv,fv=_rc_grad(c2,s2,d2)
            base+=gv+P('M232 428 C246 422 256 428 262 444 L392 640 C398 662 388 690 372 700 L226 476 C218 462 222 444 232 428Z',fv,2.9)+T('M244 448 L378 660 M228 462 L370 680',s2,3.4,.75)
            base+=P('M378 660 C396 700 404 760 396 820 C380 830 366 826 356 814 C366 760 364 710 354 672Z',fv,2.7)
            return base+P('M352 442 L362 448 L242 672 L232 666Z','#8B5A2B',2.4)+P('M176 660 h70 q10 50 -8 90 q-26 16 -54 0 q-18 -40 -8 -90Z','#A56F38',2.8)+P('M176 660 h70 l-6 34 q-28 16 -58 0Z','#8B5A2B',2.5)
        for x in range(196,420,28): base+=E(x,1002,7.5,7.5,'#FFE08A',2.1)+E(x-2,1000,2,2,'#FFFFFF',0,.6)
        base+=T('M230 440 C256 540 344 540 370 440','#E9BC4A',6.0)
        for i in range(9):
            t=i/8; x=(1-t)**2*230+2*(1-t)*t*300+t*t*370; y=(1-t)**2*440+2*(1-t)*t*590+t*t*440
            base+=E(x,y+12,7.2,7.2,'#E9BC4A',2.1)+E(x-2,y+10,2,2,'#FFF8D0',0,.65)
        for x in (262,300,338): base+=P(f'M{x} 700 l13 18 -13 18 -13 -18Z','#E9BC4A',2.2)+P(f'M{x} 860 l13 18 -13 18 -13 -18Z','#E9BC4A',2.2)
        return base
    c,sb,db=PANO[cor]; c2,s2,d2=PANO[cor2]
    barra={'hebreu':'#C9A04A','vestido':'#E9C35A'}.get(k,'#E2B654')
    tun=TUNICA_F if fem else TUNICA_M
    gd_t,ft=_rc_grad(c,sb,db)
    s=gd_t
    if k in ('hebreu','vestido','real'): s+=manto_costas(sexo,cor2)
    if fem: s+=pe(248,1,pk)+pe(352,-1,pk)
    else: s+=pe_pastor(240,1,pk)+pe_pastor(360,-1,pk)
    s+=P(tun,ft,3.0)
    if fem:
        s+=F('M236 660 C212 770 196 900 186 1028 L232 1038 C228 890 244 760 262 672Z',sb,.68)
        s+=T('M278 680 C270 800 276 920 262 1032 M326 680 C338 800 332 930 350 1028 M300 700 C304 830 298 940 304 1026',db,2.8,.78)
        s+=T('M174 1010 C214 1032 258 1026 300 1022 C342 1018 384 1032 426 1010',L,9.5,.18)+T('M174 1010 C214 1032 258 1026 300 1022 C342 1018 384 1032 426 1010',barra,7.5)
    else:
        s+=F('M222 456 C205 650 195 880 190 1028 L232 1036 C228 850 232 650 248 480Z',sb,.68)
        s+=T('M268 690 C255 800 266 920 252 1030 M336 690 C348 820 332 930 350 1032 M300 720 C306 840 296 950 302 1025',db,2.8,.78)
        s+=T('M184 1012 C220 1030 270 1020 300 1018 C330 1020 380 1030 416 1012',L,9,.18)+T('M184 1012 C220 1030 270 1020 300 1018 C330 1020 380 1030 416 1012',barra,7.2)
    s+=f'<clipPath id="t{uid}"><path d="{tun}"/></clipPath>'
    if k=='listrada':
        g=''
        for i,(a_,b_) in enumerate(((240,196),(268,240),(332,360),(360,404))):
            g+=T(f'M{a_+ (8 if a_<300 else -8)} 440 C{a_} 640 {(a_+b_)/2} 850 {b_} 1050',c2,16,.92)+T(f'M{a_+ (8 if a_<300 else -8)} 440 C{a_} 640 {(a_+b_)/2} 850 {b_} 1050','#E2B654',4.0)
        s+=f'<g clip-path="url(#t{uid})">{g}</g>'+T(tun,L,3.0)
    s+=(T('M244 430 C258 470 278 494 300 497 C322 494 342 470 356 430',barra,7.0) if not fem else T('M244 430 C260 456 280 468 300 470 C320 468 340 456 356 430',barra,7.5))
    def cinto(base,fio,cauda=True):
        if fem:
            r=F('M228 656 C270 674 330 674 372 656 L372 664 C330 682 270 682 228 664Z',L,.16)+P(CINTO_F,base,2.6)+T('M232 642 C270 658 330 658 368 642',fio,3.8)+T('M234 628 C270 644 330 644 366 628','#FFFFFF',1.4,.22)
            if cauda: r+=P('M320 668 C326 712 332 748 342 780 L366 772 C356 740 348 704 344 666Z',base,2.6)+T('M340 772 L364 764',fio,4.5)
        else:
            r=F('M201 668 C260 686 340 686 399 668 L399 676 C340 694 260 694 201 676Z',L,.16)+P(CINTO_M,base,2.6)+T('M205 650 C260 668 340 668 397 650',fio,3.8)+T('M208 634 C260 652 340 652 394 634','#FFFFFF',1.4,.22)
            if cauda: r+=P('M258 672 C250 730 246 770 240 806 L268 810 C274 766 278 720 280 678Z',base,2.6)+T('M241 796 L268 800',fio,5.0)
        return r
    bordas=T('M240 434 C214 600 184 860 176 994 M360 434 C386 600 416 860 424 994','#D9B25A',6.5)
    if k=='hebreu': s+=cinto('#6B3A1E','#C9A04A')+bordas
    elif k=='vestido': s+=cinto('#D9A93C','#8A2A2A')
    elif k=='simples': s+=cinto('#6B3A1E','#8A5A30',False)
    elif k=='listrada': s+=cinto('#6B3A1E',c2)
    elif k=='manto':
        gd_m,fm=_rc_grad(c2,s2,d2); s+=gd_m
        for dm,ddm in (('M248 428 C184 446 156 520 152 640 C150 780 136 900 126 996 C168 1012 214 1010 238 996 C236 860 244 700 252 560 C250 510 254 460 248 428Z','M196 520 C184 660 180 820 168 980'),
                       ('M352 428 C416 446 444 520 448 640 C450 780 464 900 474 996 C432 1012 386 1010 362 996 C364 860 356 700 348 560 C350 510 346 460 352 428Z','M404 520 C416 660 420 820 432 980')):
            s+=P(dm,fm,3.0)+T(ddm,s2,5.8,.75)
        s+=T('M244 432 C250 466 254 510 254 560 C246 700 238 860 240 994 M356 432 C350 466 346 510 346 560 C354 700 362 860 360 994','#E2B654',5.8)
        s+=T('M242 500 C270 530 330 530 358 500',L,9,.22)+T('M242 500 C270 530 330 530 358 500','#D9A93C',5.8)+E(244,500,12,12,'#E9BC4A',2.6)+E(241,497,3.5,3.5,'#FFF8D0',0,.7)+E(356,500,12,12,'#E9BC4A',2.6)+E(353,497,3.5,3.5,'#FFF8D0',0,.7)
    elif k=='real':
        og,of=_rc_grad('#E9BC4A','#A87A20','#FFF4C4')
        s+=og+P('M272 480 L328 480 L338 1022 C312 1030 288 1030 262 1022Z',of,2.6)+T('M300 500 V1016',c,4.5)
        for y in (720,800,880,960): s+=E(300,y,7.5,10.5,'#B3202A',2.2)+E(297,y-3,2.2,2.8,'#F6A6A6',0,.7)
        s+=cinto('#E9BC4A','#B3202A',False)+E(300,652,12,12,'#2468B4',2.5)+E(296,648,3.5,3.5,'#A6D4FA',0,.8)
        s+=F('M244 432 C256 502 276 544 300 550 C324 544 344 502 356 432 L412 454 C396 546 352 598 300 604 C248 598 204 546 188 454Z',L,.14)
        s+=P('M244 426 C256 496 276 538 300 544 C324 538 344 496 356 426 L412 448 C396 540 352 592 300 598 C248 592 204 540 188 448Z','#F7F3EA',2.7)
        for x,y in ((204,462),(226,516),(256,554),(300,570),(344,554),(374,516),(396,462)): s+=F(f'M{x} {y-9} C{x+6} {y} {x+6} {y+8} {x} {y+8} C{x-6} {y+8} {x-6} {y} {x} {y-9}Z','#2A1A14')
    elif k=='sacerdote':
        s+=P('M236 462 L262 476 L256 1026 L224 1030Z',c2,2.6)+P('M364 462 L338 476 L344 1026 L376 1030Z',c2,2.6)
        s+=cinto(c2,'#E2B654',False)
        og,of=_rc_grad('#E9BC4A','#A87A20','#FFF4C4'); s+=og
        s+=T('M262 520 L236 440 M338 520 L364 440','#E2B654',5.0)+F('M250 522 h100 v108 c-30 8-70 8-100 0Z',L,.18)+P('M250 516 h100 v108 c-30 8 -70 8 -100 0Z',of,2.8)
        for i,g in enumerate(('#C0392B','#1E9E5A','#2468B4','#7D3C98','#E08E0B','#0E8F7E','#D6453D','#3498DB','#27AE60','#8E44AD','#D4AC0D','#16A085')):
            gx=262+(i%3)*28; gy=528+(i//3)*23
            s+=f'<rect x="{gx}" y="{gy}" width="20" height="16" rx="4.5" fill="{g}" stroke="{L}" stroke-width="2.0"/>'+T(f'M{gx+4} {gy+3} h9','#FFFFFF',1.4,.55)
        for x,y in ((196,1022),(232,1032),(268,1026),(300,1022),(332,1026),(368,1032),(404,1022)): s+=E(x,y,8.5,9.5,'#E9BC4A',2.3)+E(x-2.5,y-3,2.2,2.2,'#FFFFFF',0,.6)
    elif k=='linho':
        s+=P('M250 646 C280 656 320 656 350 646 L366 930 C326 948 274 948 234 930Z',c2,2.8)+T('M240 898 C274 914 326 914 360 898','#E2B654',6.5)+T('M278 690 L270 880 M322 690 L330 880',s2,2.8,.75)
        s+=cinto(c2,'#E2B654')
    elif k=='grego':
        gd_g,fg=_rc_grad(c2,s2,d2); s+=gd_g
        dm='M356 426 C398 446 412 480 400 516 C360 600 280 650 246 690 C228 800 214 920 204 1010 L262 1024 C270 900 300 780 360 710 C380 790 372 920 386 1024 L424 1012 C408 880 382 740 366 640 C380 560 374 480 344 462Z'
        s+=cinto('#E2B654','#8A2A2A',False)+P(dm,fg,3.0)+T('M384 520 C340 610 270 650 250 720 M352 700 C340 820 330 920 326 1010',s2,4.2,.75)+T('M208 996 C226 1006 244 1012 260 1010 M388 1010 C400 1008 412 1002 422 996','#E2B654',8.5)
        s+=E(376,446,15,15,'#E9BC4A',2.6)+E(372,442,4,4,'#FFF8D0',0,.7)
    elif k=='armadura':
        ag,af=_rc_grad('#C3CBD4','#8894A2','#EFF4F9'); s+=ag
        s+=P('M248 428 C266 456 284 470 300 472 C316 470 334 456 352 428 C374 436 386 460 390 500 C372 560 374 610 372 640 C330 668 270 668 228 640 C226 610 228 560 210 500 C214 460 226 436 248 428Z',af,3.0)
        s+=F('M228 470 L246 482 C244 560 240 610 236 640 L228 636 C230 590 226 540 214 500Z','#7C8794',.55)+T('M250 520 C272 544 290 530 300 514 C310 530 328 544 350 520 M256 580 C280 598 320 598 344 580 M300 520 V640','#6E7987',2.8)
        for x in (228,260,292,324,356): s+=P(f'M{x} 648 h28 l6 92 c-12 16 -28 16 -38 0Z','#8A2F1E',2.6)+E(x+15,718,6,6,'#E9BC4A',2.1)+E(x+13,716,1.8,1.8,'#FFF8D0',0,.7)
        s+=cinto('#6B3A1E','#E9BC4A',False)+E(300,500,17,17,'#E9BC4A',2.6)+E(295,495,5,5,'#FFF8D0',0,.75)
    elif k=='social':
        gd_s,fs=_rc_grad(c2,s2,d2); s+=gd_s
        s+=P('M252 426 C268 468 286 494 300 498 C314 494 332 468 348 426 C374 432 386 452 388 492 C398 560 394 650 398 740 C340 756 260 756 202 740 C206 650 202 560 212 492 C214 452 226 432 252 426Z',fs,3.0)
        s+=P('M250 446 L300 590 L350 446 C330 462 316 468 300 468 C284 468 270 462 250 446Z','#F7F5F0',2.5)+P('M290 470 h20 l12 96 -22 30 -22-30Z',c,2.4)
        s+=T('M248 448 L226 530 L254 540 L300 598 L346 540 L374 530 L352 448',L,2.8)+E(300,646,6,6,'#201410',2.1)+E(298,644,1.6,1.6,'#FFFFFF',0,.5)+E(300,690,6,6,'#201410',2.1)+E(298,688,1.6,1.6,'#FFFFFF',0,.5)+T('M230 690 h44 M326 690 h44',s2,3.4)
    elif k=='pastor':  # versao feminina longa com colete de la
        s+=cinto('#6B4423','#C9A04A')
        for m in ('M232 428 C210 470 206 540 214 600 L212 720 q10 18 22 0 q12 18 22 0 q10 14 20-2 C262 620 262 520 250 446Z',
                  'M368 428 C390 470 394 540 386 600 L388 720 q-10 18-22 0 q-12 18-22 0 q-10 14-20-2 C338 620 338 520 350 446Z'):
            s+=P(m,'#EDE3CC',2.8)
        for x,y in ((230,500),(240,570),(232,650),(252,690),(370,500),(360,570),(368,650),(348,690)): s+=T(f'M{x-8} {y} q8-9 16 0','#B7A88A',2.4)
    return s

# =============== acessorios no corpo ===============
EXTRAS={'nada':'Nada','capa':'Capa','xale':'Xale','estola':'Estola pastoral','lenco_pescoco':'Lenço no pescoço','colar':'Colar','perolas':'Pérolas','medalhao':'Medalhão','cinto':'Cinto de ouro','bolsa':'Bolsa','mochila':'Mochila'}
def extra_atras(k,cor2):
    c,s,d=PANO[cor2]
    if k=='capa':
        gd,fl=_rc_grad(c,s,d)
        return gd+P('M250 426 C150 448 96 600 90 740 C86 850 70 940 56 1000 C140 1030 460 1030 544 1000 C530 940 514 850 510 740 C504 600 450 448 350 426Z',fl,3.0)+F('M180 500 C130 640 130 840 84 996 L160 1008 C170 820 170 620 200 500Z',s,.72)+F('M420 500 C470 640 470 840 516 996 L440 1008 C430 820 430 620 400 500Z',s,.72)
    if k=='mochila':
        gd,fl=_rc_grad(s,_tom(s,-0.25),c)
        return gd+P('M192 436 C164 460 156 540 162 630 C180 642 420 642 438 630 C444 540 436 460 408 436Z',fl,3.0)+F('M172 470 C166 530 166 590 172 626 L202 632 L202 464Z',c,.68)
    return ''
def extra(k,sexo,cor2):
    c,s,d=PANO[cor2]; yc=622 if sexo=='f' else 628
    if k=='capa':
        og,of=_rc_grad('#E9BC4A','#9A6C18','#FFF2B2')
        return og+T('M236 444 C270 480 330 480 364 444',L,8,.22)+P('M234 438 C270 474 330 474 366 438 L362 446 C328 482 272 482 238 446Z',of,2.2)+E(234,440,13,13,of,2.5)+E(230,436,3.5,3.5,'#FFF8D0',0,.8)+E(366,440,13,13,of,2.5)+E(362,436,3.5,3.5,'#FFF8D0',0,.8)
    if k=='xale':
        gd,fl=_rc_grad('#F1EAD8','#D1C4A8','#FFFDF8')
        r=gd+F('M246 432 C262 466 282 484 300 484 C318 484 338 466 354 432 L432 468 C404 536 354 586 300 610 C246 586 196 536 168 468Z',L,.14)
        r+=P('M246 426 C262 460 282 478 300 478 C318 478 338 460 354 426 L432 462 C404 530 354 580 300 604 C246 580 196 530 168 462Z',fl,2.9)
        r+=T('M180 468 C214 522 256 560 300 578 C344 560 386 522 420 468','#2F5FA8',6.0)+T('M196 456 C228 500 264 530 300 546 C336 530 372 500 404 456','#2F5FA8',2.5)
        for x,y in ((196,510),(230,552),(264,582),(300,604),(336,582),(370,552),(404,510)): r+=T(f'M{x} {y} v18','#C6BA9E',4.0)
        return r
    if k=='estola':
        gd,fl=_rc_grad(c,s,d)
        r=gd+F('M246 432 C250 496 250 616 242 752 L278 762 C284 616 282 496 272 446Z',L,.14)+F('M354 432 C350 496 350 616 358 752 L322 762 C316 616 318 496 328 446Z',L,.14)
        r+=P('M246 426 C250 490 250 610 242 746 L278 756 C284 610 282 490 272 440Z',fl,2.7)+P('M354 426 C350 490 350 610 358 746 L322 756 C316 610 318 490 328 440Z',fl,2.7)
        r+=T('M246 720 l28 6 M326 726 l28 -6','#E9BC4A',6.5)+T('M262 560 v24 M254 570 h16 M338 560 v24 M330 570 h16','#E9BC4A',4.0)+T('M262 562 v20 M338 562 v20','#FFF4C4',1.4,.6)
        for x in (248,260,272,328,340,352): r+=T(f'M{x} 746 v14','#D9A93C',3.0)
        return r
    if k=='lenco_pescoco':
        gd,fl=_rc_grad(c,s,d)
        r=gd+F('M254 435 C272 467 328 467 346 435 L358 469 C332 503 268 503 242 469Z',L,.14)+P('M254 430 C272 462 328 462 346 430 L358 464 C332 498 268 498 242 464Z',fl,2.7)
        r+=P('M282 472 L264 544 L290 548 L300 482 L310 548 L336 544 L318 472Z',fl,2.5)+E(300,474,10.5,9.5,s,2.3)+E(297,471,3,2.5,d,0,.5)
        return r
    if k=='colar':
        og,of=_rc_grad('#E9BC4A','#9A6C18','#FFF2B2')
        return og+T('M244 452 C262 544 338 544 356 452',L,7,.22)+T('M244 448 C262 540 338 540 356 448',L,6.5)+T('M244 448 C262 540 338 540 356 448','#E9BC4A',3.6)+E(300,522,17.5,17.5,of,2.5)+E(300,522,8.5,8.5,'#B3202A',2.1)+E(296,518,2.8,2.8,'#FFFFFF',0,.85)
    if k=='perolas':
        r=''
        for i in range(13):
            t=i/12; x=(1-t)**2*240+2*(1-t)*t*300+t*t*360; y=(1-t)**2*446+2*(1-t)*t*586+t*t*446
            r+=E(x,y,7.6,7.6,'#F7F3EA',2.2)+E(x-2.2,y-2.2,2.2,2.2,'#FFFFFF')
        return r
    if k=='medalhao':
        og,of=_rc_grad('#E9BC4A','#9A6C18','#FFF2B2')
        return og+T('M242 446 L300 538 L358 446',L,5.5)+T('M242 446 L300 538 L358 446','#8A5A2B',3.0)+E(300,556,26,26,of,2.7)+E(300,556,21,21,'none',1.2,.45)+T('M300 540 v32 M286 550 h28','#6B3A1E',4.2)+T('M298 542 v28 M288 549 h20','#FFF4C4',1.2,.45)
    if k=='cinto':
        og,of=_rc_grad('#E9BC4A','#9A6C18','#FFF2B2')
        return og+F(f'M226 {yc+24} C262 {yc+40} 338 {yc+40} 374 {yc+24} L374 {yc+32} C338 {yc+48} 262 {yc+48} 226 {yc+32}Z',L,.16)+P(CINTO_F if sexo=='f' else CINTO_M,of,2.7)+T(f'M222 {yc+20} C260 {yc+36} 340 {yc+36} 378 {yc+20}','#A87A26',3.2)+E(300,yc+30,20,20,of,2.6)+E(300,yc+30,8.5,8.5,'#2468B4',2.1)+E(296,yc+26,2.6,2.6,'#A6D4FA',0,.85)
    if k=='bolsa':
        lg,lf=_rc_grad('#A56F38','#6E4420','#CC9258')
        r=lg+F('M350 444 C308 524 260 604 214 672 L222 678 C268 610 316 530 358 450Z',L,.16)+P('M348 436 L360 443 L222 674 L210 666Z','#8B5A2B',2.6)+T('M350 442 L218 666','#C4904F',1.4,.55)
        r+=P('M176 664 C192 650 242 656 250 674 C256 716 244 748 214 752 C180 754 164 718 176 664Z',lf,2.8)+F('M176 672 C192 658 242 664 250 682 C244 712 222 720 208 718 C188 716 176 700 176 672Z',L,.16)+P('M176 664 C192 650 242 656 250 674 C244 704 222 712 208 710 C188 708 176 692 176 664Z','#8B5A2B',2.6)
        return r+E(212,702,6.5,6.5,'#E9BC4A',2.2)+E(210,700,2,2,'#FFF8D0',0,.75)
    if k=='mochila':
        gd,fl=_rc_grad(c,s,d); r=gd
        for m in (-1,1):
            X=lambda x:300+m*x
            r+=P(f'M{X(58)} 434 L{X(72)} 434 C{X(74)} 500 {X(68)} 560 {X(90)} 614 L{X(74)} 618 C{X(54)} 560 {X(60)} 500 {X(58)} 434Z',fl,2.6)
            r+=P(f'M{X(54)} 526 h{m*24} v16 h{-m*24}Z','#E9BC4A',2.2)
        return r+P('M232 576 H368 V585 H232Z','#5A3A20',2.2)+P('M290 572 h20 v16 h-20Z','#2A2A30',2.3)+T('M294 576 h12','#7A8490',1.4,.7)
    return ''

# =============== pulseiras e relogio ===============
def _pulseira_local(k):
    if not k: return ''
    if k=='couro':
        return T('M-21 10 C-8 16 8 16 21 10',L,10.5)+T('M-21 10 C-8 16 8 16 21 10','#7A4A22',6.5)+T('M-16 8 C-5 12 5 12 16 8','#B87A44',1.8,.6)+E(0,13.5,3.6,3.6,'#E9BC4A',1.8)+E(-1,12.5,1.2,1.2,'#FFF8D0')
    if k=='relogio':
        return T('M-21 10 C-8 16 8 16 21 10',L,10.0)+T('M-21 10 C-8 16 8 16 21 10','#3A2416',6.0)+E(0,12,10.5,10.5,'#D5DCE3',2.5)+E(0,12,6.8,6.8,'#FFF8EE',1.3)+T('M0 12 v-4.5 M0 12 l3.5 2',L,1.8)+T('M-4 8 L-1 11','#FFFFFF',1.5,.75)
    return T('M-21 10 C-8 16 8 16 21 10',L,9.5)+T('M-21 10 C-8 16 8 16 21 10','#E9BC4A',5.5)+T('M-14 8 C-5 12 5 12 14 8','#FFF4CC',2.0,.82)
def _pulseira_pos(k,x,y,ang=0):
    if not k: return ''
    return f'<g transform="translate({x:.1f} {y:.1f}) rotate({ang:.1f})">{_pulseira_local(k)}</g>'

# =============== braco que acena (mao aberta aprovada) ===============
def aceno(pk,c,sombra,punho,esc,g=0,curta=False):
    b,sk=pk['b'],pk['s']
    if curta:
        s=engrossar('M62 562 C64 600 72 640 84 668 C92 690 114 692 140 672 C180 640 222 590 246 540 L234 434 C206 462 164 544 128 628 C118 606 110 580 104 552Z',b,g*.6,3.0)
        if curta=='justa':
            s=engrossar('M62 562 C64 600 72 640 84 668 C92 690 114 692 140 672 C180 640 222 590 246 540 L234 434 C206 462 164 544 128 628 C118 606 110 580 104 552Z',c,g*.6,3.0)+F('M92 678 C130 668 190 620 232 552 C214 618 170 668 118 686Z',sombra or c)+T('M64 573 L106 563',L,12.5)+T('M66 572 L104 564',punho,7.5)+T('M72 568 L98 562','#FFFFFF',1.6,.22)
        else:
            s+=F('M92 678 C130 668 190 620 232 552 C214 618 170 668 118 686Z',sk,.55)
            s+=engrossar('M234 434 C210 448 184 494 166 538 L212 574 C224 554 236 532 242 512Z',c,g,3.0)
            s+=T('M168 537 L211 571',L,2.6,.45)+T('M164 544 L207 578',sk,4.5,.5)
    else:
        s=engrossar('M234 434 C194 452 134 556 82 628 C66 658 82 694 116 688 C160 672 210 620 244 540Z',c,g,3.0)
        if sombra: s+=F('M92 678 C130 668 190 620 232 552 C214 618 170 668 118 686Z',sombra)
        s+=engrossar('M86 652 C74 622 64 590 62 562 L104 552 C110 584 120 612 134 634Z',b,g*.35,3.0)+T('M84 656 L136 634',punho,8+g*.5)
    g=f'<g transform="translate(83 560) rotate(-13) scale({esc})">'
    g+=P('M-22 6 C-30 -12 -35 -28 -35 -43 C-39 -55 -47 -68 -49 -80 C-52 -93 -36 -98 -31 -86 C-28 -76 -24 -66 -20 -58 C-22 -73 -26 -90 -27 -102 C-29 -117 -11 -119 -9 -105 C-8 -91 -6 -75 -4 -62 C-4 -78 -4 -96 -3 -110 C-2 -126 17 -126 17 -110 C17 -94 15 -77 14 -61 C17 -74 20 -89 24 -99 C29 -113 45 -108 41 -93 C38 -79 34 -63 33 -49 C33 -43 33 -38 35 -34 C41 -42 47 -53 57 -60 C69 -68 79 -55 70 -46 C61 -36 54 -18 41 -7 C34 0 27 3 22 6 Z',b,2.8)
    g+=F('M-33 -42 C-28 -20 -20 -6 -12 4 L-21 4 C-29 -12 -34 -28 -33 -42Z',sk,.52)
    g+=F('M-6 -42 C8 -40 20 -30 22 -14 C14 -24 4 -30 -6 -32Z',pk['l'],.28)
    g+=T('M26 -46 C12 -36 8 -20 12 -6',sk,2.4)+T('M-27 -46 C-12 -38 6 -38 18 -46',sk,2.4)+T('M-22 -32 C-10 -26 2 -26 10 -30',sk,2.0,.75)
    for d in ('M-18 -60 L-19 -56','M-3 -64 L-3 -58','M14 -63 L13 -57'): g+=T(d,sk,2.1)
    for nx,ny in ((-40,-85),(-19,-106),(7,-114),(34,-98),(63,-54)): g+=E(nx,ny,2.3,3.2,pk['l'],0,.55)
    g+=T('M-19 6 L19 6',b,5.0)
    return s+g+'</g>'
def espelho(x): return f'<g transform="translate(600 0) scale(-1 1)">{x}</g>'

# =============== poses e itens na mao ===============
ITENS={'nada':'Mão livre','cajado':'Cajado','espada':'Espada','pergaminho':'Pergaminho','tabuas':'Tábuas','harpa':'Harpa','lamparina':'Lamparina','shofar':'Shofar','cesta':'Cesta de pão','bengala':'Bengala',**mais.ITENS_NOVOS}
POSE={'cajado':'haste','espada':'haste','bengala':'haste','pergaminho':'abraco','tabuas':'abraco','harpa':'abraco','lamparina':'palma','shofar':'palma','cesta':'palma','nada':'palma',**mais.POSE_NOVA}

def item_cajado():
    cj='M488 1080 L488 190 C488 135 532 118 558 142 C581 165 573 205 545 205'
    return T(cj,L,25.5)+T(cj.replace('1080','1078'),'#8A5A2B',19.5)+T('M482 1060 L482 192 C483 145 523 128 548 144','#C4904F',4.2)+T('M494 1060 L494 198 C494 166 516 146 536 148','#5A3414',3.2,.45)
def item_espada():
    ag,af=_rc_grad('#D5DCE3','#8B96A3','#F8FBFF'); og,of=_rc_grad('#E9BC4A','#9C6D1A','#FFF4C4')
    s=ag+og+P('M470 510 L472 270 L489 228 L506 270 L508 510Z',af,2.9)+F('M489 236 L503 272 L505 506 L489 506Z','#8894A2',.65)+T('M489 276 V496','#5E6874',3.0)+T('M477 278 V496','#FFFFFF',1.6,.45)
    s+=P('M479 512 h20 v128 h-20Z','#6B3A1E',2.6)+T('M480 532 l18 8 M480 562 l18 8 M480 592 l18 8 M480 620 l18 8','#3A1C0C',3.0)
    s+=P('M438 500 C466 514 512 514 540 500 L542 520 C512 536 466 536 436 520Z',of,2.8)+E(489,650,16,16,of,2.8)+E(484,646,4,4,'#FFF8D0',0,.75)
    return s
_mao_n=0
def haste_braco(pk,c,sombra,dobra,punho,g=0,curta=False):
    global _mao_n; _mao_n+=1; cid=f'hm{_mao_n}'
    b,sk,sl=pk['b'],pk['s'],pk['l']
    if curta:
        s=engrossar('M374 462 C414 478 438 530 444 584 C446 604 438 618 426 628 L428 631 L469 658 C458 678 440 692 418 690 C398 688 386 668 382 640 C376 600 368 560 356 528 C358 500 366 478 374 462Z',c if curta=='justa' else b,g*.6,3.0)
        if curta!='justa':
            s+=engrossar('M374 460 C412 472 430 504 436 544 L374 566 C368 548 362 534 356 522 C360 496 366 476 374 460Z',c,g,3.0)
            s+=T('M374 565 L435 544',L,2.6,.45)+T('M377 572 L437 551',sk,4.5,.5)
    else:
        s=engrossar('M374 460 C418 470 444 516 448 570 C450 594 442 612 428 624 L430 629 L470 657 C460 680 442 701 416 702 C388 702 376 676 372 646 C366 608 358 570 350 528 C356 498 366 476 374 460Z',c,g,3.0)
        s+=F('M372 646 C376 676 389 700 415 700 C440 699 456 682 466 662 C452 674 436 682 418 680 C396 677 384 660 379 638 C372 604 364 570 353 537 C360 576 367 611 372 646Z',sombra)
        s+=T('M431 626 C420 636 406 643 390 642',dobra,3.6)+T('M429 641 C424 652 414 660 403 663',dobra,2.8)
    s+=P('M434 634 C445 616 452 600 455 582 C458 562 468 546 484 542 L512 556 C518 580 512 598 497 610 C485 621 476 640 466 655Z',b,2.9)
    s+=F('M466 650 C475 634 484 620 497 610 C506 602 511 592 513 582 C505 594 492 602 484 612 C474 624 467 636 461 646Z',sk,.55)
    s+=T('M433 634 L466 656',b,7.5) if curta is True else T('M430 631 L469 658',L,11.5)+T('M431 632 L468 657',punho,7.2)
    g='<g transform="translate(489 558) rotate(-7) scale(1.24)">'
    d=('M-22 -10 C-32 -9 -38 -17 -34 -25 C-29 -34 -15 -35 -4 -35 C10 -36 23 -31 30 -21 '
       'C37 -10 38 12 34 26 C31 39 21 47 8 47 C-1 48 -10 48 -15 45 C-23 45 -26 37 -18 36 '
       'C-30 38 -34 24 -22 22 C-36 23 -39 7 -24 6 C-39 7 -38 -10 -22 -10Z')
    g+=f'<clipPath id="{cid}"><path d="{d}"/></clipPath>'+F(d,b)
    g+=f'<g clip-path="url(#{cid})">'
    g+=F('M31 -18 C39 -2 39 22 32 34 C24 46 4 50 -16 45 C4 44 18 40 24 30 C31 18 34 2 31 -18Z',sk,.52)
    g+=F('M-24 -9 C-14 -15 0 -15 18 -3 C2 -9 -12 -9 -23 -5Z',sk,.42)
    g+=F('M-20 -30 C-8 -33 8 -34 19 -28 C8 -29 -6 -29 -20 -27Z',sl,.85)
    g+='</g>'+T(d,L,2.9)
    g+=F('M-23 -11.8 C-12 -19 3 -17 18 -4 C3 -13.5 -10 -14 -22 -8.2Z',L)
    for x,y,n in ((-24,6,32),(-22,22,33),(-18,36,30)):
        g+=F(f'M{x} {y-1.6} C{x+10} {y-.8} {x+20} {y-.5} {x+n} {y-1.4} C{x+20} {y+1.6} {x+10} {y+2.1} {x} {y+1.6}Z',L)
    g+=f'<path d="M-32 -23 C-29 -29 -22 -30 -18 -28 C-19 -23 -24 -20 -30 -19 C-32 -20 -33 -21 -32 -23Z" fill="{sl}" stroke="{sk}" stroke-width="1.2"/>'
    return s+g+'</g>'

def item_pergaminho():
    pg,pf=_rc_grad('#F3E3BC','#CEB37A','#FFF6DE')
    g='<g transform="translate(356 596) rotate(14)">'+pg
    for y in (-118,98): g+=P(f'M-13 {y} h26 v20 h-26Z','#7A4A22',2.5)+E(0,y+(0 if y<0 else 20),18,8.5,'#9A6230',2.5)
    g+=P('M-42 -98 C-20 -108 20 -108 42 -98 L42 92 C20 102 -20 102 -42 92Z',pf,2.8)
    g+=F('M22 -102 L42 -96 L42 92 L22 98Z','#D8BF88',.65)+T('M-28 -96 L-28 92','#FFF6E0',4.5,.75)
    g+=T('M-42 -82 C-20 -90 20 -90 42 -82 M-42 76 C-20 84 20 84 42 76','#C9A04A',5.0)+F('M-42 -13 C-15 -5 15 -5 42 -13 L42 -7 C15 1 -15 1 -42 -7Z',L,.18)+T('M-42 -20 C-15 -12 15 -12 42 -20','#8A2A2A',10.5)+T('M-34 -22 C-12 -15 12 -15 34 -22','#C95A5A',1.8,.45)
    return f'<g transform="translate(-12 -30)">{g}</g></g>'
def item_tabuas():
    tg,tf=_rc_grad('#CFC6B4','#988F7E','#EAE3D5')
    s='<g transform="translate(350 566) rotate(7)">'+tg
    for x in (-72,2):
        s+=P(f'M{x} 84 V-52 C{x} -96 {x+70} -96 {x+70} -52 V84Z',tf,2.9)+F(f'M{x+52} -82 C{x+66} -74 {x+68} -62 {x+68} -52 V82 H{x+52}Z','#A79E8C',.68)
        for y in (-50,-28,-6,16,38,60): s+=T(f'M{x+14} {y} h13 m6 0 h16','#6E6557',4.0)+T(f'M{x+14} {y-1.6} h13 m6 0 h16','#F4EEE2',1.2,.4)
    return s+'</g>'
def item_harpa():
    og,of=_rc_grad('#E9BC4A','#9A6C18','#FFF2B2')
    s='<g transform="translate(346 560) rotate(6)">'+og
    for x,y2 in ((-40,58),(-20,74),(0,82),(20,74),(40,58)): s+=T(f'M{x} -70 L{x*.55} {y2}','#8A6A2A',3.6)+T(f'M{x} -70 L{x*.55} {y2}','#FFF4CC',1.8)
    arco='M-62 -100 C-78 -40 -78 50 -36 82 C-14 98 14 98 36 82 C78 50 78 -40 62 -100'
    s+=T(arco,L,24)+T(arco,of,18)+T('M-66 -88 C-74 -40 -72 36 -38 72','#FFE9A8',4.2)
    s+=T('M-64 -76 C-20 -90 20 -90 64 -76',L,17)+T('M-64 -76 C-20 -90 20 -90 64 -76','#A9702C',11.5)+T('M-56 -78 C-18 -90 18 -90 56 -78','#D9A058',2.2,.6)
    for x in (-62,62): s+=E(x,-104,13,13,of,2.6)+E(x-3,-107,3.5,3.5,'#FFF8D0',0,.75)
    return s+'</g>'
def mao_abraco(pk,punho):
    b,sk,l=pk['b'],pk['s'],pk['l']
    d=('M466 626 C446 606 426 594 402 588 C388 582 366 578 346 578 C332 578 326 584 327 592 C328 598 332 600 336 601 '
       'C322 601 316 608 318 616 C319 622 324 625 330 625 C319 627 316 634 319 640 C322 647 328 648 334 648 '
       'C326 651 326 659 331 664 C338 671 356 669 370 666 C388 664 404 668 416 678 C424 682 432 682 440 678Z')
    s=F(d,b)+F('M330 660 C345 670 362 662 380 662 C398 662 414 670 432 678 L446 660 C420 652 394 652 370 656 C354 658 342 662 330 660Z',sk,.72)
    s+=T('M352 584 C370 584 386 588 398 594',l,5.5,.8)+E(404,616,12,18,l,0,.22)+T(d[:-1],L,2.9)
    s+=T('M336 601 C350 602 364 602 376 600 M330 625 C346 626 362 626 376 623 M334 648 C347 649 360 648 372 645',L,2.6)
    s+=T('M356 606 v8 M352 628 v8 M356 649 v7',sk,2.0,.45)+E(335,588,3.4,2.1,l,0,.6)
    return f'<g transform="translate(-12 -30)">{s}</g>'
def manga_abraco(c,sombra,punho,dobra,g=0,pk=None,curta=False):
    if curta:
        s=engrossar('M374 452 C430 470 470 546 480 628 C486 670 470 694 448 688 C430 682 420 668 416 650 L452 610 C446 564 424 522 392 492Z',c if curta=='justa' else pk['b'],g*.6,3.0)
        if curta=='justa': return s+T('M417 653 L452 609',L,12.0)+T('M419 650 L450 611',punho,7.5)+T('M423 645 L446 616','#FFFFFF',1.5,.22)
        s+=engrossar('M372 448 C422 464 454 504 468 552 L422 572 C412 532 394 508 360 492 C362 476 366 460 372 448Z',c,g,3.0)
        s+=T('M422 571 L467 552',L,2.6,.45)+T('M424 578 L468 559',pk['s'],4.5,.5)
        return s+T('M420 648 L449 613',pk['b'],7.5)
    s=engrossar('M372 448 C440 466 486 552 496 638 C502 686 478 708 452 698 C434 690 424 672 416 652 L452 608 C450 562 430 510 396 480 C388 466 380 456 372 448Z',c,g,3.0)
    s+=F('M432 670 C442 694 466 702 482 688 C494 676 496 652 492 622 C488 660 476 678 460 680 C450 682 440 678 432 670Z',sombra,.75)
    s+=T('M480 636 C470 652 458 660 444 662',dobra,3.4)
    return s+T('M417 653 L452 609',L,12.0)+T('M419 650 L450 611',punho,7.5)+T('M423 645 L446 616','#FFFFFF',1.5,.22)

def manga_palma(c,sombra,dobra,g=0,pk=None,curta=False):
    if curta:
        s=engrossar('M230 452 C186 474 156 528 144 596 C134 644 144 682 170 684 C196 688 214 668 224 634 C234 592 246 552 256 528 C252 500 242 470 230 452Z',c if curta=='justa' else pk['b'],g*.6,3.0)
        if curta=='justa': return s
        s+=engrossar('M230 450 C192 468 172 498 160 542 L238 568 C244 548 252 534 256 522 C252 496 244 470 230 450Z',c,g,3.0)
        return s+T('M161 542 L237 567',L,2.6,.45)+T('M159 549 L235 574',pk['s'],4.5,.5)
    s=engrossar('M230 450 C180 470 154 530 140 592 C128 640 140 684 170 692 C202 698 224 670 232 636 C240 590 250 552 260 530 C256 500 246 470 230 450Z',c,g,3.0)
    s+=F('M146 650 C148 678 166 692 184 688 C206 682 222 660 230 636 C214 660 196 672 178 672 C164 672 152 664 146 650Z',sombra,.75)
    return s+T('M162 634 C176 648 192 650 208 642',dobra,3.4)
def mao_palma(pk,punho):
    b,sk,l=pk['b'],pk['s'],pk['l']
    s=P('M184 652 C172 628 160 606 146 592 C138 580 126 576 110 578 L60 576 C46 574 36 577 36 587 C36 594 41 600 48 604 C62 618 86 622 106 624 C122 636 134 654 146 672Z',b,2.9)
    s+=F('M38 591 C44 604 66 616 106 618 C122 630 136 650 148 668 L156 664 C146 640 132 620 114 608 C88 610 56 602 38 591Z',sk,.72)
    s+=T('M72 583 C92 582 114 584 128 590',l,3.2,.36)+E(46,584,3.0,2.0,l,0,.55)
    s+=T('M54 590 C64 592 76 592 86 590 M62 603 C76 605 90 604 102 601',sk,2.4)
    return s+(T('M148 670 L183 653',b,7.5) if punho is None else T('M142 674 L190 650',L,12.0)+T('M145 672 L187 652',punho,7.5)+T('M151 669 L181 655','#FFFFFF',1.4,.22))
def item_lamparina(fase=None):
    fl=math.sin(2*math.pi*fase) if fase is not None else 0
    f2=math.cos(4*math.pi*fase) if fase is not None else 0
    sc=1+0.07*f2 if fase is not None else 1
    tg,tf=_rc_grad('#B8683A','#7D3C1C','#E09768')
    s=tg+E(52,478,42*sc,56*sc,'#FFD76A',0,.23+.04*f2)+E(52,482,29*sc,39*sc,'#FFA63A',0,.35+.05*f2)
    s+=P(f'M{52+fl*4:.1f} {440-f2*3:.1f} C66 466 76 482 68 498 C62 510 42 510 36 498 C30 482 44 470 {52+fl*4:.1f} {440-f2*3:.1f}Z','#F29A2E',2.6)+F(f'M{52+fl*2.5:.1f} {470-f2*2:.1f} C60 482 62 494 56 501 C50 506 44 501 44 494 C44 486 50 482 {52+fl*2.5:.1f} {470-f2*2:.1f}Z','#FFE9A0')
    s+=P('M140 532 C166 524 170 556 138 560','none',9.5)+T('M140 532 C164 527 167 553 139 558','#B8683A',4.5)
    s+=P('M38 506 C52 502 62 514 74 516 C96 508 128 510 144 530 C150 556 128 576 98 576 C72 576 58 560 52 536 C44 530 34 518 38 506Z',tf,2.8)
    s+=F('M58 540 C68 566 110 582 138 558 C128 574 112 576 98 576 C74 576 62 562 58 540Z','#7D3C1C',.65)
    s+=E(104,520,30,9,'#D98A55',2.5)+E(104,519,11,4,'#3A1C0C')+E(52,507,11,6,'#7A3C1E',2.2)+T('M68 542 C90 552 118 551 138 540','#F0C27A',3.0)+T('M80 518 H126','#FFF0B8',1.8,.6)
    return f'<g transform="translate(0 3)">{s}</g>'
def item_shofar():
    sg,sf=_rc_grad('#E9CC96','#B3894C','#FFF2D6')
    d='M158 556 C154 576 128 584 96 578 C62 572 46 546 40 514 C36 494 30 484 18 470 C36 452 70 456 80 472 C70 488 70 512 82 530 C96 548 130 552 158 546Z'
    s=sg+P(d,sf,2.8)+F('M42 518 C50 550 68 570 98 577 C128 582 150 574 156 560 C130 570 96 568 76 550 C60 536 50 520 42 498Z','#B3894C',.62)
    s+=E(49,465,32,13,'#6A4626',2.8)+T('M46 500 q16 2 28-10 M56 530 q14-4 22-14 M76 558 q8-10 14-20 M106 574 q4-14 4-26 M132 570 q0-12-4-22','#9A7038',3.0)
    return s+T('M54 488 C58 530 76 556 112 562','#FFF4D8',4.0,.75)+E(158,551,5.5,7.5,'#9A7038',2.2)
def item_cesta():
    bg,bf=_rc_grad('#D8964A','#9E5D20','#F6CE8A'); cg,cf=_rc_grad('#B9833F','#7A4F22','#DDA964')
    s=bg+cg
    for x,y,rx,ry,a in ((68,526,32,23,-14),(114,522,34,25,10),(92,508,30,21,0)):
        s+=f'<g transform="rotate({a} {x} {y})">'+E(x,y,rx,ry,bf,2.7)+T(f'M{x-14} {y-8} q6-8 12-6 M{x+2} {y-12} q8 0 12 8','#FCE0A6',3.6)+'</g>'
    arco='M44 534 C48 450 134 450 140 534'
    s+=T(arco,L,12.0)+T(arco,'#A9702C',7.0)+T('M48 524 C54 456 130 456 136 524','#E0B068',1.8,.5)
    s+=P('M34 530 C70 542 114 542 150 530 C146 562 132 576 112 578 L72 578 C52 576 38 562 34 530Z',cf,2.8)
    s+=T('M40 546 C72 558 112 558 144 546 M48 562 C76 570 108 570 136 562 M62 540 l6 36 M92 542 v35 M122 540 l-6 36','#7A4F22',3.0)
    return s+T('M34 530 C70 544 114 544 150 530',L,10.5)+T('M34 530 C70 544 114 544 150 530','#C99650',6.0)
def item_bengala():
    d='M489 1086 L489 548 C489 512 534 512 536 546'
    return T(d,L,22.5)+T(d,'#7A4A22',16.0)+T('M484 1066 V556','#B98048',4.0)+T('M489 1066 V1084',L,20.0)+T('M489 1070 V1082','#3A2A1E',13.5)+T('M479 1064 h20','#D9A93C',3.5)

def braco_item(item,pk,c,sb,db,punho,g=0,curta=False,fase=None):
    """devolve (item atras, braco+item+mao)"""
    pose=POSE[item]
    novo=item in mais.ITENS_NOVOS
    if pose=='haste':
        it=mais.item_novo(item,fase) if novo else {'cajado':item_cajado,'espada':item_espada,'bengala':item_bengala}[item]()
        return it,haste_braco(pk,c,sb,db,punho,g,curta)
    if pose=='abraco':
        it=mais.item_novo(item,fase) if novo else {'pergaminho':item_pergaminho,'tabuas':item_tabuas,'harpa':item_harpa}[item]()
        mao=mao_abraco(pk,punho) if curta is not True else mao_abraco(pk,'none')
        return '',it+mao+manga_abraco(c,sb,punho,db,g,pk,curta)
    it=mais.item_novo(item,fase) if novo else ({'lamparina':lambda:item_lamparina(fase),'shofar':item_shofar,'cesta':item_cesta,'nada':lambda:''}[item]())
    return '',manga_palma(c,sb,db,g,pk,curta)+it+mao_palma(pk,None if curta is True else punho)

# =============== enfeites de rosto e novas maos ===============
BRINCOS={'':'Sem','ponto':'Ponto de luz','argola':'Argola','argola_grande':'Argola grande','gota':'Gota','perola':'Pérola','cruz':'Cruz'}
OCULOS=v3.OCULOS
def brincos(k,f):
    s=''
    ox,oy,rx,ry=f['orelha']
    for x in (ox+2,600-ox-2) if k!='' else ():
        y=oy+28
        if k=='ponto': s+=E(x,y-2,5.0,5.0,'#F7FBFF',1.8)+E(x-1.4,y-3.4,1.8,1.8,'#FFFFFF')
        elif k=='gota': s+=E(x,y,3.5,3.5,'#E9C35A',1.7)+E(x,y+15,7.5,10.5,'#E9C35A',2.1)+E(x-2,y+11,2,3,'#FFF8D0',0,.75)
        elif k=='argola': s+=f'<circle cx="{x}" cy="{y+12}" r="13" fill="none" stroke="{L}" stroke-width="5.6"/><circle cx="{x}" cy="{y+12}" r="13" fill="none" stroke="#E9C35A" stroke-width="3.0"/>'+E(x-9,y+4,2.0,2.0,'#FFF8D0',0,.75)
        elif k=='argola_grande': s+=f'<circle cx="{x}" cy="{y+20}" r="22" fill="none" stroke="{L}" stroke-width="5.8"/><circle cx="{x}" cy="{y+20}" r="22" fill="none" stroke="#E9C35A" stroke-width="3.2"/>'+E(x-15,y+6,2.2,2.2,'#FFF8D0',0,.75)
        elif k=='cruz': s+=T(f'M{x} {y} v24 M{x-8} {y+8} h16',L,4.8)+T(f'M{x} {y} v24 M{x-8} {y+8} h16','#E9C35A',2.4)+E(x,y+8,1.6,1.6,'#FFF8D0',0,.8)
        else: s+=E(x,y+3,7.8,7.8,'#F7F3EA',2.1)+E(x-2.2,y+0.5,2.2,2.2,'#FFFFFF')
    return s

def mao_oracao(pk,esc=1.08,dy=0):
    b,sk,l=pk['b'],pk['s'],pk['l']
    d='M-19 24 C-20 4 -15 -26 -9 -52 C-5 -66 5 -66 9 -52 C15 -26 20 4 19 24 C12 30 -12 30 -19 24Z'
    s=P(d,b,2.8)+F('M-2 26 C-2 0 -2 -34 0 -58 C4 -34 5 0 6 26Z',sk,.52)+F('M2 24 C12 22 18 14 18 -2 C12 10 8 16 2 20Z',sk,.30)
    s+=T('M0 -56 V25 M-10 -28 C-11 -6 -11 10 -10 22 M10 -28 C11 -6 11 10 10 22',L,2.0,.52)
    s+=T('M-15 -14 C-16 0 -16 14 -14 22',l,2.8,.5)+E(0,-54,2.2,4.0,l,0,.55)
    return f'<g transform="translate(300 {554+dy:.1f}) scale({esc:.2f})">{s}</g>'

def mao_coracao(x,y,pk,m,esc=1.18):
    b,sk,l=pk['b'],pk['s'],pk['l']
    d='M-12 18 C-16 4 -18 -14 -13 -32 C-10 -44 -2 -44 1 -32 C5 -42 13 -40 13 -28 C16 -36 23 -32 21 -20 C24 -22 28 -18 25 -8 C22 6 16 16 10 22 C2 24 -6 22 -12 18Z'
    s=P(d,b,2.7)+F('M-11 18 C-4 20 4 18 9 14 C14 4 17 -8 19 -18 C12 -4 6 8 -11 18Z',sk,.48)
    s+=E(-2,4,9,10,l,0,.22)+T('M-2 -31 L-2 2 M7 -27 L6 4 M16 -18 L14 6',L,1.9,.48)+T('M-8 -22 L-8 4',l,2.4,.42)
    for nx,ny in ((-6,-36),(7,-33),(17,-26)): s+=E(nx,ny,2.0,3.0,l,0,.55)
    ang=26 if m<0 else -26
    return f'<g transform="translate({x:.1f} {y:.1f}) rotate({ang}) scale({esc if m<0 else -esc:.2f} {esc:.2f})">{s}</g>'

def mao_louvor(x,y,pk,m,esc=1.14,ang=0):
    """mao erguida aberta em louvor com palma voltada para frente/alto e polegar para fora"""
    b,sk,l=pk['b'],pk['s'],pk['l']
    d=('M-12 4 C-18 -8 -24 -16 -30 -24 C-34 -31 -27 -37 -21 -30 C-17 -24 -14 -18 -11 -14 '
       'C-13 -32 -14 -50 -13 -62 C-12 -71 -2 -71 -2 -61 L-1 -34 '
       'C-1 -50 0 -66 1 -74 C2 -83 12 -83 12 -73 L10 -34 '
       'C12 -48 14 -62 16 -69 C18 -77 26 -75 24 -65 L19 -32 '
       'C22 -42 25 -52 27 -58 C29 -65 36 -62 34 -53 C30 -36 25 -12 16 4 Z')
    s=P(d,b,2.7)+F('M-9 2 C-12 -14 -10 -24 -5 -28 C-1 -20 4 -10 12 2 C4 5 -3 5 -9 2Z',sk,.36)
    s+=E(-2,-14,7,9,l,0,.26)+T('M-6 -14 Q2 -18 11 -12 M-4 -6 Q4 -8 10 -4',sk,1.8,.42)
    for nx,ny in ((-8,-62),(6,-73),(19,-65),(30,-53)): s+=E(nx,ny,1.8,2.5,l,0,.55)
    s+=T('M-11 4 L14 4',b,4.8)
    return f'<g transform="translate({x:.1f} {y:.1f}) rotate({ang:.1f}) scale({esc if m<0 else -esc:.2f} {esc:.2f})">{s}</g>'

def mao_reta(pk):
    """mao de continencia: dedos juntos e esticados, ponta na testa; origem no punho"""
    d='M-4 -17 C18 -23 46 -20 80 -13 C93 -10 93 4 80 7 C66 10 52 12 40 13 C45 23 41 33 31 29 C20 24 8 20 -4 17Z'
    return F(d,pk['b'])+F('M-4 6 C18 10 50 8 84 3 C78 10 56 11 40 13 C42 22 39 29 32 29 C20 24 8 20 -4 17Z',pk['s'],.56)+T('M20 -13 C42 -14 64 -12 78 -9',pk['l'],2.6,.38)+E(83,-3,2.8,1.9,pk['l'],0,.55)+T(d[:-1],L,2.9)+T('M42 -8 C56 -8 70 -6 86 -4 M42 2 C54 2 68 0 84 0 M22 10 C30 14 36 14 40 13',L,2.1,.8)

def ovelha(x,y):
    lg,lf=_rc_grad('#F7F3EA','#DDD6C8','#FFFFFF')
    s=lg+E(x+2,y+46,34,6,'#000',0,.14)+T(f'M{x-16} {y+22} v24 M{x+18} {y+22} v24',L,10.0)+T(f'M{x-16} {y+22} v22 M{x+18} {y+22} v22','#5A463A',5.5)
    for dx,dy,r in ((-22,2,22),(2,-10,26),(26,4,22),(-8,14,22),(16,16,21)): s+=E(x+dx,y+dy,r+2.7,r+2.7,L)
    for dx,dy,r in ((-22,2,22),(2,-10,26),(26,4,22),(-8,14,22),(16,16,21)): s+=E(x+dx,y+dy,r,r,lf)
    s+=E(x+8,y-14,14,10,'#FFFFFF',0,.6)
    s+=E(x-40,y-4,18,22,'#6A5446',2.8)+E(x-58,y-14,11,6,'#6A5446',2.5)+E(x-24,y-16,11,6,'#6A5446',2.5)+E(x-40,y-24,12,8,lf,2.4)
    return s+E(x-47,y-7,3.4,4,'#fff')+E(x-33,y-7,3.4,4,'#fff')+E(x-47,y-6,2,2.4,L)+E(x-33,y-6,2,2.4,L)+E(x-48,y-7.5,.8,.8,'#fff')+E(x-34,y-7.5,.8,.8,'#fff')+T(f'M{x-45} {y+8} q5 4 10 0',L,2.1)

ROUPAS={**{k:v for k,v in ROUPAS.items() if k not in mais.ATUAIS},**roupas.BIB,**roupas.ATUAIS}
ROUPAS.update(hebreu='Túnica hebraica',armadura='Armadura de guerra',pastor='Pastor de ovelhas',sacerdote='Sacerdote',nupcial='Festa hebraica')
BIBLICAS_M=['simples','hebreu','manto','listrada','pastor','pescador','campones','viajante','apostolo','escriba','camelo','sacerdote','sumo','linho','nobre','real','rei','grego','armadura','romano','centuriao','filisteu']
BIBLICAS_F=['simples','hebreu','vestido','manto','listrada','pastor','pescador','campones','viajante','apostolo','profetisa','diaconisa','linho','nupcial','nobre','real','rainha','grego','romana','armadura','romano','filisteu','camelo','escriba']
def roupas_de(sexo): return (BIBLICAS_F if sexo=='f' else BIBLICAS_M)+list(roupas.ATUAIS_F if sexo=='f' else roupas.ATUAIS_M)
def nome_roupa(k,sexo):
    if k in roupas.ATUAIS: return (roupas.ATUAIS_F if sexo=='f' else roupas.ATUAIS_M)[k]
    return ROUPAS[k]
COBRE.add('capuz'); mais.MOVIMENTOS['continencia']='Continência'

# =============== montagem ===============
BASE=dict(sexo='m',rosto='oval',pele='morena',marcas='',olho='redondo',cilios='sem',corOlho='castanho',sobr='natural',corSob=None,nariz='natural',boca='dentes',labios='medios',
          cabelo='curto',corCab='castanho',barba='sem',corBar=None,roupa='simples',cor='linho',cor2='vinho',cabeca='nada',corCabeca=None,brincos='',oculos='',argola='',extra='nada',pulseira='',item='nada',fundo='creme',punho=None,corpo='medio',altura='medio',grisalho='',grisBarba=None,efeito='',movimento='aceno',estampa='lisa',calca='',corCalca='',saia='',corSaia='',cinto='auto',gravata='auto',corGravata='',estrabismo='',cadeira=False,fase=None,idade='adulto',corOculos='preto',lente=False,ovelha=False)
PRESETS={
 'pastor':dict(sexo='m',rosto='classico',pele='morena',olho='amendoado',corOlho='castanho',sobr='grossa',nariz='largo',boca='dentes',cabelo='careca',corCab='escuro',barba='cheia',
               roupa='hebreu',cor='linho',cor2='vinho',cabeca='pano',item='cajado',punho='#8B2318',marcas=''),
 'mulher':dict(sexo='f',rosto='suave',pele='escura',olho='grande',cilios='curtos',corOlho='escuro',sobr='arqueada',nariz='fino',boca='dentes',cabelo='tranca',corCab='preto',
               roupa='vestido',cor='petroleo',cor2='ocre',cabeca='tiara',brincos='gota',item='pergaminho',punho='#E9C35A'),
 'jovem':dict(sexo='m',rosto='oval',pele='rosada',marcas='sardas',olho='redondo',corOlho='verde',sobr='natural',nariz='natural',boca='riso',cabelo='cacheado',corCab='ruivo',
              roupa='pastor',cor='oliva',cor2='azul',extra='bolsa',item='lamparina',punho='#E2B654')}
PUNHO={'hebreu':'#8B2318','vestido':'#E9C35A','social':'#F7F5F0'}
_n=0
def figura(cfg,partes=False):
    global _n; _n+=1; uid=_n
    a={**BASE,**cfg}
    pk=PELE[a['pele']]; f=ROSTOS[a['rosto']]; fem=a['sexo']=='f'
    cor_sob=CAB[a['corSob'] or a['corCab']][0]; cor_bar=a['corBar'] or a['corCab']
    bk='sem' if fem else a['barba']
    k=a['cabeca']; corcab=a['corCabeca'] or a['cor2']
    atras_cab,frente_cab=cabelo(a['cabelo'],a['corCab'],a['sexo'])
    base_cab,claro_cab=CAB[a['corCab']]
    if k in COBRE:
        atras_cab=''
        if a['cabelo'] in ('careca','calvo') or k=='pano': frente_cab=''
        else:
            gd_c,fill_c,_=mais._cab_grad(base_cab,claro_cab,False)
            sb_c=mais._sombra_testa('M204 202 C226 164 260 152 292 150 C296 158 300 158 304 150 C340 152 376 164 396 202 C382 162 344 142 300 142 C256 142 218 162 204 202Z',.13)
            frente_cab=gd_c+sb_c+P('M198 220 C192 140 232 92 300 92 C368 92 408 140 402 220 C390 170 350 146 304 146 C300 156 296 156 292 146 C250 146 210 170 198 220Z',fill_c,2.7)+T('M228 148 Q260 132 290 138 M372 148 Q340 132 310 138',claro_cab,2.0,.72)
    elif k in ('turbante','mitra','coroa','penacho','elmo','boina','chapeu','bone') and a['cabelo'] in ('coque','black','topete','pompadour','moicano','coque_m','puffs','rabo_alto'):
        if a['cabelo'] in ('coque','coque_m','puffs','rabo_alto') or k in ('elmo','chapeu','bone'): atras_cab=''
        if k!='coroa': frente_cab=cabelo('curto',a['corCab'],a['sexo'])[1]
    atras_cab=v3.grisalhar(atras_cab,base_cab,'' if a['grisalho']=='temporas' else a['grisalho'],f'a{uid}')
    frente_cab=v3.grisalhar(frente_cab,base_cab,a['grisalho'],f'f{uid}')
    c,sb,db=PANO[a['cor']]
    punho=a['punho'] or PUNHO.get(a['roupa'],'#E2B654')
    atual=a['roupa'] in mais.ATUAIS
    if atual and not a['punho']: punho=PANO[a['cor']][1]
    if fem and a['corpo']=='musculoso': a['corpo']='forte'
    corpo,alt=a['corpo'],a['altura']; mov=a['movimento']; sent=a['cadeira']; R_=a['roupa']
    mc=roupas.MANGA_COR.get(R_)
    if mc and not (fem and R_=='romano'): c=mc; sb=v3.mix(c,'#1A0A05',.3); db=v3.mix(c,'#FFFFFF',.25)
    if R_=='camelo' and fem: c,sb,db='#8A6B4A','#66492E','#AC8C68'
    if R_=='apostolo': c,sb,db=PANO['linho']
    if R_=='romana': c,sb,db=PANO['branco']
    k_=lambda y:v3.k_de(corpo,y,fem)
    def W(x): return mais.deformar(x,corpo,alt,lambda _c,y:k_(y))
    if R_ in roupas.CURTA or R_ in ('romano','centuriao','filisteu'): manga='curta'
    elif atual or R_ in ('sumo','romana'): manga='longa'
    else: manga='media'
    curta=True if manga=='curta' else ('justa' if manga=='longa' else False)
    s=''
    if a['fundo']!='creme': s+=mais.fundo_novo(a['fundo']) if a['fundo'] in mais.FUNDOS_NOVOS else fundo_app(a['fundo'])
    s+=mais.efeito_atras(a['efeito'])
    sobe=(1100-440)*(mais.ALT[alt]-1) if not sent else (1100-440)*(mais.ALT[alt]-1)*.5-92
    idoso=a['idade']=='idoso'
    boneco=''
    if not sent: boneco+=E(300,1092+sobe,(205 if fem else (200 if R_=='pastor' else 215))*k_(1040),22,'#000',0,.14)
    atras_corpo=extra_atras(a['extra'],a['cor2'])+(cabeca_atras(k,corcab) if k not in ('pano','capuz') else '')
    fase=a['fase']
    bal=math.sin(2*math.pi*fase) if fase is not None else 0
    resp=(1-math.cos(2*math.pi*fase))/2 if fase is not None else 0
    # base de pele do colo atras da roupa (evita fresta clara entre o pescoco e qualquer gola/decote)
    boneco+=W(F('M264 424 H336 L348 444 L344 522 C322 536 278 536 256 522 L252 444Z',pk['b']))
    boneco+=W(atras_corpo)+(f'<g transform="translate(0 {12 if idoso else 0})">{atras_cab}</g>')
    vestir=W(roupa(R_,a['sexo'],pk,a['cor'],a['cor2'],uid,a)+extra(a['extra'],a['sexo'],a['cor2']))
    det=v3.trapezio(c,corpo,fem)+v3.detalhes_corpo(corpo,fem)
    dx=(k_(470)-1)*72
    padrao=corpo=='medio'
    def mover(x,m): return f'<g transform="translate({m*dx:.1f} 0)">{x}</g>' if dx else x
    def sm(P_,m): return (P_[0]+m*dx,P_[1])
    ombro=lambda m:(300+m*(72*k_(470)-10),488)
    recuo={'gordinho':20,'forte':26,'musculoso':44}.get(corpo,0)
    def parametrico(pose,m):
        E_,Wp={'aceno':((104,664),(83,556)),'haste':((424,664),(479,584)),'abraco':((470,670),(442,624)),'palma':((182,694),(165,661))}[pose]
        E2,W2=sm(E_,m),sm(Wp,m)
        if pose=='aceno': E2=(E2[0]-m*recuo*.6,E2[1]); W2=(W2[0]-m*recuo,W2[1])
        return v3.braco(ombro(m),E2,W2,corpo,fem,pk,c,sb,manga,punho)
    def girar(x,cx,cy,g): return f'<g transform="rotate({g:.1f} {cx:.0f} {cy:.0f})">{x}</g>' if g else x
    def acenar():
        original=R_=='hebreu' and not fem
        inteiro=aceno(pk,c,None if original else sb,punho,1.04 if (original and padrao) else 1.02,0,curta)
        i=inteiro.index('<g transform="translate(83 560)')
        arm,mao=inteiro[:i],inteiro[i:]
        if a['pulseira']:
            ps=_pulseira_local(a['pulseira'])
            mao=mao[:-4]+f'<g transform="translate(0 12)">{ps}</g></g>'
        if not padrao: return parametrico('aceno',-1)+girar(mover(f'<g transform="translate({recuo} 0)">{mao}</g>',-1),83-dx+recuo,560,bal*13)
        return girar(arm+mao,106,664,bal*7)
    def solto(m,colo=False):
        S=ombro(m)
        if colo: E_,Wp=(300+m*(112*k_(600)),628),(300+m*58,700); ang=m*48+m*bal*1.8
        else:
            folga=max(0,72*k_(600)-72)
            E_,Wp=(300+m*(118+folga*.9+dx*.4)+m*bal*1.6,604-resp*1.8),(300+m*(126+folga*1.1+dx*.3)+m*bal*3.0,700-resp*2.2); ang=-m*4+m*bal*2.4
        ps=_pulseira_pos(a['pulseira'],Wp[0],Wp[1]-4,ang) if m<0 else ''
        return v3.braco(S,E_,Wp,corpo,fem,pk,c,sb,manga,punho)+v3.mao_solta(Wp[0],Wp[1]+4,pk,m,1.35 if fem else 1.5,ang)+ps
    def braco_coracao(m):
        S=ombro(m)
        folga=max(0,72*k_(590)-72)
        dy_c=-2.8*resp
        E_=(300+m*(118+folga*.8+dx*.35),618+dy_c*.5)
        W_=(300-6*m,548+dy_c)
        ps=_pulseira_pos(a['pulseira'],W_[0]+4*m,W_[1]+8,58 if m<0 else -58)
        return v3.braco(S,E_,W_,corpo,fem,pk,c,sb,manga,punho,m)+mao_coracao(W_[0]-4*m,W_[1]-18,pk,m,1.12 if fem else 1.2)+ps
    item='nada' if mov in ('bencao','atras','oracao','louvor') else a['item']
    lado_sauda=1 if (mov=='continencia' and item!='nada' and POSE.get(item)=='palma') else -1
    def saudar():
        m=lado_sauda; dy=(12 if a['idade']=='idoso' else 0)-1.8*resp
        arm,W_=v3.braco_sauda(m,dx,dy,corpo,fem,pk,c,sb,manga,punho)
        return arm+f'<g transform="translate({W_[0]} {W_[1]-4}) scale({-m} 1) rotate(-34) scale({1.0 if fem else 1.12})">{mao_reta(pk)}</g>'
    tras=''; frente=''
    if mov=='atras' and sent: frente=solto(-1,True)+solto(1,True)
    elif mov=='atras':
        g=mais.GROSSO[corpo]
        if manga=='curta':
            d_b='M246 436 C206 458 176 520 166 600 C162 640 182 668 214 662 L262 630 L256 490Z'
            d_m='M246 436 C214 452 190 488 178 534 L240 554 C248 524 252 496 256 476Z'
            uma=engrossar(d_b,pk['b'],g*.5,4)+F('M172 606 C174 646 192 662 214 652 L240 634 C214 644 188 634 172 606Z',pk['s'],.6)+engrossar(d_m,c,g)+T('M179 534 L239 553',L,3,.45)
        else:
            d='M246 436 C206 458 176 526 164 608 C160 650 182 678 216 666 L262 632 L256 496Z'
            uma=engrossar(d,c,g)+F('M172 620 C174 658 194 670 218 656 L242 638 C216 650 188 646 172 620Z',sb)
        ambos=W(uma)+W(espelho(uma))
        tras=f'<g transform="translate(0 {-2.2*resp:.2f})">{ambos}</g>' if resp else ambos
    elif mov=='bencao': frente=acenar()+espelho(acenar())
    elif mov=='louvor':
        f1=max(0,72*k_(560)-72)
        sway=bal*4.5; lift=-6.0*resp
        for m in (-1,1):
            E_=(300+m*(150+f1*.85),516+lift*.45)
            W_=(300+m*(168+f1*.65)+sway*.55,392+lift)
            ang=-m*8+sway*.9
            frente+=v3.braco(ombro(m),E_,W_,corpo,fem,pk,c,sb,manga,punho,m)+mao_louvor(W_[0],W_[1]+2,pk,m,1.08 if fem else 1.16,ang)+(_pulseira_pos(a['pulseira'],W_[0]+math.sin(math.radians(ang))*6,W_[1]+5,ang) if m<0 else '')
    elif mov=='oracao':
        f1=max(0,72*k_(580)-72)
        dy_or=-5.5*resp
        E_L=(300-(110+f1*.9),614+dy_or*.45); E_R=(300+(110+f1*.9),614+dy_or*.45)
        W_L=(282,574+dy_or); W_R=(318,574+dy_or)
        frente=v3.braco(ombro(-1),E_L,W_L,corpo,fem,pk,c,sb,manga,punho,-1)+v3.braco(ombro(1),E_R,W_R,corpo,fem,pk,c,sb,manga,punho,1)+mao_oracao(pk,1.04 if fem else 1.12,dy_or)+_pulseira_pos(a['pulseira'],272,580+dy_or,66)
    elif mov=='coracao_mao':
        if item=='nada': frente=braco_coracao(-1)+solto(1,sent)
        else:
            atras,br=braco_item(item,pk,c,sb,db,punho,0,curta,fase)
            pose=POSE[item]; m=-1 if pose=='palma' else 1
            if not padrao:
                if pose=='haste':
                    i=br.index('<g transform="translate(489 558)'); br=parametrico('haste',1)+mover(br[i:],1)
                elif pose=='abraco':
                    mao=mao_abraco(pk,punho if curta is not True else 'none'); i=br.index(mao)
                    br=parametrico('abraco',1)+mover(br[:i],1)+mover(mao,1)
                else:
                    base_=manga_palma(c,sb,db,0,pk,curta)
                    br=parametrico('palma',-1)+mover(br[len(base_):],-1)
                atras=mover(atras,m)
            frente=atras+braco_coracao(-m)+br
    elif mov=='continencia':
        if item=='nada': frente=solto(1,sent)
        else:
            atras,br=braco_item(item,pk,c,sb,db,punho,0,curta,fase)
            pose=POSE[item]
            if not padrao:
                if pose=='haste':
                    i=br.index('<g transform="translate(489 558)'); br=parametrico('haste',1)+mover(br[i:],1)
                elif pose=='abraco':
                    mao=mao_abraco(pk,punho if curta is not True else 'none'); i=br.index(mao)
                    br=parametrico('abraco',1)+mover(br[:i],1)+mover(mao,1)
                else:
                    base_=manga_palma(c,sb,db,0,pk,curta)
                    br=parametrico('palma',-1)+mover(br[len(base_):],-1)
                atras=mover(atras,-1 if pose=='palma' else 1)
            frente=atras+br
    elif item=='nada': frente=acenar()+solto(1,sent)
    else:
        atras,br=braco_item(item,pk,c,sb,db,punho,0,curta,fase)
        pose=POSE[item]; m=-1 if pose=='palma' else 1
        if not padrao:
            if pose=='haste':
                i=br.index('<g transform="translate(489 558)'); br=parametrico('haste',1)+mover(br[i:],1)
            elif pose=='abraco':
                mao=mao_abraco(pk,punho if curta is not True else 'none'); i=br.index(mao)
                br=parametrico('abraco',1)+mover(br[:i],1)+mover(mao,1)
            else:
                base_=manga_palma(c,sb,db,0,pk,curta)
                br=parametrico('palma',-1)+mover(br[len(base_):],-1)
            atras=mover(atras,m)
        lado=atras+(espelho(acenar()) if m<0 else acenar())+br
        if sent and pose=='haste':
            lado=f'<clipPath id="hs{uid}"><rect x="-200" y="-300" width="1000" height="{1390+sobe:.0f}"/></clipPath><g clip-path="url(#hs{uid})">{lado}</g>'
        frente=lado
    if sent:
        vestir=f'<clipPath id="se{uid}"><rect x="-200" y="-200" width="1000" height="928"/></clipPath><g clip-path="url(#se{uid})">{vestir}</g>'
        boneco+=tras+vestir+det+colo_sentado(a,pk,corpo,fem,sobe)+frente
    else:
        boneco+=tras+vestir+det+frente
    # cabeca
    h=''
    if k in ('pano','capuz'): h+=cabeca_atras(k,corcab)
    if k=='chapeu': h+=P('M140 144 C196 112 404 112 460 144 C410 132 190 132 140 144Z',PANO[corcab][1],4)
    # pescoco afinado sem linha horizontal cortando golas, com sombra do queixo, tendoes e fosseta esternal
    pesc=F('M267 342 C267 378 265 404 261 424 C282 448 318 448 339 424 C335 404 333 378 333 342Z',pk['b'])
    pesc+=F('M265 370 C285 402 315 402 335 370 L335 401 C315 422 285 422 265 401Z',pk['s']) if a['rosto']=='classico' else F('M265 366 C285 399 315 399 335 366 L335 396 C315 418 285 418 265 396Z',pk['s'])
    pesc+=T('M267 342 C267 378 265 404 261 424 M333 342 C333 378 335 404 339 424',L,4)
    pesc+=T('M282 374 C280 398 276 414 270 426 M318 374 C320 398 324 414 330 426',pk['l'],2.5,.28)+T('M291 425 Q300 431 309 425',pk['s'],2.2,.42)
    nk=v3.PESCOCO[corpo]/v3.CABECA_SX[corpo]
    h+=f'<g transform="translate(300 0) scale({nk} 1) translate(-300 0)">{pesc}</g>' if nk!=1 else pesc
    ox,oy,rx,ry=f['orelha']
    # orelhas anatomicas (helice superior larga, lobulo afinado alinhado ao brinco, concha sombreada e anti-helice)
    def _orelha(cx,m):
        # m=-1 esquerda da tela, +1 direita
        d=(f'M{cx-m*rx*.18:.1f} {oy-ry*.96:.1f} C{cx+m*rx*.82:.1f} {oy-ry*1.04:.1f} {cx+m*rx*1.04:.1f} {oy-ry*.28:.1f} {cx+m*rx*.86:.1f} {oy+ry*.36:.1f} '
           f'C{cx+m*rx*.72:.1f} {oy+ry*.92:.1f} {cx+m*rx*.20:.1f} {oy+ry*1.04:.1f} {cx-m*rx*.22:.1f} {oy+ry*.72:.1f}Z')
        dc=(f'M{cx+m*rx*.05:.1f} {oy-ry*.62:.1f} C{cx+m*rx*.66:.1f} {oy-ry*.58:.1f} {cx+m*rx*.68:.1f} {oy+ry*.36:.1f} {cx+m*rx*.10:.1f} {oy+ry*.56:.1f} '
            f'C{cx+m*rx*.28:.1f} {oy+ry*.16:.1f} {cx+m*rx*.24:.1f} {oy-ry*.22:.1f} {cx+m*rx*.05:.1f} {oy-ry*.62:.1f}Z')
        return (P(d,pk['b'],4)+F(dc,pk['s'],.34)
                +T(f'M{cx+m*rx*.32:.1f} {oy-ry*.48:.1f} C{cx+m*rx*.64:.1f} {oy-ry*.14:.1f} {cx+m*rx*.52:.1f} {oy+ry*.38:.1f} {cx+m*rx*.16:.1f} {oy+ry*.46:.1f}',pk['s'],2.3,.68)
                +T(f'M{cx+m*rx*.14:.1f} {oy-ry*.80:.1f} Q{cx+m*rx*.76:.1f} {oy-ry*.68:.1f} {cx+m*rx*.80:.1f} {oy-ry*.12:.1f}',pk['l'],2.2,.44))
    h+=_orelha(ox,-1)+_orelha(600-ox,1)+P(f['d'],pk['b'],4.5)
    # iluminacao facial suave + leve brilho de contorno no queixo
    bx,by,brx,bry=f['brilho']
    rxx,ryy,op=f['rubor']
    if a['idade']=='jovem': op=min(.65,op*1.65); ryy+=6
    h+=(f'<radialGradient id="fl{uid}"><stop offset="0" stop-color="{pk["l"]}" stop-opacity=".46"/><stop offset=".6" stop-color="{pk["l"]}" stop-opacity=".18"/><stop offset="1" stop-color="{pk["l"]}" stop-opacity="0"/></radialGradient>'
        f'<radialGradient id="fr{uid}"><stop offset="0" stop-color="{pk["rubor"]}" stop-opacity="{op:.2f}"/><stop offset="1" stop-color="{pk["rubor"]}" stop-opacity="0"/></radialGradient>')
    h+=F(f['sombra'],pk['s'],f['op'])+E(bx,by,brx,bry,f'url(#fl{uid})',0,1)+E(300,f['queixo']-13,24,6.5,pk['l'],0,.19)
    bar,bigode=barba(bk,cor_bar,f)
    barbudo=bk in ('cheia','longa','curta','bigode')
    gb=a['grisalho'] if a['grisBarba'] is None else a['grisBarba']
    bar=v3.grisalhar(bar,CAB[cor_bar][0],gb,f'b{uid}',((218,300),(382,300)),70,True)
    bigode=v3.grisalhar(bigode,CAB[cor_bar][0],'' if gb=='temporas' else gb,f'm{uid}',barba=True)
    boc=boca(a['boca'],a['labios'],pk,fem,barbudo,bk)
    if a['idade']=='jovem': boc=f'<g transform="translate(300 322) scale(.9) translate(-300 -326)">{boc}</g>'
    if bk=='rala': bar=f'<clipPath id="r{uid}"><path d="{f["d"]}"/></clipPath><g clip-path="url(#r{uid})">{bar}</g>'
    h+=bar+(boc+bigode if bk=='cheia' and a['boca']=='dentes' else bigode+boc)
    nome,rx,ry,iris,ey,ex,forma,dobra=OLHOS[a['olho']]
    if a['idade']=='jovem': rx,ry,iris,ey=rx*1.17,ry*1.2,iris*1.2,ey+6
    pisca=a['fase'] is not None and .46<a['fase']<.56
    h+=''.join(olho(x,ey,rx,ry,iris,OLHO_COR[a['corOlho']],pk,forma,m,a['cilios'],uid,v3.desvio(a['estrabismo'],m,iris or 10),pisca) for x,m in ((ex,-1),(600-ex,1)))
    if dobra:
        for x,m in ((ex,-1),(600-ex,1)): h+=T(f'M{x-rx*.9} {ey-ry*.95+(-4*m if forma=="p" else 0)} C{x-rx*.4} {ey-ry-9} {x+rx*.4} {ey-ry-9} {x+rx*.9} {ey-ry*.95+(4*m if forma=="p" else 0)}',pk['s'],3,.75)
    nz=nariz(a['nariz'],pk)
    if a['idade']=='jovem': nz=f'<g transform="translate(300 282) scale(.74) translate(-300 -276)">{nz}</g>'
    h+=sobrancelha(a['sobr'],cor_sob)+nz
    if a['argola']:
        x={'largo':281,'redondo':284}.get(a['nariz'],289)
        h+=f'<circle cx="{x}" cy="297" r="7.2" fill="none" stroke="{L}" stroke-width="4.2"/><circle cx="{x}" cy="297" r="7.2" fill="none" stroke="#E9C35A" stroke-width="2.2"/>'+E(x-2.4,292.6,1.6,1.6,'#FFF8D0',0,.9)
    rw=24 if rxx==236 and a['rosto']=='classico' else 22
    h+=E(rxx,ryy,rw,13,f'url(#fr{uid})',0,1)+E(600-rxx,ryy,rw,13,f'url(#fr{uid})',0,1)
    h+=marcas(a['marcas'],pk)
    if k=='tiara' and a['cabelo']=='tranca':
        cap=v3.grisalhar(calota(*CAB[a['corCab']]),base_cab,a['grisalho'],f't{uid}'); h+=cap+cabeca_frente(k,corcab,a['cor2'])+v3.grisalhar(tranca(*CAB[a['corCab']]),base_cab,'' if a['grisalho']=='temporas' else a['grisalho'],f'u{uid}')
    else: h+=frente_cab+cabeca_frente(k,corcab,a['cor2'])
    if a['idade']=='idoso': h+=v3.rugas(pk,f['queixo'])
    h+=v3.oculos(a['oculos'],a['corOculos'],a['lente'],ex,ey)
    if k not in COBRE: h+=brincos(a['brincos'],f)
    hx=v3.CABECA_SX[corpo]; hy=1.02
    if a['idade']=='jovem': hx*=1.13; hy*=1.035
    if corpo=='gordinho' and bk in ('sem','bigode','bigode_fino','rala','costeletas'): h+=T(f'M264 {f["queixo"]+12} Q300 {f["queixo"]+32} 336 {f["queixo"]+12}',L,3,.45)
    htilt=0; hbob=0
    if fase is not None:
        if mov=='oracao': htilt=2.5*resp; hbob=2.2*resp
        elif mov=='louvor': htilt=-2.2*bal; hbob=-2.4*resp
        elif mov=='coracao_mao': htilt=2.2*resp; hbob=1.2*resp
        elif mov=='alegria': htilt=3.0*bal; hbob=-1.8*abs(bal)
        elif mov=='continencia': hbob=-1.0*resp
        else: htilt=1.8*bal; hbob=-1.6*resp
    h_anim=f'<g transform="translate(0 {hbob:.2f}) rotate({htilt:.2f} 300 380)">{h}</g>' if (htilt or hbob) else h
    boneco+=f'<g transform="translate(300 {432 if idoso else 420}) scale({1.02*hx:.3f} {hy:.3f}) translate(-300 -420)">{h_anim}</g>'
    if mov=='continencia':
        sd=saudar()
        boneco+=(f'<g transform="translate(0 {hbob:.2f})">{sd}</g>' if hbob else sd)
    if a['idade']=='jovem' and not sent:
        boneco=f'<g transform="translate(300 1092) scale(.92 .91) translate(-300 -1092)">{boneco}</g>'
    pulo=-46 if mov=='alegria' else 0
    if pulo: boneco=boneco.replace('opacity="0.14"','opacity="0.07"')
    if fase is not None:
        if mov=='alegria': pulo=-46*abs(math.sin(2*math.pi*fase))
        else: pulo=-4*(1-math.cos(2*math.pi*fase))/2
    if fase is not None and mov=='alegria' and not sent:
        sombra_chao=re.search(r'<ellipse[^>]*opacity="0.07"[^>]*/>',boneco)
        if sombra_chao:
            boneco=boneco.replace(sombra_chao.group(0),'')
            s+=f'<g transform="translate(0 {-sobe:.1f})">{sombra_chao.group(0)}</g>'
    if sobe or pulo: boneco=f'<g transform="translate(0 {pulo-sobe:.1f})">{boneco}</g>'
    ef=mais.efeito(a['efeito'],fase)
    if sent: s+=v3.cadeira_atras()
    s+=boneco
    if a['ovelha']: s+=f'<g transform="translate({118 if sent else 116} 1038) scale(1.4)">{ovelha(0,0)}</g>'
    s+=ef
    if mov=='alegria':
        arcos=T('M70 1030 q-26 26 -6 60 M530 1030 q26 26 6 60 M110 1064 q-10 14 0 30 M490 1064 q10 14 0 30','#C29B52',9,(.55+.45*abs(bal)) if fase is not None else 1)
        s+=(f'<g transform="translate(0 {-6*abs(bal):.1f})">{arcos}</g>' if fase is not None else arcos)
    return s

def fundo_app(k):
    f=FUNDOS[k].replace('<rect x="-90" width="480" height="420"','<rect x="-90" y="-40" width="480" height="460"')
    if k=='templo':
        for x,n in ((6,56),(12,62),(28,78),(-2,48),(256,206),(262,212),(278,228),(248,198)): f=f.replace(f'<rect x="{x}" y="',f'<rect x="{n}" y="')
    return f.replace('cx="262" cy="70" r="24"','cx="214" cy="70" r="22"').replace('cx="62" cy="64" r="22"','cx="96" cy="66" r="20"').replace('cx="72" cy="56" r="20"','cx="105" cy="59" r="18"')
def colo_sentado(a,pk,corpo,fem,sobe):
    """colo, pernas, pes e partes da frente da cadeira (coordenadas compensam o deslocamento do tronco)"""
    R_=a['roupa']; atual=R_ in roupas.ATUAIS
    if not fem and atual:
        cc=PANO[a['corCalca']] if a['corCalca'] else (PANO[a['cor']] if R_ in ('social','terno_slim','terno_classico') else (PANO['jeans'] if R_ in ('camiseta','jaqueta') or a['calca']=='jeans' else PANO[a['cor2']]))
        s=v3.colo_calca(cc[0],cc[1],corpo)+v3.sapatos_sentado('calca','#F1EEE8' if R_=='camiseta' else '#201512',pk,corpo)
    else:
        if atual:
            vest=R_.startswith('vestido') or R_ in ('social','blazer')
            cs=PANO[a['corSaia']] if a['corSaia'] else (PANO[a['cor']] if vest else PANO['jeans' if R_ in ('polo','camiseta') else a['cor2']])
            longa=R_ in ('vestido_longo','vestido_social','sueter','jaqueta') or a['saia']=='longa'; barra=cs[1]
        else:
            cs=PANO[a['cor']]; longa=True; barra='#E2B654'
            if R_ in roupas.MANGA_COR and not fem: cor=roupas.MANGA_COR[R_]; cs=(cor,v3.mix(cor,'#1A0A05',.3),v3.mix(cor,'#FFFFFF',.25))
        s=v3.colo_saia(cs[0],cs[1],cs[2],barra,pk,corpo,longa)+v3.sapatos_sentado('saia' if atual else 'sandalia','#3A1C14',pk,corpo)
    return f'<g transform="translate(0 {sobe:.1f})">{v3.pousa_pes()}{s}{v3.apoios()}</g>'
VB=(10,20,580,1100)
def avatar(cfg,vb=None,w=None,h=None):
    vb=vb or VB; w=w or vb[2]; h=h or vb[3]
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb[0]} {vb[1]} {vb[2]} {vb[3]}" width="{w}" height="{h}">{figura(cfg)}</svg>'

def foto(html,saida,w,h=900,fundo='linear-gradient(#FBF4E4,#E7D4A8)'):
    from playwright.sync_api import sync_playwright
    tmp=os.path.join(AQUI,'m.html')
    open(tmp,'w').write(f'<meta charset="utf-8"><body style="margin:0;background:{fundo};width:{w}px">{html}</body>')
    with sync_playwright() as p:
        b=p.chromium.launch(); g=b.new_page(viewport={'width':w,'height':h}); g.goto('file://'+tmp); g.screenshot(path=os.path.join(AQUI,saida),full_page=True); b.close()
    os.remove(tmp)
