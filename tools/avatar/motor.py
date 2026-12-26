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
      'dourada':_pk('#DDA474','#BC7F52','#F0C296','#D96A55','#A95444'),
      'morena':_pk('#C98A5E','#A9663F','#E2AC80','#D9655A','#9A4A3A'),
      'escura':_pk('#8E5537','#6E3D26','#A96E4C','#B4463C','#8C3B36'),
      'negra':_pk('#6B3F2A','#4F2A1B','#8A5840','#9E3B34','#7E332F')}
NOME_PELE={'clara':'Clara','rosada':'Rosada','dourada':'Dourada','morena':'Morena','escura':'Morena escura','negra':'Negra'}
# (base, brilho)
CAB={'escuro':('#2E1A10','#573420'),'preto':('#22140F','#4A2E24'),'castanho':('#4A2A17','#754628'),'ruivo':('#8A3D1C','#B8602E'),
     'loiro':('#B98232','#E4B660'),'grisalho':('#8E8984','#BDB8B2'),'branco':('#D9D5CE','#F6F3EE')}
NOME_CAB={'escuro':'Castanho escuro','preto':'Preto','castanho':'Castanho','ruivo':'Ruivo','loiro':'Loiro','grisalho':'Grisalho','branco':'Branco'}
OLHO_COR={'preto':'#1F120C','ambar':'#B5741C','escuro':'#3E2210','castanho':'#5A3216','mel':'#9A6B24','verde':'#4F6B32','azul':'#3E6FA8','cinza':'#6E7C8A'}
# (base, sombra, dobra)
PANO={'linho':('#EBDDBB','#CDB98F','#BFA878'),'vinho':('#8B2318','#5E140E','#B04A3A'),
      'petroleo':('#1F6468','#154A4F','#3F8688'),'oliva':('#64793A','#4B5C29','#88A055'),
      'azul':('#2F4A7A','#20355C','#4C6A9E'),'purpura':('#5E3478','#43235A','#80549A'),
      'ocre':('#C4762C','#9C571B','#DC9A50'),'terra':('#8A4A2C','#63321D','#A86A48'),'branco':('#F4EFE4','#D8CEB8','#C6BA9E')}
PANO.update({'preto':('#2A2A30','#17171B','#55555F'),'cinza':('#6E7178','#515359','#92969E'),'marinho':('#1F2F52','#131E36','#3C5080'),'rosa':('#C86A80','#A34F64','#E08FA2'),'bege':('#C9A87A','#A8875A','#E0C49A'),'jeans':('#3F6690','#2D4C6E','#6289B4')})
NOME_PANO={'preto':'Preto','cinza':'Cinza','marinho':'Marinho','rosa':'Rosa','bege':'Bege','jeans':'Jeans','linho':'Linho','vinho':'Vinho','petroleo':'Verde-azul','oliva':'Oliva','azul':'Azul','purpura':'Púrpura','ocre':'Ocre','terra':'Terra','branco':'Branco'}

# =============== rostos (6) ===============
# cranio igual em todos (o cabelo serve em qualquer um); muda bochecha e queixo
ROSTOS={
 'classico':dict(nome='Clássico',d='M204 195 C206 120 252 105 300 105 C348 105 394 120 396 195 C400 250 394 305 368 348 C348 378 325 390 300 390 C275 390 252 378 232 348 C206 305 200 250 204 195Z',
     orelha=(204,252,17,28),sombra='M370 170 C392 220 390 300 355 350 C385 320 398 270 396 205Z',op=.75,brilho=(268,170,42,22),rubor=(236,285,.28),sx=1.0,queixo=390),
 'suave':dict(nome='Suave',d='M208 200 C208 128 254 108 300 108 C346 108 392 128 392 200 C394 262 382 308 352 344 C334 366 318 378 300 378 C282 378 266 366 248 344 C218 308 206 262 208 200Z',
     orelha=(207,254,16,27),sombra='M372 185 C388 240 376 306 340 352 C368 330 386 290 388 240Z',op=.7,brilho=(272,166,40,20),rubor=(237,288,.26),sx=.95,queixo=378),
 'oval':dict(nome='Oval',d='M206 198 C207 126 253 106 300 106 C347 106 393 126 394 198 C396 258 390 306 364 342 C346 368 324 384 300 384 C276 384 254 368 236 342 C210 306 204 258 206 198Z',
     orelha=(207,254,16,27),sombra='M372 185 C388 240 376 306 340 352 C368 330 386 290 388 240Z',op=.7,brilho=(272,166,40,20),rubor=(237,288,.26),sx=.97,queixo=384),
 'redondo':dict(nome='Redondo',d='M204 205 C205 128 252 106 300 106 C348 106 395 128 396 205 C402 260 396 312 370 342 C350 366 326 376 300 376 C274 376 250 366 230 342 C204 312 198 260 204 205Z',
     orelha=(204,254,16,27),sombra='M376 190 C394 250 382 312 344 348 C374 330 392 288 392 235Z',op=.7,brilho=(270,166,42,21),rubor=(235,290,.3),sx=1.03,queixo=376),
 'quadrado':dict(nome='Quadrado',d='M205 195 C206 122 252 105 300 105 C348 105 394 122 395 195 C398 250 398 300 386 338 C368 366 340 384 300 384 C260 384 232 366 214 338 C202 300 202 250 205 195Z',
     orelha=(204,252,16,27),sombra='M374 185 C390 240 392 300 376 340 C362 358 350 364 340 370 C372 362 390 336 392 300Z',op=.7,brilho=(270,166,42,21),rubor=(236,286,.24),sx=1.04,queixo=384),
 'coracao':dict(nome='Coração',d='M204 195 C206 120 252 105 300 105 C348 105 394 120 396 195 C398 248 386 292 356 332 C336 362 318 388 300 388 C282 388 264 362 244 332 C214 292 202 248 204 195Z',
     orelha=(206,250,16,27),sombra='M372 180 C392 232 378 296 336 350 C366 322 390 280 392 232Z',op=.7,brilho=(270,166,42,21),rubor=(238,284,.3),sx=.94,queixo=386)}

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
    if fechado: return T(f'M{cx-rx} {cy+2} Q{cx} {cy+ry*.7} {cx+rx} {cy+2}',L,6)
    if forma=='f':
        s=T(f'M{cx-rx} {cy+6} C{cx-rx*.5} {cy-ry} {cx+rx*.5} {cy-ry} {cx+rx} {cy+6}',L,7)
        if cilios!='sem': s+=T(f'M{cx+lado*rx} {cy+4} q{lado*8} -1 {lado*11} -8',L,3.5)
        return s
    ye=cy+2; yd=cy
    if forma=='p': ye,yd=(cy-6,cy+5) if lado<0 else (cy+5,cy-6)
    if forma=='s': ye,yd=(cy+8,cy+1) if lado<0 else (cy+1,cy+8)
    top=ry if forma!='m' else ry*.62
    cima=f'C{p(cx-rx*.55,cy-top)} {p(cx+rx*.55,cy-top)} {p(cx+rx,yd)}'
    d=f'M{p(cx-rx,ye)} {cima} C{p(cx+rx*.5,cy+ry*.8)} {p(cx-rx*.5,cy+ry*.8)} {p(cx-rx,ye)}Z'
    cl=f'o{uid}{int(cx)}'
    s=f'<clipPath id="{cl}"><path d="{d}"/></clipPath>'+F(d,'#FFF8EF')
    ix=cx+dv
    s+=f'<g clip-path="url(#{cl})">'+E(ix,cy-1,iris,iris*1.05,cor)+E(ix,cy-1,iris*.52,iris*.55,'#140A05')+E(ix-iris*.35,cy-iris*.45,iris*.3,iris*.3,'#fff')+E(ix+iris*.35,cy+iris*.3,iris*.14,iris*.14,'#fff')+F(f'M{cx-rx} {cy-ry} h{2*rx} v{ry*.55} q{-rx} {ry*.25} {-2*rx} 0z','#000',.16)+'</g>'
    s+=T(f'M{p(cx-rx-2,ye)} C{p(cx-rx*.55,cy-top-2)} {p(cx+rx*.55,cy-top-2)} {p(cx+rx+2,yd)}',L,6)
    if cilios!='sem':
        x=cx+lado*(rx+1); y=ye if lado<0 else yd
        s+=T(f'M{x} {y} q{lado*7} -3 {lado*10} -10 M{x-lado*5} {y-6} q{lado*5} -4 {lado*6} -11',L,3.5)
        if cilios=='volumosos': s+=T(f'M{x-lado*6} {y-7} q{lado*7} -6 {lado*10} -14 M{x-lado*13} {y-12} q{lado*5} -8 {lado*6} -16 M{x-lado*22} {cy-top*.76} q{lado*3} -8 {lado*3} -15 M{x-lado*32} {cy-top*.78} q0 -7 {lado*-1} -12 M{x} {y} q{lado*9} -2 {lado*14} -7',L,4)
        if cilios=='longos': s+=T(f'M{x-lado*12} {y-11} q{lado*4} -6 {lado*4} -13 M{x-lado*22} {cy-top*.74} q{lado*2} -6 {lado*1} -12 M{x+lado*1} {y+4} q{lado*7} 0 {lado*12} -4',L,3.5)
    s+=T(f'M{cx-rx*.6} {cy+ry*.66} C{cx-rx*.2} {cy+ry*.85} {cx+rx*.3} {cy+ry*.85} {cx+rx*.7} {cy+ry*.55}',pk['s'],2.5)
    return s

SOBR={'natural':'Natural','fina':'Fina','grossa':'Grossa','arqueada':'Arqueada','reta':'Reta','firme':'Firme',**mais.SOBR_NOVAS}
def _par(d_esq,fn):
    return d_esq and fn(d_esq)+f'<g transform="translate(600 0) scale(-1 1)">{fn(d_esq)}</g>'
def sobrancelha(k,c):
    if k in mais.SOBR_NOVAS: return mais.sobr_nova(k,c)
    if k=='grossa':  # a do pastor
        y=203
        return P(f'M222 {y+6} C240 {y-12} 270 {y-10} 286 {y+2} C270 {y} 245 {y-1} 222 {y+6}Z',c,4)+P(f'M378 {y+6} C360 {y-12} 330 {y-10} 314 {y+2} C330 {y} 355 {y-1} 378 {y+6}Z',c,4)
    if k=='natural': return P('M227 208 C243 195 268 196 285 204 C268 203 246 204 227 208Z',c,3.5)+P('M373 208 C357 195 332 196 315 204 C332 203 354 204 373 208Z',c,3.5)
    if k=='arqueada': return T('M229 205 C245 193 268 192 284 201',c,6)+T('M371 205 C355 193 332 192 316 201',c,6)
    if k=='fina': return T('M231 206 C246 197 266 196 282 202',c,3.6)+T('M369 206 C354 197 334 196 318 202',c,3.6)
    if k=='reta': return T('M229 203 C248 201 266 201 284 203',c,8)+T('M371 203 C352 201 334 201 316 203',c,8)
    return T('M229 198 C248 197 268 201 284 209',c,8)+T('M371 198 C352 197 332 201 316 209',c,8)  # firme

NARIZ={'natural':'Natural','fino':'Fino','largo':'Largo','aquilino':'Aquilino','arrebitado':'Arrebitado','redondo':'Redondo',**mais.NARIZ_NOVOS}
def nariz(k,pk):
    n=v3.nariz(k,pk)
    if n: return n
    s=pk['s']
    if k in mais.NARIZ_NOVOS: return mais.nariz_novo(k,pk)
    if k=='fino': return T('M300 262 C298 278 290 286 292 292 C297 297 304 297 309 292',s,3.8)
    if k=='largo': return T('M297 232 C296 260 284 276 281 287 C286 298 295 293 300 297 C305 293 314 298 319 287',s,4)+E(299,276,7,9,pk['l'],0,.8)
    if k=='aquilino': return T('M296 240 C300 256 314 270 312 284 C310 295 301 298 289 295',s,4)
    if k=='arrebitado': return T('M296 264 C295 276 285 280 286 288 C291 291 296 289 300 286 C304 289 310 291 315 287',s,3.8)+E(298,278,6,5,pk['l'],0,.9)
    if k=='redondo': return T('M290 278 C280 284 282 296 292 296 C297 300 305 300 309 296 C320 296 321 284 311 278',s,4)+E(297,283,7,6,pk['l'],0,.85)
    return T('M300 250 C299 272 289 286 290 292 C296 299 306 299 312 292',s,4)

