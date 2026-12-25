const L='#3A2015';
const P=(d,f,w=1.8,x='')=>`<path d="${d}" fill="${f}" stroke="${L}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const F=(d,f,o=1)=>`<path d="${d}" fill="${f}" opacity="${o}"/>`;
const T=(d,c,w,o=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const C=(x,y,r,f,w=1.8)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${L}" stroke-width="${w}"/>`;
function tom(h,q){const n=parseInt(h.slice(1),16),m=c=>Math.max(0,Math.min(255,Math.round(q<0?c*(1+q):c+(255-c)*q)));return '#'+[n>>16,(n>>8)&255,n&255].map(c=>m(c).toString(16).padStart(2,'0')).join('');}
const OURO='#E2BC62';
const TRACOS={
 oriente:{rosto:'M150 58C114 58 103 84 104 112C105 136 110 150 122 160Q136 172 150 172Q164 172 178 160C190 150 195 136 196 112C197 84 186 58 150 58Z',nariz:'M153 108Q151 118 156 126Q160 134 152 140M141 136Q144 142 152 141Q158 142 160 136',boca:[1.08,1.05],olho:'',sob:1.5},
 africano:{rosto:'M150 60C110 60 100 86 102 112C100 140 112 160 128 167Q139 171 150 171Q161 171 172 167C188 160 200 140 198 112C200 86 190 60 150 60Z',nariz:'M146 112Q145 124 141 130C132 132 131 143 141 142Q150 147 159 142C169 143 168 132 159 130Q155 124 154 112',boca:[1.18,1.35],olho:' scale(1.06)',sob:.9},
 asiatico:{rosto:'M150 60C108 60 100 88 101 114C102 142 122 164 150 166C178 164 198 142 199 114C200 88 192 60 150 60Z',nariz:'M146 128Q147 134 143 136Q150 140 157 136Q153 134 154 128',boca:[.82,.9],olho:' rotate(-7) scale(1 .6)',sob:.55},
 europeu:{rosto:'M150 54C118 54 109 84 110 112C111 138 122 154 136 168Q143 176 150 176Q157 176 164 168C178 154 189 138 190 112C191 84 182 54 150 54Z',nariz:'M153 108L155 138Q154 145 146 142M142 138Q143 142 146 142',boca:[.92,.55],olho:' scale(.96)',sob:.7},
 indigena:{rosto:'M150 60C112 60 102 80 101 102C96 116 97 128 106 138Q114 164 150 170Q186 164 194 138C203 128 204 116 199 102C198 80 188 60 150 60Z',nariz:'M147 108Q147 124 139 135Q139 143 150 142Q161 143 161 135Q153 124 153 108',boca:[1.12,1.25],olho:' rotate(-4) scale(1 .76)',sob:1,macas:1},
 indiano:{rosto:'M150 57C114 57 105 84 106 112C107 134 120 154 134 165Q142 171 150 171Q158 171 166 165C180 154 193 134 194 112C195 84 186 57 150 57Z',nariz:'M150 106Q150 122 156 134Q158 143 150 147Q142 143 144 136M143 141Q150 146 157 141',boca:[1.02,1.3],olho:' scale(1.2 1.12)',sob:1.35,kohl:1}};
