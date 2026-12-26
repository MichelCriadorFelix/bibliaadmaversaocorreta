# roupas atuais (homem: calca; mulher: SEMPRE saia ou vestido) e biblicas novas
import math
from d import L,P,F,T,E
import mais, v3
from v3 import mix

ATUAIS_M={'social':'Terno','terno_slim':'Terno slim','terno_classico':'Terno de pastor','camisa':'Camisa social','camisa_curta':'Camisa manga curta','polo':'Polo','camiseta':'Camiseta',
          'sueter':'Suéter','jaqueta':'Jaqueta','colete':'Colete','moletom':'Moletom'}
ATUAIS_F={'social':'Terninho e saia','camisa':'Camisa e saia','camisa_curta':'Camisa curta e saia','polo':'Polo e saia','camiseta':'Camiseta e saia','blusa_saia':'Blusa e saia',
          'blusa_laco':'Blusa com laço','blusa_babado':'Blusa de babado','blazer':'Blazer e saia','cardigan':'Cardigã e saia','sueter':'Suéter e saia','jaqueta':'Jaqueta e saia',
          'vestido_midi':'Vestido evasê','vestido_rodado':'Vestido rodado','vestido_reto':'Vestido reto','vestido_longo':'Vestido longo','vestido_plissado':'Vestido plissado',
          'vestido_envelope':'Vestido transpassado','vestido_gola':'Vestido com gola','vestido_social':'Vestido de festa'}
ATUAIS={**ATUAIS_F,**ATUAIS_M}
CALCAS={'social':'Social','slim':'Justa','jeans':'Jeans','sarja':'Sarja','cargo':'Cargo','larga':'Reta larga','moletom':'Moletom'}
SAIAS={'evase':'Evasê','lapis':'Lápis','plissada':'Plissada','rodada':'Rodada','longa':'Longa','babados':'Em babados','jeans':'Jeans'}
ESTAMPAS={'lisa':'Lisa','listras':'Listras','xadrez':'Xadrez','poa':'Bolinhas','floral':'Florida'}
CINTOS={'auto':'Do modelo','':'Sem cinto','couro':'Couro','preto':'Preto','dourado':'Dourado','trancado':'Trançado'}
GRAVATAS={'auto':'Do modelo','':'Sem gravata','comum':'Comum','fina':'Fina','borboleta':'Borboleta','listrada':'Listrada'}
CURTA=('polo','camiseta','camisa_curta')

def estampa(k,cor,uid):
    if k=='lisa': return '',cor
    claro=mix(cor,'#FFFFFF',.55) if sum(int(cor[i:i+2],16) for i in (1,3,5))<560 else mix(cor,'#3A1408',.4)
    i=f'es{uid}'; w=h=34; inner=''
    if k=='listras': w=h=22; inner=f'<rect width="7" height="22" fill="{claro}"/>'
    if k=='xadrez': inner=f'<rect width="12" height="34" fill="{claro}" opacity=".45"/><rect width="34" height="12" fill="{claro}" opacity=".45"/><path d="M24 0V34M0 24H34" stroke="{claro}" stroke-width="2.5" fill="none"/>'
    if k=='poa': inner=f'<circle cx="9" cy="9" r="5" fill="{claro}"/><circle cx="26" cy="26" r="5" fill="{claro}"/>'
    if k=='floral':
        w=h=52
        for x,y,c in ((13,13,claro),(39,38,'#F6C453')):
            inner+=''.join(f'<circle cx="{x+7*math.cos(a*1.2566):.1f}" cy="{y+7*math.sin(a*1.2566):.1f}" r="5" fill="{c}"/>' for a in range(5))+f'<circle cx="{x}" cy="{y}" r="4" fill="#8A2A2A"/>'
        inner+='<path d="M36 10 q7-4 10 2 q-7 4-10-2 M8 40 q7-4 10 2 q-7 4-10-2" fill="#7FA862"/>'
    return f'<pattern id="{i}" patternUnits="userSpaceOnUse" width="{w}" height="{h}"><rect width="{w}" height="{h}" fill="{cor}"/>{inner}</pattern>',f'url(#{i})'

def cinto(k,y):
    if not k: return ''
    cor={'couro':'#7A4A22','preto':'#1E1A18','dourado':'#E9BC4A','trancado':'#B98A52'}[k]
    r=P(f'M225 {y-13} C270 {y+2} 330 {y+2} 375 {y-13} L377 {y+15} C330 {y+31} 270 {y+31} 223 {y+15}Z',cor,4)
    if k=='trancado': return r+T(f'M236 {y} l14 14 l14-10 l14 12 l14-10 l14 12 l14-12 l14 10 l14-14',mix(cor,'#3A1408',.45),4)
    return r+P(f'M286 {y-6} h28 v30 h-28Z','#D9A93C' if k!='dourado' else '#FFF0B8',4)+T(f'M295 {y+9} h10',L,4)