BOCA={'serena':'Serena','sorriso':'Sorrindo','dentes':'Com dentes','riso':'Gargalhada','serio':'Séria','surpresa':'Surpresa',**mais.BOCA_NOVA}
LABIOS={'finos':('Finos',.55),'medios':('Médios',1),'carnudos':('Carnudos',1.55)}
def boca(k,lab,pk,fem,barbudo):
    if not (lab=='medios' and k in ('dentes','riso')):   # os dois desenhos aprovados ficam iguais
        return f'<g transform="translate(0 {14 if barbudo else 0})">'+v3.boca(k,lab,pk,fem)+'</g>'
    # com barba cheia a boca fica mais baixa, abaixo do bigode (desenho do pastor)
    m=1; cor=pk['labio']; dy=14 if barbudo else 0
    g=f'<g transform="translate(0 {dy})">'
    if k in mais.BOCA_NOVA: return g+mais.boca_nova(k,m,cor,pk)+'</g>'
    if k=='dentes':
        if barbudo:
            s=P('M268 336 C285 328 315 328 332 336 C322 362 278 362 268 336Z','#6E2A20',3.5)+F('M275 336 C290 333 310 333 325 336 L320 343 C305 340 295 340 280 343Z','#FFF6EA')+E(300,353,14,6,'#C4625A')
            return s
        s=P('M270 320 C286 326 314 326 330 320 C322 352 278 352 270 320Z','#5E1F1C',3)+F('M277 324 C290 328 310 328 323 324 L319 332 C305 336 295 336 281 332Z','#FFF6EA')
        if fem or lab!='medios':
            u=8*m
            s+=F(f'M270 320 C280 {320-u} 292 {320-u+1} 300 {320-u+5} C308 {320-u+1} 320 {320-u} 330 320 C314 {320+6*m} 286 {320+6*m} 270 320Z',cor)+F(f'M284 342 C292 {342-5*m} 308 {342-5*m} 316 342 C308 {342+7*m} 292 {342+7*m} 284 342Z',cor)
        return s
    if k=='riso':
        s=P('M262 318 C282 326 318 326 338 318 C330 362 270 362 262 318Z','#6E2A20',3.5)+F('M269 323 C285 328 315 328 331 323 L326 333 C308 337 292 337 274 333Z','#FFF6EA')+F('M282 347 C292 340 308 340 318 347 C308 354 292 354 282 347Z','#C4625A')
        if fem: s+=F('M262 318 C276 310 292 310 300 314 C308 310 324 310 338 318 C318 326 282 326 262 318Z',cor)
        return g+s+'</g>'
    if k=='surpresa':
        return g+E(300,332,15,17,cor,3)+E(300,332,8,10,'#5E1F1C')+'</g>'
    ys=326 if k!='serio' else 330
    fim={'serena':(276,324),'sorriso':(266,318),'serio':(278,330)}[k]
    x0,y0=fim; x1=600-x0; baixo={'serena':ys+12,'sorriso':ys+24,'serio':330}[k]
    meio={'serena':ys+4,'sorriso':ys+10,'serio':330}[k]
    s=F(f'M{x0} {y0} C{x0+14} {meio-9*m} 292 {meio-10*m} 300 {meio-6*m} C308 {meio-10*m} {x1-14} {meio-9*m} {x1} {y0} C{x1-16} {meio+4} {x0+16} {meio+4} {x0} {y0}Z',cor)
    s+=F(f'M{x0+6} {y0+2} C{x0+18} {meio+4} {x1-18} {meio+4} {x1-6} {y0+2} C{x1-14} {meio+13*m} {x0+14} {meio+13*m} {x0+6} {y0+2}Z',_tom(cor,.18))
    s+=T(f'M{x0} {y0} C{x0+16} {meio+4} {x1-16} {meio+4} {x1} {y0}','#5E241E',3.5)
    if k=='sorriso': s+=T(f'M{x0-4} {y0-5} q-1 6 5 9 M{x1+4} {y0-5} q1 6-5 9',pk['s'],3)
    return g+s+'</g>'

MARCAS={'':'Lisa','corada':'Corada','sardas':'Sardas','pinta':'Pinta','covinhas':'Covinhas','experiente':'Experiente'}
def marcas(k,pk):
    s=''
    if k=='corada': s+=E(236,288,24,14,pk['rubor'],0,.3)+E(364,288,24,14,pk['rubor'],0,.3)
    if k=='sardas':
        for x,y in ((240,274),(252,281),(236,286),(360,274),(348,281),(364,286),(292,268),(308,268)): s+=E(x,y,2.4,2.4,pk['s'])
    if k=='pinta': s+=E(346,308,4,4,'#3A1C0E')
    if k=='covinhas': s+=T('M248 318 q-8 11 0 22 M352 318 q8 11 0 22',pk['s'],3.5)
    if k=='experiente': s+=T('M262 158 q38-11 76 0 M272 174 q28-7 56 0 M222 244 l-11-4 M222 253 l-11 3 M378 244 l11-4 M378 253 l11 3 M262 298 q-14 14-13 32 M338 298 q14 14 13 32',pk['s'],3,.8)
    return s

# =============== barba (6) ===============
BARBA={'sem':'Sem barba','rala':'Por fazer','bigode':'Bigode','curta':'Curta','cheia':'Cheia','longa':'Longa',**mais.BARBA_NOVA}
def barba(k,cab,f):
    """devolve (barba atras da boca, bigode por cima)"""
    c,cl=CAB[cab]; sx=f['sx']; q=f['queixo']
    big=P('M300 308 C282 298 255 305 244 332 C262 324 280 336 300 326 C320 336 338 324 356 332 C345 305 318 298 300 308Z',c,3.5)
    # acompanha a largura e o queixo do rosto (abaixo de y=300)
    g=f'<g transform="translate(300 390) scale({sx} 1) translate(-300 -390) translate(0 {(q-390)*.6})">'
    if k=='sem': return '',''
    if k in mais.BARBA_NOVA:
        a,b=mais.barba_nova(k,c,cl,big)
        return (g+a+'</g>') if a else '',b
    if k=='bigode': return '',big
    if k=='rala':
        s=F('M210 262 C214 340 250 392 300 394 C350 392 386 340 390 262 C378 306 362 316 344 312 C330 300 312 302 300 306 C288 302 270 300 256 312 C238 316 222 306 210 262Z',c,.28)
        for i,(x,y) in enumerate(((222,310),(232,330),(244,348),(258,362),(274,372),(292,378),(308,378),(326,372),(342,362),(356,348),(368,330),(378,310),(250,328),(350,328),(270,352),(330,352),(300,362),(286,360),(314,360))): s+=E(x,y,2,2,c,0,.6)
        return g+s+'</g>',''
    if k=='curta':
        s=P('M209 252 C210 340 248 404 300 406 C352 404 390 340 391 252 C380 302 362 318 344 314 C330 298 312 300 300 306 C288 300 270 298 256 314 C238 318 220 302 209 252Z',c,4.5)
        s+=T('M240 362 q10 14 26 20 M360 362 q-10 14-26 20 M294 384 v10',cl,4)
        return g+s+'</g>',big
    if k=='cheia':  # a do pastor
        s=P('M205 245 C200 330 215 390 250 420 C262 440 285 436 300 448 C315 436 338 440 350 420 C385 390 400 330 395 245 C385 295 365 312 345 310 C330 292 312 298 300 304 C288 298 270 292 255 310 C235 312 215 295 205 245Z',c,4.5)
        for d in ('M228 340 C235 375 250 395 265 405','M372 340 C365 375 350 395 335 405','M285 390 C288 410 296 422 300 428','M250 330 C255 355 265 370 275 378','M350 330 C345 355 335 370 325 378'): s+=T(d,cl,5)
        return g+s+'</g>',big
    s=P('M205 245 C198 330 206 392 226 420 C236 476 268 510 300 532 C332 510 364 476 374 420 C394 392 402 330 395 245 C385 295 365 312 345 310 C330 292 312 298 300 304 C288 298 270 292 255 310 C235 312 215 295 205 245Z',c,4.5)
    for d in ('M228 340 C232 390 246 420 262 440','M372 340 C368 390 354 420 338 440','M300 390 C302 440 298 480 300 510','M262 392 C264 430 276 466 284 486','M338 392 C336 430 324 466 316 486'): s+=T(d,cl,5)
    return g+s+'</g>',big

LABIOS=v3.LABIOS
# =============== cabelos: (atras do corpo, na frente) ===============
CABELOS_F={**mais.CAB_F_NOVOS,'careca':'Sem cabelo','longo':'Liso longo','ondas':'Ondulado','cacheado':'Cacheado','franja':'Franja','rabo':'Rabo de cavalo','black':'Black power','trancinhas':'Trancinhas','tranca':'Trança','coque':'Coque','chanel':'Curto'}
CABELOS_M={**mais.CAB_M_NOVOS,'careca':'Careca','calvo':'Calvo','curto':'Curto','topete':'Topete','medio':'Médio','ondulado':'Ondulado','longo':'Comprido','cacheado':'Cacheado','black':'Black power','trancinhas':'Trancinhas'}
def _bolas(d_fora,bojo,pts):
    d=f'M{pts[0][0]} {pts[0][1]}'
    for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
        dx,dy=x1-x0,y1-y0; n=math.hypot(dx,dy); nx,ny=dy/n*bojo,-dx/n*bojo
        d+=f' C{x0+nx:.1f} {y0+ny:.1f} {x1+nx:.1f} {y1+ny:.1f} {x1} {y1}'
    return d
def _caracois(lista,cl):
    s=''
    for x,y,r in lista: s+=T(f'M{x-r} {y+3} C{x-r} {y-r} {x+r} {y-r} {x+r*.8} {y+2} C{x+r*.6} {y+r*.7} {x-r*.2} {y+r*.6} {x-r*.1} {y}',cl,4.5)
    return s
# calota com risca de lado (mulher aprovada)
CALOTA='M197 250 C182 138 228 80 300 80 C372 80 418 138 403 250 C396 204 384 176 356 152 C338 176 290 190 246 182 C270 172 290 156 300 136 C272 160 232 176 214 194 C204 208 200 228 197 250Z'
def calota(c,cl,d=CALOTA,riscos=('M236 112 C268 92 330 90 366 116 M226 150 C250 140 276 126 292 106',)):
    return P(d,c,4.5)+''.join(T(r,cl,5) for r in riscos)