const PADRAO={traco:'oriente',sexo:'m',papel:'profeta',pele:'#C58760',olho:'amendoado',corOlho:'#5A3418',cabelo:'ondulado',corCab:'#3B2416',barba:'cheia',cabeca:'papel',estilo:'hebreu',cor:'#7F3A22',item:'cajado',fundo:'deserto'};
function defs(a){
  const g=(id,c1,c2,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`;
  const r=(id,c1,c2,cx='.42',cy='.38')=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r=".72"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>`;
  const claro=a.cor2;
  return r('pele',tom(a.pele,.16),tom(a.pele,-.13))+g('roupa',tom(a.cor,.14),tom(a.cor,-.34),1,.25)+g('faixa',tom(claro,.2),tom(claro,-.22),1,.3)+g('cab',tom(a.corCab,.2),tom(a.corCab,-.3))+g('bar',tom(a.corBar,.2),tom(a.corBar,-.3))+g('ouro','#FFE8A6','#A87A26')+g('aco','#F1F4F7','#77828F',1,.4)+`<radialGradient id="h"><stop offset="0" stop-color="#FFF2C8" stop-opacity=".85"/><stop offset="1" stop-color="#FFF2C8" stop-opacity="0"/></radialGradient>`;
}
function fundo(k){
  const ceu={deserto:['#35608F','#F3B877'],templo:['#2A1038','#B76A3C'],mar:['#123A66','#8FD0DC'],sinai:['#1B1030','#C4532C'],jardim:['#4A8FB0','#DDEBB0'],noite:['#050B24','#2E3F7A'],palacio:['#3A0A10','#B04A2E']}[k];
  let s=`<linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${ceu[0]}"/><stop offset="1" stop-color="${ceu[1]}"/></linearGradient><rect x="-90" width="480" height="420" fill="url(#ceu)"/><circle cx="150" cy="130" r="165" fill="url(#h)" opacity=".7"/>`;
  const estrelas=n=>{for(let i=0;i<n;i++){s+=`<circle cx="${(i*97)%400-50}" cy="${(i*53)%190+8}" r="${i%5===0?2.2:1.1}" fill="#FFF7DA"/>`;}};
  if(k==='deserto') s+=`<circle cx="262" cy="70" r="24" fill="#FFE9B0"/>`+F('M-90 300L10 222L96 300Z','#B9793F',.75)+F('M20 300L84 244L150 300Z','#C98A4C',.75)+F('M-90 312C30 268 110 300 190 306C260 270 330 280 390 300V420H-90Z','#D29A5A')+F('M-90 362C60 330 180 380 390 340V420H-90Z','#B57C42')+T('M288 340V262M288 290q-20 0-20-22M288 278q20 0 20-24','#3F6B3A',9);
  if(k==='templo') { for(const x of [-52,6,256,314]) s+=`<rect x="${x}" y="62" width="34" height="290" fill="#E7D6AE"/><rect x="${x+6}" y="66" width="6" height="280" fill="#B89C6A"/><rect x="${x+22}" y="66" width="6" height="280" fill="#B89C6A"/><rect x="${x-8}" y="44" width="50" height="22" rx="5" fill="url(#ouro)"/>`; s+=F('M92 190V110Q150 56 208 110V190Z','#FFDF9A',.35)+`<rect x="-90" y="352" width="480" height="68" fill="#7C5A3A"/>`+T('M-90 372H390M-90 398H390','#5E4029',2); }
  if(k==='palacio') { s+=F('M-60 0H60Q40 150 -20 250V0Z','#7A0F1C')+F('M360 0H240Q260 150 320 250V0Z','#7A0F1C')+T('M24 0Q18 140 -30 240M276 0Q282 140 330 240','#D9A441',5); for(const x of [78,222]) s+=`<rect x="${x-9}" y="150" width="18" height="200" fill="#8A6231"/>`+C(x,142,13,'#FFB540',0); s+=`<rect x="-90" y="348" width="480" height="72" fill="#3B1710"/>`+F('M96 348H204L262 420H38Z','#8E1B1F'); }
  if(k==='mar') { s+=F('M-90 0C-10 60 -30 140 30 200C60 250 40 320 66 420H-90Z','#1D6C93',.9)+F('M390 0C310 60 330 140 270 200C240 250 260 320 234 420H390Z','#1D6C93',.9)+T('M-20 80q34 30 10 62M14 188q36 34 20 80M320 80q-34 30-10 62M286 188q-36 34-20 80','#DFF6FF',5,.8)+F('M50 350H250L272 420H28Z','#C9A36A'); }
  if(k==='sinai') { estrelas(20); s+=F('M-90 340L40 180L80 212L150 92L214 196L250 170L390 340Z','#3A1C17')+F('M126 134L150 92L176 134L160 126L150 140L140 126Z','#FF9B45',.9)+T('M176 40l-18 34h16l-20 40','#FFF2A8',4)+F('M-90 336C80 300 220 370 390 330V420H-90Z','#2A130F'); }
  if(k==='jardim') { for(const [x,y,r] of [[-30,150,54],[20,110,44],[282,140,58],[332,190,46]]) s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#3F7A3C"/><circle cx="${x-12}" cy="${y-14}" r="${r*.6}" fill="#5A9A4A"/>`; s+=`<rect x="-6" y="170" width="16" height="190" fill="#6B4A2A"/><rect x="288" y="170" width="16" height="190" fill="#6B4A2A"/>`+F('M-90 326C40 292 250 372 390 316V420H-90Z','#6FA24B'); for(let i=0;i<22;i++) s+=`<circle cx="${(i*67)%440-60}" cy="${360+(i*29)%40}" r="3.4" fill="${['#FFF','#FFD34E','#E8607A'][i%3]}"/>`; }
  if(k==='noite') { estrelas(46); s+=`<circle cx="62" cy="64" r="22" fill="#F4EFD2"/><circle cx="72" cy="56" r="20" fill="#0C1538"/>`+F('M-90 330C60 280 130 350 240 318C300 300 350 300 390 316V420H-90Z','#101A36'); }
  return s+`<ellipse cx="150" cy="391" rx="74" ry="10" fill="#000" opacity=".32"/>`;
}
// membro afilado entre dois pontos
function membro(p,q,w0,w1,f){const dx=q[0]-p[0],dy=q[1]-p[1],n=Math.hypot(dx,dy)||1,ux=-dy/n,uy=dx/n,pt=(o,w,s)=>`${(o[0]+ux*w/2*s).toFixed(1)} ${(o[1]+uy*w/2*s).toFixed(1)}`;
  return P(`M${pt(p,w0,1)}L${pt(q,w1,1)}Q${(q[0]+dx/n*w1*.25).toFixed(1)} ${(q[1]+dy/n*w1*.25).toFixed(1)} ${pt(q,w1,-1)}L${pt(p,w0,-1)}Q${(p[0]-dx/n*w0*.4).toFixed(1)} ${(p[1]-dy/n*w0*.4).toFixed(1)} ${pt(p,w0,1)}Z`,f);}
const MAO_ABERTA='M-7 4C-9-3-17-7-19-15C-20-20-15-22-12-17L-9-12L-10-28C-10-33-5-33-4.6-28L-4-17L-3.8-32C-3.8-37 2-37 2.1-32L2.3-17L3.6-30C4-35 9.4-34 9-29L8-16L10-23C11-28 15.5-26.5 14.6-22L12.5-7C12 0 9 3 7 5Z';
function maoAberta(x,y,ang,pele,esc=1){return `<g transform="translate(${x} ${y}) rotate(${ang}) scale(${esc})">`+P(MAO_ABERTA,pele,1.6)+T('M-7-8q6 3 10-1','#7A3E20',1,.45)+'</g>';}
function punho(x,y,pele){return `<g transform="translate(${x} ${y})">`+P('M-10-12C-3-17 9-15 11-10C15-9 15-4 11-3C15-2 15 4 11 4C15 6 13 12 9 11C9 16 3 17-3 15C-10 14-13 7-13 0C-13-5-12-9-10-12Z',pele,1.6)+T('M11-10C6-9 2-9-2-9M11-3C6-2 2-2-2-2M11 4C6 5 2 5-2 5','#5E2E16',1.3,.75)+P('M-12-6C-6-10 2-7 3-3C4 1-1 2-4 0L-12 1Z',pele,1.4)+'</g>';}
function braco(lado,pose,a,item_){
  const S=[113,193];
  const PO={baixo:[[99,240],[96,284]],aceno:[[68,206],[60,160]],continencia:[[54,178],[101,100]],bencao:[[66,192],[54,142]],item:[[94,240],[76,262]]}[pose];
  const [E,W]=PO, pele='url(#pele)';
  const curta=['armadura','grego','pastor'].includes(a.estilo);
  const pano=a.estilo==='armadura'?'url(#faixa)':(a.estilo==='sacerdote'?'#F6F0E0':'url(#roupa)');
  const mid=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
  let sup, ante;
  if(curta){ sup=membro(S,E,20,16,pele)+membro(S,mid(S,E,.6),27,23,pano); ante=membro(E,W,17,11,pele)+(a.estilo==='armadura'?membro(mid(E,W,.35),mid(E,W,.88),17,14,'url(#ouro)'):''); }
  else { const m=mid(E,W,.74); sup=membro(S,E,28,23,pano); ante=membro(mid(E,W,.6),W,13,11,pele)+membro(E,m,22,29,pano)+T(`M${mid(E,W,.62)[0]-9} ${mid(E,W,.62)[1]}l18 0`,OURO,2.5,.9); }
  let mao='';
  const ang={baixo:178,aceno:-8,continencia:66,bencao:-22}[pose];
  if(pose==='item') mao=item(item_)+punho(W[0]-5,W[1],pele);
  else mao=maoAberta(W[0],W[1],ang,pele,pose==='continencia'?.95:1);
  const cls={aceno:'ace',continencia:'con',bencao:'ben'}[pose]||'';
  const s=sup+(cls?`<g class="${cls}" style="transform-origin:${E[0]}px ${E[1]}px">${ante+mao}</g>`:ante+mao);
  return lado===0?s:`<g transform="translate(300 0) scale(-1 1)">${s}</g>`;
}
function item(i){const x=71,y=262;
  const tr=(d,c,w)=>T(d,L,w+4)+T(d,c,w);
  if(i==='cajado') return tr(`M${x} 388V150C${x} 122 ${x+30} 120 ${x+28} 146C${x+27} 158 ${x+14} 158 ${x+15} 148`,'#A8763C',6)+T(`M${x-1} 380V170`,'#E0B377',1.5,.7);
  if(i==='tabuas') return [-27,3].map(d=>P(`M${x+d} ${y+20}V${y-32}q14-20 28 0V${y+20}Z`,'#CFC6B4')+T(`M${x+d+6} ${y-22}h16M${x+d+6} ${y-12}h16M${x+d+6} ${y-2}h16M${x+d+6} ${y+8}h12`,'#5F574A',2)).join('');
  if(i==='pergaminho') return P(`M${x-22} ${y-40}h40v62h-40Z`,'#F4E4BC')+T(`M${x-14} ${y-26}h24M${x-14} ${y-16}h24M${x-14} ${y-6}h24M${x-14} ${y+4}h17`,'#8A6330',2)+P(`M${x-28} ${y-48}h52v10h-52Z`,'url(#ouro)')+P(`M${x-28} ${y+20}h52v10h-52Z`,'url(#ouro)');
  if(i==='harpa') return tr(`M${x-6} ${y+32}C${x-52} ${y-10} ${x-42} ${y-70} ${x+20} ${y-50}`,OURO,7)+tr(`M${x-6} ${y+32}L${x+20} ${y-50}`,OURO,5)+T(`M${x-26} ${y-52}V${y+6}M${x-15} ${y-55}V${y+17}M${x-4} ${y-56}V${y+28}M${x+7} ${y-53}V${y-6}`,'#FFF4CC',1.2);
  if(i==='espada') return P(`M${x-5} ${y-14}L${x-4} ${y-108}L${x} ${y-122}L${x+4} ${y-108}L${x+5} ${y-14}Z`,'url(#aco)')+T(`M${x} ${y-20}V${y-106}`,'#77828F',1)+P(`M${x-19} ${y-18}q19 8 38 0v8q-19 8-38 0Z`,'url(#ouro)')+P(`M${x-4} ${y-8}h8v28h-8Z`,'#6B3A1E')+C(x,y+24,6,'url(#ouro)');
  if(i==='lampada') return `<circle class="luz" cx="${x-30}" cy="${y-38}" r="30" fill="url(#h)"/>`+P(`M${x-32} ${y-34}q-9 15 1 17q11-3-1-17Z`,'#FFB02E',1)+F(`M${x-31} ${y-27}q-4 7 1 9q5-2-1-9Z`,'#FFF2A8')+P(`M${x-38} ${y-17}q30-17 54-1q-4 24-28 24q-20-2-26-23Z`,'#C07A44')+T(`M${x+15} ${y-16}q20-2 4 18`,L,5);
  if(i==='shofar') return P(`M${x+10} ${y+8}C${x-26} ${y+12} ${x-56} ${y-8} ${x-52} ${y-66}Q${x-38} ${y-76} ${x-28} ${y-60}C${x-32} ${y-30} ${x-12} ${y-12} ${x+12} ${y-8}Z`,'#E6C38A')+T(`M${x-48} ${y-40}q10 2 18-4M${x-38} ${y-16}q8-4 12-12M${x-18} ${y}q4-6 4-14`,'#8A6330',1.4);
  return '';
}
function pernas(a){const pele='url(#pele)', curta=['armadura','pastor'].includes(a.estilo)&&a.sexo==='m';
  let s='';
  if(curta) for(const x of [132,168]) { s+=membro([x,296],[x,372],22,13,pele); s+=a.estilo==='armadura'?membro([x,336],[x,370],17,14,'url(#ouro)'):T(`M${x-8} 344l16 12M${x+8} 344l-16 12M${x-7} 360l14 8`,'#6B3A1E',2.2); }
  for(const d of [-1,1]) { const x=150+d*18; s+=P(`M${x-9} 372q9-5 18 0l${d*7+2} 12q${d*2-1} 7 ${-6} 7h${-16}q-9-1-4-9Z`,'#8A5A30')+T(`M${x-8} 379q9 5 18 0`,'#4A2A12',2); }
  return s;
}
function corpo(a){
  const f=a.sexo==='f', e=a.estilo, R='url(#roupa)', Fx='url(#faixa)', O='url(#ouro)';
  const sh='#000';
  const longa=`M122 176Q150 170 178 176C194 180 196 192 192 210C184 236 182 250 186 272C194 310 204 342 210 372Q180 384 150 382Q120 384 90 372C96 342 106 310 114 272C118 250 116 236 108 210C104 192 106 180 122 176Z`;
  const curta=`M122 176Q150 170 178 176C194 180 196 192 192 210C184 234 182 248 184 270L196 318Q150 332 104 318L116 270C118 248 116 234 108 210C104 192 106 180 122 176Z`;
  const dobras=(y1)=>T(`M132 280Q126 ${(280+y1)/2} 120 ${y1}M150 284V${y1+4}M168 280Q176 ${(280+y1)/2} 182 ${y1}`,sh,2.5,.22);
  const cinto=(c,y=262)=>P(`M116 ${y-6}Q150 ${y+4} 184 ${y-6}L185 ${y+7}Q150 ${y+18} 115 ${y+7}Z`,c);
  const decote=P('M132 174Q150 210 168 174Q150 182 132 174Z','url(#pele)',1.4);
  let s='';
  if(e==='hebreu') s=P(longa,R)+dobras(370)+decote+T('M130 174Q150 214 170 174',OURO,3)+P('M118 178L136 176L128 372Q112 374 100 368C108 320 122 260 118 178Z',Fx)+P('M182 178L164 176L172 372Q188 374 200 368C192 320 178 260 182 178Z',Fx)+T('M103 352q12 5 25 4M172 356q13 1 25-4',a.cor,4)+cinto('#7A4A22')+T('M140 268l-8 44M148 270l2 38','#7A4A22',4);
  if(e==='manto') s=P(longa,R)+dobras(370)+decote+P('M120 176Q100 184 98 204C92 262 82 326 74 368Q96 380 118 372C118 300 126 230 138 178Z',Fx)+P('M180 176Q200 184 202 204C208 262 218 326 226 368Q204 380 182 372C182 300 174 230 162 178Z',Fx)+T('M112 190C104 260 96 320 90 366M188 190C196 260 204 320 210 366',sh,2,.2)+T('M136 184Q150 196 164 184',OURO,4)+C(136,184,6,O)+C(164,184,6,O)+cinto('#5E3718');
  if(e==='real') s=P('M118 174Q70 220 58 372Q150 398 242 372Q230 220 182 174Z',Fx)+P(longa,R)+dobras(368)+P('M141 196h18l5 182h-28Z',O)+T('M150 204v166',a.cor,2,.6)+T('M92 368Q150 390 208 368',OURO,8)+cinto(O)+C(150,264,6,'#B3202A')+P('M116 176Q150 232 184 176L196 190Q150 258 104 190Z','#F7F3EA')+[[118,198],[132,214],[150,224],[168,214],[182,198]].map(([x,y])=>F(`M${x} ${y-4}l3 8h-6Z`,'#2A1A14')).join('');
  if(e==='grego') s=P(longa,'url(#faixa)')+dobras(370)+P('M178 176C196 182 196 196 190 214C170 250 130 268 108 288C104 320 100 346 92 366L120 376C128 330 150 284 188 260L186 272C196 300 190 330 196 376L212 370C200 320 186 270 186 246C196 220 204 190 178 176Z',R)+T('M96 362h10v-8h10v10M128 370h10v-8h10v8h10v-8h10v8h10v-8h10v8h10v-8h9',OURO,2.6)+C(180,184,7,O)+cinto(O,258);
  if(e==='armadura') s=(f?'':'')+P('M120 176Q76 230 70 356Q92 366 108 352L130 200Z',Fx)+P('M180 176Q224 230 230 356Q208 366 192 352L170 200Z',Fx)+P(f?longa:curta,R)+P('M120 178Q150 170 180 178L190 214Q178 252 182 270Q150 282 118 270Q122 252 110 214Z','url(#aco)')+T('M124 208q26 16 52 0M128 230q22 10 44 0M132 248q18 8 36 0M150 214v56',sh,2,.35)+[104,122,140,158,176].map(x=>P(`M${x+4} 272h15l3 34q-10 8-20 0Z`,'#7A2A1C')+C(x+12,297,3.4,O,1)).join('')+cinto('#5E3718',268)+C(150,194,11,O)+P('M104 184q16-18 32-8l-6 18q-16-6-26-10ZM196 184q-16-18-32-8l6 18q16-6 26-10Z','url(#aco)');
  if(e==='sacerdote') s=P(longa,'#F6F0E0')+dobras(368)+decote+P('M126 182L140 180L136 320L122 318ZM174 182L160 180L164 320L178 318Z',R)+cinto(R)+P('M128 196h44v46h-44Z',O)+['#C0392B','#1E9E5A','#2468B4','#7D3C98','#E08E0B','#0E8F7E','#D6453D','#3498DB','#27AE60','#8E44AD','#D4AC0D','#16A085'].map((g,i)=>`<rect x="${133+(i%3)*13}" y="${200+Math.floor(i/3)*10}" width="8" height="7" rx="2" fill="${g}" stroke="${L}" stroke-width=".8"/>`).join('')+T('M128 196L122 178M172 196L178 178',OURO,2.5)+[100,116,132,148,164,180,196].map((x,i)=>C(x,[370,375,378,379,378,375,370][i],4.5,O,1)).join('');
  if(e==='linho') s=P(longa,'#F6F0E0')+dobras(370)+decote+P('M128 262h44l8 84q-30 12-60 0Z',Fx)+T('M132 334q18 7 36 0',OURO,3)+P('M112 180L128 176L182 262L168 268Z',R)+cinto(R)+T('M140 270l-6 46M150 272l2 40',a.cor,6);
  if(e==='pastor') s=P(f?longa:curta,R)+dobras(f?368:314)+decote+P('M118 178Q106 190 110 214Q116 238 114 266l6 6 6-7 6 8 7-7 2-92ZM182 178Q194 190 190 214Q184 238 186 266l-6 6-6-7-6 8-7-7-2-92Z','#EDE3CC')+T('M118 196q6 4 10 0M114 226q7 4 12 0M118 254q6 4 12 0M172 196q6 4 10 0M174 226q7 4 12 0M170 254q6 4 12 0','#B7A88A',1.6)+cinto('#6B4423')+P('M180 270h30v32q-15 12-30 0Z','#8A5A30')+T('M122 182L198 274','#5E3718',5);
  if(a.extra==='capa') s=P('M122 178Q62 220 56 368Q100 386 134 370L140 200ZM178 178Q238 220 244 368Q200 386 166 370L160 200Z',Fx)+s+C(128,184,6,O)+C(172,184,6,O)+T('M128 184Q150 198 172 184',OURO,3);
  if(a.extra==='xale') s+=P('M122 172Q150 196 178 172L204 190Q186 214 150 232Q114 214 96 190Z','#F1EAD8')+T('M104 192q46 36 92 0M110 185q40 30 80 0','#2F5FA8',3)+T('M128 222l-3 14M150 232v15M172 222l3 14','#D8CDB0',3);
  if(a.extra==='colar') s+=T('M130 180Q150 226 170 180',OURO,5)+C(150,214,9,O)+C(150,214,3.6,'#B3202A',1);
  if(a.extra==='cinto') s+=cinto(O)+C(150,264,9,O)+C(150,264,4,'#2468B4',1);
  if(a.extra==='bolsa') s+=T('M180 184L118 280','#5E3718',5)+P('M98 272h32v30q-16 13-32 0Z','#8A5A30')+P('M98 272q16 16 32 0v8q-16 14-32 0Z','#6B3A1E');
  return s;
}
function rosto(a){
  const f=a.sexo==='f', P_='url(#pele)', som=tom(a.pele,-.3);
  const queixo=f?'M150 58C116 58 104 84 105 112C106 140 128 166 150 166C172 166 194 140 195 112C196 84 184 58 150 58Z':'M150 58C114 58 103 84 104 112C105 134 112 148 126 159Q138 168 150 168Q162 168 174 159C188 148 195 134 196 112C197 84 186 58 150 58Z';
  const tr=TRACOS[a.traco];
  let s=P('M137 148h26v26q-13 10-26 0Z',P_)+F('M137 156q13 12 26 0v8q-13 9-26 0Z',som,.45);
  s+=P('M106 108C94 102 92 124 101 132Q106 137 110 132Z',P_)+P('M194 108C206 102 208 124 199 132Q194 137 190 132Z',P_);
  s+=f?`<g transform="translate(150 0) scale(.95 1) translate(-150 0)">`+P(tr.rosto,P_)+'</g>':P(tr.rosto,P_);
  if(tr.macas) s+=T('M110 130q10 8 22 8M190 130q-10 8-22 8',som,2,.6);
  const O={redondo:['M-10 0C-10-9 10-9 10 0C10 8-10 8-10 0Z',5.4],amendoado:['M-12 1C-6-8 6-8 12-2C6 5-5 6-12 1Z',4.8],doce:['M-11 1C-11-11 11-11 11 1C7 9-7 9-11 1Z',6.4],serio:['M-12-2Q0-6 12-3C8 5-7 5-12-2Z',4.2]}[a.olho];
  s+=`<g class="pisca" style="transform-origin:150px 112px">`;
  for(const [x,esp] of [[130,1],[170,-1]]) { const id='o'+x; s+=`<g transform="translate(${x} 112) scale(${esp} 1)${tr.olho}"><clipPath id="${id}"><path d="${O[0]}"/></clipPath><path d="${O[0]}" fill="#FDFBF7"/><g clip-path="url(#${id})"><circle cx="${esp}" cy="0" r="${O[1]}" fill="${a.corOlho}"/><circle cx="${esp}" cy="0" r="${O[1]*.5}" fill="#160C07"/><circle cx="${esp*3}" cy="-2.4" r="1.7" fill="#fff"/></g><path d="${O[0]}" fill="none" stroke="${L}" stroke-width="1.4"/>`+T(O[0].split('C')[0].length?({redondo:'M-10 0C-10-9 10-9 10 0',amendoado:'M-12 1C-6-8 6-8 12-2',doce:'M-11 1C-11-11 11-11 11 1',serio:'M-12-2Q0-6 12-3'})[a.olho]:'',L,f?3:2.2)+(f?T('M-11 0l-4-3M-9-4l-3-4',L,1.6):'')+'</g>'; }
  s+='</g>';
  const sb=a.corSob==='#B9B6B2'?'#8C8884':tom(a.corSob,-.15);
  s+=T(a.olho==='serio'?'M117 97Q130 95 143 103M157 103Q170 95 183 97':'M118 100Q130 92 143 99M157 99Q170 92 182 100',sb,(f?2.8:4.4)*tr.sob);
  if(tr.kohl) s+=T('M117 112Q128 101 143 110M157 110Q172 101 183 112',L,2.6);
  s+=T(tr.nariz,tom(a.pele,-.45),2.6,.95);
  const barba=a.corBar==='#1C120C'?'#22160F':'url(#bar)';
  if(!f&&a.barba==='rala') s+=F('M106 126C110 156 132 170 150 170C168 170 190 156 194 126C184 148 172 146 164 143Q150 138 136 143C128 146 116 148 106 126Z',a.corBar,.38);
  if(!f&&a.barba==='curta') s+=P('M104 120C106 152 126 170 150 171C174 170 194 152 196 120C190 142 180 143 169 140Q150 134 131 140C120 143 110 142 104 120Z',barba);
  if(!f&&a.barba==='cheia') s+=P('M104 116C100 156 120 186 150 190C180 186 200 156 196 116C190 140 180 143 169 139Q150 133 131 139C120 143 110 140 104 116Z',barba)+T('M126 164q4 10 10 14M174 164q-4 10-10 14M150 170v12','#fff',1.3,.22);
  if(!f&&a.barba==='longa') s+=P('M104 116C98 160 116 184 124 196Q130 222 150 232Q170 222 176 196C184 184 202 160 196 116C190 140 180 143 169 139Q150 133 131 139C120 143 110 140 104 116Z',barba)+T('M128 170q2 24 14 44M172 170q-2 24-14 44M150 174v46','#fff',1.3,.22);
  const boca=s.length;
  s+=f?P('M138 147Q144 143 150 146Q156 143 162 147Q156 156 150 156Q144 156 138 147Z','#B8454B',1.2)+T('M138 147q12 4 24 0','#6E2226',1.1):P('M138 148Q150 152 162 148Q157 157 150 157Q143 157 138 148Z','#A04A42',1.3)+T('M142 150h16','#FFF',1.6,.7);
  s=s.slice(0,boca)+`<g transform="translate(150 152) scale(${tr.boca[0]} ${tr.boca[1]}) translate(-150 -152)">`+s.slice(boca)+'</g>';
  if(!f&&['curta','cheia','longa','bigode'].includes(a.barba)) s+=P('M150 140C142 135 130 141 126 151C136 152 144 150 150 145C156 150 164 152 174 151C170 141 158 135 150 140Z',barba,1.4);
  return s;
}
function cabeloTras(a){const c='url(#cab)',k=a.cabelo,f=a.sexo==='f'; let s='';
  if(k==='longo') s+=P(f?'M150 48C96 48 92 96 96 140C98 190 88 224 82 250Q108 262 130 248L170 248Q192 262 218 250C212 224 202 190 204 140C208 96 204 48 150 48Z':'M150 50C100 50 96 96 100 132C102 164 94 184 90 198Q110 208 130 196L170 196Q190 208 210 198C206 184 198 164 200 132C204 96 200 50 150 50Z',c);
  if(k==='ondas') s+=P('M150 48C94 48 92 96 98 130C84 150 104 166 90 188C76 210 100 222 86 244Q112 266 134 244L166 244Q188 266 214 244C200 222 224 210 210 188C196 166 216 150 202 130C208 96 206 48 150 48Z',c);
  if(k==='cacheado'&&f) for(const [x,y,r] of [[104,92,24],[94,128,24],[92,166,25],[100,202,22],[120,222,18],[196,92,24],[206,128,24],[208,166,25],[200,202,22],[180,222,18]]) s+=C(x,y,r,c);
  if(k==='coque') s+=C(150,46,25,c)+T('M134 44q16-14 32 0M140 56q10-8 20 0','#fff',1.4,.25);
  if(k==='black') for(const [x,y,r] of [[96,110,25],[100,78,27],[122,56,28],[150,48,29],[178,56,28],[200,78,27],[204,110,25],[196,136,18],[104,136,18]]) s+=C(x,y,r,c);
  if(k==='chanel') s+=P('M150 50C98 50 94 96 98 130Q98 160 90 178Q116 190 130 172L170 172Q184 190 210 178Q202 160 202 130C206 96 202 50 150 50Z',c);
  return s;
}
function cabeloFrente(a){const c='url(#cab)',k=a.cabelo,f=a.sexo==='f';
  const brilho=T('M122 68q22-14 50-6','#fff',3,.22);
  if(k==='careca') return `<ellipse cx="132" cy="74" rx="17" ry="7" fill="#fff" opacity=".32" transform="rotate(-22 132 74)"/>`;
  if(k==='black') return P('M102 116C92 66 118 52 150 52C182 52 208 66 198 116C190 90 174 80 150 80C126 80 110 90 102 116Z',c)+T('M118 68q6-8 12-2M142 60q8-8 14 0M170 66q8-6 12 2','#fff',1.6,.22);
  if(k==='trancinhas') { let s=P('M103 112C94 66 118 48 150 48C182 48 206 66 197 112C190 90 180 80 150 76C120 80 110 90 103 112Z',c)+T('M118 82Q122 58 136 52M134 78Q138 54 148 50M150 76V50M166 78Q162 54 152 50M182 82Q178 58 164 52',L,1.6,.7); for(const x of [100,110,190,200]) for(let y=108;y<(f?210:158);y+=12) s+=`<ellipse cx="${x}" cy="${y}" rx="5.5" ry="8" fill="${c}" stroke="${L}" stroke-width="1.2"/>`; return s; }
  if(k==='curto') return P('M103 112C96 66 118 48 150 48C182 48 204 66 197 112L192 112C190 94 186 86 180 80Q150 92 120 80C114 86 110 94 108 112Z',c)+brilho;
  if(k==='topete') return P('M103 112C96 72 108 52 130 50C132 34 176 28 192 52C206 66 202 90 197 112L192 112C190 94 186 86 178 80Q152 74 122 92C112 96 110 102 108 112Z',c)+T('M130 62q20-22 50-12M136 74q20-14 44-8','#fff',2.2,.25);
  if(k==='cacheado') { let s=''; for(const [x,y,r] of (f?[[108,86,14],[122,70,15],[140,62,15],[160,62,15],[178,70,15],[192,86,14]]:[[105,98,11],[108,82,13],[118,68,14],[133,59,15],[151,56,15],[169,59,15],[183,68,14],[192,82,13],[195,98,11]])) s+=C(x,y,r,c)+T(`M${x-5} ${y}q4-8 10-2`,'#fff',1.4,.25); return s; }
  if(k==='ondulado') return P('M102 130C90 70 114 44 150 46C190 44 212 72 198 130Q194 116 192 100C184 92 180 84 176 76Q158 96 126 92C116 100 110 108 108 118Z',c)+T('M118 70q16-18 34-8M160 58q22 4 30 26','#fff',2.2,.25);
  if(k==='tranca') return P('M104 118C96 64 120 50 150 50C182 50 204 66 196 118C186 92 172 80 150 68C132 86 116 92 104 118Z',c)+brilho+[[194,150],[199,170],[203,190],[206,210],[208,229]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="${13-i}" ry="13" fill="${c}" stroke="${L}" stroke-width="1.8" transform="rotate(${i%2?28:-28} ${x} ${y})"/>`).join('')+P('M204 240h10l4 18-9-5-9 5Z',c)+T('M202 241h13',OURO,4);
  return P(f?'M102 134C92 70 116 48 150 48C184 48 208 70 198 134Q192 96 150 70Q108 96 102 134Z':'M103 128C92 68 116 48 150 48C184 48 208 68 197 128Q192 92 150 72Q108 92 103 128Z',c)+brilho;
}
function cabeca(a){const R='url(#roupa)',Fx='url(#faixa)',O='url(#ouro)',f=a.sexo==='f';
  let k=a.cabeca; if(k==='papel') k='r_'+a.papel;
  if(k==='nada') return '';
  if(k==='faixa') return T('M104 90Q150 66 196 90',a.cor,9)+T('M104 90Q150 66 196 90',OURO,2)+P('M194 88l16 26-10 2-10-22Z',R);
  if(k==='veu') return P('M94 190C90 120 100 42 150 42C200 42 210 120 206 190L188 178C196 108 178 68 150 68C122 68 104 108 112 178Z',Fx)+T('M112 92q38-42 76 0',OURO,3);
  if(k==='lenco') return P('M102 92C104 52 126 42 150 42C174 42 196 52 198 92Q150 62 102 92Z',Fx)+P('M196 84q18 4 18 18l-16-4ZM198 92l20 34-14 2-12-30Z',Fx)+T('M106 84q44-28 88 0',a.cor,4);
  if(k==='tiara') return T('M110 80Q150 48 190 80',OURO,5)+C(150,64,6,'#2468B4')+C(130,68,3.4,O,1)+C(170,68,3.4,O,1);
  if(k==='turbante') return P('M102 88C92 44 122 30 150 30C180 30 208 44 198 88Q150 62 102 88Z',Fx)+T('M106 70q44-30 88-4M104 80q46-24 92 0M122 42q34-2 62 22',L,1.6,.4)+C(150,66,7,'#B3202A');
  if(k==='capuz'||k==='r_profeta') return P('M150 36C100 36 88 82 90 128C90 158 80 180 74 196Q94 200 110 186C104 120 112 66 150 64C188 66 196 120 190 186Q206 200 226 196C220 180 210 158 210 128C212 82 200 36 150 36Z',k==='capuz'?R:Fx)+T('M112 92q14-30 38-30t38 30',L,1.4,.35);
  if(k==='r_apostolo') return '';
  if(k==='r_rei') return P('M112 78L106 34L130 54L150 26L170 54L194 34L188 78Q150 64 112 78Z',O)+C(150,58,5.5,'#B3202A',1.4)+C(129,64,3.6,'#2468B4',1)+C(171,64,3.6,'#2468B4',1)+[106,150,194].map((x,i)=>C(x,i===1?25:33,4,O,1.2)).join('');
  if(k==='r_sacerdote') return P('M108 80C102 36 126 22 150 22C174 22 198 36 192 80Q150 62 108 80Z','#F7F2E4')+T('M118 44q32-10 64 0M124 32q26-8 52 0',L,1.2,.35)+P('M122 68q28-9 56 0v10q-28-8-56 0Z',O);
  if(k==='r_levita') return P('M104 90Q150 62 196 90L196 80Q150 50 104 80Z',Fx)+C(150,70,6,O,1.4);
  if(k==='r_juiza') return T('M108 86Q150 52 192 86','#5E7A2A',4)+[112,126,142,158,174,188].map((x,i)=>`<ellipse cx="${x}" cy="${[78,68,62,62,68,78][i]}" rx="9" ry="4.5" fill="#8DB544" stroke="${L}" stroke-width="1.2" transform="rotate(${[-55,-35,-12,12,35,55][i]} ${x} ${[78,68,62,62,68,78][i]})"/>`).join('');
  if(k==='r_pastor') return P('M104 100C96 54 124 42 150 42C176 42 204 54 196 100L210 180L188 172C194 130 190 80 150 76C110 80 106 130 112 172L90 180Z','#F1E6C9')+T('M106 80q44-30 88 0','#8B2A1A',7);
  if(k==='r_filisteu') return [-42,-25,-9,9,25,42].map(g=>`<g transform="rotate(${g} 150 104)">`+P('M143 66L141 22Q150 10 159 22L157 66Z',Math.abs(g)>20?'#B3362A':'#E07B24',1.6)+T('M150 24v38',L,1,.4)+'</g>').join('')+P('M103 92Q150 56 197 92L194 106Q150 76 106 106Z',O)+C(150,80,6,'#2468B4',1.4);
  return '';
}
function avatar(a0,anim,so){
  const a={...PADRAO,...a0}; a.corBar=a0.corBar||a.corCab; a.corSob=a0.corSob||a.corCab; a.cor2=a0.cor2||(a.cor==='#E9DDC0'?'#8B1A10':(a.cor==='#8B1A10'?'#D9B66C':'#E3CDA0'));
  const temItem=a.item!=='nada';
  const poseL={aceno:'aceno',continencia:'continencia',bencao:'bencao'}[anim]||'baixo';
  const poseR=temItem?'item':(anim==='bencao'?'bencao':'baixo');
  const coberto=a.cabeca==='capuz'||(a.cabeca==='papel'&&['profeta','pastor'].includes(a.papel))||a.cabeca==='veu';
  let s=(coberto&&!['longo','ondas','tranca'].includes(a.cabelo)?'':cabeloTras(a));
  s+=pernas(a)+corpo(a);
  s+=braco(1,poseR,a,a.item);
  if(poseL!=='continencia') s+=braco(0,poseL,a,a.item);
  s+=rosto(a)+cabeloFrente(a)+cabeca(a);
  if(poseL==='continencia') s+=braco(0,poseL,a,a.item);
  if(a.papel==='pastor') s+=`<g transform="translate(240 356)">`+T('M-12 16v18M10 16v18',L,6)+[[-15,6],[0,-2],[15,6],[-7,15],[9,15]].map(p=>C(p[0],p[1],14,'#F7F3EA',1.4)).join('')+C(-24,0,11,'#4A3A30')+`<circle cx="-28" cy="-2" r="2" fill="#fff"/></g>`;
  const css=`.pisca{animation:pi 4.2s infinite}@keyframes pi{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.08)}}.resp{animation:re 3.4s ease-in-out infinite}@keyframes re{50%{transform:translateY(-2.5px)}}.ace{animation:ac .65s ease-in-out infinite alternate}@keyframes ac{from{transform:rotate(-17deg)}to{transform:rotate(22deg)}}.con{animation:co 2.6s ease-in-out infinite}@keyframes co{0%,12%{transform:rotate(36deg)}32%,82%{transform:rotate(0deg)}100%{transform:rotate(36deg)}}.ben{animation:be 1.9s ease-in-out infinite alternate}@keyframes be{to{transform:rotate(11deg)}}.pula{animation:pu 1s ease-in-out infinite}@keyframes pu{0%,100%{transform:translateY(0)}45%{transform:translateY(-20px)}}.luz{animation:lu 1.2s ease-in-out infinite alternate}@keyframes lu{to{opacity:.45}}@media (prefers-reduced-motion:reduce){*{animation:none!important}}`;
  const vb=so==='rosto'?'80 32 140 150':so==='perto'?'30 2 240 232':so==='busto'?'68 4 164 190':so==='corpo'?'20 10 260 390':'-60 0 420 400';
  const g=`<g class="${anim==='pulo'?'pula':(so?'':'resp')}">${s}</g>`;
  return 'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${so?'':'<style>'+css+'</style>'}<defs>${defs(a)}</defs>${so&&so!=='busto'&&so!=='perto'?'':fundo(a.fundo)}${g}</svg>`);
}
export { avatar, PADRAO };