def gravata(k,cor,fv):
    if not k: return ''
    if k=='borboleta': return P('M300 478 L268 462 Q262 478 268 496 L300 482 L332 496 Q338 478 332 462Z',cor,4)+E(300,480,9,11,cor,3.5)
    lg={'comum':14,'fina':8,'listrada':15}[k]
    r=P(f'M{300-lg*.8} 470 h{lg*1.6} l-4 16 L{300+lg} {fv-26} L300 {fv-2} L{300-lg} {fv-26} L{300-lg*.8+4} 486Z',cor,3.5)
    if k=='listrada': r+=''.join(T(f'M{300-lg*.5} {y+8} L{300+lg*.55} {y-4}','#F4EFE4',5) for y in range(496,int(fv)-30,24))
    return r+T(f'M{300-lg*.6} 486 h{lg*1.2}',L,3)

def saia(k,cor,s,d,fill,defs):
    fim={'evase':950,'lapis':915,'plissada':955,'rodada':920,'longa':1025,'babados':980,'jeans':935}[k]
    roda={'evase':46,'lapis':-2,'plissada':54,'rodada':104,'longa':40,'babados':62,'jeans':14}[k]
    ql=232-max(roda,0)*.4; qr=600-ql
    forma=f'M232 622 C270 638 330 638 368 622 C{qr+6} 700 {368+roda} {fim-110} {372+roda} {fim} C340 {fim+20} 260 {fim+20} {228-roda} {fim} C{232-roda} {fim-110} {ql-6} 700 232 622Z'
    r=defs+P(forma,fill,5)
    r+=F(f'M248 664 C{236-roda*.4} 790 {240-roda} 880 {234-roda} {fim-4} L{268-roda*.8} {fim+6} C{252-roda*.4} 880 256 780 270 668Z',s,.75)
    if k=='plissada':
        for i in range(1,8):
            t=i/8; xa=236+128*t; xb=(232-roda)+(136+2*roda)*t
            r+=T(f'M{xa} 640 L{xb} {fim+4+12*math.sin(math.pi*t)}',L,3.2,.65)+T(f'M{xa+8} 650 L{xb+11} {fim-2+12*math.sin(math.pi*t)}',d,4,.8)
    elif k=='babados':
        for y,w in ((740,.34),(850,.66),(fim-8,1.0)):
            x0=232-roda*w-6; x1=600-x0; n=8; p=(x1-x0)/n
            r+=P(f'M{x0} {y-24} L{x1} {y-24} L{x1+5} {y+10}'+''.join(f' q{-p/2} 24 {-p} 0' for i in range(n))+' Z',fill,4)+T(f'M{x0+8} {y-20} H{x1-8}',s,5,.8)
    elif k=='jeans':
        r+=T(f'M300 646 V{fim+8}',L,3.5)+T(f'M310 648 V{fim}','#D9A24A',3)+T(f'M246 652 q4 46 46 46 M354 652 q-4 46 -46 46 M{232-roda+6} {fim-16} C260 {fim+4} 340 {fim+4} {368+roda-6} {fim-16}','#D9A24A',3.5)
        for y in (690,740): r+=E(300,y,6,6,'#C9A04A',3)
    elif k=='lapis':
        r+=T(f'M300 {fim-90} V{fim+10}',L,4)+T(f'M256 668 C252 760 254 850 258 {fim-4} M344 668 C348 760 346 850 342 {fim-4}',d,4)
    else:
        r+=T(f'M282 668 C270 780 {266-roda*.5} 880 {262-roda*.6} {fim+8} M322 668 C336 780 {338+roda*.4} 880 {344+roda*.6} {fim+8}',d,4.5)
        if k=='rodada': r+=T(f'M300 668 C300 800 298 870 300 {fim+14} M258 670 C232 760 {210-roda*.4} 850 {200-roda*.6} {fim-2} M342 670 C368 760 {390+roda*.4} 850 {400+roda*.6} {fim-2}',d,4)
    return r,fim