CURTO='M202 236 C186 130 232 82 300 82 C368 82 414 130 398 236 C392 206 388 186 376 170 C344 182 270 182 228 160 C214 178 208 204 202 236Z'
def tranca(c,cl): return v3.tranca(c,cl)
def cabelo(k,cor,sexo):
    c,cl=CAB[cor]; fem=sexo=='f'
    novo=mais.cabelo_novo(k,c,cl,tranca)
    if novo: return novo
    if k=='careca': return '',E(264,142,26,11,'#fff',0,.3)
    if k=='longo':
        atras=P('M300 70 C200 68 172 150 176 236 C178 330 168 420 156 500 C192 524 240 512 260 490 L340 490 C360 512 408 524 444 500 C432 420 422 330 424 236 C428 150 400 68 300 70Z',c,5) if fem else \
              P('M300 72 C212 72 182 140 184 224 C186 300 178 360 164 404 C190 424 232 418 252 394 L348 394 C368 418 410 424 436 404 C422 360 414 300 416 224 C418 140 388 72 300 72Z',c,5)
        atras+=T('M194 260 C196 320 190 380 182 440 M406 260 C404 320 410 380 418 440' if fem else 'M194 250 C196 300 192 340 184 376 M406 250 C404 300 408 340 416 376',cl,6)
        return atras,calota(c,cl,'M199 280 C180 140 226 80 300 80 C374 80 420 140 401 280 C394 220 392 190 372 168 C346 146 316 134 300 110 C284 134 254 146 228 168 C208 190 206 220 199 280Z',('M232 128 C254 112 276 104 292 98 M368 128 C346 112 324 104 308 98',))
    if k=='ondas':
        atras=P('M300 70 C204 68 166 150 176 226 C156 260 186 290 164 322 C142 356 184 374 162 408 C150 440 172 462 158 484 C192 520 240 500 258 468 L342 468 C360 500 408 520 442 484 C428 462 450 440 438 408 C416 374 458 356 436 322 C414 290 444 260 424 226 C434 150 396 68 300 70Z',c,5)
        atras+=T('M192 240 C176 270 204 300 184 334 C170 364 200 384 184 420 M408 240 C424 270 396 300 416 334 C430 364 400 384 416 420',cl,6)
        return atras,calota(c,cl)
    if k=='tranca':  # cabelo solto atras (mulher aprovada) + tranca sobre o ombro
        atras=P('M300 70 C200 68 166 150 172 236 C176 300 150 336 160 392 C168 440 148 474 170 504 C198 530 240 500 252 450 L348 450 C360 500 402 530 430 504 C452 474 432 440 440 392 C450 336 424 300 428 236 C434 150 400 68 300 70Z',c,5)
        for d in ('M184 260 C190 330 162 380 184 440','M416 260 C410 330 438 380 416 440','M208 380 C200 420 214 450 196 490','M392 380 C400 420 386 450 404 490'): atras+=T(d,cl,6)
        return atras,calota(c,cl)+tranca(c,cl)
    if k=='franja':
        atras=P('M300 72 C206 72 178 150 180 236 C182 320 176 390 168 440 C196 462 236 454 256 434 L344 434 C364 454 404 462 432 440 C424 390 418 320 420 236 C422 150 394 72 300 72Z',c,5)
        return atras,calota(c,cl,'M199 270 C182 138 228 80 300 80 C372 80 418 138 401 270 C394 228 390 200 386 180 C356 190 332 184 320 176 C308 188 290 190 276 180 C256 190 232 188 216 180 C210 204 206 232 199 270Z',('M250 118 q-10 24-18 46 M304 108 v54 M356 120 q10 22 16 44',))
    if k=='chanel':
        atras=P('M300 72 C204 72 176 148 180 232 C182 280 180 320 164 348 C190 374 236 372 256 344 L344 344 C364 372 410 374 436 348 C420 320 418 280 420 232 C424 148 396 72 300 72Z',c,5)
        return atras,calota(c,cl)
    if k=='rabo':
        atras=P('M370 96 C440 92 464 160 456 240 C450 300 462 340 486 362 C452 392 408 378 398 330 C386 270 412 210 376 160Z',c,5)+T('M416 130 C446 170 436 250 440 300 C442 330 452 346 464 354',cl,6)
        f=calota(c,cl,'M202 236 C186 130 232 82 300 82 C368 82 414 130 398 236 C392 190 374 156 342 140 C300 168 248 180 222 176 C210 190 206 212 202 236Z',('M240 126 C280 100 340 98 378 126 M232 154 C272 146 312 128 340 108',))
        return atras,f+P('M366 98 C380 90 394 102 390 116 C380 124 366 116 366 98Z','#D9A93C',3.5)
    if k=='coque':
        atras=E(300,74,44,40,c,5)+T('M272 68 q28-28 56 0 M284 82 q18-16 34 0',cl,5)
        return atras,calota(c,cl,CURTO,('M250 132 C268 108 288 98 300 94 M350 132 C332 108 312 98 300 94',))+T('M268 92 q32 16 64 0','#D9A93C',8)
    if k=='black':
        pts=[(196,292),(164,262),(150,214),(158,164),(186,116),(228,82),(280,62),(336,66),(386,92),(424,132),(444,184),(442,236),(428,272),(404,292)]
        d=_bolas(None,17,pts)+' C390 270 380 240 376 218 Z'
        atras=P(_bolas(None,17,pts)+' Z',c,5)+_caracois(((180,200,12),(184,254,11),(196,148,12),(404,150,12),(422,200,11),(414,254,11),(232,108,11),(368,108,11)),cl)
        f=P('M208 246 C194 130 236 84 300 84 C364 84 406 130 392 246 C390 212 382 188 370 174 C346 160 326 172 300 164 C274 172 254 160 230 174 C218 188 210 212 208 246Z',c,4)+_caracois(((236,130,12),(274,112,12),(318,110,12),(360,130,12),(300,140,10)),cl)
        return atras,f
    if k=='cacheado':
        fora=[(204,268),(184,238),(180,200),(188,164),(204,132),(232,104),(266,86),(304,80),(342,88),(374,108),(398,136),(414,170),(420,206),(414,242),(396,268)]
        franja=[(396,268),(384,212),(366,178),(336,168),(306,178),(274,166),(246,180),(222,178),(214,214),(204,268)]
        d=_bolas(None,19,fora)+_bolas(None,13,franja)[len(f'M{franja[0][0]} {franja[0][1]}'):]+'Z'
        f=P(d,c,4.5)+_caracois(((214,160,13),(246,128,15),(288,112,14),(330,116,15),(366,140,13),(392,184,12),(202,208,12),(262,150,11),(316,146,12),(356,162,9),(228,148,9),(398,230,9),(200,242,9)),cl)
        atras=''
        if fem:
            v=[(232,440),(192,436),(166,402),(174,362),(154,324),(172,284),(158,240),(174,196),(184,150),(216,104),(262,76),(312,70),(362,86),(400,122),(420,170),(440,214),(428,258),(446,300),(428,342),(440,386),(414,424),(368,440)]
            atras=P(_bolas(None,16,v)+' Z',c,5)+_caracois(((184,300,13),(196,356,13),(196,408,11),(416,300,13),(404,356,13),(404,408,11),(182,240,11),(418,240,11)),cl)
        return atras,f
    if k=='trancinhas':
        atras=''
        xs=[(186,196),(202,214),(398,386),(414,404)]
        fim=470 if fem else 330
        for x0,x1 in xs:
            y=190
            while y<fim:
                t=(y-190)/(fim-190); x=x0+(x1-x0)*0+ (-8 if x0<300 else 8)*t
                atras+=E(x,y,11,14,c,3.5)+T(f'M{x-6} {y-4} l6 7 l6-7',cl,3)
                y+=20
            atras+=E(x,y,8,7,'#D9A93C',3)
        f=P(CURTO,c,4.5)
        for d in ('M222 190 C224 140 252 104 284 90','M254 176 C254 134 270 106 298 88','M296 174 L306 86','M338 176 C340 132 330 106 314 90','M372 176 C374 140 356 108 330 92'): f+=T(d,L,3)+T(d,cl,5,.7)
        return atras,f
    if k=='calvo':
        f=P('M206 270 C190 230 192 180 214 154 C216 180 216 200 228 208 C214 214 212 244 206 270Z',c,4)+P('M394 270 C410 230 408 180 386 154 C384 180 384 200 372 208 C386 214 388 244 394 270Z',c,4)
        return '',f+E(266,140,28,11,'#fff',0,.3)
    if k=='curto':
        return '',calota(c,cl,CURTO,('M240 130 C270 104 320 98 360 120 M230 156 C250 146 262 136 272 126',))
    if k=='topete':
        d='M202 236 C188 150 210 100 252 90 C262 44 352 38 384 84 C412 118 414 160 398 236 C392 204 388 184 376 168 C340 160 300 156 262 176 C244 182 230 182 226 174 C212 188 208 208 202 236Z'
        return '',calota(c,cl,d,('M256 130 C276 82 332 70 368 98 M278 150 C300 122 340 112 374 128',))
    if k=='medio':
        atras=P('M300 74 C206 74 174 146 180 224 C182 268 176 296 162 318 C190 342 228 340 250 316 L350 316 C372 340 410 342 438 318 C424 296 418 268 420 224 C426 146 394 74 300 74Z',c,5)
        f=calota(c,cl,'M198 290 C180 140 226 80 300 80 C374 80 420 140 402 290 C390 260 392 208 372 176 C348 150 316 144 300 114 C284 144 252 150 228 176 C208 208 210 260 198 290Z',('M232 132 C254 116 276 108 292 100 M368 132 C346 116 324 108 308 100',))
        return atras,f
    # ondulado
    d='M201 256 C184 140 224 82 300 80 C376 78 418 138 399 256 C394 220 392 196 380 174 C376 150 362 140 348 134 C330 168 272 170 246 162 C236 174 222 180 216 190 C208 208 204 230 201 256Z'
    return '',calota(c,cl,d,('M232 138 C252 104 292 96 320 108 C338 116 358 108 372 122 M262 150 C290 150 312 140 322 124',))

# =============== cabeca: panos, coroas, faixas ===============
CABECA={'nada':'Nada','pano':'Pano de pastor','manto':'Manto na cabeça','veu':'Véu','lenco':'Lenço','turbante':'Turbante','coroa':'Coroa','mitra':'Mitra','faixa':'Faixa','tiara':'Tiara','flor':'Flor','louros':'Ramos','penacho':'Penacho'}
COBRE={'pano','manto','veu'}
def cabeca_atras(k,cor):
    c,s,_=PANO[cor]
    if k=='capuz':
        r=P('M300 42 C196 46 164 140 168 236 C170 320 160 372 128 424 C180 456 420 456 472 424 C440 372 430 320 432 236 C436 140 404 46 300 42Z',s,5)
        r+=P('M142 414 C190 432 232 420 300 424 C368 420 410 432 458 414 C470 448 470 468 458 484 C404 470 368 508 300 508 C232 508 196 470 142 484 C130 468 130 448 142 414Z',s,6)
        return r+T('M150 470 C210 458 240 500 300 500 C360 500 390 458 450 470',L,5)+T('M168 450 C206 446 240 486 300 488 C360 486 394 446 432 450',c,8)+T('M190 434 q30 30 60 40 M410 434 q-30 30 -60 40',c,5)
    if k=='pano':
        r=P('M300 62 C195 62 158 150 156 240 C154 330 128 380 112 430 C160 450 215 440 232 400 L370 400 C388 440 440 450 490 430 C472 380 446 330 444 240 C442 150 405 62 300 62Z','#F3ECDD',5)
        r+=F('M180 170 C165 260 168 340 130 428 C170 440 205 430 222 395 C195 330 190 250 200 180Z','#CFC3A8')
        return r+F('M420 170 C436 260 432 340 470 426 C430 440 395 430 378 395 C405 330 410 250 400 180Z','#CFC3A8')
    if k in ('manto','veu'):
        fim=470 if k=='manto' else 540
        r=P(f'M300 62 C196 62 164 148 164 236 C164 340 146 420 126 {fim} C170 {fim+22} 222 {fim+4} 240 {fim-46} L360 {fim-46} C378 {fim+4} 430 {fim+22} 474 {fim} C454 420 436 340 436 236 C436 148 404 62 300 62Z',c,5)
        return r+F(f'M184 190 C178 300 170 400 142 {fim-6} C178 {fim+6} 208 {fim-4} 224 {fim-36} C206 340 200 260 204 190Z',s)+F(f'M416 190 C422 300 430 400 458 {fim-6} C422 {fim+6} 392 {fim-4} 376 {fim-36} C394 340 400 260 396 190Z',s)
    return ''
def cabeca_frente(k,cor,cor2):
    c,s,d=PANO[cor]
    if k=='capuz':
        r=P('M300 54 C204 56 170 140 176 240 C180 320 170 372 152 420 C170 442 204 440 226 424 C206 370 196 310 198 232 C200 142 238 98 300 98 C362 98 400 142 402 232 C404 310 394 370 374 424 C396 440 430 442 448 420 C430 372 420 320 424 240 C430 140 396 56 300 54Z',c,5)
        r+=T('M214 392 C204 340 204 290 206 232 C208 150 244 108 300 108 C356 108 392 150 394 232 C396 290 396 340 386 392',s,9)
        return r+T('M232 92 C270 68 330 68 368 92',d,6)+T('M186 190 C182 260 188 330 178 396 M414 190 C418 260 412 330 422 396',s,6)
    if k=='pano':
        r=P('M194 196 C190 100 240 66 300 66 C360 66 410 100 406 196 C385 140 350 128 300 130 C250 128 215 140 194 196Z','#F8F2E6',5)
        r+=F('M205 165 C222 138 255 128 300 130 C345 128 378 138 395 165 C370 148 340 143 300 144 C260 143 230 148 205 165Z','#000',.12)
        return r+T('M197 143 C235 105 365 105 403 143',L,19)+T('M197 143 C235 105 365 105 403 143','#8B2318',12)+T('M205 135 C242 107 358 107 395 135','#D9B25A',3)
    if k in ('manto','veu'):
        r=P('M194 214 C184 96 240 66 300 66 C360 66 416 96 406 214 C390 150 354 122 300 122 C246 122 210 150 194 214Z',c,5)
        r+=T('M214 150 C234 104 270 90 300 90 C330 90 366 104 386 150',d,5)
        if k=='veu': r+=T('M199 190 C214 142 252 124 300 124 C348 124 386 142 401 190','#E2B654',8)
        return r
    if k=='lenco':
        r=P('M198 178 C194 98 240 66 300 66 C360 66 406 98 402 178 C366 130 234 130 198 178Z',c,5)
        r+=P('M390 140 C420 150 436 178 432 204 C416 196 402 190 394 192 C404 214 402 232 392 246 C380 220 378 180 390 140Z',c,4.5)
        return r+T('M214 134 C250 100 350 100 386 134',d,6)+E(394,152,11,13,s,4)
    if k=='turbante':
        r=P('M194 172 C172 86 232 46 300 46 C368 46 428 86 406 172 C378 128 222 128 194 172Z',c,5)
        r+=T('M208 130 C250 92 330 74 394 108 M200 150 C262 118 344 108 402 140 M236 70 C290 60 348 74 384 96',L,3,.45)
        r+=T('M222 104 C262 76 320 66 368 76',d,6)
        return r+E(300,122,15,17,'#B3202A',4)+E(295,116,4,5,'#F6A6A6')
    if k=='coroa':
        r=P('M222 122 L210 40 L256 76 L300 26 L344 76 L390 40 L378 122 C340 106 260 106 222 122Z','#E9BC4A',5)
        r+=F('M230 104 C266 92 334 92 370 104 L372 116 C336 104 264 104 228 116Z','#A87A26')
        for x,y in ((210,40),(300,26),(390,40)): r+=E(x,y,9,9,'#FFE08A',4)
        return r+E(300,82,10,12,'#B3202A',3.5)+E(256,94,7,8,'#2468B4',3)+E(344,94,7,8,'#2468B4',3)
    if k=='mitra':
        r=P('M212 150 C200 60 246 24 300 24 C354 24 400 60 388 150 C354 118 246 118 212 150Z','#F7F2E4',5)
        r+=T('M224 100 C266 80 334 80 376 100 M240 62 C270 50 330 50 360 62','#C6BA9E',4)
        return r+P('M236 124 C270 110 330 110 364 124 L364 142 C330 128 270 128 236 142Z','#E9BC4A',4)
    if k=='faixa':
        r=P('M392 150 C414 176 424 214 422 244 L400 236 C400 206 394 180 384 166Z',c,4)
        r+=T('M199 176 C236 120 364 120 401 176',L,24)+T('M199 176 C236 120 364 120 401 176',c,17)
        return r+T('M206 166 C244 124 356 124 394 166','#E2B654',3.5)
    if k=='tiara': return T('M207 160 C240 110 360 110 393 160',L,15)+T('M207 160 C240 110 360 110 393 160','#D9A93C',9)+E(300,122,9,9,'#1F6A70',3)
    if k=='flor':
        r=''
        for a in range(0,360,72):
            r+=f'<g transform="rotate({a} 382 150)">'+E(382,129,13,21,'#F2879B',3.5)+'</g>'
        return r+E(382,150,11,11,'#FFD34E',3.5)
    if k=='elmo':
        r=P('M262 96 C262 36 338 36 338 96 L322 100 C318 66 282 66 278 100Z','#B3261E',4.5)+T('M278 74 l-6-18 M300 66 v-22 M322 74 l6-18','#7A1410',4)
        r+=P('M192 186 C188 100 240 74 300 74 C360 74 412 100 408 186 C372 150 228 150 192 186Z','#C3CBD4',5)+P('M194 178 C230 138 370 138 406 178 L406 196 C370 160 230 160 194 196Z','#E9BC4A',4)
        for x,m in ((196,1),(404,-1)): r+=P(f'M{x-6*m} 186 C{x-4*m} 240 {x+4*m} 290 {x+22*m} 312 C{x+30*m} 290 {x+22*m} 250 {x+20*m} 184Z','#C3CBD4',4.5)+E(x+10*m,200,6,6,'#E9BC4A',3)
        return r
    if k in ('louros','penacho'):
        r=''
        if k=='louros':
            r+=T('M208 162 C236 90 364 90 392 162','#5E7A2A',8)
            for x,y,a in ((212,148,-62),(230,124,-44),(256,108,-24),(282,100,-8),(318,100,8),(344,108,24),(370,124,44),(388,148,62)):
                r+=f'<g transform="rotate({a} {x} {y})">'+E(x,y,20,10,'#8DB544',3.5)+T(f'M{x-12} {y} h22','#5E7A2A',2.5)+'</g>'
            return r
        for a in (-40,-24,-8,8,24,40):
            r+=f'<g transform="rotate({a} 300 210)">'+P('M288 110 L285 40 Q300 20 315 40 L312 110Z','#B3362A' if abs(a)>20 else '#E07B24',4)+T('M300 44 V100',L,2.5,.45)+'</g>'
        r+=P('M198 168 C204 92 396 92 402 168 C366 126 234 126 198 168Z','#E9BC4A',5)
        return r+E(300,126,11,11,'#2468B4',3.5)
    return ''

