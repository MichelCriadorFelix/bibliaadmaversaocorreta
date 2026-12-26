# modelos prontos: os mesmos do app (Tracos e "Quem voce seria na Biblia?")
TRACOS={   # nome: ajustes de rosto, olhos, nariz, boca, sobrancelha, pele e cabelo
 'oriente':('Oriente Médio',dict(rosto='classico',pele='morena',olho='amendoado',corOlho='castanho',sobr='grossa',nariz='marcado',labios='medios',corCab='escuro')),
 'africano':('Africano',dict(rosto='oval',pele='negra',olho='grande',corOlho='escuro',sobr='natural',nariz='largo',labios='carnudos',corCab='preto')),
 'asiatico':('Oriental',dict(rosto='suave',pele='rosada',olho='oriental',corOlho='escuro',sobr='suave',nariz='pequeno',labios='medios',corCab='preto')),
 'europeu':('Europeu',dict(rosto='oval',pele='clara',olho='redondo',corOlho='azul',sobr='fina',nariz='fino',labios='finos',corCab='loiro')),
 'indigena':('Indígena',dict(rosto='redondo',pele='dourada',olho='puxado',corOlho='escuro',sobr='reta',nariz='natural',labios='carnudos',corCab='preto')),
 'indiano':('Indiano',dict(rosto='classico',pele='escura',olho='aberto',corOlho='escuro',sobr='cheia',nariz='aquilino',labios='carnudos',corCab='preto')),
}
def traco(k,sexo):
    c=dict(TRACOS[k][1])
    if sexo=='f': c.update(cilios='curtos',cabelo={'africano':'cacho_longo','asiatico':'franja_longa','europeu':'ondas','indigena':'longo','indiano':'duas_trancas','oriente':'ondas'}[k])
    else: c.update(cabelo={'africano':'cacho_curto','asiatico':'social','europeu':'repartido','indigena':'medio','indiano':'para_tras','oriente':'ondulado'}[k])
    return c
# personagens: (nome, roupa, cabeca, cor, cor2, item, extras)
PERSONAGENS={
 'm':{'profeta':('Profeta','hebreu','manto','terra','linho','cajado',dict(barba='cheia')),
      'apostolo':('Apóstolo','apostolo','nada','oliva','linho','pergaminho',dict(barba='curta')),
      'rei':('Rei','rei','coroa','azul','purpura','nada',dict(barba='cheia')),
      'sacerdote':('Sacerdote','sacerdote','mitra','azul','vinho','shofar',dict(barba='longa')),
      'levita':('Levita','linho','faixa','branco','azul','harpa',dict(barba='curta')),
      'pastor':('Pastor de ovelhas','pastor','pano','oliva','ocre','cajado',dict(barba='curta',ovelha=True)),
      'filisteu':('Filisteu','filisteu','penacho','purpura','vinho','espada',dict(barba='sem'))},
 'f':{'profeta':('Profetisa','profetisa','manto','oliva','linho','pergaminho',{}),
      'apostolo':('Discípula','manto','nada','terra','linho','cesta',{}),
      'rei':('Rainha','rainha','coroa','purpura','vinho','nada',dict(brincos='gota')),
      'juiza':('Juíza','grego','louros','vinho','bege','pergaminho',{}),
      'levita':('Levita','linho','faixa','branco','azul','pandeiro',{}),
      'pastor':('Pastora de ovelhas','pastor','pano','oliva','ocre','cajado',dict(ovelha=True)),
      'filisteu':('Filisteia','filisteu','penacho','purpura','vinho','espada',{})}}
def personagem(k,sexo):
    n,roupa,cab,cor,cor2,item,ex=PERSONAGENS[sexo][k]
    return dict(roupa=roupa,cabeca=cab,cor=cor,cor2=cor2,item=item,**ex)