def atual(k,a,pk,PANO,uid):
    fem=a['sexo']=='f'; corpo=a['corpo']
    if fem and k not in ATUAIS_F: k='camisa'
    if not fem and k not in ATUAIS_M: k='camisa'
    c,s,d=PANO[a['cor']]; c2,s2,d2=PANO[a['cor2']]
    vestido=k.startswith('vestido'); terno=k in ('social','terno_slim','terno_classico','blazer'); r=''
    if not fem:
        ck=a['calca'] or {'social':'social','terno_classico':'larga','terno_slim':'slim','camisa':'social','camisa_curta':'sarja','polo':'sarja','camiseta':'jeans','sueter':'sarja','jaqueta':'jeans','colete':'social','moletom':'moletom'}[k]
        if a['corCalca']: cc=PANO[a['corCalca']]
        elif terno: cc=PANO[a['cor']]
        else: cc=PANO['jeans'] if ck=='jeans' else PANO[a['cor2']]
        sap={'terno_classico':'#5A3018','camiseta':'#F1EEE8','moletom':'#F1EEE8','jaqueta':'#4A2A16','polo':'#6B3A1E','camisa_curta':'#6B3A1E','sueter':'#6B3A1E'}.get(k,'#201512')
        bico=8 if k=='terno_slim' else 0
        r+=mais._sapato(258,1,sap,bico)+mais._sapato(342,-1,sap,bico)+v3.calca(ck,cc[0],cc[1],cc[2],corpo,pk['b'])
    elif vestido:
        e,fill=estampa(a['estampa'],c,uid)
        tipo={'vestido_midi':'evase','vestido_rodado':'rodada','vestido_reto':'lapis','vestido_longo':'longa','vestido_plissado':'plissada','vestido_envelope':'evase','vestido_gola':'evase','vestido_social':'longa'}[k]
        sv,fim=saia(tipo,c,s,d,fill,e)
        sap='#B98A34' if k=='vestido_social' else '#3A1C14'
        r+=v3.pernas_nuas(pk,corpo,True,min(fim-20,1000))+mais._sapatilha(266,1,sap)+mais._sapatilha(334,-1,sap)+sv
    else:
        tipo=a['saia'] or {'social':'lapis','camisa':'evase','camisa_curta':'evase','polo':'jeans','camiseta':'jeans','blusa_saia':'evase','blusa_laco':'lapis','blusa_babado':'rodada','blazer':'lapis','cardigan':'plissada','sueter':'longa','jaqueta':'longa'}.get(k,'evase')
        if a['corSaia']: cs=PANO[a['corSaia']]
        elif terno: cs=PANO[a['cor']]
        else: cs=PANO['jeans'] if tipo=='jeans' else PANO[a['cor2']]
        sv,fim=saia(tipo,cs[0],cs[1],cs[2],cs[0],'')
        sap='#F1EEE8' if k=='camiseta' else '#3A1C14'
        r+=v3.pernas_nuas(pk,corpo,True,min(fim-20,1000))+mais._sapatilha(266,1,sap)+mais._sapatilha(334,-1,sap)+sv
    e,fill=('',c) if (terno or k=='jaqueta') else estampa(a['estampa'],c,f'{uid}t')
    r+=e
    cint=a['cinto']
    if terno:
        barra=680 if fem else {'terno_classico':752,'terno_slim':690,'social':722,'blazer':700}[k]
        r+=P(mais._tronco(a['sexo'],barra),c,5)+F(f'M232 470 C216 560 226 640 230 {barra-6} L248 {barra+2} C244 600 246 530 252 480Z',s)
        fv=590 if k!='terno_classico' else 610
        e2,f2=estampa(a['estampa'],'#F7F5F0',f'{uid}c')
        r+=e2+P(f'M252 444 L300 {fv} L348 444 C330 464 316 470 300 470 C284 470 270 464 252 444Z',f2,4)
        if k=='terno_classico':
            r+=P(f'M262 512 L300 {fv} L338 512 L346 {barra-30} L300 {barra-6} L254 {barra-30}Z',s,4)
            for y in (636,672,708): r+=E(300,y,6,6,'#D9B25A',2.5)
        if not fem:
            g=a['gravata'] if a['gravata']!='auto' else {'terno_slim':'fina'}.get(k,'comum')
            r+=gravata(g,PANO[a['corGravata']][0] if a['corGravata'] else c2,fv)
        abre={'terno_slim':22,'social':30,'terno_classico':44,'blazer':30}[k]
        for m in (1,-1):
            X=lambda x:300+(x-300)*m
            r+=P(f'M{X(250)} 440 L{X(300)} {fv+4} L{X(300-abre)} {fv-24} L{X(300-abre-18)} 530 L{X(300-abre-4)} 520 L{X(236)} 446Z',c,4)+T(f'M{X(250)} 440 L{X(300-abre-4)} 520',d,3)
        r+=T(f'M300 {fv+4} V{barra+6}',L,4)
        for y in ((fv+40,) if k!='social' else (fv+36,fv+84)): r+=E(312,y,7,7,'#201410' if a['cor']!='preto' else '#8A8A8A',2.5)
        r+=T(f'M246 {barra-70} h36 M318 {barra-70} h36',s if a['cor']!='preto' else d,5)
        if k in ('terno_classico','social'): r+=P('M330 536 l28 -6 v10 l-10 6 -6 -5 -6 8Z','#F7F5F0',3)
        return r+(cinto(cint,640) if cint not in ('auto','') and k=='blazer' else '')
    decote=P('M270 444 L300 500 L330 444 C318 456 310 460 300 460 C290 460 282 456 270 444Z',pk['b'],3)
    colarinho=lambda cor_:''.join(P(f'M{300+(254-300)*m} 434 L300 500 L{300+(276-300)*m} 512 L{300+(236-300)*m} 452Z',cor_,4) for m in (1,-1))
    botoes=lambda y0,y1:T(f'M300 {y0} V{y1+14}',L,3.5)+''.join(E(300,y,5,5,'#F7F5F0',2.5) for y in range(y0+22,y1,38))
    careca_gola=P('M258 436 C268 476 332 476 342 436 C326 452 312 458 300 458 C288 458 274 452 258 436Z',pk['b'],3.5)
    barra=648 if fem else 662
    if not vestido:
        r+=P(mais._tronco(a['sexo'],barra),fill,5)+F(f'M232 472 C218 550 226 610 230 {barra-6} L248 {barra+2} C244 590 246 530 252 482Z',s,.8)
        r+=T('M262 620 q14 10 26 2 M344 560 q-12 14-26 14',d,4)
    else:
        r+=P(mais._tronco('f',640),fill,5)+F('M232 472 C218 550 226 610 230 634 L248 642 C244 590 246 530 252 482Z',s,.8)
    cint_auto='' if fem else {'polo':'couro','camisa':'couro','camisa_curta':'couro','camiseta':'preto','colete':'couro'}.get(k,'')
    cg=PANO[a['corGravata']][0] if a['corGravata'] else c2
    if k in ('camisa','camisa_curta','polo'):
        r+=decote+colarinho(fill if k!='polo' else c)+botoes(500,barra if k!='polo' else 570)
        r+=T('M322 540 h34 v30 h-34z' if k!='polo' else 'M322 540 h30',d,3.5)
        if not fem and a['gravata'] not in ('auto','') and k!='polo': r+=gravata(a['gravata'],cg,628)+colarinho(fill)
    elif k=='camiseta':
        r+=careca_gola+T('M250 440 C262 490 338 490 350 440',s,9)+T('M276 560 h48 M300 534 v66','#F7F5F0',11)
    elif k=='moletom':
        r+=P('M240 436 C232 500 262 526 300 526 C338 526 368 500 360 436 C348 470 326 486 300 486 C274 486 252 470 240 436Z',s,4.5)+T('M284 508 l-4 64 M316 508 l4 58','#F4EFE4',6)
        r+=P('M252 590 H348 L362 648 C320 660 280 660 238 648Z',c,4)+P(f'M224 {barra-18} C270 {barra-2} 330 {barra-2} 376 {barra-18} L376 {barra+8} C330 {barra+22} 270 {barra+22} 224 {barra+8}Z',s,4)
    elif k=='sueter':
        r+=decote+colarinho('#F7F5F0')+P('M240 438 L300 548 L360 438 L348 434 L300 522 L252 434Z',s,3.5)
        r+=P(f'M224 {barra-22} C270 {barra-6} 330 {barra-6} 376 {barra-22} L376 {barra+8} C330 {barra+22} 270 {barra+22} 224 {barra+8}Z',s,4)+T(f'M240 {barra-10}v22 M264 {barra-4}v22 M288 {barra}v22 M312 {barra}v22 M336 {barra-4}v22 M360 {barra-10}v22',d,4)
        if not fem and a['gravata'] not in ('auto',''): r+=gravata(a['gravata'],cg,532)
    elif k=='jaqueta':
        dentro=PANO['branco' if a['cor']!='branco' else 'cinza'][0]
        r+=P('M262 438 L300 500 L338 438 L346 662 C316 670 284 670 254 662Z',dentro,4)+careca_gola
        for m in (1,-1):
            X=lambda x:300+(x-300)*m
            r+=P(f'M{X(252)} 436 L{X(272)} 520 L{X(248)} 512 L{X(232)} 446Z',c,4)+T(f'M{X(262)} 500 V{barra+6}',L,5)+T(f'M{X(254)} 520 V{barra}','#D9A24A',3)+P(f'M{X(232)} 548 h{26*m} v26 h{-26*m}Z',c,3.5)
            for y in (556,600,644): r+=E(X(254),y,5,5,'#C9A04A',2.5)
    elif k=='colete':
        r+=decote+colarinho(fill)
        r+=gravata(a['gravata'] if a['gravata']!='auto' else 'comum',cg,620)
        cv=PANO[a['cor2']] if a['cor2']!=a['cor'] else PANO['preto']
        r+=P('M236 446 L262 436 C266 500 284 540 300 560 C316 540 334 500 338 436 L364 446 C376 510 368 590 370 650 L300 690 L230 650 C232 590 224 510 236 446Z',cv[0],5)
        r+=T('M300 562 V686',L,4)+''.join(E(312,y,6,6,'#D9B25A',2.5) for y in (584,618,652))+T('M244 600 h34 M322 600 h34',cv[1],5)
    elif k=='blusa_saia':
        r+=P('M262 438 C274 484 326 484 338 438 C324 452 312 458 300 458 C288 458 276 452 262 438Z',pk['b'],3.5)+T('M254 442 C270 494 330 494 346 442','#F7F5F0',8)+E(300,490,9,9,'#E9BC4A',3.5)
    elif k=='blusa_laco':
        r+=P('M266 440 C276 458 324 458 334 440 L330 432 C318 444 282 444 270 432Z',c2,4)
        r+=P('M292 468 L270 552 L288 556 L300 480 L312 556 L330 552 L308 468Z',c2,4)+P('M300 462 C270 436 246 452 256 476 C266 492 288 478 300 466 C312 478 334 492 344 476 C354 452 330 436 300 462Z',c2,4)+E(300,464,11,10,c2,4)
    elif k=='blusa_babado':
        r+=P('M262 438 C274 476 326 476 338 438 C324 450 312 456 300 456 C288 456 276 450 262 438Z',pk['b'],3.5)
        for y,w in ((470,70),(510,62)):
            p=2*w/6
            r+=P(f'M{300-w} {y-18} C{300-w*.4} {y+14} {300+w*.4} {y+14} {300+w} {y-18} L{300+w} {y+6}'+''.join(f' q{-p/2} 22 {-p} 0' for i in range(6))+' Z',fill,3.5)
    elif k=='cardigan':
        inner=PANO['branco' if a['cor']!='branco' else 'rosa'][0]
        r+=P('M258 438 L300 560 L342 438 L344 660 C316 668 284 668 256 660Z',inner,4)+P('M266 438 C276 468 324 468 334 438 C322 450 312 454 300 454 C288 454 278 450 266 438Z',pk['b'],3)
        for m in (1,-1):
            X=lambda x:300+(x-300)*m
            r+=T(f'M{X(256)} 436 C{X(262)} 520 {X(280)} 560 {X(280)} {barra+10}',L,17)+T(f'M{X(256)} 436 C{X(262)} 520 {X(280)} 560 {X(280)} {barra+10}',s,10)
        for y in (572,606,640): r+=E(280,y,6,6,'#F4EFE4',2.5)
    elif vestido:
        if k=='vestido_envelope':
            r+=P('M262 438 L300 534 L338 438 C324 448 312 452 300 452 C288 452 276 448 262 438Z',pk['b'],3.5)+T('M256 436 L352 610 M344 436 L292 540',L,17)+T('M256 436 L352 610 M344 436 L292 540',c2,10)
            r+=P('M340 620 q30 6 30 44 q-14-4-18-18 q-4 24-18 34 q-4-30 6-56Z',c2,3.5)
        elif k=='vestido_gola':
            r+=botoes(466,620)+P('M300 452 C288 430 262 434 244 448 C254 480 284 484 300 462 C316 484 346 480 356 448 C338 434 312 430 300 452Z','#F7F5F0',4)
        elif k=='vestido_social':
            r+=P('M248 436 C264 500 336 500 352 436 C330 458 314 464 300 464 C286 464 270 458 248 436Z',pk['b'],3.5)+T('M242 442 C260 516 340 516 358 442','#E9BC4A',9)
            for x,y in ((262,540),(338,546),(300,580),(254,730),(344,780),(286,860),(236,930),(370,900),(316,960)): r+=T(f'M{x} {y-9} v18 M{x-9} {y} h18','#FFE9A0',3.5)
        elif k=='vestido_reto':
            r+=P('M264 440 C274 466 326 466 336 440 C322 450 312 454 300 454 C288 454 278 450 264 440Z',pk['b'],3.5)+T('M256 444 C272 480 328 480 344 444',c2,9)
        else:
            r+=P('M262 440 C270 470 330 470 338 440 C322 452 312 456 300 456 C288 456 278 452 262 440Z',pk['b'],3.5)+T('M254 444 C268 486 332 486 346 444','#F7F5F0',8)
        r+=P('M228 616 C270 632 330 632 372 616 L376 650 C330 668 270 668 224 650Z','#E9BC4A' if k=='vestido_social' else c2,4)
    cf=cint_auto if cint=='auto' else cint
    return r+(cinto(cf,626 if vestido else 640) if cf else '')