# =============== pes e pernas (dedao sempre para dentro) ===============
def pe_pastor(cx,lado,pk):
    g=f'<g transform="translate({cx} 1040) scale({lado} 1)">'
    s=g+E(2,52,66,11,'#000',0,.18)
    s+=P('M-30 -20 C-32 5 -46 18 -48 34 C-48 46 -30 50 0 50 C34 50 52 46 50 30 C46 14 32 4 30 -20Z',pk['b'],4)
    for x,rx,ry in ((-38,9,10),(-23,9.5,11),(-7,10,12),(10,11,13),(33,15,16)): s+=E(x,42,rx,ry,pk['b'],3.5)+E(x,46,rx*.45,ry*.3,pk['l'])
    s+=P('M-52 46 C-30 62 35 64 54 44 L54 54 C35 72 -30 70 -52 56Z','#5A3118',4)
    return s+T('M-40 24 C-12 14 18 14 42 24','#6B3A1E',11)+T('M18 36 L4 18 L-6 -16','#6B3A1E',8)+T('M-30 -8 C-8 2 12 2 30 -8','#6B3A1E',9)+'</g>'
def pe(cx,lado,pk):
    b,l=pk['b'],pk['l']
    s=f'<g transform="translate({cx} 1040) scale({lado} 1)">'+E(2,52,62,11,'#000',0,.18)
    s+=P('M-20 -40 C-22 0 -44 18 -46 34 C-46 46 -30 50 0 50 C34 50 50 46 48 30 C44 14 22 4 22 -40Z',b,4)
    for x,rx,ry in ((-36,9,10),(-22,9.5,11),(-7,10,12),(10,11,13),(31,14,15)): s+=E(x,42,rx,ry,b,3.5)+E(x,46,rx*.45,ry*.3,l)
    s+=P('M-50 46 C-30 62 35 64 52 44 L52 54 C34 72 -30 70 -50 56Z','#5A3118',4)
    return s+T('M-38 24 C-12 14 16 14 40 24','#6B3A1E',11)+T('M17 36 L3 18 L-6 -14','#6B3A1E',8)+T('M-19 -12 C-6 -3 8 -3 21 -12','#6B3A1E',9)+'</g>'

# =============== roupas ===============
ROUPAS={**mais.BIBLICAS_NOVAS,**mais.ATUAIS,'simples':'Simples','hebreu':'Hebreia','manto':'Manto','listrada':'Listrada','vestido':'Vestido','pastor':'De pastor','real':'Real','sacerdote':'Sacerdote','linho':'Linho','grego':'Grega','armadura':'Armadura','social':'Terno'}
def roupas_de(sexo):
    nao=('sacerdote','terno_classico') if sexo=='f' else ('vestido','nupcial','blazer','blusa_saia','vestido_midi','vestido_social')
    return [k for k in ROUPAS if k not in nao]
TUNICA_M='M222 424 C240 470 270 495 300 498 C330 495 360 470 378 424 C398 560 408 850 420 1030 C380 1050 330 1042 300 1036 C270 1042 220 1050 180 1030 C192 850 202 560 222 424Z'
TUNICA_F='M224 424 C244 452 272 466 300 468 C328 466 356 452 376 424 C392 500 374 580 368 634 C396 740 418 900 432 1030 C390 1054 340 1036 300 1042 C256 1052 210 1056 168 1030 C182 900 204 740 232 634 C226 580 208 500 224 424Z'
CINTO_F='M232 622 C270 638 330 638 368 622 L372 660 C330 678 270 678 228 660Z'
CINTO_M='M204 628 C260 646 340 646 397 628 L400 672 C340 690 260 690 201 672Z'

def manto_costas(sexo,cor):
    c,s,_=PANO[cor]
    if sexo=='f':
        return P('M224 424 C150 446 128 560 126 700 C124 830 112 930 102 990 C160 1012 440 1012 498 990 C488 930 476 830 474 700 C472 560 450 446 376 424Z',c,5)+F('M204 452 C154 530 152 720 136 910 L124 986 L196 1000 C190 820 190 560 226 452Z',s)
    return P('M222 420 C140 455 118 560 116 700 C112 830 100 930 92 990 C150 1012 450 1012 508 990 C500 930 488 830 484 700 C482 560 460 455 378 420Z',c,5)+F('M200 450 C150 520 142 720 130 900 L115 988 L190 1000 C185 820 185 560 222 450Z',s)

def roupa_curta(pk,cor,capa,corpo='medio'):
    c,sb,db=PANO[cor]; cp,cps,_=PANO[capa]; b=pk['b']; barra='#E2B654'
    s=P('M224 424 C168 444 146 540 142 660 C140 760 130 830 120 880 C170 900 430 900 480 880 C470 830 460 760 458 660 C454 540 432 444 376 424Z',cp,5)
    s+=F('M210 450 C170 520 168 700 144 878 L200 890 C196 740 196 560 228 450Z',cps)
    if corpo=='medio':
        for x,m in ((254,1),(346,-1)):
            s+=P(f'M{x-25} 860 C{x-28} 920 {x-18} 980 {x-20} 1040 L{x+20} 1040 C{x+18} 980 {x+28} 920 {x+25} 860Z',b,4)
            s+=F(f'M{x-25*m} 870 C{x-27*m} 920 {x-18*m} 980 {x-19*m} 1038 L{x-7*m} 1038 C{x-10*m} 980 {x-14*m} 920 {x-12*m} 870Z',pk['s'],.6)
    else: s+=v3.pernas_nuas(pk,corpo,False,860)
    s+=pe(254,1,pk)+pe(346,-1,pk)
    s+=P('M224 424 C244 456 272 472 300 474 C328 472 356 456 376 424 C390 500 372 580 366 632 C386 720 396 810 408 920 C372 940 336 926 300 932 C264 938 228 942 192 920 C204 810 214 720 234 632 C228 580 210 500 224 424Z',c,5)
    s+=F('M238 660 C222 740 214 830 208 918 L246 928 C242 830 252 740 264 672Z',sb)
    s+=T('M282 680 C276 770 284 850 270 922 M328 680 C340 770 334 850 352 918',db,4.5)
    s+=T('M198 902 C232 922 268 914 300 912 C332 910 368 922 402 902',barra,10)
    s+=P('M258 430 L300 500 L342 430 C330 450 316 458 300 458 C284 458 270 450 258 430Z','#F1E6CC',4)+T('M258 434 L300 500 L342 434',barra,8)
    s+=P('M232 626 C270 640 330 640 368 626 L371 662 C330 680 270 680 229 662Z','#6B3A1E',4)+P('M286 632 h28 v36 h-28Z','#D9A93C',4)
    return s

