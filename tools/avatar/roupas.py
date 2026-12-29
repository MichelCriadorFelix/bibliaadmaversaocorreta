# roupas atuais (homem: calca; mulher: SEMPRE saia ou vestido) e biblicas novas
import math
from d import L,P,F,T,E
import mais, v3
from v3 import mix

ATUAIS_M={'social':'Terno','terno_slim':'Terno slim','terno_classico':'Terno de pastor','sobretudo':'Sobretudo','jaleco':'Jaleco','camisa':'Camisa social','camisa_curta':'Camisa manga curta','polo':'Polo','camiseta':'Camiseta',
          'sueter':'Suéter','jaqueta':'Jaqueta','colete':'Colete','moletom':'Moletom'}
ATUAIS_F={'social':'Terninho e saia','sobretudo':'Sobretudo e saia','jaleco':'Jaleco e saia','camisa':'Camisa e saia','camisa_curta':'Camisa curta e saia','polo':'Polo e saia','camiseta':'Camiseta e saia','blusa_saia':'Blusa e saia',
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

_rn=0
def _rg(cor,c_cl,c_es,vert=False):
    global _rn; _rn+=1; gid=f'rg{_rn}'
    x2,y2=('0','1') if vert else ('1','.18')
    return f'<linearGradient id="{gid}" x1="0" y1="0" x2="{x2}" y2="{y2}"><stop offset="0" stop-color="{c_es}"/><stop offset=".38" stop-color="{cor}"/><stop offset=".70" stop-color="{c_cl}"/><stop offset="1" stop-color="{c_es}"/></linearGradient>',f'url(#{gid})'

def _luz_vert(op_t=.10,op_b=.14):
    global _rn; _rn+=1; gid=f'lv{_rn}'
    return f'<linearGradient id="{gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF" stop-opacity="{op_t}"/><stop offset=".45" stop-color="#FFF" stop-opacity="0"/><stop offset="1" stop-color="#1A0A04" stop-opacity="{op_b}"/></linearGradient>',f'url(#{gid})'

def estampa(k,cor,uid):
    if k=='lisa': return '',cor
    global _rn; _rn+=1
    claro=mix(cor,'#FFFFFF',.52) if sum(int(cor[i:i+2],16) for i in (1,3,5))<560 else mix(cor,'#3A1408',.38)
    i=f'es{uid}_{_rn}'; w=h=34; inner=''
    if k=='listras': w=h=22; inner=f'<rect width="6.5" height="22" fill="{claro}" opacity=".72"/>'
    if k=='xadrez': inner=f'<rect width="12" height="34" fill="{claro}" opacity=".38"/><rect width="34" height="12" fill="{claro}" opacity=".38"/><path d="M24 0V34M0 24H34" stroke="{claro}" stroke-width="2.0" fill="none" opacity=".78"/>'
    if k=='poa': inner=f'<circle cx="9" cy="9" r="4.6" fill="{claro}" opacity=".82"/><circle cx="26" cy="26" r="4.6" fill="{claro}" opacity=".82"/>'
    if k=='floral':
        w=h=52
        for x,y,c in ((13,13,claro),(39,38,'#F6C453')):
            inner+=''.join(f'<circle cx="{x+6.8*math.cos(a*1.2566):.1f}" cy="{y+6.8*math.sin(a*1.2566):.1f}" r="4.6" fill="{c}" opacity=".88"/>' for a in range(5))+f'<circle cx="{x}" cy="{y}" r="3.6" fill="#8A2A2A"/>'
        inner+='<path d="M36 10 q7-4 10 2 q-7 4-10-2 M8 40 q7-4 10 2 q-7 4-10-2" fill="#7FA862" opacity=".88"/>'
    return f'<pattern id="{i}" patternUnits="userSpaceOnUse" width="{w}" height="{h}"><rect width="{w}" height="{h}" fill="{cor}"/>{inner}</pattern>',f'url(#{i})'

def cinto(k,y):
    cor={'couro':'#7A4A22','preto':'#231E1C','dourado':'#E5B746','trancado':'#B98A52'}.get(k)
    if not cor: return ''
    gd,fill=_rg(cor,mix(cor,'#FFFFFF',.22),mix(cor,'#120804',.32),True)
    sb=F(f'M224 {y+14} C270 {y+30} 330 {y+30} 376 {y+14} L377 {y+22} C330 {y+38} 270 {y+38} 223 {y+22}Z',L,.16)
    r=gd+sb+P(f'M225 {y-12} C270 {y+3} 330 {y+3} 375 {y-12} L377 {y+14} C330 {y+30} 270 {y+30} 223 {y+14}Z',fill,2.5)
    r+=T(f'M230 {y-7} C272 {y+7} 328 {y+7} 370 {y-7}',mix(cor,'#FFFFFF',.34),1.6,.55)
    if k=='trancado': return r+T(f'M236 {y+1} l14 13 l14-10 l14 11 l14-10 l14 11 l14-11 l14 10 l14-13',mix(cor,'#3A1408',.46),2.6,.78)
    ou='#FFF0B8' if k=='dourado' else '#E4B84A'
    bgd,bfill=_rg(ou,mix(ou,'#FFFFFF',.52),mix(ou,'#5A3C08',.34),False)
    r+=bgd+P(f'M286 {y-6} h28 v29 h-28Z',bfill,2.3)+P(f'M292 {y-1} h16 v19 h-16Z',fill,1.8)
    return r+T(f'M293 {y+8} h13',ou,2.6)+T(f'M289 {y-3} h22','#FFFFFF',1.4,.55)

def gravata(k,cor,fv):
    if not k: return ''
    gd,fill=_rg(cor,mix(cor,'#FFFFFF',.24),mix(cor,'#120804',.32),False)
    if k=='borboleta':
        r=gd+F('M272 478 Q300 494 328 478 Q300 500 272 478Z',L,.16)
        r+=P('M300 478 L268 462 Q262 478 268 496 L300 482 L332 496 Q338 478 332 462Z',fill,2.5)
        r+=T('M274 470 L294 479 M326 470 L306 479',mix(cor,'#120804',.35),1.8,.55)
        return r+E(300,480,8.5,10.5,fill,2.4)+T('M296 475 Q300 473 304 475','#FFFFFF',1.5,.45)
    lg={'comum':13.5,'fina':7.8,'listrada':14.5}.get(k)
    if not lg: return ''
    r=gd+F(f'M{300-lg+3} 488 L{300+lg-3} 488 L{300+lg} {fv-24} L300 {fv+2} L{300-lg} {fv-24}Z',L,.14)
    r+=P(f'M{300-lg*.78} 470 h{lg*1.56} l-4 16 L{300+lg} {fv-26} L300 {fv-2} L{300-lg} {fv-26} L{300-lg*.78+4} 486Z',fill,2.4)
    if k=='listrada': r+=''.join(T(f'M{300-lg*.52} {y+8} L{300+lg*.55} {y-4}','#F4EFE4',3.4,.86) for y in range(496,int(fv)-30,24))
    r+=T(f'M{300-lg*.25} 494 L{300+lg*.35} {fv-32}','#FFFFFF',2.0,.24)
    return r+T(f'M{300-lg*.56} 486 h{lg*1.12}',L,2.1)+T(f'M296 490 l4 8 4-8',mix(cor,'#120804',.4),1.6,.5)

def saia(k,cor,s,d,fill,defs):
    fim={'evase':950,'lapis':915,'plissada':955,'rodada':920,'longa':1025,'babados':980,'jeans':935}[k]
    roda={'evase':46,'lapis':-2,'plissada':54,'rodada':104,'longa':40,'babados':62,'jeans':14}[k]
    ql=232-max(roda,0)*.4; qr=600-ql
    forma=f'M232 622 C270 638 330 638 368 622 C{qr+6} 700 {368+roda} {fim-110} {372+roda} {fim} C340 {fim+20} 260 {fim+20} {228-roda} {fim} C{232-roda} {fim-110} {ql-6} 700 232 622Z'
    lg,lv=_luz_vert(.08,.18)
    r=defs+lg+P(forma,fill,2.9)+F(forma,lv)
    r+=F(f'M234 624 C270 640 330 640 366 624 L365 645 C328 658 272 658 235 645Z',L,.14)
    r+=F(f'M246 660 C{236-roda*.4} 790 {240-roda} 880 {234-roda} {fim-4} L{268-roda*.8} {fim+6} C{252-roda*.4} 880 256 780 270 668Z',s,.68)
    r+=F(f'M326 656 C338 780 {346+roda*.4} 880 {352+roda*.6} {fim-6} L{332+roda*.4} {fim-4} C326 880 318 780 308 658Z','#FFFFFF',.10)
    if k=='plissada':
        for i in range(1,8):
            t=i/8; xa=236+128*t; xb=(232-roda)+(136+2*roda)*t
            r+=T(f'M{xa} 640 L{xb} {fim+4+12*math.sin(math.pi*t)}',L,2.1,.52)+T(f'M{xa+6} 648 L{xb+9} {fim-2+12*math.sin(math.pi*t)}',d,2.4,.68)
    elif k=='babados':
        for y,w in ((740,.34),(850,.66),(fim-8,1.0)):
            x0=232-roda*w-6; x1=600-x0; n=8; p=(x1-x0)/n
            r+=F(f'M{x0+4} {y+6} H{x1-4} L{x1-2} {y+20} H{x0+2}Z',L,.14)
            r+=P(f'M{x0} {y-24} L{x1} {y-24} L{x1+5} {y+10}'+''.join(f' q{-p/2} 24 {-p} 0' for i in range(n))+' Z',fill,2.6)+T(f'M{x0+8} {y-20} H{x1-8}',s,3.0,.72)+T(f'M{x0+10} {y-15} H{x1-10}','#FFFFFF',1.6,.18)
    elif k=='jeans':
        lav=mix(cor,'#DCEBFF',.34)
        r+=F(f'M270 676 C264 760 264 840 280 906 C318 906 334 840 330 676Z',lav,.28)
        r+=T(f'M300 646 V{fim+6}',L,2.3)+T(f'M308 648 V{fim}','#D9A24A',2.1,.88)+T(f'M246 652 q4 46 46 46 M354 652 q-4 46 -46 46 M{232-roda+6} {fim-16} C260 {fim+4} 340 {fim+4} {368+roda-6} {fim-16}','#D9A24A',2.2,.88)
        for y in (690,740): r+=E(300,y,5.5,5.5,'#C9A04A',2.0)+E(299,y-1.5,1.5,1.5,'#FFF2B8',0,.7)
    elif k=='lapis':
        r+=T(f'M300 {fim-90} V{fim+10}',L,2.4)+T(f'M256 668 C252 760 254 850 258 {fim-4} M344 668 C348 760 346 850 342 {fim-4}',d,2.4,.75)
    else:
        r+=T(f'M282 668 C270 780 {266-roda*.5} 880 {262-roda*.6} {fim+8} M322 668 C336 780 {338+roda*.4} 880 {344+roda*.6} {fim+8}',d,2.6,.8)
        if k=='rodada': r+=T(f'M300 668 C300 800 298 870 300 {fim+14} M258 670 C232 760 {210-roda*.4} 850 {200-roda*.6} {fim-2} M342 670 C368 760 {390+roda*.4} 850 {400+roda*.6} {fim-2}',d,2.4,.75)
    return r,fim

def atual(k,a,pk,PANO,uid):
    fem=a['sexo']=='f'; corpo=a['corpo']
    if fem and k not in ATUAIS_F: k='camisa'
    if not fem and k not in ATUAIS_M: k='camisa'
    c,s,d=PANO[a['cor']]; c2,s2,d2=PANO[a['cor2']]
    vestido=k.startswith('vestido'); terno=k in ('social','terno_slim','terno_classico','blazer'); casaco=k in ('sobretudo','jaleco'); r=''
    if not fem:
        ck=a['calca'] or {'social':'social','terno_classico':'larga','terno_slim':'slim','sobretudo':'social','jaleco':'social','camisa':'social','camisa_curta':'sarja','polo':'sarja','camiseta':'jeans','sueter':'sarja','jaqueta':'jeans','colete':'social','moletom':'moletom'}[k]
        if a['corCalca']: cc=PANO[a['corCalca']]
        elif terno: cc=PANO[a['cor']]
        elif casaco: cc=PANO['cinza' if k=='jaleco' else a['cor2']]
        else: cc=PANO['jeans'] if ck=='jeans' else PANO[a['cor2']]
        sap={'terno_classico':'#5A3018','camiseta':'#F1EEE8','moletom':'#F1EEE8','jaqueta':'#4A2A16','polo':'#6B3A1E','camisa_curta':'#6B3A1E','sueter':'#6B3A1E','jaleco':'#3A2218'}.get(k,'#201512')
        bico=8 if k=='terno_slim' else 0
        r+=mais._sapato(258,1,sap,bico)+mais._sapato(342,-1,sap,bico)+v3.calca(ck,cc[0],cc[1],cc[2],corpo,pk['b'])
    elif vestido:
        e,fill=estampa(a['estampa'],c,uid)
        tipo={'vestido_midi':'evase','vestido_rodado':'rodada','vestido_reto':'lapis','vestido_longo':'longa','vestido_plissado':'plissada','vestido_envelope':'evase','vestido_gola':'evase','vestido_social':'longa'}[k]
        sv,fim=saia(tipo,c,s,d,fill,e)
        sap='#B98A34' if k=='vestido_social' else '#3A1C14'
        r+=v3.pernas_nuas(pk,corpo,True,min(fim-20,1000))+mais._sapatilha(266,1,sap)+mais._sapatilha(334,-1,sap)+sv
    else:
        tipo=a['saia'] or {'social':'lapis','sobretudo':'evase','jaleco':'lapis','camisa':'evase','camisa_curta':'evase','polo':'jeans','camiseta':'jeans','blusa_saia':'evase','blusa_laco':'lapis','blusa_babado':'rodada','blazer':'lapis','cardigan':'plissada','sueter':'longa','jaqueta':'longa'}.get(k,'evase')
        if a['corSaia']: cs=PANO[a['corSaia']]
        elif terno: cs=PANO[a['cor']]
        else: cs=PANO['jeans'] if tipo=='jeans' else PANO[a['cor2']]
        sv,fim=saia(tipo,cs[0],cs[1],cs[2],cs[0],'')
        sap='#F1EEE8' if k=='camiseta' else '#3A1C14'
        r+=v3.pernas_nuas(pk,corpo,True,min(fim-20,1000))+mais._sapatilha(266,1,sap)+mais._sapatilha(334,-1,sap)+sv
    e,fill=('',c) if (terno or casaco or k=='jaqueta') else estampa(a['estampa'],c,f'{uid}t')
    r+=e
    cint=a['cinto']
    global _rn; _rn+=1; tgid=f'tl{uid}_{_rn}'
    tr_luz=(f'<linearGradient id="{tgid}" x1="0" y1="0" x2="1" y2=".15">'
            '<stop offset="0" stop-color="#000" stop-opacity=".16"/><stop offset=".34" stop-color="#000" stop-opacity="0"/>'
            '<stop offset=".68" stop-color="#FFF" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity=".10"/></linearGradient>')
    lvg,lv= _luz_vert(.08,.12)
    tr_luz+=lvg
    def _bot(bx,by,rad,corb):
        return E(bx,by,rad,rad,corb,1.9)+E(bx-rad*.3,by-rad*.3,rad*.28,rad*.28,'#FFFFFF',0,.62)
    if casaco:
        if k=='jaleco': cc_,ss_,dd_=PANO['branco']
        else: cc_,ss_,dd_=c,s,d
        barra=890 if k=='sobretudo' else 850
        fv=586
        td=mais._tronco(a['sexo'],barra); tb=mais._tronco_borda(a['sexo'],barra)
        r+=tr_luz+F(td,cc_)+F(td,f'url(#{tgid})')+F(td,lv)+T(tb,L,3.0)+F(f'M230 470 C216 580 220 740 222 {barra-6} L246 {barra+4} C244 720 246 560 252 480Z',ss_,.70)
        r+=P(f'M252 426 L300 {fv} L348 426 C330 456 316 466 300 468 C284 466 270 456 252 426Z',PANO[a['cor']][0] if k=='jaleco' and a['cor']!='branco' else '#F7F5F0',2.5)
        r+=F(f'M254 432 L300 {fv} L292 {fv-12} L248 442Z',L,.12)+F(f'M346 432 L300 {fv} L308 {fv-12} L352 442Z',L,.10)
        if not fem:
            g=a['gravata'] if a['gravata']!='auto' else 'comum'
            r+=gravata(g,PANO[a['corGravata']][0] if a['corGravata'] else c2,fv)
        for m in (1,-1):
            X=lambda x:300+(x-300)*m
            r+=F(f'M{X(252)} 432 L{X(300)} {fv+8} L{X(266)} {fv-18} L{X(246)} 528 L{X(230)} 440Z',L,.12)
            r+=P(f'M{X(252)} 426 L{X(300)} {fv+4} L{X(270)} {fv-24} L{X(254)} 526 L{X(268)} 516 L{X(230)} 434Z',cc_,2.6)+T(f'M{X(252)} 426 L{X(268)} 516',dd_,2.0,.75)
            r+=F(f'M{X(238)} 724 h{38*m} v11 h{-38*m}Z',L,.12)+P(f'M{X(240)} 716 h{38*m} v12 h{-38*m}Z',ss_,2.2)
        r+=T(f'M300 {fv+4} V{barra+6}',L,2.6)
        if k=='sobretudo':
            for y in (fv+42,fv+90,fv+138): r+=_bot(284,y,6.0,'#261812')+_bot(316,y,6.0,'#261812')
            r+=cinto('couro' if cint=='auto' else cint,642)
        else:
            for y in (fv+40,fv+90,fv+140): r+=_bot(312,y,5.6,'#D5DBE4')
            r+=F('M332 548 h30 v32 h-30Z',L,.08)+T('M332 544 h30 v32 h-30Z',dd_,2.1)+T('M340 532 v22','#2468B4',3.0)+T('M350 534 v20','#B3202A',2.6)
        return r
    if terno:
        barra=680 if fem else {'terno_classico':752,'terno_slim':690,'social':722,'blazer':700}[k]
        td=mais._tronco(a['sexo'],barra); tb=mais._tronco_borda(a['sexo'],barra)
        r+=tr_luz+F(td,c)+F(td,f'url(#{tgid})')+F(td,lv)+T(tb,L,3.0)+F(f'M232 470 C216 560 226 640 230 {barra-6} L248 {barra+2} C244 600 246 530 252 480Z',s,.72)
        fundo_v=590 if k!='terno_classico' else 610
        r+=P(f'M252 426 L300 {fundo_v} L348 426 C330 456 316 466 300 468 C284 466 270 456 252 426Z','#F7F5F0',2.5)
        if k=='terno_classico':
            r+=P(f'M262 512 L300 {fundo_v} L338 512 L346 {barra-30} L300 {barra-6} L254 {barra-30}Z',s,2.5)+T(f'M300 {fundo_v} V{barra-8}',L,2.0,.6)
            for y in (636,672,708): r+=_bot(300,y,5.6,'#D9B25A')
        if not fem:
            g=a['gravata'] if a['gravata']!='auto' else {'terno_slim':'fina'}.get(k,'comum')
            r+=gravata(g,PANO[a['corGravata']][0] if a['corGravata'] else c2,fundo_v)
        abre={'terno_slim':22,'social':30,'terno_classico':44,'blazer':30}[k]
        for m in (1,-1):
            X=lambda x:300+(x-300)*m
            r+=F(f'M{X(252)} 432 L{X(300)} {fundo_v+9} L{X(300-abre)} {fundo_v-16} L{X(300-abre-20)} 534 L{X(230)} 440Z',L,.13)
            r+=P(f'M{X(252)} 426 L{X(300)} {fundo_v+4} L{X(300-abre)} {fundo_v-24} L{X(300-abre-18)} 530 L{X(300-abre-4)} 520 L{X(230)} 434Z',c,2.6)+T(f'M{X(252)} 426 L{X(300-abre-4)} 520',d,2.0,.78)
        r+=T(f'M300 {fundo_v+4} V{barra+6}',L,2.6)
        for y in ((fundo_v+40,) if k!='social' else (fundo_v+36,fundo_v+84)): r+=_bot(312,y,6.4,'#261812' if a['cor']!='preto' else '#8A8A8A')
        bc_b=s if a['cor']!='preto' else d
        r+=T(f'M246 {barra-70} h36 M318 {barra-70} h36',bc_b,3.2)+T(f'M246 {barra-73} h36 M318 {barra-73} h36',L,1.6,.55)
        if k in ('terno_classico','social'): r+=P('M330 536 l28 -6 v10 l-10 6 -6 -5 -6 8Z','#F7F5F0',2.2)
        return r+(cinto(cint,640) if cint not in ('auto','') and k=='blazer' else '')
    decote=F('M264 428 L270 444 L300 500 L330 444 L336 428 Q300 424 264 428Z',pk['b'])
    colarinho=lambda cor_:''.join(F(f'M{300+(254-300)*m} 440 L300 504 L{300+(276-300)*m} 516 L{300+(236-300)*m} 458Z',L,.13)+P(f'M{300+(254-300)*m} 434 L300 500 L{300+(276-300)*m} 512 L{300+(236-300)*m} 452Z',cor_,2.5)+T(f'M{300+(256-300)*m} 437 L300 496','#FFFFFF',1.4,.22) for m in (1,-1))
    botoes=lambda y0,y1:T(f'M300 {y0} V{y1+14}',L,2.2,.85)+''.join(_bot(300,y,4.6,'#F7F5F0') for y in range(y0+22,y1,38))
    careca_gola=F('M256 428 C264 478 336 478 344 428 Q300 424 256 428Z',pk['b'])
    barra=648 if fem else 662
    if not vestido:
        td=mais._tronco(a['sexo'],barra); tb=mais._tronco_borda(a['sexo'],barra)
        r+=tr_luz+F(td,fill)+F(td,f'url(#{tgid})')+F(td,lv)+T(tb,L,3.0)+F(f'M232 472 C218 550 226 610 230 {barra-6} L248 {barra+2} C244 590 246 530 252 482Z',s,.72)
        r+=T('M262 620 q14 10 26 2 M344 560 q-12 14-26 14',d,2.4,.75)
    else:
        td=mais._tronco('f',640); tb=mais._tronco_borda('f',640)
        r+=tr_luz+F(td,fill)+F(td,f'url(#{tgid})')+F(td,lv)+T(tb,L,3.0)+F('M232 472 C218 550 226 610 230 634 L248 642 C244 590 246 530 252 482Z',s,.72)
    cint_auto='' if fem else {'polo':'couro','camisa':'couro','camisa_curta':'couro','camiseta':'preto','colete':'couro'}.get(k,'')
    cg=PANO[a['corGravata']][0] if a['corGravata'] else c2
    def _gola_banda(d_in,d_out,cor_b,esp=2.4):
        return F(d_out,L,.12)+P(d_in,cor_b,esp)
    if k in ('camisa','camisa_curta','polo'):
        r+=decote+colarinho(fill if k!='polo' else c)+botoes(500,barra if k!='polo' else 570)
        r+=T('M322 540 h34 v30 h-34z' if k!='polo' else 'M322 540 h30',d,2.6,.8)
        if not fem and a['gravata'] not in ('auto','') and k!='polo': r+=gravata(a['gravata'],cg,628)+colarinho(fill)
    elif k=='camiseta':
        r+=careca_gola+_gola_banda('M250 436 C262 484 338 484 350 436 L345 446 C332 490 268 490 255 446Z','M254 446 C268 494 332 494 346 446 L345 453 C332 498 268 498 255 453Z',s,2.3)
        r+=T('M276 560 h48 M300 534 v66',L,9.5,.12)+T('M276 560 h48 M300 534 v66','#F7F5F0',7.5)
    elif k=='moletom':
        r+=F('M242 444 C236 508 264 532 300 532 C336 532 364 508 358 444Z',L,.12)
        r+=P('M240 436 C232 500 262 526 300 526 C338 526 368 500 360 436 C348 470 326 486 300 486 C274 486 252 470 240 436Z',s,2.8)
        r+=T('M284 508 l-4 64 M316 508 l4 58',L,5.5,.22)+T('M284 508 l-4 64 M316 508 l4 58','#F4EFE4',4.2)
        r+=P('M252 590 H348 L362 648 C320 660 280 660 238 648Z',c,2.7)+T('M256 594 H344',L,2.0,.25)+P(f'M224 {barra-18} C270 {barra-2} 330 {barra-2} 376 {barra-18} L376 {barra+8} C330 {barra+22} 270 {barra+22} 224 {barra+8}Z',s,2.7)
    elif k=='sueter':
        r+=decote+colarinho('#F7F5F0')+P('M240 438 L300 548 L360 438 L348 434 L300 522 L252 434Z',s,2.5)
        r+=P(f'M224 {barra-22} C270 {barra-6} 330 {barra-6} 376 {barra-22} L376 {barra+8} C330 {barra+22} 270 {barra+22} 224 {barra+8}Z',s,2.7)+T(f'M240 {barra-10}v22 M264 {barra-4}v22 M288 {barra}v22 M312 {barra}v22 M336 {barra-4}v22 M360 {barra-10}v22',d,2.4,.75)
        if not fem and a['gravata'] not in ('auto',''): r+=gravata(a['gravata'],cg,532)
    elif k=='jaqueta':
        dentro=PANO['branco' if a['cor']!='branco' else 'cinza'][0]
        r+=P('M262 438 L300 500 L338 438 L346 662 C316 670 284 670 254 662Z',dentro,2.7)+careca_gola
        for m in (1,-1):
            X=lambda x:300+(x-300)*m
            r+=F(f'M{X(252)} 444 L{X(274)} 525 L{X(248)} 518 L{X(232)} 452Z',L,.14)
            r+=P(f'M{X(252)} 436 L{X(272)} 520 L{X(248)} 512 L{X(232)} 446Z',c,2.6)+T(f'M{X(262)} 500 V{barra+6}',L,2.8)+T(f'M{X(254)} 520 V{barra}','#D9A24A',2.4)+F(f'M{X(230)} 554 h{26*m} v24 h{-26*m}Z',L,.12)+P(f'M{X(232)} 548 h{26*m} v26 h{-26*m}Z',c,2.5)
            for y in (556,600,644): r+=_bot(X(254),y,4.6,'#C9A04A')
    elif k=='colete':
        r+=decote+colarinho(fill)
        r+=gravata(a['gravata'] if a['gravata']!='auto' else 'comum',cg,620)
        cv=PANO[a['cor2']] if a['cor2']!=a['cor'] else PANO['preto']
        r+=P('M244 438 L262 436 C266 500 284 540 300 560 C316 540 334 500 338 436 L356 438 C374 500 368 590 370 650 L300 690 L230 650 C232 590 226 500 244 438Z',cv[0],2.9)
        r+=T('M300 562 V686',L,2.5)+''.join(_bot(312,y,5.4,'#D9B25A') for y in (584,618,652))+T('M244 600 h34 M322 600 h34',cv[1],3.4)+T('M244 598 h34 M322 598 h34',L,1.6,.5)
    elif k=='blusa_saia':
        r+=F('M256 428 C268 486 332 486 344 428 Q300 424 256 428Z',pk['b'])
        r+=_gola_banda('M250 438 C268 488 332 488 350 438 L345 448 C328 494 272 494 255 448Z','M254 448 C272 498 328 498 346 448 L345 454 C328 502 272 502 255 454Z','#F7F5F0',2.2)
        r+=_bot(300,490,7.5,'#E9BC4A')
    elif k=='blusa_laco':
        c2e=mix(c2,'#120804',.28); c2l=mix(c2,'#FFFFFF',.26)
        r+=F('M268 446 C278 464 322 464 332 446 L328 456 C316 470 284 470 272 456Z',L,.12)
        r+=P('M266 440 C276 458 324 458 334 440 L330 432 C318 444 282 444 270 432Z',c2,2.5)
        r+=P('M292 468 L270 552 L288 556 L300 480 L312 556 L330 552 L308 468Z',c2,2.5)+P('M300 462 C270 436 246 452 256 476 C266 492 288 478 300 466 C312 478 334 492 344 476 C354 452 330 436 300 462Z',c2,2.5)
        r+=T('M268 462 L292 464 M332 462 L308 464',c2e,2.4,.65)+T('M262 452 C272 448 282 450 290 456 M338 452 C328 448 318 450 310 456',c2l,1.8,.65)
        r+=E(300,464,10,9.5,c2,2.5)+E(298,461,3.5,2.2,c2l,0,.55)
    elif k=='blusa_babado':
        r+=F('M260 428 C272 476 328 476 340 428 Q300 424 260 428Z',pk['b'])+T('M262 438 C274 476 326 476 338 438',L,2.5)
        for y,w in ((470,70),(510,62)):
            p=2*w/6
            r+=F(f'M{300-w+4} {y+4} H{300+w-4} L{300+w-2} {y+18} H{300-w+2}Z',L,.13)
            r+=P(f'M{300-w} {y-18} C{300-w*.4} {y+14} {300+w*.4} {y+14} {300+w} {y-18} L{300+w} {y+6}'+''.join(f' q{-p/2} 22 {-p} 0' for i in range(6))+' Z',fill,2.6)
            r+=T(f'M{300-w+6} {y-14} C{300-w*.4} {y+16} {300+w*.4} {y+16} {300+w-6} {y-14}','#FFFFFF',1.6,.22)
    elif k=='cardigan':
        inner=PANO['branco' if a['cor']!='branco' else 'rosa'][0]
        r+=P('M258 438 L300 560 L342 438 L344 660 C316 668 284 668 256 660Z',inner,2.6)+F('M262 428 C274 468 326 468 338 428 Q300 424 262 428Z',pk['b'])+T('M266 438 C276 468 324 468 334 438',L,2.4)
        for m in (1,-1):
            X=lambda x:300+(x-300)*m
            r+=P(f'M{X(250)} 435 C{X(256)} 518 {X(274)} 558 {X(274)} {barra+8} L{X(286)} {barra+8} C{X(286)} 558 {X(268)} 518 {X(262)} 437Z',s,2.4)
            r+=T(f'M{X(256)} 440 C{X(262)} 520 {X(280)} 560 {X(280)} {barra+6}',mix(s,'#FFFFFF',.22),1.5,.45)
        for y in (572,606,640): r+=_bot(280,y,5.4,'#F4EFE4')
    elif vestido:
        if k=='vestido_envelope':
            r+=F('M260 428 L300 534 L340 428 Q300 424 260 428Z',pk['b'])
            r+=F('M262 442 L352 612 L344 618 L254 446Z',L,.12)+P('M250 434 L354 606 L346 614 L260 440Z',c2,2.4)+P('M348 434 L296 542 L288 536 L340 432Z',c2,2.4)
            r+=P('M340 620 q30 6 30 44 q-14-4-18-18 q-4 24-18 34 q-4-30 6-56Z',c2,2.6)
        elif k=='vestido_gola':
            r+=botoes(466,620)+F('M300 458 C288 436 262 440 244 454 C254 486 284 490 300 468 C316 490 346 486 356 454 C338 440 312 436 300 458Z',L,.12)+P('M300 452 C288 430 262 434 244 448 C254 480 284 484 300 462 C316 484 346 480 356 448 C338 434 312 430 300 452Z','#F7F5F0',2.5)
        elif k=='vestido_social':
            r+=F('M246 428 C262 504 338 504 354 428 Q300 424 246 428Z',pk['b'])
            r+=_gola_banda('M239 438 C258 510 342 510 361 438 L356 448 C338 520 262 520 244 448Z','M244 448 C262 522 338 522 356 448 L355 454 C338 526 262 526 245 454Z','#E9BC4A',2.3)
            for x,y in ((262,540),(338,546),(300,580),(254,730),(344,780),(286,860),(236,930),(370,900),(316,960)):
                r+=F(f'M{x} {y-9} Q{x+1.8} {y-1.8} {x+9} {y} Q{x+1.8} {y+1.8} {x} {y+9} Q{x-1.8} {y+1.8} {x-9} {y} Q{x-1.8} {y-1.8} {x} {y-9}Z','#FFE9A0',.85)+E(x,y,2,2,'#FFFFFF')
        elif k=='vestido_reto':
            r+=F('M260 428 C272 470 328 470 340 428 Q300 424 260 428Z',pk['b'])
            r+=_gola_banda('M254 440 C270 476 330 476 346 440 L342 450 C328 484 272 484 258 450Z','M258 450 C272 486 328 486 342 450 L341 456 C328 490 272 490 259 456Z',c2,2.2)
        else:
            r+=F('M256 428 C266 476 334 476 344 428 Q300 424 256 428Z',pk['b'])
            r+=_gola_banda('M252 440 C266 482 334 482 348 440 L344 450 C330 490 270 490 256 450Z','M256 450 C270 492 330 492 344 450 L343 456 C330 496 270 496 257 456Z','#F7F5F0',2.2)
        r+=F('M226 648 C270 666 330 666 374 648 L374 656 C330 674 270 674 226 656Z',L,.14)
        r+=P('M228 616 C270 632 330 632 372 616 L376 650 C330 668 270 668 224 650Z','#E9BC4A' if k=='vestido_social' else c2,2.7)
    cf=cint_auto if cint=='auto' else cint
    return r+(cinto(cf,626 if vestido else 640) if cf else '')

# ===================== biblicas novas =====================
BIB={'sumo':'Sumo sacerdote','romano':'Soldado romano','centuriao':'Centurião','filisteu':'Guerreiro filisteu','camelo':'Profeta (pele de camelo)','apostolo':'Apóstolo','escriba':'Escriba','campones':'Semeador','rei':'Rei','rainha':'Rainha','profetisa':'Profetisa','diaconisa':'Manto bordado','romana':'Dama romana'}
MANGA_COR={'jaleco':'#F6F4EE','sumo':'#2F4A8A','romano':'#9E2B20','centuriao':'#9E2B20','filisteu':'#6E4A8A','camelo':'#8E6338'}
def manto(cor,fem):
    c,s,_=cor
    gd,fill=_rg(c,mix(c,'#FFFFFF',.16),mix(c,'#120804',.28),False)
    r=gd+P('M250 426 C170 444 114 554 104 700 C96 830 84 930 70 996 C140 1018 460 1018 530 996 C516 930 504 830 496 700 C486 554 430 444 350 426Z',fill,2.9)
    r+=F('M204 452 C148 530 140 720 108 910 L98 990 L176 1002 C186 820 186 560 222 452Z',s,.72)+F('M396 452 C452 530 460 720 492 910 L502 990 L424 1002 C414 820 414 560 378 452Z',s,.68)
    return r+T('M162 490 C134 610 128 770 106 958 M438 490 C466 610 472 770 494 958','#FFFFFF',2.0,.14)

def biblica(k,a,pk,PANO,pe,uid=0):
    fem=a['sexo']=='f'; corpo=a['corpo']
    c,s,d=PANO[a['cor']]; c2,s2,d2=PANO[a['cor2']]; ouro='#E9BC4A'
    longa='M252 426 C268 468 286 494 300 498 C314 494 332 468 348 426 C374 432 384 454 386 488 C400 620 408 860 420 1030 C380 1050 330 1042 300 1036 C270 1042 220 1050 180 1030 C192 860 200 620 214 488 C216 454 226 432 252 426Z'
    if fem: longa='M254 426 C272 454 286 466 300 468 C314 466 328 454 346 426 C370 432 384 450 382 486 C384 536 372 586 368 634 C396 740 418 900 432 1030 C390 1054 340 1036 300 1042 C256 1052 210 1056 168 1030 C182 900 204 740 232 634 C228 586 216 536 218 486 C216 450 230 432 254 426Z'
    def base_longa(cor,sb,db,barra):
        gd,fill=_rg(cor,mix(cor,'#FFFFFF',.16),mix(cor,'#120804',.24),False)
        lvg,lv=_luz_vert(.07,.16)
        r=pe(248 if fem else 240,1,pk)+pe(352 if fem else 360,-1,pk)+gd+lvg+P(longa,fill,2.9)+F(longa,lv)
        r+=F('M236 650 C212 770 196 900 190 1028 L234 1036 C228 890 244 760 262 672Z',sb,.68)
        r+=T('M278 690 C270 800 276 920 264 1030 M326 690 C338 800 332 930 348 1028',db,2.6,.78)+T('M300 680 C302 800 298 920 302 1028',sb,2.0,.45)
        r+=T('M184 1012 C220 1032 268 1022 300 1020 C332 1018 380 1032 418 1012',L,9.5,.2)+T('M184 1012 C220 1032 268 1022 300 1020 C332 1018 380 1032 418 1012',barra,7.5)
        return r+T('M188 1010 C222 1028 268 1019 300 1017 C332 1015 378 1028 414 1010','#FFFFFF',1.6,.26)
    def faixa(cor,fio,y=632):
        gd,fill=_rg(cor,mix(cor,'#FFFFFF',.20),mix(cor,'#120804',.28),True)
        return gd+F(f'M220 {y+32} C260 {y+48} 340 {y+48} 380 {y+32} L378 {y+42} C340 {y+58} 260 {y+58} 222 {y+42}Z',L,.16)+P(f'M222 {y-6} C260 {y+10} 340 {y+10} 378 {y-6} L381 {y+34} C340 {y+52} 260 {y+52} 219 {y+34}Z',fill,2.6)+T(f'M222 {y+14} C262 {y+30} 338 {y+30} 379 {y+14}',fio,4.0)+T(f'M226 {y-1} C264 {y+14} 336 {y+14} 374 {y-1}','#FFFFFF',1.5,.28)
    pernas=lambda y0: v3.pernas_nuas(pk,corpo,False,y0)+pe(256,1,pk)+pe(344,-1,pk)
    if k=='sumo':
        r=base_longa('#2F4A8A','#20355C','#4C6A9E',ouro)
        for i,x in enumerate(range(192,412,27)):
            gc='#B3202A' if i%2 else ouro
            r+=E(x,1030+(6 if 1<i<6 else 2),9,12,gc,2.4)+E(x-2.5,1026+(6 if 1<i<6 else 2),2.5,2.5,'#FFFFFF',0,.55)
        r+=P('M250 470 L350 470 L368 840 C330 858 270 858 232 840Z','#F4EFE4',3.0)+F('M254 476 L268 842 L235 838 L250 476Z','#D6CAB4',.55)
        for x,cor in ((262,ouro),(282,'#B3202A'),(300,'#5E3478'),(318,'#B3202A'),(338,ouro)): r+=T(f'M{x} 650 L{300+(x-300)*1.5} 846',cor,7.5,.9)
        r+=faixa(ouro,'#B3202A',628)
        og,of=_rg(ouro,'#FFF4C4','#9B6E18',False); r+=og
        for m in (1,-1):
            X=lambda x:300+(x-300)*m
            r+=P(f'M{X(234)} 438 L{X(258)} 436 L{X(272)} 534 L{X(244)} 542Z','#C9A04A',2.5)+E(X(246),454,13,11,'#2F6B45',2.6)+E(X(243),450,3.2,2.6,'#FFFFFF',0,.55)
        r+=T('M258 530 L236 448 M342 530 L364 448',ouro,4.5)+F('M246 522 h108 v112 c-32 9-76 9-108 0Z',L,.18)+P('M246 516 h108 v112 c-32 9 -76 9 -108 0Z',of,3.0)
        r+=T('M254 522 h92','#FFF6CC',1.8,.65)
        for i,g in enumerate(('#C0392B','#1E9E5A','#2468B4','#7D3C98','#E08E0B','#0E8F7E','#D6453D','#3498DB','#27AE60','#8E44AD','#D4AC0D','#16A085')):
            gx=260+(i%3)*30; gy=528+(i//3)*24
            r+=f'<rect x="{gx}" y="{gy}" width="22" height="17" rx="4.5" fill="{g}" stroke="{L}" stroke-width="2.1"/>'+T(f'M{gx+4} {gy+3} h10','#FFFFFF',1.6,.55)
        return r
    if k in ('romano','centuriao'):
        ofi=k=='centuriao'
        r=''
        if ofi: r+=manto(PANO['vinho'],fem)
        if not fem:
            r+=pernas(860)
            if ofi:
                gg,gf=_rg('#D9B25A','#FFF4C4','#7A5616',False); r+=gg
                for x in (256,344): r+=P(f'M{x-20} 930 C{x-17} 960 {x-14} 992 {x-13} 1018 L{x+13} 1018 C{x+14} 992 {x+17} 960 {x+20} 930Z',gf,2.7)+T(f'M{x} 938 V1012','#FFF4C4',2.8,.85)
            else:
                for x in (256,344): r+=T(f'M{x-20} 940 L{x+20} 975 M{x+20} 940 L{x-20} 975 M{x-18} 985 L{x+18} 1015 M{x+18} 985 L{x-18} 1015','#6B3A1E',5.5)
            gd,tf=_rg('#9E2B20','#BA4234','#681810',False); r+=gd
            r+=P('M226 620 C270 636 330 636 374 620 C388 720 392 810 398 884 C340 900 260 900 202 884 C208 810 212 720 226 620Z',tf,2.9)
        else: r+=base_longa('#9E2B20','#6E1A12','#C4503F',ouro)
        for x in range(216,384,28): r+=P(f'M{x} 640 h26 l4 {110+(x%56)/4} q-17 14 -34 0Z','#7A4A26',2.6)+E(x+14,746,5.5,5.5,ouro,2.0)+E(x+13,744.5,1.8,1.8,'#FFF8D0',0,.7)
        peitoral='#D4B056' if ofi else '#B9C1CC'
        luzp='#FFF2B0' if ofi else '#E6EBF0'
        sombrap='#8A6A24' if ofi else '#86909E'
        r+=f'<linearGradient id="ml{uid}" x1="0" y1="0" x2="1" y2=".4"><stop offset="0" stop-color="{sombrap}"/><stop offset=".48" stop-color="{peitoral}"/><stop offset=".76" stop-color="{luzp}"/><stop offset="1" stop-color="{sombrap}"/></linearGradient>'
        r+=P('M246 428 C264 456 282 470 300 472 C318 470 336 456 354 428 C374 436 386 460 388 498 C374 568 376 610 374 646 C330 672 270 672 226 646 C224 610 226 568 212 498 C214 460 226 436 246 428Z',f'url(#ml{uid})',3.0)
        r+=F('M228 476 L246 488 C242 560 242 612 240 644 L228 638 C228 594 226 544 218 504Z',sombrap,.50)
        if ofi:
            r+=T('M250 518 C272 542 290 528 300 512 C310 528 328 542 350 518 M256 572 C280 590 320 590 344 572 M300 516 V636','#7A5616',2.6,.8)
            r+=E(260,486,12,12,'#E9BC4A',2.4)+E(257,483,3,3,'#FFFFFF',0,.55)+E(340,486,12,12,'#E9BC4A',2.4)+E(337,483,3,3,'#FFFFFF',0,.55)+E(300,540,15,15,'#B3202A',2.6)+E(296,535,4,4,'#F6A6A6',0,.75)
        else:
            for y in (522,556,590,622): r+=T(f'M226 {y} C262 {y+16} 338 {y+16} 374 {y}',L,3.2,.75)+T(f'M230 {y+8} C264 {y+22} 336 {y+22} 370 {y+8}',luzp,2.8,.75)
            r+=T('M300 472 V660',L,2.6)
        for m in (1,-1):
            X=lambda x:300+(x-300)*m
            for i in range(3): r+=P(f'M{X(218-i*3)} {442+i*22} Q{X(250)} {426+i*24} {X(280)} {448+i*22} L{X(278)} {466+i*22} Q{X(248)} {448+i*24} {X(216-i*3)} {464+i*22}Z',peitoral,2.4)+T(f'M{X(224-i*3)} {446+i*22} Q{X(250)} {432+i*24} {X(274)} {450+i*22}',luzp,1.5,.6)
        return r+faixa('#6B3A1E',ouro,634)
    if k=='filisteu':
        fg,ff=_rg('#B98A34','#FFE28A','#785216',False)
        if not fem:
            r=pernas(840)+fg
            for x in (256,344): r+=P(f'M{x-21} 930 C{x-18} 960 {x-15} 990 {x-14} 1014 L{x+14} 1014 C{x+15} 990 {x+18} 960 {x+21} 930Z',ff,2.7)+T(f'M{x} 938 V1008','#FFE08A',3.0)
            r+=P('M226 620 C270 636 330 636 374 620 L400 836 C380 870 350 846 326 874 C312 850 288 850 274 874 C250 846 220 870 200 836Z','#E8D9B5',3.0)
            r+=T('M206 806 C260 830 340 830 394 806','#6E4A8A',11)+T('M214 776 C262 798 338 798 386 776','#B3362A',7.5)+T('M238 660 L226 836 M300 670 V846 M362 660 L374 836','#C9B68A',3.2)
        else: r=base_longa('#6E4A8A','#4E3264','#8F6AAC','#E8D9B5')+fg
        r+=P('M248 428 C266 456 284 470 300 472 C316 470 334 456 352 428 C374 436 386 460 388 498 C374 560 376 606 374 646 C330 670 270 670 226 646 C224 606 226 560 212 498 C214 460 226 436 248 428Z',ff,3.0)
        for j,y in enumerate(range(490,650,22)):
            for x in range(232+(j%2)*12,372,24): r+=T(f'M{x-11} {y} q11 17 22 0','#6E4A12',2.5,.72)+T(f'M{x-9} {y-3} q9 13 18 0','#FFF2B0',1.4,.42)
        r+=P('M230 448 L244 440 L370 636 L356 644Z','#6B3A1E',2.4)+P('M356 440 L370 448 L244 644 L230 636Z','#6B3A1E',2.4)
        return r+E(300,542,20,20,ff,2.8)+E(294,536,5,4,'#FFFFFF',0,.55)+faixa('#B3362A',ouro,634)
    if k=='camelo':
        pelo,sb,luz='#A87845','#7E5830','#D2A56C'
        pg,pf=_rg(pelo,luz,sb,False)
        if not fem: r=pernas(880)+pg; fim=910
        else: r=base_longa('#8A6B4A','#66492E','#AC8C68','#5A3A20')+pg; fim=930
        dentes=''.join(f' L{x} {fim+(30 if i%2 else -4)}' for i,x in enumerate(range(396,196,-22)))
        r+=P(f'M250 426 C268 456 284 472 300 474 C316 472 332 456 350 426 C374 434 386 456 384 494 C382 544 370 590 370 634 C390 720 404 830 414 {fim}{dentes} L186 {fim} C196 830 210 720 230 634 C230 590 218 544 216 494 C214 456 226 434 250 426Z',pf,3.0)+F(f'M238 650 C220 740 208 830 202 {fim-6} L244 {fim+10} C240 830 250 750 264 670Z',sb,.68)
        for x,y in ((250,500),(350,506),(272,556),(326,566),(246,590),(356,596),(300,520),(262,690),(330,700),(296,740),(230,760),(366,768),(270,800),(336,820),(300,860),(220,860),(382,866),(256,872),(350,884),(300,610)):
            r+=T(f'M{x-12} {y-7} q5 14 4 18 M{x} {y-9} q4 14 2 20 M{x+12} {y-7} q2 14 -2 18',sb,2.8,.78)+T(f'M{x-6} {y-12} q3 8 2 12',luz,2.2,.68)
        r+=P('M222 628 C260 646 340 646 378 628 L380 664 C340 682 260 682 220 664Z','#4A2A16',2.8)+P('M278 666 l-8 74 14 2 8-74Z','#6B3A1E',2.3)+P('M300 668 l8 62 12-4-8-60Z','#6B3A1E',2.3)
        return r+P('M244 428 C218 440 212 464 224 486 C240 470 252 480 262 494 C272 478 286 482 300 500 C314 482 328 478 338 494 C348 480 360 470 376 486 C388 464 382 440 356 428 C338 456 318 472 300 474 C282 472 262 456 244 428Z','#C49663',2.7)
    if k=='apostolo':
        r=base_longa(*PANO['linho'],c2); m=PANO[a['cor']]
        mg,mf=_rg(m[0],m[2],m[1],False); r+=mg
        r+=P('M250 430 C200 444 176 530 176 640 C172 780 160 900 150 990 C186 1006 232 1004 258 990 C250 860 260 740 278 660 C316 620 360 560 396 500 C392 464 374 436 350 428 C320 492 284 564 244 600 C236 540 242 470 250 430Z',mf,3.0)
        r+=T('M206 500 C196 640 196 820 184 978 M250 612 C300 580 350 530 388 474',m[1],4.8,.8)+T('M232 660 C228 780 226 890 230 984',m[2],3.0,.68)
        return r+P('M262 634 C290 656 340 654 374 630 L376 644 C340 668 290 670 260 648Z','#8A5A30',2.2)
    if k=='escriba':
        r=base_longa(c,s,d,ouro)+faixa('#6B3A1E',ouro)
        r+=P('M244 428 C222 496 232 640 232 900 L268 908 C268 700 262 540 262 450Z',c2,2.8)+P('M356 428 C378 496 368 640 368 900 L332 908 C332 700 338 540 338 450Z',c2,2.8)
        r+=T('M240 870 h20 M340 870 h20 M240 888 h20 M340 888 h20',ouro,3.8)+P('M338 668 h44 v52 h-44Z','#2B2118',2.6)+E(360,668,16,7,'#4A3A2A',2.2)
        return r+T('M352 664 L338 600 M368 664 L378 610',L,5.5)+T('M352 664 L338 600 M368 664 L378 610','#C9A36A',3.0)
    if k=='campones':
        if not fem:
            tg,tf=_rg(c,d,s,False)
            r=pernas(860)+tg+P('M252 426 C268 468 286 494 300 498 C314 494 332 468 348 426 C374 434 384 456 386 494 C398 590 402 720 410 880 C372 900 336 886 300 892 C264 898 228 902 190 880 C198 720 202 590 214 494 C216 456 226 434 252 426Z',tf,3.0)
            r+=F('M240 660 C224 740 214 820 210 876 L246 888 C242 820 252 740 264 672Z',s,.68)
        else: r=base_longa(c,s,d,c2)
        r+=faixa('#8A6A3A','#C9A36A',628)+P('M250 668 C262 760 250 800 236 840 C272 862 330 862 366 840 C350 800 338 760 350 668Z','#C9B489',2.8)+T('M262 800 C290 816 320 816 342 800','#9C865C',4.0)
        for x,y in ((276,810),(292,818),(312,816),(326,806),(300,802)): r+=E(x,y,6.5,4.5,'#C9A04A',2.0)+E(x-2,y-1,1.6,1.2,'#FFF4CC',0,.6)
        return r+P('M250 438 L260 432 L356 656 L346 662Z','#8B5A2B',2.4)+T('M256 440 L350 656','#B8824B',1.6,.55)
    if k=='rei':
        r=manto(PANO['vinho'] if a['cor']!='vinho' else PANO['purpura'],fem)+base_longa(c,s,d,ouro)
        og,of=_rg(ouro,'#FFF4C4','#9B6E18',False); r+=og
        r+=P('M268 480 L332 480 L346 1022 C316 1032 284 1032 254 1022Z',of,2.8)
        for y in (560,720,800,880,960): r+=P(f'M300 {y-17} l13 17 -13 17 -13 -17Z','#B3202A',2.2)+E(296,y-5,3,3,'#F6A6A6',0,.75)
        r+=faixa(ouro,'#B3202A',628)+E(300,652,15,15,'#2468B4',2.6)+E(295,647,4,4,'#A6D4FA',0,.8)
        r+=F('M244 432 C256 502 276 544 300 550 C324 544 344 502 356 432 L414 458 C398 552 352 604 300 610 C248 604 202 552 186 458Z',L,.14)
        r+=P('M244 426 C256 496 276 538 300 544 C324 538 344 496 356 426 L414 452 C398 546 352 598 300 604 C248 598 202 546 186 452Z','#F7F3EA',2.8)
        for x,y in ((204,466),(226,522),(258,562),(300,576),(342,562),(374,522),(396,466)): r+=F(f'M{x} {y-9} C{x+6} {y} {x+6} {y+8} {x} {y+8} C{x-6} {y+8} {x-6} {y} {x} {y-9}Z','#2A1A14')
        return r+T('M244 448 C262 540 338 540 356 448',L,10,.22)+T('M244 448 C262 540 338 540 356 448',ouro,7.5)+E(300,518,17,17,of,2.8)+E(300,518,7.5,7.5,'#B3202A',2.2)+E(297,515,2.5,2.5,'#F6A6A6',0,.8)
    if k=='rainha':
        r=manto(PANO[a['cor2']],True)+base_longa(c,s,d,ouro)
        og,of=_rg(ouro,'#FFF4C4','#9B6E18',False); r+=og
        r+=P('M286 480 L314 480 L362 1022 C322 1036 278 1036 238 1022Z',mix(c,'#FFFFFF',.35),2.8)+T('M286 480 L238 1022 M314 480 L362 1022',ouro,6.0)
        for x,y in ((300,600),(300,720),(286,840),(314,840),(268,950),(300,950),(332,950)): r+=E(x,y,7.5,7.5,'#F7F3EA',2.2)+E(x-2.2,y-2.2,2.2,2.2,'#FFFFFF')
        r+=faixa(ouro,'#2468B4',616)+P('M286 636 h28 l6 120 -20 24 -20 -24Z',of,2.6)
        r+=P('M244 430 C246 520 272 556 300 558 C328 556 354 520 356 430 C342 462 322 474 300 474 C278 474 258 462 244 430Z',of,2.8)
        for x,y,cor_ in ((254,484,'#B3202A'),(274,514,'#2468B4'),(300,528,'#B3202A'),(326,514,'#2468B4'),(346,484,'#B3202A')): r+=E(x,y,8.5,10.5,cor_,2.2)+E(x-2.5,y-3,2.5,2.5,'#FFFFFF',0,.7)
        return r
    if k=='diaconisa':
        r=manto(PANO[a['cor2']],True)+base_longa(c,s,d,ouro)+faixa(c2,ouro,622)
        og,of=_rg(ouro,'#FFF4C4','#9B6E18',False); r+=og
        r+=P('M246 432 C264 494 336 494 354 432 L346 426 C328 464 272 464 254 426Z',of,2.6)
        r+=T('M240 440 C208 550 200 720 194 992 M360 440 C392 550 400 720 406 992',ouro,6.0)
        for y in (690,770,850,930): r+=E(300,y,5.5,5.5,of,2.0)+E(298,y-2,1.8,1.8,'#FFFFFF',0,.65)
        return r
    if k=='profetisa':
        r=base_longa(c,s,d,c2)+faixa(c2,ouro); m=PANO[a['cor2']]
        mg,mf=_rg(m[0],m[2],m[1],False); r+=mg
        for mm in (1,-1):
            X=lambda x:300+(x-300)*mm
            r+=P(f'M{X(244)} 428 C{X(202)} 500 {X(200)} 640 {X(170)} 790 C{X(196)} 804 {X(216)} 796 {X(232)} 780 C{X(240)} 660 {X(262)} 560 {X(268)} 456Z',mf,2.8)+T(f'M{X(248)} 446 C{X(236)} 560 {X(214)} 680 {X(206)} 786',ouro,5.2)
        return r+T('M262 470 C280 520 320 520 338 470','#7A5A34',4.2)+E(300,512,14,14,ouro,2.6)+E(295,507,4,4,'#FFF8D0',0,.7)
    r=base_longa(*PANO['branco'],c2); m=PANO[a['cor']]   # romana
    mg,mf=_rg(m[0],m[2],m[1],False); r+=mg
    r+=P('M352 426 C394 446 414 486 398 522 C350 600 268 650 240 700 C226 830 214 930 208 1004 L268 1020 C274 900 300 790 362 724 C380 800 372 920 386 1024 L426 1012 C408 870 384 740 368 636 C378 560 372 480 346 460Z',mf,3.0)
    r+=T('M386 516 C340 604 268 658 250 722 M356 710 C344 830 332 930 330 1010',m[1],4.8,.75)+E(368,446,15,15,ouro,2.6)+E(364,442,4,4,'#FFF8D0',0,.7)
    return r+P('M232 625 C270 647 330 647 368 625 L370 636 C330 658 270 658 230 636Z',ouro,2.2)