# ===================== biblicas novas =====================
BIB={'sumo':'Sumo sacerdote','romano':'Soldado romano','filisteu':'Guerreiro filisteu','camelo':'Profeta (pele de camelo)','apostolo':'Apóstolo','escriba':'Escriba','campones':'Semeador','rei':'Rei','rainha':'Rainha','profetisa':'Profetisa','romana':'Dama romana'}
MANGA_COR={'sumo':'#2F4A8A','romano':'#9E2B20','filisteu':'#6E4A8A','camelo':'#8E6338'}
def manto(cor,fem):
    c,s,_=cor
    return P('M224 424 C150 446 112 560 104 700 C96 830 84 930 70 996 C140 1018 460 1018 530 996 C516 930 504 830 496 700 C488 560 450 446 376 424Z',c,5)+F('M200 452 C148 530 140 720 108 910 L98 990 L176 1002 C186 820 186 560 222 452Z',s)+F('M400 452 C452 530 460 720 492 910 L502 990 L424 1002 C414 820 414 560 378 452Z',s)
def biblica(k,a,pk,PANO,pe):
    fem=a['sexo']=='f'; corpo=a['corpo']
    c,s,d=PANO[a['cor']]; c2,s2,d2=PANO[a['cor2']]; ouro='#E9BC4A'
    longa='M222 424 C240 470 270 495 300 498 C330 495 360 470 378 424 C398 560 408 850 420 1030 C380 1050 330 1042 300 1036 C270 1042 220 1050 180 1030 C192 850 202 560 222 424Z'
    if fem: longa='M224 424 C244 452 272 466 300 468 C328 466 356 452 376 424 C392 500 374 580 368 634 C396 740 418 900 432 1030 C390 1054 340 1036 300 1042 C256 1052 210 1056 168 1030 C182 900 204 740 232 634 C226 580 208 500 224 424Z'
    def base_longa(cor,sb,db,barra):
        return pe(248 if fem else 240,1,pk)+pe(352 if fem else 360,-1,pk)+P(longa,cor,5)+F('M236 650 C212 770 196 900 190 1028 L234 1036 C228 890 244 760 262 672Z',sb)+T('M278 690 C270 800 276 920 264 1030 M326 690 C338 800 332 930 348 1028',db,4.5)+T('M184 1012 C220 1032 268 1022 300 1020 C332 1018 380 1032 418 1012',barra,11)
    def faixa(cor,fio,y=632):
        return P(f'M222 {y-6} C260 {y+10} 340 {y+10} 378 {y-6} L381 {y+34} C340 {y+52} 260 {y+52} 219 {y+34}Z',cor,4)+T(f'M222 {y+14} C262 {y+30} 338 {y+30} 379 {y+14}',fio,6)
    pernas=lambda y0: v3.pernas_nuas(pk,corpo,False,y0)+pe(256,1,pk)+pe(344,-1,pk)
    if k=='sumo':
        r=base_longa('#2F4A8A','#20355C','#4C6A9E',ouro)
        for i,x in enumerate(range(192,412,27)): r+=E(x,1030+(6 if 1<i<6 else 2),10,13,'#B3202A' if i%2 else ouro,3.5)
        r+=P('M250 470 L350 470 L368 840 C330 858 270 858 232 840Z','#F4EFE4',4.5)
        for x,cor in ((262,ouro),(282,'#B3202A'),(300,'#5E3478'),(318,'#B3202A'),(338,ouro)): r+=T(f'M{x} 650 L{300+(x-300)*1.5} 846',cor,9)
        r+=faixa(ouro,'#B3202A',628)
        for x in (246,354): r+=T(f'M{x} 438 L{300+(x-300)*.82} 540',L,30)+T(f'M{x} 438 L{300+(x-300)*.82} 540','#C9A04A',20)+E(x,452,15,13,'#2F6B45',4)
        r+=T('M258 530 L236 448 M342 530 L364 448',ouro,6)+P('M246 516 h108 v112 c-32 9 -76 9 -108 0Z',ouro,5)
        for i,g in enumerate(('#C0392B','#1E9E5A','#2468B4','#7D3C98','#E08E0B','#0E8F7E','#D6453D','#3498DB','#27AE60','#8E44AD','#D4AC0D','#16A085')):
            r+=f'<rect x="{260+(i%3)*30}" y="{528+(i//3)*24}" width="22" height="17" rx="5" fill="{g}" stroke="{L}" stroke-width="2.5"/>'
        return r
    if k=='romano':
        if not fem:
            r=pernas(860)
            for x in (256,344): r+=T(f'M{x-20} 940 L{x+20} 975 M{x+20} 940 L{x-20} 975 M{x-18} 985 L{x+18} 1015 M{x+18} 985 L{x-18} 1015','#6B3A1E',7)
            r+=P('M226 620 C270 636 330 636 374 620 C388 720 392 810 398 884 C340 900 260 900 202 884 C208 810 212 720 226 620Z','#9E2B20',5)
        else: r=base_longa('#9E2B20','#6E1A12','#C4503F',ouro)
        for x in range(216,384,28): r+=P(f'M{x} 640 h26 l4 {110+(x%56)/4} q-17 14 -34 0Z','#7A4A26',4)+E(x+14,746,6,6,ouro,2.5)
        r+=P('M222 432 C244 458 272 470 300 472 C328 470 356 458 378 432 L390 500 C374 570 376 610 374 646 C330 672 270 672 226 646 C224 610 226 570 210 500Z','#B9C1CC',5)
        for y in (522,556,590,622): r+=T(f'M226 {y} C262 {y+16} 338 {y+16} 374 {y}',L,5)+T(f'M230 {y+9} C264 {y+24} 336 {y+24} 370 {y+9}','#E6EBF0',4)
        r+=T('M300 472 V660',L,4)
        for m in (1,-1):
            X=lambda x:300+(x-300)*m
            for i in range(3): r+=P(f'M{X(214-i*4)} {440+i*24} Q{X(250)} {420+i*26} {X(282)} {446+i*24} L{X(280)} {466+i*24} Q{X(248)} {446+i*26} {X(212-i*4)} {464+i*24}Z','#B9C1CC',3.5)
        return r+faixa('#6B3A1E',ouro,634)
    if k=='filisteu':
        if not fem:
            r=pernas(840)
            for x in (256,344): r+=P(f'M{x-21} 930 C{x-18} 960 {x-15} 990 {x-14} 1014 L{x+14} 1014 C{x+15} 990 {x+18} 960 {x+21} 930Z','#B98A34',4)+T(f'M{x} 938 V1008','#FFE08A',5)
            r+=P('M226 620 C270 636 330 636 374 620 L400 836 C380 870 350 846 326 874 C312 850 288 850 274 874 C250 846 220 870 200 836Z','#E8D9B5',5)
            r+=T('M206 806 C260 830 340 830 394 806','#6E4A8A',14)+T('M214 776 C262 798 338 798 386 776','#B3362A',9)+T('M238 660 L226 836 M300 670 V846 M362 660 L374 836','#C9B68A',5)
        else: r=base_longa('#6E4A8A','#4E3264','#8F6AAC','#E8D9B5')
        r+=P('M224 428 C244 456 272 470 300 472 C328 470 356 456 376 428 L392 500 C374 560 376 606 374 646 C330 670 270 670 226 646 C224 606 226 560 208 500Z','#B98A34',5)
        for j,y in enumerate(range(490,650,22)):
            for x in range(232+(j%2)*12,372,24): r+=T(f'M{x-11} {y} q11 17 22 0','#6E4A12',4)
        return r+T('M236 444 L364 640 M364 444 L236 640',L,17)+T('M236 444 L364 640 M364 444 L236 640','#6B3A1E',10)+E(300,542,22,22,ouro,4)+faixa('#B3362A',ouro,634)
    if k=='camelo':
        pelo,sb,luz='#A87845','#7E5830','#D2A56C'
        if not fem: r=pernas(880); fim=910
        else: r=base_longa('#8A6B4A','#66492E','#AC8C68','#5A3A20'); fim=930
        dentes=''.join(f' L{x} {fim+(30 if i%2 else -4)}' for i,x in enumerate(range(396,196,-22)))
        r+=P(f'M224 424 C244 456 272 472 300 474 C328 472 356 456 376 424 C398 520 370 590 370 634 C390 720 404 830 414 {fim}{dentes} L186 {fim} C196 830 210 720 230 634 C230 590 202 520 224 424Z',pelo,5)+F(f'M238 650 C220 740 208 830 202 {fim-6} L244 {fim+10} C240 830 250 750 264 670Z',sb)
        for x,y in ((250,500),(350,506),(272,556),(326,566),(246,590),(356,596),(300,520),(262,690),(330,700),(296,740),(230,760),(366,768),(270,800),(336,820),(300,860),(220,860),(382,866),(256,872),(350,884),(300,610)):
            r+=T(f'M{x-12} {y-7} q5 14 4 18 M{x} {y-9} q4 14 2 20 M{x+12} {y-7} q2 14 -2 18',sb,4.5)+T(f'M{x-6} {y-12} q3 8 2 12',luz,3.5)
        r+=P('M222 628 C260 646 340 646 378 628 L380 664 C340 682 260 682 220 664Z','#4A2A16',4)+T('M286 668 l-10 74 M306 670 l8 62',L,15)+T('M286 668 l-10 74 M306 670 l8 62','#6B3A1E',8)
        return r+P('M226 428 C206 450 210 470 224 486 C240 470 252 480 262 494 C272 478 286 482 300 500 C314 482 328 478 338 494 C348 480 360 470 376 486 C390 470 394 450 374 428 C356 456 328 472 300 474 C272 472 244 456 226 428Z','#C49663',4)
    if k=='apostolo':
        r=base_longa(*PANO['linho'],c2); m=PANO[a['cor']]
        r+=P('M224 430 C186 450 176 540 176 640 C172 780 160 900 150 990 C186 1006 232 1004 258 990 C250 860 260 740 278 660 C316 620 360 560 396 500 C396 468 388 440 374 428 C340 500 290 570 244 600 C236 540 236 470 224 430Z',m[0],5)
        r+=T('M206 500 C196 640 196 820 184 978 M250 612 C300 580 350 530 388 474',m[1],8)+T('M232 660 C228 780 226 890 230 984',m[2],5)
        return r+T('M262 640 C290 662 340 660 374 636','#8A5A30',13)
    if k=='escriba':
        r=base_longa(c,s,d,ouro)+faixa('#6B3A1E',ouro)
        r+=P('M230 426 C214 500 232 640 232 900 L268 908 C268 700 262 540 262 450Z',c2,4.5)+P('M370 426 C386 500 368 640 368 900 L332 908 C332 700 338 540 338 450Z',c2,4.5)
        r+=T('M240 870 h20 M340 870 h20 M240 888 h20 M340 888 h20',ouro,5)+P('M338 668 h44 v52 h-44Z','#2B2118',4)+E(360,668,16,7,'#4A3A2A',3)
        return r+T('M352 664 L338 600 M368 664 L378 610',L,9)+T('M352 664 L338 600 M368 664 L378 610','#C9A36A',4)
    if k=='campones':
        if not fem:
            r=pernas(860)+P('M222 424 C240 470 270 495 300 498 C330 495 360 470 378 424 C398 560 402 720 410 880 C372 900 336 886 300 892 C264 898 228 902 190 880 C198 720 202 560 222 424Z',c,5)
            r+=F('M240 660 C224 740 214 820 210 876 L246 888 C242 820 252 740 264 672Z',s)
        else: r=base_longa(c,s,d,c2)
        r+=faixa('#8A6A3A','#C9A36A',628)+P('M250 668 C262 760 250 800 236 840 C272 862 330 862 366 840 C350 800 338 760 350 668Z','#C9B489',4.5)+T('M262 800 C290 816 320 816 342 800','#9C865C',6)
        for x,y in ((276,810),(292,818),(312,816),(326,806),(300,802)): r+=E(x,y,7,5,'#C9A04A',2.5)
        return r+T('M238 440 L352 660',L,19)+T('M238 440 L352 660','#8B5A2B',12)
    if k=='rei':
        r=manto(PANO['vinho'] if a['cor']!='vinho' else PANO['purpura'],fem)+base_longa(c,s,d,ouro)
        r+=P('M268 480 L332 480 L346 1022 C316 1032 284 1032 254 1022Z',ouro,4.5)
        for y in (560,720,800,880,960): r+=P(f'M300 {y-18} l14 18 -14 18 -14 -18Z','#B3202A',3)
        r+=faixa(ouro,'#B3202A',628)+E(300,652,16,16,'#2468B4',4)
        r+=P('M222 424 C240 500 270 540 300 544 C330 540 360 500 378 424 L416 452 C398 546 352 598 300 604 C248 598 202 546 184 452Z','#F7F3EA',4.5)
        for x,y in ((204,466),(226,522),(258,562),(300,576),(342,562),(374,522),(396,466)): r+=F(f'M{x} {y-9} C{x+6} {y} {x+6} {y+8} {x} {y+8} C{x-6} {y+8} {x-6} {y} {x} {y-9}Z','#2A1A14')
        return r+T('M240 448 C262 540 338 540 360 448',ouro,10)+E(300,518,18,18,ouro,4)+E(300,518,8,8,'#B3202A',3)
    if k=='rainha':
        r=manto(PANO[a['cor2']],True)+base_longa(c,s,d,ouro)
        r+=P('M286 480 L314 480 L362 1022 C322 1036 278 1036 238 1022Z',mix(c,'#FFFFFF',.35),4.5)+T('M286 480 L238 1022 M314 480 L362 1022',ouro,8)
        for x,y in ((300,600),(300,720),(286,840),(314,840),(268,950),(300,950),(332,950)): r+=E(x,y,8,8,'#F7F3EA',3)
        r+=faixa(ouro,'#2468B4',616)+P('M286 636 h28 l6 120 -20 24 -20 -24Z',ouro,4)
        r+=P('M232 430 C236 520 272 556 300 558 C328 556 364 520 368 430 C350 462 326 474 300 474 C274 474 250 462 232 430Z',ouro,4.5)
        for x,y,cor_ in ((250,484,'#B3202A'),(272,514,'#2468B4'),(300,528,'#B3202A'),(328,514,'#2468B4'),(350,484,'#B3202A')): r+=E(x,y,9,11,cor_,3)
        return r
    if k=='profetisa':
        r=base_longa(c,s,d,c2)+faixa(c2,ouro); m=PANO[a['cor2']]
        for mm in (1,-1):
            X=lambda x:300+(x-300)*mm
            r+=P(f'M{X(228)} 428 C{X(196)} 500 {X(200)} 640 {X(170)} 790 C{X(196)} 804 {X(216)} 796 {X(232)} 780 C{X(240)} 660 {X(262)} 560 {X(268)} 456Z',m[0],4.5)+T(f'M{X(246)} 446 C{X(236)} 560 {X(214)} 680 {X(206)} 786',ouro,7)
        return r+T('M262 470 C280 520 320 520 338 470','#7A5A34',6)+E(300,512,15,15,ouro,4)
    r=base_longa(*PANO['branco'],c2); m=PANO[a['cor']]   # romana
    r+=P('M376 426 C402 448 414 486 398 522 C350 600 268 650 240 700 C226 830 214 930 208 1004 L268 1020 C274 900 300 790 362 724 C380 800 372 920 386 1024 L426 1012 C408 870 384 740 368 636 C378 560 372 480 346 460Z',m[0],5)
    r+=T('M386 516 C340 604 268 658 250 722 M356 710 C344 830 332 930 330 1010',m[1],7)+E(376,446,17,17,ouro,4)
    return r+T('M232 630 C270 652 330 652 368 630',ouro,12)