def roupa(k,sexo,pk,cor,cor2,uid,a=None):
    a=a or dict(BASE,sexo=sexo,cor=cor,cor2=cor2)
    if k in roupas.ATUAIS: return roupas.atual(k,a,pk,PANO,uid)
    if k in roupas.BIB: return roupas.biblica(k,a,pk,PANO,pe)
    fem=sexo=='f'
    if k=='pastor' and not fem: return roupa_curta(pk,cor,cor2,a['corpo'])
    if k=='pescador':
        c,sb,db=PANO[cor]; b=pk['b']; r=''
        r+=v3.pernas_nuas(pk,a['corpo'],False,860)
        r+=pe(254,1,pk)+pe(346,-1,pk)+P(TUNICA_F if fem else 'M222 424 C240 470 270 495 300 498 C330 495 360 470 378 424 C398 560 404 760 412 900 C372 920 336 906 300 912 C264 918 228 922 188 900 C196 760 202 560 222 424Z',c,5)
        r+=F('M240 660 C224 740 214 830 208 896 L244 908 C242 830 252 740 264 672Z',sb)+T('M282 690 C276 770 284 850 270 902 M328 690 C340 770 334 850 352 896',db,4.5)
        r+=T('M226 428 C242 470 270 494 300 497 C330 494 358 470 376 428',PANO[cor2][0],12)
        r+=T('M224 640 C270 660 330 660 376 640',L,20)+T('M224 640 C270 660 330 660 376 640','#C9A36A',13)+T('M262 654 l-12 92 M278 656 l4 80',L,12)+T('M262 654 l-12 92 M278 656 l4 80','#C9A36A',7)
        return r+P('M246 424 L300 500 L354 424 L376 436 C366 520 330 560 300 562 C270 560 234 520 224 436Z',PANO[cor2][0],4.5)
    if k in ('nobre','viajante','nupcial'):
        base=roupa({'nobre':'manto','viajante':'simples','nupcial':'vestido'}[k],sexo,pk,cor,cor2,str(uid)+'b',a)
        if k=='nobre':
            base+=P('M266 470 L334 470 L346 1022 C316 1032 284 1032 254 1022Z','#E9BC4A',4.5)+T('M300 490 V1016',PANO[cor2][0],14)
            for y in (560,640,720,800,880,960): base+=E(300,y,9,9,'#F7F3EA',3)
            return base+T('M232 452 C262 560 338 560 368 452',L,24)+T('M232 452 C262 560 338 560 368 452','#E9BC4A',16)+E(300,534,18,18,'#2468B4',4)
        if k=='viajante':
            c2,s2,d2=PANO[cor2]
            base+=P('M214 430 C232 420 248 428 256 444 L392 640 C398 662 388 690 372 700 L226 476 C216 462 212 446 214 430Z',c2,5)+T('M238 448 L378 660 M222 462 L370 680',s2,5)
            base+=P('M378 660 C396 700 404 760 396 820 C380 830 366 826 356 814 C366 760 364 710 354 672Z',c2,4.5)
            return base+T('M356 444 L236 668',L,18)+T('M356 444 L236 668','#8B5A2B',11)+P('M176 660 h70 q10 50 -8 90 q-26 16 -54 0 q-18 -40 -8 -90Z','#A56F38',4.5)+P('M176 660 h70 l-6 34 q-28 16 -58 0Z','#8B5A2B',4)
        for x in range(196,420,28): base+=E(x,1002,8,8,'#FFE08A',3)
        base+=T('M230 440 C256 540 344 540 370 440','#E9BC4A',8)
        for i in range(9):
            t=i/8; x=(1-t)**2*230+2*(1-t)*t*300+t*t*370; y=(1-t)**2*440+2*(1-t)*t*590+t*t*440
            base+=E(x,y+12,8,8,'#E9BC4A',3)
        for x in (262,300,338): base+=P(f'M{x} 700 l14 20 -14 20 -14 -20Z','#E9BC4A',3)+P(f'M{x} 860 l14 20 -14 20 -14 -20Z','#E9BC4A',3)
        return base
    c,sb,db=PANO[cor]; c2,s2,d2=PANO[cor2]
    barra={'hebreu':'#C9A04A','vestido':'#E9C35A'}.get(k,'#E2B654')
    tun=TUNICA_F if fem else TUNICA_M
    s=''
    if k in ('hebreu','vestido','real'): s+=manto_costas(sexo,cor2)
    if fem: s+=pe(248,1,pk)+pe(352,-1,pk)
    else: s+=pe_pastor(240,1,pk)+pe_pastor(360,-1,pk)
    s+=P(tun,c,5)
    if fem:
        s+=F('M236 660 C212 770 196 900 186 1028 L232 1038 C228 890 244 760 262 672Z',sb)
        s+=T('M278 680 C270 800 276 920 262 1032 M326 680 C338 800 332 930 350 1028 M300 700 C304 830 298 940 304 1026',db,4.5)
        s+=T('M174 1010 C214 1032 258 1026 300 1022 C342 1018 384 1032 426 1010',barra,10)
    else:
        s+=F('M222 440 C205 650 195 880 190 1028 L232 1036 C228 850 232 650 248 480Z',sb)
        s+=T('M268 690 C255 800 266 920 252 1030 M336 690 C348 820 332 930 350 1032 M300 720 C306 840 296 950 302 1025',db,4.5)
        s+=T('M184 1012 C220 1030 270 1020 300 1018 C330 1020 380 1030 416 1012',barra,9)
    s+=f'<clipPath id="t{uid}"><path d="{tun}"/></clipPath>'
    if k=='listrada':
        g=''
        for i,(a,b) in enumerate(((240,196),(268,240),(332,360),(360,404))):
            g+=T(f'M{a+ (8 if a<300 else -8)} 440 C{a} 640 {(a+b)/2} 850 {b} 1050',c2,20)+T(f'M{a+ (8 if a<300 else -8)} 440 C{a} 640 {(a+b)/2} 850 {b} 1050','#E2B654',5)
        s+=f'<g clip-path="url(#t{uid})">{g}</g>'+T(tun,L,5)
    s+=(T('M224 428 C242 470 270 494 300 497 C330 494 358 470 376 428',barra,9) if not fem else T('M226 428 C244 454 272 468 300 470 C328 468 356 454 374 428',barra,10))
    def cinto(base,fio,cauda=True):
        if fem:
            r=P(CINTO_F,base,4)+T('M232 642 C270 658 330 658 368 642',fio,5)
            if cauda: r+=P('M320 668 C326 712 332 748 342 780 L366 772 C356 740 348 704 344 666Z',base,4)+T('M340 772 L364 764',fio,6)
        else:
            r=P(CINTO_M,base,4)+T('M205 650 C260 668 340 668 397 650',fio,5)
            if cauda: r+=P('M258 672 C250 730 246 770 240 806 L268 810 C274 766 278 720 280 678Z',base,4)+T('M241 796 L268 800',fio,7)
        return r
    bordas=T('M222 424 C200 600 176 860 168 994 M378 424 C400 600 424 860 432 994','#D9B25A',10)
    if k=='hebreu': s+=cinto('#6B3A1E','#C9A04A')+bordas
    elif k=='vestido': s+=cinto('#D9A93C','#8A2A2A')
    elif k=='simples': s+=cinto('#6B3A1E','#8A5A30',False)
    elif k=='listrada': s+=cinto('#6B3A1E',c2)
    elif k=='manto':
        for d,dd in (('M224 426 C176 444 156 520 152 640 C150 780 136 900 126 996 C168 1012 214 1010 238 996 C236 860 244 700 252 560 C250 510 238 460 224 426Z','M196 520 C184 660 180 820 168 980'),
                     ('M376 426 C424 444 444 520 448 640 C450 780 464 900 474 996 C432 1012 386 1010 362 996 C364 860 356 700 348 560 C350 510 362 460 376 426Z','M404 520 C416 660 420 820 432 980')):
            s+=P(d,c2,5)+T(dd,s2,9)
        s+=T('M226 432 C240 466 252 510 254 560 C246 700 238 860 240 994 M374 432 C360 466 348 510 346 560 C354 700 362 860 360 994','#E2B654',9)
        s+=T('M242 500 C270 530 330 530 358 500',L,13)+T('M242 500 C270 530 330 530 358 500','#D9A93C',7)+E(244,500,14,14,'#E9BC4A',4)+E(356,500,14,14,'#E9BC4A',4)
    elif k=='real':
        s+=P('M272 480 L328 480 L338 1022 C312 1030 288 1030 262 1022Z','#E9BC4A',4)+T('M300 500 V1016',c,6)
        for y in (720,800,880,960): s+=E(300,y,8,11,'#B3202A',3)
        s+=cinto('#E9BC4A','#B3202A',False)+E(300,652,13,13,'#2468B4',4)
        s+=P('M222 424 C240 500 270 540 300 544 C330 540 360 500 378 424 L412 448 C396 540 352 592 300 598 C248 592 204 540 188 448Z','#F7F3EA',4.5)
        for x,y in ((204,462),(226,516),(256,554),(300,570),(344,554),(374,516),(396,462)): s+=F(f'M{x} {y-9} C{x+6} {y} {x+6} {y+8} {x} {y+8} C{x-6} {y+8} {x-6} {y} {x} {y-9}Z','#2A1A14')
    elif k=='sacerdote':
        s+=P('M236 462 L262 476 L256 1026 L224 1030Z',c2,4)+P('M364 462 L338 476 L344 1026 L376 1030Z',c2,4)
        s+=cinto(c2,'#E2B654',False)
        s+=T('M262 520 L236 440 M338 520 L364 440','#E2B654',7)+P('M250 516 h100 v108 c-30 8 -70 8 -100 0Z','#E9BC4A',4.5)
        for i,g in enumerate(('#C0392B','#1E9E5A','#2468B4','#7D3C98','#E08E0B','#0E8F7E','#D6453D','#3498DB','#27AE60','#8E44AD','#D4AC0D','#16A085')):
            s+=f'<rect x="{262+(i%3)*28}" y="{528+(i//3)*23}" width="20" height="16" rx="5" fill="{g}" stroke="{L}" stroke-width="2.5"/>'
        for x,y in ((196,1022),(232,1032),(268,1026),(300,1022),(332,1026),(368,1032),(404,1022)): s+=E(x,y,9,10,'#E9BC4A',3.5)
    elif k=='linho':
        s+=P('M250 646 C280 656 320 656 350 646 L366 930 C326 948 274 948 234 930Z',c2,4.5)+T('M240 898 C274 914 326 914 360 898','#E2B654',9)+T('M278 690 L270 880 M322 690 L330 880',s2,4)
        s+=cinto(c2,'#E2B654')
    elif k=='grego':
        d='M376 424 C404 450 412 480 400 516 C360 600 280 650 246 690 C228 800 214 920 204 1010 L262 1024 C270 900 300 780 360 710 C380 790 372 920 386 1024 L424 1012 C408 880 382 740 366 640 C380 560 374 480 344 462Z'
        s+=cinto('#E2B654','#8A2A2A',False)+P(d,c2,5)+T('M384 520 C340 610 270 650 250 720 M352 700 C340 820 330 920 326 1010',s2,6)+T('M208 996 C226 1006 244 1012 260 1010 M388 1010 C400 1008 412 1002 422 996','#E2B654',12)
        s+=E(376,446,17,17,'#E9BC4A',4)
    elif k=='armadura':
        s+=P('M224 430 C244 458 272 470 300 472 C328 470 356 458 376 430 L392 500 C372 560 374 610 372 640 C330 668 270 668 228 640 C226 610 228 560 208 500Z','#C3CBD4',5)
        s+=F('M228 470 L246 482 C244 560 240 610 236 640 L228 636 C230 590 226 540 214 500Z','#8E99A6')+T('M250 520 C272 544 290 530 300 514 C310 530 328 544 350 520 M256 580 C280 598 320 598 344 580 M300 520 V640','#6E7987',4)
        for x in (228,260,292,324,356): s+=P(f'M{x} 648 h28 l6 92 c-12 16 -28 16 -38 0Z','#8A2F1E',4)+E(x+15,718,7,7,'#E9BC4A',3)
        s+=cinto('#6B3A1E','#E9BC4A',False)+E(300,500,19,19,'#E9BC4A',4)
    elif k=='social':
        s+=P('M222 424 C240 470 270 495 300 498 C330 495 360 470 378 424 C398 520 394 640 398 740 C340 756 260 756 202 740 C206 640 202 520 222 424Z',c2,5)
        s+=P('M250 446 L300 590 L350 446 C330 462 316 468 300 468 C284 468 270 462 250 446Z','#F7F5F0',4)+P('M290 470 h20 l12 96 -22 30 -22-30Z',c,3.5)
        s+=T('M248 448 L226 530 L254 540 L300 598 L346 540 L374 530 L352 448',L,4.5)+E(300,646,7,7,'#201410',3)+E(300,690,7,7,'#201410',3)+T('M230 690 h44 M326 690 h44',s2,5)
    elif k=='pastor':  # versao feminina longa com colete de la
        s+=cinto('#6B4423','#C9A04A')
        for m in ('M224 428 C204 470 206 540 214 600 L212 720 q10 18 22 0 q12 18 22 0 q10 14 20-2 C262 620 262 520 250 446Z',
                  'M376 428 C396 470 394 540 386 600 L388 720 q-10 18-22 0 q-12 18-22 0 q-10 14-20-2 C338 620 338 520 350 446Z'):
            s+=P(m,'#EDE3CC',4.5)
        for x,y in ((230,500),(240,570),(232,650),(252,690),(370,500),(360,570),(368,650),(348,690)): s+=T(f'M{x-8} {y} q8-9 16 0','#B7A88A',3.5)
    return s

# =============== acessorios no corpo ===============
EXTRAS={'nada':'Nada','capa':'Capa','xale':'Xale','colar':'Colar','perolas':'Pérolas','medalhao':'Medalhão','cinto':'Cinto de ouro','bolsa':'Bolsa'}
def extra_atras(k,cor2):
    if k!='capa': return ''
    c,s,_=PANO[cor2]
    return P('M230 424 C130 450 96 600 90 740 C86 850 70 940 56 1000 C140 1030 460 1030 544 1000 C530 940 514 850 510 740 C504 600 470 450 370 424Z',c,5)+F('M180 500 C130 640 130 840 84 996 L160 1008 C170 820 170 620 200 500Z',s)+F('M420 500 C470 640 470 840 516 996 L440 1008 C430 820 430 620 400 500Z',s)
def extra(k,sexo,cor2):
    c,s,_=PANO[cor2]; yc=622 if sexo=='f' else 628
    if k=='capa': return T('M236 440 C270 476 330 476 364 440',L,13)+T('M236 440 C270 476 330 476 364 440','#D9A93C',7)+E(234,440,14,14,'#E9BC4A',4)+E(366,440,14,14,'#E9BC4A',4)
    if k=='xale':
        r=P('M230 420 C250 460 280 478 300 478 C320 478 350 460 370 420 L432 462 C404 530 354 580 300 604 C246 580 196 530 168 462Z','#F1EAD8',5)
        r+=T('M180 468 C214 522 256 560 300 578 C344 560 386 522 420 468','#2F5FA8',8)+T('M196 456 C228 500 264 530 300 546 C336 530 372 500 404 456','#2F5FA8',3)
        for x,y in ((196,510),(230,552),(264,582),(300,604),(336,582),(370,552),(404,510)): r+=T(f'M{x} {y} v18','#C6BA9E',5)
        return r
    if k=='colar': return T('M244 448 C262 540 338 540 356 448',L,13)+T('M244 448 C262 540 338 540 356 448','#E9BC4A',7)+E(300,522,19,19,'#E9BC4A',4)+E(300,522,9,9,'#B3202A',3)
    if k=='perolas':
        r=''
        for i in range(13):
            t=i/12; x=(1-t)**2*240+2*(1-t)*t*300+t*t*360; y=(1-t)**2*446+2*(1-t)*t*586+t*t*446
            r+=E(x,y,8,8,'#F7F3EA',3)+E(x-2,y-2,2.4,2.4,'#fff')
        return r
    if k=='medalhao': return T('M242 446 L300 538 L358 446',L,9)+T('M242 446 L300 538 L358 446','#8A5A2B',5)+E(300,556,28,28,'#E9BC4A',4.5)+T('M300 540 v32 M286 550 h28','#6B3A1E',5)
    if k=='cinto': return P(CINTO_F if sexo=='f' else CINTO_M,'#E9BC4A',4.5)+T(f'M222 {yc+20} C260 {yc+36} 340 {yc+36} 378 {yc+20}','#A87A26',4)+E(300,yc+30,22,22,'#E9BC4A',4.5)+E(300,yc+30,9,9,'#2468B4',3)
    if k=='bolsa':  # alca e bolsa do jovem aprovado
        r=T('M352 440 C310 520 262 600 216 668',L,22)+T('M352 440 C310 520 262 600 216 668','#8B5A2B',15)
        return r+P('M176 664 C192 650 242 656 250 674 C256 716 244 748 214 752 C180 754 164 718 176 664Z','#A56F38',4.5)+P('M176 664 C192 650 242 656 250 674 C244 704 222 712 208 710 C188 708 176 692 176 664Z','#8B5A2B',4)+E(212,702,7,7,'#D9A93C',3)
    return ''

# =============== braco que acena (mao aberta aprovada) ===============
def aceno(pk,c,sombra,punho,esc,g=0,curta=False):
    b,sk=pk['b'],pk['s']
    if curta:
        s=engrossar('M62 562 C64 600 72 640 84 668 C92 690 114 692 140 672 C180 640 222 590 246 540 L222 464 C196 486 160 552 128 628 C118 606 110 580 104 552Z',b,g*.6,4)
        if curta=='justa':
            s=engrossar('M62 562 C64 600 72 640 84 668 C92 690 114 692 140 672 C180 640 222 590 246 540 L222 464 C196 486 160 552 128 628 C118 606 110 580 104 552Z',c,g*.6,4)+F('M92 678 C130 668 190 620 232 552 C214 618 170 668 118 686Z',sombra or c)+T('M64 573 L106 563',L,19)+T('M66 572 L104 564',punho,11)
        else:
            s+=F('M92 678 C130 668 190 620 232 552 C214 618 170 668 118 686Z',sk,.6)
            s+=engrossar('M222 462 C202 474 178 508 160 542 L214 604 C228 584 238 562 244 540Z',c,g)
    else:
        s=engrossar('M222 462 C180 480 130 560 82 628 C66 658 82 694 116 688 C160 672 210 620 244 540Z',c,g)
        if sombra: s+=F('M92 678 C130 668 190 620 232 552 C214 618 170 668 118 686Z',sombra)
        s+=engrossar('M86 652 C74 622 64 590 62 562 L104 552 C110 584 120 612 134 634Z',b,g*.35,4)+T('M84 656 L136 634',punho,11+g*.7)
    g=f'<g transform="translate(83 560) rotate(-13) scale({esc})">'
    g+=P('M-22 6 C-30 -12 -35 -28 -35 -43 C-39 -55 -47 -68 -49 -80 C-52 -93 -36 -98 -31 -86 C-28 -76 -24 -66 -20 -58 C-22 -73 -26 -90 -27 -102 C-29 -117 -11 -119 -9 -105 C-8 -91 -6 -75 -4 -62 C-4 -78 -4 -96 -3 -110 C-2 -126 17 -126 17 -110 C17 -94 15 -77 14 -61 C17 -74 20 -89 24 -99 C29 -113 45 -108 41 -93 C38 -79 34 -63 33 -49 C33 -43 33 -38 35 -34 C41 -42 47 -53 57 -60 C69 -68 79 -55 70 -46 C61 -36 54 -18 41 -7 C34 0 27 3 22 6 Z',b,3.8)
    g+=F('M-33 -42 C-28 -20 -20 -6 -12 4 L-21 4 C-29 -12 -34 -28 -33 -42Z',sk,.55)
    g+=T('M26 -46 C12 -36 8 -20 12 -6',sk,3)+T('M-27 -46 C-12 -38 6 -38 18 -46',sk,3)+T('M-22 -32 C-10 -26 2 -26 10 -30',sk,2.5,.8)
    for d in ('M-18 -60 L-19 -56','M-3 -64 L-3 -58','M14 -63 L13 -57'): g+=T(d,sk,2.5)
    g+=T('M-19 6 L19 6',b,5.5)
    return s+g+'</g>'
def espelho(x): return f'<g transform="translate(600 0) scale(-1 1)">{x}</g>'

# =============== poses e itens na mao ===============
ITENS={'nada':'Mão livre','cajado':'Cajado','espada':'Espada','pergaminho':'Pergaminho','tabuas':'Tábuas','harpa':'Harpa','lamparina':'Lamparina','shofar':'Shofar','cesta':'Cesta de pão',**mais.ITENS_NOVOS}
POSE={'cajado':'haste','espada':'haste','pergaminho':'abraco','tabuas':'abraco','harpa':'abraco','lamparina':'palma','shofar':'palma','cesta':'palma','nada':'palma',**mais.POSE_NOVA}

def item_cajado():
    cj='M488 1080 L488 190 C488 135 532 118 558 142 C581 165 573 205 545 205'
    return T(cj,L,30)+T(cj.replace('1080','1078'),'#8A5A2B',22)+T('M482 1060 L482 192 C483 145 523 128 548 144','#C4904F',5)
def item_espada():
    s=P('M470 510 L472 270 L489 228 L506 270 L508 510Z','#D5DCE3',5)+F('M489 236 L503 272 L505 506 L489 506Z','#9AA5B1')+T('M489 280 V496','#6E7987',4)
    s+=P('M479 512 h20 v128 h-20Z','#6B3A1E',4)+T('M480 532 l18 8 M480 620 l18 8','#3A1C0C',4)
    s+=P('M438 500 C466 514 512 514 540 500 L542 520 C512 536 466 536 436 520Z','#E9BC4A',5)+E(489,650,17,17,'#E9BC4A',5)
    return s
def haste_braco(pk,c,sombra,dobra,punho,g=0,curta=False):
    b,sk,sl=pk['b'],pk['s'],pk['l']
    if curta:
        s=engrossar('M376 462 C416 478 440 530 446 584 C448 604 440 618 428 628 L430 631 L469 658 C458 678 440 692 418 690 C398 688 386 668 382 640 C376 600 368 560 356 528 C358 500 366 478 376 462Z',c if curta=='justa' else b,g*.6,4)
        if curta!='justa': s+=engrossar('M376 460 C418 472 440 508 446 556 L368 582 C362 560 356 542 350 528 C356 498 366 476 376 460Z',c,g)
    else:
        s=engrossar('M376 460 C420 470 444 516 448 570 C450 594 442 612 428 624 L430 629 L470 657 C460 680 442 701 416 702 C388 702 376 676 372 646 C366 608 358 570 350 528 C356 498 366 476 376 460Z',c,g)
        s+=F('M372 646 C376 676 389 700 415 700 C440 699 456 682 466 662 C452 674 436 682 418 680 C396 677 384 660 379 638 C372 604 364 570 353 537 C360 576 367 611 372 646Z',sombra)
        s+=T('M431 626 C420 636 406 643 390 642',dobra,4.5)+T('M429 641 C424 652 414 660 403 663',dobra,3.5)
    s+=P('M434 634 C445 616 452 600 455 582 C458 562 468 546 484 542 L512 556 C518 580 512 598 497 610 C485 621 476 640 466 655Z',b,4)
    s+=F('M466 650 C475 634 484 620 497 610 C506 602 511 592 513 582 C505 594 492 602 484 612 C474 624 467 636 461 646Z',sk,.6)
    s+=T('M433 634 L466 656',b,9) if curta is True else T('M430 631 L469 658',punho,12)
    g='<g transform="translate(489 558) rotate(-7) scale(1.24)">'
    d=('M-22 -10 C-32 -9 -38 -17 -34 -25 C-29 -34 -15 -35 -4 -35 C10 -36 23 -31 30 -21 '
       'C37 -10 38 12 34 26 C31 39 21 47 8 47 C-1 48 -10 48 -15 45 C-23 45 -26 37 -18 36 '
       'C-30 38 -34 24 -22 22 C-36 23 -39 7 -24 6 C-39 7 -38 -10 -22 -10Z')
    g+=f'<clipPath id="mao"><path d="{d}"/></clipPath>'+F(d,b)
    g+='<g clip-path="url(#mao)">'
    g+=F('M31 -18 C39 -2 39 22 32 34 C24 46 4 50 -16 45 C4 44 18 40 24 30 C31 18 34 2 31 -18Z',sk,.55)
    g+=F('M-24 -9 C-14 -15 0 -15 18 -3 C2 -9 -12 -9 -23 -5Z',sk,.45)
    g+=F('M-20 -30 C-8 -33 8 -34 19 -28 C8 -29 -6 -29 -20 -27Z',sl,.9)
    g+='</g>'+T(d,L,3.6)
    g+=F('M-23 -11.8 C-12 -19 3 -17 18 -4 C3 -13.5 -10 -14 -22 -8.2Z',L)
    for x,y,n in ((-24,6,32),(-22,22,33),(-18,36,30)):
        g+=F(f'M{x} {y-1.8} C{x+10} {y-1} {x+20} {y-.6} {x+n} {y-1.6} C{x+20} {y+1.8} {x+10} {y+2.4} {x} {y+1.8}Z',L)
    g+=f'<path d="M-32 -23 C-29 -29 -22 -30 -18 -28 C-19 -23 -24 -20 -30 -19 C-32 -20 -33 -21 -32 -23Z" fill="{sl}" stroke="{sk}" stroke-width="1.3"/>'
    return s+g+'</g>'

def item_pergaminho():
    g='<g transform="translate(356 596) rotate(14)">'
    for y in (-118,98): g+=P(f'M-13 {y} h26 v20 h-26Z','#7A4A22',4)+E(0,y+(0 if y<0 else 20),19,9,'#9A6230',4)
    g+=P('M-42 -98 C-20 -108 20 -108 42 -98 L42 92 C20 102 -20 102 -42 92Z','#F3E3BC',5)
    g+=F('M22 -102 L42 -96 L42 92 L22 98Z','#D8BF88')+T('M-28 -96 L-28 92','#FFF4D8',7)
    g+=T('M-42 -82 C-20 -90 20 -90 42 -82 M-42 76 C-20 84 20 84 42 76','#C9A04A',7)+T('M-42 -20 C-15 -12 15 -12 42 -20','#8A2A2A',13)
    return f'<g transform="translate(-12 -30)">{g}</g></g>'
def item_tabuas():
    s='<g transform="translate(350 566) rotate(7)">'
    for x in (-72,2):
        s+=P(f'M{x} 84 V-52 C{x} -96 {x+70} -96 {x+70} -52 V84Z','#CFC6B4',5)+F(f'M{x+52} -82 C{x+66} -74 {x+68} -62 {x+68} -52 V82 H{x+52}Z','#A79E8C')
        for y in (-50,-28,-6,16,38,60): s+=T(f'M{x+14} {y} h13 m6 0 h16','#6E6557',5)
    return s+'</g>'
def item_harpa():
    s='<g transform="translate(346 560) rotate(6)">'
    for x,y2 in ((-40,58),(-20,74),(0,82),(20,74),(40,58)): s+=T(f'M{x} -70 L{x*.55} {y2}','#8A6A2A',5)+T(f'M{x} -70 L{x*.55} {y2}','#FFF4CC',2.5)
    arco='M-62 -100 C-78 -40 -78 50 -36 82 C-14 98 14 98 36 82 C78 50 78 -40 62 -100'
    s+=T(arco,L,30)+T(arco,'#D9A441',21)+T('M-66 -88 C-74 -40 -72 36 -38 72','#FFE08A',6)
    s+=T('M-64 -76 C-20 -90 20 -90 64 -76',L,22)+T('M-64 -76 C-20 -90 20 -90 64 -76','#A9702C',14)
    for x in (-62,62): s+=E(x,-104,14,14,'#E9BC4A',4.5)
    return s+'</g>'
def mao_abraco(pk,punho):
    b,sk,l=pk['b'],pk['s'],pk['l']
    d=('M466 626 C446 606 426 594 402 588 C388 582 366 578 346 578 C332 578 326 584 327 592 C328 598 332 600 336 601 '
       'C322 601 316 608 318 616 C319 622 324 625 330 625 C319 627 316 634 319 640 C322 647 328 648 334 648 '
       'C326 651 326 659 331 664 C338 671 356 669 370 666 C388 664 404 668 416 678 C424 682 432 682 440 678Z')
    s=F(d,b)+F('M330 660 C345 670 362 662 380 662 C398 662 414 670 432 678 L446 660 C420 652 394 652 370 656 C354 658 342 662 330 660Z',sk,.75)
    s+=T('M352 584 C370 584 386 588 398 594',l,7,.9)+T(d[:-1],L,4)
    s+=T('M336 601 C350 602 364 602 376 600 M330 625 C346 626 362 626 376 623 M334 648 C347 649 360 648 372 645',L,3.6)
    return f'<g transform="translate(-12 -30)">{s}</g>'
def manga_abraco(c,sombra,punho,dobra,g=0,pk=None,curta=False):
    if curta:
        s=engrossar('M374 452 C430 470 470 546 480 628 C486 670 470 694 448 688 C430 682 420 668 416 650 L452 610 C446 564 424 522 392 492Z',c if curta=='justa' else pk['b'],g*.6,4)
        if curta=='justa': return s+T('M417 653 L452 609',L,19)+T('M419 650 L450 611',punho,11)
        s+=engrossar('M372 448 C428 464 462 512 476 570 L420 590 C412 540 394 510 356 492 C360 476 364 460 372 448Z',c,g)
        return s+T('M420 648 L449 613',pk['b'],9)
    s=engrossar('M372 448 C440 466 486 552 496 638 C502 686 478 708 452 698 C434 690 424 672 416 652 L452 608 C450 562 430 510 396 480 C388 466 380 456 372 448Z',c,g)
    s+=F('M432 670 C442 694 466 702 482 688 C494 676 496 652 492 622 C488 660 476 678 460 680 C450 682 440 678 432 670Z',sombra)
    s+=T('M480 636 C470 652 458 660 444 662',dobra,4.5)
    return s+T('M417 653 L452 609',L,19)+T('M419 650 L450 611',punho,11)

def manga_palma(c,sombra,dobra,g=0,pk=None,curta=False):
    if curta:
        s=engrossar('M230 452 C186 474 156 528 144 596 C134 644 144 682 170 684 C196 688 214 668 224 634 C234 592 246 552 256 528 C252 500 242 470 230 452Z',c if curta=='justa' else pk['b'],g*.6,4)
        if curta=='justa': return s
        return s+engrossar('M230 450 C190 468 166 500 152 552 L240 584 C246 562 254 544 260 530 C256 500 246 470 230 450Z',c,g)
    s=engrossar('M230 450 C180 470 154 530 140 592 C128 640 140 684 170 692 C202 698 224 670 232 636 C240 590 250 552 260 530 C256 500 246 470 230 450Z',c,g)
    s+=F('M146 650 C148 678 166 692 184 688 C206 682 222 660 230 636 C214 660 196 672 178 672 C164 672 152 664 146 650Z',sombra)
    return s+T('M162 634 C176 648 192 650 208 642',dobra,4.5)
def mao_palma(pk,punho):
    # palma para cima vista de lado: os dedos terminam baixos, na altura da palma
    b,sk=pk['b'],pk['s']
    s=P('M184 652 C172 628 160 606 146 592 C138 580 126 576 110 578 L60 576 C46 574 36 577 36 587 C36 594 41 600 48 604 C62 618 86 622 106 624 C122 636 134 654 146 672Z',b,4)
    s+=F('M38 591 C44 604 66 616 106 618 C122 630 136 650 148 668 L156 664 C146 640 132 620 114 608 C88 610 56 602 38 591Z',sk,.75)
    s+=T('M54 590 C64 592 76 592 86 590 M62 603 C76 605 90 604 102 601',sk,3)
    return s+(T('M148 670 L183 653',b,9) if punho is None else T('M142 674 L190 650',L,19)+T('M145 672 L187 652',punho,11))
def item_lamparina():
    s=E(52,478,40,54,'#FFD76A',0,.22)+E(52,482,28,38,'#FFD76A',0,.35)
    s+=P('M52 440 C66 466 76 482 68 498 C62 510 42 510 36 498 C30 482 44 470 52 440Z','#F29A2E',3.5)+F('M52 470 C60 482 62 494 56 501 C50 506 44 501 44 494 C44 486 50 482 52 470Z','#FFE9A0')
    s+=P('M140 532 C166 524 170 556 138 560','none',13)+T('M140 532 C164 527 167 553 139 558','#B8683A',6)
    s+=P('M38 506 C52 502 62 514 74 516 C96 508 128 510 144 530 C150 556 128 576 98 576 C72 576 58 560 52 536 C44 530 34 518 38 506Z','#B8683A',4.5)
    s+=F('M58 540 C68 566 110 582 138 558 C128 574 112 576 98 576 C74 576 62 562 58 540Z','#8F4A26')
    s+=E(104,520,30,9,'#D98A55',3.5)+E(104,519,11,4,'#3A1C0C')+E(52,507,11,6,'#7A3C1E',3)+T('M68 542 C90 552 118 551 138 540','#F0C27A',4)
    return f'<g transform="translate(0 3)">{s}</g>'
def item_shofar():
    d='M158 556 C154 576 128 584 96 578 C62 572 46 546 40 514 C36 494 30 484 18 470 C36 452 70 456 80 472 C70 488 70 512 82 530 C96 548 130 552 158 546Z'
    s=P(d,'#E9CC96',4.5)+F('M42 518 C50 550 68 570 98 577 C128 582 150 574 156 560 C130 570 96 568 76 550 C60 536 50 520 42 498Z','#C9A465')
    s+=E(49,465,32,13,'#7A5430',4.5)+T('M46 500 q16 2 28-10 M56 530 q14-4 22-14 M76 558 q8-10 14-20 M106 574 q4-14 4-26 M132 570 q0-12-4-22','#9A7038',4)
    return s+T('M54 488 C58 530 76 556 112 562','#FFF0C8',5,.7)+E(158,551,6,8,'#9A7038',3)
def item_cesta():
    s=''
    for x,y,rx,ry,a in ((68,526,32,23,-14),(114,522,34,25,10),(92,508,30,21,0)):
        s+=f'<g transform="rotate({a} {x} {y})">'+E(x,y,rx,ry,'#D8964A',4)+T(f'M{x-14} {y-8} q6-8 12-6 M{x+2} {y-12} q8 0 12 8','#F6CE8A',5)+'</g>'
    arco='M44 534 C48 450 134 450 140 534'
    s+=T(arco,L,15)+T(arco,'#A9702C',8)
    s+=P('M34 530 C70 542 114 542 150 530 C146 562 132 576 112 578 L72 578 C52 576 38 562 34 530Z','#B9833F',4.5)
    s+=T('M40 546 C72 558 112 558 144 546 M48 562 C76 570 108 570 136 562 M62 540 l6 36 M92 542 v35 M122 540 l-6 36','#7A4F22',4)
    return s+T('M34 530 C70 544 114 544 150 530',L,13)+T('M34 530 C70 544 114 544 150 530','#C99650',7)

def braco_item(item,pk,c,sb,db,punho,g=0,curta=False):
    """devolve (item atras, braco+item+mao)"""
    pose=POSE[item]
    novo=item in mais.ITENS_NOVOS
    if pose=='haste':
        it=mais.item_novo(item) if novo else {'cajado':item_cajado,'espada':item_espada,'bengala':item_bengala}[item]()
        return it,haste_braco(pk,c,sb,db,punho,g,curta)
    if pose=='abraco':
        it=mais.item_novo(item) if novo else {'pergaminho':item_pergaminho,'tabuas':item_tabuas,'harpa':item_harpa}[item]()
        mao=mao_abraco(pk,punho) if curta is not True else mao_abraco(pk,'none')
        return '',it+mao+manga_abraco(c,sb,punho,db,g,pk,curta)
    it=mais.item_novo(item) if novo else {'lamparina':item_lamparina,'shofar':item_shofar,'cesta':item_cesta,'nada':lambda:''}[item]()
    return '',manga_palma(c,sb,db,g,pk,curta)+it+mao_palma(pk,None if curta is True else punho)

# =============== enfeites de rosto ===============
BRINCOS={'':'Sem','argola':'Argola','gota':'Gota','perola':'Pérola'}
OCULOS={'':'Sem','redondo':'Redondo','quadrado':'Quadrado'}
def brincos(k,f):
    s=''
    ox,oy,rx,ry=f['orelha']
    for x in (ox+2,600-ox-2) if k!='' else ():
        y=oy+30
        if k=='gota': s+=E(x,y,4,4,'#E9C35A',2)+E(x,y+16,8,11,'#E9C35A',3)
        elif k=='argola': s+=f'<circle cx="{x}" cy="{y+12}" r="15" fill="none" stroke="{L}" stroke-width="9"/><circle cx="{x}" cy="{y+12}" r="15" fill="none" stroke="#E9C35A" stroke-width="5"/>'
        else: s+=E(x,y+3,9,9,'#F7F3EA',3)+E(x-3,y,2.6,2.6,'#fff')
    return s
def oculos(k,cy):
    if not k: return ''
    d=[]
    for x in (256,344):
        d.append(f'M{x-35} {cy} a35 33 0 1 0 70 0 a35 33 0 1 0 -70 0' if k=='redondo' else f'M{x-35} {cy-24} q0-6 6-6 h58 q6 0 6 6 v40 q0 14-14 14 h-42 q-14 0-14-14Z')
    s=''.join(F(p,'#BFE3F2',.16)+T(p,'#2A1A14',5) for p in d)
    return s+T(f'M291 {cy-6} q9-8 18 0 M221 {cy-6} L204 {cy-10} M379 {cy-6} L396 {cy-10}','#2A1A14',5)

BOCA=v3.BOCA_NOMES
NARIZ=v3.NARIZ_NOMES
OCULOS=v3.OCULOS
ROUPAS={**{k:v for k,v in ROUPAS.items() if k not in mais.ATUAIS},**roupas.BIB,**roupas.ATUAIS}
ROUPAS.update(hebreu='Túnica hebraica',armadura='Armadura de guerra',pastor='Pastor de ovelhas',sacerdote='Sacerdote',nupcial='Festa hebraica')
BIBLICAS_M=['simples','hebreu','manto','listrada','pastor','pescador','campones','viajante','apostolo','escriba','camelo','sacerdote','sumo','linho','nobre','real','rei','grego','armadura','romano','filisteu']
BIBLICAS_F=['simples','hebreu','vestido','manto','listrada','pastor','pescador','campones','viajante','apostolo','profetisa','linho','nupcial','nobre','real','rainha','grego','romana','armadura','romano','filisteu','camelo','escriba']
def roupas_de(sexo): return (BIBLICAS_F if sexo=='f' else BIBLICAS_M)+list(roupas.ATUAIS_F if sexo=='f' else roupas.ATUAIS_M)
def nome_roupa(k,sexo):
    if k in roupas.ATUAIS: return (roupas.ATUAIS_F if sexo=='f' else roupas.ATUAIS_M)[k]
    return ROUPAS[k]
CABECA['elmo']='Elmo romano'
ITENS['bengala']='Bengala'; POSE['bengala']='haste'
CABECA['capuz']='Capuz'; COBRE.add('capuz'); mais.MOVIMENTOS['continencia']='Continência'
def mao_reta(pk):
    """mao de continencia: dedos juntos e esticados, ponta na testa; origem no punho"""
    d='M-4 -17 C18 -23 46 -20 80 -13 C93 -10 93 4 80 7 C66 10 52 12 40 13 C45 23 41 33 31 29 C20 24 8 20 -4 17Z'
    return F(d,pk['b'])+F('M-4 6 C18 10 50 8 84 3 C78 10 56 11 40 13 C42 22 39 29 32 29 C20 24 8 20 -4 17Z',pk['s'],.6)+T(d[:-1],L,4)+T('M42 -8 C56 -8 70 -6 86 -4 M42 2 C54 2 68 0 84 0 M22 10 C30 14 36 14 40 13',L,2.6,.85)
def ovelha(x,y):
    s=T(f'M{x-16} {y+22} v24 M{x+18} {y+22} v24',L,13)+T(f'M{x-16} {y+22} v22 M{x+18} {y+22} v22','#5A463A',6)
    for dx,dy,r in ((-22,2,22),(2,-10,26),(26,4,22),(-8,14,22),(16,16,21)): s+=E(x+dx,y+dy,r+3.5,r+3.5,L)
    for dx,dy,r in ((-22,2,22),(2,-10,26),(26,4,22),(-8,14,22),(16,16,21)): s+=E(x+dx,y+dy,r,r,'#F7F3EA')
    s+=E(x-40,y-4,18,22,'#6A5446',4)+E(x-58,y-14,11,6,'#6A5446',3.5)+E(x-24,y-16,11,6,'#6A5446',3.5)+E(x-40,y-24,12,8,'#F7F3EA',3)
    return s+E(x-47,y-7,3.4,4,'#fff')+E(x-33,y-7,3.4,4,'#fff')+E(x-47,y-6,2,2.4,L)+E(x-33,y-6,2,2.4,L)+T(f'M{x-45} {y+8} q5 4 10 0',L,2.5)
def item_bengala():
    d='M489 1086 L489 548 C489 512 534 512 536 546'
    return T(d,L,27)+T(d,'#7A4A22',18)+T('M484 1066 V556','#B98048',5)+T('M489 1066 V1084',L,24)+T('M489 1070 V1082','#3A2A1E',15)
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
    base_cab=CAB[a['corCab']][0]
    atras_cab=v3.grisalhar(atras_cab,base_cab,'' if a['grisalho']=='temporas' else a['grisalho'],f'a{uid}')
    frente_cab=v3.grisalhar(frente_cab,base_cab,a['grisalho'],f'f{uid}')
    if k in COBRE:
        atras_cab=''; 
        # debaixo do pano aparece so um pouco de cabelo na testa
        frente_cab='' if (a['cabelo'] in ('careca','calvo') or k=='pano') else P('M198 220 C192 140 232 92 300 92 C368 92 408 140 402 220 C390 170 350 146 304 146 C300 156 296 156 292 146 C250 146 210 170 198 220Z',CAB[a['corCab']][0],4)
    elif k in ('turbante','mitra','coroa','penacho') and a['cabelo'] in ('coque','black','topete','moicano','coque_m','puffs','rabo_alto'):
        atras_cab='' if a['cabelo'] in ('coque','coque_m','puffs') else atras_cab
        if k!='coroa': frente_cab=cabelo('curto',a['corCab'],a['sexo'])[1]
    c,sb,db=PANO[a['cor']]
    punho=a['punho'] or PUNHO.get(a['roupa'],'#E2B654')
    atual=a['roupa'] in mais.ATUAIS
    if atual and not a['punho']: punho=PANO[a['cor']][1]
    if fem and a['corpo']=='musculoso': a['corpo']='forte'   # mulher vai so ate 'forte'
    corpo,alt=a['corpo'],a['altura']; mov=a['movimento']; sent=a['cadeira']; R_=a['roupa']
    mc=roupas.MANGA_COR.get(R_)
    if mc and not (fem and R_=='romano'): c=mc; sb=v3.mix(c,'#1A0A05',.3); db=v3.mix(c,'#FFFFFF',.25)
    if R_=='camelo' and fem: c,sb,db='#8A6B4A','#66492E','#AC8C68'
    if R_=='apostolo': c,sb,db=PANO['linho']
    if R_=='romana': c,sb,db=PANO['branco']
    k_=lambda y:v3.k_de(corpo,y,fem)
    def W(x): return mais.deformar(x,corpo,alt,lambda _c,y:k_(y))
    if R_ in roupas.CURTA or R_ in ('romano','filisteu'): manga='curta'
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
    if R_ in ROUPAS and not atual: boneco+=W(F('M228 430 C244 466 270 496 300 498 C330 496 356 466 372 430 C350 414 330 410 300 410 C270 410 250 414 228 430Z','#F3E8CC')+('' if R_=='pastor' else T('M264 412 C248 415 236 421 226 430',L,4)))  # gola, atras de tudo: sem isto o fundo aparece pelo decote
    boneco+=W(atras_corpo)+(f'<g transform="translate(0 {12 if idoso else 0})">{atras_cab}</g>')
    vestir=W(roupa(R_,a['sexo'],pk,a['cor'],a['cor2'],uid,a)+extra(a['extra'],a['sexo'],a['cor2']))
    det=v3.trapezio(c,corpo,fem)+v3.detalhes_corpo(corpo,fem)
    dx=(k_(470)-1)*72
    padrao=corpo=='medio'
    def mover(x,m): return f'<g transform="translate({m*dx:.1f} 0)">{x}</g>' if dx else x
    def sm(P_,m): return (P_[0]+m*dx,P_[1])
    ombro=lambda m:(300+m*(72*k_(470)-10),488)
    recuo={'gordinho':20,'forte':26,'musculoso':44}.get(corpo,0)  # a mao do aceno nao pode sair do quadro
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
        if a['pulseira']: mao+=T('M62 578 C74 584 92 580 104 570',L,13)+T('M62 578 C74 584 92 580 104 570','#E9BC4A',7)
        if not padrao: return parametrico('aceno',-1)+girar(mover(f'<g transform="translate({recuo} 0)">{mao}</g>',-1),83-dx+recuo,560,bal*13)
        return girar(arm+mao,106,664,bal*7)
    def solto(m,colo=False):
        S=ombro(m)
        if colo: E_,Wp=(300+m*(112*k_(600)),628),(300+m*58,700); ang=m*48
        else:
            folga=max(0,72*k_(600)-72)
            E_,Wp=(300+m*(118+folga*.9+dx*.4),604),(300+m*(126+folga*1.1+dx*.3),700); ang=-m*4
        return v3.braco(S,E_,Wp,corpo,fem,pk,c,sb,manga,punho)+v3.mao_solta(Wp[0],Wp[1]+4,pk,m,1.35 if fem else 1.5,ang)
    item='nada' if mov in ('bencao','atras') else a['item']
    lado_sauda=1 if (mov=='continencia' and item!='nada' and POSE.get(item)=='palma') else -1
    def saudar():
        m=lado_sauda; dy=12 if a['idade']=='idoso' else 0
        arm,W_=v3.braco_sauda(m,dx,dy,corpo,fem,pk,c,sb,manga,punho)
        return arm+f'<g transform="translate({W_[0]} {W_[1]-4}) scale({-m} 1) rotate(-34) scale({1.0 if fem else 1.12})">{mao_reta(pk)}</g>'
    tras=''; frente=''
    if mov=='atras' and sent: frente=solto(-1,True)+solto(1,True)
    elif mov=='atras':
        d='M232 452 C196 470 168 540 158 620 C154 662 178 688 214 676 L262 640 L256 500Z'
        g=mais.GROSSO[corpo]
        b_=engrossar(d,c,g)+F('M166 632 C168 670 190 682 214 668 L240 648 C212 660 184 656 166 632Z',sb)
        tras=W(b_)+W(f'<g transform="translate(600 0) scale(-1 1)">{engrossar(d,c,g)}</g>')
    elif mov=='bencao': frente=acenar()+espelho(acenar())
    elif mov=='continencia':
        if item=='nada': frente=solto(1,sent)
        else:
            atras,br=braco_item(item,pk,c,sb,db,punho,0,curta)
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
        atras,br=braco_item(item,pk,c,sb,db,punho,0,curta)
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
    pesc=P('M262 340 L262 430 C285 450 315 450 338 430 L338 340Z',pk['b'],4)
    pesc+=F('M262 370 C285 405 315 405 338 370 L338 405 C315 430 285 430 262 405Z',pk['s']) if a['rosto']=='classico' else F('M262 366 C285 402 315 402 338 366 L338 400 C315 424 285 424 262 400Z',pk['s'])
    nk=v3.PESCOCO[corpo]/v3.CABECA_SX[corpo]
    h+=f'<g transform="translate(300 0) scale({nk} 1) translate(-300 0)">{pesc}</g>' if nk!=1 else pesc
    ox,oy,rx,ry=f['orelha']
    h+=E(ox,oy,rx,ry,pk['b'],4)+E(600-ox,oy,rx,ry,pk['b'],4)+P(f['d'],pk['b'],4.5)
    h+=F(f['sombra'],pk['s'],f['op'])+E(*f['brilho'],pk['l'],0,.6)
    bar,bigode=barba(bk,cor_bar,f)
    barbudo=bk in ('cheia','longa','curta','bigode')
    gb=a['grisalho'] if a['grisBarba'] is None else a['grisBarba']
    bar=v3.grisalhar(bar,CAB[cor_bar][0],gb,f'b{uid}',((218,300),(382,300)),70,True)
    bigode=v3.grisalhar(bigode,CAB[cor_bar][0],'' if gb=='temporas' else gb,f'm{uid}',barba=True)
    boc=boca(a['boca'],a['labios'],pk,fem,barbudo)
    if a['idade']=='jovem': boc=f'<g transform="translate(300 322) scale(.9) translate(-300 -326)">{boc}</g>'
    if bk=='rala': bar=f'<clipPath id="r{uid}"><path d="{f["d"]}"/></clipPath><g clip-path="url(#r{uid})">{bar}</g>'
    # a boca fica sempre por cima da barba e do bigode (menos no desenho aprovado do pastor, onde nao se tocam)
    h+=bar+(boc+bigode if bk=='cheia' and a['boca']=='dentes' else bigode+boc)
    nome,rx,ry,iris,ey,ex,forma,dobra=OLHOS[a['olho']]
    if a['idade']=='jovem': rx,ry,iris,ey=rx*1.17,ry*1.2,iris*1.2,ey+6
    pisca=a['fase'] is not None and .46<a['fase']<.56
    h+=''.join(olho(x,ey,rx,ry,iris,OLHO_COR[a['corOlho']],pk,forma,m,a['cilios'],uid,v3.desvio(a['estrabismo'],m,iris or 10),pisca) for x,m in ((ex,-1),(600-ex,1)))
    if dobra:
        for x,m in ((ex,-1),(600-ex,1)): h+=T(f'M{x-rx*.9} {ey-ry*.95+(-4*m if forma=="p" else 0)} C{x-rx*.4} {ey-ry-9} {x+rx*.4} {ey-ry-9} {x+rx*.9} {ey-ry*.95+(4*m if forma=="p" else 0)}',pk['s'],3.5)
    nz=nariz(a['nariz'],pk)
    if a['idade']=='jovem': nz=f'<g transform="translate(300 282) scale(.74) translate(-300 -276)">{nz}</g>'
    h+=sobrancelha(a['sobr'],cor_sob)+nz
    if a['argola']: 
        x={'largo':281,'redondo':284}.get(a['nariz'],289)
        h+=f'<circle cx="{x}" cy="297" r="8" fill="none" stroke="{L}" stroke-width="6"/><circle cx="{x}" cy="297" r="8" fill="none" stroke="#E9C35A" stroke-width="3"/>'
    rxx,ryy,op=f['rubor']
    if a['idade']=='jovem': op=min(.75,op*1.8); ryy+=6
    h+=E(rxx,ryy,20 if rxx==236 and a['rosto']=='classico' else 19,11,pk['rubor'],0,op)+E(600-rxx,ryy,20 if a['rosto']=='classico' else 19,11,pk['rubor'],0,op)
    h+=marcas(a['marcas'],pk)
    # faixa da mulher fica sob a tranca
    if k=='tiara' and a['cabelo']=='tranca':
        cap=v3.grisalhar(calota(*CAB[a['corCab']]),base_cab,a['grisalho'],f't{uid}'); h+=cap+cabeca_frente(k,corcab,a['cor2'])+v3.grisalhar(tranca(*CAB[a['corCab']]),base_cab,'' if a['grisalho']=='temporas' else a['grisalho'],f'u{uid}')
    else: h+=frente_cab+cabeca_frente(k,corcab,a['cor2'])
    if a['idade']=='idoso': h+=v3.rugas(pk,f['queixo'])
    h+=v3.oculos(a['oculos'],a['corOculos'],a['lente'],ex,ey)
    if k not in COBRE: h+=brincos(a['brincos'],f)
    hx=v3.CABECA_SX[corpo]; hy=1.02
    if a['idade']=='jovem': hx*=1.13; hy*=1.035
    if corpo=='gordinho' and bk in ('sem','bigode','bigode_fino','rala'): h+=T(f'M264 {f["queixo"]+12} Q300 {f["queixo"]+34} 336 {f["queixo"]+12}',L,3.5,.6)
    boneco+=f'<g transform="translate(300 {432 if idoso else 420}) scale({1.02*hx:.3f} {hy:.3f}) translate(-300 -420)">{h}</g>'
    if mov=='continencia': boneco+=saudar()
    if a['idade']=='jovem' and not sent:   # corpo mais baixo e estreito, cabeca proporcionalmente maior
        boneco=f'<g transform="translate(300 1092) scale(.92 .91) translate(-300 -1092)">{boneco}</g>'
    pulo=-46 if mov=='alegria' else 0
    if pulo: boneco=boneco.replace('opacity="0.14"','opacity="0.07"')
    if fase is not None:
        if mov=='alegria': pulo=-46*abs(math.sin(2*math.pi*fase))
        else: pulo=-4*(1-math.cos(2*math.pi*fase))/2
    if fase is not None and mov=='alegria' and not sent:   # na animacao a sombra fica no chao
        sombra_chao=re.search(r'<ellipse[^>]*opacity="0.07"[^>]*/>',boneco)
        if sombra_chao:
            boneco=boneco.replace(sombra_chao.group(0),'')
            s+=f'<g transform="translate(0 {-sobe:.1f})">{sombra_chao.group(0)}</g>'
    if sobe or pulo: boneco=f'<g transform="translate(0 {pulo-sobe:.1f})">{boneco}</g>'
    ef=mais.efeito(a['efeito'])
    if fase is not None and ef: ef=f'<g transform="translate({7*math.sin(2*math.pi*fase):.1f} {-12*math.cos(2*math.pi*fase):.1f})">{ef}</g>'
    if sent: s+=v3.cadeira_atras()
    s+=boneco
    if a['ovelha']: s+=f'<g transform="translate({118 if sent else 116} 1038) scale(1.4)">{ovelha(0,0)}</g>'
    s+=ef
    if mov=='alegria': s+=T('M70 1030 q-26 26 -6 60 M530 1030 q26 26 6 60 M110 1064 q-10 14 0 30 M490 1064 q10 14 0 30','#C29B52',9)
    return s

def fundo_app(k):
    f=FUNDOS[k].replace('<rect x="-90" width="480" height="420"','<rect x="-90" y="-40" width="480" height="460"')
    if k=='templo':   # colunas para dentro do quadro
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
    # o grupo do boneco foi deslocado por -sobe: traz o colo de volta ao chao da cadeira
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

if __name__=='__main__':
    foto('<div style="display:flex">'+avatar(PRESETS['mulher'])+avatar(PRESETS['jovem'])+'</div>','Avatar-mulher-jovem.png',1160,1100)
