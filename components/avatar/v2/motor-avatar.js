// GERADO por py2js.py a partir de avatar-desenho/*.py. Nao editar a mao.
(function(){'use strict';
const $m={};
$m.math={sin:Math.sin,cos:Math.cos,pi:Math.PI,hypot:Math.hypot,radians:d=>d*Math.PI/180,atan2:Math.atan2,sqrt:Math.sqrt,floor:Math.floor,ceil:Math.ceil,degrees:r=>r*180/Math.PI,atan:Math.atan,acos:Math.acos};
const isObj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)&&!(x instanceof Set);
const B={};
B.t=x=>{if(x===null||x===undefined||x===false||x===0||x==='')return false;if(x===true)return true;if(typeof x==='object'){if(Array.isArray(x))return x.length>0;if(x instanceof Set)return x.size>0;for(const k in x)return true;return false;}return true;};
B.and=(a,b)=>B.t(a)?b():a; B.or=(a,b)=>B.t(a)?a:b();
B.eq=(a,b)=>{if(a===b)return true;if(Array.isArray(a)&&Array.isArray(b))return a.length===b.length&&a.every((v,i)=>B.eq(v,b[i]));if(a==null&&b==null)return true;return false;};
B.in_=(a,c)=>{if(typeof c==='string')return c.includes(a);if(Array.isArray(c))return c.some(v=>B.eq(v,a));if(c instanceof Set)return c.has(a);return Object.prototype.hasOwnProperty.call(c,a);};
B.add=(a,b)=>Array.isArray(a)?a.concat(b):a+b;
B.mul=(a,b)=>{if(typeof a==='number'&&typeof b==='number')return a*b;if(typeof b!=='number'){const t=a;a=b;b=t;}if(typeof a==='string')return a.repeat(Math.max(0,b));if(Array.isArray(a)){let r=[];for(let i=0;i<b;i++)r=r.concat(a);return r;}return a*b;};
B.mod=(a,b)=>{if(typeof a==='string'){const v=Array.isArray(b)?b:[b];let i=0;return a.replace(/%(0?)(\d*)(?:\.(\d+))?([sdXxf%])/g,(m,z,w,p,t)=>{if(t==='%')return'%';let x=v[i++];if(t==='s')return B.s(x);let r=t==='d'?String(Math.trunc(x)):t==='f'?x.toFixed(p===undefined?6:+p):x.toString(16);if(t==='X')r=r.toUpperCase();return r.padStart(+w||0,z?'0':' ');});}return((a%b)+b)%b;};
B.s=x=>x===null?'None':x===true?'True':x===false?'False':Array.isArray(x)?'('+x.join(', ')+')':String(x);
// desempate para o par, como o Python
B.fixo=(x,n)=>{const t=x*Math.pow(2,n+1);if(Number.isInteger(t)&&t%2!==0){const k=Math.pow(10,n);let q=Math.floor(x*k);if(q%2!==0)q++;return(q/k).toFixed(n);}return x.toFixed(n);};
B.f=(x,spec)=>{const m=/^(0?)(\d*)(?:\.(\d+))?([dfXx]?)$/.exec(spec);let r=m[3]!==undefined?B.fixo(x,+m[3]):String(x);if(m[4]==='X')r=x.toString(16).toUpperCase();if(m[4]==='x')r=x.toString(16);return r.padStart(+m[2]||0,m[1]?'0':' ');};
B.it=x=>(Array.isArray(x)||typeof x==='string'||x instanceof Set)?x:(x&&x[Symbol.iterator])?x:Object.keys(x);
B.at=(x,i)=>(typeof i==='number'&&i<0)?x[x.length+i]:x[i];
B.sl=(x,a,b,c)=>{if(c===null||c===1)return x.slice(a===null?0:a,b===null?x.length:b);const L=x.length,n=v=>v<0?v+L:v;const r=[];if(c>0){for(let i=a===null?0:n(a);i<(b===null?L:Math.min(n(b),L));i+=c)r.push(x[i]);}else{for(let i=a===null?L-1:n(a);i>(b===null?-1:n(b));i+=c)r.push(x[i]);}return typeof x==='string'?r.join(''):r;};
B.def=(f,p)=>{f.__p=p;return f;};
B.kw=(f,a,k)=>{const p=f.__p;if(!p)return f(...a,k);const v=a.slice();for(const n in k){const i=p.indexOf(n);if(i<0)throw new Error('kw '+n);while(v.length<i)v.push(undefined);v[i]=k[n];}return f(...v);};
const unico=x=>Array.from(x);
B.len=x=>typeof x==='string'||Array.isArray(x)?x.length:x instanceof Set?x.size:Object.keys(x).length;
B.range=(a,b,c=1)=>{if(b===undefined){b=a;a=0;}const r=[];if(c>0)for(let i=a;i<b;i+=c)r.push(i);else for(let i=a;i>b;i+=c)r.push(i);return r;};
B.enumerate=(x,s=0)=>unico(B.it(x)).map((v,i)=>[i+s,v]);
B.zip=(...a)=>{const l=a.map(x=>unico(B.it(x)));const n=Math.min(...l.map(x=>x.length));return B.range(n).map(i=>l.map(x=>x[i]));};
B.list=x=>x===undefined?[]:unico(B.it(x)).slice(); B.tuple=B.list;
B.set=x=>new Set(x===undefined?[]:B.it(x));
B.max=(...a)=>{const l=a.length===1?unico(B.it(a[0])):a;return l.reduce((m,v)=>v>m?v:m);};
B.min=(...a)=>{const l=a.length===1?unico(B.it(a[0])):a;return l.reduce((m,v)=>v<m?v:m);};
B.sum=x=>unico(B.it(x)).reduce((s,v)=>s+v,0);
B.abs=Math.abs;
B.round=(x,n)=>{const k=n?Math.pow(10,n):1,y=x*k,f=Math.floor(y),d=y-f;return(d>0.5?f+1:d<0.5?f:(f%2===0?f:f+1))/k;};
B.int=(x,b)=>typeof x==='string'?parseInt(x,b||10):Math.trunc(x);
B.float=x=>Number(x); B.str=x=>x===undefined?'':B.s(x);
B.reversed=x=>unico(B.it(x)).slice().reverse();
B.sorted=x=>unico(B.it(x)).slice().sort((a,b)=>a<b?-1:a>b?1:0);
B.isinstance=(x,t)=>t===B.str?typeof x==='string':Array.isArray(x);
const M=B.M={
 get:(o,k,d=null)=>Object.prototype.hasOwnProperty.call(o,k)?o[k]:d,
 items:o=>Object.entries(o), keys:o=>Object.keys(o), values:o=>Object.values(o),
 update:(o,...a)=>{if(o instanceof Set){a.forEach(x=>B.it(x).forEach(v=>o.add(v)));}else Object.assign(o,...a);return null;},
 replace:(s,a,b)=>s.split(a).join(b),
 join:(s,l)=>unico(B.it(l)).join(s),
 append:(l,v)=>{l.push(v);return null;}, extend:(l,v)=>{l.push(...B.it(v));return null;},
 index:(s,v)=>{const i=s.indexOf(v);if(i<0)throw new Error('index');return i;},
 find:(s,v)=>s.indexOf(v), count:(s,v)=>s.split(v).length-1,
 split:(s,c)=>c===undefined?s.trim().split(/\s+/):s.split(c),
 strip:(s,c)=>c===undefined?s.trim():s.replace(new RegExp('^['+c+']+|['+c+']+$','g'),''),
 startswith:(s,p)=>Array.isArray(p)?p.some(x=>s.startsWith(x)):s.startsWith(p), endswith:(s,p)=>Array.isArray(p)?p.some(x=>s.endsWith(x)):s.endsWith(p),
 upper:s=>s.toUpperCase(), lower:s=>s.toLowerCase(),
 isalpha:s=>/^\p{L}+$/u.test(s), islower:s=>s.toLowerCase()===s&&s.toUpperCase()!==s,
 add:(s,v)=>{s.add(v);return null;}, remove:(s,v)=>{if(s instanceof Set)s.delete(v);else s.splice(s.indexOf(v),1);return null;},
 group:(m,i=0)=>m[i],
 findall:(r,a,b)=>typeof r==='string'?findall(r,a):r===$m.re?findall(a,b):findall(r,a),
 sub:(r,a,b,c)=>r===$m.re?sub(a,b,c):sub(r,a,b),
 search:(r,a,b)=>r===$m.re?search(a,b):search(r,a)
};
const RX=new Map();
const rx=(p,g)=>{if(p instanceof RegExp)p=p.source;const k=(g?'g':'')+p;let r=RX.get(k);if(!r){r=new RegExp(p,g?'g':'');RX.set(k,r);}r.lastIndex=0;return r;};
const findall=(p,s)=>Array.from(s.matchAll(rx(p,true)),m=>m.length===1?m[0]:m.length===2?m[1]:m.slice(1));
const sub=(p,rep,s)=>s.replace(rx(p,true),typeof rep==='string'?rep.replace(/\\(\d)/g,'$$$1'):(...a)=>{let n=a.length-2;if(typeof a[a.length-1]==='object')n--;return rep(a.slice(0,n));});
const search=(p,s)=>rx(p,false).exec(s);
$m.re={compile:p=>rx(p,true)};
$m.d=(function(){const G={};$m.d=G;
G.L="#2B1710";
G.P=B.def((function(d,f,w=4,x=""){return ("<path d=\""+B.s(d)+"\" fill=\""+B.s(f)+"\" stroke=\""+B.s(G.L)+"\" stroke-width=\""+B.s(w)+"\" stroke-linejoin=\"round\" stroke-linecap=\"round\" "+B.s(x)+"/>");
}),["d", "f", "w", "x"]);
G.F=B.def((function(d,f,o=1){return ("<path d=\""+B.s(d)+"\" fill=\""+B.s(f)+"\" opacity=\""+B.s(o)+"\"/>");
}),["d", "f", "o"]);
G.T=B.def((function(d,c=G.L,w=3,o=1){return ("<path d=\""+B.s(d)+"\" fill=\"none\" stroke=\""+B.s(c)+"\" stroke-width=\""+B.s(w)+"\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\""+B.s(o)+"\"/>");
}),["d", "c", "w", "o"]);
G.E=B.def((function(cx,cy,rx,ry,f,w=0,o=1){return ((("<ellipse cx=\""+B.s(cx)+"\" cy=\""+B.s(cy)+"\" rx=\""+B.s(rx)+"\" ry=\""+B.s(ry)+"\" fill=\""+B.s(f)+"\" opacity=\""+B.s(o)+"\"")+(B.t(w)?(" stroke=\""+B.s(G.L)+"\" stroke-width=\""+B.s(w)+"\""):""))+"/>");
}),["cx", "cy", "rx", "ry", "f", "w", "o"]);
;[G.SK,G.SKs,G.SKl]=B.it(["#C98A5E","#A9663F","#E2AC80"]);
;[G.HA,G.HAl]=B.it(["#2E1A10","#573420"]);
G.corpo=B.def((function(){var i,s,y;s="";
s=B.add(s,G.T("M455 720 L455 190 C455 135 505 118 535 142 C560 165 548 205 520 205",G.L,30));
s=B.add(s,G.T("M455 718 L455 190 C455 135 505 118 535 142 C560 165 548 205 520 205","#8A5A2B",22));
s=B.add(s,G.T("M449 700 L449 192 C450 145 495 128 524 144","#C4904F",5));
s=B.add(s,G.P("M118 720 C112 560 140 455 222 420 L378 420 C460 455 492 560 486 720 Z","#8B2318",5));
s=B.add(s,G.F("M118 720 C112 560 140 455 222 420 C190 500 186 620 196 720Z","#5E140E"));
s=B.add(s,G.P("M222 424 C240 470 270 495 300 498 C330 495 360 470 378 424 C398 520 405 620 402 720 L198 720 C195 620 202 520 222 424Z","#EBDDBB",4));
s=B.add(s,G.F("M222 430 C215 540 210 640 212 720 L250 720 C232 620 236 520 250 470Z","#CDB98F"));
s=B.add(s,G.T("M270 520 C262 590 268 660 262 716 M335 525 C345 600 336 665 342 716","#BFA878",4));
s=B.add(s,G.T("M224 428 C242 470 270 494 300 497 C330 494 358 470 376 428","#C9A04A",9));
s=B.add(s,G.P("M201 630 C260 648 340 648 400 630 L402 672 C340 690 260 690 199 672Z","#6B3A1E",4));
s=B.add(s,G.T("M204 652 C260 668 340 668 398 652","#C9A04A",5));
s=B.add(s,G.T("M222 424 C202 520 196 620 200 718 M378 424 C398 520 404 620 400 718","#D9B25A",10));
s=B.add(s,G.P("M400 470 C445 490 470 530 470 565 L440 610 C420 590 390 570 380 545Z","#EBDDBB",4));
s=B.add(s,G.T("M437 604 L468 564","#8B2318",10));
s=B.add(s,G.P("M420 556 C432 545 450 548 458 560 L460 626 C448 640 428 638 418 624 C408 600 410 574 420 556Z",G.SK,4));
for([i,y] of B.it(B.enumerate([556,575,594,612]))){s=B.add(s,G.P(("M436 "+B.s(y)+" C448 "+B.s((y-3))+" 466 "+B.s((y-2))+" 474 "+B.s((y+3))+" C480 "+B.s((y+8))+" 478 "+B.s((y+17))+" 470 "+B.s((y+18))+" C458 "+B.s((y+20))+" 444 "+B.s((y+19))+" 436 "+B.s((y+17))+" C430 "+B.s((y+12))+" 430 "+B.s((y+5))+" 436 "+B.s(y)+"Z"),G.SK,3.5));
s=B.add(s,G.F(("M440 "+B.s((y+13))+" C452 "+B.s((y+16))+" 466 "+B.s((y+15))+" 473 "+B.s((y+11))+" C472 "+B.s((y+17))+" 450 "+B.s((y+19))+" 440 "+B.s((y+17))+"Z"),G.SKs,0.7));
}
s=B.add(s,G.P("M418 566 C420 548 438 536 456 540 C466 543 466 554 456 556 C442 556 436 562 434 576 C430 586 418 582 418 566Z",G.SKl,3.5));
return s;
}),[]);
G.olho=B.def((function(cx,cy,rx,ry,iris){var cl,d,s;cl=("c"+B.s(cx)+B.s(B.int(rx))+B.s(B.int(ry)));
d=("M"+B.s((cx-rx))+" "+B.s((cy+2))+" C"+B.s((cx-B.mul(rx,0.55)))+" "+B.s((cy-ry))+" "+B.s(B.add(cx,B.mul(rx,0.55)))+" "+B.s((cy-ry))+" "+B.s(B.add(cx,rx))+" "+B.s(cy)+" C"+B.s(B.add(cx,B.mul(rx,0.5)))+" "+B.s(B.add(cy,B.mul(ry,0.8)))+" "+B.s((cx-B.mul(rx,0.5)))+" "+B.s(B.add(cy,B.mul(ry,0.8)))+" "+B.s((cx-rx))+" "+B.s((cy+2))+"Z");
s=(("<clipPath id=\""+B.s(cl)+"\"><path d=\""+B.s(d)+"\"/></clipPath>")+G.F(d,"#FFF8EF"));
s=B.add(s,(B.add(B.add(B.add(B.add((("<g clip-path=\"url(#"+B.s(cl)+")\">")+G.E(cx,(cy-1),iris,B.mul(iris,1.05),"#5A3216")),G.E(cx,(cy-1),B.mul(iris,0.52),B.mul(iris,0.55),"#140A05")),G.E((cx-B.mul(iris,0.35)),(cy-B.mul(iris,0.45)),B.mul(iris,0.3),B.mul(iris,0.3),"#fff")),G.E(B.add(cx,B.mul(iris,0.35)),B.add(cy,B.mul(iris,0.3)),B.mul(iris,0.14),B.mul(iris,0.14),"#fff")),G.F(("M"+B.s((cx-rx))+" "+B.s((cy-ry))+" h"+B.s(B.mul(2,rx))+" v"+B.s(B.mul(ry,0.55))+" q"+B.s((-rx))+" "+B.s(B.mul(ry,0.25))+" "+B.s(B.mul((-2),rx))+" 0z"),"#000",0.16))+"</g>"));
s=B.add(s,G.T(("M"+B.s(((cx-rx)-2))+" "+B.s((cy+2))+" C"+B.s((cx-B.mul(rx,0.55)))+" "+B.s(((cy-ry)-2))+" "+B.s(B.add(cx,B.mul(rx,0.55)))+" "+B.s(((cy-ry)-2))+" "+B.s((B.add(cx,rx)+2))+" "+B.s(cy)),G.L,6));
s=B.add(s,G.T(("M"+B.s((cx-B.mul(rx,0.6)))+" "+B.s(B.add(cy,B.mul(ry,0.66)))+" C"+B.s((cx-B.mul(rx,0.2)))+" "+B.s(B.add(cy,B.mul(ry,0.85)))+" "+B.s(B.add(cx,B.mul(rx,0.3)))+" "+B.s(B.add(cy,B.mul(ry,0.85)))+" "+B.s(B.add(cx,B.mul(rx,0.7)))+" "+B.s(B.add(cy,B.mul(ry,0.55)))),G.SKs,2.5));
return s;
}),["cx", "cy", "rx", "ry", "iris"]);
G.cabeca=B.def((function(est){var anime,b,car,d,face,s,y;s="";
anime=(B.eq(est,"anime"));
car=(B.eq(est,"caricatura"));
s=B.add(s,G.P("M300 62 C195 62 158 150 156 240 C154 330 128 380 112 430 C160 450 215 440 232 400 L370 400 C388 440 440 450 490 430 C472 380 446 330 444 240 C442 150 405 62 300 62Z","#F3ECDD",5));
s=B.add(s,G.F("M180 170 C165 260 168 340 130 428 C170 440 205 430 222 395 C195 330 190 250 200 180Z","#CFC3A8"));
s=B.add(s,G.F("M420 170 C436 260 432 340 470 426 C430 440 395 430 378 395 C405 330 410 250 400 180Z","#CFC3A8"));
s=B.add(s,B.add(G.P("M262 340 L262 430 C285 450 315 450 338 430 L338 340Z",G.SK,4),G.F("M262 370 C285 405 315 405 338 370 L338 405 C315 430 285 430 262 405Z",G.SKs)));
if(B.t(anime)){face="M205 195 C207 125 255 108 300 108 C345 108 393 125 395 195 C398 260 385 300 355 340 C335 366 315 384 300 386 C285 384 265 366 245 340 C215 300 202 260 205 195Z";
}else{face="M204 195 C206 120 252 105 300 105 C348 105 394 120 396 195 C400 250 394 305 368 348 C348 378 325 390 300 390 C275 390 252 378 232 348 C206 305 200 250 204 195Z";
}
s=B.add(s,B.add(G.E(204,252,17,28,G.SK,4),G.E(396,252,17,28,G.SK,4)));
s=B.add(s,G.P(face,G.SK,4.5));
s=B.add(s,B.add(G.F("M370 170 C392 220 390 300 355 350 C385 320 398 270 396 205Z",G.SKs,0.75),G.E(268,170,42,22,G.SKl,0,0.6)));
if(B.t(anime)){b="M208 265 C212 345 250 410 300 416 C350 410 388 345 392 265 C378 300 362 312 345 312 C330 296 312 300 300 306 C288 300 270 296 255 312 C238 312 222 300 208 265Z";
}else{b="M205 245 C200 330 215 390 250 420 C262 440 285 436 300 448 C315 436 338 440 350 420 C385 390 400 330 395 245 C385 295 365 312 345 310 C330 292 312 298 300 304 C288 298 270 292 255 310 C235 312 215 295 205 245Z";
}
s=B.add(s,G.P(b,G.HA,4.5));
for(d of B.it(["M228 340 C235 375 250 395 265 405","M372 340 C365 375 350 395 335 405","M285 390 C288 410 296 422 300 428","M250 330 C255 355 265 370 275 378","M350 330 C345 355 335 370 325 378"])){s=B.add(s,G.T(d,G.HAl,5));
}
s=B.add(s,B.add(B.add(G.P("M268 336 C285 328 315 328 332 336 C322 362 278 362 268 336Z","#6E2A20",3.5),G.F("M275 336 C290 333 310 333 325 336 L320 343 C305 340 295 340 280 343Z","#FFF6EA")),G.E(300,353,14,6,"#C4625A")));
s=B.add(s,G.P("M300 308 C282 298 255 305 244 332 C262 324 280 336 300 326 C320 336 338 324 356 332 C345 305 318 298 300 308Z",G.HA,3.5));
if(B.t(anime)){s=B.add(s,B.add(G.olho(253,234,31,30,20),G.olho(347,234,31,30,20)));
}else{if(B.t(car)){s=B.add(s,B.add(G.olho(256,232,27,21,13.5),G.olho(344,232,27,21,13.5)));
}else{s=B.add(s,B.add(G.olho(256,232,26,17,13),G.olho(344,232,26,17,13)));
}
}
y=(B.t(anime)?190:203);
s=B.add(s,B.add(G.P(("M222 "+B.s((y+6))+" C240 "+B.s((y-12))+" 270 "+B.s((y-10))+" 286 "+B.s((y+2))+" C270 "+B.s(y)+" 245 "+B.s((y-1))+" 222 "+B.s((y+6))+"Z"),G.HA,4),G.P(("M378 "+B.s((y+6))+" C360 "+B.s((y-12))+" 330 "+B.s((y-10))+" 314 "+B.s((y+2))+" C330 "+B.s(y)+" 355 "+B.s((y-1))+" 378 "+B.s((y+6))+"Z"),G.HA,4)));
if(B.t(anime)){s=B.add(s,G.T("M303 268 L309 290 L298 293",G.SKs,4));
}else{if(B.t(car)){s=B.add(s,B.add(B.add(G.P("M291 235 C289 262 268 280 272 296 C280 312 292 308 300 312 C308 308 320 312 328 296 C332 280 311 262 309 235",G.SK,0.1),G.T("M293 238 C290 265 270 280 273 295 C280 310 292 306 300 310 C308 306 320 310 327 295 C330 282 316 270 312 258",G.SKs,4)),G.E(300,286,12,8,G.SKl,0,0.8)));
}else{s=B.add(s,B.add(G.T("M297 232 C296 260 284 276 281 287 C286 298 295 293 300 297 C305 293 314 298 319 287",G.SKs,4),G.E(299,276,7,9,G.SKl,0,0.8)));
}
}
s=B.add(s,B.add(G.E(236,285,20,11,"#D9655A",0,0.28),G.E(364,285,20,11,"#D9655A",0,0.28)));
s=B.add(s,G.P("M194 196 C190 100 240 66 300 66 C360 66 410 100 406 196 C385 140 350 128 300 130 C250 128 215 140 194 196Z","#F8F2E6",5));
s=B.add(s,G.F("M205 165 C222 138 255 128 300 130 C345 128 378 138 395 165 C370 148 340 143 300 144 C260 143 230 148 205 165Z","#000",0.12));
s=B.add(s,B.add(B.add(G.T("M197 143 C235 105 365 105 403 143",G.L,19),G.T("M197 143 C235 105 365 105 403 143","#8B2318",12)),G.T("M205 135 C242 107 358 107 395 135","#D9B25A",3)));
return s;
}),["est"]);
G.svg=B.def((function(est){var body,head,hy,k;k=B.at(({["animacao"]:1.08,["anime"]:1.06,["caricatura"]:1.42}),est);
body=G.corpo();
if((B.eq(est,"caricatura"))){body=("<g transform=\"translate(300 720) scale(1 .84) translate(-300 -720)\">"+B.s(body)+"</g>");
}
head=("<g transform=\"translate(300 420) scale("+B.s(k)+") translate(-300 -420)\">"+B.s(G.cabeca(est))+"</g>");
hy=B.M.get(({["caricatura"]:[0,48]}),est,[0,0])[1];
return ("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 -60 600 780\" width=\"600\" height=\"780\">"+B.s(body)+"<g transform=\"translate(0 "+B.s(hy)+")\">"+B.s(head)+"</g></svg>");
}),["est"]);
return G;})();
$m.mais=(function(){const G={};$m.mais=G;
G.math=$m.math;
G.re=$m.re;
G.L=$m.d.L;
G.P=$m.d.P;
G.F=$m.d.F;
G.T=$m.d.T;
G.E=$m.d.E;
G.W="#C9C5BF";
G.CORPOS=({["magro"]:"Magro",["medio"]:"Médio",["gordinho"]:"Gordinho",["forte"]:"Forte",["musculoso"]:"Musculoso"});
G.ALTURAS=({["baixo"]:"Baixo",["medio"]:"Médio",["alto"]:"Alto"});
G._Y=[430,500,640,800,1040];
G._K=({["magro"]:[0.9,0.85,0.81,0.85,0.9],["medio"]:[1,1,1,1,1],["gordinho"]:[1.1,1.22,1.4,1.26,1.14],["forte"]:[1.2,1.2,1.08,1.06,1.06],["musculoso"]:[1.3,1.25,1.01,1.03,1.07]});
G.GROSSO=({["magro"]:0,["medio"]:0,["gordinho"]:7,["forte"]:5,["musculoso"]:10});
G.PESCOCO=({["magro"]:0.9,["medio"]:1,["gordinho"]:1.3,["forte"]:1.22,["musculoso"]:1.4});
G.ALT=({["baixo"]:0.84,["medio"]:1,["alto"]:1.1});
G.k_de=B.def((function(corpo,y){var i,ks,t;if(B.t(G._KF)){return G._KF(corpo,y);
}
ks=B.at(G._K,corpo);
if(((y<=G._Y[0]))){return ks[0];
}
for(i of B.it(B.range(1,B.len(G._Y)))){if(((y<=B.at(G._Y,i)))){t=((y-B.at(G._Y,(i-1)))/(B.at(G._Y,i)-B.at(G._Y,(i-1))));
return B.add(B.at(ks,(i-1)),B.mul((B.at(ks,i)-B.at(ks,(i-1))),t));
}
}
return B.at(ks,(-1));
}),["corpo", "y"]);
G._KF=null;
G.ponto=B.def((function(corpo,alt,x,y){var h;h=B.at(G.ALT,alt);
return [(300+B.mul((x-300),G.k_de(corpo,y))),(((y>440))?(440+B.mul((y-440),h)):y)];
}),["corpo", "alt", "x", "y"]);
G._TOK=G.re.compile("[MmLlHhVvCcQqZz]|-?\\d*\\.?\\d+(?:e-?\\d+)?");
G._warp_d=B.def((function(d,corpo,alt){var C,a,b,cmd,cx,cy,i,num,out,p,pt,rel,sx,sy,tk,v,w;tk=B.M.findall(G._TOK,d);
i=0;
cmd=null;
{const __a1=0.0;cx=__a1;cy=__a1;sx=__a1;sy=__a1;}
out=[];
num=B.def((function(){var v;v=B.float(B.at(tk,i));
i=(i+1);
return v;
}),[]);
pt=B.def((function(rel){var x,y;x=num();
y=num();
return (B.t(rel)?[B.add(cx,x),B.add(cy,y)]:[x,y]);
}),["rel"]);
w=B.def((function(p){var a,b;;[a,b]=B.it(G.ponto(corpo,alt,...B.it(p)));
return (B.f(a,".1f")+" "+B.f(b,".1f"));
}),["p"]);
while(((i<B.len(tk)))){if(B.t(B.M.isalpha(B.at(tk,i)))){cmd=B.at(tk,i);
i=(i+1);
if((B.in_(cmd,"Zz"))){;B.M.append(out,"Z");
;[cx,cy]=B.it([sx,sy]);
continue;
}
}
rel=B.M.islower(cmd);
C=B.M.upper(cmd);
if((B.eq(C,"M"))){p=pt(rel);
;B.M.append(out,("M"+w(p)));
;[cx,cy]=B.it(p);
;[sx,sy]=B.it(p);
cmd=(B.t(rel)?"l":"L");
}else{if((B.eq(C,"L"))){p=pt(rel);
;B.M.append(out,("L"+w(p)));
;[cx,cy]=B.it(p);
}else{if((B.eq(C,"H"))){v=num();
p=[(B.t(rel)?B.add(cx,v):v),cy];
;B.M.append(out,("L"+w(p)));
;[cx,cy]=B.it(p);
}else{if((B.eq(C,"V"))){v=num();
p=[cx,(B.t(rel)?B.add(cy,v):v)];
;B.M.append(out,("L"+w(p)));
;[cx,cy]=B.it(p);
}else{if((B.eq(C,"C"))){a=pt(rel);
b=pt(rel);
p=pt(rel);
;B.M.append(out,("C"+B.s(w(a))+" "+B.s(w(b))+" "+B.s(w(p))));
;[cx,cy]=B.it(p);
}else{if((B.eq(C,"Q"))){a=pt(rel);
p=pt(rel);
;B.M.append(out,("Q"+B.s(w(a))+" "+B.s(w(p))));
;[cx,cy]=B.it(p);
}else{throw new Error(String(d));
}
}
}
}
}
}
}
return B.M.join("",out);
}),["d", "corpo", "alt"]);
G.deformar=B.def((function(svg,corpo,alt,kf=null){var guarda,i,p,pes;G._KF=kf;
if(((B.eq(corpo,"medio")) && (B.eq(alt,"medio")))){return svg;
}
pes=[];
guarda=B.def((function(mt){var nx,ny,x;x=B.float(mt[1]);
nx=(300+B.mul((x-300),G.k_de(corpo,1040)));
ny=(440+B.mul((1040-440),B.at(G.ALT,alt)));
;B.M.append(pes,("<g transform=\"translate("+B.f(nx,".1f")+" "+B.f(ny,".1f")+") scale("+B.s(mt[2])+" 1)\">"+B.s(mt[3])+"</g>"));
return ("<pe"+B.s((B.len(pes)-1))+"/>");
}),["mt"]);
svg=B.M.sub(G.re,"<g transform=\"translate\\(([\\d.]+) 1040\\) scale\\((-?1) 1\\)\">(.*?)</g>",guarda,svg);
svg=G._deforma_resto(svg,corpo,alt);
for([i,p] of B.it(B.enumerate(pes))){svg=B.M.replace(svg,("<pe"+B.s(i)+"/>"),p);
}
return svg;
}),["svg", "corpo", "alt", "kf"]);
G._deforma_resto=B.def((function(svg,corpo,alt){var el,rc;svg=B.M.sub(G.re," d=\"([^\"]+)\"",((m)=>B.mod(" d=\"%s\"",G._warp_d(m[1],corpo,alt))),svg);
el=B.def((function(m){var a,b,rx,x,y;;[x,y,rx]=B.it([B.float(m[1]),B.float(m[2]),B.float(m[3])]);
;[a,b]=B.it(G.ponto(corpo,alt,x,y));
return ("cx=\""+B.f(a,".1f")+"\" cy=\""+B.f(b,".1f")+"\" rx=\""+B.f(B.mul(rx,(((rx>30))?G.k_de(corpo,y):1)),".1f")+"\"");
}),["m"]);
svg=B.M.sub(G.re,"cx=\"([-\\d.]+)\" cy=\"([-\\d.]+)\" rx=\"([-\\d.]+)\"",el,svg);
rc=B.def((function(m){var a,b,x,y;;[x,y]=B.it([B.float(m[1]),B.float(m[2])]);
;[a,b]=B.it(G.ponto(corpo,alt,x,y));
return ("<rect x=\""+B.f(a,".1f")+"\" y=\""+B.f(b,".1f")+"\"");
}),["m"]);
return B.M.sub(G.re,"<rect x=\"([-\\d.]+)\" y=\"([-\\d.]+)\"",rc,svg);
}),["svg", "corpo", "alt"]);
G.engrossar=B.def((function(d,cor,g,w=3.4){if(!B.t(g)){return G.P(d,cor,w);
}
return B.add(B.add(G.T(d,G.L,B.add(w,B.mul(2,g))),G.T(d,cor,B.mul(2,g))),G.F(d,cor));
}),["d", "cor", "g", "w"]);
G.GRIS=({[""]:"Sem fios brancos",["temporas"]:"Têmporas brancas",["pouco"]:"Pouco grisalho",["meio"]:"Meio grisalho",["muito"]:"Muito grisalho"});
G._fios=B.def((function(uid,base,nivel){var n,op,pts,s,x,y;;[n,op]=B.it(B.at(({["pouco"]:[2,0.8],["meio"]:[5,0.9],["muito"]:[10,0.95]}),nivel));
pts=[[4,2],[25,18],[14,34],[33,40],[8,22],[30,4],[20,48],[38,26],[2,46],[17,10]];
s=("<pattern id=\"g"+B.s(uid)+"\" patternUnits=\"userSpaceOnUse\" width=\"42\" height=\"56\"><rect width=\"42\" height=\"56\" fill=\""+B.s(base)+"\"/>");
for([x,y] of B.it(B.sl(pts,null,n,null))){s=(s+("<path d=\"M"+B.s(x)+" "+B.s(y)+" q5 7 2 16\" fill=\"none\" stroke=\""+B.s(G.W)+"\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\""+B.s(op)+"\"/>"));
}
return (s+"</pattern>");
}),["uid", "base", "nivel"]);
G.grisalhar=B.def((function(frag,base,nivel,uid,lados=[[214,250],[386,250]],ry=62){var ds,dx,dy,i,s,x,y;if((!B.t(nivel) || !B.t(frag))){return frag;
}
if((B.eq(nivel,"temporas"))){ds=B.M.findall(G.re,B.mod("<path d=\"([^\"]+)\" fill=\"%s\"",base),frag);
if(!B.t(ds)){return frag;
}
s=(((("<clipPath id=\"gt"+B.s(uid)+"\">")+B.M.join("",(()=>{const __r=[];for(const d of B.it(ds)){__r.push(("<path d=\""+B.s(d)+"\"/>"));}return __r;})()))+"</clipPath>")+("<g clip-path=\"url(#gt"+B.s(uid)+")\">"));
for([x,y] of B.it(lados)){for([i,[dx,dy]] of B.it(B.enumerate([[(-14),(-40)],[2,(-28)],[(-8),(-12)],[10,(-2)],[(-16),8],[0,18],[(-6),36],[12,26],[8,(-46)]]))){s=B.add(s,B.add(G.T(("M"+B.s(B.add(x,dx))+" "+B.s(B.add(y,dy))+" q-4 12 1 27"),G.W,6,1),G.T(("M"+B.s((B.add(x,dx)+9))+" "+B.s((B.add(y,dy)+6))+" q-4 10 1 22"),G.W,4,0.9)));
}
}
return (B.add(frag,s)+"</g>");
}
return B.add(G._fios(uid,base,nivel),B.M.replace(frag,("fill=\""+B.s(base)+"\""),("fill=\"url(#g"+B.s(uid)+")\"")));
}),["frag", "base", "nivel", "uid", "lados", "ry"]);
G._hn=0;
G._mix=B.def((function(a,b,f){var A,B_;A=(()=>{const __r=[];for(const i of B.it([1,3,5])){__r.push(B.int(B.sl(a,i,(i+2),null),16));}return __r;})();
B_=(()=>{const __r=[];for(const i of B.it([1,3,5])){__r.push(B.int(B.sl(b,i,(i+2),null),16));}return __r;})();
return ("#"+B.M.join("",(()=>{const __r=[];for(const [x,y] of B.it(B.zip(A,B_))){__r.push(B.mod("%02X",B.round(B.add(x,B.mul((y-x),f)))));}return __r;})()));
}),["a", "b", "f"]);
G._cab_grad=B.def((function(c,cl,atras=false){var esc,gid,meio,s,topo;G._hn=(G._hn+1);
gid=("hc"+B.s(G._hn));
esc=G._mix(c,"#120804",(B.t(atras)?0.44:0.3));
meio=(B.t(atras)?G._mix(c,"#120804",0.18):c);
topo=(!B.t(atras)?G._mix(c,cl,0.48):c);
s=("<linearGradient id=\""+B.s(gid)+"\" x1=\".25\" y1=\"0\" x2=\".75\" y2=\"1\"><stop offset=\"0\" stop-color=\""+B.s(topo)+"\"/><stop offset=\".48\" stop-color=\""+B.s(meio)+"\"/><stop offset=\"1\" stop-color=\""+B.s(esc)+"\"/></linearGradient>");
return [s,("url(#"+B.s(gid)+")"),esc];
}),["c", "cl", "atras"]);
G._bar_grad=B.def((function(c,cl){var esc,gid,s,topo;G._hn=(G._hn+1);
gid=("hb"+B.s(G._hn));
topo=G._mix(c,cl,0.22);
esc=G._mix(c,"#120804",0.36);
s=("<linearGradient id=\""+B.s(gid)+"\" x1=\".2\" y1=\"0\" x2=\".8\" y2=\"1\"><stop offset=\"0\" stop-color=\""+B.s(topo)+"\"/><stop offset=\".46\" stop-color=\""+B.s(c)+"\"/><stop offset=\"1\" stop-color=\""+B.s(esc)+"\"/></linearGradient>");
return [s,("url(#"+B.s(gid)+")"),esc];
}),["c", "cl"]);
G.CAB_M_NOVOS=({["raspado"]:"Raspado",["degrade"]:"Degradê",["social"]:"Social de lado",["para_tras"]:"Para trás",["repartido"]:"Repartido ao meio",["pompadour"]:"Topete clássico",["franja_m"]:"Franja moderna",["americano"]:"Corte militar",["entradas"]:"Com entradas",["ralo"]:"Calvo com fios",["moicano"]:"Moicano baixo",["crespo"]:"Crespo curto",["cacho_curto"]:"Cachos curtos",["dreads"]:"Dreads",["coque_m"]:"Coque samurai"});
G.CAB_F_NOVOS=({["pixie"]:"Curtinho",["chanel_franja"]:"Chanel com franja",["lob"]:"Longo nos ombros",["ondulado_curto"]:"Ondulado curto",["franja_longa"]:"Longo com franja",["lateral"]:"Longo de lado",["meio_preso"]:"Meio preso",["coque_baixo"]:"Coque baixo",["rabo_alto"]:"Rabo alto",["tranca_coroa"]:"Trança coroa",["duas_trancas"]:"Duas tranças",["nago"]:"Tranças nagô",["puffs"]:"Dois coques afro",["cacho_longo"]:"Cacheado longo",["crespo_f"]:"Crespo curto"});
G._fios_calota=B.def((function(cl,esc,riscos){var r,s;s="";
for(r of B.it(riscos)){s=B.add(s,B.add(G.T(r,esc,3.0,0.28),G.T(r,cl,2.4,0.78)));
}
return s;
}),["cl", "esc", "riscos"]);
G._calota=B.def((function(c,cl,d,riscos=[],esc=null){var ec,fill,gd;;[gd,fill,ec]=B.it(G._cab_grad(c,cl,false));
ec=B.or(esc,()=>ec);
return B.add(B.add(gd,G.P(d,fill,2.7)),G._fios_calota(cl,ec,riscos));
}),["c", "cl", "d", "riscos", "esc"]);
G._bolas=B.def((function(pts,bojo){var d,dx,dy,n,nx,ny,x0,x1,y0,y1;d=("M"+B.s(pts[0][0])+" "+B.s(pts[0][1]));
for([[x0,y0],[x1,y1]] of B.it(B.zip(pts,B.sl(pts,1,null,null)))){;[dx,dy]=B.it([(x1-x0),(y1-y0)]);
n=B.or(G.math.hypot(dx,dy),()=>1);
;[nx,ny]=B.it([B.mul((dy/n),bojo),B.mul(((-dx)/n),bojo)]);
d=(d+(" C"+B.f(B.add(x0,nx),".1f")+" "+B.f(B.add(y0,ny),".1f")+" "+B.f(B.add(x1,nx),".1f")+" "+B.f(B.add(y1,ny),".1f")+" "+B.s(x1)+" "+B.s(y1)));
}
return d;
}),["pts", "bojo"]);
G._cc=B.def((function(lista,cl,esc=null){var r,s,sb,x,y;s="";
sb=B.or(esc,()=>G._mix(cl,"#120804",0.65));
for([x,y,r] of B.it(lista)){s=B.add(s,G.T(("M"+B.f((x-B.mul(r,0.88)),".1f")+" "+B.f(B.add(y,B.mul(r,0.18)),".1f")+" C"+B.f((x-B.mul(r,0.82)),".1f")+" "+B.f((y-B.mul(r,0.92)),".1f")+" "+B.f(B.add(x,B.mul(r,0.68)),".1f")+" "+B.f((y-B.mul(r,0.96)),".1f")+" "+B.f(B.add(x,B.mul(r,0.86)),".1f")+" "+B.f(B.add(y,B.mul(0.12,r)),".1f")),cl,B.max(2.6,B.mul(r,0.28)),0.84));
s=B.add(s,G.T(("M"+B.f((x-B.mul(r,0.55)),".1f")+" "+B.f((y-B.mul(r,0.55)),".1f")+" C"+B.f((x-B.mul(r,0.15)),".1f")+" "+B.f((y-B.mul(r,0.9)),".1f")+" "+B.f(B.add(x,B.mul(r,0.42)),".1f")+" "+B.f((y-B.mul(r,0.78)),".1f")+" "+B.f(B.add(x,B.mul(r,0.62)),".1f")+" "+B.f((y-B.mul(0.25,r)),".1f")),"#FFFFFF",B.max(1.4,B.mul(r,0.12)),0.18));
s=B.add(s,G.T(("M"+B.f((x-B.mul(r,0.48)),".1f")+" "+B.f(B.add(y,B.mul(r,0.58)),".1f")+" C"+B.f((x-B.mul(r,0.08)),".1f")+" "+B.f(B.add(y,B.mul(r,0.92)),".1f")+" "+B.f(B.add(x,B.mul(r,0.56)),".1f")+" "+B.f(B.add(y,B.mul(r,0.56)),".1f")+" "+B.f(B.add(x,B.mul(r,0.42)),".1f")+" "+B.f((y-B.mul(0.08,r)),".1f")),sb,B.max(2.0,B.mul(r,0.22)),0.48));
}
return s;
}),["lista", "cl", "esc"]);
G._crespo_tex=B.def((function(pts,c,cl){var esc,r,s,x,y;s="";
esc=G._mix(c,"#120804",0.42);
for([x,y,r] of B.it(pts)){s=B.add(s,G.T(("M"+B.f((x-r),".1f")+" "+B.f(y,".1f")+" C"+B.f((x-B.mul(r,0.6)),".1f")+" "+B.f((y-B.mul(r,0.92)),".1f")+" "+B.f(B.add(x,B.mul(r,0.6)),".1f")+" "+B.f((y-B.mul(r,0.92)),".1f")+" "+B.f(B.add(x,r),".1f")+" "+B.f(y,".1f")),cl,2.4,0.68));
s=B.add(s,G.T(("M"+B.f((x-B.mul(r,0.5)),".1f")+" "+B.f(B.add(y,B.mul(r,0.38)),".1f")+" Q"+B.s(x)+" "+B.f(B.add(y,B.mul(r,0.78)),".1f")+" "+B.f(B.add(x,B.mul(r,0.5)),".1f")+" "+B.f(B.add(y,B.mul(r,0.3)),".1f")),esc,2.4,0.48));
}
return s;
}),["pts", "c", "cl"]);
G._lados=B.def((function(c,op=0.5){return B.add(G.F("M205 250 C196 200 200 160 224 140 L236 160 C222 180 216 205 214 232 L212 262Z",c,op),G.F("M395 250 C404 200 400 160 376 140 L364 160 C378 180 384 205 386 232 L388 262Z",c,op));
}),["c", "op"]);
G._luz_corte=B.def((function(d,cl){return B.add(G.T(d,cl,2.8,0.78),G.T(d,"#FFFFFF",1.4,0.18));
}),["d", "cl"]);
G._sombra_testa=B.def((function(d,op=0.16){return G.F(d,G.L,op);
}),["d", "op"]);
G.FUNDO_LONGO="M300 70 C200 68 172 150 176 236 C178 330 168 420 156 500 C192 524 240 512 260 490 L340 490 C360 512 408 524 444 500 C432 420 422 330 424 236 C428 150 400 68 300 70Z";
G.CALOTA="M197 250 C182 138 228 80 300 80 C372 80 418 138 403 250 C396 204 384 176 356 152 C338 176 290 190 246 182 C270 172 290 156 300 136 C272 160 232 176 214 194 C204 208 200 228 197 250Z";
G.CURTO="M202 236 C186 130 232 82 300 82 C368 82 414 130 398 236 C392 206 388 186 376 170 C344 182 270 182 228 160 C214 178 208 204 202 236Z";
G.REPUXADO="M202 232 C188 130 232 78 300 78 C368 78 412 130 398 232 C392 190 380 152 340 138 C316 130 284 130 260 138 C220 152 208 190 202 232Z";
G.FRANJA="M199 270 C182 138 228 80 300 80 C372 80 418 138 401 270 C394 228 390 200 386 180 C356 190 332 184 320 176 C308 188 290 190 276 180 C256 190 232 188 216 180 C210 204 206 232 199 270Z";
G.cabelo_novo=B.def((function(k,c,cl,tranca){var atras,brilho_c,coroa_t,cx,d,dx,ec,ec_a,ec_f,ec_m,f,fade,fill,fill_a,fill_f,fill_m,fim,fios,fora,gd,gd_a,gd_f,gd_m,gid,m,mecha,micro,pts,sb,sombra_lin,t,topo,v,x,x0,x1,y;if((B.eq(k,"raspado"))){G._hn=(G._hn+1);
gid=("hr"+B.s(G._hn));
d="M205 216 C198 132 244 98 300 98 C356 98 402 132 395 216 C388 178 374 152 352 142 C320 132 280 132 248 142 C226 152 212 178 205 216Z";
gd=("<linearGradient id=\""+B.s(gid)+"\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\""+B.s(c)+"\" stop-opacity=\".72\"/><stop offset=\".68\" stop-color=\""+B.s(c)+"\" stop-opacity=\".46\"/><stop offset=\"1\" stop-color=\""+B.s(c)+"\" stop-opacity=\".18\"/></linearGradient>");
sombra_lin=G.T("M228 164 C252 142 348 142 372 164",c,2.0,0.42);
brilho_c=G.T("M256 118 C280 108 318 108 342 118",cl,3.2,0.32);
micro="";
for([x,y] of B.it([[244,126],[268,116],[294,112],[320,114],[346,124],[222,150],[378,150],[214,174],[386,174]])){micro=B.add(micro,G.E(x,y,1.1,1.3,c,0,0.45));
}
return ["",B.add(B.add(B.add(B.add(gd,G.F(d,("url(#"+B.s(gid)+")"))),brilho_c),sombra_lin),micro)];
}
if((B.eq(k,"americano"))){d="M214 190 C208 122 246 84 300 84 C354 84 392 122 386 190 C374 156 346 138 300 138 C254 138 226 156 214 190Z";
;[gd,fill,ec]=B.it(G._cab_grad(c,cl,false));
fade=B.add(G._lados(c,0.26),G.T("M215 190 L213 232 M385 190 L387 232",c,2.6,0.22));
sb=G._sombra_testa("M218 186 C234 158 262 143 300 143 C338 143 366 158 382 186 C362 150 334 138 300 138 C266 138 238 150 218 186Z",0.15);
return ["",B.add(B.add(B.add(B.add(B.add(B.add(gd,sb),fade),G.P(d,fill,2.6)),G._luz_corte("M252 122 C282 106 318 106 348 122",cl)),G.T("M230 144 C264 128 336 128 370 144",ec,2.2,0.35)),G._luz_corte("M272 134 C290 128 310 128 328 134",cl))];
}
if((B.eq(k,"degrade"))){d="M220 174 C208 110 248 76 306 76 C362 74 394 112 380 174 C360 144 334 138 300 140 C268 140 242 150 220 174Z";
;[gd,fill,ec]=B.it(G._cab_grad(c,cl,false));
fade=B.add(B.add(G._lados(c,0.4),G.F("M210 232 C204 202 206 174 222 154 L228 170 C218 186 214 208 212 246Z",c,0.18)),G.F("M390 232 C396 202 394 174 378 154 L372 170 C382 186 386 208 388 246Z",c,0.18));
sb=G._sombra_testa("M226 172 C248 152 274 144 300 144 C332 142 356 148 376 170 C356 142 332 138 300 140 C268 140 244 150 226 172Z",0.17);
return ["",B.add(B.add(B.add(B.add(B.add(B.add(gd,sb),fade),G.P(d,fill,2.7)),G._luz_corte("M246 122 C272 94 322 88 362 108",cl)),G._luz_corte("M238 144 C264 126 296 118 328 118",cl)),G.T("M264 138 C294 128 328 128 354 136",ec,2.2,0.35))];
}
if((B.eq(k,"pompadour"))){d="M204 228 C196 146 218 100 250 90 C258 44 350 32 384 78 C408 110 406 156 396 228 C388 188 372 162 344 152 C308 142 266 154 238 168 C218 178 210 198 204 228Z";
;[gd,fill,ec]=B.it(G._cab_grad(c,cl,false));
sb=G._sombra_testa("M224 180 C248 162 292 150 338 156 C362 160 380 176 392 204 C382 170 364 154 342 148 C306 140 264 152 238 166 C228 171 222 175 224 180Z",0.18);
fios=B.add(B.add(B.add(G._luz_corte("M254 124 C278 72 334 58 370 86",cl),G._luz_corte("M272 140 C304 106 344 100 374 122",cl)),G.T("M230 156 C244 128 264 116 286 110",cl,2.6,0.75)),G.T("M252 146 C284 128 328 124 362 140",ec,2.4,0.35));
return ["",B.add(B.add(B.add(B.add(gd,sb),G._lados(c,0.58)),G.P(d,fill,2.7)),fios)];
}
if((B.eq(k,"franja_m"))){d="M200 238 C186 124 234 78 302 78 C370 78 416 124 400 238 C390 198 378 178 356 170 C338 176 318 178 294 170 C276 178 258 176 242 168 C222 178 210 202 200 238Z";
sb=G._sombra_testa("M216 196 C236 176 258 182 294 176 C318 184 340 182 362 176 C378 184 388 200 396 226 C388 190 376 174 356 168 C338 174 318 176 294 168 C276 176 258 174 242 166 C224 174 214 186 216 196Z",0.17);
return ["",B.add(sb,G._calota(c,cl,d,["M258 106 C248 130 244 152 246 168","M298 100 C296 128 296 150 294 168","M344 106 C352 130 358 148 360 166","M274 114 C272 136 272 154 270 172"]))];
}
if((B.eq(k,"social"))){sb=G._sombra_testa("M214 186 C236 166 286 184 346 184 C368 182 384 190 394 214 C386 182 372 168 354 166 C318 176 266 176 228 158 C220 168 216 176 214 186Z",0.14);
return ["",B.add(B.add(sb,G._calota(c,cl,G.CURTO,["M266 100 C300 118 340 122 380 150","M258 98 C236 114 222 136 214 164","M292 122 C320 132 346 142 368 158"])),G.T("M262 92 C258 118 250 140 240 160","#F3D9C0",2.4,0.62))];
}
if((B.eq(k,"para_tras"))){;[gd,fill,ec]=B.it(G._cab_grad(c,cl,false));
sb=G._sombra_testa("M212 200 C226 156 260 140 300 138 C340 140 374 156 388 200 C376 154 348 134 300 132 C252 134 224 154 212 200Z",0.14);
fios=B.M.join("",(()=>{const __r=[];for(const d of B.it(["M232 158 C244 120 268 98 298 90","M268 134 C278 110 300 96 328 92","M308 132 C326 108 346 100 366 108","M346 140 C364 122 378 124 388 140"])){__r.push(G._luz_corte(d,cl));}return __r;})());
return ["",B.add(B.add(B.add(B.add(gd,sb),G.P(G.REPUXADO,fill,2.6)),fios),G.T("M246 144 C272 122 328 122 354 144",ec,2.2,0.32))];
}
if((B.eq(k,"repartido"))){d="M200 264 C180 140 230 78 300 90 C370 78 420 140 400 264 C392 212 382 176 344 156 C322 146 308 128 300 110 C292 128 278 146 256 156 C218 176 208 212 200 264Z";
;[gd,fill,ec]=B.it(G._cab_grad(c,cl,false));
sb=G._sombra_testa("M212 224 C224 182 246 164 268 156 C284 148 294 134 300 118 C306 134 316 148 332 156 C354 164 376 182 388 224 C380 182 362 160 340 152 C320 144 308 128 300 110 C292 128 280 144 260 152 C238 160 220 182 212 224Z",0.15);
return ["",B.add(B.add(B.add(B.add(B.add(B.add(gd,sb),G.P(d,fill,2.7)),G._luz_corte("M286 104 C250 112 220 150 212 196",cl)),G._luz_corte("M314 104 C350 112 380 150 388 196",cl)),G.T("M272 132 C252 144 236 166 226 198 M328 132 C348 144 364 166 374 198",ec,2.2,0.32)),G.T("M300 90 V114",G.L,2.0,0.42))];
}
if((B.eq(k,"entradas"))){d="M204 240 C188 130 238 86 300 86 C362 86 412 130 396 240 C390 200 386 172 372 152 C352 112 338 116 328 134 C318 150 308 142 300 154 C292 142 282 150 272 134 C262 116 248 112 228 152 C214 172 210 200 204 240Z";
;[gd,fill,ec]=B.it(G._cab_grad(c,cl,false));
sb=G._sombra_testa("M224 166 C246 124 262 122 272 138 C282 154 292 146 300 158 C308 146 318 154 328 138 C338 122 354 124 376 166 C356 120 340 116 328 132 C318 148 308 142 300 154 C292 142 282 148 272 132 C260 116 244 120 224 166Z",0.12);
return ["",B.add(B.add(B.add(B.add(gd,sb),G.P(d,fill,2.7)),G._luz_corte("M262 110 C280 98 320 98 340 110",cl)),G.T("M276 126 C290 120 310 120 324 126",ec,2.0,0.35))];
}
if((B.eq(k,"ralo"))){;[gd,fill,ec]=B.it(G._cab_grad(c,cl,false));
f=B.add(B.add(gd,G.P("M206 270 C190 230 192 180 214 154 C216 180 216 200 228 208 C214 214 212 244 206 270Z",fill,2.5)),G.P("M394 270 C410 230 408 180 386 154 C384 180 384 200 372 208 C386 214 388 244 394 270Z",fill,2.5));
for(d of B.it(["M244 128 C272 104 314 102 342 112","M252 140 C282 118 322 118 352 128","M266 116 C296 98 334 102 356 116","M274 148 C298 132 328 132 350 140"])){f=B.add(f,B.add(G.T(d,ec,2.2,0.65),G.T(d,c,1.6,0.82)));
}
return ["",f];
}
if((B.eq(k,"moicano"))){d="M246 162 C234 114 258 72 308 64 C346 74 366 112 354 162 C326 140 274 140 246 162Z";
;[gd,fill,ec]=B.it(G._cab_grad(c,cl,false));
sb=G._sombra_testa("M248 164 C276 144 324 144 352 164 C324 138 276 138 248 164Z",0.16);
fade=B.add(B.add(G._lados(c,0.34),G.F("M224 140 C240 110 264 102 270 104 L264 142 C250 146 238 152 230 160Z",c,0.32)),G.F("M376 140 C360 110 336 102 330 104 L336 142 C350 146 362 152 370 160Z",c,0.32));
return ["",B.add(B.add(B.add(B.add(gd,sb),fade),G.P(d,fill,2.7)),G._luz_corte("M272 138 C266 112 278 92 296 82 M302 136 C300 110 310 90 324 80 M332 140 C338 118 336 102 330 92",cl))];
}
if((B.eq(k,"crespo"))){pts=[[204,232],[200,196],[206,162],[222,132],[244,110],[270,96],[300,92],[330,96],[356,110],[378,132],[394,162],[400,196],[396,232]];
d=(G._bolas(pts,7)+" C388 196 378 174 362 164 C330 154 270 154 238 164 C222 174 212 196 204 232Z");
;[gd,fill,ec]=B.it(G._cab_grad(c,cl,false));
sb=G._sombra_testa("M220 190 C236 164 268 158 300 158 C332 158 364 164 380 190 C366 166 334 154 300 154 C266 154 234 166 220 190Z",0.16);
return ["",B.add(B.add(B.add(gd,sb),G.P(d,fill,2.6)),G._crespo_tex([[234,142,8],[258,124,8],[286,116,8],[314,116,8],[342,126,8],[366,142,8],[272,140,7],[300,136,7],[328,140,7]],c,cl))];
}
if((B.eq(k,"cacho_curto"))){pts=[[226,166],[214,136],[234,108],[262,86],[296,78],[332,82],[362,98],[384,124],[382,154],[374,166]];
d=(G._bolas(pts,14)+" C350 150 330 160 304 150 C280 162 250 148 226 166Z");
;[gd,fill,ec]=B.it(G._cab_grad(c,cl,false));
sb=G._sombra_testa("M228 170 C252 154 282 166 304 154 C330 164 352 154 374 170 C352 148 330 158 304 148 C280 160 250 146 228 170Z",0.16);
return ["",B.add(B.add(B.add(B.add(gd,sb),G._lados(c,0.48)),G.P(d,fill,2.7)),G._cc([[244,128,12],[274,106,12],[308,102,12],[342,112,12],[362,138,10],[288,134,10],[322,134,10]],cl,ec))];
}
if((B.eq(k,"dreads"))){;[gd_a,fill_a,ec_a]=B.it(G._cab_grad(c,cl,true));
;[gd_f,fill_f,ec_f]=B.it(G._cab_grad(c,cl,false));
atras=gd_a;
for([x0,x1,fim] of B.it([[214,182,400],[236,208,420],[364,392,420],[386,418,400],[204,170,350],[396,430,350]])){d=("M"+B.s(x0)+" 150 C"+B.s(x1)+" 220 "+B.s(B.add(x1,(((x0<300))?8:(-8))))+" 300 "+B.s(x1)+" "+B.s(fim));
atras=B.add(atras,B.add(B.add(B.add(B.add(G.T(d,G.L,20),G.T(d,ec_a,15)),G.T(d,c,12)),G.T(d,cl,2.2,0.65)),G.E(x1,(fim-24),8,4.5,"#D9A93C",1.8)));
}
f=B.add(gd_f,G.P(G.CURTO,fill_f,2.7));
for(d of B.it(["M230 168 C224 130 250 100 280 90","M258 176 C256 134 272 108 294 92","M298 176 C298 140 302 108 310 90","M340 176 C346 140 336 110 320 92","M374 176 C384 140 364 108 342 94"])){f=B.add(f,B.add(B.add(B.add(G.T(d,G.L,12),G.T(d,ec_f,8.5)),G.T(d,c,6.5)),G.T(d,cl,2.0,0.82)));
}
for([x,fim] of B.it([[208,262],[392,262]])){d=("M"+B.s(B.add(x,(((x<300))?10:(-10))))+" 166 C"+B.s((x-(((x<300))?6:(-6))))+" 196 "+B.s((x-(((x<300))?4:(-4))))+" 230 "+B.s(x)+" "+B.s(fim));
f=B.add(f,B.add(B.add(G.T(d,G.L,15),G.T(d,c,10.5)),G.T(d,cl,2.1,0.8)));
}
return [atras,f];
}
if((B.eq(k,"coque_m"))){;[gd_a,fill_a,ec_a]=B.it(G._cab_grad(c,cl,true));
atras=B.add(B.add(B.add(gd_a,G.E(300,66,32,27,fill_a,2.7)),G.T("M276 62 C292 44 316 44 326 62 M282 72 C296 60 310 60 320 72",cl,2.6,0.82)),G.T("M274 78 Q300 88 326 78",ec_a,3,0.6));
return [atras,B.add(B.add(B.add(G._lados(c,0.48),G._calota(c,cl,G.REPUXADO,["M240 132 C262 104 284 92 298 88","M360 132 C338 104 316 92 302 88"])),G.T("M272 82 q28 11 56 0",G.L,7.5)),G.T("M274 82 q26 10 52 0","#5A3118",4.5))];
}
if((B.eq(k,"pixie"))){;[gd_a,fill_a,ec_a]=B.it(G._cab_grad(c,cl,true));
atras=B.add(gd_a,G.P("M300 76 C216 76 184 146 188 232 C190 270 196 300 214 322 L252 300 L348 300 L386 322 C404 300 410 270 412 232 C416 146 384 76 300 76Z",fill_a,2.9));
d="M200 270 C182 140 230 80 300 80 C372 80 420 138 400 272 C392 232 386 206 378 190 C350 200 318 196 292 182 C270 196 240 200 220 196 C210 214 206 240 200 270Z";
sb=G._sombra_testa("M216 206 C244 204 274 198 292 188 C320 202 352 206 382 198 C378 188 370 186 350 196 C322 198 298 190 292 182 C270 196 240 200 220 196Z",0.15);
return [atras,B.add(sb,G._calota(c,cl,d,["M366 120 C330 108 286 128 236 182","M380 146 C350 150 316 166 290 180","M276 114 C252 130 230 152 214 182"]))];
}
if((B.eq(k,"chanel_franja"))){;[gd_a,fill_a,ec_a]=B.it(G._cab_grad(c,cl,true));
atras=B.add(gd_a,G.P("M300 72 C204 72 176 148 180 232 C182 280 180 320 164 348 C190 374 236 372 256 344 L344 344 C364 372 410 374 436 348 C420 320 418 280 420 232 C424 148 396 72 300 72Z",fill_a,2.9));
atras=B.add(atras,G.T("M192 246 C194 290 186 324 176 344 M408 246 C406 290 414 324 424 344",cl,2.6,0.65));
sb=G._sombra_testa("M214 186 C236 196 258 194 276 186 C290 196 308 194 320 182 C336 192 362 194 388 186 C382 178 358 188 320 176 C308 188 290 190 276 180 C256 190 232 188 216 180Z",0.16);
return [atras,B.add(sb,G._calota(c,cl,G.FRANJA,["M250 118 q-10 24-18 46","M304 108 v54","M356 120 q10 22 16 44"]))];
}
if((B.eq(k,"lob"))){;[gd_a,fill_a,ec_a]=B.it(G._cab_grad(c,cl,true));
atras=B.add(gd_a,G.P("M300 70 C200 68 172 150 176 236 C178 308 168 366 162 414 C194 432 238 424 256 404 L344 404 C362 424 406 432 438 414 C432 366 422 308 424 236 C428 150 400 68 300 70Z",fill_a,2.9));
atras=B.add(atras,B.add(G._luz_corte("M192 260 C196 310 190 356 182 394",cl),G._luz_corte("M408 260 C404 310 410 356 418 394",cl)));
return [atras,G._calota(c,cl,G.CALOTA,["M236 112 C268 92 330 90 366 116","M224 150 C252 138 278 124 294 106"])];
}
if((B.eq(k,"ondulado_curto"))){;[gd_a,fill_a,ec_a]=B.it(G._cab_grad(c,cl,true));
atras=B.add(gd_a,G.P("M300 72 C204 70 168 148 176 220 C158 250 184 282 166 312 C152 340 174 362 198 360 L252 342 L348 342 L402 360 C426 362 448 340 434 312 C416 282 442 250 424 220 C432 148 396 70 300 72Z",fill_a,2.9));
atras=B.add(atras,B.add(G._luz_corte("M186 240 C172 268 196 294 182 326",cl),G._luz_corte("M414 240 C428 268 404 294 418 326",cl)));
return [atras,G._calota(c,cl,G.CALOTA,["M236 114 C272 94 334 94 368 122","M248 144 C274 132 300 124 318 108"])];
}
if((B.eq(k,"franja_longa"))){;[gd_a,fill_a,ec_a]=B.it(G._cab_grad(c,cl,true));
atras=B.add(B.add(B.add(gd_a,G.P(G.FUNDO_LONGO,fill_a,2.9)),G._luz_corte("M194 260 C196 320 190 380 182 440",cl)),G._luz_corte("M406 260 C404 320 410 380 418 440",cl));
sb=G._sombra_testa("M214 186 C236 196 258 194 276 186 C290 196 308 194 320 182 C336 192 362 194 388 186 C382 178 358 188 320 176 C308 188 290 190 276 180 C256 190 232 188 216 180Z",0.16);
f=B.add(sb,G._calota(c,cl,G.FRANJA,["M250 118 q-10 24-18 46","M304 108 v54","M356 120 q10 22 16 44"]));
;[gd_m,fill_m,ec_m]=B.it(G._cab_grad(c,cl,false));
f=B.add(f,gd_m);
for([x0,m] of B.it([[206,1],[394,(-1)]])){f=B.add(f,G.P(("M"+B.s(x0)+" 220 C"+B.s((x0-B.mul(20,m)))+" 270 "+B.s((x0-B.mul(16,m)))+" 350 "+B.s((x0-B.mul(26,m)))+" 430 C"+B.s((x0-B.mul(8,m)))+" 440 "+B.s(B.add(x0,B.mul(10,m)))+" 420 "+B.s(B.add(x0,B.mul(12,m)))+" 390 C"+B.s(B.add(x0,B.mul(6,m)))+" 330 "+B.s(B.add(x0,B.mul(2,m)))+" 270 "+B.s(x0)+" 220Z"),fill_m,2.6));
f=B.add(f,G.T(("M"+B.s((x0-B.mul(6,m)))+" 260 C"+B.s((x0-B.mul(10,m)))+" 320 "+B.s((x0-B.mul(12,m)))+" 370 "+B.s((x0-B.mul(12,m)))+" 410"),cl,2.2,0.7));
}
return [atras,f];
}
if((B.eq(k,"lateral"))){;[gd_a,fill_a,ec_a]=B.it(G._cab_grad(c,cl,true));
;[gd_f,fill_f,ec_f]=B.it(G._cab_grad(c,cl,false));
atras=B.add(gd_a,G.P("M300 72 C206 72 172 150 178 236 C180 300 168 360 180 400 C210 420 260 400 270 372 L346 356 C380 366 412 350 418 320 C408 290 420 260 420 232 C424 146 394 72 300 72Z",fill_a,2.9));
f=G._calota(c,cl,G.CALOTA,["M236 112 C268 92 330 90 366 116"]);
f=B.add(f,B.add(B.add(B.add(gd_f,G.P("M214 196 C178 260 188 330 172 400 C154 470 170 540 214 572 C216 540 232 546 240 560 C270 500 258 430 246 390 C228 330 214 270 214 196Z",fill_f,2.7)),G._luz_corte("M206 270 C204 340 180 420 196 530",cl)),G.T("M222 320 C232 390 250 450 232 520",ec_f,2.4,0.5)));
return [atras,f];
}
if((B.eq(k,"meio_preso"))){;[gd_a,fill_a,ec_a]=B.it(G._cab_grad(c,cl,true));
;[gd_f,fill_f,ec_f]=B.it(G._cab_grad(c,cl,false));
atras=B.add(B.add(B.add(B.add(B.add(gd_a,G.P(G.FUNDO_LONGO,fill_a,2.9)),G._luz_corte("M194 260 C196 320 190 380 182 440",cl)),G._luz_corte("M406 260 C404 320 410 380 418 440",cl)),G.P("M264 90 C258 50 282 38 300 40 C318 38 342 50 336 90Z",fill_a,2.8)),G.T("M278 62 q22-14 44 0",cl,2.2));
mecha=B.add(gd_f,G.P("M252 104 C272 78 328 78 348 104 C332 94 268 94 252 104Z",fill_f,2.2));
return [atras,B.add(B.add(B.add(B.add(G._calota(c,cl,G.REPUXADO,["M236 140 C258 108 282 94 298 90","M364 140 C342 108 318 94 302 88"]),mecha),G.T("M272 88 q28 9 56 0",G.L,5.6)),G.T("M274 88 q26 8 52 0","#D9A93C",3.4)),G.T("M282 86 q18 6 36 0","#FFF4B8",1.4,0.75))];
}
if((B.eq(k,"tranca_coroa"))){;[gd_a,fill_a,ec_a]=B.it(G._cab_grad(c,cl,true));
;[gd_f,fill_f,ec_f]=B.it(G._cab_grad(c,cl,false));
atras=B.add(B.add(B.add(gd_a,G.P(G.FUNDO_LONGO,fill_a,2.9)),G._luz_corte("M194 260 C196 320 190 380 182 440",cl)),G._luz_corte("M406 260 C404 320 410 380 418 440",cl));
topo=B.add(gd_f,G.P("M200 218 C194 128 240 84 300 84 C360 84 406 128 400 218 C390 176 356 150 300 148 C244 150 210 176 200 218Z",fill_f,2.7));
coroa_t=B.add(G.T("M204 174 C232 104 368 104 396 174",G.L,20),G.T("M204 174 C232 104 368 104 396 174",c,15));
for(dx of B.it([(-82),(-60),(-38),(-14),14,38,60,82])){y=(118+(B.mul(dx,dx)/185));
coroa_t=B.add(coroa_t,G.T(("M"+B.s(((300+dx)-9))+" "+B.f((y+5),".1f")+" q9 -12 18 0 M"+B.s(((300+dx)-7))+" "+B.f((y+10),".1f")+" q7 -9 14 0"),cl,2.4,0.85));
}
return [atras,B.add(B.add(topo,G._luz_corte("M244 132 C268 106 286 96 300 92 M356 132 C332 106 314 96 300 92",cl)),coroa_t)];
}
if((B.eq(k,"coque_baixo"))){;[gd_a,fill_a,ec_a]=B.it(G._cab_grad(c,cl,true));
atras=B.add(B.add(B.add(gd_a,G.E(392,330,45,41,fill_a,2.9)),G.T("M366 318 C382 296 406 302 418 324 M372 346 C388 358 406 356 416 340 M378 332 C394 322 406 324 414 334",cl,2.6,0.82)),G.T("M358 310 C354 330 360 350 374 362",ec_a,3,0.5));
return [atras,B.add(B.add(G._calota(c,cl,G.CALOTA,["M236 112 C268 92 330 90 366 116"]),G.E(390,296,8.5,8.5,"#D9A93C",2.4)),G.E(388,293,3,3,"#FFF6CC",0,0.75))];
}
if((B.eq(k,"rabo_alto"))){;[gd_a,fill_a,ec_a]=B.it(G._cab_grad(c,cl,true));
atras=B.add(B.add(B.add(gd_a,G.P("M286 82 C296 30 368 16 418 46 C468 80 470 180 452 250 C440 310 452 344 478 368 C438 394 396 372 394 320 C390 250 432 190 396 118 C372 84 330 80 312 96Z",fill_a,2.9)),G._luz_corte("M320 60 C390 36 440 90 438 180 C434 260 426 320 456 366",cl)),G.T("M396 150 C422 200 402 266 408 324",ec_a,3,0.48));
return [atras,B.add(B.add(B.add(G._calota(c,cl,G.REPUXADO,["M244 136 C268 102 300 88 330 84","M300 132 C316 110 330 100 344 94"]),G.T("M290 80 q20-8 38 8",G.L,9.5)),G.T("M290 80 q20-8 38 8","#C0392B",6)),G.T("M296 76 q14-5 26 4","#F28B82",2,0.6))];
}
if((B.eq(k,"duas_trancas"))){t=tranca(c,cl);
;[gd_a,fill_a,ec_a]=B.it(G._cab_grad(c,cl,true));
;[gd_f,fill_f,ec_f]=B.it(G._cab_grad(c,cl,false));
atras=B.add(gd_a,G.P("M300 74 C206 74 178 146 184 232 C186 290 180 330 196 362 C226 380 260 372 278 350 L322 350 C340 372 374 380 404 362 C420 330 414 290 416 232 C422 146 394 74 300 74Z",fill_a,2.9));
d="M200 252 C184 140 230 82 300 82 C370 82 416 140 400 252 C390 196 362 152 300 122 C238 152 210 196 200 252Z";
return [atras,(B.add(B.add(B.add(B.add(gd_f,G.P(d,fill_f,2.7)),G.T("M300 86 V122",G.L,2.4)),G._luz_corte("M236 130 C254 112 274 100 290 96 M364 130 C346 112 326 100 310 96",cl)),t)+("<g transform=\"translate(600 0) scale(-1 1)\">"+B.s(t)+"</g>"))];
}
if((B.eq(k,"nago"))){;[gd_a,fill_a,ec_a]=B.it(G._cab_grad(c,cl,true));
;[gd_f,fill_f,ec_f]=B.it(G._cab_grad(c,cl,false));
atras=gd_a;
for([x0,m] of B.it([[194,(-1)],[406,1]])){for([dx,fim] of B.it([[0,432],[B.mul(18,(-m)),412]])){d=("M"+B.s(B.add(x0,dx))+" 186 C"+B.s(B.add(B.add(x0,dx),B.mul(12,m)))+" 266 "+B.s(B.add(B.add(x0,dx),B.mul(4,m)))+" 346 "+B.s(B.add(B.add(x0,dx),B.mul(14,m)))+" "+B.s(fim));
atras=B.add(atras,B.add(B.add(B.add(G.T(d,G.L,14.5),G.T(d,c,10)),B.M.replace(G.T(d,cl,2.4,0.8),"stroke-linecap","stroke-dasharray=\"4 10\" stroke-linecap")),G.E(B.add(B.add(x0,dx),B.mul(14,m)),fim,7.5,6.5,"#D9A93C",2.0)));
}
}
f=B.add(gd_f,G.P(G.CURTO,fill_f,2.7));
for(d of B.it(["M222 196 C220 140 246 104 282 88","M252 172 C252 130 270 100 296 88","M294 174 C296 140 300 108 304 86","M336 174 C340 140 328 106 312 88","M372 176 C380 140 354 104 322 88"])){f=B.add(f,B.add(G.T(d,"#C98A5E",2.4,0.55),B.M.replace(G.T(d,cl,3.4,0.68),"stroke-linecap","stroke-dasharray=\"3 9\" stroke-linecap")));
}
return [atras,f];
}
if((B.eq(k,"puffs"))){;[gd_a,fill_a,ec_a]=B.it(G._cab_grad(c,cl,true));
atras=gd_a;
for(cx of B.it([196,404])){pts=(()=>{const __r=[];for(const t of B.it(B.range(11))){__r.push([B.add(cx,B.mul(56,G.math.cos((B.mul(t,G.math.pi)/5)))),(104+B.mul(54,G.math.sin((B.mul(t,G.math.pi)/5))))]);}return __r;})();
pts=(()=>{const __r=[];for(const [x,y] of B.it(pts)){__r.push([B.round(x),B.round(y)]);}return __r;})();
atras=B.add(atras,B.add(G.P((G._bolas(pts,16)+"Z"),fill_a,2.8),G._cc([[(cx-22),84,12],[(cx+20),88,12],[(cx-4),116,12],[(cx+22),124,10],[(cx-28),118,10]],cl,ec_a)));
}
return [atras,B.add(B.add(G._calota(c,cl,G.REPUXADO,["M300 80 V132"]),G.E(238,122,16,9,"#D9A93C",2.4)),G.E(362,122,16,9,"#D9A93C",2.4))];
}
if((B.eq(k,"cacho_longo"))){;[gd_a,fill_a,ec_a]=B.it(G._cab_grad(c,cl,true));
;[gd_f,fill_f,ec_f]=B.it(G._cab_grad(c,cl,false));
v=[[250,500],[200,520],[160,494],[148,450],[164,412],[138,372],[160,330],[140,286],[162,246],[160,196],[180,146],[214,102],[260,74],[312,68],[364,82],[408,116],[434,170],[440,226],[460,270],[440,316],[462,362],[436,404],[454,446],[436,492],[398,520],[350,500]];
atras=B.add(B.add(gd_a,G.P((G._bolas(v,17)+" Z"),fill_a,2.9)),G._cc([[176,300,15],[180,360,15],[196,420,14],[176,462,13],[218,488,13],[424,300,15],[420,360,15],[404,420,14],[424,462,13],[382,488,13],[180,240,13],[420,240,13],[224,450,12],[376,450,12]],cl,ec_a));
fora=[[204,268],[190,230],[188,190],[200,150],[222,118],[254,96],[296,84],[340,92],[374,110],[398,142],[412,190],[410,230],[396,268]];
d=(G._bolas(fora,15)+" C388 220 374 186 344 170 C318 184 298 160 280 172 C254 184 232 172 224 188 C214 206 208 234 204 268Z");
return [atras,B.add(B.add(gd_f,G.P(d,fill_f,2.7)),G._cc([[222,160,14],[252,124,14],[292,112,14],[334,118,14],[368,142,13],[392,186,12],[206,210,12],[280,146,11],[318,144,11]],cl,ec_f))];
}
if((B.eq(k,"crespo_f"))){;[gd_f,fill_f,ec_f]=B.it(G._cab_grad(c,cl,false));
pts=[[196,286],[180,244],[176,196],[186,150],[212,112],[250,86],[300,78],[350,86],[388,112],[414,150],[424,196],[420,244],[404,286]];
d=(G._bolas(pts,8)+" C394 230 386 190 366 172 C330 154 270 154 234 172 C214 190 206 230 196 286Z");
sb=G._sombra_testa("M216 196 C234 174 268 158 300 158 C332 158 366 174 384 196 C374 174 340 154 300 154 C260 154 226 174 216 196Z",0.15);
return ["",B.add(B.add(B.add(B.add(B.add(B.add(gd_f,sb),G.P(d,fill_f,2.6)),G._crespo_tex([[214,160,9],[242,122,9],[280,104,9],[320,104,9],[358,122,9],[386,160,9],[204,210,8],[396,210,8]],c,cl)),G.T("M228 150 C270 124 330 124 372 150",G.L,9)),G.T("M228 150 C270 124 330 124 372 150","#D9A93C",6.0)),G.T("M244 142 C276 126 324 126 356 142","#FFF4B8",2.0,0.7))];
}
return null;
}),["k", "c", "cl", "tranca"]);
G.OLHOS_NOVOS=({["oriental"]:["Oriental",27,12,11,238,256,"p",1],["oriental_grande"]:["Oriental aberto",26,16,12.5,238,256,"p",1],["aberto"]:["Bem aberto",28,23,14,239,256,"a",0],["fechado"]:["Semicerrado",27,10,11.5,239,256,"a",0],["alongado"]:["Alongado",31,15,13,237,254,"a",0],["gatinho"]:["Gatinho",27,16,12.5,237,256,"p",0],["pesado"]:["Pálpebra caída",27,13,12,239,256,"m",1],["expressivo"]:["Expressivo",27,19,13.5,237,256,"a",1],["caido"]:["Sereno caído",27,15,12,240,256,"s",1],["feliz"]:["Sorridente",26,14,0,238,256,"f",0]});
G.SOBR_NOVAS=({["angulada"]:"Angulada",["suave"]:"Suave",["alta"]:"Alta",["curta"]:"Curta",["cheia"]:"Cheia",["unidas"]:"Quase unidas"});
G.sobr_nova=B.def((function(k,c){var cl,par;cl=G._mix(c,"#FFFFFF",0.26);
par=B.def((function(d,fios=""){var sb;sb=G.T("M228 210 Q256 202 284 206",G.L,5.5,0.07);
return (B.add(B.add(sb,d),fios)+("<g transform=\"translate(600 0) scale(-1 1)\">"+B.s(B.add(B.add(sb,d),fios))+"</g>"));
}),["d", "fios"]);
if((B.eq(k,"angulada"))){return par(G.P("M227 209 C240 200 252 192 262 189 L286 202 C276 200 268 197 262 198 C248 201 238 206 227 209Z",c,2.4),G.T("M236 204 L258 193 M264 193 L280 200",cl,1.4,0.42));
}
if((B.eq(k,"suave"))){return par(G.P("M232 206 C246 196 264 195 280 200 C272 204 252 202 232 206Z",c,2.1),G.T("M240 201 Q258 196 274 200",cl,1.2,0.4));
}
if((B.eq(k,"alta"))){return par(G.P("M226 194 C244 176 268 175 285 187 C272 184 250 185 226 194Z",c,2.2),G.T("M236 187 Q256 178 278 184",cl,1.3,0.42));
}
if((B.eq(k,"curta"))){return par(G.P("M240 204 C252 193 268 193 280 201 C268 202 252 202 240 204Z",c,2.2),G.T("M246 199 Q260 194 274 199",cl,1.2,0.4));
}
if((B.eq(k,"cheia"))){return par(G.P("M224 205 C234 186 270 188 287 199 C288 206 284 210 276 208 C258 204 244 204 232 212 C226 213 223 210 224 205Z",c,2.4),G.T("M232 199 Q254 190 278 200",cl,1.5,0.45));
}
if((B.eq(k,"unidas"))){return B.add(par(G.P("M226 206 C246 192 272 193 292 203 L292 209 C272 202 248 203 226 206Z",c,2.4),G.T("M236 201 Q260 194 284 203",cl,1.4,0.42)),G.T("M288 206 q12 2 24 0",c,2.4,0.52));
}
}),["k", "c"]);
G.NARIZ_NOVOS=({["pequeno"]:"Pequeno",["achatado"]:"Achatado",["comprido"]:"Comprido",["botao"]:"Botão",["marcado"]:"Marcado"});
G.nariz_novo=B.def((function(k,pk){return "";
}),["k", "pk"]);
G.BOCA_NOVA=({["meio"]:"Meio sorriso",["largo"]:"Sorriso largo",["aberto"]:"Sorrisão",["cantando"]:"Cantando",["contente"]:"Contente",["concentrado"]:"Concentrado"});
G.boca_nova=B.def((function(k,m,cor,pk){return "";
}),["k", "m", "cor", "pk"]);
G.BARBA_NOVA=({["cavanhaque"]:"Cavanhaque",["van"]:"Cavanhaque e bigode",["ancora"]:"Âncora",["costeletas"]:"Costeletas",["bigode_fino"]:"Bigode fino",["desenhada"]:"Desenhada"});
G.barba_nova=B.def((function(k,c,cl,big){var big_an,big_vd,cs,d,ec,ecb,fade,fill,fillb,gd,gdb,mosc,q_an,q_vd,queixo,sb_labio,vert;;[gd,fill,ec]=B.it(G._bar_grad(c,cl));
sb_labio=G.F("M282 346 Q300 353 318 346 Q300 356 282 346Z",G.L,0.18);
queixo="M266 364 C276 372 290 368 300 370 C310 368 324 372 334 364 C338 396 322 414 300 416 C278 414 262 396 266 364Z";
if((B.eq(k,"cavanhaque"))){mosc="M292 346 Q300 350 308 346 L305 362 H295Z";
return [B.add(B.add(B.add(B.add(B.add(gd,sb_labio),G.F(mosc,fill)),G.P(queixo,fill,2.8)),G.T("M286 380 C288 394 292 402 295 408 M314 380 C312 394 308 402 305 408 M300 376 V410",cl,2.2,0.82)),G.T("M276 384 L282 404 M324 384 L318 404",ec,2.0,0.45)),""];
}
if((B.eq(k,"van"))){q_vd="M270 368 C280 374 292 370 300 372 C308 370 320 374 330 368 C332 398 318 418 300 420 C282 418 268 398 270 368Z";
mosc="M293 348 Q300 352 307 348 L304 366 H296Z";
;[gdb,fillb,ecb]=B.it(G._bar_grad(c,cl));
big_vd=B.add(B.add(gdb,G.P("M300 308 C284 299 260 304 246 322 C264 318 282 325 300 320 C318 325 336 318 354 322 C340 304 316 299 300 308Z",fillb,2.6)),G.T("M294 311 C278 307 264 310 256 317 M306 311 C322 307 336 310 344 317",cl,1.8,0.75));
return [B.add(B.add(B.add(B.add(B.add(gd,sb_labio),G.F(mosc,fill)),G.P(q_vd,fill,2.8)),G.T("M286 382 L290 408 M314 382 L310 408 M300 378 V412",cl,2.1,0.8)),G.T("M278 386 L284 406 M322 386 L316 406",ec,2.0,0.45)),big_vd];
}
if((B.eq(k,"ancora"))){q_an="M244 344 C264 386 286 394 300 394 C314 394 336 386 356 344 C346 384 324 414 300 416 C276 414 254 384 244 344Z";
vert="M292 346 H308 L306 394 H294Z";
;[gdb,fillb,ecb]=B.it(G._bar_grad(c,cl));
big_an=B.add(B.add(gdb,G.P("M300 310 C284 302 268 306 258 319 C272 316 286 320 300 317 C314 320 328 316 342 319 C332 306 316 302 300 310Z",fillb,2.5)),G.T("M292 312 C280 309 270 312 264 316 M308 312 C320 309 330 312 336 316",cl,1.7,0.72));
return [B.add(B.add(B.add(B.add(B.add(gd,sb_labio),G.P(q_an,fill,2.7)),G.P(vert,fill,2.4)),G.T("M282 392 Q300 402 318 392",cl,2.2,0.8)),G.T("M260 372 Q278 394 294 402 M340 372 Q322 394 306 402",ec,2.0,0.42)),big_an];
}
if((B.eq(k,"costeletas"))){cs=B.add(B.add(G.F("M207 244 C207 278 214 310 225 332 L236 326 C228 308 222 282 219 246Z",c,0.24),G.P("M206 240 C206 276 212 312 224 334 L238 326 C230 308 224 282 220 242Z",fill,2.5)),G.T("M214 268 L226 324",cl,1.8,0.65));
return [(B.add(gd,cs)+("<g transform=\"translate(600 0) scale(-1 1)\">"+B.s(cs)+"</g>")),""];
}
if((B.eq(k,"bigode_fino"))){;[gdb,fillb,ecb]=B.it(G._bar_grad(c,cl));
return ["",B.add(B.add(gdb,G.P("M300 312 C286 304 270 308 258 322 C272 318 286 320 300 317 C314 320 328 318 342 322 C330 308 314 304 300 312Z",fillb,2.5)),G.T("M293 313 Q276 310 264 318 M307 313 Q324 310 336 318",cl,1.6,0.72))];
}
if((B.eq(k,"desenhada"))){d="M212 258 C216 340 254 392 300 394 C346 392 384 340 388 258 C380 318 360 346 338 344 C330 312 314 306 300 310 C286 306 270 312 262 344 C240 346 220 318 212 258Z";
fade=G.F("M212 258 C222 308 242 340 262 338 C272 304 288 300 300 305 C312 300 328 304 338 338 C358 340 378 308 388 258 C380 316 360 344 338 342 C330 310 314 305 300 309 C286 305 270 310 262 342 C240 344 220 316 212 258Z",c,0.26);
return [B.add(B.add(B.add(B.add(B.add(gd,sb_labio),fade),G.P(d,fill,2.6)),G.T("M244 352 Q266 372 288 378 M356 352 Q334 372 312 378",cl,2.1,0.78)),G.T("M228 330 Q254 374 294 388 M372 330 Q346 374 306 388",ec,2.2,0.4)),big];
}
}),["k", "c", "cl", "big"]);
G.ATUAIS=({["social"]:"Terno",["terno_slim"]:"Terno slim",["terno_classico"]:"Terno de pastor",["sobretudo"]:"Sobretudo",["jaleco"]:"Jaleco",["camisa"]:"Camisa social",["polo"]:"Polo e calça",["camiseta"]:"Camiseta",["blazer"]:"Blazer e saia",["blusa_saia"]:"Blusa e saia",["vestido_midi"]:"Vestido midi",["vestido_social"]:"Vestido de gala"});
G.ATUAIS_M=["social","terno_slim","terno_classico","sobretudo","jaleco","camisa","polo","camiseta"];
G.ATUAIS_F=["social","terno_slim","sobretudo","jaleco","camisa","polo","camiseta","blazer","blusa_saia","vestido_midi","vestido_social"];
G.CURTA_MANGA=["polo","camiseta"];
G._sapato=B.def((function(cx,lado,cor,bico){var b,esc,gd,gid,s,tenis,topo;G._hn=(G._hn+1);
gid=("sp"+B.s(G._hn));
tenis=(B.in_(B.M.upper(cor),["#F1EEE8","#FFFFFF","#EAE4D7"]));
topo=G._mix(cor,"#FFFFFF",0.22);
esc=G._mix(cor,"#120804",0.35);
gd=("<linearGradient id=\""+B.s(gid)+"\" x1=\"0\" y1=\"0\" x2=\".8\" y2=\"1\"><stop offset=\"0\" stop-color=\""+B.s(topo)+"\"/><stop offset=\".52\" stop-color=\""+B.s(cor)+"\"/><stop offset=\"1\" stop-color=\""+B.s(esc)+"\"/></linearGradient>");
if(B.t(tenis)){b="M-22 18 C-26 26 -42 32 -40 44 C-38 52 -4 54 22 50 C30 46 28 28 22 18Z";
s=B.add(B.add(gd,G.E(0,51,56,9,"#000",0,0.17)),G.P(b,("url(#"+B.s(gid)+")"),2.6));
s=B.add(s,B.add(G.F("M-40 34 C-36 30 -28 29 -23 36 L-39 42Z","#DCE1E7",0.82),G.T("M-34 33 C-30 31 -26 32 -23 35","#FFFFFF",1.4,0.55)));
s=B.add(s,G.P("M-40 42 C-18 48 6 48 25 42 L23 51 C4 56 -32 56 -40 47Z","#FFFFFF",2.3));
s=B.add(s,B.add(G.T("M-37 46 C-16 51 6 51 22 46","#CFD5DF",1.6),G.F("M-38 49 C-16 54 6 54 22 49 L21 52 C4 56 -30 56 -38 49Z","#AAB2BE",0.55)));
s=B.add(s,B.add(G.T("M-22 25 L-13 28 M-25 30 L-16 33 M-28 35 L-19 38","#8E97A4",2.0),G.T("M-18 22 Q-2 26 16 22",esc,1.6,0.45)));
return ("<g transform=\"translate("+B.s(cx)+" 1040) scale("+B.s(lado)+" 1)\">"+B.s(s)+"</g>");
}
s=B.add(B.add(gd,G.E(0,51,56,9,"#000",0,0.17)),G.P(("M-22 18 C-"+B.s((26+bico))+" 26 -"+B.s((40+bico))+" 34 -"+B.s((38+bico))+" 46 C-"+B.s((36+bico))+" 56 4 56 22 52 C32 48 30 28 22 18Z"),("url(#"+B.s(gid)+")"),2.6));
s=B.add(s,B.add(G.F(("M-"+B.s((36+bico))+" 47 C-16 54 6 54 24 48 L22 53 C4 58 -30 58 -"+B.s((36+bico))+" 47Z"),"#000",0.45),G.F("M6 49 h18 v5 h-16Z","#000",0.35)));
s=B.add(s,G.T(("M-"+B.s((34+bico))+" 45 C-14 51 6 51 22 46"),"#9A6F44",1.5,0.6));
s=B.add(s,B.add(B.add(G.T("M-24 31 C-10 27 2 28 12 31","#FFFFFF",2.0,0.36),G.T(("M-"+B.s((30+bico))+" 42 q10 -4 20 -2"),"#FFFFFF",1.8,0.28)),G.T("M-16 20 Q0 25 18 20",G.L,1.6,0.35)));
return ("<g transform=\"translate("+B.s(cx)+" 1040) scale("+B.s(lado)+" 1)\">"+B.s(s)+"</g>");
}),["cx", "lado", "cor", "bico"]);
G._sapatilha=B.def((function(cx,lado,cor){var esc,gd,gid,s,salto,topo;G._hn=(G._hn+1);
gid=("sa"+B.s(G._hn));
salto=(B.eq(B.M.upper(cor),"#B98A34"));
topo=G._mix(cor,"#FFFFFF",0.28);
esc=G._mix(cor,"#120804",0.38);
gd=("<linearGradient id=\""+B.s(gid)+"\" x1=\"0\" y1=\"0\" x2=\".8\" y2=\"1\"><stop offset=\"0\" stop-color=\""+B.s(topo)+"\"/><stop offset=\".55\" stop-color=\""+B.s(cor)+"\"/><stop offset=\"1\" stop-color=\""+B.s(esc)+"\"/></linearGradient>");
s=B.add(gd,G.E(0,50,40,8.5,"#000",0,0.17));
s=B.add(s,G.P("M-16 20 C-18 30 -34 35 -33 45 C-31 54 4 54 17 48 C23 40 18 28 16 20Z",("url(#"+B.s(gid)+")"),2.5));
if(B.t(salto)){s=B.add(s,G.P("M12 46 L16 54 L22 53 L20 43Z",esc,2.1));
}
s=B.add(s,G.F("M-31 45 C-16 51 4 51 16 46 L15 49 C3 53 -26 53 -31 45Z","#000",0.32));
s=B.add(s,B.add(G.T("M-17 31 C-6 38 6 36 16 26","#000",1.8,0.25),G.T("M-26 42 C-14 38 -3 40 8 38","#FFFFFF",2.0,0.42)));
return ("<g transform=\"translate("+B.s(cx)+" 1040) scale("+B.s(lado)+" 1)\">"+B.s(s)+"</g>");
}),["cx", "lado", "cor"]);
G.pes_atuais=B.def((function(k,sexo,cor_calca){var bico,cor;if(((B.eq(sexo,"f")) && (!B.in_(k,["polo","camiseta"])))){cor=((!B.eq(k,"vestido_social"))?"#3A1C14":"#B98A34");
return B.add(G._sapatilha(266,1,cor),G._sapatilha(334,(-1),cor));
}
cor=B.M.get(({["terno_classico"]:"#5A3018",["camiseta"]:"#F1EEE8",["polo"]:"#6B3A1E"}),k,"#201512");
bico=((B.eq(k,"terno_slim"))?8:0);
return B.add(G._sapato(258,1,cor,bico),G._sapato(342,(-1),cor,bico));
}),["k", "sexo", "cor_calca"]);
G.calca=B.def((function(k,c,s){var fim,larg,r;larg=B.M.get(({["terno_slim"]:30,["terno_classico"]:52,["social"]:44,["sobretudo"]:44,["jaleco"]:42,["camisa"]:40,["polo"]:40,["camiseta"]:36}),k,40);
fim=1062;
r=G.P(("M228 632 C262 640 338 640 372 632 C378 720 "+B.s(((342+larg)+2))+" 900 "+B.s((340+larg))+" "+B.s(fim)+" L"+B.s(344)+" "+B.s(fim)+" C336 920 314 800 302 740 L298 740 C286 800 264 920 256 "+B.s(fim)+" L"+B.s((260-larg))+" "+B.s(fim)+" C"+B.s((258-larg))+" 900 222 720 228 632Z"),c,2.9);
r=B.add(r,B.add(G.F(("M232 660 C228 780 "+B.s((264-larg))+" 940 "+B.s((266-larg))+" 1054 L"+B.s((276-larg))+" 1054 C248 920 254 780 262 672Z"),s,0.72),G.F("M300 740 C316 800 334 920 344 1056 L356 1056 C346 920 326 800 300 700Z",s,0.72)));
r=B.add(r,B.add(G.T(("M"+B.s((262-(larg/2)))+" 790 L"+B.s((258-(larg/2)))+" 1030 M"+B.s((338+(larg/2)))+" 790 L"+B.s((342+(larg/2)))+" 1030"),s,2.6,0.78),G.T("M300 660 V736",G.L,2.4,0.85)));
return r;
}),["k", "c", "s"]);
G.saia=B.def((function(c,s,d,longa=1000,roda=60){var r;r=G.P(("M232 624 C270 640 330 640 368 624 C396 720 "+B.s((368+roda))+" 880 "+B.s((372+roda))+" "+B.s(longa)+" C340 "+B.s((longa+22))+" 260 "+B.s((longa+22))+" "+B.s((228-roda))+" "+B.s(longa)+" C"+B.s((232-roda))+" 880 204 720 232 624Z"),c,2.9);
r=B.add(r,G.F(("M244 660 C222 780 "+B.s((236-roda))+" 900 "+B.s((236-roda))+" "+B.s((longa-6))+" L"+B.s((268-roda))+" "+B.s((longa+4))+" C250 900 254 780 270 668Z"),s,0.72));
r=B.add(r,G.T(("M282 670 C270 780 262 900 "+B.s((264-(roda/2)))+" "+B.s((longa+4))+" M322 670 C336 780 340 900 "+B.s((342+(roda/2)))+" "+B.s((longa+4))),d,2.6,0.78));
return r;
}),["c", "s", "d", "longa", "roda"]);
G.pernas_f=B.def((function(pk,y0){var b,l,r,sk,x;b=pk["b"];
sk=pk["s"];
l=pk["l"];
r="";
for(x of B.it([268,332])){r=B.add(r,G.P(("M"+B.s((x-19))+" "+B.s(y0)+" C"+B.s((x-18))+" 1010 "+B.s((x-13))+" 1030 "+B.s((x-13))+" 1062 L"+B.s((x+13))+" 1062 C"+B.s((x+13))+" 1030 "+B.s((x+18))+" 1010 "+B.s((x+19))+" "+B.s(y0)+"Z"),b,2.7));
r=B.add(r,G.F(("M"+B.s((x-17))+" "+B.s((y0+6))+" C"+B.s((x-16))+" 990 "+B.s((x-11))+" 1020 "+B.s((x-11))+" 1058 L"+B.s((x-4))+" 1058 C"+B.s((x-6))+" 1010 "+B.s((x-8))+" 980 "+B.s((x-7))+" "+B.s((y0+6))+"Z"),sk,0.38));
r=B.add(r,B.add(G.T(("M"+B.s((x-6))+" "+B.s((y0+18))+" Q"+B.s(x)+" "+B.s((y0+24))+" "+B.s((x+6))+" "+B.s((y0+18))),sk,2.0,0.42),G.T(("M"+B.s((x+2))+" "+B.s((y0+28))+" V1032"),l,2.4,0.28)));
}
return r;
}),["pk", "y0"]);
G._tronco=B.def((function(sexo,barra=660){if((B.eq(sexo,"f"))){return ("M254 426 C272 454 286 466 300 468 C314 466 328 454 346 426 C370 432 384 450 384 480 C388 524 378 566 368 610 C376 634 380 646 380 "+B.s(barra)+" C330 "+B.s((barra+14))+" 270 "+B.s((barra+14))+" 220 "+B.s(barra)+" C220 646 224 634 232 610 C222 566 212 524 216 480 C216 450 230 432 254 426Z");
}
return ("M252 426 C270 456 286 470 300 472 C314 470 330 456 348 426 C374 432 386 452 386 484 C390 540 382 600 376 "+B.s(barra)+" C330 "+B.s((barra+14))+" 270 "+B.s((barra+14))+" 224 "+B.s(barra)+" C218 600 210 540 214 484 C214 452 226 432 252 426Z");
}),["sexo", "barra"]);
G._tronco_borda=B.def((function(sexo,barra=660){if((B.eq(sexo,"f"))){return ("M346 426 C370 432 384 450 384 480 C388 524 378 566 368 610 C376 634 380 646 380 "+B.s(barra)+" C330 "+B.s((barra+14))+" 270 "+B.s((barra+14))+" 220 "+B.s(barra)+" C220 646 224 634 232 610 C222 566 212 524 216 480 C216 450 230 432 254 426");
}
return ("M348 426 C374 432 386 452 386 484 C390 540 382 600 376 "+B.s(barra)+" C330 "+B.s((barra+14))+" 270 "+B.s((barra+14))+" 224 "+B.s(barra)+" C218 600 210 540 214 484 C214 452 226 432 252 426");
}),["sexo", "barra"]);
G.roupa_atual=B.def((function(k,sexo,pk,cor,cor2,PANO){var X,abre,barra,c,c2,cc,d,d2,fem,fundo_v,lg,longa,m,r,s,s2,saia_,sc,td,terno,tid,y;;[c,s,d]=B.it(B.at(PANO,cor));
;[c2,s2,d2]=B.it(B.at(PANO,cor2));
fem=(B.eq(sexo,"f"));
r="";
terno=(B.in_(k,["social","terno_slim","terno_classico","blazer"]));
saia_=B.and(fem,()=>(B.in_(k,["social","terno_slim","camisa","blazer","blusa_saia"])));
if((B.in_(k,["vestido_midi","vestido_social"]))){longa=((B.eq(k,"vestido_social"))?1030:950);
if((B.eq(k,"vestido_midi"))){r=B.add(r,G.pernas_f(pk,920));
}
r=B.add(r,G.pes_atuais(k,sexo,null));
r=B.add(r,G.saia(c,s,d,longa,((B.eq(k,"vestido_social"))?78:52)));
}else{if(B.t(saia_)){sc=(B.t(terno)?[c,s,d]:[c2,s2,d2]);
r=B.add(r,B.add(B.add(G.pernas_f(pk,920),G.pes_atuais(k,sexo,null)),B.kw(G.saia,[...B.it(sc)],{"longa":955,"roda":(B.t(terno)?18:46)})));
}else{cc=(B.t(terno)?[c,s]:[c2,s2]);
r=B.add(r,B.add(G.pes_atuais(k,sexo,cc[0]),G.calca(k,...B.it(cc))));
}
}
if(B.t(terno)){G._hn=(G._hn+1);
tid=("tr"+B.s(G._hn));
barra=B.at(({["terno_classico"]:752,["terno_slim"]:690,["social"]:722,["blazer"]:700}),k);
td=G._tronco(sexo,barra);
r=B.add(r,B.add(B.add(B.add((("<linearGradient id=\""+B.s(tid)+"\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\".15\"><stop offset=\"0\" stop-color=\"#000\" stop-opacity=\".14\"/><stop offset=\".35\" stop-color=\"#000\" stop-opacity=\"0\"/><stop offset=\".7\" stop-color=\"#FFF\" stop-opacity=\".15\"/><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\".08\"/></linearGradient>")+G.F(td,c)),G.F(td,("url(#"+B.s(tid)+")"))),G.T(G._tronco_borda(sexo,barra),G.L,3.0)),G.F(("M232 470 C216 560 226 640 230 "+B.s((barra-6))+" L248 "+B.s((barra+2))+" C244 600 246 530 252 480Z"),s,0.72)));
fundo_v=((!B.eq(k,"terno_classico"))?590:610);
r=B.add(r,G.P(("M252 444 L300 "+B.s(fundo_v)+" L348 444 C330 464 316 470 300 470 C284 470 270 464 252 444Z"),"#F7F5F0",2.5));
if((B.eq(k,"terno_classico"))){r=B.add(r,G.P(("M262 512 L300 "+B.s(fundo_v)+" L338 512 L346 "+B.s((barra-30))+" L300 "+B.s((barra-6))+" L254 "+B.s((barra-30))+"Z"),s,2.5));
for(y of B.it([636,672,708])){r=B.add(r,G.E(300,y,5.6,5.6,"#D9B25A",2.0));
}
}
if(!B.t(fem)){lg=B.at(({["terno_slim"]:8,["social"]:13,["terno_classico"]:18,["blazer"]:12}),k);
r=B.add(r,G.P(("M"+B.s((300-B.mul(lg,0.7)))+" 470 h"+B.s(B.mul(lg,1.4))+" l-3 14 L"+B.s((300+lg))+" 566 L300 "+B.s((fundo_v-4))+" L"+B.s((300-lg))+" 566 L"+B.s(((300-B.mul(lg,0.7))+3))+" 484Z"),c2,2.4));
}
abre=B.at(({["terno_slim"]:22,["social"]:30,["terno_classico"]:44,["blazer"]:30}),k);
for(m of B.it([1,(-1)])){X=((x)=>(300+B.mul((x-300),m)));
r=B.add(r,G.P(("M"+B.s(X(250))+" 440 L"+B.s(X(300))+" "+B.s((fundo_v+4))+" L"+B.s(X((300-abre)))+" "+B.s((fundo_v-24))+" L"+B.s(X(((300-abre)-18)))+" 530 L"+B.s(X(((300-abre)-4)))+" 520 L"+B.s(X(236))+" 446Z"),c,2.6));
r=B.add(r,G.T(("M"+B.s(X(250))+" 440 L"+B.s(X(((300-abre)-4)))+" 520"),d,2.0,0.78));
}
r=B.add(r,G.T(("M300 "+B.s((fundo_v+4))+" V"+B.s((barra+6))),G.L,2.6));
for(y of B.it(((!B.eq(k,"social"))?[(fundo_v+40)]:[(fundo_v+36),(fundo_v+84)]))){r=B.add(r,B.add(G.E(312,y,6.4,6.4,((!B.eq(cor,"preto"))?"#261812":"#8A8A8A"),2.0),G.E(310,(y-2),1.6,1.6,"#FFFFFF",0,0.55)));
}
r=B.add(r,G.T(("M246 "+B.s((barra-70))+" h36 M318 "+B.s((barra-70))+" h36"),((!B.eq(cor,"preto"))?s:d),3.2));
if((B.in_(k,["terno_classico","social"]))){r=B.add(r,G.P("M330 536 l28 -6 v10 l-10 6 -6 -5 -6 8Z","#F7F5F0",2.2));
}
}
return r;
}),["k", "sexo", "pk", "cor", "cor2", "PANO"]);
G.BIBLICAS_NOVAS=({["pescador"]:"Pescador",["nobre"]:"Nobre",["viajante"]:"Viajante",["nupcial"]:"Festa hebraica",["centuriao"]:"Centurião",["diaconisa"]:"Manto bordado"});
G.ITENS_NOVOS=({["biblia"]:"Bíblia",["tablet"]:"Bíblia digital",["microfone"]:"Microfone",["baqueta"]:"Baquetas",["violao"]:"Violão",["pandeiro"]:"Pandeiro",["flauta"]:"Flauta",["flores"]:"Flores",["calice"]:"Cálice",["pomba"]:"Pomba",["cruz"]:"Cruz",["tocha"]:"Tocha acesa",["ramo_oliveira"]:"Ramo de oliveira",["trombeta"]:"Trombeta de prata",["pao_peixe"]:"Pães e peixes"});
G.POSE_NOVA=({["biblia"]:"abraco",["tablet"]:"abraco",["violao"]:"abraco",["pandeiro"]:"abraco",["microfone"]:"haste",["baqueta"]:"haste",["flauta"]:"haste",["flores"]:"haste",["cruz"]:"haste",["tocha"]:"haste",["ramo_oliveira"]:"haste",["calice"]:"palma",["pomba"]:"palma",["trombeta"]:"palma",["pao_peixe"]:"palma"});
G._ig=B.def((function(a,b,c3="",hor=true){var gid,stops,x2,y2;G._hn=(G._hn+1);
gid=("it"+B.s(G._hn));
;[x2,y2]=B.it((B.t(hor)?["1","0"]:["0","1"]));
stops=(B.t(c3)?("<stop offset=\"0\" stop-color=\""+B.s(a)+"\"/><stop offset=\".52\" stop-color=\""+B.s(b)+"\"/><stop offset=\"1\" stop-color=\""+B.s(c3)+"\"/>"):("<stop offset=\"0\" stop-color=\""+B.s(a)+"\"/><stop offset=\"1\" stop-color=\""+B.s(b)+"\"/>"));
return [("url(#"+B.s(gid)+")"),("<linearGradient id=\""+B.s(gid)+"\" x1=\"0\" y1=\"0\" x2=\""+B.s(x2)+"\" y2=\""+B.s(y2)+"\">"+B.s(stops)+"</linearGradient>")];
}),["a", "b", "c3", "hor"]);
G.item_novo=B.def((function(k,fase=null){var a,ang,c3,chama,d,df,dfc,dfg,dfn,dfp,f2,fl,s,sc,u,uc,ug,un,up,x,y;fl=(((fase!=null))?G.math.sin(B.mul(B.mul(2,G.math.pi),fase)):0);
f2=(((fase!=null))?G.math.cos(B.mul(B.mul(4,G.math.pi),fase)):0);
if((B.eq(k,"biblia"))){;[u,df]=B.it(G._ig("#7E2318","#5A1A12","#3E100A"));
;[ug,dfg]=B.it(G._ig("#FFF0BE","#D9A93C","#9C7220",false));
s=B.add(B.add(B.add(B.add(("<g transform=\"translate(350 562) rotate(8)\">"+df),dfg),G.P("M-60 -92 h112 q10 0 10 10 v168 q0 8 -10 8 h-112Z","#F3E3BC",2.8)),G.T("M54 -84 v164","#C9B282",2)),G.T("M50 -80 v156","#FFFDF4",1.4,0.8));
s=B.add(s,G.P("M-70 -98 h112 q8 0 8 8 v170 q0 8 -8 8 h-112 q-8 0 -8 -8 v-170 q0 -8 8 -8Z",u,3.0));
s=B.add(s,B.add(B.add(G.F("M-76 -92 h14 v172 h-14Z","#3E100A",0.55),G.T("M-60 -96 V86","#8C2418",3.4)),G.T("M-46 -82 h82 v150 h-82z",ug,2.6)));
s=B.add(s,B.add(B.add(G.T("M-5 -56 v62 M-24 -36 h38",ug,8.5),G.P("M10 88 h16 v30 l-8 -8 -8 8Z","#C0392B",2.4)),G.T("M-5 -54 v58 M-22 -36 h34","#FFF6D6",2.2,0.75)));
return (s+"</g>");
}
if((B.eq(k,"tablet"))){;[u,df]=B.it(G._ig("#323846","#20242E","#151820"));
;[up,dfp]=B.it(G._ig("#FFFDF6","#F8EED8"));
s=B.add(("<g transform=\"translate(350 564) rotate(7)\">"+df),dfp);
s=B.add(s,G.P("M-66 -92 h132 q10 0 10 10 v170 q0 10 -10 10 h-132 q-10 0 -10 -10 v-170 q0 -10 10 -10Z",u,3.0));
s=B.add(s,B.add(G.P("M-56 -78 h112 v146 h-112Z",up,2.2),G.T("M0 -76 V66","#C9B89A",2)));
for(y of B.it([(-56),(-40),(-24),(-8),8,24,40])){s=B.add(s,G.T(("M-46 "+B.s(y)+" h36 M10 "+B.s(y)+" h36"),"#8A7860",2.4));
}
s=B.add(s,B.add(B.add(G.T("M28 -60 v16 M22 -54 h12","#B88A30",2.6),G.F("M-54 -76 h36 l-16 142 h-20Z","#FFFFFF",0.16)),G.E(0,78,5,5,"#8D97A4")));
return (s+"</g>");
}
if((B.eq(k,"violao"))){;[u,df]=B.it(G._ig("#E6A254","#C8803A","#86481E"));
;[un,dfn]=B.it(G._ig("#6E3E1F","#4E2912","#34190A"));
s=B.add(("<g transform=\"translate(356 606) rotate(-46) scale(.9)\">"+df),dfn);
s=B.add(s,B.add(G.P("M-12 -250 h24 v200 h-24Z",un,2.9),G.P("M-19 -300 h38 l-4 54 h-30Z","#3A1C0C",2.9)));
for(y of B.it([(-290),(-272),(-256)])){s=B.add(s,B.add(G.E((-24),y,6,5,"#D9B25A",2.2),G.E(24,y,6,5,"#D9B25A",2.2)));
}
s=B.add(s,G.P("M0 -84 C50 -86 66 -52 54 -22 C46 0 54 8 76 30 C102 62 84 128 0 132 C-84 128 -102 62 -76 30 C-54 8 -46 0 -54 -22 C-66 -52 -50 -86 0 -84Z",u,3.2));
s=B.add(s,B.add(G.F("M-70 40 C-90 70 -70 118 -10 126 C-52 104 -66 76 -70 40Z","#7C411A",0.72),G.F("M36 -60 C50 -40 48 -14 68 38 C56 12 40 -20 36 -60Z","#FFE0B2",0.48)));
s=B.add(s,B.add(B.add(G.E(0,8,31,31,"#E9BC4A",2.4),G.E(0,8,25,25,"#2D160A",2.8)),G.P("M-30 72 h60 v14 h-60Z","#3A1C0C",2.4)));
s=B.add(s,G.T("M-7 -290 V74 M0 -290 V74 M7 -290 V74","#FFF4CC",1.6));
return (s+"</g>");
}
if((B.eq(k,"pandeiro"))){;[u,df]=B.it(G._ig("#C67638","#A45B26","#7A3E16"));
;[up,dfp]=B.it(G._ig("#FFF7E2","#EFE0BC","#D8C398",false));
s=B.add(B.add(B.add(B.add(df,dfp),G.E(348,558,86,86,u,3.2)),G.E(348,558,66,66,up,2.8)),G.F("M300 520 C318 500 352 494 378 502 C346 506 318 522 304 548Z","#FFFFFF",0.75));
for(a of B.it(B.range(0,360,45))){x=(348+B.mul(76,G.math.cos(G.math.radians(a))));
y=(558+B.mul(76,G.math.sin(G.math.radians(a))));
s=B.add(s,(B.add((("<g transform=\"rotate("+B.s((a+90))+" "+B.f(x,".1f")+" "+B.f(y,".1f")+")\">")+G.E(x,y,15,6,"#D4A438",2.2)),G.E(x,(y+2),13,4,"#FFE28A",1.5))+"</g>"));
}
return s;
}
if((B.eq(k,"microfone"))){;[u,df]=B.it(G._ig("#3A404D","#22252D","#14161B"));
;[uc,dfc]=B.it(G._ig("#E4EBF2","#B9C2CD","#7D8794"));
s=B.add(B.add(B.add(B.add(df,dfc),G.P("M477 492 h24 l-4 138 q-8 10 -16 0Z",u,2.8)),G.F("M482 498 h6 l-1 124 h-4Z","#6C7384",0.7)),G.E(489,544,4,4,"#38D399"));
s=B.add(s,B.add(G.P("M473 480 h32 v15 h-32Z",uc,2.5),G.E(489,452,30,32,uc,3.0)));
s=B.add(s,B.add(B.add(G.T("M466 438 h46 M462 452 h54 M468 466 h42 M478 424 v54 M500 424 v54","#6E7987",2.2),G.T("M472 478 h34","#D9A93C",3.2)),G.E(478,440,6,9,"#FFFFFF",0,0.65)));
return s;
}
if((B.eq(k,"baqueta"))){s="<g transform=\"translate(489 558)\">";
for(ang of B.it([(-8),16])){s=(s+("<g transform=\"rotate("+B.s(ang)+")\">"));
s=B.add(s,B.add(B.add(G.T("M0 78 L0 -174",G.L,11.5),G.T("M0 76 L0 -172","#D8A966",6.8)),G.T("M-1.5 70 L-1.5 -166","#F6DDB0",2.2)));
s=B.add(s,(B.add(G.E(0,(-182),7.5,11,"#E8BE78",2.6),G.E((-2),(-185),2.2,4,"#FFF5DC",0,0.75))+"</g>"));
}
return (s+"</g>");
}
if((B.eq(k,"flauta"))){;[u,df]=B.it(G._ig("#D4914E","#B47338","#7E4C1E"));
;[ug,dfg]=B.it(G._ig("#FFF0A8","#E9BC4A","#B38222"));
s=B.add(B.add(B.add(B.add(B.add(df,dfg),G.P("M478 336 h22 v364 h-22Z",u,2.8)),G.F("M481 342 h5 v352 h-5Z","#F6C284",0.45)),G.P("M474 332 h30 v20 h-30Z",ug,2.6)),G.P("M474 682 h30 v20 h-30Z",ug,2.6));
for(y of B.it([386,416,446,476,646])){s=B.add(s,B.add(G.E(489,y,5.5,6.5,"#3A1C0C"),G.E(488,(y-1.5),1.8,2,"#9E6840",0,0.45)));
}
return s;
}
if((B.eq(k,"flores"))){;[u,df]=B.it(G._ig("#E0B078","#C89864","#986D42"));
s=B.add(df,G.P("M462 630 L516 630 L504 680 L474 680Z",u,2.6));
for(d of B.it(["M489 640 C486 560 456 500 444 456","M489 640 V420","M489 640 C494 560 524 500 536 462"])){s=B.add(s,B.add(G.T(d,G.L,9.5),G.T(d,"#4E7A30",5)));
}
s=B.add(s,B.add(G.E(462,500,22,9,"#6F9E40",2.5),G.E(520,510,22,9,"#6F9E40",2.5)));
for([x,y,c3] of B.it([[444,450,"#F2879B"],[536,456,"#FFD34E"],[489,414,"#E8607A"],[470,478,"#FFFFFF"]])){for(a of B.it(B.range(0,360,72))){s=B.add(s,((("<g transform=\"rotate("+B.s(a)+" "+B.s(x)+" "+B.s(y)+")\">")+G.E(x,(y-15),10,15,c3,2.2))+"</g>"));
}
s=B.add(s,B.add(G.E(x,y,8,8,"#F5A623",2.2),G.E((x-2),(y-2),2.5,2.5,"#FFF3B0",0,0.8)));
}
return s;
}
if((B.eq(k,"cruz"))){;[ug,dfg]=B.it(G._ig("#FFF2B8","#E0B248","#9E721E"));
s=B.add(B.add(dfg,G.T("M489 720 V356 M442 420 H536",G.L,23)),G.T("M489 718 V358 M444 420 H534",ug,17));
s=B.add(s,B.add(B.add(G.T("M484 710 V364 M448 415 H528","#FFF8D6",3.6,0.85),G.E(489,420,9,9,"#B3202A",2.4)),G.E(486,417,3,3,"#FF9AA2",0,0.75)));
return s;
}
if((B.eq(k,"tocha"))){sc=(((fase!=null))?(1+B.mul(0.07,f2)):1);
;[uc,dfc]=B.it(G._ig("#A9703C","#825226","#543314"));
chama=B.add(B.add(B.add(G.E(489,336,B.mul(46,sc),B.mul(64,sc),"#FFD76A",0,(0.24+B.mul(0.04,f2))),G.E(489,340,B.mul(30,sc),B.mul(42,sc),"#FFA43A",0,(0.36+B.mul(0.05,f2)))),G.P(("M"+B.f((489+B.mul(fl,5)),".1f")+" "+B.f((278-B.mul(f2,4)),".1f")+" C514 316 522 346 508 370 C500 384 478 384 470 370 C456 346 468 314 "+B.f((489+B.mul(fl,5)),".1f")+" "+B.f((278-B.mul(f2,4)),".1f")+"Z"),"#F27A24",2.6)),G.F(("M"+B.f((489+B.mul(fl,3)),".1f")+" "+B.f((310-B.mul(f2,3)),".1f")+" C504 334 504 358 494 372 C486 380 480 372 478 360 C476 344 484 328 "+B.f((489+B.mul(fl,3)),".1f")+" "+B.f((310-B.mul(f2,3)),".1f")+"Z"),"#FFE9A0"));
s=B.add(B.add(B.add(B.add(dfc,chama),G.P("M462 372 H516 L502 420 H476Z",uc,2.9)),G.T("M464 374 H514","#E9BC4A",6.5)),G.P("M477 420 H501 L497 654 H481Z",uc,2.9));
return s;
}
if((B.eq(k,"ramo_oliveira"))){d="M489 656 C489 560 476 460 452 374";
s=B.add(G.T(d,G.L,9.5),G.T(d,"#6E4C24",5));
for([x,y,a] of B.it([[482,530,(-48)],[496,506,46],[474,474,(-44)],[490,448,46],[464,418,(-42)],[480,394,42],[454,372,(-12)]])){s=B.add(s,(B.add((("<g transform=\"rotate("+B.s(a)+" "+B.s(x)+" "+B.s(y)+")\">")+G.E(x,y,22,8,"#7DA440",2.2)),G.T(("M"+B.s((x-16))+" "+B.s(y)+" H"+B.s((x+16))),"#4E6E22",1.8))+"</g>"));
}
return B.add(B.add(s,G.E(488,480,6,8,"#2E3B16",2)),G.E(464,438,6,8,"#2E3B16",2));
}
if((B.eq(k,"calice"))){;[ug,dfg]=B.it(G._ig("#FFF0A8","#E9BC4A","#A97B20"));
s=B.add(dfg,G.P("M58 470 h82 c0 40 -18 58 -32 60 l0 22 c14 4 22 10 24 18 h-66 c2 -8 10 -14 24 -18 l0 -22 c-14 -2 -32 -20 -32 -60Z",ug,3.0));
return B.add(B.add(B.add(B.add(B.add(s,G.E(99,470,41,9,"#7A1F2A",2.8)),G.F("M68 484 c2 22 10 34 20 40 c-4 -14 -6 -26 -4 -40Z","#FFF5C8",0.85)),G.E(99,540,9,6,"#D4A438",2.2)),G.E(99,500,8,10,"#B3202A",2.2)),G.E(96,497,2.4,3,"#FF9AA2",0,0.8));
}
if((B.eq(k,"pomba"))){;[up,dfp]=B.it(G._ig("#FFFFFF","#F7F4EC","#DFDAD0",false));
s=B.add(dfp,G.P("M50 548 C40 520 60 500 80 506 C78 484 92 470 110 474 C130 478 132 500 124 510 C150 508 170 516 188 504 C186 530 170 540 152 540 C148 566 116 578 88 572 C68 570 54 562 50 548Z",up,2.8));
s=B.add(s,B.add(G.P("M92 520 C110 486 144 466 176 470 C170 490 160 494 152 494 C162 500 160 508 150 510 C154 520 144 528 118 538 C104 540 94 532 92 520Z","#FFFFFF",2.6),G.T("M112 520 C128 508 140 498 160 488","#C9C5BF",2.6)));
return B.add(B.add(B.add(B.add(B.add(B.add(s,G.E(100,492,4.5,5,"#2A1A14")),G.E(98.5,490.5,1.4,1.4,"#FFFFFF",0,0.9)),G.P("M81 498 L62 504 L82 512Z","#F5A623",2.4)),G.T("M56 508 C40 520 30 540 34 556","#5E7A2A",3.6)),G.E(34,540,9,5,"#8DB544",2)),G.E(44,558,9,5,"#8DB544",2));
}
if((B.eq(k,"trombeta"))){;[ug,dfg]=B.it(G._ig("#FFF2B2","#E9BC4A","#AD7D20"));
s=B.add(dfg,G.P("M124 574 L48 470 L18 432 C38 408 66 400 84 422 L62 464 L132 568Z",ug,2.8));
s=B.add(s,B.add(B.add(G.E(50,426,27,12,"#8C5E14",2.5),G.T("M54 464 L124 564","#FFF8D0",3.2,0.9)),G.P("M76 508 h28 v15 h-28Z","#B88628",2.2)));
return B.add(s,G.E(129,572,8,10,"#D9A438",2.5));
}
if((B.eq(k,"pao_peixe"))){;[uc,dfc]=B.it(G._ig("#D4A462","#B88A4A","#88602C"));
;[up,dfp]=B.it(G._ig("#F6C278","#D8964A","#9E6424",false));
s=B.add(B.add(dfc,dfp),G.P("M30 556 H154 C146 584 122 592 92 592 C62 592 38 584 30 556Z",uc,2.8));
s=B.add(s,B.add(G.E(74,538,30,19,up,2.6),G.T("M62 530 q8 -6 16 0 M70 542 q10 -4 16 4","#F6CE8A",3)));
s=B.add(s,B.add(B.add(G.P("M92 534 C108 520 132 520 144 534 L156 524 V544 L144 534 C132 548 108 548 92 534Z","#7E98AE",2.5),G.E(102,531,2.8,2.8,G.L)),G.T("M108 532 q10 -6 22 0","#D8E4EE",1.6,0.8)));
return s;
}
return "";
}),["k", "fase"]);
G.FUNDOS_NOVOS=({["igreja"]:"Igreja",["pulpito"]:"Púlpito",["louvor"]:"Palco de louvor",["gabinete"]:"Gabinete",["sala_ebd"]:"Sala de EBD",["jerusalem"]:"Jerusalém",["jordao"]:"Rio Jordão",["galileia"]:"Mar da Galileia",["campo"]:"Campo ao entardecer",["ceu"]:"Céu",["vinho"]:"Vinho",["azul"]:"Azul"});
G._grad=B.def((function(i,a,b){return ("<linearGradient id=\""+B.s(i)+"\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\""+B.s(a)+"\"/><stop offset=\"1\" stop-color=\""+B.s(b)+"\"/></linearGradient>");
}),["i", "a", "b"]);
G._r=B.def((function(x,y,w,h,f,o=1,rx=0){return ("<rect x=\""+B.s(x)+"\" y=\""+B.s(y)+"\" width=\""+B.s(w)+"\" height=\""+B.s(h)+"\" rx=\""+B.s(rx)+"\" fill=\""+B.s(f)+"\" opacity=\""+B.s(o)+"\"/>");
}),["x", "y", "w", "h", "f", "o", "rx"]);
G._chao=B.def((function(c){return G._r((-200),1010,1000,300,c);
}),["c"]);
G.fundo_novo=B.def((function(k){var c3,ceu,cx,cy,dx,dy,h,i,rx,ry,s,w,x,y,z;ceu=B.at(({["igreja"]:["#F6E7C4","#E3C58E"],["pulpito"]:["#5E140E","#2E0806"],["louvor"]:["#120A2E","#3B1D63"],["gabinete"]:["#7A5234","#5A3A24"],["sala_ebd"]:["#EFE2C6","#D9C398"],["jerusalem"]:["#5B8FC4","#F7D9A0"],["jordao"]:["#6FB0D8","#E2F0E0"],["galileia"]:["#3F7AA6","#F6CE8E"],["campo"]:["#6B3F7A","#F7A650"],["ceu"]:["#4C93D6","#D8EEFC"],["vinho"]:["#8E2016","#3E0906"],["azul"]:["#2F5C9A","#152A4E"]}),k);
s=B.add(G._grad(("f"+k),...B.it(ceu)),G._r((-200),(-150),1000,1500,("url(#f"+B.s(k)+")")));
s=(s+("<radialGradient id=\"fn"+B.s(k)+"\" cx=\".5\" cy=\".36\" r=\".66\"><stop offset=\"0\" stop-color=\"#FFF\" stop-opacity=\".16\"/><stop offset=\".6\" stop-color=\"#FFF\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\".18\"/></radialGradient>"));
if((B.eq(k,"igreja"))){for(x of B.it([30,450])){s=B.add(s,G.F(("M"+B.s((x+60))+" 310 L"+B.s((x-30))+" 1010 H"+B.s((x+210))+"Z"),"#FFF4CC",0.16));
s=B.add(s,G.P(("M"+B.s(x)+" 720 V330 Q"+B.s((x+60))+" 220 "+B.s((x+120))+" 330 V720Z"),"#A8D4F0",3.0));
s=B.add(s,G.F(("M"+B.s((x+8))+" 340 Q"+B.s((x+60))+" 240 "+B.s((x+112))+" 340 V420 H"+B.s((x+8))+"Z"),"#F7D97E",0.48));
s=B.add(s,B.add(B.add(B.add(G._r((x+6),422,52,136,"#5E9CE0",0.34),G._r((x+62),422,52,136,"#E07860",0.3)),G._r((x+6),562,52,152,"#E8B84E",0.3)),G._r((x+62),562,52,152,"#5FA67A",0.3)));
s=B.add(s,G.T(("M"+B.s((x+60))+" 270 V720 M"+B.s(x)+" 420 h120 M"+B.s(x)+" 560 h120"),"#7A5A34",5));
}
s=B.add(s,B.add(B.add(B.add(B.add(G._r(80,70,18,120,"#8A6231"),G._r(48,100,82,18,"#8A6231")),G._r(83,74,6,112,"#D4AA68",0.55)),G._chao("#8A5A30")),G.T("M-100 1060 h800 M-100 1110 h800 M60 1010 L-20 1160 M220 1010 L170 1160 M380 1010 L430 1160 M540 1010 L620 1160","#6E4522",3.5,0.72)));
}
if((B.eq(k,"pulpito"))){for(x of B.it(B.range((-60),700,90))){s=B.add(s,B.add(G.F(("M"+B.s(x)+" -100 C"+B.s((x+40))+" 300 "+B.s((x-10))+" 700 "+B.s((x+30))+" 1010 L"+B.s((x+70))+" 1010 C"+B.s((x+40))+" 600 "+B.s((x+80))+" 300 "+B.s((x+45))+" -100Z"),"#7F170F",0.82),G.F(("M"+B.s((x+18))+" -100 C"+B.s((x+46))+" 300 "+B.s((x+16))+" 700 "+B.s((x+44))+" 1010 L"+B.s((x+56))+" 1010 C"+B.s((x+32))+" 600 "+B.s((x+60))+" 300 "+B.s((x+32))+" -100Z"),"#B83428",0.28)));
}
s=B.add(s,B.add(B.add(B.add(B.add(G._chao("#4A2614"),G.P("M420 760 h160 l-18 340 h-124Z","#8A5A30",3.0)),G.P("M408 736 h184 v30 h-184Z","#A9702C",3.0)),G.T("M500 800 v120 M466 836 h68","#EBD49A",9.5)),G._r(414,740,172,5,"#E0B06A",0.4)));
s=B.add(s,B.add(G.P("M456 716 Q500 726 544 716 L548 736 Q500 744 452 736Z","#5A1A12",2.5),G.P("M462 714 Q481 720 500 715 Q519 720 538 714 L540 731 Q500 738 460 731Z","#FAF2DE",2.0)));
}
if((B.eq(k,"louvor"))){for([x,c3] of B.it([[40,"#7C4DFF"],[300,"#FFC857"],[560,"#2EC4B6"]])){s=B.add(s,B.add(G.F(("M"+B.s(x)+" -150 L"+B.s((x-170))+" 1010 H"+B.s((x+170))+"Z"),c3,0.24),G.E(x,0,24,24,c3,0,0.9)));
}
for([x,y] of B.it([[60,300],[120,160],[500,220],[540,420],[420,90],[180,520],[470,600]])){s=B.add(s,G.E(x,y,5,5,"#FFF4CC",0,0.82));
}
s=B.add(s,B.add(B.add(B.add(B.add(B.add(G._chao("#1C1230"),G.T("M-100 1014 h800","#C29B52",7)),G._r(30,780,100,240,"#14101F",1,10)),G.E(80,850,32,32,"#3A3350")),G.E(80,950,42,42,"#3A3350")),G.E(80,950,18,18,"#241F32")));
}
if((B.eq(k,"gabinete"))){for(y of B.it([120,330,540,750])){s=B.add(s,B.add(G._r((-100),(y+160),800,18,"#3A2414"),G._r((-100),(y+160),800,4,"#6B4226",0.65)));
x=(-40);
for([i,c3] of B.it(B.enumerate(B.mul(["#7F170F","#2F4A7A","#4B5C29","#C9A04A","#5E3478","#8A4A2C"],4)))){w=(26+B.mod(B.mul(i,7),16));
h=(110+B.mod(B.mul(i,29),48));
s=B.add(s,B.add(B.add(B.add(G._r(x,((y+160)-h),w,h,c3,1,3),G._r((x+3),((y+162)-h),4,(h-4),"#FFFFFF",0.16)),G._r((x+4),((y+170)-h),(w-8),6,"#EBD49A",0.75)),G._r((x+4),(y+146),(w-8),4,"#EBD49A",0.5)));
x=B.add(x,(w+6));
if(((x>650))){break;
}
}
}
s=B.add(s,B.add(G._chao("#6B4226"),G.T("M-100 1060 h800","#4E2F1A",4,0.65)));
}
if((B.eq(k,"sala_ebd"))){s=B.add(s,G.F("M-40 -100 L180 -100 L420 1010 L110 1010Z","#FFF9DF",0.14));
s=B.add(s,(G._r(20,160,560,340,"#214A34",1,12)+("<rect x=\"20\" y=\"160\" width=\"560\" height=\"340\" rx=\"12\" fill=\"none\" stroke=\"#8A5A2B\" stroke-width=\"14\"/>")));
s=B.add(s,B.add(B.add(G._r(28,494,544,18,"#6E4522",1,4),G._r(44,484,42,12,"#F6F4EE",1,3)),G._r(104,480,58,16,"#3B2616",1,3)));
s=B.add(s,B.add(B.add(G.T("M52 220 h140 M52 252 h110 M410 220 h130 M410 252 h96","#E6F2E8",4.5,0.68),G._chao("#A97C4E")),G.T("M-100 1054 h800 M-100 1106 h800 M70 1010 L10 1160 M280 1010 L260 1160 M490 1010 L540 1160","#845E36",3.5,0.7)));
}
if((B.eq(k,"jerusalem"))){s=B.add(s,B.add(G.E(470,160,64,64,"#FFF4C4",0,0.34),G.E(470,160,48,48,"#FFF0B0")));
for([x,y,w,h] of B.it([[(-60),640,130,380],[60,700,90,320],[400,660,100,360],[490,580,150,440],[140,760,80,260],[340,750,80,260]])){s=B.add(s,B.add(B.add(B.add(G._r(x,y,w,h,"#D8B87A"),G._r((x+4),y,10,h,"#EFE0B8",0.28)),B.M.join("",(()=>{const __r=[];for(const i of B.it(B.range(B.int(Math.floor(w/26))))){__r.push(G._r(B.add(x,B.mul(i,26)),(y-18),16,20,"#D8B87A"));}return __r;})())),G._r((B.add(x,(w/2))-12),(y+50),24,44,"#7A5A34",1,12)));
}
s=B.add(s,B.add(B.add(B.add(G.P("M200 760 q40-90 100-90 q60 0 100 90Z","#E9BC4A",2.8),G.F("M216 756 q34-70 74-76 q-26 24 -36 76Z","#FFF5BE",0.42)),G._r(196,760,208,260,"#E4C68C")),G._chao("#C9A064")));
}
if((B.eq(k,"jordao"))){s=B.add(s,B.add(G.F("M-100 640 C60 520 180 660 320 590 C440 540 560 600 700 540 V1010 H-100Z","#7FA862"),G.F("M-100 800 C100 750 260 830 420 790 C540 760 620 800 700 780 V1010 H-100Z","#2F8FBF")));
s=B.add(s,B.add(G.T("M20 850 h90 M180 900 h70 M430 860 h100 M330 960 h80 M60 970 h60","#CDEFFB",6,0.65),G._chao("#C9A36A")));
for([x,y] of B.it([[40,800],[560,790],[590,810],[10,815]])){s=B.add(s,B.add(G.T(("M"+B.s(x)+" "+B.s(y)+" q-8-70 4-130"),"#4E7A30",6.5),G.E((x+4),(y-136),8,26,"#8A5A30")));
}
}
if((B.eq(k,"galileia"))){s=B.add(s,B.add(G.E(300,590,110,110,"#FFE4A0",0,0.45),G.F("M-100 660 C80 560 220 620 360 590 C480 560 590 610 700 570 V780 H-100Z","#5E7F54")));
s=B.add(s,B.add(G._r((-100),760,800,260,"#2B78A6"),G.T("M40 820 h110 M410 850 h130 M180 920 h150 M60 960 h90","#BCE8FA",4.5,0.58)));
s=B.add(s,B.add(B.add(B.add(G.P("M430 740 H540 L522 770 H448Z","#7A4A22",2.6),G.T("M485 740 V680","#7A4A22",3.8)),G.P("M485 684 L526 734 H485Z","#F4EFE4",2.2)),G._chao("#C49C64")));
}
if((B.eq(k,"campo"))){s=B.add(s,B.add(B.add(B.add(G.E(300,560,150,150,"#FFE09C",0,0.35),G.E(300,560,108,108,"#FFD58A",0,0.85)),G.F("M-100 760 C80 640 220 760 360 700 C500 640 620 720 700 680 V1010 H-100Z","#8A6A2C")),G._chao("#B58A3A")));
for(x of B.it(B.range((-40),660,38))){s=B.add(s,B.add(G.T(("M"+B.s(x)+" 1012 q6-50 "+B.s(B.mul(Math.pow((-1),Math.floor(x/38)),12))+"-92"),"#E9BC4A",4),G.E(B.add(x,B.mul(Math.pow((-1),Math.floor(x/38)),12)),915,6,16,"#F6D77A")));
}
}
if((B.eq(k,"ceu"))){for([cx,cy,z] of B.it([[110,196,1.1],[490,320,1.0],[80,710,0.95],[520,760,1.05]])){for([dx,dy,rx,ry] of B.it([[(-42),10,46,30],[0,(-6),60,40],[44,12,42,28],[0,14,76,26]])){s=B.add(s,G.E(B.add(cx,B.mul(dx,z)),B.add(cy,B.mul(dy,z)),B.mul(rx,z),B.mul(ry,z),"#FFFFFF",0,0.9));
}
}
s=B.add(s,B.add(G.E(150,1100,260,90,"#FFFFFF"),G.E(440,1110,260,100,"#FFFFFF")));
}
if((B.in_(k,["vinho","azul"]))){s=B.add(s,(B.add(G.E(300,520,300,420,"#FFFFFF",0,0.09),G.E(300,520,200,280,"#FFFFFF",0,0.08))+("<rect x=\"34\" y=\"40\" width=\"532\" height=\"1060\" rx=\"40\" fill=\"none\" stroke=\"#C29B52\" stroke-width=\"4.5\" opacity=\".72\"/>")));
}
s=B.add(s,G._r((-200),(-150),1000,1500,("url(#fn"+B.s(k)+")")));
return s;
}),["k"]);
G.EFEITOS=({[""]:"Nenhum",["brilho"]:"Brilhos",["notas"]:"Notas musicais",["pomba"]:"Pomba",["luz"]:"Luz do céu",["petalas"]:"Pétalas",["coracoes"]:"Corações",["fogo"]:"Línguas de fogo"});
G.MOVIMENTOS=({["aceno"]:"Tchau",["bencao"]:"Bênção",["louvor"]:"Em louvor",["oracao"]:"Em oração",["coracao_mao"]:"Mão no coração",["alegria"]:"Alegria",["atras"]:"Mãos para trás"});
G.efeito_atras=B.def((function(k){if((B.eq(k,"luz"))){return B.add(B.M.join("",(()=>{const __r=[];for(const x of B.it([60,180,300,420,540])){__r.push(G.F(("M300 -60 L"+B.s((x-52))+" 660 L"+B.s((x+52))+" 660Z"),"#FFF2B0",0.26));}return __r;})()),G.E(300,230,210,210,"#FFF6C8",0,0.44));
}
return "";
}),["k"]);
G.efeito=B.def((function(k,fase=null){var ang,c3,dx,dy,i,r,rr,s,sc,sk,t2,x,xx,y,yy,z;s="";
t2=(((fase!=null))?B.mul(B.mul(2,G.math.pi),fase):0);
if((B.eq(k,"brilho"))){for([i,[x,y,r]] of B.it(B.enumerate([[70,170,28],[530,240,34],[90,420,18],[520,520,22],[160,80,16],[470,90,24],[60,760,24],[545,820,18]]))){dx=(((fase!=null))?B.mul(4,G.math.sin(B.add(t2,B.mul(i,1.1)))):0);
dy=(((fase!=null))?B.mul((-6),G.math.cos(B.add(t2,B.mul(i,1.3)))):0);
sc=(((fase!=null))?(0.85+B.mul(0.25,B.abs(G.math.sin(B.add(t2,B.mul(i,0.9)))))):1);
rr=B.mul(r,sc);
;[xx,yy]=B.it([B.add(x,dx),B.add(y,dy)]);
s=B.add(s,B.add(B.add(G.E(xx,yy,B.mul(rr,1.1),B.mul(rr,1.1),"#FFE780",0,0.26),G.F(("M"+B.f(xx,".1f")+" "+B.f((yy-rr),".1f")+" Q"+B.f(B.add(xx,B.mul(rr,0.18)),".1f")+" "+B.f((yy-B.mul(rr,0.18)),".1f")+" "+B.f(B.add(xx,rr),".1f")+" "+B.f(yy,".1f")+" Q"+B.f(B.add(xx,B.mul(rr,0.18)),".1f")+" "+B.f(B.add(yy,B.mul(rr,0.18)),".1f")+" "+B.f(xx,".1f")+" "+B.f(B.add(yy,rr),".1f")+" Q"+B.f((xx-B.mul(rr,0.18)),".1f")+" "+B.f(B.add(yy,B.mul(rr,0.18)),".1f")+" "+B.f((xx-rr),".1f")+" "+B.f(yy,".1f")+" Q"+B.f((xx-B.mul(rr,0.18)),".1f")+" "+B.f((yy-B.mul(rr,0.18)),".1f")+" "+B.f(xx,".1f")+" "+B.f((yy-rr),".1f")+"Z"),"#FFE88A",0.94)),G.E(xx,yy,B.mul(rr,0.2),B.mul(rr,0.2),"#FFFFFF")));
}
}
if((B.eq(k,"notas"))){for([i,[x,y,c3]] of B.it(B.enumerate([[80,200,"#7F170F"],[500,150,"#2F4A7A"],[540,380,"#5E3478"],[60,390,"#2F6B45"],[130,90,"#C4762C"]]))){dx=(((fase!=null))?B.mul(6,G.math.sin(B.add(t2,B.mul(i,1.2)))):0);
dy=(((fase!=null))?B.mul((-10),G.math.cos(B.add(t2,B.mul(i,0.9)))):0);
ang=(((fase!=null))?B.mul(7,G.math.sin(B.add(t2,i))):0);
s=B.add(s,(B.add(B.add(B.add((("<g transform=\"translate("+B.f(dx,".1f")+" "+B.f(dy,".1f")+") rotate("+B.f(ang,".1f")+" "+B.s(x)+" "+B.s((y+30))+")\">")+G.E(x,(y+52),16,12,c3,2.6)),G.E((x-5),(y+49),4,3,"#FFFFFF",0,0.45)),G.T(("M"+B.s((x+14))+" "+B.s((y+50))+" V"+B.s(y)+" q24 8 24 32"),G.L,7.2)),G.T(("M"+B.s((x+14))+" "+B.s((y+50))+" V"+B.s(y)+" q24 8 24 32"),c3,4.2))+"</g>"));
}
}
if((B.eq(k,"pomba"))){dy=(((fase!=null))?B.mul((-9),G.math.sin(t2)):0);
dx=(((fase!=null))?B.mul(5,G.math.cos(t2)):0);
s=B.add(s,((("<g transform=\"translate("+B.f((390+dx),".1f")+" "+B.f(B.add((-440),dy),".1f")+") scale(1.05)\">")+G.item_novo("pomba"))+"</g>"));
}
if((B.eq(k,"petalas"))){for([i,[x,y]] of B.it(B.enumerate([[70,120],[150,230],[520,160],[470,300],[60,520],[540,590],[90,840],[520,900],[120,60],[440,70]]))){dx=(((fase!=null))?B.mul(9,G.math.sin(B.add(t2,B.mul(i,0.8)))):0);
dy=(((fase!=null))?B.mul(7,G.math.cos(B.add(t2,B.mul(i,1.1)))):0);
ang=B.add(B.mul(i,47),(((fase!=null))?B.mul(18,G.math.sin(B.add(t2,i))):0));
s=B.add(s,(B.add((("<g transform=\"rotate("+B.f(ang,".1f")+" "+B.f(B.add(x,dx),".1f")+" "+B.f(B.add(y,dy),".1f")+")\">")+G.E(B.add(x,dx),B.add(y,dy),10,18,B.at(["#F2879B","#FFC0CB","#E8607A"],B.mod(i,3)),1.8,0.9)),G.E((B.add(x,dx)-3),(B.add(y,dy)-5),3,6,"#FFFFFF",0,0.4))+"</g>"));
}
}
if((B.eq(k,"coracoes"))){for([i,[x,y,z]] of B.it(B.enumerate([[80,190,1.3],[510,160,1.6],[540,390,1],[70,420,0.9],[150,80,0.8]]))){dy=(((fase!=null))?B.mul((-9),G.math.sin(B.add(t2,B.mul(i,0.9)))):0);
sc=B.mul(z,(((fase!=null))?(1+B.mul(0.06,G.math.cos(B.add(t2,i)))):1));
s=B.add(s,(B.add((("<g transform=\"translate("+B.s(x)+" "+B.f(B.add(y,dy),".1f")+") scale("+B.f(sc,".3f")+")\">")+G.P("M0 30 C-34 8 -32 -22 -14 -22 C-6 -22 -1 -16 0 -10 C1 -16 6 -22 14 -22 C32 -22 34 8 0 30Z","#D9364A",2.6)),G.E((-10),(-8),4.5,3.2,"#FFFFFF",0,0.55))+"</g>"));
}
}
if((B.eq(k,"fogo"))){for([i,[x,y,z]] of B.it(B.enumerate([[300,34,1.3],[150,120,0.9],[450,120,0.9],[90,260,0.7],[510,260,0.7]]))){dy=(((fase!=null))?B.mul((-6),G.math.sin(B.add(t2,B.mul(i,1.2)))):0);
sk=(((fase!=null))?B.mul(6,G.math.sin(B.add(t2,B.mul(i,1.7)))):0);
sc=B.mul(z,(((fase!=null))?(1+B.mul(0.07,G.math.cos(B.add(B.mul(2,t2),i)))):1));
s=B.add(s,(B.add(B.add((("<g transform=\"translate("+B.s(x)+" "+B.f(B.add(y,dy),".1f")+") skewX("+B.f(sk,".1f")+") scale("+B.f(sc,".3f")+")\">")+G.E(0,6,34,38,"#FFA63A",0,0.24)),G.P("M0 -40 C14 -12 30 0 22 22 C14 42 -16 42 -22 22 C-28 2 -8 -12 0 -40Z","#F28A24",2.2)),G.F("M0 -10 C10 8 14 18 6 28 C-4 34 -12 24 -8 14 C-4 6 0 2 0 -10Z","#FFEFA6"))+"</g>"));
}
}
return s;
}),["k", "fase"]);
return G;})();
$m.v3=(function(){const G={};$m.v3=G;
G.math=$m.math;
G.re=$m.re;
G.L=$m.d.L;
G.P=$m.d.P;
G.F=$m.d.F;
G.T=$m.d.T;
G.E=$m.d.E;
G.mix=B.def((function(a,b,f){var A,B_;A=(()=>{const __r=[];for(const i of B.it([1,3,5])){__r.push(B.int(B.sl(a,i,(i+2),null),16));}return __r;})();
B_=(()=>{const __r=[];for(const i of B.it([1,3,5])){__r.push(B.int(B.sl(b,i,(i+2),null),16));}return __r;})();
return ("#"+B.M.join("",(()=>{const __r=[];for(const [x,y] of B.it(B.zip(A,B_))){__r.push(B.mod("%02X",B.round(B.add(x,B.mul((y-x),f)))));}return __r;})()));
}),["a", "b", "f"]);
G._Y=[430,490,570,650,800,1040];
G.K_M=({["magro"]:[0.84,0.8,0.68,0.74,0.78,0.84],["medio"]:B.mul([1],6),["gordinho"]:[1.08,1.28,1.74,1.58,1.32,1.28],["forte"]:[1.26,1.28,1.34,1.26,1.2,1.22],["musculoso"]:[1.52,1.46,0.84,0.94,1.12,1.18]});
G.K_F=({["magro"]:[0.85,0.82,0.68,0.82,0.8,0.85],["medio"]:B.mul([1],6),["gordinho"]:[1.06,1.22,1.6,1.64,1.34,1.22],["forte"]:[1.16,1.2,1.24,1.24,1.16,1.12],["musculoso"]:[1.34,1.28,0.82,1.02,1.12,1.14]});
G.k_de=B.def((function(corpo,y,fem=false){var i,ks,t;ks=B.at((B.t(fem)?G.K_F:G.K_M),corpo);
if(((y<=G._Y[0]))){return ks[0];
}
for(i of B.it(B.range(1,B.len(G._Y)))){if(((y<=B.at(G._Y,i)))){t=((y-B.at(G._Y,(i-1)))/(B.at(G._Y,i)-B.at(G._Y,(i-1))));
return B.add(B.at(ks,(i-1)),B.mul((B.at(ks,i)-B.at(ks,(i-1))),t));
}
}
return B.at(ks,(-1));
}),["corpo", "y", "fem"]);
G.CABECA_SX=({["magro"]:0.95,["medio"]:1,["gordinho"]:1.1,["forte"]:1.04,["musculoso"]:1.04});
G.PESCOCO=({["magro"]:0.84,["medio"]:1,["gordinho"]:1.42,["forte"]:1.34,["musculoso"]:1.48});
G.PERNA=({["magro"]:[42,32,29,34],["medio"]:[58,46,40,44],["gordinho"]:[98,74,52,55],["forte"]:[78,58,45,46],["musculoso"]:[82,56,43,43]});
G.inv=B.def((function(corpo,fem,X,y){return (300+((X-300)/G.k_de(corpo,y,fem)));
}),["corpo", "fem", "X", "y"]);
G._f=B.def((function(corpo,fem,X,y){return (B.f(G.inv(corpo,fem,X,y),".1f")+" "+B.f(y,".0f"));
}),["corpo", "fem", "X", "y"]);
G.calca=B.def((function(estilo,cor,sombra,dobra,corpo,pele="#C98A5E"){var a,af,b,base,c,ca,cj,ct,d,fx,hip,lav,m,perna,q,r,w,x0,x1;;[ct,cj,ca,af]=B.it(B.at(G.PERNA,corpo));
fx=B.at(({["social"]:[1,1,1.06],["slim"]:[0.84,0.72,0.66],["jeans"]:[0.97,0.93,0.98],["sarja"]:[1,0.9,0.84],["cargo"]:[1.06,1.14,0.96],["larga"]:[1.1,1.34,1.9],["moletom"]:[1.06,1.26,0.72]}),estilo);
;[ct,cj,ca]=B.it([B.mul(ct,fx[0]),B.mul(cj,fx[1]),B.mul(ca,fx[2])]);
q=((X,y)=>G._f(corpo,false,X,y));
base=B.M.get(({["slim"]:1026,["moletom"]:1036,["sarja"]:1042,["larga"]:1064}),estilo,1054);
hip=B.max(B.mul(72,G.k_de(corpo,648)),B.add(af,(ct/2)));
r="";
if(((base<1050))){for(m of B.it([(-1),1])){c=(300+B.mul(m,af));
w=B.max(B.mul(ca,0.68),18);
r=B.add(r,G.P(("M"+B.s(q((c-(w/2)),(base-18)))+" L"+B.s(q(B.add(c,(w/2)),(base-18)))+" L"+B.s(q(B.add(c,(w/2)),1062))+" L"+B.s(q((c-(w/2)),1062))+"Z"),((B.eq(estilo,"moletom"))?"#EAE4D7":pele),3.5));
}
}
perna=B.def((function(m){var c;c=(300+B.mul(m,af));
return [q((300+B.mul(m,hip)),632),q((300+B.mul(m,(hip+4))),700),q(B.add(c,(B.mul(m,ct)/2)),740),q(B.add(c,(B.mul(m,cj)/2)),880),q(B.add(c,(B.mul(m,ca)/2)),base),q((c-(B.mul(m,ca)/2)),base),q((c-(B.mul(m,cj)/2)),880)];
}),["m"]);
a=perna((-1));
b=perna(1);
d=("M"+B.s(a[0])+" C"+B.s(a[1])+" "+B.s(a[2])+" "+B.s(a[3])+" L"+B.s(a[4])+" L"+B.s(a[5])+" L"+B.s(a[6])+" L"+B.s(q(300,750))+" L"+B.s(b[6])+" L"+B.s(b[5])+" L"+B.s(b[4])+" L"+B.s(b[3])+" C"+B.s(b[2])+" "+B.s(b[1])+" "+B.s(b[0])+" C"+B.s(q(340,646))+" "+B.s(q(260,646))+" "+B.s(a[0])+"Z");
r=B.add(r,G.P(d,cor,3.0));
for(m of B.it([(-1),1])){c=(300+B.mul(m,af));
r=B.add(r,G.F(("M"+B.s(q(B.add(c,B.mul(B.mul(m,ct),0.42)),750))+" L"+B.s(q(B.add(c,B.mul(B.mul(m,cj),0.44)),880))+" L"+B.s(q(B.add(c,B.mul(B.mul(m,ca),0.44)),(base-6)))+" L"+B.s(q(B.add(c,B.mul(B.mul(m,ca),0.14)),(base-6)))+" C"+B.s(q(B.add(c,B.mul(B.mul(m,cj),0.08)),920))+" "+B.s(q(B.add(c,B.mul(B.mul(m,ct),0.1)),830))+" "+B.s(q(B.add(c,B.mul(B.mul(m,ct),0.18)),742))+"Z"),sombra,0.7));
if((B.eq(estilo,"social"))){r=B.add(r,B.add(G.T(("M"+B.s(q(c,754))+" L"+B.s(q(c,880))+" L"+B.s(q(c,1036))),dobra,2.8,0.75),G.T(("M"+B.s(q((c+3),758))+" L"+B.s(q((c+3),1036))),"#FFFFFF",1.6,0.18)));
r=B.add(r,G.T(("M"+B.s(q((c-B.mul(ca,0.42)),1036))+" Q"+B.s(q(c,1028))+" "+B.s(q(B.add(c,B.mul(ca,0.22)),1040))),sombra,2.4));
}
if((B.eq(estilo,"slim"))){r=B.add(r,G.T(("M"+B.s(q((c-B.mul(B.mul(m,cj),0.28)),872))+" Q"+B.s(q(c,879))+" "+B.s(q(B.add(c,B.mul(B.mul(m,cj),0.2)),884))+" M"+B.s(q((c-B.mul(ca,0.36)),(base-22)))+" Q"+B.s(q(c,(base-16)))+" "+B.s(q(B.add(c,B.mul(ca,0.28)),(base-16)))),sombra,2.3,0.68));
r=B.add(r,G.T(("M"+B.s(q((c-B.mul(B.mul(m,ct),0.3)),762))+" L"+B.s(q((c-B.mul(B.mul(m,cj),0.24)),866))),"#FFFFFF",3.2,0.16));
}
if((B.eq(estilo,"jeans"))){lav=G.mix(cor,"#DCEBFF",0.34);
r=B.add(r,G.F(("M"+B.s(q((c-B.mul(ct,0.24)),742))+" C"+B.s(q((c-B.mul(ct,0.34)),804))+" "+B.s(q((c-B.mul(cj,0.32)),866))+" "+B.s(q(c,892))+" C"+B.s(q(B.add(c,B.mul(cj,0.32)),866))+" "+B.s(q(B.add(c,B.mul(ct,0.34)),804))+" "+B.s(q(B.add(c,B.mul(ct,0.24)),742))+"Z"),lav,0.36));
r=B.add(r,B.add(G.T(("M"+B.s(q(B.add(c,B.mul(B.mul(m,ct),0.36)),668))+" C"+B.s(q(B.add(c,B.mul(m,8)),712))+" "+B.s(q((c-B.mul(m,12)),704))+" "+B.s(q((c-B.mul(B.mul(m,ct),0.34)),676))),"#D89B38",2.5,0.85),G.E(B.float(B.M.split(q(B.add(c,B.mul(B.mul(m,ct),0.32)),680))[0]),680,3.5,3.5,"#E5B24C",1.5)));
r=B.add(r,G.T(("M"+B.s(q(B.add(c,B.mul(B.mul(m,ct),0.42)),718))+" L"+B.s(q(B.add(c,B.mul(B.mul(m,cj),0.36)),880))+" L"+B.s(q(B.add(c,B.mul(B.mul(m,ca),0.36)),1024))),"#D89B38",2.0,0.65));
r=B.add(r,G.T(("M"+B.s(q((c-B.mul(B.mul(m,cj),0.28)),864))+" Q"+B.s(q((c-B.mul(B.mul(m,cj),0.05)),871))+" "+B.s(q(B.add(c,B.mul(B.mul(m,cj),0.12)),873))+" M"+B.s(q((c-B.mul(B.mul(m,cj),0.26)),886))+" Q"+B.s(q((c-B.mul(B.mul(m,cj),0.05)),891))+" "+B.s(q(B.add(c,B.mul(B.mul(m,cj),0.04)),893))),lav,2.4,0.75));
r=B.add(r,B.add(G.P(("M"+B.s(q((c-B.mul(ca,0.56)),1024))+" L"+B.s(q(B.add(c,B.mul(ca,0.56)),1024))+" L"+B.s(q(B.add(c,B.mul(ca,0.55)),1054))+" L"+B.s(q((c-B.mul(ca,0.55)),1054))+"Z"),G.mix(cor,"#DCEBFF",0.42),2.6),G.T(("M"+B.s(q((c-B.mul(ca,0.46)),1033))+" L"+B.s(q(B.add(c,B.mul(ca,0.46)),1033))),"#D89B38",1.8)));
}
if((B.eq(estilo,"sarja"))){r=B.add(r,B.add(G.T(("M"+B.s(q(B.add(c,B.mul(B.mul(m,ct),0.04)),656))+" L"+B.s(q(B.add(c,B.mul(B.mul(m,ct),0.44)),724))),sombra,3.0),G.T(("M"+B.s(q(B.add(c,B.mul(B.mul(m,ct),0.08)),654))+" L"+B.s(q(B.add(c,B.mul(B.mul(m,ct),0.46)),718))),dobra,1.8)));
r=B.add(r,G.P(("M"+B.s(q((c-B.mul(ca,0.56)),(base-16)))+" L"+B.s(q(B.add(c,B.mul(ca,0.56)),(base-16)))+" L"+B.s(q(B.add(c,B.mul(ca,0.55)),(base+2)))+" L"+B.s(q((c-B.mul(ca,0.55)),(base+2)))+"Z"),dobra,2.4));
}
if((B.eq(estilo,"cargo"))){;[x0,x1]=B.it([B.add(c,B.mul(B.mul(m,ct),0.04)),B.add(c,B.mul(m,(B.mul(cj,0.48)+14)))]);
r=B.add(r,G.P(("M"+B.s(q(x0,792))+" L"+B.s(q(x1,798))+" Q"+B.s(q(B.add(x1,B.mul(m,4)),840))+" "+B.s(q((x1-B.mul(m,5)),878))+" L"+B.s(q(B.add(x0,B.mul(m,2)),870))+"Z"),cor,2.7));
r=B.add(r,G.P(("M"+B.s(q((x0-B.mul(m,2)),778))+" L"+B.s(q(B.add(x1,B.mul(m,3)),784))+" L"+B.s(q(B.add(x1,B.mul(m,2)),808))+" L"+B.s(q((B.add(x0,x1)/2),818))+" L"+B.s(q((x0-B.mul(m,2)),802))+"Z"),sombra,2.5));
r=B.add(r,G.E(B.float(B.M.split(q((B.add(x0,x1)/2),804))[0]),804,4.0,4.0,"#D9C48A",1.6));
r=B.add(r,B.add(G.T(("M"+B.s(q((c-B.mul(ca,0.48)),1028))+" L"+B.s(q(B.add(c,B.mul(ca,0.48)),1028))),G.L,5.8),G.T(("M"+B.s(q((c-B.mul(ca,0.48)),1028))+" L"+B.s(q(B.add(c,B.mul(ca,0.48)),1028))),"#D9C48A",2.6)));
}
if((B.eq(estilo,"larga"))){r=B.add(r,G.T(("M"+B.s(q((c-B.mul(ct,0.12)),754))+" L"+B.s(q((c-B.mul(ca,0.2)),1054))+" M"+B.s(q(B.add(c,B.mul(ct,0.12)),754))+" L"+B.s(q(B.add(c,B.mul(ca,0.2)),1054))),dobra,2.8,0.75));
}
if((B.eq(estilo,"moletom"))){r=B.add(r,G.T(("M"+B.s(q(B.add(c,B.mul(B.mul(m,ct),0.36)),660))+" L"+B.s(q(B.add(c,B.mul(B.mul(m,cj),0.4)),880))+" L"+B.s(q(B.add(c,B.mul(B.mul(m,ca),0.44)),1000))),"#F4EFE4",5.2));
r=B.add(r,G.T(("M"+B.s(q((c-B.mul(cj,0.36)),990))+" q10 14 0 24"),sombra,2.4,0.65));
r=B.add(r,G.P(("M"+B.s(q((c-B.mul(ca,0.52)),1008))+" L"+B.s(q(B.add(c,B.mul(ca,0.52)),1008))+" L"+B.s(q(B.add(c,B.mul(ca,0.48)),(base+6)))+" L"+B.s(q((c-B.mul(ca,0.48)),(base+6)))+"Z"),sombra,2.6));
r=B.add(r,G.T(("M"+B.s(q((c-B.mul(ca,0.26)),1012))+" v22 M"+B.s(q(c,1012))+" v24 M"+B.s(q(B.add(c,B.mul(ca,0.26)),1012))+" v22"),G.L,1.6,0.48));
}
}
if((B.eq(estilo,"moletom"))){r=B.add(r,B.add(G.T(("M"+B.s(q(288,646))+" l-5 58 M"+B.s(q(312,646))+" l4 52"),"#F4EFE4",4.0),G.E(300,646,6.5,4.5,sombra,1.8)));
}
return B.add(r,G.T(("M"+B.s(q(300,664))+" L"+B.s(q(300,750))),sombra,2.6,0.78));
}),["estilo", "cor", "sombra", "dobra", "corpo", "pele"]);
G.pernas_nuas=B.def((function(pk,corpo,fem,y0){var af,b,barr,c,ca,cj,ct,m,q,r,yk,ym;;[ct,cj,ca,af]=B.it(B.at(G.PERNA,corpo));
b=pk["b"];
if(B.t(fem)){;[ct,cj,ca]=B.it([B.mul(ct,0.82),B.mul(cj,0.78),B.mul(ca,0.7)]);
}else{cj=B.mul(cj,0.92);
ca=B.mul(ca,0.74);
}
q=((X,y)=>G._f(corpo,fem,X,y));
r="";
for(m of B.it([(-1),1])){c=(300+B.mul(B.mul(m,af),(B.t(fem)?0.82:1)));
barr=B.mul(cj,((B.in_(corpo,["forte","musculoso"]))?1.28:1.07));
ym=B.add(y0,B.mul((1060-y0),0.34));
r=B.add(r,G.P(("M"+B.s(q((c-(cj/2)),y0))+" C"+B.s(q(((c-(barr/2))-2),ym))+" "+B.s(q((c-(ca/2)),1010))+" "+B.s(q((c-(ca/2)),1060))+" L"+B.s(q(B.add(c,(ca/2)),1060))+" C"+B.s(q(B.add(c,(ca/2)),1010))+" "+B.s(q((B.add(c,(barr/2))+2),ym))+" "+B.s(q(B.add(c,(cj/2)),y0))+"Z"),b,2.8));
r=B.add(r,G.F(("M"+B.s(q(B.add(c,B.mul(B.mul(m,cj),0.34)),(y0+8)))+" C"+B.s(q(B.add(c,B.mul(B.mul(m,barr),0.44)),ym))+" "+B.s(q(B.add(c,B.mul(B.mul(m,ca),0.36)),1000))+" "+B.s(q(B.add(c,B.mul(B.mul(m,ca),0.36)),1054))+" L"+B.s(q(B.add(c,B.mul(B.mul(m,ca),0.08)),1054))+" C"+B.s(q(B.add(c,B.mul(B.mul(m,ca),0.2)),990))+" "+B.s(q(B.add(c,B.mul(B.mul(m,cj),0.14)),ym))+" "+B.s(q(B.add(c,B.mul(B.mul(m,cj),0.1)),(y0+8)))+"Z"),pk["s"],0.52));
if(((y0<900))){yk=(y0+32);
r=B.add(r,G.T(("M"+B.s(q((c-B.mul(cj,0.18)),yk))+" Q"+B.s(q(c,(yk+8)))+" "+B.s(q(B.add(c,B.mul(cj,0.16)),yk))),pk["s"],2.2,0.52));
}
r=B.add(r,G.T(("M"+B.s(q((c-B.mul(B.mul(m,cj),0.16)),(ym-6)))+" L"+B.s(q((c-B.mul(B.mul(m,ca),0.12)),1022))),pk["l"],3.5,0.28));
if(((B.eq(corpo,"musculoso")) && !B.t(fem))){r=B.add(r,G.T(("M"+B.s(q((c-B.mul(B.mul(m,cj),0.2)),(ym-22)))+" C"+B.s(q((c-B.mul(B.mul(m,barr),0.34)),(ym+10)))+" "+B.s(q((c-B.mul(m,4)),(ym+34)))+" "+B.s(q((c-B.mul(m,3)),(ym+52)))),pk["s"],3.0,0.72));
}
}
return r;
}),["pk", "corpo", "fem", "y0"]);
G.detalhes_corpo=B.def((function(corpo,fem){var q,r,rx;r="";
if((B.eq(corpo,"gordinho"))){rx=B.mul(B.mul(72,G.k_de(corpo,590,fem)),0.84);
q=(B.t(fem)?12:0);
r=B.add(r,G.F(("M"+B.s((300-rx))+" "+B.s((586+q))+" C"+B.s((300-B.mul(rx,0.68)))+" "+B.s((648+q))+" "+B.s((300+B.mul(rx,0.68)))+" "+B.s((648+q))+" "+B.s((300+rx))+" "+B.s((586+q))+" C"+B.s((300+B.mul(rx,0.66)))+" "+B.s((624+q))+" "+B.s((300-B.mul(rx,0.66)))+" "+B.s((624+q))+" "+B.s((300-rx))+" "+B.s((586+q))+"Z"),"#000",0.13));
r=B.add(r,G.T(("M"+B.s((300-B.mul(rx,0.72)))+" "+B.s((604+q))+" Q300 "+B.s((634+q))+" "+B.s((300+B.mul(rx,0.72)))+" "+B.s((604+q))),"#000",3,0.18));
}
if(((B.eq(corpo,"forte")) && !B.t(fem))){rx=B.mul(B.mul(72,G.k_de(corpo,505)),0.64);
r=B.add(r,G.T(("M"+B.s((300-rx))+" 538 q"+B.s(B.mul(rx,0.48))+" 14 "+B.s((rx-16))+" 2 M"+B.s((300+rx))+" 538 q"+B.s(B.mul((-rx),0.48))+" 14 "+B.s(((-rx)+16))+" 2"),"#000",3.5,0.18));
}
if(((B.eq(corpo,"musculoso")) && !B.t(fem))){rx=B.mul(B.mul(72,G.k_de(corpo,505)),0.68);
r=B.add(r,G.F(("M"+B.s((300-rx))+" 504 C"+B.s((300-rx))+" 538 272 544 300 528 C328 544 "+B.s((300+rx))+" 538 "+B.s((300+rx))+" 504 C"+B.s((300+B.mul(rx,0.8)))+" 526 326 530 300 516 C274 530 "+B.s((300-B.mul(rx,0.8)))+" 526 "+B.s((300-rx))+" 504Z"),"#000",0.13));
r=B.add(r,B.add(G.T(("M"+B.s((300-B.mul(rx,0.95)))+" 506 C"+B.s((300-B.mul(rx,0.92)))+" 538 272 542 300 528 C328 542 "+B.s((300+B.mul(rx,0.92)))+" 538 "+B.s((300+B.mul(rx,0.95)))+" 506"),"#000",3.4,0.22),G.T("M300 494 V526","#000",2.8,0.16)));
r=B.add(r,G.T(("M"+B.s((300-B.mul(rx,0.9)))+" 562 Q"+B.s((300-B.mul(rx,0.62)))+" 598 "+B.s((300-B.mul(rx,0.58)))+" 636 M"+B.s((300+B.mul(rx,0.9)))+" 562 Q"+B.s((300+B.mul(rx,0.62)))+" 598 "+B.s((300+B.mul(rx,0.58)))+" 636"),"#000",3.0,0.15));
r=B.add(r,G.T("M300 554 V616 M280 572 q10 4 17 1 M303 573 q8 3 17-1 M282 598 q9 4 15 1 M303 599 q8 3 15-1","#000",3.0,0.15));
}
return r;
}),["corpo", "fem"]);
G.trapezio=B.def((function(cor,corpo,fem){var X,m,r;if(((!B.eq(corpo,"musculoso")) || B.t(fem))){return "";
}
r="";
for(m of B.it([(-1),1])){X=((x)=>(300+B.mul(m,x)));
r=B.add(r,B.add(G.F(("M"+B.s(X(28))+" 400 C"+B.s(X(40))+" 428 "+B.s(X(68))+" 432 "+B.s(X(102))+" 446 L"+B.s(X(62))+" 468 L"+B.s(X(28))+" 448Z"),cor),G.T(("M"+B.s(X(36))+" 404 C"+B.s(X(44))+" 428 "+B.s(X(68))+" 432 "+B.s(X(102))+" 446"),G.L,4)));
}
return r;
}),["cor", "corpo", "fem"]);
G.BRACO=({["magro"]:[54,44,34,38,28],["medio"]:[60,50,38,44,30],["gordinho"]:[86,82,62,62,38],["forte"]:[88,76,56,62,38],["musculoso"]:[98,94,46,72,34]});
G._u=B.def((function(a,b){var dx,dy,n;;[dx,dy]=B.it([(b[0]-a[0]),(b[1]-a[1])]);
n=B.or(G.math.hypot(dx,dy),()=>1);
return [(dx/n),(dy/n)];
}),["a", "b"]);
G._lerp=B.def((function(a,b,t){return [B.add(a[0],B.mul((b[0]-a[0]),t)),B.add(a[1],B.mul((b[1]-a[1]),t))];
}),["a", "b", "t"]);
G._pt=B.def((function(p){return (B.f(p[0],".1f")+" "+B.f(p[1],".1f"));
}),["p"]);
G._mais=B.def((function(p,v,q){return [B.add(p[0],B.mul(v[0],q)),B.add(p[1],B.mul(v[1],q))];
}),["p", "v", "q"]);
G._seg=B.def((function(a,b,wa,wm,wb,tm=0.42){var m,mm,nx,ny,o,ux,uy;;[ux,uy]=B.it(G._u(a,b));
;[nx,ny]=B.it([(-uy),ux]);
m=G._lerp(a,b,tm);
o=((p,w)=>[B.add(p[0],(B.mul(nx,w)/2)),B.add(p[1],(B.mul(ny,w)/2))]);
mm=(B.mul(wm,1.16)-B.mul(B.add(wa,wb),0.08));
return ("M"+B.s(G._pt(o(a,wa)))+" Q"+B.s(G._pt(o(m,mm)))+" "+B.s(G._pt(o(b,wb)))+" C"+B.s(G._pt([B.add(o(b,wb)[0],B.mul(B.mul(ux,wb),0.55)),B.add(o(b,wb)[1],B.mul(B.mul(uy,wb),0.55))]))+" "+B.s(G._pt([B.add(o(b,(-wb))[0],B.mul(B.mul(ux,wb),0.55)),B.add(o(b,(-wb))[1],B.mul(B.mul(uy,wb),0.55))]))+" "+B.s(G._pt(o(b,(-wb))))+" Q"+B.s(G._pt(o(m,(-mm))))+" "+B.s(G._pt(o(a,(-wa))))+" C"+B.s(G._pt([(o(a,(-wa))[0]-B.mul(B.mul(ux,wa),0.55)),(o(a,(-wa))[1]-B.mul(B.mul(uy,wa),0.55))]))+" "+B.s(G._pt([(o(a,wa)[0]-B.mul(B.mul(ux,wa),0.55)),(o(a,wa)[1]-B.mul(B.mul(uy,wa),0.55))]))+" "+B.s(G._pt(o(a,wa)))+"Z");
}),["a", "b", "wa", "wm", "wb", "tm"]);
G._braco_sup=B.def((function(S,E_,m,om,bi,co,corpo,fim=1.0){var N,P_,aberto,axila,cint,d,d1,d2,d3,delta,fi,fo,meio,n,nx0,pi,po,topo,tx,u,w;u=G._u(S,E_);
n=[B.mul(m,u[1]),B.mul((-m),u[0])];
d=G.math.hypot((E_[0]-S[0]),(E_[1]-S[1]));
tx=(B.abs((S[0]-300))+18);
nx0=B.max(46,(tx-24));
N=[(300+B.mul(m,nx0)),434];
topo=G._mais(G._mais(S,u,B.mul((-om),0.02)),n,B.mul(om,0.46));
delta=G._mais(G._lerp(S,E_,0.26),n,B.mul(om,0.52));
cint=G._mais(G._lerp(S,E_,0.46),n,B.mul(bi,((B.eq(corpo,"musculoso"))?0.4:0.48)));
axila=G._mais(G._lerp(S,E_,0.3),n,B.mul((-bi),0.44));
d1=("M"+B.s(G._pt(N))+" C"+B.s(G._pt([(300+B.mul(m,B.add(nx0,B.mul((tx-nx0),0.48)))),436]))+" "+B.s(G._pt([(300+B.mul(m,(tx+2))),444]))+" "+B.s(G._pt(topo))+" C"+B.s(G._pt(G._mais(topo,u,B.mul(om,0.16))))+" "+B.s(G._pt(G._mais(delta,u,B.mul((-d),0.08))))+" "+B.s(G._pt(delta)));
if(((fim>=1))){fo=G._mais(E_,n,B.mul(co,0.48));
fi=G._mais(E_,n,B.mul((-co),0.48));
meio=G._mais(G._lerp(S,E_,0.68),n,B.mul(bi,((B.eq(corpo,"musculoso"))?0.58:0.5)));
d2=(" C"+B.s(G._pt(G._mais(delta,u,B.mul(d,0.08))))+" "+B.s(G._pt(G._mais(cint,u,B.mul((-d),0.06))))+" "+B.s(G._pt(cint))+" Q"+B.s(G._pt(meio))+" "+B.s(G._pt(fo)));
d3=(" C"+B.s(G._pt(G._mais(fo,u,B.mul(co,0.55))))+" "+B.s(G._pt(G._mais(fi,u,B.mul(co,0.55))))+" "+B.s(G._pt(fi))+" Q"+B.s(G._pt(G._mais(G._lerp(S,E_,0.62),n,B.mul((-bi),0.52))))+" "+B.s(G._pt(axila)));
}else{P_=G._lerp(S,E_,fim);
w=B.mul(bi,1.04);
po=G._mais(P_,n,B.mul(w,0.52));
pi=G._mais(P_,n,B.mul((-w),0.5));
d2=(" C"+B.s(G._pt(G._mais(delta,u,B.mul(d,0.1))))+" "+B.s(G._pt(G._mais(po,u,B.mul((-d),0.06))))+" "+B.s(G._pt(po)));
d3=(" Q"+B.s(G._pt(G._mais(P_,u,B.mul(w,0.12))))+" "+B.s(G._pt(pi))+" L"+B.s(G._pt(axila)));
}
aberto=B.add(B.add(d1,d2),d3);
return [aberto,(aberto+(" Q"+B.s(G._pt([(S[0]-B.mul(B.mul(m,om),0.12)),(S[1]+2)]))+" "+B.s(G._pt([N[0],(N[1]+22)]))+" L"+B.s(G._pt(N))+"Z"))];
}),["S", "E_", "m", "om", "bi", "co", "corpo", "fim"]);
G._juntos=B.def((function(partes,cor,w=5.6){return B.add(B.M.join("",(()=>{const __r=[];for(const [c,_] of B.it(partes)){__r.push(("<path d=\""+B.s(c)+"\" fill=\"none\" stroke=\""+B.s(G.L)+"\" stroke-width=\""+B.s(w)+"\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>"));}return __r;})()),B.M.join("",(()=>{const __r=[];for(const [_,f] of B.it(partes)){__r.push(G.F(f,cor));}return __r;})()));
}),["partes", "cor", "w"]);
G.braco=B.def((function(S,E_,W,corpo,fem,pk,cor,sombra,manga,punho,m=null){var a,an,ante,b,bi,co,cor_d,cor_l,em,fim,n,nx,ny,om,op_s,pu,s,sl,u,ux,uy,wf;;[om,bi,co,an,pu]=B.it(B.at(G.BRACO,corpo));
if(B.t(fem)){;[om,bi,co,an,pu]=B.it([B.mul(om,0.82),B.mul(bi,0.78),B.mul(co,0.82),B.mul(an,0.8),B.mul(B.min(pu,32),0.92)]);
if((B.eq(corpo,"musculoso"))){bi=B.mul(bi,1.04);
co=B.mul(co,0.94);
}
}
if(((m==null))){m=(((S[0]<300))?(-1):1);
}
ante=G._seg(E_,W,co,an,pu,0.36);
s=G._juntos([G._braco_sup(S,E_,m,om,bi,co,corpo),[ante,ante]],pk["b"]);
s=B.add(s,G.T(("M"+B.s(G._pt(G._lerp(E_,W,0.14)))+" L"+B.s(G._pt(G._lerp(E_,W,0.64)))),pk["s"],B.max(4,B.mul(an,0.11)),0.28));
u=G._u(S,E_);
n=[B.mul(m,u[1]),B.mul((-m),u[0])];
em=B.def((function(t,q){return G._mais(G._lerp(S,E_,t),n,q);
}),["t", "q"]);
if((B.eq(manga,"curta"))){s=B.add(s,G._juntos([G._braco_sup(S,E_,m,om,bi,co,corpo,0.54)],cor));
s=B.add(s,G.T(("M"+B.s(G._pt(em(0.49,B.mul(bi,0.51))))+" Q"+B.s(G._pt(em(0.55,0)))+" "+B.s(G._pt(em(0.49,B.mul((-bi),0.47))))),G.L,2.4,0.45));
s=B.add(s,G.T(("M"+B.s(G._pt(em(0.56,B.mul(bi,0.44))))+" Q"+B.s(G._pt(em(0.61,0)))+" "+B.s(G._pt(em(0.56,B.mul((-bi),0.42))))),pk["s"],4.8,0.52));
}else{fim=G._lerp(E_,W,((B.eq(manga,"longa"))?0.82:0.44));
wf=((B.eq(manga,"longa"))?B.add(co,B.mul((B.mul(pu,1.12)-co),0.82)):B.max(B.mul(an,1.04),B.mul(co,1.08)));
sl=G._seg(E_,fim,co,B.max(B.mul(an,((B.eq(manga,"longa"))?0.95:1.04)),co),wf,((B.eq(manga,"longa"))?0.4:0.5));
s=B.add(s,G._juntos([G._braco_sup(S,E_,m,om,bi,co,corpo),[sl,sl]],cor));
;[ux,uy]=B.it(G._u(E_,W));
;[nx,ny]=B.it([(-uy),ux]);
a=[B.add(fim[0],B.mul(B.mul(nx,wf),0.52)),B.add(fim[1],B.mul(B.mul(ny,wf),0.52))];
b=[(fim[0]-B.mul(B.mul(nx,wf),0.52)),(fim[1]-B.mul(B.mul(ny,wf),0.52))];
s=B.add(s,B.add(B.add(G.T(("M"+B.s(G._pt(a))+" L"+B.s(G._pt(b))),G.L,11.5),G.T(("M"+B.s(G._pt(a))+" L"+B.s(G._pt(b))),punho,7.2)),G.T(("M"+B.s(G._pt(a))+" L"+B.s(G._pt(b))),"#FFFFFF",1.4,0.22)));
}
s=B.add(s,G.T(("M"+B.s(G._pt(em(((B.eq(manga,"curta"))?0.62:0.28),B.mul((-bi),0.28))))+" Q"+B.s(G._pt(em(0.76,B.mul((-bi),0.38))))+" "+B.s(G._pt(em(0.92,B.mul((-co),0.26))))),((B.eq(manga,"curta"))?pk["s"]:sombra),B.max(4.5,B.mul(bi,0.11)),0.58));
if((B.eq(manga,"curta"))){s=B.add(s,G.T(("M"+B.s(G._pt(em(0.18,B.mul(om,0.22))))+" Q"+B.s(G._pt(em(0.34,B.mul(bi,0.22))))+" "+B.s(G._pt(em(0.46,B.mul(bi,0.18))))),"#FFFFFF",B.max(4,B.mul(bi,0.08)),0.18));
s=B.add(s,G.T(("M"+B.s(G._pt(em(0.6,B.mul(bi,0.18))))+" Q"+B.s(G._pt(em(0.78,B.mul(bi,0.14))))+" "+B.s(G._pt(em(0.94,B.mul(co,0.16))))),pk["l"],B.max(4,B.mul(bi,0.09)),0.42));
s=B.add(s,G.T(("M"+B.s(G._pt(G._lerp(E_,W,0.18)))+" L"+B.s(G._pt(G._lerp(E_,W,0.62)))),pk["l"],B.max(3.5,B.mul(an,0.08)),0.34));
}else{s=B.add(s,G.T(("M"+B.s(G._pt(em(0.18,B.mul(om,0.22))))+" Q"+B.s(G._pt(em(0.44,B.mul(bi,0.25))))+" "+B.s(G._pt(em(0.7,B.mul(bi,0.22))))),"#FFFFFF",B.max(4,B.mul(bi,0.09)),0.16));
}
if((!B.eq(manga,"media"))){s=B.add(s,G.T(("M"+B.s(G._pt(G._lerp(S,E_,0.95)))+" Q"+B.s(G._pt(G._mais(E_,n,B.mul((-co),0.12))))+" "+B.s(G._pt(G._lerp(E_,W,0.08)))),((B.eq(manga,"curta"))?pk["s"]:sombra),2.4,0.35));
}
if((B.eq(corpo,"musculoso"))){op_s=(!B.t(fem)?0.45:0.28);
cor_d=((!B.eq(manga,"curta"))?sombra:pk["s"]);
cor_l=((!B.eq(manga,"curta"))?"#FFFFFF":pk["l"]);
s=B.add(s,G.T(("M"+B.s(G._pt(em(0.2,B.mul(om,0.42))))+" Q"+B.s(G._pt(em(0.48,B.mul(om,0.08))))+" "+B.s(G._pt(em(0.34,B.mul((-om),0.28))))),sombra,3.8,op_s));
if((B.eq(manga,"curta"))){s=B.add(s,G.F(("M"+B.s(G._pt(em(0.54,B.mul((-bi),0.14))))+" Q"+B.s(G._pt(em(0.68,B.mul((-bi),0.42))))+" "+B.s(G._pt(em(0.84,B.mul((-bi),0.18))))+" Q"+B.s(G._pt(em(0.68,B.mul((-bi),0.26))))+" "+B.s(G._pt(em(0.54,B.mul((-bi),0.14))))+"Z"),pk["s"],0.45));
s=B.add(s,G.E(...B.it(em(0.66,B.mul(bi,0.12))),B.mul(bi,0.16),B.mul(bi,0.1),pk["l"],0,0.38));
s=B.add(s,G.T(("M"+B.s(G._pt(G._lerp(E_,W,0.14)))+" Q"+B.s(G._pt([(G._lerp(E_,W,0.36)[0]-B.mul(m,6)),G._lerp(E_,W,0.36)[1]]))+" "+B.s(G._pt(G._lerp(E_,W,0.58)))),pk["s"],3.2,0.52));
}else{s=B.add(s,G.T(("M"+B.s(G._pt(em(0.5,B.mul((-bi),0.18))))+" Q"+B.s(G._pt(em(0.66,B.mul((-bi),0.46))))+" "+B.s(G._pt(em(0.84,B.mul((-bi),0.2))))),cor_d,3.2,op_s));
s=B.add(s,G.E(...B.it(em(0.66,B.mul((-bi),0.1))),B.mul(bi,0.14),B.mul(bi,0.09),cor_l,0,0.18));
if((!B.eq(manga,"longa"))){s=B.add(s,G.T(("M"+B.s(G._pt(G._lerp(E_,W,0.14)))+" Q"+B.s(G._pt([(G._lerp(E_,W,0.36)[0]-B.mul(m,6)),G._lerp(E_,W,0.36)[1]]))+" "+B.s(G._pt(G._lerp(E_,W,0.58)))),pk["s"],3.0,0.45));
}
}
}
if((B.eq(corpo,"gordinho"))){s=B.add(s,G.T(("M"+B.s(G._pt(em(0.88,B.mul(co,0.36))))+" Q"+B.s(G._pt(em(1.01,0)))+" "+B.s(G._pt(em(0.9,B.mul((-co),0.32))))),((B.eq(manga,"curta"))?pk["s"]:sombra),2.8,0.42));
}
return s;
}),["S", "E_", "W", "corpo", "fem", "pk", "cor", "sombra", "manga", "punho", "m"]);
G.mao_solta=B.def((function(x,y,pk,m,esc=1.3,ang=0){var d,s;d="M-12 -8 C-17 4 -20 18 -19 32 C-19 42 -16 49 -12 51 C-10 57 -4 59 -1 56 C3 60 9 58 10 53 C13 51 14 45 13 39 C13 34 12 28 11 24 C15 30 18 37 21 39 C26 42 29 37 27 30 C25 20 19 6 12 -8Z";
s=B.add(G.F(d,pk["b"]),G.F("M-12 -6 C-16 8 -18 22 -17 34 C-17 43 -15 48 -11 50 C-12 36 -11 16 -6 -6Z",pk["s"],0.48));
s=B.add(s,B.add(G.T("M-3 4 C3 8 8 18 9 28",pk["l"],4,0.42),G.T("M-10 35 C-10 42 -10 46 -9 50 M-1 35 C0 44 0 50 -1 55 M7 35 C9 42 9 48 9 52",pk["s"],2.0,0.78)));
s=B.add(s,G.T("M-9 29 Q-4 27 1 29 M2 29 Q6 28 10 30",pk["s"],1.6,0.42));
s=B.add(s,B.add(G.E(23,34,2.3,3.5,pk["l"],0,0.75),G.T("M-10 -8 L10 -8",pk["b"],3.6)));
s=B.add(s,G.T(B.sl(d,null,(-1),null),G.L,2.7));
return ("<g transform=\"translate("+B.f(x,".1f")+" "+B.f(y,".1f")+") rotate("+B.f(ang,".0f")+") scale("+B.s((((m<0))?esc:(-esc)))+" "+B.s(esc)+")\">"+B.s(s)+"</g>");
}),["x", "y", "pk", "m", "esc", "ang"]);
;[G.TUBO,G.LUZ]=B.it(["#8793A3","#E6EBF2"]);
G._tubo=B.def((function(d,w=15){return B.add(B.add(G.T(d,G.L,(w+6)),G.T(d,G.TUBO,w)),G.T(d,G.LUZ,B.max(2.6,B.mul(w,0.22)),0.85));
}),["d", "w"]);
G._el=B.def((function(x,y,rx,ry,cor,w,o=1){return ("<ellipse cx=\""+B.s(x)+"\" cy=\""+B.s(y)+"\" rx=\""+B.s(rx)+"\" ry=\""+B.s(ry)+"\" fill=\"none\" stroke=\""+B.s(cor)+"\" stroke-width=\""+B.s(w)+"\" opacity=\""+B.s(o)+"\"/>");
}),["x", "y", "rx", "ry", "cor", "w", "o"]);
G._roda=B.def((function(x,m){var cy,i,s,t;cy=914;
s=("<g transform=\"rotate("+B.s(B.mul(m,3))+" "+B.s(x)+" 1086)\">");
s=B.add(s,B.add(B.add(G._el(x,cy,60,170,G.L,32),G._el(x,cy,60,170,"#2B2F38",26)),G._el((x-B.mul(m,4)),cy,64,174,"#788192",3.5,0.85)));
s=B.add(s,B.add((("<ellipse cx=\""+B.s(x)+"\" cy=\""+B.s(cy)+"\" rx=\"46\" ry=\"156\" fill=\"#DCE2EA\" opacity=\".24\"/>")+G._el(x,cy,46,156,G.L,9)),G._el(x,cy,46,156,"#C6CFD9",5.5)));
for(i of B.it(B.range(12))){t=((B.mul(i,G.math.pi)/6)+0.2);
s=B.add(s,G.T(("M"+B.s(x)+" "+B.s(cy)+" L"+B.f(B.add(x,B.mul(44,G.math.cos(t))),".1f")+" "+B.f(B.add(cy,B.mul(153,G.math.sin(t))),".1f")),"#8A94A4",3.0));
}
s=B.add(s,B.add(B.add(G._el(B.add(x,B.mul(m,15)),cy,45,146,G.L,13),G._el(B.add(x,B.mul(m,15)),cy,45,146,"#AEB7C4",7.5)),G._el(B.add(x,B.mul(m,17)),cy,45,146,"#F7FAFD",2.4,0.92)));
s=(s+("<ellipse cx=\""+B.s(x)+"\" cy=\""+B.s(cy)+"\" rx=\"15\" ry=\"30\" fill=\"#3A4150\" stroke=\""+B.s(G.L)+"\" stroke-width=\"4.5\"/><ellipse cx=\""+B.s(B.add(x,B.mul(m,3)))+"\" cy=\""+B.s(cy)+"\" rx=\"7\" ry=\"15\" fill=\"#E6EBF2\" stroke=\""+B.s(G.L)+"\" stroke-width=\"2.6\"/>"));
return (s+"</g>");
}),["x", "m"]);
G.cadeira_atras=B.def((function(){var X,m,s;s=("<ellipse cx=\"300\" cy=\"1094\" rx=\"262\" ry=\"26\" fill=\"#000\" opacity=\".16\"/>");
for(m of B.it([(-1),1])){X=((x)=>(300+B.mul(m,x)));
s=B.add(s,G._tubo(("M"+B.s(X(108))+" 880 L"+B.s(X(108))+" 556 Q"+B.s(X(108))+" 536 "+B.s(X(130))+" 534 L"+B.s(X(152))+" 532"),14));
s=B.add(s,B.add(B.add(G.T(("M"+B.s(X(134))+" 533.5 L"+B.s(X(162))+" 531"),G.L,26),G.T(("M"+B.s(X(134))+" 533.5 L"+B.s(X(162))+" 531"),"#1E222B",19)),G.T(("M"+B.s(X(138))+" 528 L"+B.s(X(158))+" 526"),"#7A8396",3.5)));
}
s=B.add(s,G.P("M194 566 C246 546 354 546 406 566 L410 806 C340 824 260 824 190 806Z","#2F3A52",4.5));
s=B.add(s,B.add(G.F("M194 572 C200 660 200 740 194 802 L226 810 C220 720 222 640 230 566Z","#1B2336"),G.F("M260 558 C300 552 340 556 382 568 L374 620 C330 606 286 606 254 614Z","#FFFFFF",0.07)));
s=B.add(s,G.T("M210 578 C260 562 340 562 390 578 M210 792 C260 806 340 806 390 792","#8FA0C0",2.8,0.82));
for(m of B.it([(-1),1])){X=((x)=>(300+B.mul(m,x)));
s=B.add(s,G.P(("M"+B.s(X(100))+" 782 L"+B.s(X(154))+" 782 C"+B.s(X(162))+" 830 "+B.s(X(154))+" 866 "+B.s(X(128))+" 884 L"+B.s(X(104))+" 884Z"),"#3C465E",4.0));
}
s=B.add(s,B.add(G._roda(148,(-1)),G._roda(452,1)));
s=B.add(s,B.add(B.add(G._tubo("M186 884 H414",14),G._tubo("M194 884 L406 1000",10)),G._tubo("M406 884 L194 1000",10)));
s=B.add(s,G.P("M182 806 C240 794 360 794 418 806 L424 846 C424 862 414 868 400 868 L200 868 C186 868 176 862 176 846Z","#2F3A52",4.5));
s=B.add(s,B.add(G.F("M182 844 C240 852 360 852 418 844 L418 860 L182 860Z","#1A2030"),G.T("M192 814 C248 804 352 804 408 814","#98A9C8",3.4,0.85)));
return s;
}),[]);
G.apoios=B.def((function(){var X,m,r;r="";
for(m of B.it([(-1),1])){X=((x)=>(300+B.mul(m,x)));
r=B.add(r,G._tubo(("M"+B.s(X(132))+" 796 L"+B.s(X(132))+" 846"),12));
r=B.add(r,B.add(G.P(("M"+B.s(X(102))+" 772 C"+B.s(X(104))+" 764 "+B.s(X(154))+" 764 "+B.s(X(160))+" 774 L"+B.s(X(158))+" 794 C"+B.s(X(154))+" 802 "+B.s(X(106))+" 802 "+B.s(X(102))+" 794Z"),"#20242E",4.0),G.T(("M"+B.s(X(110))+" 773 H"+B.s(X(152))),"#788296",3.2)));
}
return r;
}),[]);
G.pousa_pes=B.def((function(){var X,m,s;s="";
for(m of B.it([(-1),1])){X=((x)=>(300+B.mul(m,x)));
s=B.add(s,G._tubo(("M"+B.s(X(100))+" 858 C"+B.s(X(104))+" 930 "+B.s(X(98))+" 990 "+B.s(X(86))+" 1048"),13));
s=B.add(s,G._tubo(("M"+B.s(X(110))+" 884 L"+B.s(X(122))+" 1040"),11));
s=B.add(s,G.P(("M"+B.s(X(108))+" 1030 h"+B.s(B.mul(m,28))+" l"+B.s(B.mul(m,2))+" 30 h"+B.s(B.mul((-m),10))+" l"+B.s(B.mul((-m),2))+" -18 h"+B.s(B.mul((-m),18))+"Z"),"#8793A3",4));
s=B.add(s,B.add(G.E(X(134),1064,19,29,"#2B2F38",5.5),G.E(X(134),1064,8,13,"#D5DBE4",3)));
s=B.add(s,B.add(G.P(("M"+B.s(X(14))+" 1040 L"+B.s(X(98))+" 1040 L"+B.s(X(108))+" 1066 L"+B.s(X(8))+" 1066Z"),"#59627A",4.5),G.P(("M"+B.s(X(8))+" 1066 L"+B.s(X(108))+" 1066 L"+B.s(X(106))+" 1078 L"+B.s(X(10))+" 1078Z"),"#2F3545",4)));
s=B.add(s,G.T(("M"+B.s(X(22))+" 1047 H"+B.s(X(92))),"#AEB7C4",3,0.8));
}
return s;
}),[]);
G.colo_calca=B.def((function(cor,sombra,corpo){var af,c,ca,cj,ct,hip,m,s;;[ct,cj,ca,af]=B.it(B.at(G.PERNA,corpo));
af=B.max(af,48);
hip=B.min(B.max(B.mul(78,G.k_de(corpo,650)),82),108);
s=G.P(("M"+B.s((300-hip))+" 720 C"+B.s((300-B.mul(hip,0.5)))+" 704 "+B.s((300+B.mul(hip,0.5)))+" 704 "+B.s((300+hip))+" 720 L"+B.s(B.add((300+af),B.mul(ct,0.62)))+" 830 C"+B.s(B.add((300+af),B.mul(ct,0.3)))+" 890 "+B.s(((300+af)-B.mul(ct,0.4)))+" 880 300 836 C"+B.s(B.add((300-af),B.mul(ct,0.4)))+" 880 "+B.s(((300-af)-B.mul(ct,0.3)))+" 890 "+B.s(((300-af)-B.mul(ct,0.62)))+" 830Z"),cor,2.9);
for(m of B.it([(-1),1])){c=(300+B.mul(m,(af+4)));
s=B.add(s,G.F(("M"+B.s((c-B.mul(ct,0.25)))+" 760 Q"+B.s(c)+" 790 "+B.s(B.add(c,B.mul(ct,0.25)))+" 760 C"+B.s(B.add(c,B.mul(ct,0.2)))+" 830 "+B.s((c-B.mul(ct,0.2)))+" 830 "+B.s((c-B.mul(ct,0.25)))+" 760Z"),"#FFFFFF",0.12));
s=B.add(s,G.P(("M"+B.s((c-(cj/2)))+" 846 C"+B.s((c-(cj/2)))+" 920 "+B.s((c-(ca/2)))+" 990 "+B.s((c-(ca/2)))+" 1040 L"+B.s(B.add(c,(ca/2)))+" 1040 C"+B.s(B.add(c,(ca/2)))+" 990 "+B.s(B.add(c,(cj/2)))+" 920 "+B.s(B.add(c,(cj/2)))+" 846 C"+B.s(B.add(c,B.mul(cj,0.3)))+" 876 "+B.s((c-B.mul(cj,0.3)))+" 876 "+B.s((c-(cj/2)))+" 846Z"),cor,2.9));
s=B.add(s,G.F(("M"+B.s(B.add(c,B.mul(B.mul(m,cj),0.3)))+" 872 C"+B.s(B.add(c,B.mul(B.mul(m,cj),0.34)))+" 930 "+B.s(B.add(c,B.mul(B.mul(m,ca),0.34)))+" 990 "+B.s(B.add(c,B.mul(B.mul(m,ca),0.36)))+" 1034 L"+B.s(B.add(c,B.mul(B.mul(m,ca),0.08)))+" 1034 L"+B.s(B.add(c,B.mul(B.mul(m,cj),0.06)))+" 876Z"),sombra,0.72));
s=B.add(s,B.add(G.T(("M"+B.s((c-B.mul(cj,0.4)))+" 838 C"+B.s((c-B.mul(cj,0.18)))+" 866 "+B.s(B.add(c,B.mul(cj,0.18)))+" 866 "+B.s(B.add(c,B.mul(cj,0.4)))+" 838"),G.L,2.6),G.T(("M"+B.s((c-B.mul(cj,0.25)))+" 826 Q"+B.s(c)+" 838 "+B.s(B.add(c,B.mul(cj,0.25)))+" 826"),"#FFFFFF",2.4,0.2)));
}
return B.add(s,G.T("M300 724 V832",G.L,2.6));
}),["cor", "sombra", "corpo"]);
G.colo_saia=B.def((function(cor,sombra,dobra,barra,pk,corpo,longa){var af,c,ca,cj,ct,fim,hip,m,s,w;;[ct,cj,ca,af]=B.it(B.at(G.PERNA,corpo));
af=B.max(B.mul(af,0.8),34);
s="";
hip=B.min(B.max(B.mul(76,G.k_de(corpo,650,true)),82),108);
fim=(B.t(longa)?1020:940);
if(!B.t(longa)){for(m of B.it([(-1),1])){c=(300+B.mul(m,af));
s=B.add(s,G.P(("M"+B.s((c-B.mul(cj,0.36)))+" 920 C"+B.s((c-B.mul(cj,0.4)))+" 970 "+B.s((c-B.mul(ca,0.34)))+" 1000 "+B.s((c-B.mul(ca,0.34)))+" 1044 L"+B.s(B.add(c,B.mul(ca,0.34)))+" 1044 C"+B.s(B.add(c,B.mul(ca,0.34)))+" 1000 "+B.s(B.add(c,B.mul(cj,0.4)))+" 970 "+B.s(B.add(c,B.mul(cj,0.36)))+" 920Z"),pk["b"],2.7));
}
}
w=B.min(B.max(B.add(af,B.mul(cj,0.6)),B.mul(hip,0.92)),116);
s=B.add(s,G.P(("M"+B.s((300-hip))+" 720 C"+B.s((300-B.mul(hip,0.5)))+" 704 "+B.s((300+B.mul(hip,0.5)))+" 704 "+B.s((300+hip))+" 720 C"+B.s(((300+hip)+20))+" 770 "+B.s(((300+w)+18))+" 810 "+B.s(((300+w)+10))+" 846 C"+B.s((300+w))+" 890 "+B.s(((300+w)-4))+" "+B.s((fim-40))+" "+B.s(((300+w)+4))+" "+B.s(fim)+" C340 "+B.s((fim+18))+" 260 "+B.s((fim+18))+" "+B.s(((300-w)-4))+" "+B.s(fim)+" C"+B.s(((300-w)+4))+" "+B.s((fim-40))+" "+B.s((300-w))+" 890 "+B.s(((300-w)-10))+" 846 C"+B.s(((300-w)-18))+" 810 "+B.s(((300-hip)-20))+" 770 "+B.s((300-hip))+" 720Z"),cor,2.9));
s=B.add(s,G.F(("M"+B.s(((300-w)-6))+" 848 C"+B.s(((300-w)+6))+" 900 "+B.s(((300-w)+2))+" "+B.s((fim-40))+" "+B.s(((300-w)+2))+" "+B.s((fim-4))+" L"+B.s(((300-w)+34))+" "+B.s((fim+6))+" C"+B.s(((300-w)+24))+" 940 "+B.s(((300-w)+28))+" 890 "+B.s(((300-w)+40))+" 866Z"),sombra,0.72));
s=B.add(s,G.T(("M"+B.s(((300-w)-4))+" 848 C"+B.s((300-B.mul(w,0.45)))+" 866 "+B.s((300+B.mul(w,0.45)))+" 866 "+B.s(((300+w)+4))+" 848"),sombra,4.8));
return B.add(B.add(s,G.T(("M300 850 C296 910 300 "+B.s((fim-40))+" 296 "+B.s((fim+8))),dobra,2.8,0.78)),G.T(("M"+B.s((300-w))+" "+B.s((fim-16))+" C260 "+B.s((fim+2))+" 340 "+B.s((fim+2))+" "+B.s((300+w))+" "+B.s((fim-16))),barra,6.5));
}),["cor", "sombra", "dobra", "barra", "pk", "corpo", "longa"]);
G.sapatos_sentado=B.def((function(tipo,cor,pk,corpo){var af,ca,cj,ct,dx,m,s,x;;[ct,cj,ca,af]=B.it(B.at(G.PERNA,corpo));
af=((B.eq(tipo,"calca"))?(B.max(af,48)+4):B.max(B.mul(af,0.8),34));
s="";
for(m of B.it([(-1),1])){x=(300+B.mul(m,(af+2)));
if((B.eq(tipo,"sandalia"))){s=B.add(s,G.P(("M"+B.s((x-21))+" 1026 C"+B.s((x-23))+" 1044 "+B.s((x-31))+" 1048 "+B.s((x-29))+" 1056 C"+B.s((x-24))+" 1068 "+B.s((x+24))+" 1068 "+B.s((x+29))+" 1056 C"+B.s((x+31))+" 1048 "+B.s((x+23))+" 1044 "+B.s((x+21))+" 1026Z"),pk["b"],3.0));
s=B.add(s,G.F(("M"+B.s((x-26))+" 1054 C"+B.s((x-16))+" 1062 "+B.s((x+16))+" 1062 "+B.s((x+26))+" 1054 C"+B.s((x+20))+" 1066 "+B.s((x-20))+" 1066 "+B.s((x-26))+" 1054Z"),pk["s"],0.38));
for(dx of B.it([(-15),(-5),5,16])){s=B.add(s,G.T(("M"+B.s(B.add(x,dx))+" 1051 v7"),pk["s"],2.0,0.62));
}
s=B.add(s,G.P(("M"+B.s((x-30))+" 1058 C"+B.s((x-12))+" 1068 "+B.s((x+12))+" 1068 "+B.s((x+30))+" 1058 L"+B.s((x+29))+" 1066 C"+B.s((x+12))+" 1074 "+B.s((x-12))+" 1074 "+B.s((x-29))+" 1066Z"),"#5A3118",2.4));
s=B.add(s,G.P(("M"+B.s((x-25))+" 1038 C"+B.s((x-10))+" 1029 "+B.s((x+10))+" 1029 "+B.s((x+25))+" 1038 L"+B.s((x+26))+" 1045 C"+B.s((x+10))+" 1037 "+B.s((x-10))+" 1037 "+B.s((x-26))+" 1045Z"),"#7A4424",2.2));
s=B.add(s,G.T(("M"+B.s((x-16))+" 1036 C"+B.s((x-4))+" 1032 "+B.s((x+8))+" 1032 "+B.s((x+16))+" 1036"),"#A86A42",2.0,0.55));
}else{s=B.add(s,G.P(("M"+B.s((x-21))+" 1030 C"+B.s((x-23))+" 1040 "+B.s((x-36))+" 1044 "+B.s((x-34))+" 1056 C"+B.s((x-28))+" 1068 "+B.s((x+28))+" 1068 "+B.s((x+34))+" 1056 C"+B.s((x+36))+" 1044 "+B.s((x+23))+" 1040 "+B.s((x+21))+" 1030Z"),cor,3.0));
s=B.add(s,G.F(("M"+B.s((x-32))+" 1058 C"+B.s((x-14))+" 1068 "+B.s((x+14))+" 1068 "+B.s((x+32))+" 1058 L"+B.s((x+28))+" 1066 C"+B.s((x+12))+" 1071 "+B.s((x-12))+" 1071 "+B.s((x-28))+" 1066Z"),"#000",0.38));
s=B.add(s,B.add(G.T(("M"+B.s((x-17))+" 1046 q17-6 34 0"),"#FFFFFF",2.5,0.34),G.E(x,1054,14,3.5,"#FFFFFF",0,0.18)));
}
}
return s;
}),["tipo", "cor", "pk", "corpo"]);
G.tranca=B.def((function(c,cl,x0=214,y0=352,x1=238,y1=556,w0=25,w1=13,fita="#D9A93C"){var a,b,cx,d,dy,esc,h,i,m,n,s,ww,y;n=7;
h=((y1-y0)/n);
esc=G.mix(c,"#120804",0.36);
cx=((y)=>B.add(x0,(B.mul((x1-x0),(y-y0))/(y1-y0))));
ww=((y)=>B.add(w0,(B.mul((w1-w0),(y-y0))/(y1-y0))));
d=("M"+B.f((cx(y0)-B.mul(ww(y0),0.7)),".1f")+" "+B.s(y0));
for(i of B.it(B.range(n))){;[a,b]=B.it([B.add(y0,B.mul(i,h)),B.add(y0,B.mul((i+1),h))]);
d=(d+(" C"+B.f((cx(a)-B.mul(ww(a),1.45)),".1f")+" "+B.f(B.add(a,B.mul(h,0.25)),".1f")+" "+B.f((cx(b)-B.mul(ww(b),1.35)),".1f")+" "+B.f((b-B.mul(h,0.1)),".1f")+" "+B.f((cx(b)-B.mul(ww(b),0.72)),".1f")+" "+B.f(b,".1f")));
}
d=(d+(" L"+B.f(B.add(cx(y1),B.mul(w1,0.72)),".1f")+" "+B.s(y1)));
for(i of B.it(B.range((n-1),(-1),(-1)))){;[a,b]=B.it([B.add(y0,B.mul(i,h)),B.add(y0,B.mul((i+1),h))]);
d=(d+(" C"+B.f(B.add(cx(b),B.mul(ww(b),1.35)),".1f")+" "+B.f((b-B.mul(h,0.1)),".1f")+" "+B.f(B.add(cx(a),B.mul(ww(a),1.45)),".1f")+" "+B.f(B.add(a,B.mul(h,0.25)),".1f")+" "+B.f(B.add(cx(a),B.mul(ww(a),0.72)),".1f")+" "+B.f(a,".1f")));
}
s=G.P((d+"Z"),c,2.9);
for(i of B.it(B.range(n))){a=B.add(y0,B.mul(i,h));
for([m,dy] of B.it([[(-1),0],[1,B.mul(h,0.5)]])){y=B.add(a,dy);
if(((B.add(y,B.mul(h,0.95))>(y1+4)))){continue;
}
s=B.add(s,G.T(("M"+B.f(B.add(cx(y),B.mul(B.mul(m,ww(y)),0.82)),".1f")+" "+B.f((y+2),".1f")+" C"+B.f(B.add(cx(y),B.mul(B.mul(m,ww(y)),0.76)),".1f")+" "+B.f(B.add(y,B.mul(h,0.55)),".1f")+" "+B.f(B.add(cx(y),B.mul(B.mul(m,ww(y)),0.28)),".1f")+" "+B.f(B.add(y,B.mul(h,0.82)),".1f")+" "+B.f((cx(B.add(y,h))-B.mul(B.mul(m,ww(y)),0.12)),".1f")+" "+B.f(B.add(y,B.mul(h,0.94)),".1f")),esc,3.8,0.62));
s=B.add(s,G.T(("M"+B.f(B.add(cx(y),B.mul(B.mul(m,ww(y)),0.84)),".1f")+" "+B.f((y+2),".1f")+" C"+B.f(B.add(cx(y),B.mul(B.mul(m,ww(y)),0.8)),".1f")+" "+B.f(B.add(y,B.mul(h,0.55)),".1f")+" "+B.f(B.add(cx(y),B.mul(B.mul(m,ww(y)),0.3)),".1f")+" "+B.f(B.add(y,B.mul(h,0.8)),".1f")+" "+B.f((cx(B.add(y,h))-B.mul(B.mul(m,ww(y)),0.12)),".1f")+" "+B.f(B.add(y,B.mul(h,0.92)),".1f")),G.L,2.1,0.72));
s=B.add(s,G.T(("M"+B.f(B.add(cx(y),B.mul(B.mul(m,ww(y)),0.54)),".1f")+" "+B.f((y+6),".1f")+" C"+B.f(B.add(cx(y),B.mul(B.mul(m,ww(y)),0.48)),".1f")+" "+B.f(B.add(y,B.mul(h,0.38)),".1f")+" "+B.f(B.add(cx(y),B.mul(B.mul(m,ww(y)),0.22)),".1f")+" "+B.f(B.add(y,B.mul(h,0.55)),".1f")+" "+B.f(B.add(cx(y),B.mul(m,1)),".1f")+" "+B.f(B.add(y,B.mul(h,0.66)),".1f")),cl,2.6,0.78));
}
}
s=B.add(s,B.add(G.P(("M"+B.f((x1-B.mul(w1,0.9)),".1f")+" "+B.s(y1)+" h"+B.f(B.mul(w1,1.8),".1f")+" v14 h"+B.f(B.mul((-w1),1.8),".1f")+"Z"),fita,2.4),G.F(("M"+B.f((x1-B.mul(w1,0.7)),".1f")+" "+B.s((y1+3))+" h"+B.f(B.mul(w1,1.4),".1f")+" v4 h"+B.f(B.mul((-w1),1.4),".1f")+"Z"),"#FFF6CC",0.45)));
return B.add(s,G.P(("M"+B.f((x1-B.mul(w1,0.8)),".1f")+" "+B.s((y1+14))+" C"+B.f((x1-B.mul(w1,1.3)),".1f")+" "+B.s((y1+38))+" "+B.f((x1-B.mul(w1,0.6)),".1f")+" "+B.s((y1+52))+" "+B.s((x1+2))+" "+B.s((y1+64))+" C"+B.s(x1)+" "+B.s((y1+46))+" "+B.f(B.add(x1,B.mul(w1,0.6)),".1f")+" "+B.s((y1+46))+" "+B.f(B.add(x1,B.mul(w1,0.7)),".1f")+" "+B.s((y1+58))+" C"+B.f(B.add(x1,B.mul(w1,1.3)),".1f")+" "+B.s((y1+42))+" "+B.f(B.add(x1,B.mul(w1,1.2)),".1f")+" "+B.s((y1+26))+" "+B.f(B.add(x1,B.mul(w1,0.8)),".1f")+" "+B.s((y1+14))+"Z"),c,2.6));
}),["c", "cl", "x0", "y0", "x1", "y1", "w0", "w1", "fita"]);
G.CINZA="#CFCBC4";
G.grisalhar=B.def((function(frag,base,nivel,uid,lados=[[214,205],[386,205]],ry=62,barba=false){var clip,ds,dx,dy,f,finas,i,m,macias,op,rx,ry_,s,x,y;if((!B.t(nivel) || !B.t(frag))){return frag;
}
ds=B.M.findall(G.re,B.mod("<path d=\"([^\"]+)\" fill=\"(?:%s|url\\(#[^)]+\\))\"",base),frag);
if(!B.t(ds)){ds=B.M.findall(G.re,"<path d=\"([^\"]+)\"",frag);
}
if(!B.t(ds)){return frag;
}
clip=((("<clipPath id=\"gt"+B.s(uid)+"\">")+B.M.join("",(()=>{const __r=[];for(const d of B.it(B.sl(ds,null,8,null))){__r.push(("<path d=\""+B.s(d)+"\"/>"));}return __r;})()))+"</clipPath>");
if((B.eq(nivel,"temporas"))){s=(clip+("<radialGradient id=\"gr"+B.s(uid)+"\"><stop offset=\"0\" stop-color=\"#EAE7E2\" stop-opacity=\"1\"/><stop offset=\".58\" stop-color=\"#D6D2CB\" stop-opacity=\".82\"/><stop offset=\"1\" stop-color=\"#CFCBC4\" stop-opacity=\"0\"/></radialGradient><g clip-path=\"url(#gt"+B.s(uid)+")\">"));
for([x,y] of B.it(lados)){s=(s+("<ellipse cx=\""+B.s(x)+"\" cy=\""+B.s(y)+"\" rx=\"28\" ry=\""+B.f(B.mul(ry,0.86),".0f")+"\" fill=\"url(#gr"+B.s(uid)+")\" opacity=\".86\"/>"));
for(dy of B.it([(-22),(-6),10,24])){s=B.add(s,G.T(("M"+B.s((x-10))+" "+B.s(B.add(y,dy))+" q10 10 20 2"),"#F4F1EC",2.0,0.62));
}
}
return (B.add(frag,s)+"</g>");
}
;[f,op]=B.it(B.at(({["pouco"]:[0.15,0.42],["meio"]:[0.38,0.56],["muito"]:[0.65,0.72]}),nivel));
frag=B.M.replace(B.M.replace(frag,("fill=\""+B.s(base)+"\""),("fill=\""+B.s(G.mix(base,G.CINZA,f))+"\"")),("stop-color=\""+B.s(base)+"\""),("stop-color=\""+B.s(G.mix(base,G.CINZA,f))+"\""));
macias="";
finas="";
if(B.t(barba)){for([x,y,rx,ry_] of B.it([[262,372,15,40],[338,372,15,40],[300,406,18,36]])){macias=(macias+("<ellipse cx=\""+B.s(x)+"\" cy=\""+B.s(y)+"\" rx=\""+B.s(rx)+"\" ry=\""+B.s(ry_)+"\"/>"));
}
for([i,dx] of B.it(B.enumerate([(-60),(-42),(-24),(-8),8,24,42,60,(-68),68]))){finas=(finas+("<path d=\"M"+B.s((300+dx))+" "+B.s((336+B.mod(B.mul(i,7),24)))+" q"+B.f(B.mul(dx,0.07),".0f")+" 22 "+B.f(B.mul((-dx),0.08),".0f")+" "+B.s((36+B.mod(B.mul(i,5),18)))+"\"/>"));
}
}else{for([i,dx] of B.it(B.enumerate([(-74),(-26),34,82,(-106),108]))){m=(((dx>0))?1:(-1));
macias=(macias+("<path d=\"M"+B.f((300+B.mul(dx,0.32)),".0f")+" "+B.s((92+B.mul(B.mod(i,3),8)))+" C"+B.f((300+B.mul(dx,0.88)),".0f")+" 102 "+B.s(B.add((300+dx),B.mul(m,6)))+" 160 "+B.s(B.add((300+dx),B.mul(m,4)))+" "+B.s((226+B.mul(B.mod(i,2),36)))+" S"+B.f((300+B.mul(dx,0.88)),".0f")+" 372 "+B.s(B.add((300+dx),B.mul(m,10)))+" 450\" fill=\"none\" stroke=\"#EAE7E2\" stroke-width=\"11\"/>"));
}
for([i,dx] of B.it(B.enumerate([(-64),(-44),(-14),10,48,68,(-90),94,(-116),116]))){m=(((dx>0))?1:(-1));
finas=(finas+("<path d=\"M"+B.f((300+B.mul(dx,0.42)),".0f")+" "+B.s((96+B.mod(B.mul(i,13),36)))+" Q"+B.f((300+B.mul(dx,0.92)),".0f")+" "+B.s((112+B.mod(B.mul(i,7),28)))+" "+B.s(B.add((300+dx),B.mul(m,4)))+" "+B.s((168+B.mod(B.mul(i,17),56)))+"\"/>"));
}
}
return ((B.add(frag,clip)+("<g clip-path=\"url(#gt"+B.s(uid)+")\"><g opacity=\""+B.f(B.mul(op,0.55),".2f")+"\" fill=\"#E4E1DB\" stroke-linecap=\"round\">"+B.s(macias)+"</g>"))+("<g fill=\"none\" stroke=\"#F0EDE8\" stroke-width=\"2.1\" stroke-linecap=\"round\" opacity=\""+B.s(op)+"\">"+B.s(finas)+"</g></g>"));
}),["frag", "base", "nivel", "uid", "lados", "ry", "barba"]);
G.EXPR=({["serena"]:[29,326,330,0,0,0,0],["sorriso"]:[37,318,335,0,0,0,0],["gentil"]:[34,321,333,0,0,0,6],["serio"]:[27,331,330,0,0,0,0],["meio"]:[33,322,332,0,0,0,12],["largo"]:[48,315,337,0,0,0,0],["dentes"]:[35,320,324,20,1,0,0],["riso"]:[42,316,322,36,1,1,0],["aberto"]:[48,314,319,42,1,1,0],["contente"]:[30,321,328,15,1,0,0],["cerrado"]:[40,319,322,22,2,0,0],["timido"]:[20,327,333,0,0,0,0],["torto"]:[31,328,327,0,0,0,(-11)],["triste"]:[27,336,328,0,0,0,0],["dentes_cima"]:[35,320,326,13,1,0,0]});
G.LABIOS=({["finos"]:["Finos",2.2,3.4,1.0],["medios"]:["Médios",7.2,11.2,1.0],["carnudos"]:["Carnudos",14.5,19.5,1.05],["coracao"]:["Coração",16,12,0.8],["largos"]:["Boca larga",8,13,1.28],["pequenos"]:["Boca pequena",10.5,12.5,0.68],["inferior"]:["De baixo cheio",3.5,22,1.0],["superior"]:["De cima cheio",17,6.5,1.0]});
G.BOCA_NOMES=({["serena"]:"Serena",["sorriso"]:"Sorrindo",["gentil"]:"Sorriso gentil",["largo"]:"Sorriso largo",["meio"]:"Meio sorriso",["torto"]:"Boca torta",["timido"]:"Tímido",["serio"]:"Séria",["triste"]:"Tristonha",["oracao"]:"Em oração",["dentes"]:"Com dentes",["dentes_cima"]:"Dentes de cima",["contente"]:"Contente",["cerrado"]:"Sorriso aberto",["riso"]:"Gargalhada",["aberto"]:"Sorrisão",["surpresa"]:"Surpresa",["cantando"]:"Cantando",["bico"]:"Biquinho",["concentrado"]:"Concentrado"});
G._boca_n=0;
G.boca=B.def((function(k,lab,pk,fem,cova=true){var ab,assim,base,cid,claro,cor,dentes,dx,esc,fw,hole,hw,interior,ling,lo,meio,nome,r,rx,ry,s,sup,t,th,tl,tu,uid,up,w,x0,x1,y0,y1,yc,ym;G._boca_n=(G._boca_n+1);
;[nome,tu,tl,fw]=B.it(B.at(G.LABIOS,lab));
cor=pk["labio"];
sup=G.mix(cor,"#3A140C",0.1);
claro=G.mix(cor,"#FFFFFF",0.22);
esc="#4E1C18";
if((B.in_(k,["surpresa","cantando","concentrado","bico","oracao"]))){t=(B.add(tu,tl)/2);
if((B.eq(k,"surpresa"))){rx=(11+B.mul(t,0.18));
ry=(13+B.mul(t,0.22));
up=("M"+B.f((300-B.mul(rx,1.3)),".1f")+" 331 C"+B.f((300-B.mul(rx,0.7)),".1f")+" "+B.f((316-B.mul(tu,0.6)),".1f")+" 296 "+B.f((314-B.mul(tu,0.5)),".1f")+" 300 "+B.f((319-B.mul(tu,0.35)),".1f")+" C304 "+B.f((314-B.mul(tu,0.5)),".1f")+" "+B.f((300+B.mul(rx,0.7)),".1f")+" "+B.f((316-B.mul(tu,0.6)),".1f")+" "+B.f((300+B.mul(rx,1.3)),".1f")+" 331 C"+B.f((300+B.mul(rx,0.8)),".1f")+" 325 "+B.f((300-B.mul(rx,0.8)),".1f")+" 325 "+B.f((300-B.mul(rx,1.3)),".1f")+" 331Z");
lo=("M"+B.f((300-B.mul(rx,1.2)),".1f")+" 332 C"+B.f((300-B.mul(rx,0.8)),".1f")+" "+B.f(B.add((339+B.mul(ry,0.9)),B.mul(tl,0.5)),".1f")+" "+B.f((300+B.mul(rx,0.8)),".1f")+" "+B.f(B.add((339+B.mul(ry,0.9)),B.mul(tl,0.5)),".1f")+" "+B.f((300+B.mul(rx,1.2)),".1f")+" 332 C"+B.f((300+B.mul(rx,0.6)),".1f")+" "+B.f((336+B.mul(ry,0.55)),".1f")+" "+B.f((300-B.mul(rx,0.6)),".1f")+" "+B.f((336+B.mul(ry,0.55)),".1f")+" "+B.f((300-B.mul(rx,1.2)),".1f")+" 332Z");
hole=("M"+B.f((300-rx),".1f")+" 331 C"+B.f((300-B.mul(rx,0.6)),".1f")+" "+B.f((331-B.mul(ry,0.6)),".1f")+" "+B.f((300+B.mul(rx,0.6)),".1f")+" "+B.f((331-B.mul(ry,0.6)),".1f")+" "+B.f((300+rx),".1f")+" 331 C"+B.f((300+B.mul(rx,0.6)),".1f")+" "+B.f((331+B.mul(ry,0.7)),".1f")+" "+B.f((300-B.mul(rx,0.6)),".1f")+" "+B.f((331+B.mul(ry,0.7)),".1f")+" "+B.f((300-rx),".1f")+" 331Z");
return B.add(B.add(B.add(B.add(G.F(hole,"#4B1714"),G.F(up,sup)),G.F(lo,claro)),G.T(hole,esc,2.4)),G.E(300,B.add((331+B.mul(ry,0.35)),B.mul(tl,0.3)),B.mul(rx,0.35),1.6,"#fff",0,0.32));
}
if((B.eq(k,"cantando"))){w=B.mul(19,fw);
yc=324;
base=(356+B.mul(t,0.3));
hole=("M"+B.f((300-w),".1f")+" "+B.s((yc+3))+" C"+B.f((300-B.mul(w,0.55)),".1f")+" "+B.s((yc-6))+" "+B.f((300+B.mul(w,0.55)),".1f")+" "+B.s((yc-6))+" "+B.f((300+w),".1f")+" "+B.s((yc+3))+" C"+B.f((300+B.mul(w,0.85)),".1f")+" "+B.f(base,".1f")+" "+B.f((300-B.mul(w,0.85)),".1f")+" "+B.f(base,".1f")+" "+B.f((300-w),".1f")+" "+B.s((yc+3))+"Z");
up=("M"+B.f(((300-w)-3),".1f")+" "+B.s((yc+4))+" C"+B.f((300-B.mul(w,0.6)),".1f")+" "+B.f(((yc-B.mul(tu,1.1))-4),".1f")+" 294 "+B.f(((yc-tu)-4),".1f")+" 300 "+B.f(((yc-B.mul(tu,0.5))-2),".1f")+" C306 "+B.f(((yc-tu)-4),".1f")+" "+B.f((300+B.mul(w,0.6)),".1f")+" "+B.f(((yc-B.mul(tu,1.1))-4),".1f")+" "+B.f(((300+w)+3),".1f")+" "+B.s((yc+4))+" C"+B.f((300+B.mul(w,0.5)),".1f")+" "+B.s((yc-2))+" "+B.f((300-B.mul(w,0.5)),".1f")+" "+B.s((yc-2))+" "+B.f(((300-w)-3),".1f")+" "+B.s((yc+4))+"Z");
lo=("M"+B.f((300-w),".1f")+" "+B.s((yc+4))+" C"+B.f((300-B.mul(w,0.7)),".1f")+" "+B.f(base,".1f")+" "+B.f((300+B.mul(w,0.7)),".1f")+" "+B.f(base,".1f")+" "+B.f((300+w),".1f")+" "+B.s((yc+4))+" C"+B.f((300+B.mul(w,0.75)),".1f")+" "+B.f(B.add(base,B.mul(tl,1.1)),".1f")+" "+B.f((300-B.mul(w,0.75)),".1f")+" "+B.f(B.add(base,B.mul(tl,1.1)),".1f")+" "+B.f((300-w),".1f")+" "+B.s((yc+4))+"Z");
cid=("bca"+B.s(G._boca_n));
s=(G.F(hole,"#4B1714")+("<clipPath id=\""+B.s(cid)+"\"><path d=\""+B.s(hole)+"\"/></clipPath><g clip-path=\"url(#"+B.s(cid)+")\">"));
s=B.add(s,G.F(("M"+B.f((300-w),".1f")+" "+B.s((yc-2))+" H"+B.f((300+w),".1f")+" V"+B.s((yc+10))+" C"+B.f((300+B.mul(w,0.4)),".1f")+" "+B.s((yc+14))+" "+B.f((300-B.mul(w,0.4)),".1f")+" "+B.s((yc+14))+" "+B.f((300-w),".1f")+" "+B.s((yc+10))+"Z"),"#FFF8EE"));
s=B.add(s,(G.E(300,(base-2),B.mul(w,0.56),8,"#C85E58")+"</g>"));
return B.add(B.add(B.add(s,G.F(up,sup)),G.F(lo,claro)),G.T(hole,esc,2.8));
}
if((B.eq(k,"bico"))){up=("M283 331 C285 "+B.f((321-B.mul(tu,0.65)),".1f")+" 296 "+B.f((320-B.mul(tu,0.4)),".1f")+" 300 325 C304 "+B.f((320-B.mul(tu,0.4)),".1f")+" 315 "+B.f((321-B.mul(tu,0.65)),".1f")+" 317 331 C310 "+B.s(328)+" 290 "+B.s(328)+" 283 331Z");
lo=("M284 331 C292 330 308 330 316 331 C316 "+B.f((341+B.mul(tl,0.65)),".1f")+" 284 "+B.f((341+B.mul(tl,0.65)),".1f")+" 284 331Z");
return B.add(B.add(B.add(G.F(up,sup),G.F(lo,claro)),G.T("M284 331 Q300 334 316 331",esc,2.8)),G.E(302,(334+B.mul(tl,0.28)),5,1.8,"#FFFFFF",0,0.35));
}
if((B.eq(k,"oracao"))){w=B.mul(24,fw);
up=("M"+B.f((300-w),".1f")+" 330 C"+B.f((300-B.mul(w,0.58)),".1f")+" "+B.f((326-B.mul(tu,1.15)),".1f")+" 292 "+B.f((325-B.mul(tu,1.1)),".1f")+" 300 "+B.f((328-B.mul(tu,0.45)),".1f")+" C308 "+B.f((325-B.mul(tu,1.1)),".1f")+" "+B.f((300+B.mul(w,0.58)),".1f")+" "+B.f((326-B.mul(tu,1.15)),".1f")+" "+B.f((300+w),".1f")+" 330 C"+B.f((300+B.mul(w,0.45)),".1f")+" 329 "+B.f((300-B.mul(w,0.45)),".1f")+" 329 "+B.f((300-w),".1f")+" 330Z");
lo=("M"+B.f(((300-w)+2),".1f")+" 331 C"+B.f((300-B.mul(w,0.5)),".1f")+" 330 "+B.f((300+B.mul(w,0.5)),".1f")+" 330 "+B.f(((300+w)-2),".1f")+" 331 C"+B.f((300+B.mul(w,0.55)),".1f")+" "+B.f((334+B.mul(tl,1.2)),".1f")+" "+B.f((300-B.mul(w,0.55)),".1f")+" "+B.f((334+B.mul(tl,1.2)),".1f")+" "+B.f(((300-w)+2),".1f")+" 331Z");
return B.add(B.add(B.add(G.F(up,sup),G.F(lo,claro)),G.T(("M"+B.f((300-w),".1f")+" 330 Q300 333 "+B.f((300+w),".1f")+" 330"),esc,2.6)),G.E(300,331,7,2.2,"#4B1714"));
}
w=B.mul(21,fw);
up=("M"+B.f((300-w),".1f")+" 331 C"+B.f((300-B.mul(w,0.5)),".1f")+" "+B.f((327-B.mul(tu,0.9)),".1f")+" 295 "+B.f((326-B.mul(tu,0.7)),".1f")+" 300 "+B.f((329-B.mul(tu,0.4)),".1f")+" C305 "+B.f((326-B.mul(tu,0.7)),".1f")+" "+B.f((300+B.mul(w,0.5)),".1f")+" "+B.f((327-B.mul(tu,0.9)),".1f")+" "+B.f((300+w),".1f")+" 331Z");
lo=("M"+B.f(((300-w)+2),".1f")+" 331 H"+B.f(((300+w)-2),".1f")+" C"+B.f((300+B.mul(w,0.55)),".1f")+" "+B.f((334+B.mul(tl,0.95)),".1f")+" "+B.f((300-B.mul(w,0.55)),".1f")+" "+B.f((334+B.mul(tl,0.95)),".1f")+" "+B.f(((300-w)+2),".1f")+" 331Z");
return B.add(B.add(G.F(up,sup),G.F(lo,claro)),G.T(("M"+B.f((300-w),".1f")+" 331 H"+B.f((300+w),".1f")),esc,3.2));
}
;[hw,yc,ym,ab,dentes,ling,assim]=B.it(B.at(G.EXPR,k));
w=B.mul(hw,fw);
;[x0,x1]=B.it([(300-w),(300+w)]);
;[y0,y1]=B.it([B.add(yc,B.mul(assim,0.5)),(yc-B.mul(assim,0.5))]);
s="";
s=B.add(s,G.F(("M295 304 Q300 315 305 304 L303 317 Q300 319 297 317Z"),pk["s"],0.28));
if(B.t(ab)){base=B.add(ym,ab);
interior=("M"+B.f(x0,".1f")+" "+B.f(y0,".1f")+" C"+B.f((300-B.mul(w,0.5)),".1f")+" "+B.s(ym)+" "+B.f((300+B.mul(w,0.5)),".1f")+" "+B.s(ym)+" "+B.f(x1,".1f")+" "+B.f(y1,".1f")+" C"+B.f((300+B.mul(w,0.76)),".1f")+" "+B.f((base+3),".1f")+" "+B.f((300-B.mul(w,0.76)),".1f")+" "+B.f((base+3),".1f")+" "+B.f(x0,".1f")+" "+B.f(y0,".1f")+"Z");
uid=("bc"+B.s(G._boca_n));
s=B.add(s,(G.F(interior,"#561E1A")+("<clipPath id=\""+B.s(uid)+"\"><path d=\""+B.s(interior)+"\"/></clipPath><g clip-path=\"url(#"+B.s(uid)+")\">")));
if((B.eq(dentes,2))){s=B.add(s,B.add(G.F(("M"+B.f(x0,".1f")+" "+B.s((yc-6))+" H"+B.f(x1,".1f")+" V"+B.s((base+8))+" H"+B.f(x0,".1f")+"Z"),"#FFF9F0"),G.T(("M"+B.f(x0,".1f")+" "+B.s(yc)+" C"+B.f((300-B.mul(w,0.4)),".1f")+" "+B.f(B.add(ym,B.mul(ab,0.6)),".1f")+" "+B.f((300+B.mul(w,0.4)),".1f")+" "+B.f(B.add(ym,B.mul(ab,0.6)),".1f")+" "+B.f(x1,".1f")+" "+B.s(yc)),"#C2B2A4",2.5)));
}else{if(B.t(dentes)){th=(B.min(14,B.mul(ab,0.48))+4);
s=B.add(s,G.F(("M"+B.f(x0,".1f")+" "+B.s((yc-8))+" H"+B.f(x1,".1f")+" V"+B.f(B.add(ym,th),".1f")+" C"+B.f((300+B.mul(w,0.4)),".1f")+" "+B.f((B.add(ym,th)+5),".1f")+" "+B.f((300-B.mul(w,0.4)),".1f")+" "+B.f((B.add(ym,th)+5),".1f")+" "+B.f(x0,".1f")+" "+B.f(B.add(ym,th),".1f")+"Z"),"#FFF9F0"));
for(dx of B.it([(-11),0,11])){if(((B.abs(dx)<B.mul(w,0.65)))){s=B.add(s,G.T(("M"+B.s((300+dx))+" "+B.f((B.add(ym,th)-2),".1f")+" v4.5"),"#CFC0AE",1.2,0.42));
}
}
s=B.add(s,G.F(("M"+B.f(x0,".1f")+" "+B.f(y0,".1f")+" C"+B.f((300-B.mul(w,0.5)),".1f")+" "+B.s(ym)+" "+B.f((300+B.mul(w,0.5)),".1f")+" "+B.s(ym)+" "+B.f(x1,".1f")+" "+B.f(y1,".1f")+" V"+B.s((ym+5))+" C"+B.f((300+B.mul(w,0.5)),".1f")+" "+B.s((ym+4))+" "+B.f((300-B.mul(w,0.5)),".1f")+" "+B.s((ym+4))+" "+B.f(x0,".1f")+" "+B.f((y0+4),".1f")+"Z"),"#3A140C",0.2));
s=B.add(s,B.add(G.E((x0+3),(y0+4),6,8,"#2E0E08",0,0.26),G.E((x1-3),(y1+4),6,8,"#2E0E08",0,0.26)));
}
}
if(B.t(ling)){s=B.add(s,B.add(G.E(300,(base+3),B.mul(w,0.56),B.mul(ab,0.32),"#C85E58"),G.T(("M300 "+B.f((base-2),".1f")+" v8"),"#A8423C",1.6,0.45)));
}
s=(s+"</g>");
s=B.add(s,G.F(("M"+B.f((x0-2),".1f")+" "+B.f(y0,".1f")+" C"+B.f((300-B.mul(w,0.6)),".1f")+" "+B.f((ym-B.mul(tu,1.22)),".1f")+" 292 "+B.f((ym-B.mul(tu,1.26)),".1f")+" 300 "+B.f((ym-B.mul(tu,0.52)),".1f")+" C308 "+B.f((ym-B.mul(tu,1.26)),".1f")+" "+B.f((300+B.mul(w,0.6)),".1f")+" "+B.f((ym-B.mul(tu,1.22)),".1f")+" "+B.f((x1+2),".1f")+" "+B.f(y1,".1f")+" C"+B.f((300+B.mul(w,0.5)),".1f")+" "+B.s((ym+1))+" "+B.f((300-B.mul(w,0.5)),".1f")+" "+B.s((ym+1))+" "+B.f((x0-2),".1f")+" "+B.f(y0,".1f")+"Z"),sup));
s=B.add(s,G.F(("M"+B.f(x0,".1f")+" "+B.f(y0,".1f")+" C"+B.f((300-B.mul(w,0.76)),".1f")+" "+B.f((base+3),".1f")+" "+B.f((300+B.mul(w,0.76)),".1f")+" "+B.f((base+3),".1f")+" "+B.f(x1,".1f")+" "+B.f(y1,".1f")+" C"+B.f((300+B.mul(w,0.68)),".1f")+" "+B.f(B.add((base+3),B.mul(tl,1.15)),".1f")+" "+B.f((300-B.mul(w,0.68)),".1f")+" "+B.f(B.add((base+3),B.mul(tl,1.15)),".1f")+" "+B.f(x0,".1f")+" "+B.f(y0,".1f")+"Z"),claro));
s=B.add(s,G.T(("M293 "+B.f((ym-B.mul(tu,0.82)),".1f")+" Q300 "+B.f((ym-B.mul(tu,0.46)),".1f")+" 307 "+B.f((ym-B.mul(tu,0.82)),".1f")),"#FFFFFF",1.6,0.22));
s=B.add(s,G.T(interior,esc,2.8));
if(((tl>9))){s=B.add(s,G.E((300+B.mul(w,0.14)),B.add((base+3),B.mul(tl,0.52)),B.mul(w,0.18),B.mul(tl,0.12),"#FFFFFF",0,0.34));
}
}else{meio=B.add(ym,B.mul((ym-yc),0.35));
s=B.add(s,G.F(("M"+B.f(x0,".1f")+" "+B.f(y0,".1f")+" C"+B.f((300-B.mul(w,0.62)),".1f")+" "+B.f((meio-B.mul(tu,1.38)),".1f")+" 291 "+B.f((meio-B.mul(tu,1.42)),".1f")+" 300 "+B.f((meio-B.mul(tu,0.56)),".1f")+" C309 "+B.f((meio-B.mul(tu,1.42)),".1f")+" "+B.f((300+B.mul(w,0.62)),".1f")+" "+B.f((meio-B.mul(tu,1.38)),".1f")+" "+B.f(x1,".1f")+" "+B.f(y1,".1f")+" C"+B.f((300+B.mul(w,0.5)),".1f")+" "+B.f((meio+2),".1f")+" "+B.f((300-B.mul(w,0.5)),".1f")+" "+B.f((meio+2),".1f")+" "+B.f(x0,".1f")+" "+B.f(y0,".1f")+"Z"),sup));
s=B.add(s,G.F(("M"+B.f((x0+2),".1f")+" "+B.f((y0+1),".1f")+" C"+B.f((300-B.mul(w,0.5)),".1f")+" "+B.f((meio+2),".1f")+" "+B.f((300+B.mul(w,0.5)),".1f")+" "+B.f((meio+2),".1f")+" "+B.f((x1-2),".1f")+" "+B.f((y1+1),".1f")+" C"+B.f((300+B.mul(w,0.62)),".1f")+" "+B.f(B.add(meio,B.mul(tl,1.38)),".1f")+" "+B.f((300-B.mul(w,0.62)),".1f")+" "+B.f(B.add(meio,B.mul(tl,1.38)),".1f")+" "+B.f((x0+2),".1f")+" "+B.f((y0+1),".1f")+"Z"),claro));
s=B.add(s,G.T(("M293 "+B.f((meio-B.mul(tu,0.9)),".1f")+" Q300 "+B.f((meio-B.mul(tu,0.5)),".1f")+" 307 "+B.f((meio-B.mul(tu,0.9)),".1f")),"#FFFFFF",1.6,0.22));
s=B.add(s,G.T(("M"+B.f(x0,".1f")+" "+B.f(y0,".1f")+" C"+B.f((300-B.mul(w,0.5)),".1f")+" "+B.f((meio+2),".1f")+" "+B.f((300+B.mul(w,0.5)),".1f")+" "+B.f((meio+2),".1f")+" "+B.f(x1,".1f")+" "+B.f(y1,".1f")),esc,3.3));
s=B.add(s,B.add(G.E(x0,y0,2.4,2.4,esc,0,0.52),G.E(x1,y1,2.4,2.4,esc,0,0.52)));
if(((tl>9))){s=B.add(s,G.E((300+B.mul(w,0.18)),B.add(meio,B.mul(tl,0.62)),B.mul(w,0.2),B.mul(tl,0.13),"#FFFFFF",0,0.36));
}
s=B.add(s,G.F(("M290 "+B.f(B.add(meio,B.mul(tl,1.4)),".1f")+" Q300 "+B.f(B.add(meio,B.mul(tl,1.75)),".1f")+" 310 "+B.f(B.add(meio,B.mul(tl,1.4)),".1f")+" Q300 "+B.f(B.add(meio,B.mul(tl,1.55)),".1f")+" 290 "+B.f(B.add(meio,B.mul(tl,1.4)),".1f")+"Z"),pk["s"],0.45));
}
if((B.t(cova) && (B.in_(k,["sorriso","gentil","largo","meio","riso","aberto","cerrado"])))){r=("M"+B.f((x1+4),".1f")+" "+B.f((y1-7),".1f")+" q3 7 -2 13");
if((!B.in_(k,["meio","gentil"]))){r=(r+(" M"+B.f((x0-4),".1f")+" "+B.f((y0-7),".1f")+" q-3 7 2 13"));
}
s=B.add(s,G.T(r,pk["s"],2.6,0.75));
}
return s;
}),["k", "lab", "pk", "fem", "cova"]);
G.NARIZ_NOMES=({["natural"]:"Natural",["fino"]:"Fino",["largo"]:"Largo",["muito_largo"]:"Bem largo",["alto"]:"Alto",["grande"]:"Grande",["comprido"]:"Comprido",["pequeno"]:"Pequeno",["arrebitado"]:"Arrebitado",["aquilino"]:"Aquilino",["grego"]:"Reto clássico",["delicado"]:"Delicado",["achatado"]:"Achatado",["quebrado"]:"Marcante",["redondo"]:"Redondo",["batata"]:"Largo redondo",["marcado"]:"Esculpido"});
G._nariz_base=B.def((function(pk,yb,yt,w,asa,narina,ponta_y,curva=0){var l,nar,r,sb,sc;sb=pk["s"];
sc=G.mix(sb,"#3A1608",0.32);
l=pk["l"];
nar=G.mix(sb,"#2A1006",0.55);
r="";
r=B.add(r,G.F(("M"+B.f((300-B.mul(w,0.45)),".1f")+" "+B.s(yb)+" C"+B.f(B.add((300-B.mul(w,0.55)),curva),".1f")+" "+B.f((B.add(yb,yt)/2),".1f")+" "+B.f((300-B.mul(w,0.8)),".1f")+" "+B.s((yt-8))+" "+B.f((300-B.mul(w,0.9)),".1f")+" "+B.s(ponta_y)+" L"+B.f((300-B.mul(w,0.1)),".1f")+" "+B.s((ponta_y+2))+" C"+B.f(B.add((300-B.mul(w,0.15)),curva),".1f")+" "+B.s((yt-10))+" "+B.f((300-B.mul(w,0.15)),".1f")+" "+B.f((B.add(yb,yt)/2),".1f")+" "+B.f((300-B.mul(w,0.2)),".1f")+" "+B.s(yb)+"Z"),sb,0.4));
r=B.add(r,G.F(("M"+B.f((300-B.mul(asa,0.7)),".1f")+" "+B.s((ponta_y-1))+" Q300 "+B.s((ponta_y+9))+" "+B.f((300+B.mul(asa,0.7)),".1f")+" "+B.s((ponta_y-1))+" Q300 "+B.s((ponta_y+4))+" "+B.f((300-B.mul(asa,0.7)),".1f")+" "+B.s((ponta_y-1))+"Z"),sb,0.58));
r=B.add(r,G.T(("M"+B.f((300-B.mul(w,0.55)),".1f")+" "+B.s((yb+8))+" C"+B.f(B.add((300-B.mul(w,0.6)),curva),".1f")+" "+B.s((yt-10))+" "+B.f((300-B.mul(w,0.8)),".1f")+" "+B.s((yt-2))+" "+B.f((300-B.mul(w,0.7)),".1f")+" "+B.s((ponta_y-2))),sc,2.1,0.34));
r=B.add(r,G.T(("M"+B.f((300-asa),".1f")+" "+B.s((ponta_y-9))+" C"+B.f(((300-asa)-4),".1f")+" "+B.s((ponta_y-1))+" "+B.f(((300-asa)+1),".1f")+" "+B.s((ponta_y+4))+" "+B.f((300-B.mul(asa,0.42)),".1f")+" "+B.s((ponta_y+2))+" M"+B.f((300+asa),".1f")+" "+B.s((ponta_y-9))+" C"+B.f(((300+asa)+4),".1f")+" "+B.s((ponta_y-1))+" "+B.f(((300+asa)-1),".1f")+" "+B.s((ponta_y+4))+" "+B.f((300+B.mul(asa,0.42)),".1f")+" "+B.s((ponta_y+2))),sc,2.6,0.78));
r=B.add(r,G.T(("M"+B.f((300-B.mul(w,0.45)),".1f")+" "+B.s((ponta_y+3))+" Q300 "+B.s((ponta_y+6.5))+" "+B.f((300+B.mul(w,0.45)),".1f")+" "+B.s((ponta_y+3))),sc,2.5,0.75));
if(((narina>0))){r=B.add(r,B.add(G.E((300-B.mul(asa,0.52)),(ponta_y+1),narina,B.mul(narina,0.52),nar,0,0.64),G.E((300+B.mul(asa,0.52)),(ponta_y+1),narina,B.mul(narina,0.52),nar,0,0.64)));
}
r=B.add(r,B.add(B.add(G.E(300,(ponta_y-4),B.max(4.5,B.mul(w,0.65)),B.max(4.5,B.mul(w,0.55)),l,0,0.58),G.E(301,(ponta_y-5),B.max(2.2,B.mul(w,0.28)),B.max(2.2,B.mul(w,0.24)),l,0,0.72)),G.T(("M"+B.s((300+1.5))+" "+B.s((yb+12))+" L"+B.s((300+1.5))+" "+B.s((ponta_y-12))),l,3.0,0.46)));
return r;
}),["pk", "yb", "yt", "w", "asa", "narina", "ponta_y", "curva"]);
G.nariz=B.def((function(k,pk){var l,nar,sb,sc;sb=pk["s"];
sc=G.mix(sb,"#3A1608",0.32);
l=pk["l"];
nar=G.mix(sb,"#2A1006",0.55);
if((B.eq(k,"natural"))){return G._nariz_base(pk,240,282,8.5,14,4.2,292);
}
if((B.eq(k,"fino"))){return G._nariz_base(pk,242,282,6,10.5,3.2,292);
}
if((B.eq(k,"largo"))){return G._nariz_base(pk,236,280,11.5,19.5,5.4,293);
}
if((B.eq(k,"muito_largo"))){return G._nariz_base(pk,242,280,13.5,24,6.2,294);
}
if((B.eq(k,"alto"))){return G._nariz_base(pk,222,282,8,14,4.0,294);
}
if((B.eq(k,"grande"))){return G._nariz_base(pk,232,284,12,20,5.2,296);
}
if((B.eq(k,"comprido"))){return G._nariz_base(pk,226,288,7.5,13,3.8,300);
}
if((B.eq(k,"pequeno"))){return G._nariz_base(pk,256,280,6,10,2.8,288);
}
if((B.eq(k,"arrebitado"))){return B.add(G._nariz_base(pk,244,274,7.5,13,4.2,284,(-1.5)),G.E(300,278,6.5,5,l,0,0.6));
}
if((B.eq(k,"aquilino"))){return G._nariz_base(pk,228,282,8.5,13.5,3.8,295,6.5);
}
if((B.eq(k,"grego"))){return B.add(G._nariz_base(pk,216,280,7,12,3.4,292),G.T("M297 216 L296 286 M303 216 L304 284",sb,2,0.45));
}
if((B.eq(k,"delicado"))){return G._nariz_base(pk,250,280,5.5,10,2.4,289);
}
if((B.eq(k,"achatado"))){return G._nariz_base(pk,248,278,12,21,5.2,289);
}
if((B.eq(k,"quebrado"))){return B.add(G._nariz_base(pk,232,280,9,14,4.2,293,4),G.T("M296 248 q6 6 -4 14",sc,2.4,0.65));
}
if((B.eq(k,"redondo"))){return B.add(G._nariz_base(pk,246,278,10.5,16,4.0,291),G.E(300,283,9.5,8,l,0,0.48));
}
if((B.eq(k,"batata"))){return B.add(G._nariz_base(pk,244,280,12.5,20,4.6,294),G.E(300,285,11,9,l,0,0.5));
}
if((B.eq(k,"marcado"))){return B.add(G._nariz_base(pk,232,282,9.5,16,4.6,294),G.T("M309 236 C308 260 310 274 314 282",sb,2.6,0.55));
}
return G._nariz_base(pk,240,282,8.5,14,4.2,292);
}),["k", "pk"]);
G.ESTRABISMO=({[""]:"Não",["esquerdo"]:"Olho esquerdo",["direito"]:"Olho direito",["dentro"]:"Os dois para dentro",["fora"]:"Um para fora"});
G.desvio=B.def((function(k,lado,iris){var q;q=B.mul(iris,0.6);
if(((B.eq(k,"esquerdo")) && ((lado<0)))){return q;
}
if(((B.eq(k,"direito")) && ((lado>0)))){return (-q);
}
if((B.eq(k,"dentro"))){return B.mul(B.mul((-lado),q),0.72);
}
if(((B.eq(k,"fora")) && ((lado>0)))){return q;
}
return 0;
}),["k", "lado", "iris"]);
G.OCULOS=({[""]:"Sem óculos",["redondo"]:"Redondo",["redondo_grosso"]:"Redondo retrô",["quadrado"]:"Quadrado",["retangular"]:"Retangular",["gatinho"]:"Gatinho",["aviador"]:"Aviador",["leitura"]:"Meia-lua (leitura)",["grosso"]:"Armação grossa",["fino"]:"Armação fina",["sem_aro"]:"Sem aro",["esportivo"]:"Esportivo"});
G.COR_OCULOS=({["preto"]:"#2A1A14",["tartaruga"]:"#8A4A1E",["dourado"]:"#D2A23E",["prata"]:"#8D97A4",["vinho"]:"#8B2318",["azul"]:"#2F5A9A",["rosa"]:"#C85A78"});
G.oculos=B.def((function(k,cor,escuro,ex,ey){var c,cy,d,esp,m,s,x,xh,yh,yp;if(!B.t(k)){return "";
}
c=B.at(G.COR_OCULOS,cor);
s="";
esp=B.M.get(({["grosso"]:8.5,["redondo_grosso"]:8.5,["fino"]:2.8,["sem_aro"]:1.6,["aviador"]:3.6,["leitura"]:4.5,["esportivo"]:6.5}),k,5.5);
for([m,x] of B.it([[(-1),ex],[1,(600-ex)]])){cy=ey;
if((B.eq(k,"redondo"))){d=("M"+B.s((x-34))+" "+B.s(cy)+" a34 33 0 1 0 68 0 a34 33 0 1 0 -68 0");
}else{if((B.eq(k,"redondo_grosso"))){d=("M"+B.s((x-34))+" "+B.s((cy-1))+" a34 32 0 1 0 68 0 a34 32 0 1 0 -68 0");
}else{if((B.in_(k,["quadrado","grosso"]))){d=("M"+B.s((x-34))+" "+B.s((cy-22))+" q0-6 6-6 h56 q6 0 6 6 v34 q0 14-14 14 h-40 q-14 0-14-14Z");
}else{if((B.eq(k,"retangular"))){d=("M"+B.s((x-37))+" "+B.s((cy-18))+" q0-5 5-5 h64 q5 0 5 5 v29 q0 8-8 8 h-58 q-8 0-8-8Z");
}else{if((B.eq(k,"gatinho"))){d=("M"+B.s(B.add(x,B.mul(m,42)))+" "+B.s((cy-28))+" C"+B.s(B.add(x,B.mul(m,40)))+" "+B.s((cy+6))+" "+B.s(B.add(x,B.mul(m,32)))+" "+B.s((cy+24))+" "+B.s(x)+" "+B.s((cy+24))+" C"+B.s((x-B.mul(m,28)))+" "+B.s((cy+24))+" "+B.s((x-B.mul(m,34)))+" "+B.s((cy+8))+" "+B.s((x-B.mul(m,32)))+" "+B.s((cy-14))+" C"+B.s((x-B.mul(m,8)))+" "+B.s((cy-26))+" "+B.s(B.add(x,B.mul(m,18)))+" "+B.s((cy-18))+" "+B.s(B.add(x,B.mul(m,42)))+" "+B.s((cy-28))+"Z");
}else{if((B.eq(k,"aviador"))){d=("M"+B.s((x-B.mul(m,32)))+" "+B.s((cy-20))+" C"+B.s((x-B.mul(m,6)))+" "+B.s((cy-28))+" "+B.s(B.add(x,B.mul(m,28)))+" "+B.s((cy-26))+" "+B.s(B.add(x,B.mul(m,36)))+" "+B.s((cy-16))+" C"+B.s(B.add(x,B.mul(m,40)))+" "+B.s((cy+14))+" "+B.s(B.add(x,B.mul(m,18)))+" "+B.s((cy+34))+" "+B.s((x-B.mul(m,2)))+" "+B.s((cy+32))+" C"+B.s((x-B.mul(m,24)))+" "+B.s((cy+30))+" "+B.s((x-B.mul(m,34)))+" "+B.s((cy+4))+" "+B.s((x-B.mul(m,32)))+" "+B.s((cy-20))+"Z");
}else{if((B.eq(k,"leitura"))){d=("M"+B.s((x-33))+" "+B.s((cy+12))+" H"+B.s((x+33))+" C"+B.s((x+31))+" "+B.s((cy+45))+" "+B.s((x-31))+" "+B.s((cy+45))+" "+B.s((x-33))+" "+B.s((cy+12))+"Z");
}else{if((B.eq(k,"esportivo"))){d=("M"+B.s((x-B.mul(m,32)))+" "+B.s((cy-20))+" Q"+B.s(x)+" "+B.s((cy-26))+" "+B.s(B.add(x,B.mul(m,38)))+" "+B.s((cy-20))+" L"+B.s(B.add(x,B.mul(m,34)))+" "+B.s((cy+14))+" Q"+B.s(x)+" "+B.s((cy+24))+" "+B.s((x-B.mul(m,28)))+" "+B.s((cy+16))+"Z");
}else{d=("M"+B.s((x-34))+" "+B.s((cy-3))+" a34 27 0 1 0 68 0 a34 27 0 1 0 -68 0");
}
}
}
}
}
}
}
}
if((B.t(escuro) && (!B.eq(k,"leitura")))){s=B.add(s,B.add(B.add(G.F(d,"#14181F",0.84),G.T(("M"+B.s((x-20))+" "+B.s((cy-8))+" q10-12 24-12"),"#FFFFFF",4.2,0.4)),G.T(("M"+B.s((x-16))+" "+B.s((cy+14))+" l14-18"),"#FFFFFF",3.2,0.14)));
}else{s=B.add(s,B.add(B.add(G.F(d,"#CBE8F6",0.16),G.T(("M"+B.s((x-20))+" "+B.s(B.add(cy,((B.eq(k,"leitura"))?22:(-9))))+" q6-9 18-11"),"#FFFFFF",2.6,0.62)),G.T(("M"+B.s((x-14))+" "+B.s(B.add(cy,((B.eq(k,"leitura"))?26:12)))+" l10-14"),"#FFFFFF",2.2,0.24)));
}
if((B.eq(k,"sem_aro"))){s=B.add(s,G.T(d,"#DCE6EE",1.6,0.68));
s=B.add(s,B.add(G.T(("M"+B.s(B.add(x,B.mul(m,34)))+" "+B.s((cy-6))+" L"+B.s((300+B.mul(m,100)))+" "+B.s((cy-8))),c,3.0),G.E((x-B.mul(m,28)),(cy-4),3.2,5.0,G.mix(c,"#FFFFFF",0.4))));
}else{s=B.add(s,B.add(G.T(d,c,esp),G.T(("M"+B.s((x-22))+" "+B.s(B.add(cy,((B.eq(k,"leitura"))?13:(-16))))+" q12-3 26 0"),G.mix(c,"#FFFFFF",0.35),1.3,0.38)));
yh=((B.eq(k,"leitura"))?(cy+12):((B.eq(k,"gatinho"))?(cy-22):(cy-8)));
xh=B.add(x,B.mul(m,((!B.eq(k,"gatinho"))?35:40)));
s=B.add(s,G.T(("M"+B.s(xh)+" "+B.s(yh)+" L"+B.s((300+B.mul(m,100)))+" "+B.s((cy-10))),c,B.max(3.2,B.mul(esp,0.65))));
}
s=B.add(s,G.E((x-B.mul(m,29)),(cy+2),2.4,4.8,"#FFFFFF",0,0.38));
}
yp=((B.eq(k,"leitura"))?(ey+12):((B.eq(k,"aviador"))?(ey-20):(ey-7)));
s=B.add(s,G.T(("M"+B.s((ex+32))+" "+B.s(yp)+" Q300 "+B.s((yp-10))+" "+B.s(((600-ex)-32))+" "+B.s(yp)),c,B.max(3.0,B.mul(esp,0.64))));
if((B.eq(k,"aviador"))){s=B.add(s,G.T(("M"+B.s((ex+22))+" "+B.s((ey-26))+" H"+B.s(((600-ex)-22))),c,3.2));
}
if((B.eq(k,"esportivo"))){s=B.add(s,G.T(("M"+B.s((ex+30))+" "+B.s((ey-18))+" H"+B.s(((600-ex)-30))),c,4.4));
}
return s;
}),["k", "cor", "escuro", "ex", "ey"]);
G.IDADES=({["jovem"]:"Jovem",["adulto"]:"Adulto",["idoso"]:"Idoso"});
G.rugas=B.def((function(pk,q){var lh,r,s;s=G.mix(pk["s"],"#4A2010",0.22);
lh=pk["l"];
r=B.add(G.T("M262 156 q38-7 76 0 M272 170 q28-5 56 0",s,2.2,0.52),G.T("M266 159 q34-6 68 0 M274 172 q26-4 52 0",lh,1.6,0.22));
r=B.add(r,G.T("M220 241 l-11-4 M220 249 l-12 1 M221 257 l-10 6 M380 241 l11-4 M380 249 l12 1 M379 257 l10 6",s,2.1,0.56));
r=B.add(r,B.add(G.T("M239 264 q16 9 34 2 M361 264 q-16 9-34 2",s,2.1,0.48),G.T("M242 262 q15 7 30 2 M358 262 q-15 7-30 2",lh,1.5,0.2)));
r=B.add(r,B.add(G.T("M272 294 q-14 14-12 34 M328 294 q14 14 12 34",s,2.5,0.52),G.T("M269 294 q-13 13-11 32 M331 294 q13 13 11 32",lh,1.5,0.22)));
r=B.add(r,G.T(("M291 "+B.s(B.min((q-12),368))+" q9 3 18 0"),s,2.1,0.38));
return r;
}),["pk", "q"]);
G.braco_sauda=B.def((function(m,dx,dy,corpo,fem,pk,cor,sombra,manga,punho){var E_,W,X,a,an,ante,b,bi,cima,co,ex,ey,fim,fx,hb,nx,ny,om,op_s,pu,s,sl,tx,ux,uy,wf;;[om,bi,co,an,pu]=B.it(B.at(G.BRACO,corpo));
if(B.t(fem)){;[om,bi,co,an,pu]=B.it([B.mul(om,0.82),B.mul(bi,0.78),B.mul(co,0.82),B.mul(an,0.8),B.mul(B.min(pu,32),0.92)]);
}
tx=(B.abs((B.mul(72,G.k_de(corpo,470,fem))-10))+18);
X=((d)=>(300+B.mul(m,d)));
;[ex,ey]=B.it([B.add((tx+102),B.mul(dx,0.28)),524]);
W=[X(138),(262+dy)];
E_=[X(ex),ey];
hb=B.mul(bi,0.5);
cima=B.def((function(ate=1.0){var d,fx,nx0,topo;fx=B.add(tx,B.mul((ex-tx),ate));
nx0=B.max(46,(tx-24));
topo=("M"+B.s(X(nx0))+" 434 C"+B.s(X(B.add(nx0,B.mul((tx-nx0),0.48))))+" 436 "+B.s(X((tx-2)))+" 440 "+B.s(X((tx+18)))+" 446 C"+B.s(X((tx+42)))+" 458 "+B.s(X((fx-26)))+" "+B.s(((ey-hb)-10))+" "+B.s(X(fx))+" "+B.s((ey-B.mul(hb,0.96))));
if(((ate>=1))){d=(topo+(" C"+B.s(X(B.add(ex,B.mul(co,0.7))))+" "+B.s((ey-B.mul(co,0.54)))+" "+B.s(X(B.add(ex,B.mul(co,0.64))))+" "+B.s(B.add(ey,B.mul(co,0.58)))+" "+B.s(X((ex-4)))+" "+B.s(B.add(ey,B.mul(co,0.54)))));
}else{d=(topo+(" Q"+B.s(X((fx+4)))+" "+B.s(ey)+" "+B.s(X((fx-3)))+" "+B.s(B.add(ey,B.mul(hb,0.84)))));
}
d=(d+(" C"+B.s(X(B.add(tx,B.mul((ex-tx),0.55))))+" "+B.s(B.add(ey,B.mul(hb,0.7)))+" "+B.s(X((tx+10)))+" "+B.s(B.add(ey,B.mul(hb,0.2)))+" "+B.s(X((tx-20)))+" "+B.s(B.add(ey,B.mul(hb,0.5)))));
return [d,(d+(" Q"+B.s(X((tx-26)))+" 466 "+B.s(X(nx0))+" 452Z"))];
}),["ate"]);
ante=G._seg(E_,W,co,an,pu,0.36);
s=G._juntos([cima(),[ante,ante]],pk["b"]);
if((B.eq(manga,"curta"))){s=B.add(s,G._juntos([cima(0.58)],cor));
fx=B.add(tx,B.mul((ex-tx),0.58));
s=B.add(s,G.T(("M"+B.s(X(fx))+" "+B.s((ey-B.mul(hb,0.92)))+" Q"+B.s(X((fx+6)))+" "+B.s(ey)+" "+B.s(X((fx-3)))+" "+B.s(B.add(ey,B.mul(hb,0.8)))),G.L,2.4,0.45));
s=B.add(s,G.T(("M"+B.s(X((fx+7)))+" "+B.s((ey-B.mul(hb,0.82)))+" Q"+B.s(X((fx+12)))+" "+B.s(ey)+" "+B.s(X((fx+4)))+" "+B.s(B.add(ey,B.mul(hb,0.72)))),pk["s"],4.8,0.52));
}else{fim=G._lerp(E_,W,((B.eq(manga,"longa"))?0.8:0.42));
wf=((B.eq(manga,"longa"))?B.add(co,B.mul((B.mul(pu,1.12)-co),0.8)):B.max(B.mul(an,1.04),B.mul(co,1.08)));
sl=G._seg(E_,fim,co,B.max(B.mul(an,((B.eq(manga,"longa"))?0.95:1.04)),co),wf,0.4);
s=B.add(s,G._juntos([cima(),[sl,sl]],cor));
;[ux,uy]=B.it(G._u(E_,W));
;[nx,ny]=B.it([(-uy),ux]);
a=[B.add(fim[0],B.mul(B.mul(nx,wf),0.52)),B.add(fim[1],B.mul(B.mul(ny,wf),0.52))];
b=[(fim[0]-B.mul(B.mul(nx,wf),0.52)),(fim[1]-B.mul(B.mul(ny,wf),0.52))];
s=B.add(s,B.add(B.add(G.T(("M"+B.s(G._pt(a))+" L"+B.s(G._pt(b))),G.L,11.5),G.T(("M"+B.s(G._pt(a))+" L"+B.s(G._pt(b))),punho,7.2)),G.T(("M"+B.s(G._pt(a))+" L"+B.s(G._pt(b))),"#FFFFFF",1.4,0.22)));
}
s=B.add(s,G.T(("M"+B.s(X((tx+24)))+" "+B.s(B.add(ey,B.mul(hb,0.6)))+" Q"+B.s(X((ex-44)))+" "+B.s(B.add(ey,B.mul(hb,0.64)))+" "+B.s(X((ex-8)))+" "+B.s(B.add(ey,B.mul(co,0.26)))),((!B.eq(manga,"curta"))?sombra:pk["s"]),B.max(4.5,B.mul(bi,0.11)),0.6));
if((B.eq(corpo,"musculoso"))){op_s=(!B.t(fem)?0.45:0.28);
s=B.add(s,B.add(G.T(("M"+B.s(X((tx+34)))+" 440 Q"+B.s(X((tx+44)))+" "+B.s((ey-8))+" "+B.s(X((tx+12)))+" "+B.s((ey+8))),sombra,3.5,op_s),G.T(("M"+B.s(X((tx+52)))+" "+B.s((ey-B.mul(hb,0.2)))+" Q"+B.s(X((ex-46)))+" "+B.s((ey-B.mul(hb,0.8)))+" "+B.s(X((ex-22)))+" "+B.s((ey-B.mul(hb,0.2)))),((!B.eq(manga,"curta"))?sombra:pk["s"]),3.4,op_s)));
}
return [s,W];
}),["m", "dx", "dy", "corpo", "fem", "pk", "cor", "sombra", "manga", "punho"]);
return G;})();
$m.roupas=(function(){const G={};$m.roupas=G;
G.math=$m.math;
G.L=$m.d.L;
G.P=$m.d.P;
G.F=$m.d.F;
G.T=$m.d.T;
G.E=$m.d.E;
G.mais=$m.mais;
G.v3=$m.v3;
G.mix=$m.v3.mix;
G.ATUAIS_M=({["social"]:"Terno",["terno_slim"]:"Terno slim",["terno_classico"]:"Terno de pastor",["sobretudo"]:"Sobretudo",["jaleco"]:"Jaleco",["camisa"]:"Camisa social",["camisa_curta"]:"Camisa manga curta",["polo"]:"Polo",["camiseta"]:"Camiseta",["sueter"]:"Suéter",["jaqueta"]:"Jaqueta",["colete"]:"Colete",["moletom"]:"Moletom"});
G.ATUAIS_F=({["social"]:"Terninho e saia",["sobretudo"]:"Sobretudo e saia",["jaleco"]:"Jaleco e saia",["camisa"]:"Camisa e saia",["camisa_curta"]:"Camisa curta e saia",["polo"]:"Polo e saia",["camiseta"]:"Camiseta e saia",["blusa_saia"]:"Blusa e saia",["blusa_laco"]:"Blusa com laço",["blusa_babado"]:"Blusa de babado",["blazer"]:"Blazer e saia",["cardigan"]:"Cardigã e saia",["sueter"]:"Suéter e saia",["jaqueta"]:"Jaqueta e saia",["vestido_midi"]:"Vestido evasê",["vestido_rodado"]:"Vestido rodado",["vestido_reto"]:"Vestido reto",["vestido_longo"]:"Vestido longo",["vestido_plissado"]:"Vestido plissado",["vestido_envelope"]:"Vestido transpassado",["vestido_gola"]:"Vestido com gola",["vestido_social"]:"Vestido de festa"});
G.ATUAIS=({...G.ATUAIS_F,...G.ATUAIS_M});
G.CALCAS=({["social"]:"Social",["slim"]:"Justa",["jeans"]:"Jeans",["sarja"]:"Sarja",["cargo"]:"Cargo",["larga"]:"Reta larga",["moletom"]:"Moletom"});
G.SAIAS=({["evase"]:"Evasê",["lapis"]:"Lápis",["plissada"]:"Plissada",["rodada"]:"Rodada",["longa"]:"Longa",["babados"]:"Em babados",["jeans"]:"Jeans"});
G.ESTAMPAS=({["lisa"]:"Lisa",["listras"]:"Listras",["xadrez"]:"Xadrez",["poa"]:"Bolinhas",["floral"]:"Florida"});
G.CINTOS=({["auto"]:"Do modelo",[""]:"Sem cinto",["couro"]:"Couro",["preto"]:"Preto",["dourado"]:"Dourado",["trancado"]:"Trançado"});
G.GRAVATAS=({["auto"]:"Do modelo",[""]:"Sem gravata",["comum"]:"Comum",["fina"]:"Fina",["borboleta"]:"Borboleta",["listrada"]:"Listrada"});
G.CURTA=["polo","camiseta","camisa_curta"];
G._rn=0;
G._rg=B.def((function(cor,c_cl,c_es,vert=false){var gid,x2,y2;G._rn=(G._rn+1);
gid=("rg"+B.s(G._rn));
;[x2,y2]=B.it((B.t(vert)?["0","1"]:["1",".18"]));
return [("<linearGradient id=\""+B.s(gid)+"\" x1=\"0\" y1=\"0\" x2=\""+B.s(x2)+"\" y2=\""+B.s(y2)+"\"><stop offset=\"0\" stop-color=\""+B.s(c_es)+"\"/><stop offset=\".38\" stop-color=\""+B.s(cor)+"\"/><stop offset=\".70\" stop-color=\""+B.s(c_cl)+"\"/><stop offset=\"1\" stop-color=\""+B.s(c_es)+"\"/></linearGradient>"),("url(#"+B.s(gid)+")")];
}),["cor", "c_cl", "c_es", "vert"]);
G._luz_vert=B.def((function(op_t=0.1,op_b=0.14){var gid;G._rn=(G._rn+1);
gid=("lv"+B.s(G._rn));
return [("<linearGradient id=\""+B.s(gid)+"\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FFF\" stop-opacity=\""+B.s(op_t)+"\"/><stop offset=\".45\" stop-color=\"#FFF\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#1A0A04\" stop-opacity=\""+B.s(op_b)+"\"/></linearGradient>"),("url(#"+B.s(gid)+")")];
}),["op_t", "op_b"]);
G.estampa=B.def((function(k,cor,uid){var c,claro,h,i,inner,w,x,y;if((B.eq(k,"lisa"))){return ["",cor];
}
G._rn=(G._rn+1);
claro=(((B.sum((()=>{const __r=[];for(const i of B.it([1,3,5])){__r.push(B.int(B.sl(cor,i,(i+2),null),16));}return __r;})())<560))?G.mix(cor,"#FFFFFF",0.52):G.mix(cor,"#3A1408",0.38));
i=("es"+B.s(uid)+"_"+B.s(G._rn));
{const __a1=34;w=__a1;h=__a1;}
inner="";
if((B.eq(k,"listras"))){{const __a2=22;w=__a2;h=__a2;}
inner=("<rect width=\"6.5\" height=\"22\" fill=\""+B.s(claro)+"\" opacity=\".72\"/>");
}
if((B.eq(k,"xadrez"))){inner=("<rect width=\"12\" height=\"34\" fill=\""+B.s(claro)+"\" opacity=\".38\"/><rect width=\"34\" height=\"12\" fill=\""+B.s(claro)+"\" opacity=\".38\"/><path d=\"M24 0V34M0 24H34\" stroke=\""+B.s(claro)+"\" stroke-width=\"2.0\" fill=\"none\" opacity=\".78\"/>");
}
if((B.eq(k,"poa"))){inner=("<circle cx=\"9\" cy=\"9\" r=\"4.6\" fill=\""+B.s(claro)+"\" opacity=\".82\"/><circle cx=\"26\" cy=\"26\" r=\"4.6\" fill=\""+B.s(claro)+"\" opacity=\".82\"/>");
}
if((B.eq(k,"floral"))){{const __a3=52;w=__a3;h=__a3;}
for([x,y,c] of B.it([[13,13,claro],[39,38,"#F6C453"]])){inner=B.add(inner,(B.M.join("",(()=>{const __r=[];for(const a of B.it(B.range(5))){__r.push(("<circle cx=\""+B.f(B.add(x,B.mul(6.8,G.math.cos(B.mul(a,1.2566)))),".1f")+"\" cy=\""+B.f(B.add(y,B.mul(6.8,G.math.sin(B.mul(a,1.2566)))),".1f")+"\" r=\"4.6\" fill=\""+B.s(c)+"\" opacity=\".88\"/>"));}return __r;})())+("<circle cx=\""+B.s(x)+"\" cy=\""+B.s(y)+"\" r=\"3.6\" fill=\"#8A2A2A\"/>")));
}
inner=(inner+"<path d=\"M36 10 q7-4 10 2 q-7 4-10-2 M8 40 q7-4 10 2 q-7 4-10-2\" fill=\"#7FA862\" opacity=\".88\"/>");
}
return [("<pattern id=\""+B.s(i)+"\" patternUnits=\"userSpaceOnUse\" width=\""+B.s(w)+"\" height=\""+B.s(h)+"\"><rect width=\""+B.s(w)+"\" height=\""+B.s(h)+"\" fill=\""+B.s(cor)+"\"/>"+B.s(inner)+"</pattern>"),("url(#"+B.s(i)+")")];
}),["k", "cor", "uid"]);
G.cinto=B.def((function(k,y){var bfill,bgd,cor,fill,gd,ou,r,sb;cor=B.M.get(({["couro"]:"#7A4A22",["preto"]:"#231E1C",["dourado"]:"#E5B746",["trancado"]:"#B98A52"}),k);
if(!B.t(cor)){return "";
}
;[gd,fill]=B.it(G._rg(cor,G.mix(cor,"#FFFFFF",0.22),G.mix(cor,"#120804",0.32),true));
sb=G.F(("M224 "+B.s((y+14))+" C270 "+B.s((y+30))+" 330 "+B.s((y+30))+" 376 "+B.s((y+14))+" L377 "+B.s((y+22))+" C330 "+B.s((y+38))+" 270 "+B.s((y+38))+" 223 "+B.s((y+22))+"Z"),G.L,0.16);
r=B.add(B.add(gd,sb),G.P(("M225 "+B.s((y-12))+" C270 "+B.s((y+3))+" 330 "+B.s((y+3))+" 375 "+B.s((y-12))+" L377 "+B.s((y+14))+" C330 "+B.s((y+30))+" 270 "+B.s((y+30))+" 223 "+B.s((y+14))+"Z"),fill,2.5));
r=B.add(r,G.T(("M230 "+B.s((y-7))+" C272 "+B.s((y+7))+" 328 "+B.s((y+7))+" 370 "+B.s((y-7))),G.mix(cor,"#FFFFFF",0.34),1.6,0.55));
if((B.eq(k,"trancado"))){return B.add(r,G.T(("M236 "+B.s((y+1))+" l14 13 l14-10 l14 11 l14-10 l14 11 l14-11 l14 10 l14-13"),G.mix(cor,"#3A1408",0.46),2.6,0.78));
}
ou=((B.eq(k,"dourado"))?"#FFF0B8":"#E4B84A");
;[bgd,bfill]=B.it(G._rg(ou,G.mix(ou,"#FFFFFF",0.52),G.mix(ou,"#5A3C08",0.34),false));
r=B.add(r,B.add(B.add(bgd,G.P(("M286 "+B.s((y-6))+" h28 v29 h-28Z"),bfill,2.3)),G.P(("M292 "+B.s((y-1))+" h16 v19 h-16Z"),fill,1.8)));
return B.add(B.add(r,G.T(("M293 "+B.s((y+8))+" h13"),ou,2.6)),G.T(("M289 "+B.s((y-3))+" h22"),"#FFFFFF",1.4,0.55));
}),["k", "y"]);
G.gravata=B.def((function(k,cor,fv){var fill,gd,lg,r;if(!B.t(k)){return "";
}
;[gd,fill]=B.it(G._rg(cor,G.mix(cor,"#FFFFFF",0.24),G.mix(cor,"#120804",0.32),false));
if((B.eq(k,"borboleta"))){r=B.add(gd,G.F("M272 478 Q300 494 328 478 Q300 500 272 478Z",G.L,0.16));
r=B.add(r,G.P("M300 478 L268 462 Q262 478 268 496 L300 482 L332 496 Q338 478 332 462Z",fill,2.5));
r=B.add(r,G.T("M274 470 L294 479 M326 470 L306 479",G.mix(cor,"#120804",0.35),1.8,0.55));
return B.add(B.add(r,G.E(300,480,8.5,10.5,fill,2.4)),G.T("M296 475 Q300 473 304 475","#FFFFFF",1.5,0.45));
}
lg=B.M.get(({["comum"]:13.5,["fina"]:7.8,["listrada"]:14.5}),k);
if(!B.t(lg)){return "";
}
r=B.add(gd,G.F(("M"+B.s(((300-lg)+3))+" 488 L"+B.s(((300+lg)-3))+" 488 L"+B.s((300+lg))+" "+B.s((fv-24))+" L300 "+B.s((fv+2))+" L"+B.s((300-lg))+" "+B.s((fv-24))+"Z"),G.L,0.14));
r=B.add(r,G.P(("M"+B.s((300-B.mul(lg,0.78)))+" 470 h"+B.s(B.mul(lg,1.56))+" l-4 16 L"+B.s((300+lg))+" "+B.s((fv-26))+" L300 "+B.s((fv-2))+" L"+B.s((300-lg))+" "+B.s((fv-26))+" L"+B.s(((300-B.mul(lg,0.78))+4))+" 486Z"),fill,2.4));
if((B.eq(k,"listrada"))){r=B.add(r,B.M.join("",(()=>{const __r=[];for(const y of B.it(B.range(496,(B.int(fv)-30),24))){__r.push(G.T(("M"+B.s((300-B.mul(lg,0.52)))+" "+B.s((y+8))+" L"+B.s((300+B.mul(lg,0.55)))+" "+B.s((y-4))),"#F4EFE4",3.4,0.86));}return __r;})()));
}
r=B.add(r,G.T(("M"+B.s((300-B.mul(lg,0.25)))+" 494 L"+B.s((300+B.mul(lg,0.35)))+" "+B.s((fv-32))),"#FFFFFF",2.0,0.24));
return B.add(B.add(r,G.T(("M"+B.s((300-B.mul(lg,0.56)))+" 486 h"+B.s(B.mul(lg,1.12))),G.L,2.1)),G.T(("M296 490 l4 8 4-8"),G.mix(cor,"#120804",0.4),1.6,0.5));
}),["k", "cor", "fv"]);
G.saia=B.def((function(k,cor,s,d,fill,defs){var fim,forma,i,lav,lg,lv,n,p,ql,qr,r,roda,t,w,x0,x1,xa,xb,y;fim=B.at(({["evase"]:950,["lapis"]:915,["plissada"]:955,["rodada"]:920,["longa"]:1025,["babados"]:980,["jeans"]:935}),k);
roda=B.at(({["evase"]:46,["lapis"]:(-2),["plissada"]:54,["rodada"]:104,["longa"]:40,["babados"]:62,["jeans"]:14}),k);
ql=(232-B.mul(B.max(roda,0),0.4));
qr=(600-ql);
forma=("M232 622 C270 638 330 638 368 622 C"+B.s((qr+6))+" 700 "+B.s((368+roda))+" "+B.s((fim-110))+" "+B.s((372+roda))+" "+B.s(fim)+" C340 "+B.s((fim+20))+" 260 "+B.s((fim+20))+" "+B.s((228-roda))+" "+B.s(fim)+" C"+B.s((232-roda))+" "+B.s((fim-110))+" "+B.s((ql-6))+" 700 232 622Z");
;[lg,lv]=B.it(G._luz_vert(0.08,0.18));
r=B.add(B.add(B.add(defs,lg),G.P(forma,fill,2.9)),G.F(forma,lv));
r=B.add(r,G.F(("M234 624 C270 640 330 640 366 624 L365 645 C328 658 272 658 235 645Z"),G.L,0.14));
r=B.add(r,G.F(("M246 660 C"+B.s((236-B.mul(roda,0.4)))+" 790 "+B.s((240-roda))+" 880 "+B.s((234-roda))+" "+B.s((fim-4))+" L"+B.s((268-B.mul(roda,0.8)))+" "+B.s((fim+6))+" C"+B.s((252-B.mul(roda,0.4)))+" 880 256 780 270 668Z"),s,0.68));
r=B.add(r,G.F(("M326 656 C338 780 "+B.s((346+B.mul(roda,0.4)))+" 880 "+B.s((352+B.mul(roda,0.6)))+" "+B.s((fim-6))+" L"+B.s((332+B.mul(roda,0.4)))+" "+B.s((fim-4))+" C326 880 318 780 308 658Z"),"#FFFFFF",0.1));
if((B.eq(k,"plissada"))){for(i of B.it(B.range(1,8))){t=(i/8);
xa=(236+B.mul(128,t));
xb=B.add((232-roda),B.mul((136+B.mul(2,roda)),t));
r=B.add(r,B.add(G.T(("M"+B.s(xa)+" 640 L"+B.s(xb)+" "+B.s(B.add((fim+4),B.mul(12,G.math.sin(B.mul(G.math.pi,t)))))),G.L,2.1,0.52),G.T(("M"+B.s((xa+6))+" 648 L"+B.s((xb+9))+" "+B.s(B.add((fim-2),B.mul(12,G.math.sin(B.mul(G.math.pi,t)))))),d,2.4,0.68)));
}
}else{if((B.eq(k,"babados"))){for([y,w] of B.it([[740,0.34],[850,0.66],[(fim-8),1.0]])){x0=((232-B.mul(roda,w))-6);
x1=(600-x0);
n=8;
p=((x1-x0)/n);
r=B.add(r,G.F(("M"+B.s((x0+4))+" "+B.s((y+6))+" H"+B.s((x1-4))+" L"+B.s((x1-2))+" "+B.s((y+20))+" H"+B.s((x0+2))+"Z"),G.L,0.14));
r=B.add(r,B.add(B.add(G.P(((("M"+B.s(x0)+" "+B.s((y-24))+" L"+B.s(x1)+" "+B.s((y-24))+" L"+B.s((x1+5))+" "+B.s((y+10)))+B.M.join("",(()=>{const __r=[];for(const i of B.it(B.range(n))){__r.push((" q"+B.s(((-p)/2))+" 24 "+B.s((-p))+" 0"));}return __r;})()))+" Z"),fill,2.6),G.T(("M"+B.s((x0+8))+" "+B.s((y-20))+" H"+B.s((x1-8))),s,3.0,0.72)),G.T(("M"+B.s((x0+10))+" "+B.s((y-15))+" H"+B.s((x1-10))),"#FFFFFF",1.6,0.18)));
}
}else{if((B.eq(k,"jeans"))){lav=G.mix(cor,"#DCEBFF",0.34);
r=B.add(r,G.F(("M270 676 C264 760 264 840 280 906 C318 906 334 840 330 676Z"),lav,0.28));
r=B.add(r,B.add(B.add(G.T(("M300 646 V"+B.s((fim+6))),G.L,2.3),G.T(("M308 648 V"+B.s(fim)),"#D9A24A",2.1,0.88)),G.T(("M246 652 q4 46 46 46 M354 652 q-4 46 -46 46 M"+B.s(((232-roda)+6))+" "+B.s((fim-16))+" C260 "+B.s((fim+4))+" 340 "+B.s((fim+4))+" "+B.s(((368+roda)-6))+" "+B.s((fim-16))),"#D9A24A",2.2,0.88)));
for(y of B.it([690,740])){r=B.add(r,B.add(G.E(300,y,5.5,5.5,"#C9A04A",2.0),G.E(299,(y-1.5),1.5,1.5,"#FFF2B8",0,0.7)));
}
}else{if((B.eq(k,"lapis"))){r=B.add(r,B.add(G.T(("M300 "+B.s((fim-90))+" V"+B.s((fim+10))),G.L,2.4),G.T(("M256 668 C252 760 254 850 258 "+B.s((fim-4))+" M344 668 C348 760 346 850 342 "+B.s((fim-4))),d,2.4,0.75)));
}else{r=B.add(r,G.T(("M282 668 C270 780 "+B.s((266-B.mul(roda,0.5)))+" 880 "+B.s((262-B.mul(roda,0.6)))+" "+B.s((fim+8))+" M322 668 C336 780 "+B.s((338+B.mul(roda,0.4)))+" 880 "+B.s((344+B.mul(roda,0.6)))+" "+B.s((fim+8))),d,2.6,0.8));
if((B.eq(k,"rodada"))){r=B.add(r,G.T(("M300 668 C300 800 298 870 300 "+B.s((fim+14))+" M258 670 C232 760 "+B.s((210-B.mul(roda,0.4)))+" 850 "+B.s((200-B.mul(roda,0.6)))+" "+B.s((fim-2))+" M342 670 C368 760 "+B.s((390+B.mul(roda,0.4)))+" 850 "+B.s((400+B.mul(roda,0.6)))+" "+B.s((fim-2))),d,2.4,0.75));
}
}
}
}
}
return [r,fim];
}),["k", "cor", "s", "d", "fill", "defs"]);
G.atual=B.def((function(k,a,pk,PANO,uid){var X,_bot,_gola_banda,abre,barra,bc_b,bico,botoes,c,c2,c2e,c2l,careca_gola,casaco,cc,cc_,cf,cg,cint,cint_auto,ck,colarinho,corpo,cs,cv,d,d2,dd_,decote,dentro,e,fem,fill,fim,fundo_v,fv,g,inner,lv,lvg,m,p,r,s,s2,sap,ss_,sv,tb,td,terno,tgid,tipo,tr_luz,vestido,w,x,y;fem=(B.eq(a["sexo"],"f"));
corpo=a["corpo"];
if((B.t(fem) && (!B.in_(k,G.ATUAIS_F)))){k="camisa";
}
if((!B.t(fem) && (!B.in_(k,G.ATUAIS_M)))){k="camisa";
}
;[c,s,d]=B.it(B.at(PANO,a["cor"]));
;[c2,s2,d2]=B.it(B.at(PANO,a["cor2"]));
vestido=B.M.startswith(k,"vestido");
terno=(B.in_(k,["social","terno_slim","terno_classico","blazer"]));
casaco=(B.in_(k,["sobretudo","jaleco"]));
r="";
if(!B.t(fem)){ck=B.or(a["calca"],()=>B.at(({["social"]:"social",["terno_classico"]:"larga",["terno_slim"]:"slim",["sobretudo"]:"social",["jaleco"]:"social",["camisa"]:"social",["camisa_curta"]:"sarja",["polo"]:"sarja",["camiseta"]:"jeans",["sueter"]:"sarja",["jaqueta"]:"jeans",["colete"]:"social",["moletom"]:"moletom"}),k));
if(B.t(a["corCalca"])){cc=B.at(PANO,a["corCalca"]);
}else{if(B.t(terno)){cc=B.at(PANO,a["cor"]);
}else{if(B.t(casaco)){cc=B.at(PANO,((B.eq(k,"jaleco"))?"cinza":a["cor2"]));
}else{cc=((B.eq(ck,"jeans"))?PANO["jeans"]:B.at(PANO,a["cor2"]));
}
}
}
sap=B.M.get(({["terno_classico"]:"#5A3018",["camiseta"]:"#F1EEE8",["moletom"]:"#F1EEE8",["jaqueta"]:"#4A2A16",["polo"]:"#6B3A1E",["camisa_curta"]:"#6B3A1E",["sueter"]:"#6B3A1E",["jaleco"]:"#3A2218"}),k,"#201512");
bico=((B.eq(k,"terno_slim"))?8:0);
r=B.add(r,B.add(B.add(G.mais._sapato(258,1,sap,bico),G.mais._sapato(342,(-1),sap,bico)),G.v3.calca(ck,cc[0],cc[1],cc[2],corpo,pk["b"])));
}else{if(B.t(vestido)){;[e,fill]=B.it(G.estampa(a["estampa"],c,uid));
tipo=B.at(({["vestido_midi"]:"evase",["vestido_rodado"]:"rodada",["vestido_reto"]:"lapis",["vestido_longo"]:"longa",["vestido_plissado"]:"plissada",["vestido_envelope"]:"evase",["vestido_gola"]:"evase",["vestido_social"]:"longa"}),k);
;[sv,fim]=B.it(G.saia(tipo,c,s,d,fill,e));
sap=((B.eq(k,"vestido_social"))?"#B98A34":"#3A1C14");
r=B.add(r,B.add(B.add(B.add(G.v3.pernas_nuas(pk,corpo,true,B.min((fim-20),1000)),G.mais._sapatilha(266,1,sap)),G.mais._sapatilha(334,(-1),sap)),sv));
}else{tipo=B.or(a["saia"],()=>B.M.get(({["social"]:"lapis",["sobretudo"]:"evase",["jaleco"]:"lapis",["camisa"]:"evase",["camisa_curta"]:"evase",["polo"]:"jeans",["camiseta"]:"jeans",["blusa_saia"]:"evase",["blusa_laco"]:"lapis",["blusa_babado"]:"rodada",["blazer"]:"lapis",["cardigan"]:"plissada",["sueter"]:"longa",["jaqueta"]:"longa"}),k,"evase"));
if(B.t(a["corSaia"])){cs=B.at(PANO,a["corSaia"]);
}else{if(B.t(terno)){cs=B.at(PANO,a["cor"]);
}else{cs=((B.eq(tipo,"jeans"))?PANO["jeans"]:B.at(PANO,a["cor2"]));
}
}
;[sv,fim]=B.it(G.saia(tipo,cs[0],cs[1],cs[2],cs[0],""));
sap=((B.eq(k,"camiseta"))?"#F1EEE8":"#3A1C14");
r=B.add(r,B.add(B.add(B.add(G.v3.pernas_nuas(pk,corpo,true,B.min((fim-20),1000)),G.mais._sapatilha(266,1,sap)),G.mais._sapatilha(334,(-1),sap)),sv));
}
}
;[e,fill]=B.it(((B.t(terno) || B.t(casaco) || (B.eq(k,"jaqueta")))?["",c]:G.estampa(a["estampa"],c,(B.s(uid)+"t"))));
r=B.add(r,e);
cint=a["cinto"];
G._rn=(G._rn+1);
tgid=("tl"+B.s(uid)+"_"+B.s(G._rn));
tr_luz=("<linearGradient id=\""+B.s(tgid)+"\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\".15\"><stop offset=\"0\" stop-color=\"#000\" stop-opacity=\".16\"/><stop offset=\".34\" stop-color=\"#000\" stop-opacity=\"0\"/><stop offset=\".68\" stop-color=\"#FFF\" stop-opacity=\".16\"/><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\".10\"/></linearGradient>");
;[lvg,lv]=B.it(G._luz_vert(0.08,0.12));
tr_luz=B.add(tr_luz,lvg);
_bot=B.def((function(bx,by,rad,corb){return B.add(G.E(bx,by,rad,rad,corb,1.9),G.E((bx-B.mul(rad,0.3)),(by-B.mul(rad,0.3)),B.mul(rad,0.28),B.mul(rad,0.28),"#FFFFFF",0,0.62));
}),["bx", "by", "rad", "corb"]);
if(B.t(casaco)){if((B.eq(k,"jaleco"))){;[cc_,ss_,dd_]=B.it(PANO["branco"]);
}else{;[cc_,ss_,dd_]=B.it([c,s,d]);
}
barra=((B.eq(k,"sobretudo"))?890:850);
fv=586;
td=G.mais._tronco(a["sexo"],barra);
tb=G.mais._tronco_borda(a["sexo"],barra);
r=B.add(r,B.add(B.add(B.add(B.add(B.add(tr_luz,G.F(td,cc_)),G.F(td,("url(#"+B.s(tgid)+")"))),G.F(td,lv)),G.T(tb,G.L,3.0)),G.F(("M230 470 C216 580 220 740 222 "+B.s((barra-6))+" L246 "+B.s((barra+4))+" C244 720 246 560 252 480Z"),ss_,0.7)));
r=B.add(r,G.P(("M252 426 L300 "+B.s(fv)+" L348 426 C330 456 316 466 300 468 C284 466 270 456 252 426Z"),(((B.eq(k,"jaleco")) && (!B.eq(a["cor"],"branco")))?B.at(PANO,a["cor"])[0]:"#F7F5F0"),2.5));
r=B.add(r,B.add(G.F(("M254 432 L300 "+B.s(fv)+" L292 "+B.s((fv-12))+" L248 442Z"),G.L,0.12),G.F(("M346 432 L300 "+B.s(fv)+" L308 "+B.s((fv-12))+" L352 442Z"),G.L,0.1)));
if(!B.t(fem)){g=((!B.eq(a["gravata"],"auto"))?a["gravata"]:"comum");
r=B.add(r,G.gravata(g,(B.t(a["corGravata"])?B.at(PANO,a["corGravata"])[0]:c2),fv));
}
for(m of B.it([1,(-1)])){X=((x)=>(300+B.mul((x-300),m)));
r=B.add(r,G.F(("M"+B.s(X(252))+" 432 L"+B.s(X(300))+" "+B.s((fv+8))+" L"+B.s(X(266))+" "+B.s((fv-18))+" L"+B.s(X(246))+" 528 L"+B.s(X(230))+" 440Z"),G.L,0.12));
r=B.add(r,B.add(G.P(("M"+B.s(X(252))+" 426 L"+B.s(X(300))+" "+B.s((fv+4))+" L"+B.s(X(270))+" "+B.s((fv-24))+" L"+B.s(X(254))+" 526 L"+B.s(X(268))+" 516 L"+B.s(X(230))+" 434Z"),cc_,2.6),G.T(("M"+B.s(X(252))+" 426 L"+B.s(X(268))+" 516"),dd_,2.0,0.75)));
r=B.add(r,B.add(G.F(("M"+B.s(X(238))+" 724 h"+B.s(B.mul(38,m))+" v11 h"+B.s(B.mul((-38),m))+"Z"),G.L,0.12),G.P(("M"+B.s(X(240))+" 716 h"+B.s(B.mul(38,m))+" v12 h"+B.s(B.mul((-38),m))+"Z"),ss_,2.2)));
}
r=B.add(r,G.T(("M300 "+B.s((fv+4))+" V"+B.s((barra+6))),G.L,2.6));
if((B.eq(k,"sobretudo"))){for(y of B.it([(fv+42),(fv+90),(fv+138)])){r=B.add(r,B.add(_bot(284,y,6.0,"#261812"),_bot(316,y,6.0,"#261812")));
}
r=B.add(r,G.cinto(((B.eq(cint,"auto"))?"couro":cint),642));
}else{for(y of B.it([(fv+40),(fv+90),(fv+140)])){r=B.add(r,_bot(312,y,5.6,"#D5DBE4"));
}
r=B.add(r,B.add(B.add(B.add(G.F("M332 548 h30 v32 h-30Z",G.L,0.08),G.T("M332 544 h30 v32 h-30Z",dd_,2.1)),G.T("M340 532 v22","#2468B4",3.0)),G.T("M350 534 v20","#B3202A",2.6)));
}
return r;
}
if(B.t(terno)){barra=(B.t(fem)?680:B.at(({["terno_classico"]:752,["terno_slim"]:690,["social"]:722,["blazer"]:700}),k));
td=G.mais._tronco(a["sexo"],barra);
tb=G.mais._tronco_borda(a["sexo"],barra);
r=B.add(r,B.add(B.add(B.add(B.add(B.add(tr_luz,G.F(td,c)),G.F(td,("url(#"+B.s(tgid)+")"))),G.F(td,lv)),G.T(tb,G.L,3.0)),G.F(("M232 470 C216 560 226 640 230 "+B.s((barra-6))+" L248 "+B.s((barra+2))+" C244 600 246 530 252 480Z"),s,0.72)));
fundo_v=((!B.eq(k,"terno_classico"))?590:610);
r=B.add(r,G.P(("M252 426 L300 "+B.s(fundo_v)+" L348 426 C330 456 316 466 300 468 C284 466 270 456 252 426Z"),"#F7F5F0",2.5));
if((B.eq(k,"terno_classico"))){r=B.add(r,B.add(G.P(("M262 512 L300 "+B.s(fundo_v)+" L338 512 L346 "+B.s((barra-30))+" L300 "+B.s((barra-6))+" L254 "+B.s((barra-30))+"Z"),s,2.5),G.T(("M300 "+B.s(fundo_v)+" V"+B.s((barra-8))),G.L,2.0,0.6)));
for(y of B.it([636,672,708])){r=B.add(r,_bot(300,y,5.6,"#D9B25A"));
}
}
if(!B.t(fem)){g=((!B.eq(a["gravata"],"auto"))?a["gravata"]:B.M.get(({["terno_slim"]:"fina"}),k,"comum"));
r=B.add(r,G.gravata(g,(B.t(a["corGravata"])?B.at(PANO,a["corGravata"])[0]:c2),fundo_v));
}
abre=B.at(({["terno_slim"]:22,["social"]:30,["terno_classico"]:44,["blazer"]:30}),k);
for(m of B.it([1,(-1)])){X=((x)=>(300+B.mul((x-300),m)));
r=B.add(r,G.F(("M"+B.s(X(252))+" 432 L"+B.s(X(300))+" "+B.s((fundo_v+9))+" L"+B.s(X((300-abre)))+" "+B.s((fundo_v-16))+" L"+B.s(X(((300-abre)-20)))+" 534 L"+B.s(X(230))+" 440Z"),G.L,0.13));
r=B.add(r,B.add(G.P(("M"+B.s(X(252))+" 426 L"+B.s(X(300))+" "+B.s((fundo_v+4))+" L"+B.s(X((300-abre)))+" "+B.s((fundo_v-24))+" L"+B.s(X(((300-abre)-18)))+" 530 L"+B.s(X(((300-abre)-4)))+" 520 L"+B.s(X(230))+" 434Z"),c,2.6),G.T(("M"+B.s(X(252))+" 426 L"+B.s(X(((300-abre)-4)))+" 520"),d,2.0,0.78)));
}
r=B.add(r,G.T(("M300 "+B.s((fundo_v+4))+" V"+B.s((barra+6))),G.L,2.6));
for(y of B.it(((!B.eq(k,"social"))?[(fundo_v+40)]:[(fundo_v+36),(fundo_v+84)]))){r=B.add(r,_bot(312,y,6.4,((!B.eq(a["cor"],"preto"))?"#261812":"#8A8A8A")));
}
bc_b=((!B.eq(a["cor"],"preto"))?s:d);
r=B.add(r,B.add(G.T(("M246 "+B.s((barra-70))+" h36 M318 "+B.s((barra-70))+" h36"),bc_b,3.2),G.T(("M246 "+B.s((barra-73))+" h36 M318 "+B.s((barra-73))+" h36"),G.L,1.6,0.55)));
if((B.in_(k,["terno_classico","social"]))){r=B.add(r,G.P("M330 536 l28 -6 v10 l-10 6 -6 -5 -6 8Z","#F7F5F0",2.2));
}
return B.add(r,(((!B.in_(cint,["auto",""])) && (B.eq(k,"blazer")))?G.cinto(cint,640):""));
}
decote=G.F("M264 428 L270 444 L300 500 L330 444 L336 428 Q300 424 264 428Z",pk["b"]);
colarinho=((cor_)=>B.M.join("",(()=>{const __r=[];for(const m of B.it([1,(-1)])){__r.push(B.add(B.add(G.F(("M"+B.s((300+B.mul((254-300),m)))+" 440 L300 504 L"+B.s((300+B.mul((276-300),m)))+" 516 L"+B.s((300+B.mul((236-300),m)))+" 458Z"),G.L,0.13),G.P(("M"+B.s((300+B.mul((254-300),m)))+" 434 L300 500 L"+B.s((300+B.mul((276-300),m)))+" 512 L"+B.s((300+B.mul((236-300),m)))+" 452Z"),cor_,2.5)),G.T(("M"+B.s((300+B.mul((256-300),m)))+" 437 L300 496"),"#FFFFFF",1.4,0.22)));}return __r;})()));
botoes=((y0,y1)=>B.add(G.T(("M300 "+B.s(y0)+" V"+B.s((y1+14))),G.L,2.2,0.85),B.M.join("",(()=>{const __r=[];for(const y of B.it(B.range((y0+22),y1,38))){__r.push(_bot(300,y,4.6,"#F7F5F0"));}return __r;})())));
careca_gola=G.F("M256 428 C264 478 336 478 344 428 Q300 424 256 428Z",pk["b"]);
barra=(B.t(fem)?648:662);
if(!B.t(vestido)){td=G.mais._tronco(a["sexo"],barra);
tb=G.mais._tronco_borda(a["sexo"],barra);
r=B.add(r,B.add(B.add(B.add(B.add(B.add(tr_luz,G.F(td,fill)),G.F(td,("url(#"+B.s(tgid)+")"))),G.F(td,lv)),G.T(tb,G.L,3.0)),G.F(("M232 472 C218 550 226 610 230 "+B.s((barra-6))+" L248 "+B.s((barra+2))+" C244 590 246 530 252 482Z"),s,0.72)));
r=B.add(r,G.T("M262 620 q14 10 26 2 M344 560 q-12 14-26 14",d,2.4,0.75));
}else{td=G.mais._tronco("f",640);
tb=G.mais._tronco_borda("f",640);
r=B.add(r,B.add(B.add(B.add(B.add(B.add(tr_luz,G.F(td,fill)),G.F(td,("url(#"+B.s(tgid)+")"))),G.F(td,lv)),G.T(tb,G.L,3.0)),G.F("M232 472 C218 550 226 610 230 634 L248 642 C244 590 246 530 252 482Z",s,0.72)));
}
cint_auto=(B.t(fem)?"":B.M.get(({["polo"]:"couro",["camisa"]:"couro",["camisa_curta"]:"couro",["camiseta"]:"preto",["colete"]:"couro"}),k,""));
cg=(B.t(a["corGravata"])?B.at(PANO,a["corGravata"])[0]:c2);
_gola_banda=B.def((function(d_in,d_out,cor_b,esp=2.4){return B.add(G.F(d_out,G.L,0.12),G.P(d_in,cor_b,esp));
}),["d_in", "d_out", "cor_b", "esp"]);
if((B.in_(k,["camisa","camisa_curta","polo"]))){r=B.add(r,B.add(B.add(decote,colarinho(((!B.eq(k,"polo"))?fill:c))),botoes(500,((!B.eq(k,"polo"))?barra:570))));
r=B.add(r,G.T(((!B.eq(k,"polo"))?"M322 540 h34 v30 h-34z":"M322 540 h30"),d,2.6,0.8));
if((!B.t(fem) && (!B.in_(a["gravata"],["auto",""])) && (!B.eq(k,"polo")))){r=B.add(r,B.add(G.gravata(a["gravata"],cg,628),colarinho(fill)));
}
}else{if((B.eq(k,"camiseta"))){r=B.add(r,B.add(careca_gola,_gola_banda("M250 436 C262 484 338 484 350 436 L345 446 C332 490 268 490 255 446Z","M254 446 C268 494 332 494 346 446 L345 453 C332 498 268 498 255 453Z",s,2.3)));
r=B.add(r,B.add(G.T("M276 560 h48 M300 534 v66",G.L,9.5,0.12),G.T("M276 560 h48 M300 534 v66","#F7F5F0",7.5)));
}else{if((B.eq(k,"moletom"))){r=B.add(r,G.F("M242 444 C236 508 264 532 300 532 C336 532 364 508 358 444Z",G.L,0.12));
r=B.add(r,G.P("M240 436 C232 500 262 526 300 526 C338 526 368 500 360 436 C348 470 326 486 300 486 C274 486 252 470 240 436Z",s,2.8));
r=B.add(r,B.add(G.T("M284 508 l-4 64 M316 508 l4 58",G.L,5.5,0.22),G.T("M284 508 l-4 64 M316 508 l4 58","#F4EFE4",4.2)));
r=B.add(r,B.add(B.add(G.P("M252 590 H348 L362 648 C320 660 280 660 238 648Z",c,2.7),G.T("M256 594 H344",G.L,2.0,0.25)),G.P(("M224 "+B.s((barra-18))+" C270 "+B.s((barra-2))+" 330 "+B.s((barra-2))+" 376 "+B.s((barra-18))+" L376 "+B.s((barra+8))+" C330 "+B.s((barra+22))+" 270 "+B.s((barra+22))+" 224 "+B.s((barra+8))+"Z"),s,2.7)));
}else{if((B.eq(k,"sueter"))){r=B.add(r,B.add(B.add(decote,colarinho("#F7F5F0")),G.P("M240 438 L300 548 L360 438 L348 434 L300 522 L252 434Z",s,2.5)));
r=B.add(r,B.add(G.P(("M224 "+B.s((barra-22))+" C270 "+B.s((barra-6))+" 330 "+B.s((barra-6))+" 376 "+B.s((barra-22))+" L376 "+B.s((barra+8))+" C330 "+B.s((barra+22))+" 270 "+B.s((barra+22))+" 224 "+B.s((barra+8))+"Z"),s,2.7),G.T(("M240 "+B.s((barra-10))+"v22 M264 "+B.s((barra-4))+"v22 M288 "+B.s(barra)+"v22 M312 "+B.s(barra)+"v22 M336 "+B.s((barra-4))+"v22 M360 "+B.s((barra-10))+"v22"),d,2.4,0.75)));
if((!B.t(fem) && (!B.in_(a["gravata"],["auto",""])))){r=B.add(r,G.gravata(a["gravata"],cg,532));
}
}else{if((B.eq(k,"jaqueta"))){dentro=B.at(PANO,((!B.eq(a["cor"],"branco"))?"branco":"cinza"))[0];
r=B.add(r,B.add(G.P("M262 438 L300 500 L338 438 L346 662 C316 670 284 670 254 662Z",dentro,2.7),careca_gola));
for(m of B.it([1,(-1)])){X=((x)=>(300+B.mul((x-300),m)));
r=B.add(r,G.F(("M"+B.s(X(252))+" 444 L"+B.s(X(274))+" 525 L"+B.s(X(248))+" 518 L"+B.s(X(232))+" 452Z"),G.L,0.14));
r=B.add(r,B.add(B.add(B.add(B.add(G.P(("M"+B.s(X(252))+" 436 L"+B.s(X(272))+" 520 L"+B.s(X(248))+" 512 L"+B.s(X(232))+" 446Z"),c,2.6),G.T(("M"+B.s(X(262))+" 500 V"+B.s((barra+6))),G.L,2.8)),G.T(("M"+B.s(X(254))+" 520 V"+B.s(barra)),"#D9A24A",2.4)),G.F(("M"+B.s(X(230))+" 554 h"+B.s(B.mul(26,m))+" v24 h"+B.s(B.mul((-26),m))+"Z"),G.L,0.12)),G.P(("M"+B.s(X(232))+" 548 h"+B.s(B.mul(26,m))+" v26 h"+B.s(B.mul((-26),m))+"Z"),c,2.5)));
for(y of B.it([556,600,644])){r=B.add(r,_bot(X(254),y,4.6,"#C9A04A"));
}
}
}else{if((B.eq(k,"colete"))){r=B.add(r,B.add(decote,colarinho(fill)));
r=B.add(r,G.gravata(((!B.eq(a["gravata"],"auto"))?a["gravata"]:"comum"),cg,620));
cv=((!B.eq(a["cor2"],a["cor"]))?B.at(PANO,a["cor2"]):PANO["preto"]);
r=B.add(r,G.P("M244 438 L262 436 C266 500 284 540 300 560 C316 540 334 500 338 436 L356 438 C374 500 368 590 370 650 L300 690 L230 650 C232 590 226 500 244 438Z",cv[0],2.9));
r=B.add(r,B.add(B.add(B.add(G.T("M300 562 V686",G.L,2.5),B.M.join("",(()=>{const __r=[];for(const y of B.it([584,618,652])){__r.push(_bot(312,y,5.4,"#D9B25A"));}return __r;})())),G.T("M244 600 h34 M322 600 h34",cv[1],3.4)),G.T("M244 598 h34 M322 598 h34",G.L,1.6,0.5)));
}else{if((B.eq(k,"blusa_saia"))){r=B.add(r,G.F("M256 428 C268 486 332 486 344 428 Q300 424 256 428Z",pk["b"]));
r=B.add(r,_gola_banda("M250 438 C268 488 332 488 350 438 L345 448 C328 494 272 494 255 448Z","M254 448 C272 498 328 498 346 448 L345 454 C328 502 272 502 255 454Z","#F7F5F0",2.2));
r=B.add(r,_bot(300,490,7.5,"#E9BC4A"));
}else{if((B.eq(k,"blusa_laco"))){c2e=G.mix(c2,"#120804",0.28);
c2l=G.mix(c2,"#FFFFFF",0.26);
r=B.add(r,G.F("M268 446 C278 464 322 464 332 446 L328 456 C316 470 284 470 272 456Z",G.L,0.12));
r=B.add(r,G.P("M266 440 C276 458 324 458 334 440 L330 432 C318 444 282 444 270 432Z",c2,2.5));
r=B.add(r,B.add(G.P("M292 468 L270 552 L288 556 L300 480 L312 556 L330 552 L308 468Z",c2,2.5),G.P("M300 462 C270 436 246 452 256 476 C266 492 288 478 300 466 C312 478 334 492 344 476 C354 452 330 436 300 462Z",c2,2.5)));
r=B.add(r,B.add(G.T("M268 462 L292 464 M332 462 L308 464",c2e,2.4,0.65),G.T("M262 452 C272 448 282 450 290 456 M338 452 C328 448 318 450 310 456",c2l,1.8,0.65)));
r=B.add(r,B.add(G.E(300,464,10,9.5,c2,2.5),G.E(298,461,3.5,2.2,c2l,0,0.55)));
}else{if((B.eq(k,"blusa_babado"))){r=B.add(r,B.add(G.F("M260 428 C272 476 328 476 340 428 Q300 424 260 428Z",pk["b"]),G.T("M262 438 C274 476 326 476 338 438",G.L,2.5)));
for([y,w] of B.it([[470,70],[510,62]])){p=(B.mul(2,w)/6);
r=B.add(r,G.F(("M"+B.s(((300-w)+4))+" "+B.s((y+4))+" H"+B.s(((300+w)-4))+" L"+B.s(((300+w)-2))+" "+B.s((y+18))+" H"+B.s(((300-w)+2))+"Z"),G.L,0.13));
r=B.add(r,G.P(((("M"+B.s((300-w))+" "+B.s((y-18))+" C"+B.s((300-B.mul(w,0.4)))+" "+B.s((y+14))+" "+B.s((300+B.mul(w,0.4)))+" "+B.s((y+14))+" "+B.s((300+w))+" "+B.s((y-18))+" L"+B.s((300+w))+" "+B.s((y+6)))+B.M.join("",(()=>{const __r=[];for(const i of B.it(B.range(6))){__r.push((" q"+B.s(((-p)/2))+" 22 "+B.s((-p))+" 0"));}return __r;})()))+" Z"),fill,2.6));
r=B.add(r,G.T(("M"+B.s(((300-w)+6))+" "+B.s((y-14))+" C"+B.s((300-B.mul(w,0.4)))+" "+B.s((y+16))+" "+B.s((300+B.mul(w,0.4)))+" "+B.s((y+16))+" "+B.s(((300+w)-6))+" "+B.s((y-14))),"#FFFFFF",1.6,0.22));
}
}else{if((B.eq(k,"cardigan"))){inner=B.at(PANO,((!B.eq(a["cor"],"branco"))?"branco":"rosa"))[0];
r=B.add(r,B.add(B.add(G.P("M258 438 L300 560 L342 438 L344 660 C316 668 284 668 256 660Z",inner,2.6),G.F("M262 428 C274 468 326 468 338 428 Q300 424 262 428Z",pk["b"])),G.T("M266 438 C276 468 324 468 334 438",G.L,2.4)));
for(m of B.it([1,(-1)])){X=((x)=>(300+B.mul((x-300),m)));
r=B.add(r,G.P(("M"+B.s(X(250))+" 435 C"+B.s(X(256))+" 518 "+B.s(X(274))+" 558 "+B.s(X(274))+" "+B.s((barra+8))+" L"+B.s(X(286))+" "+B.s((barra+8))+" C"+B.s(X(286))+" 558 "+B.s(X(268))+" 518 "+B.s(X(262))+" 437Z"),s,2.4));
r=B.add(r,G.T(("M"+B.s(X(256))+" 440 C"+B.s(X(262))+" 520 "+B.s(X(280))+" 560 "+B.s(X(280))+" "+B.s((barra+6))),G.mix(s,"#FFFFFF",0.22),1.5,0.45));
}
for(y of B.it([572,606,640])){r=B.add(r,_bot(280,y,5.4,"#F4EFE4"));
}
}else{if(B.t(vestido)){if((B.eq(k,"vestido_envelope"))){r=B.add(r,G.F("M260 428 L300 534 L340 428 Q300 424 260 428Z",pk["b"]));
r=B.add(r,B.add(B.add(G.F("M262 442 L352 612 L344 618 L254 446Z",G.L,0.12),G.P("M250 434 L354 606 L346 614 L260 440Z",c2,2.4)),G.P("M348 434 L296 542 L288 536 L340 432Z",c2,2.4)));
r=B.add(r,G.P("M340 620 q30 6 30 44 q-14-4-18-18 q-4 24-18 34 q-4-30 6-56Z",c2,2.6));
}else{if((B.eq(k,"vestido_gola"))){r=B.add(r,B.add(B.add(botoes(466,620),G.F("M300 458 C288 436 262 440 244 454 C254 486 284 490 300 468 C316 490 346 486 356 454 C338 440 312 436 300 458Z",G.L,0.12)),G.P("M300 452 C288 430 262 434 244 448 C254 480 284 484 300 462 C316 484 346 480 356 448 C338 434 312 430 300 452Z","#F7F5F0",2.5)));
}else{if((B.eq(k,"vestido_social"))){r=B.add(r,G.F("M246 428 C262 504 338 504 354 428 Q300 424 246 428Z",pk["b"]));
r=B.add(r,_gola_banda("M239 438 C258 510 342 510 361 438 L356 448 C338 520 262 520 244 448Z","M244 448 C262 522 338 522 356 448 L355 454 C338 526 262 526 245 454Z","#E9BC4A",2.3));
for([x,y] of B.it([[262,540],[338,546],[300,580],[254,730],[344,780],[286,860],[236,930],[370,900],[316,960]])){r=B.add(r,B.add(G.F(("M"+B.s(x)+" "+B.s((y-9))+" Q"+B.s((x+1.8))+" "+B.s((y-1.8))+" "+B.s((x+9))+" "+B.s(y)+" Q"+B.s((x+1.8))+" "+B.s((y+1.8))+" "+B.s(x)+" "+B.s((y+9))+" Q"+B.s((x-1.8))+" "+B.s((y+1.8))+" "+B.s((x-9))+" "+B.s(y)+" Q"+B.s((x-1.8))+" "+B.s((y-1.8))+" "+B.s(x)+" "+B.s((y-9))+"Z"),"#FFE9A0",0.85),G.E(x,y,2,2,"#FFFFFF")));
}
}else{if((B.eq(k,"vestido_reto"))){r=B.add(r,G.F("M260 428 C272 470 328 470 340 428 Q300 424 260 428Z",pk["b"]));
r=B.add(r,_gola_banda("M254 440 C270 476 330 476 346 440 L342 450 C328 484 272 484 258 450Z","M258 450 C272 486 328 486 342 450 L341 456 C328 490 272 490 259 456Z",c2,2.2));
}else{r=B.add(r,G.F("M256 428 C266 476 334 476 344 428 Q300 424 256 428Z",pk["b"]));
r=B.add(r,_gola_banda("M252 440 C266 482 334 482 348 440 L344 450 C330 490 270 490 256 450Z","M256 450 C270 492 330 492 344 450 L343 456 C330 496 270 496 257 456Z","#F7F5F0",2.2));
}
}
}
}
r=B.add(r,G.F("M226 648 C270 666 330 666 374 648 L374 656 C330 674 270 674 226 656Z",G.L,0.14));
r=B.add(r,G.P("M228 616 C270 632 330 632 372 616 L376 650 C330 668 270 668 224 650Z",((B.eq(k,"vestido_social"))?"#E9BC4A":c2),2.7));
}
}
}
}
}
}
}
}
}
}
}
cf=((B.eq(cint,"auto"))?cint_auto:cint);
return B.add(r,(B.t(cf)?G.cinto(cf,(B.t(vestido)?626:640)):""));
}),["k", "a", "pk", "PANO", "uid"]);
G.BIB=({["sumo"]:"Sumo sacerdote",["romano"]:"Soldado romano",["centuriao"]:"Centurião",["filisteu"]:"Guerreiro filisteu",["camelo"]:"Profeta (pele de camelo)",["apostolo"]:"Apóstolo",["escriba"]:"Escriba",["campones"]:"Semeador",["rei"]:"Rei",["rainha"]:"Rainha",["profetisa"]:"Profetisa",["diaconisa"]:"Manto bordado",["romana"]:"Dama romana"});
G.MANGA_COR=({["jaleco"]:"#F6F4EE",["sumo"]:"#2F4A8A",["romano"]:"#9E2B20",["centuriao"]:"#9E2B20",["filisteu"]:"#6E4A8A",["camelo"]:"#8E6338"});
G.manto=B.def((function(cor,fem){var _,c,fill,gd,r,s;;[c,s,_]=B.it(cor);
;[gd,fill]=B.it(G._rg(c,G.mix(c,"#FFFFFF",0.16),G.mix(c,"#120804",0.28),false));
r=B.add(gd,G.P("M250 426 C170 444 114 554 104 700 C96 830 84 930 70 996 C140 1018 460 1018 530 996 C516 930 504 830 496 700 C486 554 430 444 350 426Z",fill,2.9));
r=B.add(r,B.add(G.F("M204 452 C148 530 140 720 108 910 L98 990 L176 1002 C186 820 186 560 222 452Z",s,0.72),G.F("M396 452 C452 530 460 720 492 910 L502 990 L424 1002 C414 820 414 560 378 452Z",s,0.68)));
return B.add(r,G.T("M162 490 C134 610 128 770 106 958 M438 490 C466 610 472 770 494 958","#FFFFFF",2.0,0.14));
}),["cor", "fem"]);
G.biblica=B.def((function(k,a,pk,PANO,pe,uid=0){var X,base_longa,c,c2,cor,cor_,corpo,d,d2,dentes,faixa,fem,ff,fg,fim,g,gc,gd,gf,gg,gx,gy,i,j,longa,luz,luzp,m,mf,mg,mm,of,ofi,og,ouro,peitoral,pelo,pernas,pf,pg,r,s,s2,sb,sombrap,tf,tg,x,y;fem=(B.eq(a["sexo"],"f"));
corpo=a["corpo"];
;[c,s,d]=B.it(B.at(PANO,a["cor"]));
;[c2,s2,d2]=B.it(B.at(PANO,a["cor2"]));
ouro="#E9BC4A";
longa="M252 426 C268 468 286 494 300 498 C314 494 332 468 348 426 C374 432 384 454 386 488 C400 620 408 860 420 1030 C380 1050 330 1042 300 1036 C270 1042 220 1050 180 1030 C192 860 200 620 214 488 C216 454 226 432 252 426Z";
if(B.t(fem)){longa="M254 426 C272 454 286 466 300 468 C314 466 328 454 346 426 C370 432 384 450 382 486 C384 536 372 586 368 634 C396 740 418 900 432 1030 C390 1054 340 1036 300 1042 C256 1052 210 1056 168 1030 C182 900 204 740 232 634 C228 586 216 536 218 486 C216 450 230 432 254 426Z";
}
base_longa=B.def((function(cor,sb,db,barra){var fill,gd,lv,lvg,r;;[gd,fill]=B.it(G._rg(cor,G.mix(cor,"#FFFFFF",0.16),G.mix(cor,"#120804",0.24),false));
;[lvg,lv]=B.it(G._luz_vert(0.07,0.16));
r=B.add(B.add(B.add(B.add(B.add(pe((B.t(fem)?248:240),1,pk),pe((B.t(fem)?352:360),(-1),pk)),gd),lvg),G.P(longa,fill,2.9)),G.F(longa,lv));
r=B.add(r,G.F("M236 650 C212 770 196 900 190 1028 L234 1036 C228 890 244 760 262 672Z",sb,0.68));
r=B.add(r,B.add(G.T("M278 690 C270 800 276 920 264 1030 M326 690 C338 800 332 930 348 1028",db,2.6,0.78),G.T("M300 680 C302 800 298 920 302 1028",sb,2.0,0.45)));
r=B.add(r,B.add(G.T("M184 1012 C220 1032 268 1022 300 1020 C332 1018 380 1032 418 1012",G.L,9.5,0.2),G.T("M184 1012 C220 1032 268 1022 300 1020 C332 1018 380 1032 418 1012",barra,7.5)));
return B.add(r,G.T("M188 1010 C222 1028 268 1019 300 1017 C332 1015 378 1028 414 1010","#FFFFFF",1.6,0.26));
}),["cor", "sb", "db", "barra"]);
faixa=B.def((function(cor,fio,y=632){var fill,gd;;[gd,fill]=B.it(G._rg(cor,G.mix(cor,"#FFFFFF",0.2),G.mix(cor,"#120804",0.28),true));
return B.add(B.add(B.add(B.add(gd,G.F(("M220 "+B.s((y+32))+" C260 "+B.s((y+48))+" 340 "+B.s((y+48))+" 380 "+B.s((y+32))+" L378 "+B.s((y+42))+" C340 "+B.s((y+58))+" 260 "+B.s((y+58))+" 222 "+B.s((y+42))+"Z"),G.L,0.16)),G.P(("M222 "+B.s((y-6))+" C260 "+B.s((y+10))+" 340 "+B.s((y+10))+" 378 "+B.s((y-6))+" L381 "+B.s((y+34))+" C340 "+B.s((y+52))+" 260 "+B.s((y+52))+" 219 "+B.s((y+34))+"Z"),fill,2.6)),G.T(("M222 "+B.s((y+14))+" C262 "+B.s((y+30))+" 338 "+B.s((y+30))+" 379 "+B.s((y+14))),fio,4.0)),G.T(("M226 "+B.s((y-1))+" C264 "+B.s((y+14))+" 336 "+B.s((y+14))+" 374 "+B.s((y-1))),"#FFFFFF",1.5,0.28));
}),["cor", "fio", "y"]);
pernas=((y0)=>B.add(B.add(G.v3.pernas_nuas(pk,corpo,false,y0),pe(256,1,pk)),pe(344,(-1),pk)));
if((B.eq(k,"sumo"))){r=base_longa("#2F4A8A","#20355C","#4C6A9E",ouro);
for([i,x] of B.it(B.enumerate(B.range(192,412,27)))){gc=(B.t(B.mod(i,2))?"#B3202A":ouro);
r=B.add(r,B.add(G.E(x,(1030+(((1<i)&&(i<6))?6:2)),9,12,gc,2.4),G.E((x-2.5),(1026+(((1<i)&&(i<6))?6:2)),2.5,2.5,"#FFFFFF",0,0.55)));
}
r=B.add(r,B.add(G.P("M250 470 L350 470 L368 840 C330 858 270 858 232 840Z","#F4EFE4",3.0),G.F("M254 476 L268 842 L235 838 L250 476Z","#D6CAB4",0.55)));
for([x,cor] of B.it([[262,ouro],[282,"#B3202A"],[300,"#5E3478"],[318,"#B3202A"],[338,ouro]])){r=B.add(r,G.T(("M"+B.s(x)+" 650 L"+B.s((300+B.mul((x-300),1.5)))+" 846"),cor,7.5,0.9));
}
r=B.add(r,faixa(ouro,"#B3202A",628));
;[og,of]=B.it(G._rg(ouro,"#FFF4C4","#9B6E18",false));
r=B.add(r,og);
for(m of B.it([1,(-1)])){X=((x)=>(300+B.mul((x-300),m)));
r=B.add(r,B.add(B.add(G.P(("M"+B.s(X(234))+" 438 L"+B.s(X(258))+" 436 L"+B.s(X(272))+" 534 L"+B.s(X(244))+" 542Z"),"#C9A04A",2.5),G.E(X(246),454,13,11,"#2F6B45",2.6)),G.E(X(243),450,3.2,2.6,"#FFFFFF",0,0.55)));
}
r=B.add(r,B.add(B.add(G.T("M258 530 L236 448 M342 530 L364 448",ouro,4.5),G.F("M246 522 h108 v112 c-32 9-76 9-108 0Z",G.L,0.18)),G.P("M246 516 h108 v112 c-32 9 -76 9 -108 0Z",of,3.0)));
r=B.add(r,G.T("M254 522 h92","#FFF6CC",1.8,0.65));
for([i,g] of B.it(B.enumerate(["#C0392B","#1E9E5A","#2468B4","#7D3C98","#E08E0B","#0E8F7E","#D6453D","#3498DB","#27AE60","#8E44AD","#D4AC0D","#16A085"]))){gx=(260+B.mul(B.mod(i,3),30));
gy=(528+B.mul(Math.floor(i/3),24));
r=B.add(r,(("<rect x=\""+B.s(gx)+"\" y=\""+B.s(gy)+"\" width=\"22\" height=\"17\" rx=\"4.5\" fill=\""+B.s(g)+"\" stroke=\""+B.s(G.L)+"\" stroke-width=\"2.1\"/>")+G.T(("M"+B.s((gx+4))+" "+B.s((gy+3))+" h10"),"#FFFFFF",1.6,0.55)));
}
return r;
}
if((B.in_(k,["romano","centuriao"]))){ofi=(B.eq(k,"centuriao"));
r="";
if(B.t(ofi)){r=B.add(r,G.manto(PANO["vinho"],fem));
}
if(!B.t(fem)){r=B.add(r,pernas(860));
if(B.t(ofi)){;[gg,gf]=B.it(G._rg("#D9B25A","#FFF4C4","#7A5616",false));
r=B.add(r,gg);
for(x of B.it([256,344])){r=B.add(r,B.add(G.P(("M"+B.s((x-20))+" 930 C"+B.s((x-17))+" 960 "+B.s((x-14))+" 992 "+B.s((x-13))+" 1018 L"+B.s((x+13))+" 1018 C"+B.s((x+14))+" 992 "+B.s((x+17))+" 960 "+B.s((x+20))+" 930Z"),gf,2.7),G.T(("M"+B.s(x)+" 938 V1012"),"#FFF4C4",2.8,0.85)));
}
}else{for(x of B.it([256,344])){r=B.add(r,G.T(("M"+B.s((x-20))+" 940 L"+B.s((x+20))+" 975 M"+B.s((x+20))+" 940 L"+B.s((x-20))+" 975 M"+B.s((x-18))+" 985 L"+B.s((x+18))+" 1015 M"+B.s((x+18))+" 985 L"+B.s((x-18))+" 1015"),"#6B3A1E",5.5));
}
}
;[gd,tf]=B.it(G._rg("#9E2B20","#BA4234","#681810",false));
r=B.add(r,gd);
r=B.add(r,G.P("M226 620 C270 636 330 636 374 620 C388 720 392 810 398 884 C340 900 260 900 202 884 C208 810 212 720 226 620Z",tf,2.9));
}else{r=B.add(r,base_longa("#9E2B20","#6E1A12","#C4503F",ouro));
}
for(x of B.it(B.range(216,384,28))){r=B.add(r,B.add(B.add(G.P(("M"+B.s(x)+" 640 h26 l4 "+B.s((110+(B.mod(x,56)/4)))+" q-17 14 -34 0Z"),"#7A4A26",2.6),G.E((x+14),746,5.5,5.5,ouro,2.0)),G.E((x+13),744.5,1.8,1.8,"#FFF8D0",0,0.7)));
}
peitoral=(B.t(ofi)?"#D4B056":"#B9C1CC");
luzp=(B.t(ofi)?"#FFF2B0":"#E6EBF0");
sombrap=(B.t(ofi)?"#8A6A24":"#86909E");
r=(r+("<linearGradient id=\"ml"+B.s(uid)+"\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\".4\"><stop offset=\"0\" stop-color=\""+B.s(sombrap)+"\"/><stop offset=\".48\" stop-color=\""+B.s(peitoral)+"\"/><stop offset=\".76\" stop-color=\""+B.s(luzp)+"\"/><stop offset=\"1\" stop-color=\""+B.s(sombrap)+"\"/></linearGradient>"));
r=B.add(r,G.P("M246 428 C264 456 282 470 300 472 C318 470 336 456 354 428 C374 436 386 460 388 498 C374 568 376 610 374 646 C330 672 270 672 226 646 C224 610 226 568 212 498 C214 460 226 436 246 428Z",("url(#ml"+B.s(uid)+")"),3.0));
r=B.add(r,G.F("M228 476 L246 488 C242 560 242 612 240 644 L228 638 C228 594 226 544 218 504Z",sombrap,0.5));
if(B.t(ofi)){r=B.add(r,G.T("M250 518 C272 542 290 528 300 512 C310 528 328 542 350 518 M256 572 C280 590 320 590 344 572 M300 516 V636","#7A5616",2.6,0.8));
r=B.add(r,B.add(B.add(B.add(B.add(B.add(G.E(260,486,12,12,"#E9BC4A",2.4),G.E(257,483,3,3,"#FFFFFF",0,0.55)),G.E(340,486,12,12,"#E9BC4A",2.4)),G.E(337,483,3,3,"#FFFFFF",0,0.55)),G.E(300,540,15,15,"#B3202A",2.6)),G.E(296,535,4,4,"#F6A6A6",0,0.75)));
}else{for(y of B.it([522,556,590,622])){r=B.add(r,B.add(G.T(("M226 "+B.s(y)+" C262 "+B.s((y+16))+" 338 "+B.s((y+16))+" 374 "+B.s(y)),G.L,3.2,0.75),G.T(("M230 "+B.s((y+8))+" C264 "+B.s((y+22))+" 336 "+B.s((y+22))+" 370 "+B.s((y+8))),luzp,2.8,0.75)));
}
r=B.add(r,G.T("M300 472 V660",G.L,2.6));
}
for(m of B.it([1,(-1)])){X=((x)=>(300+B.mul((x-300),m)));
for(i of B.it(B.range(3))){r=B.add(r,B.add(G.P(("M"+B.s(X((218-B.mul(i,3))))+" "+B.s((442+B.mul(i,22)))+" Q"+B.s(X(250))+" "+B.s((426+B.mul(i,24)))+" "+B.s(X(280))+" "+B.s((448+B.mul(i,22)))+" L"+B.s(X(278))+" "+B.s((466+B.mul(i,22)))+" Q"+B.s(X(248))+" "+B.s((448+B.mul(i,24)))+" "+B.s(X((216-B.mul(i,3))))+" "+B.s((464+B.mul(i,22)))+"Z"),peitoral,2.4),G.T(("M"+B.s(X((224-B.mul(i,3))))+" "+B.s((446+B.mul(i,22)))+" Q"+B.s(X(250))+" "+B.s((432+B.mul(i,24)))+" "+B.s(X(274))+" "+B.s((450+B.mul(i,22)))),luzp,1.5,0.6)));
}
}
return B.add(r,faixa("#6B3A1E",ouro,634));
}
if((B.eq(k,"filisteu"))){;[fg,ff]=B.it(G._rg("#B98A34","#FFE28A","#785216",false));
if(!B.t(fem)){r=B.add(pernas(840),fg);
for(x of B.it([256,344])){r=B.add(r,B.add(G.P(("M"+B.s((x-21))+" 930 C"+B.s((x-18))+" 960 "+B.s((x-15))+" 990 "+B.s((x-14))+" 1014 L"+B.s((x+14))+" 1014 C"+B.s((x+15))+" 990 "+B.s((x+18))+" 960 "+B.s((x+21))+" 930Z"),ff,2.7),G.T(("M"+B.s(x)+" 938 V1008"),"#FFE08A",3.0)));
}
r=B.add(r,G.P("M226 620 C270 636 330 636 374 620 L400 836 C380 870 350 846 326 874 C312 850 288 850 274 874 C250 846 220 870 200 836Z","#E8D9B5",3.0));
r=B.add(r,B.add(B.add(G.T("M206 806 C260 830 340 830 394 806","#6E4A8A",11),G.T("M214 776 C262 798 338 798 386 776","#B3362A",7.5)),G.T("M238 660 L226 836 M300 670 V846 M362 660 L374 836","#C9B68A",3.2)));
}else{r=B.add(base_longa("#6E4A8A","#4E3264","#8F6AAC","#E8D9B5"),fg);
}
r=B.add(r,G.P("M248 428 C266 456 284 470 300 472 C316 470 334 456 352 428 C374 436 386 460 388 498 C374 560 376 606 374 646 C330 670 270 670 226 646 C224 606 226 560 212 498 C214 460 226 436 248 428Z",ff,3.0));
for([j,y] of B.it(B.enumerate(B.range(490,650,22)))){for(x of B.it(B.range((232+B.mul(B.mod(j,2),12)),372,24))){r=B.add(r,B.add(G.T(("M"+B.s((x-11))+" "+B.s(y)+" q11 17 22 0"),"#6E4A12",2.5,0.72),G.T(("M"+B.s((x-9))+" "+B.s((y-3))+" q9 13 18 0"),"#FFF2B0",1.4,0.42)));
}
}
r=B.add(r,B.add(G.P("M230 448 L244 440 L370 636 L356 644Z","#6B3A1E",2.4),G.P("M356 440 L370 448 L244 644 L230 636Z","#6B3A1E",2.4)));
return B.add(B.add(B.add(r,G.E(300,542,20,20,ff,2.8)),G.E(294,536,5,4,"#FFFFFF",0,0.55)),faixa("#B3362A",ouro,634));
}
if((B.eq(k,"camelo"))){;[pelo,sb,luz]=B.it(["#A87845","#7E5830","#D2A56C"]);
;[pg,pf]=B.it(G._rg(pelo,luz,sb,false));
if(!B.t(fem)){r=B.add(pernas(880),pg);
fim=910;
}else{r=B.add(base_longa("#8A6B4A","#66492E","#AC8C68","#5A3A20"),pg);
fim=930;
}
dentes=B.M.join("",(()=>{const __r=[];for(const [i,x] of B.it(B.enumerate(B.range(396,196,(-22))))){__r.push((" L"+B.s(x)+" "+B.s(B.add(fim,(B.t(B.mod(i,2))?30:(-4))))));}return __r;})());
r=B.add(r,B.add(G.P(("M250 426 C268 456 284 472 300 474 C316 472 332 456 350 426 C374 434 386 456 384 494 C382 544 370 590 370 634 C390 720 404 830 414 "+B.s(fim)+B.s(dentes)+" L186 "+B.s(fim)+" C196 830 210 720 230 634 C230 590 218 544 216 494 C214 456 226 434 250 426Z"),pf,3.0),G.F(("M238 650 C220 740 208 830 202 "+B.s((fim-6))+" L244 "+B.s((fim+10))+" C240 830 250 750 264 670Z"),sb,0.68)));
for([x,y] of B.it([[250,500],[350,506],[272,556],[326,566],[246,590],[356,596],[300,520],[262,690],[330,700],[296,740],[230,760],[366,768],[270,800],[336,820],[300,860],[220,860],[382,866],[256,872],[350,884],[300,610]])){r=B.add(r,B.add(G.T(("M"+B.s((x-12))+" "+B.s((y-7))+" q5 14 4 18 M"+B.s(x)+" "+B.s((y-9))+" q4 14 2 20 M"+B.s((x+12))+" "+B.s((y-7))+" q2 14 -2 18"),sb,2.8,0.78),G.T(("M"+B.s((x-6))+" "+B.s((y-12))+" q3 8 2 12"),luz,2.2,0.68)));
}
r=B.add(r,B.add(B.add(G.P("M222 628 C260 646 340 646 378 628 L380 664 C340 682 260 682 220 664Z","#4A2A16",2.8),G.P("M278 666 l-8 74 14 2 8-74Z","#6B3A1E",2.3)),G.P("M300 668 l8 62 12-4-8-60Z","#6B3A1E",2.3)));
return B.add(r,G.P("M244 428 C218 440 212 464 224 486 C240 470 252 480 262 494 C272 478 286 482 300 500 C314 482 328 478 338 494 C348 480 360 470 376 486 C388 464 382 440 356 428 C338 456 318 472 300 474 C282 472 262 456 244 428Z","#C49663",2.7));
}
if((B.eq(k,"apostolo"))){r=base_longa(...B.it(PANO["linho"]),c2);
m=B.at(PANO,a["cor"]);
;[mg,mf]=B.it(G._rg(m[0],m[2],m[1],false));
r=B.add(r,mg);
r=B.add(r,G.P("M250 430 C200 444 176 530 176 640 C172 780 160 900 150 990 C186 1006 232 1004 258 990 C250 860 260 740 278 660 C316 620 360 560 396 500 C392 464 374 436 350 428 C320 492 284 564 244 600 C236 540 242 470 250 430Z",mf,3.0));
r=B.add(r,B.add(G.T("M206 500 C196 640 196 820 184 978 M250 612 C300 580 350 530 388 474",m[1],4.8,0.8),G.T("M232 660 C228 780 226 890 230 984",m[2],3.0,0.68)));
return B.add(r,G.P("M262 634 C290 656 340 654 374 630 L376 644 C340 668 290 670 260 648Z","#8A5A30",2.2));
}
if((B.eq(k,"escriba"))){r=B.add(base_longa(c,s,d,ouro),faixa("#6B3A1E",ouro));
r=B.add(r,B.add(G.P("M244 428 C222 496 232 640 232 900 L268 908 C268 700 262 540 262 450Z",c2,2.8),G.P("M356 428 C378 496 368 640 368 900 L332 908 C332 700 338 540 338 450Z",c2,2.8)));
r=B.add(r,B.add(B.add(G.T("M240 870 h20 M340 870 h20 M240 888 h20 M340 888 h20",ouro,3.8),G.P("M338 668 h44 v52 h-44Z","#2B2118",2.6)),G.E(360,668,16,7,"#4A3A2A",2.2)));
return B.add(B.add(r,G.T("M352 664 L338 600 M368 664 L378 610",G.L,5.5)),G.T("M352 664 L338 600 M368 664 L378 610","#C9A36A",3.0));
}
if((B.eq(k,"campones"))){if(!B.t(fem)){;[tg,tf]=B.it(G._rg(c,d,s,false));
r=B.add(B.add(pernas(860),tg),G.P("M252 426 C268 468 286 494 300 498 C314 494 332 468 348 426 C374 434 384 456 386 494 C398 590 402 720 410 880 C372 900 336 886 300 892 C264 898 228 902 190 880 C198 720 202 590 214 494 C216 456 226 434 252 426Z",tf,3.0));
r=B.add(r,G.F("M240 660 C224 740 214 820 210 876 L246 888 C242 820 252 740 264 672Z",s,0.68));
}else{r=base_longa(c,s,d,c2);
}
r=B.add(r,B.add(B.add(faixa("#8A6A3A","#C9A36A",628),G.P("M250 668 C262 760 250 800 236 840 C272 862 330 862 366 840 C350 800 338 760 350 668Z","#C9B489",2.8)),G.T("M262 800 C290 816 320 816 342 800","#9C865C",4.0)));
for([x,y] of B.it([[276,810],[292,818],[312,816],[326,806],[300,802]])){r=B.add(r,B.add(G.E(x,y,6.5,4.5,"#C9A04A",2.0),G.E((x-2),(y-1),1.6,1.2,"#FFF4CC",0,0.6)));
}
return B.add(B.add(r,G.P("M250 438 L260 432 L356 656 L346 662Z","#8B5A2B",2.4)),G.T("M256 440 L350 656","#B8824B",1.6,0.55));
}
if((B.eq(k,"rei"))){r=B.add(G.manto(((!B.eq(a["cor"],"vinho"))?PANO["vinho"]:PANO["purpura"]),fem),base_longa(c,s,d,ouro));
;[og,of]=B.it(G._rg(ouro,"#FFF4C4","#9B6E18",false));
r=B.add(r,og);
r=B.add(r,G.P("M268 480 L332 480 L346 1022 C316 1032 284 1032 254 1022Z",of,2.8));
for(y of B.it([560,720,800,880,960])){r=B.add(r,B.add(G.P(("M300 "+B.s((y-17))+" l13 17 -13 17 -13 -17Z"),"#B3202A",2.2),G.E(296,(y-5),3,3,"#F6A6A6",0,0.75)));
}
r=B.add(r,B.add(B.add(faixa(ouro,"#B3202A",628),G.E(300,652,15,15,"#2468B4",2.6)),G.E(295,647,4,4,"#A6D4FA",0,0.8)));
r=B.add(r,G.F("M244 432 C256 502 276 544 300 550 C324 544 344 502 356 432 L414 458 C398 552 352 604 300 610 C248 604 202 552 186 458Z",G.L,0.14));
r=B.add(r,G.P("M244 426 C256 496 276 538 300 544 C324 538 344 496 356 426 L414 452 C398 546 352 598 300 604 C248 598 202 546 186 452Z","#F7F3EA",2.8));
for([x,y] of B.it([[204,466],[226,522],[258,562],[300,576],[342,562],[374,522],[396,466]])){r=B.add(r,G.F(("M"+B.s(x)+" "+B.s((y-9))+" C"+B.s((x+6))+" "+B.s(y)+" "+B.s((x+6))+" "+B.s((y+8))+" "+B.s(x)+" "+B.s((y+8))+" C"+B.s((x-6))+" "+B.s((y+8))+" "+B.s((x-6))+" "+B.s(y)+" "+B.s(x)+" "+B.s((y-9))+"Z"),"#2A1A14"));
}
return B.add(B.add(B.add(B.add(B.add(r,G.T("M244 448 C262 540 338 540 356 448",G.L,10,0.22)),G.T("M244 448 C262 540 338 540 356 448",ouro,7.5)),G.E(300,518,17,17,of,2.8)),G.E(300,518,7.5,7.5,"#B3202A",2.2)),G.E(297,515,2.5,2.5,"#F6A6A6",0,0.8));
}
if((B.eq(k,"rainha"))){r=B.add(G.manto(B.at(PANO,a["cor2"]),true),base_longa(c,s,d,ouro));
;[og,of]=B.it(G._rg(ouro,"#FFF4C4","#9B6E18",false));
r=B.add(r,og);
r=B.add(r,B.add(G.P("M286 480 L314 480 L362 1022 C322 1036 278 1036 238 1022Z",G.mix(c,"#FFFFFF",0.35),2.8),G.T("M286 480 L238 1022 M314 480 L362 1022",ouro,6.0)));
for([x,y] of B.it([[300,600],[300,720],[286,840],[314,840],[268,950],[300,950],[332,950]])){r=B.add(r,B.add(G.E(x,y,7.5,7.5,"#F7F3EA",2.2),G.E((x-2.2),(y-2.2),2.2,2.2,"#FFFFFF")));
}
r=B.add(r,B.add(faixa(ouro,"#2468B4",616),G.P("M286 636 h28 l6 120 -20 24 -20 -24Z",of,2.6)));
r=B.add(r,G.P("M244 430 C246 520 272 556 300 558 C328 556 354 520 356 430 C342 462 322 474 300 474 C278 474 258 462 244 430Z",of,2.8));
for([x,y,cor_] of B.it([[254,484,"#B3202A"],[274,514,"#2468B4"],[300,528,"#B3202A"],[326,514,"#2468B4"],[346,484,"#B3202A"]])){r=B.add(r,B.add(G.E(x,y,8.5,10.5,cor_,2.2),G.E((x-2.5),(y-3),2.5,2.5,"#FFFFFF",0,0.7)));
}
return r;
}
if((B.eq(k,"diaconisa"))){r=B.add(B.add(G.manto(B.at(PANO,a["cor2"]),true),base_longa(c,s,d,ouro)),faixa(c2,ouro,622));
;[og,of]=B.it(G._rg(ouro,"#FFF4C4","#9B6E18",false));
r=B.add(r,og);
r=B.add(r,G.P("M246 432 C264 494 336 494 354 432 L346 426 C328 464 272 464 254 426Z",of,2.6));
r=B.add(r,G.T("M240 440 C208 550 200 720 194 992 M360 440 C392 550 400 720 406 992",ouro,6.0));
for(y of B.it([690,770,850,930])){r=B.add(r,B.add(G.E(300,y,5.5,5.5,of,2.0),G.E(298,(y-2),1.8,1.8,"#FFFFFF",0,0.65)));
}
return r;
}
if((B.eq(k,"profetisa"))){r=B.add(base_longa(c,s,d,c2),faixa(c2,ouro));
m=B.at(PANO,a["cor2"]);
;[mg,mf]=B.it(G._rg(m[0],m[2],m[1],false));
r=B.add(r,mg);
for(mm of B.it([1,(-1)])){X=((x)=>(300+B.mul((x-300),mm)));
r=B.add(r,B.add(G.P(("M"+B.s(X(244))+" 428 C"+B.s(X(202))+" 500 "+B.s(X(200))+" 640 "+B.s(X(170))+" 790 C"+B.s(X(196))+" 804 "+B.s(X(216))+" 796 "+B.s(X(232))+" 780 C"+B.s(X(240))+" 660 "+B.s(X(262))+" 560 "+B.s(X(268))+" 456Z"),mf,2.8),G.T(("M"+B.s(X(248))+" 446 C"+B.s(X(236))+" 560 "+B.s(X(214))+" 680 "+B.s(X(206))+" 786"),ouro,5.2)));
}
return B.add(B.add(B.add(r,G.T("M262 470 C280 520 320 520 338 470","#7A5A34",4.2)),G.E(300,512,14,14,ouro,2.6)),G.E(295,507,4,4,"#FFF8D0",0,0.7));
}
r=base_longa(...B.it(PANO["branco"]),c2);
m=B.at(PANO,a["cor"]);
;[mg,mf]=B.it(G._rg(m[0],m[2],m[1],false));
r=B.add(r,mg);
r=B.add(r,G.P("M352 426 C394 446 414 486 398 522 C350 600 268 650 240 700 C226 830 214 930 208 1004 L268 1020 C274 900 300 790 362 724 C380 800 372 920 386 1024 L426 1012 C408 870 384 740 368 636 C378 560 372 480 346 460Z",mf,3.0));
r=B.add(r,B.add(B.add(G.T("M386 516 C340 604 268 658 250 722 M356 710 C344 830 332 930 330 1010",m[1],4.8,0.75),G.E(368,446,15,15,ouro,2.6)),G.E(364,442,4,4,"#FFF8D0",0,0.7)));
return B.add(r,G.P("M232 625 C270 647 330 647 368 625 L370 636 C330 658 270 658 230 636Z",ouro,2.2));
}),["k", "a", "pk", "PANO", "pe", "uid"]);
return G;})();
$m.motor=(function(){const G={};$m.motor=G;
G.math=$m.math;
G.L=$m.d.L;
G.P=$m.d.P;
G.F=$m.d.F;
G.T=$m.d.T;
G.E=$m.d.E;
G.mais=$m.mais;
G.v3=$m.v3;
G.roupas=$m.roupas;
G.re=$m.re;
G.engrossar=$m.mais.engrossar;
G.FUNDOS={"deserto": "<defs><radialGradient id=\"pele\" cx=\".42\" cy=\".38\" r=\".72\"><stop offset=\"0\" stop-color=\"#ce9a79\"/><stop offset=\"1\" stop-color=\"#ab7554\"/></radialGradient><linearGradient id=\"roupa\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.25\"><stop offset=\"0\" stop-color=\"#915641\"/><stop offset=\"1\" stop-color=\"#542616\"/></linearGradient><linearGradient id=\"faixa\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.3\"><stop offset=\"0\" stop-color=\"#e9d7b3\"/><stop offset=\"1\" stop-color=\"#b1a07d\"/></linearGradient><linearGradient id=\"cab\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#625045\"/><stop offset=\"1\" stop-color=\"#29190f\"/></linearGradient><linearGradient id=\"bar\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#625045\"/><stop offset=\"1\" stop-color=\"#29190f\"/></linearGradient><linearGradient id=\"ouro\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FFE8A6\"/><stop offset=\"1\" stop-color=\"#A87A26\"/></linearGradient><linearGradient id=\"aco\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.4\"><stop offset=\"0\" stop-color=\"#F1F4F7\"/><stop offset=\"1\" stop-color=\"#77828F\"/></linearGradient><radialGradient id=\"h\"><stop offset=\"0\" stop-color=\"#FFF2C8\" stop-opacity=\".85\"/><stop offset=\"1\" stop-color=\"#FFF2C8\" stop-opacity=\"0\"/></radialGradient></defs><g transform=\"translate(-120 -10) scale(2.8)\"><linearGradient id=\"ceu\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#35608F\"/><stop offset=\"1\" stop-color=\"#F3B877\"/></linearGradient><rect x=\"-90\" width=\"480\" height=\"420\" fill=\"url(#ceu)\"/><circle cx=\"150\" cy=\"130\" r=\"165\" fill=\"url(#h)\" opacity=\".7\"/><circle cx=\"262\" cy=\"70\" r=\"24\" fill=\"#FFE9B0\"/><path d=\"M-90 300L10 222L96 300Z\" fill=\"#B9793F\" opacity=\"0.75\"/><path d=\"M20 300L84 244L150 300Z\" fill=\"#C98A4C\" opacity=\"0.75\"/><path d=\"M-90 312C30 268 110 300 190 306C260 270 330 280 390 300V420H-90Z\" fill=\"#D29A5A\" opacity=\"1\"/><path d=\"M-90 362C60 330 180 380 390 340V420H-90Z\" fill=\"#B57C42\" opacity=\"1\"/><path d=\"M288 340V262M288 290q-20 0-20-22M288 278q20 0 20-24\" fill=\"none\" stroke=\"#3F6B3A\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\"1\"/></g>", "templo": "<defs><radialGradient id=\"pele\" cx=\".42\" cy=\".38\" r=\".72\"><stop offset=\"0\" stop-color=\"#ce9a79\"/><stop offset=\"1\" stop-color=\"#ab7554\"/></radialGradient><linearGradient id=\"roupa\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.25\"><stop offset=\"0\" stop-color=\"#915641\"/><stop offset=\"1\" stop-color=\"#542616\"/></linearGradient><linearGradient id=\"faixa\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.3\"><stop offset=\"0\" stop-color=\"#e9d7b3\"/><stop offset=\"1\" stop-color=\"#b1a07d\"/></linearGradient><linearGradient id=\"cab\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#625045\"/><stop offset=\"1\" stop-color=\"#29190f\"/></linearGradient><linearGradient id=\"bar\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#625045\"/><stop offset=\"1\" stop-color=\"#29190f\"/></linearGradient><linearGradient id=\"ouro\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FFE8A6\"/><stop offset=\"1\" stop-color=\"#A87A26\"/></linearGradient><linearGradient id=\"aco\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.4\"><stop offset=\"0\" stop-color=\"#F1F4F7\"/><stop offset=\"1\" stop-color=\"#77828F\"/></linearGradient><radialGradient id=\"h\"><stop offset=\"0\" stop-color=\"#FFF2C8\" stop-opacity=\".85\"/><stop offset=\"1\" stop-color=\"#FFF2C8\" stop-opacity=\"0\"/></radialGradient></defs><g transform=\"translate(-120 -10) scale(2.8)\"><linearGradient id=\"ceu\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#2A1038\"/><stop offset=\"1\" stop-color=\"#B76A3C\"/></linearGradient><rect x=\"-90\" width=\"480\" height=\"420\" fill=\"url(#ceu)\"/><circle cx=\"150\" cy=\"130\" r=\"165\" fill=\"url(#h)\" opacity=\".7\"/><rect x=\"-52\" y=\"62\" width=\"34\" height=\"290\" fill=\"#E7D6AE\"/><rect x=\"-46\" y=\"66\" width=\"6\" height=\"280\" fill=\"#B89C6A\"/><rect x=\"-30\" y=\"66\" width=\"6\" height=\"280\" fill=\"#B89C6A\"/><rect x=\"-60\" y=\"44\" width=\"50\" height=\"22\" rx=\"5\" fill=\"url(#ouro)\"/><rect x=\"6\" y=\"62\" width=\"34\" height=\"290\" fill=\"#E7D6AE\"/><rect x=\"12\" y=\"66\" width=\"6\" height=\"280\" fill=\"#B89C6A\"/><rect x=\"28\" y=\"66\" width=\"6\" height=\"280\" fill=\"#B89C6A\"/><rect x=\"-2\" y=\"44\" width=\"50\" height=\"22\" rx=\"5\" fill=\"url(#ouro)\"/><rect x=\"256\" y=\"62\" width=\"34\" height=\"290\" fill=\"#E7D6AE\"/><rect x=\"262\" y=\"66\" width=\"6\" height=\"280\" fill=\"#B89C6A\"/><rect x=\"278\" y=\"66\" width=\"6\" height=\"280\" fill=\"#B89C6A\"/><rect x=\"248\" y=\"44\" width=\"50\" height=\"22\" rx=\"5\" fill=\"url(#ouro)\"/><rect x=\"314\" y=\"62\" width=\"34\" height=\"290\" fill=\"#E7D6AE\"/><rect x=\"320\" y=\"66\" width=\"6\" height=\"280\" fill=\"#B89C6A\"/><rect x=\"336\" y=\"66\" width=\"6\" height=\"280\" fill=\"#B89C6A\"/><rect x=\"306\" y=\"44\" width=\"50\" height=\"22\" rx=\"5\" fill=\"url(#ouro)\"/><path d=\"M92 190V110Q150 56 208 110V190Z\" fill=\"#FFDF9A\" opacity=\"0.35\"/><rect x=\"-90\" y=\"352\" width=\"480\" height=\"68\" fill=\"#7C5A3A\"/><path d=\"M-90 372H390M-90 398H390\" fill=\"none\" stroke=\"#5E4029\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\"1\"/></g>", "palacio": "<defs><radialGradient id=\"pele\" cx=\".42\" cy=\".38\" r=\".72\"><stop offset=\"0\" stop-color=\"#ce9a79\"/><stop offset=\"1\" stop-color=\"#ab7554\"/></radialGradient><linearGradient id=\"roupa\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.25\"><stop offset=\"0\" stop-color=\"#915641\"/><stop offset=\"1\" stop-color=\"#542616\"/></linearGradient><linearGradient id=\"faixa\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.3\"><stop offset=\"0\" stop-color=\"#e9d7b3\"/><stop offset=\"1\" stop-color=\"#b1a07d\"/></linearGradient><linearGradient id=\"cab\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#625045\"/><stop offset=\"1\" stop-color=\"#29190f\"/></linearGradient><linearGradient id=\"bar\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#625045\"/><stop offset=\"1\" stop-color=\"#29190f\"/></linearGradient><linearGradient id=\"ouro\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FFE8A6\"/><stop offset=\"1\" stop-color=\"#A87A26\"/></linearGradient><linearGradient id=\"aco\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.4\"><stop offset=\"0\" stop-color=\"#F1F4F7\"/><stop offset=\"1\" stop-color=\"#77828F\"/></linearGradient><radialGradient id=\"h\"><stop offset=\"0\" stop-color=\"#FFF2C8\" stop-opacity=\".85\"/><stop offset=\"1\" stop-color=\"#FFF2C8\" stop-opacity=\"0\"/></radialGradient></defs><g transform=\"translate(-120 -10) scale(2.8)\"><linearGradient id=\"ceu\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#3A0A10\"/><stop offset=\"1\" stop-color=\"#B04A2E\"/></linearGradient><rect x=\"-90\" width=\"480\" height=\"420\" fill=\"url(#ceu)\"/><circle cx=\"150\" cy=\"130\" r=\"165\" fill=\"url(#h)\" opacity=\".7\"/><path d=\"M-60 0H60Q40 150 -20 250V0Z\" fill=\"#7A0F1C\" opacity=\"1\"/><path d=\"M360 0H240Q260 150 320 250V0Z\" fill=\"#7A0F1C\" opacity=\"1\"/><path d=\"M24 0Q18 140 -30 240M276 0Q282 140 330 240\" fill=\"none\" stroke=\"#D9A441\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\"1\"/><rect x=\"69\" y=\"150\" width=\"18\" height=\"200\" fill=\"#8A6231\"/><circle cx=\"78\" cy=\"142\" r=\"13\" fill=\"#FFB540\" stroke=\"#3A2015\" stroke-width=\"0\"/><rect x=\"213\" y=\"150\" width=\"18\" height=\"200\" fill=\"#8A6231\"/><circle cx=\"222\" cy=\"142\" r=\"13\" fill=\"#FFB540\" stroke=\"#3A2015\" stroke-width=\"0\"/><rect x=\"-90\" y=\"348\" width=\"480\" height=\"72\" fill=\"#3B1710\"/><path d=\"M96 348H204L262 420H38Z\" fill=\"#8E1B1F\" opacity=\"1\"/></g>", "mar": "<defs><radialGradient id=\"pele\" cx=\".42\" cy=\".38\" r=\".72\"><stop offset=\"0\" stop-color=\"#ce9a79\"/><stop offset=\"1\" stop-color=\"#ab7554\"/></radialGradient><linearGradient id=\"roupa\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.25\"><stop offset=\"0\" stop-color=\"#915641\"/><stop offset=\"1\" stop-color=\"#542616\"/></linearGradient><linearGradient id=\"faixa\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.3\"><stop offset=\"0\" stop-color=\"#e9d7b3\"/><stop offset=\"1\" stop-color=\"#b1a07d\"/></linearGradient><linearGradient id=\"cab\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#625045\"/><stop offset=\"1\" stop-color=\"#29190f\"/></linearGradient><linearGradient id=\"bar\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#625045\"/><stop offset=\"1\" stop-color=\"#29190f\"/></linearGradient><linearGradient id=\"ouro\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FFE8A6\"/><stop offset=\"1\" stop-color=\"#A87A26\"/></linearGradient><linearGradient id=\"aco\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.4\"><stop offset=\"0\" stop-color=\"#F1F4F7\"/><stop offset=\"1\" stop-color=\"#77828F\"/></linearGradient><radialGradient id=\"h\"><stop offset=\"0\" stop-color=\"#FFF2C8\" stop-opacity=\".85\"/><stop offset=\"1\" stop-color=\"#FFF2C8\" stop-opacity=\"0\"/></radialGradient></defs><g transform=\"translate(-120 -10) scale(2.8)\"><linearGradient id=\"ceu\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#123A66\"/><stop offset=\"1\" stop-color=\"#8FD0DC\"/></linearGradient><rect x=\"-90\" width=\"480\" height=\"420\" fill=\"url(#ceu)\"/><circle cx=\"150\" cy=\"130\" r=\"165\" fill=\"url(#h)\" opacity=\".7\"/><path d=\"M-90 0C-10 60 -30 140 30 200C60 250 40 320 66 420H-90Z\" fill=\"#1D6C93\" opacity=\"0.9\"/><path d=\"M390 0C310 60 330 140 270 200C240 250 260 320 234 420H390Z\" fill=\"#1D6C93\" opacity=\"0.9\"/><path d=\"M-20 80q34 30 10 62M14 188q36 34 20 80M320 80q-34 30-10 62M286 188q-36 34-20 80\" fill=\"none\" stroke=\"#DFF6FF\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\"0.8\"/><path d=\"M50 350H250L272 420H28Z\" fill=\"#C9A36A\" opacity=\"1\"/></g>", "sinai": "<defs><radialGradient id=\"pele\" cx=\".42\" cy=\".38\" r=\".72\"><stop offset=\"0\" stop-color=\"#ce9a79\"/><stop offset=\"1\" stop-color=\"#ab7554\"/></radialGradient><linearGradient id=\"roupa\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.25\"><stop offset=\"0\" stop-color=\"#915641\"/><stop offset=\"1\" stop-color=\"#542616\"/></linearGradient><linearGradient id=\"faixa\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.3\"><stop offset=\"0\" stop-color=\"#e9d7b3\"/><stop offset=\"1\" stop-color=\"#b1a07d\"/></linearGradient><linearGradient id=\"cab\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#625045\"/><stop offset=\"1\" stop-color=\"#29190f\"/></linearGradient><linearGradient id=\"bar\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#625045\"/><stop offset=\"1\" stop-color=\"#29190f\"/></linearGradient><linearGradient id=\"ouro\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FFE8A6\"/><stop offset=\"1\" stop-color=\"#A87A26\"/></linearGradient><linearGradient id=\"aco\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.4\"><stop offset=\"0\" stop-color=\"#F1F4F7\"/><stop offset=\"1\" stop-color=\"#77828F\"/></linearGradient><radialGradient id=\"h\"><stop offset=\"0\" stop-color=\"#FFF2C8\" stop-opacity=\".85\"/><stop offset=\"1\" stop-color=\"#FFF2C8\" stop-opacity=\"0\"/></radialGradient></defs><g transform=\"translate(-120 -10) scale(2.8)\"><linearGradient id=\"ceu\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1B1030\"/><stop offset=\"1\" stop-color=\"#C4532C\"/></linearGradient><rect x=\"-90\" width=\"480\" height=\"420\" fill=\"url(#ceu)\"/><circle cx=\"150\" cy=\"130\" r=\"165\" fill=\"url(#h)\" opacity=\".7\"/><circle cx=\"-50\" cy=\"8\" r=\"2.2\" fill=\"#FFF7DA\"/><circle cx=\"47\" cy=\"61\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"144\" cy=\"114\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"241\" cy=\"167\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"338\" cy=\"30\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"35\" cy=\"83\" r=\"2.2\" fill=\"#FFF7DA\"/><circle cx=\"132\" cy=\"136\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"229\" cy=\"189\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"326\" cy=\"52\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"23\" cy=\"105\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"120\" cy=\"158\" r=\"2.2\" fill=\"#FFF7DA\"/><circle cx=\"217\" cy=\"21\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"314\" cy=\"74\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"11\" cy=\"127\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"108\" cy=\"180\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"205\" cy=\"43\" r=\"2.2\" fill=\"#FFF7DA\"/><circle cx=\"302\" cy=\"96\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"-1\" cy=\"149\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"96\" cy=\"12\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"193\" cy=\"65\" r=\"1.1\" fill=\"#FFF7DA\"/><path d=\"M-90 340L40 180L80 212L150 92L214 196L250 170L390 340Z\" fill=\"#3A1C17\" opacity=\"1\"/><path d=\"M126 134L150 92L176 134L160 126L150 140L140 126Z\" fill=\"#FF9B45\" opacity=\"0.9\"/><path d=\"M176 40l-18 34h16l-20 40\" fill=\"none\" stroke=\"#FFF2A8\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\"1\"/><path d=\"M-90 336C80 300 220 370 390 330V420H-90Z\" fill=\"#2A130F\" opacity=\"1\"/></g>", "jardim": "<defs><radialGradient id=\"pele\" cx=\".42\" cy=\".38\" r=\".72\"><stop offset=\"0\" stop-color=\"#ce9a79\"/><stop offset=\"1\" stop-color=\"#ab7554\"/></radialGradient><linearGradient id=\"roupa\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.25\"><stop offset=\"0\" stop-color=\"#915641\"/><stop offset=\"1\" stop-color=\"#542616\"/></linearGradient><linearGradient id=\"faixa\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.3\"><stop offset=\"0\" stop-color=\"#e9d7b3\"/><stop offset=\"1\" stop-color=\"#b1a07d\"/></linearGradient><linearGradient id=\"cab\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#625045\"/><stop offset=\"1\" stop-color=\"#29190f\"/></linearGradient><linearGradient id=\"bar\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#625045\"/><stop offset=\"1\" stop-color=\"#29190f\"/></linearGradient><linearGradient id=\"ouro\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FFE8A6\"/><stop offset=\"1\" stop-color=\"#A87A26\"/></linearGradient><linearGradient id=\"aco\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.4\"><stop offset=\"0\" stop-color=\"#F1F4F7\"/><stop offset=\"1\" stop-color=\"#77828F\"/></linearGradient><radialGradient id=\"h\"><stop offset=\"0\" stop-color=\"#FFF2C8\" stop-opacity=\".85\"/><stop offset=\"1\" stop-color=\"#FFF2C8\" stop-opacity=\"0\"/></radialGradient></defs><g transform=\"translate(-120 -10) scale(2.8)\"><linearGradient id=\"ceu\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#4A8FB0\"/><stop offset=\"1\" stop-color=\"#DDEBB0\"/></linearGradient><rect x=\"-90\" width=\"480\" height=\"420\" fill=\"url(#ceu)\"/><circle cx=\"150\" cy=\"130\" r=\"165\" fill=\"url(#h)\" opacity=\".7\"/><circle cx=\"-30\" cy=\"150\" r=\"54\" fill=\"#3F7A3C\"/><circle cx=\"-42\" cy=\"136\" r=\"32.4\" fill=\"#5A9A4A\"/><circle cx=\"20\" cy=\"110\" r=\"44\" fill=\"#3F7A3C\"/><circle cx=\"8\" cy=\"96\" r=\"26.4\" fill=\"#5A9A4A\"/><circle cx=\"282\" cy=\"140\" r=\"58\" fill=\"#3F7A3C\"/><circle cx=\"270\" cy=\"126\" r=\"34.8\" fill=\"#5A9A4A\"/><circle cx=\"332\" cy=\"190\" r=\"46\" fill=\"#3F7A3C\"/><circle cx=\"320\" cy=\"176\" r=\"27.599999999999998\" fill=\"#5A9A4A\"/><rect x=\"-6\" y=\"170\" width=\"16\" height=\"190\" fill=\"#6B4A2A\"/><rect x=\"288\" y=\"170\" width=\"16\" height=\"190\" fill=\"#6B4A2A\"/><path d=\"M-90 326C40 292 250 372 390 316V420H-90Z\" fill=\"#6FA24B\" opacity=\"1\"/><circle cx=\"-60\" cy=\"360\" r=\"3.4\" fill=\"#FFF\"/><circle cx=\"7\" cy=\"389\" r=\"3.4\" fill=\"#FFD34E\"/><circle cx=\"74\" cy=\"378\" r=\"3.4\" fill=\"#E8607A\"/><circle cx=\"141\" cy=\"367\" r=\"3.4\" fill=\"#FFF\"/><circle cx=\"208\" cy=\"396\" r=\"3.4\" fill=\"#FFD34E\"/><circle cx=\"275\" cy=\"385\" r=\"3.4\" fill=\"#E8607A\"/><circle cx=\"342\" cy=\"374\" r=\"3.4\" fill=\"#FFF\"/><circle cx=\"-31\" cy=\"363\" r=\"3.4\" fill=\"#FFD34E\"/><circle cx=\"36\" cy=\"392\" r=\"3.4\" fill=\"#E8607A\"/><circle cx=\"103\" cy=\"381\" r=\"3.4\" fill=\"#FFF\"/><circle cx=\"170\" cy=\"370\" r=\"3.4\" fill=\"#FFD34E\"/><circle cx=\"237\" cy=\"399\" r=\"3.4\" fill=\"#E8607A\"/><circle cx=\"304\" cy=\"388\" r=\"3.4\" fill=\"#FFF\"/><circle cx=\"371\" cy=\"377\" r=\"3.4\" fill=\"#FFD34E\"/><circle cx=\"-2\" cy=\"366\" r=\"3.4\" fill=\"#E8607A\"/><circle cx=\"65\" cy=\"395\" r=\"3.4\" fill=\"#FFF\"/><circle cx=\"132\" cy=\"384\" r=\"3.4\" fill=\"#FFD34E\"/><circle cx=\"199\" cy=\"373\" r=\"3.4\" fill=\"#E8607A\"/><circle cx=\"266\" cy=\"362\" r=\"3.4\" fill=\"#FFF\"/><circle cx=\"333\" cy=\"391\" r=\"3.4\" fill=\"#FFD34E\"/><circle cx=\"-40\" cy=\"380\" r=\"3.4\" fill=\"#E8607A\"/><circle cx=\"27\" cy=\"369\" r=\"3.4\" fill=\"#FFF\"/></g>", "noite": "<defs><radialGradient id=\"pele\" cx=\".42\" cy=\".38\" r=\".72\"><stop offset=\"0\" stop-color=\"#ce9a79\"/><stop offset=\"1\" stop-color=\"#ab7554\"/></radialGradient><linearGradient id=\"roupa\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.25\"><stop offset=\"0\" stop-color=\"#915641\"/><stop offset=\"1\" stop-color=\"#542616\"/></linearGradient><linearGradient id=\"faixa\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.3\"><stop offset=\"0\" stop-color=\"#e9d7b3\"/><stop offset=\"1\" stop-color=\"#b1a07d\"/></linearGradient><linearGradient id=\"cab\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#625045\"/><stop offset=\"1\" stop-color=\"#29190f\"/></linearGradient><linearGradient id=\"bar\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#625045\"/><stop offset=\"1\" stop-color=\"#29190f\"/></linearGradient><linearGradient id=\"ouro\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FFE8A6\"/><stop offset=\"1\" stop-color=\"#A87A26\"/></linearGradient><linearGradient id=\"aco\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.4\"><stop offset=\"0\" stop-color=\"#F1F4F7\"/><stop offset=\"1\" stop-color=\"#77828F\"/></linearGradient><radialGradient id=\"h\"><stop offset=\"0\" stop-color=\"#FFF2C8\" stop-opacity=\".85\"/><stop offset=\"1\" stop-color=\"#FFF2C8\" stop-opacity=\"0\"/></radialGradient></defs><g transform=\"translate(-120 -10) scale(2.8)\"><linearGradient id=\"ceu\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#050B24\"/><stop offset=\"1\" stop-color=\"#2E3F7A\"/></linearGradient><rect x=\"-90\" width=\"480\" height=\"420\" fill=\"url(#ceu)\"/><circle cx=\"150\" cy=\"130\" r=\"165\" fill=\"url(#h)\" opacity=\".7\"/><circle cx=\"-50\" cy=\"8\" r=\"2.2\" fill=\"#FFF7DA\"/><circle cx=\"47\" cy=\"61\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"144\" cy=\"114\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"241\" cy=\"167\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"338\" cy=\"30\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"35\" cy=\"83\" r=\"2.2\" fill=\"#FFF7DA\"/><circle cx=\"132\" cy=\"136\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"229\" cy=\"189\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"326\" cy=\"52\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"23\" cy=\"105\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"120\" cy=\"158\" r=\"2.2\" fill=\"#FFF7DA\"/><circle cx=\"217\" cy=\"21\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"314\" cy=\"74\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"11\" cy=\"127\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"108\" cy=\"180\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"205\" cy=\"43\" r=\"2.2\" fill=\"#FFF7DA\"/><circle cx=\"302\" cy=\"96\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"-1\" cy=\"149\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"96\" cy=\"12\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"193\" cy=\"65\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"290\" cy=\"118\" r=\"2.2\" fill=\"#FFF7DA\"/><circle cx=\"-13\" cy=\"171\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"84\" cy=\"34\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"181\" cy=\"87\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"278\" cy=\"140\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"-25\" cy=\"193\" r=\"2.2\" fill=\"#FFF7DA\"/><circle cx=\"72\" cy=\"56\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"169\" cy=\"109\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"266\" cy=\"162\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"-37\" cy=\"25\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"60\" cy=\"78\" r=\"2.2\" fill=\"#FFF7DA\"/><circle cx=\"157\" cy=\"131\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"254\" cy=\"184\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"-49\" cy=\"47\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"48\" cy=\"100\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"145\" cy=\"153\" r=\"2.2\" fill=\"#FFF7DA\"/><circle cx=\"242\" cy=\"16\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"339\" cy=\"69\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"36\" cy=\"122\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"133\" cy=\"175\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"230\" cy=\"38\" r=\"2.2\" fill=\"#FFF7DA\"/><circle cx=\"327\" cy=\"91\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"24\" cy=\"144\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"121\" cy=\"197\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"218\" cy=\"60\" r=\"1.1\" fill=\"#FFF7DA\"/><circle cx=\"315\" cy=\"113\" r=\"2.2\" fill=\"#FFF7DA\"/><circle cx=\"62\" cy=\"64\" r=\"22\" fill=\"#F4EFD2\"/><circle cx=\"72\" cy=\"56\" r=\"20\" fill=\"#0C1538\"/><path d=\"M-90 330C60 280 130 350 240 318C300 300 350 300 390 316V420H-90Z\" fill=\"#101A36\" opacity=\"1\"/></g>"};
G._tom=B.def((function(h,q){var c;c=(()=>{const __r=[];for(const i of B.it([1,3,5])){__r.push(B.int(B.sl(h,i,(i+2),null),16));}return __r;})();
return ("#"+B.M.join("",(()=>{const __r=[];for(const v of B.it(c)){__r.push(B.mod("%02X",B.max(0,B.min(255,B.round((((q<0))?B.mul(v,(1+q)):B.add(v,B.mul((255-v),q))))))));}return __r;})()));
}),["h", "q"]);
G._pk=B.def((function(b,s,l,rubor,labio){return ({"b":b,"s":s,"l":l,"rubor":rubor,"labio":labio});
}),["b", "s", "l", "rubor", "labio"]);
G.PELE=({["clara"]:G._pk("#F6D2B4","#DCA582","#FFE8D6","#E57368","#C06A5C"),["rosada"]:G._pk("#EDBC94","#CF9067","#FAD5B4","#E0685A","#B9604F"),["oliva"]:G._pk("#DFB686","#BC8F5C","#F2D2A8","#D7725E","#A85848"),["dourada"]:G._pk("#DDA474","#BC7F52","#F0C296","#D96A55","#A95444"),["morena"]:G._pk("#C98A5E","#A9663F","#E2AC80","#D9655A","#9A4A3A"),["escura"]:G._pk("#8E5537","#6E3D26","#A96E4C","#B4463C","#8C3B36"),["negra"]:G._pk("#6B3F2A","#4F2A1B","#8A5840","#9E3B34","#7E332F"),["retinta"]:G._pk("#4F2C1D","#371C11","#6D4330","#87332D","#6B2A27")});
G.NOME_PELE=({["clara"]:"Clara",["rosada"]:"Rosada",["oliva"]:"Oliva",["dourada"]:"Dourada",["morena"]:"Morena",["escura"]:"Morena escura",["negra"]:"Negra",["retinta"]:"Negra retinta"});
G.CAB=({["escuro"]:["#2E1A10","#573420"],["preto"]:["#22140F","#4A2E24"],["castanho"]:["#4A2A17","#754628"],["ruivo"]:["#8A3D1C","#B8602E"],["loiro"]:["#B98232","#E4B660"],["grisalho"]:["#8E8984","#BDB8B2"],["branco"]:["#D9D5CE","#F6F3EE"]});
G.NOME_CAB=({["escuro"]:"Castanho escuro",["preto"]:"Preto",["castanho"]:"Castanho",["ruivo"]:"Ruivo",["loiro"]:"Loiro",["grisalho"]:"Grisalho",["branco"]:"Branco"});
G.OLHO_COR=({["preto"]:"#1F120C",["escuro"]:"#3E2210",["castanho"]:"#5A3216",["avela"]:"#7A5428",["ambar"]:"#B5741C",["mel"]:"#9A6B24",["verde"]:"#4F6B32",["azul"]:"#3E6FA8",["cinza"]:"#6E7C8A"});
G.PANO=({["linho"]:["#EBDDBB","#CDB98F","#BFA878"],["vinho"]:["#8B2318","#5E140E","#B04A3A"],["petroleo"]:["#1F6468","#154A4F","#3F8688"],["oliva"]:["#64793A","#4B5C29","#88A055"],["azul"]:["#2F4A7A","#20355C","#4C6A9E"],["purpura"]:["#5E3478","#43235A","#80549A"],["ocre"]:["#C4762C","#9C571B","#DC9A50"],["terra"]:["#8A4A2C","#63321D","#A86A48"],["branco"]:["#F4EFE4","#D8CEB8","#C6BA9E"]});
;B.M.update(G.PANO,({["preto"]:["#2A2A30","#17171B","#55555F"],["cinza"]:["#6E7178","#515359","#92969E"],["marinho"]:["#1F2F52","#131E36","#3C5080"],["rosa"]:["#C86A80","#A34F64","#E08FA2"],["bege"]:["#C9A87A","#A8875A","#E0C49A"],["jeans"]:["#3F6690","#2D4C6E","#6289B4"]}));
G.NOME_PANO=({["preto"]:"Preto",["cinza"]:"Cinza",["marinho"]:"Marinho",["rosa"]:"Rosa",["bege"]:"Bege",["jeans"]:"Jeans",["linho"]:"Linho",["vinho"]:"Vinho",["petroleo"]:"Verde-azul",["oliva"]:"Oliva",["azul"]:"Azul",["purpura"]:"Púrpura",["ocre"]:"Ocre",["terra"]:"Terra",["branco"]:"Branco"});
G.ROSTOS=({["classico"]:({"nome":"Clássico","d":"M204 195 C206 120 252 105 300 105 C348 105 394 120 396 195 C400 250 394 305 368 348 C348 378 325 390 300 390 C275 390 252 378 232 348 C206 305 200 250 204 195Z","orelha":[204,252,17,28],"sombra":"M370 170 C392 220 390 300 355 350 C385 320 398 270 396 205Z","op":0.72,"brilho":[278,162,48,26],"rubor":[236,286,0.3],"sx":1.0,"queixo":390}),["suave"]:({"nome":"Suave","d":"M208 200 C208 128 254 108 300 108 C346 108 392 128 392 200 C394 262 382 308 352 344 C334 366 318 378 300 378 C282 378 266 366 248 344 C218 308 206 262 208 200Z","orelha":[207,254,16,27],"sombra":"M372 185 C388 240 376 306 340 352 C368 330 386 290 388 240Z","op":0.68,"brilho":[280,160,46,24],"rubor":[237,288,0.28],"sx":0.95,"queixo":378}),["oval"]:({"nome":"Oval","d":"M206 198 C207 126 253 106 300 106 C347 106 393 126 394 198 C396 258 390 306 364 342 C346 368 324 384 300 384 C276 384 254 368 236 342 C210 306 204 258 206 198Z","orelha":[207,254,16,27],"sombra":"M372 185 C388 240 376 306 340 352 C368 330 386 290 388 240Z","op":0.68,"brilho":[280,160,46,24],"rubor":[237,288,0.28],"sx":0.97,"queixo":384}),["fino"]:({"nome":"Fino","d":"M212 200 C212 126 256 106 300 106 C344 106 388 126 388 200 C388 256 376 308 350 344 C332 370 316 388 300 388 C284 388 268 370 250 344 C224 308 212 256 212 200Z","orelha":[210,254,15,26],"sombra":"M368 186 C382 240 370 306 336 354 C362 330 380 288 382 240Z","op":0.68,"brilho":[282,160,42,24],"rubor":[240,286,0.26],"sx":0.9,"queixo":388}),["redondo"]:({"nome":"Redondo","d":"M204 205 C205 128 252 106 300 106 C348 106 395 128 396 205 C402 260 396 312 370 342 C350 366 326 376 300 376 C274 376 250 366 230 342 C204 312 198 260 204 205Z","orelha":[204,254,16,27],"sombra":"M376 190 C394 250 382 312 344 348 C374 330 392 288 392 235Z","op":0.68,"brilho":[278,160,48,25],"rubor":[235,290,0.32],"sx":1.03,"queixo":376}),["quadrado"]:({"nome":"Quadrado","d":"M205 195 C206 122 252 105 300 105 C348 105 394 122 395 195 C398 250 398 300 386 338 C368 366 340 384 300 384 C260 384 232 366 214 338 C202 300 202 250 205 195Z","orelha":[204,252,16,27],"sombra":"M374 185 C390 240 392 300 376 340 C362 358 350 364 340 370 C372 362 390 336 392 300Z","op":0.68,"brilho":[278,160,48,25],"rubor":[236,286,0.26],"sx":1.04,"queixo":384}),["diamante"]:({"nome":"Diamante","d":"M208 194 C210 122 254 106 300 106 C346 106 390 122 392 194 C402 246 402 282 378 318 C354 352 324 384 300 388 C276 384 246 352 222 318 C198 282 198 246 208 194Z","orelha":[205,248,16,26],"sombra":"M374 186 C394 238 386 290 342 350 C372 324 394 282 394 234Z","op":0.68,"brilho":[280,160,45,24],"rubor":[234,280,0.28],"sx":0.96,"queixo":388}),["coracao"]:({"nome":"Coração","d":"M204 195 C206 120 252 105 300 105 C348 105 394 120 396 195 C398 248 386 292 356 332 C336 362 318 388 300 388 C282 388 264 362 244 332 C214 292 202 248 204 195Z","orelha":[206,250,16,27],"sombra":"M372 180 C392 232 378 296 336 350 C366 322 390 280 392 232Z","op":0.68,"brilho":[278,160,46,24],"rubor":[238,284,0.32],"sx":0.94,"queixo":386})});
G.OLHOS=({["amendoado"]:["Amendoado",26,17,13,232,256,"a"],["grande"]:["Grande",27,20,14.5,240,257,"a"],["redondo"]:["Redondo",27,19,13.5,238,257,"a"],["puxado"]:["Puxado",28,14,11.5,238,256,"p"],["sereno"]:["Sereno",26,17,12.5,239,256,"s"],["marcante"]:["Marcante",27,15,12,238,256,"m"],["pequeno"]:["Pequeno",20,13,10,238,258,"a"]});
G.OLHOS=Object.fromEntries((()=>{const __r=[];for(const [k,v] of B.it(B.M.items(G.OLHOS))){__r.push([k,B.add(v,[0])]);}return __r;})());
;B.M.update(G.OLHOS,G.mais.OLHOS_NOVOS);
G.olho=B.def((function(cx,cy,rx,ry,iris,cor,pk,forma,lado,cilios,uid,dv=0,fechado=false){var ang,cima,cl,clr_ir,cs,d,esc_ir,irid,ix,k_ang,lx,p,s,sd,sn,top,topo_ir,x,y,yd,ye;p=B.def((function(x,y){return (B.f(x,".1f")+" "+B.f(y,".1f"));
}),["x", "y"]);
sd=(((lado<0))?"L":"R");
if(B.t(fechado)){s=G.T(("M"+B.s((cx-B.mul(rx,0.9)))+" "+B.s((cy-B.mul(ry,0.28)))+" Q"+B.s(cx)+" "+B.s((cy-B.mul(ry,0.55)))+" "+B.s(B.add(cx,B.mul(rx,0.9)))+" "+B.s((cy-B.mul(ry,0.28)))),pk["s"],2.2,0.38);
s=B.add(s,G.T(("M"+B.s((cx-B.mul(rx,0.72)))+" "+B.s(B.add(cy,B.mul(ry,0.06)))+" Q"+B.s(cx)+" "+B.s(B.add(cy,B.mul(ry,0.42)))+" "+B.s(B.add(cx,B.mul(rx,0.72)))+" "+B.s(B.add(cy,B.mul(ry,0.06)))),pk["l"],1.8,0.24));
s=B.add(s,G.T(("M"+B.s((cx-rx))+" "+B.s((cy+2))+" Q"+B.s(cx)+" "+B.s(B.add(cy,B.mul(ry,0.72)))+" "+B.s(B.add(cx,rx))+" "+B.s((cy+2))),G.L,5.5));
if((!B.eq(cilios,"sem"))){s=B.add(s,G.T(("M"+B.s(B.add(cx,B.mul(lado,rx)))+" "+B.s((cy+2))+" q"+B.s(B.mul(lado,7))+" 4 "+B.s(B.mul(lado,10))+" 0"),G.L,3));
if((B.in_(cilios,["longos","volumosos"]))){s=B.add(s,G.T(("M"+B.s(B.add(cx,B.mul(B.mul(lado,rx),0.72)))+" "+B.s(B.add(cy,B.mul(ry,0.3)))+" q"+B.s(B.mul(lado,5))+" 5 "+B.s(B.mul(lado,8))+" 2"),G.L,2.6));
}
}
return s;
}
if((B.eq(forma,"f"))){s=G.T(("M"+B.s((cx-rx))+" "+B.s((cy+6))+" C"+B.s((cx-B.mul(rx,0.5)))+" "+B.s((cy-ry))+" "+B.s(B.add(cx,B.mul(rx,0.5)))+" "+B.s((cy-ry))+" "+B.s(B.add(cx,rx))+" "+B.s((cy+6))),G.L,6.5);
s=B.add(s,G.T(("M"+B.s((cx-B.mul(rx,0.75)))+" "+B.s((cy-B.mul(ry,0.4)))+" Q"+B.s(cx)+" "+B.s((cy-B.mul(ry,1.05)))+" "+B.s(B.add(cx,B.mul(rx,0.75)))+" "+B.s((cy-B.mul(ry,0.4)))),pk["s"],2.2,0.55));
if((!B.eq(cilios,"sem"))){s=B.add(s,G.T(("M"+B.s(B.add(cx,B.mul(lado,rx)))+" "+B.s((cy+4))+" q"+B.s(B.mul(lado,8))+" -1 "+B.s(B.mul(lado,11))+" -8"),G.L,3.5));
}
return s;
}
ye=(cy+2);
yd=cy;
if((B.eq(forma,"p"))){;[ye,yd]=B.it((((lado<0))?[(cy-6),(cy+5)]:[(cy+5),(cy-6)]));
}
if((B.eq(forma,"s"))){;[ye,yd]=B.it((((lado<0))?[(cy+8),(cy+1)]:[(cy+1),(cy+8)]));
}
top=((!B.eq(forma,"m"))?ry:B.mul(ry,0.62));
cima=("C"+B.s(p((cx-B.mul(rx,0.55)),(cy-top)))+" "+B.s(p(B.add(cx,B.mul(rx,0.55)),(cy-top)))+" "+B.s(p(B.add(cx,rx),yd)));
d=("M"+B.s(p((cx-rx),ye))+" "+B.s(cima)+" C"+B.s(p(B.add(cx,B.mul(rx,0.5)),B.add(cy,B.mul(ry,0.8))))+" "+B.s(p((cx-B.mul(rx,0.5)),B.add(cy,B.mul(ry,0.8))))+" "+B.s(p((cx-rx),ye))+"Z");
cl=("o"+B.s(uid)+B.s(sd));
irid=("ir"+B.s(uid)+B.s(sd));
s=(("<clipPath id=\""+B.s(cl)+"\"><path d=\""+B.s(d)+"\"/></clipPath>")+G.F(d,"#FAF6F0"));
lx=(((lado<0))?B.add(cx,B.mul(rx,0.78)):(cx-B.mul(rx,0.78)));
ix=B.add(cx,dv);
esc_ir=G._tom(cor,(-0.46));
clr_ir=G._tom(cor,0.28);
topo_ir=G._tom(cor,0.16);
s=(s+("<radialGradient id=\""+B.s(irid)+"\" cx=\".46\" cy=\".38\" r=\".58\"><stop offset=\"0\" stop-color=\""+B.s(topo_ir)+"\"/><stop offset=\".58\" stop-color=\""+B.s(cor)+"\"/><stop offset=\"1\" stop-color=\""+B.s(esc_ir)+"\"/></radialGradient>"));
s=(s+("<g clip-path=\"url(#"+B.s(cl)+")\">"));
s=B.add(s,G.F(("M"+B.s((cx-rx))+" "+B.s((cy-ry))+" h"+B.s(B.mul(2,rx))+" v"+B.s(B.mul(ry,0.6))+" q"+B.s((-rx))+" "+B.s(B.mul(ry,0.32))+" "+B.s(B.mul((-2),rx))+" 0z"),pk["s"],0.18));
s=B.add(s,B.add(G.E((cx-B.mul(rx,0.92)),cy,B.mul(rx,0.22),B.mul(ry,0.82),pk["s"],0,0.14),G.E(B.add(cx,B.mul(rx,0.92)),cy,B.mul(rx,0.22),B.mul(ry,0.82),pk["s"],0,0.14)));
s=B.add(s,G.E(lx,(cy+2),4.5,3.5,pk["rubor"],0,0.32));
s=B.add(s,B.add(G.E(ix,(cy-1),iris,B.mul(iris,1.05),esc_ir),G.E(ix,(cy-1),B.mul(iris,0.9),B.mul(iris,0.94),("url(#"+B.s(irid)+")"))));
s=B.add(s,G.E(B.add(ix,B.mul(iris,0.1)),B.add(cy,B.mul(iris,0.18)),B.mul(iris,0.56),B.mul(iris,0.44),clr_ir,0,0.38));
for(k_ang of B.it(B.range(6))){ang=((B.mul(k_ang,G.math.pi)/3)+0.35);
;[cs,sn]=B.it([G.math.cos(ang),G.math.sin(ang)]);
s=B.add(s,G.T(("M"+B.f(B.add(ix,B.mul(B.mul(cs,iris),0.48)),".1f")+" "+B.f(B.add((cy-1),B.mul(B.mul(sn,iris),0.5)),".1f")+" L"+B.f(B.add(ix,B.mul(B.mul(cs,iris),0.84)),".1f")+" "+B.f(B.add((cy-1),B.mul(B.mul(sn,iris),0.88)),".1f")),esc_ir,1.2,0.32));
}
s=B.add(s,G.E(ix,(cy-1),B.mul(iris,0.46),B.mul(iris,0.49),"#140A05"));
s=B.add(s,B.add(G.E((ix-B.mul(iris,0.34)),(cy-B.mul(iris,0.44)),B.mul(iris,0.29),B.mul(iris,0.29),"#FFFFFF",0,0.96),G.E(B.add(ix,B.mul(iris,0.34)),B.add(cy,B.mul(iris,0.32)),B.mul(iris,0.13),B.mul(iris,0.13),"#FFFFFF",0,0.86)));
s=B.add(s,(G.F(("M"+B.s((cx-rx))+" "+B.s((cy-ry))+" h"+B.s(B.mul(2,rx))+" v"+B.s(B.mul(ry,0.5))+" q"+B.s((-rx))+" "+B.s(B.mul(ry,0.26))+" "+B.s(B.mul((-2),rx))+" 0z"),"#000",0.13)+"</g>"));
s=B.add(s,G.T(("M"+B.s(p(((cx-rx)-1.5),ye))+" C"+B.s(p((cx-B.mul(rx,0.55)),((cy-top)-1.8)))+" "+B.s(p(B.add(cx,B.mul(rx,0.55)),((cy-top)-1.8)))+" "+B.s(p((B.add(cx,rx)+1.5),yd))),G.L,5.6));
s=B.add(s,G.T(("M"+B.s(p((cx-B.mul(rx,0.72)),((cy-B.mul(top,0.72))-6)))+" Q"+B.s(p(cx,((cy-top)-8.5)))+" "+B.s(p(B.add(cx,B.mul(rx,0.72)),((cy-B.mul(top,0.72))-6)))),pk["s"],2.1,0.52));
if((!B.eq(cilios,"sem"))){x=B.add(cx,B.mul(lado,(rx+1)));
y=(((lado<0))?ye:yd);
s=B.add(s,G.T(("M"+B.s(x)+" "+B.s(y)+" q"+B.s(B.mul(lado,7))+" -3 "+B.s(B.mul(lado,10))+" -10 M"+B.s((x-B.mul(lado,5)))+" "+B.s((y-6))+" q"+B.s(B.mul(lado,5))+" -4 "+B.s(B.mul(lado,6))+" -11"),G.L,3.2));
if((B.eq(cilios,"longos"))){s=B.add(s,G.T(("M"+B.s((x-B.mul(lado,11)))+" "+B.s((y-10))+" q"+B.s(B.mul(lado,4))+" -6 "+B.s(B.mul(lado,5))+" -12 M"+B.s((x-B.mul(lado,19)))+" "+B.s((cy-B.mul(top,0.74)))+" q"+B.s(B.mul(lado,2))+" -6 "+B.s(B.mul(lado,2))+" -11 M"+B.s((x-B.mul(lado,27)))+" "+B.s((cy-B.mul(top,0.76)))+" q"+B.s(B.mul(lado,1))+" -5 0 -10 M"+B.s(B.add(x,B.mul(lado,1)))+" "+B.s((y+3))+" q"+B.s(B.mul(lado,7))+" -1 "+B.s(B.mul(lado,11))+" -5"),G.L,3.1));
}
if((B.eq(cilios,"volumosos"))){s=B.add(s,G.T(("M"+B.s((x-B.mul(lado,6)))+" "+B.s((y-7))+" q"+B.s(B.mul(lado,7))+" -6 "+B.s(B.mul(lado,10))+" -14 M"+B.s((x-B.mul(lado,13)))+" "+B.s((y-11))+" q"+B.s(B.mul(lado,5))+" -7 "+B.s(B.mul(lado,6))+" -14 M"+B.s((x-B.mul(lado,21)))+" "+B.s((cy-B.mul(top,0.74)))+" q"+B.s(B.mul(lado,3))+" -7 "+B.s(B.mul(lado,3))+" -13 M"+B.s((x-B.mul(lado,29)))+" "+B.s((cy-B.mul(top,0.76)))+" q"+B.s(B.mul(lado,1))+" -6 0 -11 M"+B.s((x-B.mul(lado,37)))+" "+B.s((cy-B.mul(top,0.66)))+" q"+B.s(B.mul(lado,(-1)))+" -5 "+B.s(B.mul(lado,(-2)))+" -9 M"+B.s(x)+" "+B.s(y)+" q"+B.s(B.mul(lado,9))+" -2 "+B.s(B.mul(lado,13))+" -8"),G.L,3.6));
}
}
s=B.add(s,G.T(("M"+B.s((cx-B.mul(rx,0.58)))+" "+B.s(B.add(cy,B.mul(ry,0.66)))+" C"+B.s((cx-B.mul(rx,0.2)))+" "+B.s(B.add(cy,B.mul(ry,0.85)))+" "+B.s(B.add(cx,B.mul(rx,0.3)))+" "+B.s(B.add(cy,B.mul(ry,0.85)))+" "+B.s(B.add(cx,B.mul(rx,0.68)))+" "+B.s(B.add(cy,B.mul(ry,0.56)))),pk["s"],2.2,0.75));
return s;
}),["cx", "cy", "rx", "ry", "iris", "cor", "pk", "forma", "lado", "cilios", "uid", "dv", "fechado"]);
G.SOBR=({["natural"]:"Natural",["fina"]:"Fina",["grossa"]:"Grossa",["arqueada"]:"Arqueada",["reta"]:"Reta",["firme"]:"Firme",...G.mais.SOBR_NOVAS});
G.sobrancelha=B.def((function(k,c){var cl,par,y;if((B.in_(k,G.mais.SOBR_NOVAS))){return G.mais.sobr_nova(k,c);
}
cl=G.v3.mix(c,"#FFFFFF",0.26);
par=B.def((function(d,fios=""){var sb;sb=G.T("M228 210 Q256 202 284 206",G.L,5.5,0.07);
return (B.add(B.add(sb,d),fios)+("<g transform=\"translate(600 0) scale(-1 1)\">"+B.s(B.add(B.add(sb,d),fios))+"</g>"));
}),["d", "fios"]);
if((B.eq(k,"grossa"))){y=203;
return par(G.P(("M222 "+B.s((y+6))+" C240 "+B.s((y-12))+" 270 "+B.s((y-10))+" 286 "+B.s((y+2))+" C270 "+B.s(y)+" 245 "+B.s((y-1))+" 222 "+B.s((y+6))+"Z"),c,2.5),G.T(("M232 "+B.s((y+1))+" Q256 "+B.s((y-8))+" 278 "+B.s(y)),cl,1.5,0.45));
}
if((B.eq(k,"natural"))){return par(G.P("M227 208 C243 195 268 196 285 204 C268 203 246 204 227 208Z",c,2.3),G.T("M236 203 Q258 197 278 202",cl,1.3,0.42));
}
if((B.eq(k,"arqueada"))){return par(G.P("M226 206 C243 190 267 188 285 198 C286 202 282 205 277 203 C262 195 244 198 226 206Z",c,2.2),G.T("M236 200 Q258 190 278 198",cl,1.3,0.42));
}
if((B.eq(k,"fina"))){return par(G.P("M229 207 C245 196 266 195 283 202 C271 203 249 203 229 207Z",c,2.0),G.T("M238 202 Q258 196 276 201",cl,1.1,0.38));
}
if((B.eq(k,"reta"))){return par(G.P("M227 202 C248 198 268 198 286 200 C287 205 283 208 278 207 C260 205 244 205 227 206Z",c,2.3),G.T("M236 202 H278",cl,1.3,0.4));
}
return par(G.P("M226 198 C246 194 268 198 286 207 C286 211 281 213 276 210 C258 203 242 201 226 203Z",c,2.3),G.T("M235 199 Q258 197 279 206",cl,1.3,0.42));
}),["k", "c"]);
G.NARIZ=G.v3.NARIZ_NOMES;
G.nariz=B.def((function(k,pk){var n;n=G.v3.nariz(k,pk);
return (B.t(n)?n:G.v3.nariz("natural",pk));
}),["k", "pk"]);
G.BOCA=G.v3.BOCA_NOMES;
G.LABIOS=G.v3.LABIOS;
G.boca=B.def((function(k,lab,pk,fem,barbudo,bk="sem"){var dy;dy=(B.t(barbudo)?14:0);
return ((("<g transform=\"translate(0 "+B.s(dy)+")\">")+G.v3.boca(k,lab,pk,fem,(!B.t(barbudo))))+"</g>");
}),["k", "lab", "pk", "fem", "barbudo", "bk"]);
G._mc_n=0;
G.MARCAS=({[""]:"Lisa",["corada"]:"Corada",["sardas"]:"Sardas",["pinta"]:"Pinta",["pinta_queixo"]:"Pinta no queixo",["covinhas"]:"Covinhas",["cicatriz"]:"Cicatriz",["experiente"]:"Experiente"});
G.marcas=B.def((function(k,pk){var gid,op,r,s,x,y;s="";
if((B.eq(k,"corada"))){G._mc_n=(G._mc_n+1);
gid=("mb"+B.s(G._mc_n));
s=B.add(s,B.add((("<radialGradient id=\""+B.s(gid)+"\"><stop offset=\"0\" stop-color=\""+B.s(pk["rubor"])+"\" stop-opacity=\".40\"/><stop offset=\".65\" stop-color=\""+B.s(pk["rubor"])+"\" stop-opacity=\".16\"/><stop offset=\"1\" stop-color=\""+B.s(pk["rubor"])+"\" stop-opacity=\"0\"/></radialGradient>")+G.E(236,288,28,15,("url(#"+B.s(gid)+")"),0,1)),G.E(364,288,28,15,("url(#"+B.s(gid)+")"),0,1)));
}
if((B.eq(k,"sardas"))){for([x,y,r,op] of B.it([[240,274,1.9,0.68],[252,281,1.6,0.56],[236,286,2.1,0.72],[247,270,1.4,0.5],[260,277,1.5,0.48],[360,274,1.9,0.68],[348,281,1.6,0.56],[364,286,2.1,0.72],[353,270,1.4,0.5],[340,277,1.5,0.48],[292,268,1.5,0.55],[308,268,1.5,0.55],[300,263,1.3,0.46]])){s=B.add(s,G.E(x,y,r,B.mul(r,0.9),pk["s"],0,op));
}
}
if((B.eq(k,"pinta"))){s=B.add(s,B.add(G.E(346,308,3.2,3.1,"#3A1C0E"),G.E(345,307,1.1,1.1,pk["l"],0,0.32)));
}
if((B.eq(k,"pinta_queixo"))){s=B.add(s,B.add(G.E(284,358,3.1,3.0,"#3A1C0E"),G.E(283,357,1.0,1.0,pk["l"],0,0.3)));
}
if((B.eq(k,"covinhas"))){s=B.add(s,B.add(G.T("M248 318 q-8 11 0 22 M352 318 q8 11 0 22",pk["s"],2.6,0.72),G.T("M245 320 q-6 9 0 18 M355 320 q6 9 0 18",pk["l"],1.6,0.34)));
}
if((B.eq(k,"cicatriz"))){s=B.add(s,B.add(B.add(G.T("M344 192 L360 264",pk["l"],3.8,0.52),G.T("M342 192 L358 264",pk["s"],2.2,0.75)),G.T("M342 208 l7-2 M346 226 l7-2 M350 244 l7-2",pk["s"],1.8,0.65)));
}
if((B.eq(k,"experiente"))){s=B.add(s,B.add(G.T("M262 158 q38-11 76 0 M272 174 q28-7 56 0 M222 244 l-11-4 M222 253 l-11 3 M378 244 l11-4 M378 253 l11 3 M262 298 q-14 14-13 32 M338 298 q14 14 13 32",pk["s"],2.3,0.64),G.T("M266 161 q34-10 68 0 M265 301 q-12 13-11 29 M335 301 q12 13 11 29",pk["l"],1.5,0.24)));
}
return s;
}),["k", "pk"]);
G.BARBA=({["sem"]:"Sem barba",["rala"]:"Por fazer",["bigode"]:"Bigode",["curta"]:"Curta",["cheia"]:"Cheia",["longa"]:"Longa",...G.mais.BARBA_NOVA});
G.barba=B.def((function(k,cab,f){var a,b,big,c,cl,d,dx,ec,ecb,fade_borda,fill,fillb,g,gd,gdb,q,s,sb_labio,sx,x,y;;[c,cl]=B.it(B.at(G.CAB,cab));
sx=f["sx"];
q=f["queixo"];
;[gdb,fillb,ecb]=B.it(G.mais._bar_grad(c,cl));
big=B.add(B.add(B.add(gdb,G.P("M300 306 C282 296 256 303 244 328 C262 320 280 330 300 321 C320 330 338 320 356 328 C344 303 318 296 300 306Z",fillb,2.7)),G.T("M292 310 C276 305 262 310 253 319 M308 310 C324 305 338 310 347 319",cl,1.9,0.78)),G.T("M274 319 Q300 325 326 319",ecb,1.8,0.42));
g=("<g transform=\"translate(300 390) scale("+B.s(sx)+" 1) translate(-300 -390) translate(0 "+B.s(B.mul((q-390),0.6))+")\">");
if((B.eq(k,"sem"))){return ["",""];
}
if((B.in_(k,G.mais.BARBA_NOVA))){;[a,b]=B.it(G.mais.barba_nova(k,c,cl,big));
return [(B.t(a)?(B.add(g,a)+"</g>"):""),b];
}
if((B.eq(k,"bigode"))){return ["",big];
}
if((B.eq(k,"rala"))){s=G.F("M210 264 C214 342 250 392 300 394 C350 392 386 342 390 264 C378 308 362 318 344 314 C330 300 312 302 300 306 C288 302 270 300 256 314 C238 318 222 308 210 264Z",c,0.18);
s=B.add(s,G.F("M214 278 C222 336 254 382 300 384 C346 382 378 336 386 278 C374 312 358 322 342 318 C328 306 312 308 300 312 C288 308 272 306 258 318 C242 322 226 312 214 278Z",c,0.1));
for([x,y,dx] of B.it([[220,302,1],[226,322,1],[234,340,1],[244,354,1],[256,366,0.5],[270,374,0.4],[286,380,0],[300,382,0],[314,380,0],[330,374,(-0.4)],[344,366,(-0.5)],[356,354,(-1)],[366,340,(-1)],[374,322,(-1)],[380,302,(-1)],[242,324,0.6],[254,340,0.5],[268,354,0.3],[282,364,0],[318,364,0],[332,354,(-0.3)],[346,340,(-0.5)],[358,324,(-0.6)],[276,310,0],[290,309,0],[310,309,0],[324,310,0],[300,356,0],[230,312,0.8],[370,312,(-0.8)],[262,346,0.3],[338,346,(-0.3)]])){s=B.add(s,G.T(("M"+B.s(x)+" "+B.s(y)+" l"+B.s(dx)+" 4.0"),c,1.6,0.56));
}
return [(B.add(g,s)+"</g>"),""];
}
;[gd,fill,ec]=B.it(G.mais._bar_grad(c,cl));
sb_labio=G.F("M280 346 Q300 354 320 346 Q300 358 280 346Z",G.L,0.18);
fade_borda=G.F("M207 248 C212 310 232 344 254 342 C264 316 280 306 300 310 C320 306 336 316 346 342 C368 344 388 310 393 248 C382 296 364 312 344 310 C330 296 312 298 300 304 C288 298 270 296 256 310 C236 312 218 296 207 248Z",c,0.22);
if((B.eq(k,"curta"))){s=B.add(B.add(B.add(gd,sb_labio),fade_borda),G.P("M209 252 C210 340 248 404 300 406 C352 404 390 340 391 252 C380 302 362 318 344 314 C330 298 312 300 300 306 C288 300 270 298 256 314 C238 318 220 302 209 252Z",fill,2.8));
s=B.add(s,B.add(G.T("M240 362 q10 14 26 20 M360 362 q-10 14-26 20 M294 384 v10",cl,2.2,0.8),G.T("M226 326 Q256 376 296 392 M374 326 Q344 376 304 392",ec,2.2,0.44)));
return [(B.add(g,s)+"</g>"),big];
}
if((B.eq(k,"cheia"))){s=B.add(B.add(B.add(gd,sb_labio),fade_borda),G.P("M205 245 C200 330 215 390 250 420 C262 440 285 436 300 448 C315 436 338 440 350 420 C385 390 400 330 395 245 C385 295 365 312 345 310 C330 292 312 298 300 304 C288 298 270 292 255 310 C235 312 215 295 205 245Z",fill,3.0));
for(d of B.it(["M228 340 C235 375 250 395 265 405","M372 340 C365 375 350 395 335 405","M285 390 C288 410 296 422 300 428","M250 330 C255 355 265 370 275 378","M350 330 C345 355 335 370 325 378"])){s=B.add(s,G.T(d,cl,2.3,0.82));
}
for(d of B.it(["M218 318 C224 364 242 400 264 418","M382 318 C376 364 358 400 336 418","M274 374 C278 404 290 424 300 436"])){s=B.add(s,G.T(d,ec,2.4,0.44));
}
return [(B.add(g,s)+"</g>"),big];
}
s=B.add(B.add(B.add(gd,sb_labio),fade_borda),G.P("M205 245 C198 330 206 392 226 420 C236 476 268 510 300 532 C332 510 364 476 374 420 C394 392 402 330 395 245 C385 295 365 312 345 310 C330 292 312 298 300 304 C288 298 270 292 255 310 C235 312 215 295 205 245Z",fill,3.0));
for(d of B.it(["M228 340 C232 390 246 420 262 440","M372 340 C368 390 354 420 338 440","M300 390 C302 440 298 480 300 510","M262 392 C264 430 276 466 284 486","M338 392 C336 430 324 466 316 486"])){s=B.add(s,G.T(d,cl,2.3,0.82));
}
for(d of B.it(["M218 330 C220 396 238 446 258 476","M382 330 C380 396 362 446 342 476","M286 410 C288 456 292 490 296 518"])){s=B.add(s,G.T(d,ec,2.5,0.45));
}
return [(B.add(g,s)+"</g>"),big];
}),["k", "cab", "f"]);
G.CABELOS_F=({...G.mais.CAB_F_NOVOS,["careca"]:"Sem cabelo",["longo"]:"Liso longo",["ondas"]:"Ondulado",["cacheado"]:"Cacheado",["franja"]:"Franja",["rabo"]:"Rabo de cavalo",["black"]:"Black power",["trancinhas"]:"Trancinhas",["tranca"]:"Trança",["coque"]:"Coque",["chanel"]:"Curto"});
G.CABELOS_M=({...G.mais.CAB_M_NOVOS,["careca"]:"Careca",["calvo"]:"Calvo",["curto"]:"Curto",["topete"]:"Topete",["medio"]:"Médio",["ondulado"]:"Ondulado",["longo"]:"Comprido",["cacheado"]:"Cacheado",["black"]:"Black power",["trancinhas"]:"Trancinhas"});
G._bolas=B.def((function(d_fora,bojo,pts){var d,dx,dy,n,nx,ny,x0,x1,y0,y1;d=("M"+B.s(pts[0][0])+" "+B.s(pts[0][1]));
for([[x0,y0],[x1,y1]] of B.it(B.zip(pts,B.sl(pts,1,null,null)))){;[dx,dy]=B.it([(x1-x0),(y1-y0)]);
n=B.or(G.math.hypot(dx,dy),()=>1);
;[nx,ny]=B.it([B.mul((dy/n),bojo),B.mul(((-dx)/n),bojo)]);
d=(d+(" C"+B.f(B.add(x0,nx),".1f")+" "+B.f(B.add(y0,ny),".1f")+" "+B.f(B.add(x1,nx),".1f")+" "+B.f(B.add(y1,ny),".1f")+" "+B.s(x1)+" "+B.s(y1)));
}
return d;
}),["d_fora", "bojo", "pts"]);
G._caracois=B.def((function(lista,cl,esc=null){return G.mais._cc(lista,cl,esc);
}),["lista", "cl", "esc"]);
G.CALOTA="M197 250 C182 138 228 80 300 80 C372 80 418 138 403 250 C396 204 384 176 356 152 C338 176 290 190 246 182 C270 172 290 156 300 136 C272 160 232 176 214 194 C204 208 200 228 197 250Z";
G.calota=B.def((function(c,cl,d=G.CALOTA,riscos=["M236 112 C268 92 330 90 366 116 M226 150 C250 140 276 126 292 106"]){return G.mais._calota(c,cl,d,riscos);
}),["c", "cl", "d", "riscos"]);
G.CURTO="M202 236 C186 130 232 82 300 82 C368 82 414 130 398 236 C392 206 388 186 376 170 C344 182 270 182 228 160 C214 178 208 204 202 236Z";
G.tranca=B.def((function(c,cl){return G.v3.tranca(c,cl);
}),["c", "cl"]);
G._brilho_careca=B.def((function(){var gid;G._mc_n=(G._mc_n+1);
gid=("bcar"+B.s(G._mc_n));
return (("<radialGradient id=\""+B.s(gid)+"\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#FFF\" stop-opacity=\".28\"/><stop offset=\".6\" stop-color=\"#FFF\" stop-opacity=\".10\"/><stop offset=\"1\" stop-color=\"#FFF\" stop-opacity=\"0\"/></radialGradient>")+G.E(268,142,30,13,("url(#"+B.s(gid)+")"),0,1));
}),[]);
G.cabelo=B.def((function(k,cor,sexo){var atras,c,cl,d,dx,ec_a,ec_f,f,fem,fill_a,fill_f,fim,fora,franja,gd_a,gd_f,novo,pts,sb,v,x0;;[c,cl]=B.it(B.at(G.CAB,cor));
fem=(B.eq(sexo,"f"));
novo=G.mais.cabelo_novo(k,c,cl,G.tranca);
if(B.t(novo)){return novo;
}
if((B.eq(k,"careca"))){return ["",G._brilho_careca()];
}
if((B.eq(k,"longo"))){;[gd_a,fill_a,ec_a]=B.it(G.mais._cab_grad(c,cl,true));
atras=B.add(gd_a,(B.t(fem)?G.P("M300 70 C200 68 172 150 176 236 C178 330 168 420 156 500 C192 524 240 512 260 490 L340 490 C360 512 408 524 444 500 C432 420 422 330 424 236 C428 150 400 68 300 70Z",fill_a,2.9):G.P("M300 72 C212 72 182 140 184 224 C186 300 178 360 164 404 C190 424 232 418 252 394 L348 394 C368 418 410 424 436 404 C422 360 414 300 416 224 C418 140 388 72 300 72Z",fill_a,2.9)));
atras=B.add(atras,G.T((B.t(fem)?"M194 260 C196 320 190 380 182 440 M406 260 C404 320 410 380 418 440":"M194 250 C196 300 192 340 184 376 M406 250 C404 300 408 340 416 376"),cl,2.6,0.8));
atras=B.add(atras,G.T((B.t(fem)?"M204 286 C206 348 198 414 192 480 M396 286 C394 348 402 414 408 480":"M204 270 C204 320 200 364 194 398 M396 270 C396 320 400 364 406 398"),ec_a,2.8,0.48));
sb=G.mais._sombra_testa("M208 192 C230 164 264 146 300 124 C336 146 370 164 392 192 C376 156 340 138 300 112 C260 138 224 156 208 192Z",0.14);
return [atras,B.add(sb,G.calota(c,cl,"M199 280 C180 140 226 80 300 80 C374 80 420 140 401 280 C394 220 392 190 372 168 C346 146 316 134 300 110 C284 134 254 146 228 168 C208 190 206 220 199 280Z",["M232 128 C254 112 276 104 292 98 M368 128 C346 112 324 104 308 98"]))];
}
if((B.eq(k,"ondas"))){;[gd_a,fill_a,ec_a]=B.it(G.mais._cab_grad(c,cl,true));
atras=B.add(gd_a,G.P("M300 70 C204 68 166 150 176 226 C156 260 186 290 164 322 C142 356 184 374 162 408 C150 440 172 462 158 484 C192 520 240 500 258 468 L342 468 C360 500 408 520 442 484 C428 462 450 440 438 408 C416 374 458 356 436 322 C414 290 444 260 424 226 C434 150 396 68 300 70Z",fill_a,2.9));
atras=B.add(atras,G.T("M192 240 C176 270 204 300 184 334 C170 364 200 384 184 420 M408 240 C424 270 396 300 416 334 C430 364 400 384 416 420",cl,2.7,0.82));
atras=B.add(atras,G.T("M204 260 C192 300 212 332 198 370 M396 260 C408 300 388 332 402 370",ec_a,2.8,0.48));
return [atras,G.calota(c,cl)];
}
if((B.eq(k,"tranca"))){;[gd_a,fill_a,ec_a]=B.it(G.mais._cab_grad(c,cl,true));
atras=B.add(gd_a,G.P("M300 70 C200 68 166 150 172 236 C176 300 150 336 160 392 C168 440 148 474 170 504 C198 530 240 500 252 450 L348 450 C360 500 402 530 430 504 C452 474 432 440 440 392 C450 336 424 300 428 236 C434 150 400 68 300 70Z",fill_a,2.9));
for(d of B.it(["M184 260 C190 330 162 380 184 440","M416 260 C410 330 438 380 416 440","M208 380 C200 420 214 450 196 490","M392 380 C400 420 386 450 404 490"])){atras=B.add(atras,G.T(d,cl,2.6,0.82));
}
atras=B.add(atras,G.T("M200 280 C200 350 180 406 196 472 M400 280 C400 350 420 406 404 472",ec_a,2.8,0.48));
return [atras,B.add(G.calota(c,cl),G.tranca(c,cl))];
}
if((B.eq(k,"franja"))){;[gd_a,fill_a,ec_a]=B.it(G.mais._cab_grad(c,cl,true));
atras=B.add(B.add(B.add(gd_a,G.P("M300 72 C206 72 178 150 180 236 C182 320 176 390 168 440 C196 462 236 454 256 434 L344 434 C364 454 404 462 432 440 C424 390 418 320 420 236 C422 150 394 72 300 72Z",fill_a,2.9)),G.T("M196 260 C196 320 192 380 186 426 M404 260 C404 320 408 380 414 426",cl,2.4,0.75)),G.T("M208 280 V416 M392 280 V416",ec_a,2.6,0.45));
sb=G.mais._sombra_testa("M216 190 C236 196 264 196 286 188 C298 196 312 194 324 186 C342 196 368 196 386 188 C362 184 338 180 320 174 C306 184 290 184 276 176 C256 184 234 184 216 190Z",0.15);
return [atras,B.add(sb,G.calota(c,cl,"M199 270 C182 138 228 80 300 80 C372 80 418 138 401 270 C394 228 390 200 386 180 C356 190 332 184 320 176 C308 188 290 190 276 180 C256 190 232 188 216 180 C210 204 206 232 199 270Z",["M250 118 q-10 24-18 46 M304 108 v54 M356 120 q10 22 16 44"]))];
}
if((B.eq(k,"chanel"))){;[gd_a,fill_a,ec_a]=B.it(G.mais._cab_grad(c,cl,true));
atras=B.add(B.add(B.add(gd_a,G.P("M300 72 C204 72 176 148 180 232 C182 280 180 320 164 348 C190 374 236 372 256 344 L344 344 C364 372 410 374 436 348 C420 320 418 280 420 232 C424 148 396 72 300 72Z",fill_a,2.9)),G.T("M196 250 C196 290 192 324 182 346 M404 250 C404 290 408 324 418 346",cl,2.4,0.78)),G.T("M206 270 C206 300 204 326 196 346 M394 270 C394 300 396 326 404 346",ec_a,2.6,0.46));
return [atras,G.calota(c,cl)];
}
if((B.eq(k,"rabo"))){;[gd_a,fill_a,ec_a]=B.it(G.mais._cab_grad(c,cl,true));
atras=B.add(B.add(B.add(gd_a,G.P("M370 96 C440 92 464 160 456 240 C450 300 462 340 486 362 C452 392 408 378 398 330 C386 270 412 210 376 160Z",fill_a,2.9)),G.mais._luz_corte("M416 130 C446 170 436 250 440 300 C442 330 452 346 464 354",cl)),G.T("M402 180 C416 236 402 296 414 346",ec_a,2.8,0.48));
f=G.calota(c,cl,"M202 236 C186 130 232 82 300 82 C368 82 414 130 398 236 C392 190 374 156 342 140 C300 168 248 180 222 176 C210 190 206 212 202 236Z",["M240 126 C280 100 340 98 378 126 M232 154 C272 146 312 128 340 108"]);
return [atras,B.add(B.add(f,G.P("M366 98 C380 90 394 102 390 116 C380 124 366 116 366 98Z","#D9A93C",2.5)),G.E(378,104,3.5,3.5,"#FFF6CC",0,0.75))];
}
if((B.eq(k,"coque"))){;[gd_a,fill_a,ec_a]=B.it(G.mais._cab_grad(c,cl,true));
atras=B.add(B.add(B.add(gd_a,G.E(300,72,46,38,fill_a,2.8)),G.T("M266 72 C282 44 318 44 334 72 M276 82 C292 64 308 64 324 82",cl,2.4,0.84)),G.T("M272 86 C290 96 310 96 328 86",ec_a,2.6,0.48));
return [atras,B.add(B.add(B.add(G.calota(c,cl,G.CURTO,["M250 132 C268 108 288 98 300 94 M350 132 C332 108 312 98 300 94"]),G.T("M266 92 q34 14 68 0",G.L,7.5)),G.T("M266 92 q34 14 68 0","#D9A93C",5.0)),G.T("M276 92 q24 10 48 0","#FFF6CC",1.8,0.65))];
}
if((B.eq(k,"black"))){;[gd_a,fill_a,ec_a]=B.it(G.mais._cab_grad(c,cl,true));
;[gd_f,fill_f,ec_f]=B.it(G.mais._cab_grad(c,cl,false));
pts=[[196,292],[164,262],[150,214],[158,164],[186,116],[228,82],[280,62],[336,66],[386,92],[424,132],[444,184],[442,236],[428,272],[404,292]];
atras=B.add(B.add(gd_a,G.P((G._bolas(null,17,pts)+" Z"),fill_a,2.9)),G._caracois([[180,200,12],[184,254,11],[196,148,12],[404,150,12],[422,200,11],[414,254,11],[232,108,11],[368,108,11]],cl,ec_a));
sb=G.mais._sombra_testa("M224 186 C250 166 274 176 300 170 C326 176 350 166 376 186 C362 164 336 160 300 162 C264 160 238 164 224 186Z",0.15);
f=B.add(B.add(B.add(gd_f,sb),G.P("M208 246 C194 130 236 84 300 84 C364 84 406 130 392 246 C390 212 382 188 370 174 C346 160 326 172 300 164 C274 172 254 160 230 174 C218 188 210 212 208 246Z",fill_f,2.7)),G._caracois([[236,130,12],[274,112,12],[318,110,12],[360,130,12],[300,140,10]],cl,ec_f));
return [atras,f];
}
if((B.eq(k,"cacheado"))){;[gd_a,fill_a,ec_a]=B.it(G.mais._cab_grad(c,cl,true));
;[gd_f,fill_f,ec_f]=B.it(G.mais._cab_grad(c,cl,false));
fora=[[204,268],[184,238],[180,200],[188,164],[204,132],[232,104],[266,86],[304,80],[342,88],[374,108],[398,136],[414,170],[420,206],[414,242],[396,268]];
franja=[[396,268],[384,212],[366,178],[336,168],[306,178],[274,166],[246,180],[222,178],[214,214],[204,268]];
d=(B.add(G._bolas(null,19,fora),B.sl(G._bolas(null,13,franja),B.len(("M"+B.s(franja[0][0])+" "+B.s(franja[0][1]))),null,null))+"Z");
sb=G.mais._sombra_testa("M220 192 C250 182 280 174 306 184 C336 176 364 184 382 198 C368 176 336 168 306 176 C274 164 242 174 220 192Z",0.14);
f=B.add(B.add(B.add(gd_f,sb),G.P(d,fill_f,2.7)),G._caracois([[214,160,13],[246,128,15],[288,112,14],[330,116,15],[366,140,13],[392,184,12],[202,208,12],[262,150,11],[316,146,12],[356,162,9],[228,148,9],[398,230,9],[200,242,9]],cl,ec_f));
atras="";
if(B.t(fem)){v=[[232,440],[192,436],[166,402],[174,362],[154,324],[172,284],[158,240],[174,196],[184,150],[216,104],[262,76],[312,70],[362,86],[400,122],[420,170],[440,214],[428,258],[446,300],[428,342],[440,386],[414,424],[368,440]];
atras=B.add(B.add(gd_a,G.P((G._bolas(null,16,v)+" Z"),fill_a,2.9)),G._caracois([[184,300,13],[196,356,13],[196,408,11],[416,300,13],[404,356,13],[404,408,11],[182,240,11],[418,240,11]],cl,ec_a));
}
return [atras,f];
}
if((B.eq(k,"trancinhas"))){;[gd_f,fill_f,ec_f]=B.it(G.mais._cab_grad(c,cl,false));
atras="";
fim=(B.t(fem)?468:340);
for([x0,dx] of B.it([[188,(-10)],[208,(-4)],[392,4],[412,10]])){d=("M"+B.s(x0)+" 186 C"+B.s(B.add(x0,B.mul(dx,0.4)))+" 260 "+B.s(B.add(x0,B.mul(dx,0.6)))+" "+B.s((fim-70))+" "+B.s(B.add(x0,dx))+" "+B.s(fim));
atras=B.add(atras,B.add(B.add(B.add(G.T(d,G.L,15),G.T(d,c,10.5)),B.M.replace(G.T(d,cl,2.4,0.82),"stroke-linecap","stroke-dasharray=\"4 10\" stroke-linecap")),G.E(B.add(x0,dx),fim,7.5,6,"#D9A93C",2.2)));
}
f=B.add(gd_f,G.P(G.CURTO,fill_f,2.7));
for(d of B.it(["M222 190 C224 140 252 104 284 90","M254 176 C254 134 270 106 298 88","M296 174 L306 86","M338 176 C340 132 330 106 314 90","M372 176 C374 140 356 108 330 92"])){f=B.add(f,B.add(G.T(d,G.L,2.6),B.M.replace(G.T(d,cl,3.6,0.72),"stroke-linecap","stroke-dasharray=\"3 9\" stroke-linecap")));
}
return [atras,f];
}
if((B.eq(k,"calvo"))){;[gd_f,fill_f,ec_f]=B.it(G.mais._cab_grad(c,cl,false));
f=B.add(B.add(gd_f,G.P("M206 270 C190 230 192 180 214 154 C216 180 216 200 228 208 C214 214 212 244 206 270Z",fill_f,2.6)),G.P("M394 270 C410 230 408 180 386 154 C384 180 384 200 372 208 C386 214 388 244 394 270Z",fill_f,2.6));
f=B.add(f,B.add(G.T("M202 224 Q206 190 214 174 M398 224 Q394 190 386 174",cl,2.0,0.72),G.T("M208 248 L214 214 M392 248 L386 214",ec_f,2.0,0.42)));
return ["",B.add(f,G._brilho_careca())];
}
if((B.eq(k,"curto"))){sb=G.mais._sombra_testa("M214 196 C238 170 274 180 300 180 C326 180 362 174 386 194 C370 172 338 168 300 170 C262 168 232 172 214 196Z",0.13);
return ["",B.add(sb,G.calota(c,cl,G.CURTO,["M240 130 C270 104 320 98 360 120 M230 156 C250 146 262 136 272 126"]))];
}
if((B.eq(k,"topete"))){d="M202 236 C188 150 210 100 252 90 C262 44 352 38 384 84 C412 118 414 160 398 236 C392 204 388 184 376 168 C340 160 300 156 262 176 C244 182 230 182 226 174 C212 188 208 208 202 236Z";
return ["",G.calota(c,cl,d,["M256 130 C276 82 332 70 368 98 M278 150 C300 122 340 112 374 128"])];
}
if((B.eq(k,"medio"))){;[gd_a,fill_a,ec_a]=B.it(G.mais._cab_grad(c,cl,true));
atras=B.add(B.add(gd_a,G.P("M300 74 C206 74 174 146 180 224 C182 268 176 296 162 318 C190 342 228 340 250 316 L350 316 C372 340 410 342 438 318 C424 296 418 268 420 224 C426 146 394 74 300 74Z",fill_a,2.9)),G.T("M196 250 C196 286 190 308 180 322 M404 250 C404 286 410 308 420 322",cl,2.4,0.78));
f=G.calota(c,cl,"M198 290 C180 140 226 80 300 80 C374 80 420 140 402 290 C390 260 392 208 372 176 C348 150 316 144 300 114 C284 144 252 150 228 176 C208 208 210 260 198 290Z",["M232 132 C254 116 276 108 292 100 M368 132 C346 116 324 108 308 100"]);
return [atras,f];
}
d="M201 256 C184 140 224 82 300 80 C376 78 418 138 399 256 C394 220 392 196 380 174 C376 150 362 140 348 134 C330 168 272 170 246 162 C236 174 222 180 216 190 C208 208 204 230 201 256Z";
return ["",G.calota(c,cl,d,["M232 138 C252 104 292 96 320 108 C338 116 358 108 372 122 M262 150 C290 150 312 140 322 124"])];
}),["k", "cor", "sexo"]);
G.CABECA=({["nada"]:"Nada",["pano"]:"Pano de pastor",["manto"]:"Manto na cabeça",["veu"]:"Véu",["lenco"]:"Lenço",["turbante"]:"Turbante",["coroa"]:"Coroa",["mitra"]:"Mitra",["elmo"]:"Elmo romano",["capuz"]:"Capuz",["boina"]:"Boina",["chapeu"]:"Chapéu",["bone"]:"Boné",["diadema"]:"Diadema",["faixa"]:"Faixa",["tiara"]:"Tiara",["flor"]:"Flor",["louros"]:"Ramos",["penacho"]:"Penacho"});
G.COBRE=new Set(["pano","manto","veu"]);
G.cabeca_atras=B.def((function(k,cor){var c,d,fim,fl,gd,r,s;;[c,s,d]=B.it(B.at(G.PANO,cor));
if((B.eq(k,"capuz"))){;[gd,fl]=B.it(G._rc_grad(s,G._tom(s,(-0.25)),c));
r=B.add(gd,G.P("M300 42 C196 46 164 140 168 236 C170 320 160 372 128 424 C180 456 420 456 472 424 C440 372 430 320 432 236 C436 140 404 46 300 42Z",fl,3.0));
r=B.add(r,G.P("M142 414 C190 432 232 420 300 424 C368 420 410 432 458 414 C470 448 470 468 458 484 C404 470 368 508 300 508 C232 508 196 470 142 484 C130 468 130 448 142 414Z",fl,3.0));
return B.add(B.add(B.add(r,G.T("M150 470 C210 458 240 500 300 500 C360 500 390 458 450 470",G.L,3.0,0.55)),G.T("M168 450 C206 446 240 486 300 488 C360 486 394 446 432 450",c,6.5)),G.T("M190 434 q30 30 60 40 M410 434 q-30 30 -60 40",c,4.0));
}
if((B.eq(k,"pano"))){;[gd,fl]=B.it(G._rc_grad("#F3ECDD","#CFC3A8","#FCF8EE"));
r=B.add(gd,G.P("M300 62 C195 62 158 150 156 240 C154 330 128 380 112 430 C160 450 215 440 232 400 L370 400 C388 440 440 450 490 430 C472 380 446 330 444 240 C442 150 405 62 300 62Z",fl,3.0));
r=B.add(r,G.F("M180 170 C165 260 168 340 130 428 C170 440 205 430 222 395 C195 330 190 250 200 180Z","#CFC3A8",0.72));
return B.add(r,G.F("M420 170 C436 260 432 340 470 426 C430 440 395 430 378 395 C405 330 410 250 400 180Z","#CFC3A8",0.72));
}
if((B.in_(k,["manto","veu"]))){fim=((B.eq(k,"manto"))?470:540);
;[gd,fl]=B.it(G._rc_grad(c,s,d));
r=B.add(gd,G.P(("M300 62 C196 62 164 148 164 236 C164 340 146 420 126 "+B.s(fim)+" C170 "+B.s((fim+22))+" 222 "+B.s((fim+4))+" 240 "+B.s((fim-46))+" L360 "+B.s((fim-46))+" C378 "+B.s((fim+4))+" 430 "+B.s((fim+22))+" 474 "+B.s(fim)+" C454 420 436 340 436 236 C436 148 404 62 300 62Z"),fl,3.0));
return B.add(B.add(r,G.F(("M184 190 C178 300 170 400 142 "+B.s((fim-6))+" C178 "+B.s((fim+6))+" 208 "+B.s((fim-4))+" 224 "+B.s((fim-36))+" C206 340 200 260 204 190Z"),s,0.72)),G.F(("M416 190 C422 300 430 400 458 "+B.s((fim-6))+" C422 "+B.s((fim+6))+" 392 "+B.s((fim-4))+" 376 "+B.s((fim-36))+" C394 340 400 260 396 190Z"),s,0.72));
}
return "";
}),["k", "cor"]);
G.cabeca_frente=B.def((function(k,cor,cor2){var a,c,c2,d,d2,ef,eg,fl,gd,m,mf,mg,of,og,r,rr,s,s2,sb_t,x,y;;[c,s,d]=B.it(B.at(G.PANO,cor));
sb_t="M202 198 C230 156 266 144 300 144 C334 144 370 156 398 198 C374 166 340 154 300 154 C260 154 226 166 202 198Z";
if((B.eq(k,"capuz"))){;[gd,fl]=B.it(G._rc_grad(c,s,d));
r=B.add(B.add(gd,G.F(sb_t,G.L,0.16)),G.P("M300 54 C204 56 170 140 176 240 C180 320 170 372 152 420 C170 442 204 440 226 424 C206 370 196 310 198 232 C200 142 238 98 300 98 C362 98 400 142 402 232 C404 310 394 370 374 424 C396 440 430 442 448 420 C430 372 420 320 424 240 C430 140 396 56 300 54Z",fl,3.0));
r=B.add(r,G.T("M214 392 C204 340 204 290 206 232 C208 150 244 108 300 108 C356 108 392 150 394 232 C396 290 396 340 386 392",s,6.5,0.75));
return B.add(B.add(r,G.T("M232 92 C270 68 330 68 368 92",d,4.2,0.8)),G.T("M186 190 C182 260 188 330 178 396 M414 190 C418 260 412 330 422 396",s,4.2,0.7));
}
if((B.eq(k,"pano"))){;[gd,fl]=B.it(G._rc_grad("#F8F2E6","#CFC3A8","#FFFFFF"));
r=B.add(gd,G.F("M202 184 C224 146 258 134 300 134 C342 134 376 146 398 184 C372 154 340 144 300 144 C260 144 228 154 202 184Z",G.L,0.16));
r=B.add(r,G.P("M194 196 C190 100 240 66 300 66 C360 66 410 100 406 196 C385 140 350 128 300 130 C250 128 215 140 194 196Z",fl,2.9));
r=B.add(r,G.F("M205 165 C222 138 255 128 300 130 C345 128 378 138 395 165 C370 148 340 143 300 144 C260 143 230 148 205 165Z",G.L,0.14));
return B.add(B.add(B.add(r,G.P("M195 138 C234 99 366 99 405 138 L402 152 C364 115 236 115 198 152Z","#8B2318",2.7)),G.T("M205 135 C242 107 358 107 395 135","#E9C35A",2.4)),G.T("M216 142 C252 118 348 118 384 142","#FFFFFF",1.2,0.25));
}
if((B.in_(k,["manto","veu"]))){;[gd,fl]=B.it(G._rc_grad(c,s,d));
r=B.add(B.add(gd,G.F(sb_t,G.L,0.15)),G.P("M194 214 C184 96 240 66 300 66 C360 66 416 96 406 214 C390 150 354 122 300 122 C246 122 210 150 194 214Z",fl,2.9));
r=B.add(r,G.T("M214 150 C234 104 270 90 300 90 C330 90 366 104 386 150",d,3.5,0.8));
if((B.eq(k,"veu"))){r=B.add(r,B.add(G.T("M199 190 C214 142 252 124 300 124 C348 124 386 142 401 190","#E2B654",6.0),G.T("M210 176 C230 138 262 126 300 126 C338 126 370 138 390 176","#FFF4C4",1.8,0.55)));
}
return r;
}
if((B.eq(k,"lenco"))){;[gd,fl]=B.it(G._rc_grad(c,s,d));
r=B.add(B.add(gd,G.F("M200 184 C234 134 366 134 400 184 C366 144 234 144 200 184Z",G.L,0.14)),G.P("M198 178 C194 98 240 66 300 66 C360 66 406 98 402 178 C366 130 234 130 198 178Z",fl,2.8));
r=B.add(r,G.P("M390 140 C420 150 436 178 432 204 C416 196 402 190 394 192 C404 214 402 232 392 246 C380 220 378 180 390 140Z",fl,2.7));
return B.add(B.add(B.add(r,G.T("M214 134 C250 100 350 100 386 134",d,4.2,0.8)),G.E(394,152,10.5,12.5,s,2.5)),G.E(391,148,3,4,d,0,0.55));
}
if((B.eq(k,"turbante"))){;[gd,fl]=B.it(G._rc_grad(c,s,d));
r=B.add(B.add(gd,G.F("M198 178 C228 134 372 134 402 178 C372 144 228 144 198 178Z",G.L,0.15)),G.P("M194 172 C172 86 232 46 300 46 C368 46 428 86 406 172 C378 128 222 128 194 172Z",fl,2.9));
r=B.add(r,G.P("M204 148 C238 92 310 66 394 98 C350 104 256 124 204 148Z",s,0.42));
r=B.add(r,G.T("M208 130 C250 92 330 74 394 108 M200 150 C262 118 344 108 402 140 M236 70 C290 60 348 74 384 96",G.L,2.4,0.38));
r=B.add(r,G.T("M222 104 C262 76 320 66 368 76",d,4.2,0.8));
return B.add(B.add(B.add(r,G.E(300,122,14.5,16.5,"#E9BC4A",2.4)),G.E(300,122,10.5,12.5,"#B3202A",2.0)),G.E(295,116,3.5,4.5,"#F8B8B8",0,0.8));
}
if((B.eq(k,"coroa"))){;[og,of]=B.it(G._rc_grad("#E9BC4A","#9A6C18","#FFF2B2"));
r=B.add(B.add(og,G.F("M222 126 C260 112 340 112 378 126 C340 118 260 118 222 126Z",G.L,0.18)),G.P("M224 114 C262 96 338 96 376 114 L378 122 C340 106 260 106 222 122Z","#8A6018",2.5));
r=B.add(r,G.P("M222 122 L210 40 L256 76 L300 26 L344 76 L390 40 L378 122 C340 106 260 106 222 122Z",of,2.8));
r=B.add(r,G.F("M230 104 C266 92 334 92 370 104 L372 116 C336 104 264 104 228 116Z","#A87A26",0.85));
for([x,y] of B.it([[210,40],[300,26],[390,40]])){r=B.add(r,B.add(G.E(x,y,8.5,8.5,"#FFE08A",2.3),G.E((x-2.5),(y-2.5),2.4,2.4,"#FFFFFF",0,0.75)));
}
return B.add(B.add(B.add(B.add(B.add(B.add(r,G.E(300,82,9.5,11.5,"#B3202A",2.2)),G.E(297,78,2.8,3.2,"#F8B8B8",0,0.8)),G.E(256,94,6.5,7.5,"#2468B4",2.0)),G.E(254,91,2,2,"#A6D4FA",0,0.8)),G.E(344,94,6.5,7.5,"#2468B4",2.0)),G.E(342,91,2,2,"#A6D4FA",0,0.8));
}
if((B.eq(k,"mitra"))){;[mg,mf]=B.it(G._rc_grad("#F7F2E4","#D5C9AD","#FFFFFF"));
r=B.add(B.add(mg,G.F("M214 154 C248 122 352 122 386 154 C352 130 248 130 214 154Z",G.L,0.16)),G.P("M212 150 C200 60 246 24 300 24 C354 24 400 60 388 150 C354 118 246 118 212 150Z",mf,2.9));
r=B.add(r,G.T("M300 28 V126 M224 100 C266 80 334 80 376 100 M240 62 C270 50 330 50 360 62","#C6BA9E",3.0));
return B.add(B.add(B.add(B.add(r,G.P("M236 124 C270 110 330 110 364 124 L364 142 C330 128 270 128 236 142Z","#E9BC4A",2.5)),G.T("M244 126 C272 115 328 115 356 126","#FFF4C4",1.5,0.65)),G.E(300,84,8,8,"#B3202A",2.1)),G.E(298,81,2.2,2.2,"#F8B8B8",0,0.8));
}
if((B.eq(k,"boina"))){;[gd,fl]=B.it(G._rc_grad(c,s,d));
r=B.add(B.add(gd,G.F("M198 172 C234 146 366 146 402 174 C366 154 234 154 198 172Z",G.L,0.15)),G.P("M196 154 C174 88 238 48 318 52 C384 56 426 98 408 158 C374 128 228 128 196 154Z",fl,2.8));
r=B.add(r,B.add(G.T("M300 52 C310 38 320 38 324 52",s,4.2),G.P("M196 154 C232 130 368 130 404 156 L402 170 C366 144 234 144 198 168Z",s,2.6)));
return B.add(r,G.T("M224 100 C268 74 338 74 382 104",d,3.2,0.8));
}
if((B.eq(k,"chapeu"))){;[gd,fl]=B.it(G._rc_grad(c,s,d));
;[c2,s2,d2]=B.it(B.at(G.PANO,cor2));
r=B.add(B.add(gd,G.F("M148 150 C200 164 400 164 452 150 C400 172 200 172 148 150Z",G.L,0.14)),G.P("M224 124 C224 58 256 42 300 42 C344 42 376 58 376 124 C340 112 260 112 224 124Z",fl,2.8));
r=B.add(r,G.P("M224 104 C264 96 336 96 376 104 L378 122 C338 112 262 112 222 122Z",c2,2.4));
r=B.add(r,G.P("M140 144 C196 108 404 108 460 144 C410 158 190 158 140 144Z",fl,2.8));
return B.add(B.add(r,G.T("M160 140 C220 118 380 118 440 140",s,2.4,0.75)),G.T("M186 138 C240 124 360 124 414 138",d,1.4,0.45));
}
if((B.eq(k,"bone"))){;[gd,fl]=B.it(G._rc_grad(c,s,d));
;[c2,s2,d2]=B.it(B.at(G.PANO,cor2));
r=B.add(B.add(gd,G.F("M204 156 C242 168 358 168 396 156 C358 176 242 176 204 156Z",G.L,0.15)),G.P("M204 148 C196 72 244 46 300 46 C356 46 404 72 396 148 C358 124 242 124 204 148Z",fl,2.8));
r=B.add(r,B.add(G.T("M300 48 C280 82 276 110 276 130 M300 48 C320 82 324 110 324 130",s,2.2,0.75),G.E(300,46,6.5,4.5,c2,2.2)));
r=B.add(r,G.P("M204 142 C240 112 360 112 396 142 C406 160 360 166 300 160 C240 166 194 160 204 142Z",c2,2.8));
return B.add(B.add(r,G.T("M224 148 C268 136 332 136 376 148",G.L,2.0,0.35)),G.T("M224 134 C268 120 332 120 376 134",d2,1.6,0.55));
}
if((B.eq(k,"diadema"))){;[og,of]=B.it(G._rc_grad("#E9BC4A","#9A6C18","#FFF2B2"));
r=B.add(B.add(og,G.F("M204 168 C234 110 366 110 396 168 C366 118 234 118 204 168Z",G.L,0.18)),G.P("M201 159 C232 100 368 100 399 159 L393 166 C364 112 236 112 207 166Z",of,2.5));
for([x,y] of B.it([[244,128],[272,116],[300,111],[328,116],[356,128]])){rr=((B.eq(x,300))?6.2:4.8);
r=B.add(r,B.add(G.E(x,y,rr,rr,"#F7F3EA",2.0),G.E((x-1.6),(y-1.6),1.6,1.6,"#FFFFFF")));
}
return B.add(B.add(r,G.E(300,111,3.8,3.8,"#2468B4",1.4)),G.E(298.8,109.8,1.2,1.2,"#A6D4FA"));
}
if((B.eq(k,"faixa"))){;[gd,fl]=B.it(G._rc_grad(c,s,d));
r=B.add(B.add(gd,G.F("M198 184 C236 128 364 128 402 184 C364 138 236 138 198 184Z",G.L,0.16)),G.P("M392 150 C414 176 424 214 422 244 L400 236 C400 206 394 180 384 166Z",fl,2.6));
r=B.add(r,G.P("M193 170 C232 110 368 110 407 170 L396 184 C360 129 240 129 204 184Z",fl,2.6));
return B.add(B.add(r,G.T("M206 166 C244 124 356 124 394 166","#E2B654",2.8)),G.T("M216 154 C250 122 350 122 384 154","#FFFFFF",1.3,0.25));
}
if((B.eq(k,"tiara"))){;[og,of]=B.it(G._rc_grad("#E9BC4A","#9A6C18","#FFF2B2"));
return B.add(B.add(B.add(B.add(og,G.F("M206 165 C240 116 360 116 394 165 C360 124 240 124 206 165Z",G.L,0.16)),G.P("M203 157 C238 104 362 104 397 157 L390 164 C356 116 244 116 210 164Z",of,2.5)),G.E(300,122,8.5,8.5,"#1F6A70",2.2)),G.E(297,119,2.5,2.5,"#9AF0EE",0,0.8));
}
if((B.eq(k,"flor"))){r=B.add(B.add(G.E(364,166,14,7,"#5E8A32",2.3),G.E(398,136,12,6,"#5E8A32",2.3)),G.T("M354 166 h20 M390 136 h16","#3C5C1C",1.5,0.6));
for(a of B.it(B.range(0,360,72))){r=B.add(r,(B.add((("<g transform=\"rotate("+B.s(a)+" 382 150)\">")+G.E(382,129,12.5,20,"#F2879B",2.5)),G.T("M382 114 v14","#FFC2CE",2.2,0.65))+"</g>"));
}
return B.add(B.add(r,G.E(382,150,10.5,10.5,"#FFD34E",2.4)),G.E(379,147,3,3,"#FFF8D0",0,0.8));
}
if((B.eq(k,"elmo"))){;[eg,ef]=B.it(G._rc_grad("#C3CBD4","#7C8794","#F4F8FC"));
;[og,of]=B.it(G._rc_grad("#E9BC4A","#9A6C18","#FFF2B2"));
r=B.add(B.add(B.add(eg,og),G.P("M262 96 C262 36 338 36 338 96 L322 100 C318 66 282 66 278 100Z","#B3261E",2.8)),G.T("M278 74 l-6-18 M300 66 v-22 M322 74 l6-18","#7A1410",3.0));
r=B.add(r,B.add(B.add(B.add(G.F("M194 192 C230 156 370 156 406 192 C370 166 230 166 194 192Z",G.L,0.18),G.P("M192 186 C188 100 240 74 300 74 C360 74 412 100 408 186 C372 150 228 150 192 186Z",ef,2.9)),G.T("M232 108 C270 88 330 88 368 108","#FFFFFF",3.2,0.55)),G.P("M194 178 C230 138 370 138 406 178 L406 196 C370 160 230 160 194 196Z",of,2.6)));
for([x,m] of B.it([[196,1],[404,(-1)]])){r=B.add(r,B.add(G.P(("M"+B.s((x-B.mul(6,m)))+" 186 C"+B.s((x-B.mul(4,m)))+" 240 "+B.s(B.add(x,B.mul(4,m)))+" 290 "+B.s(B.add(x,B.mul(22,m)))+" 312 C"+B.s(B.add(x,B.mul(30,m)))+" 290 "+B.s(B.add(x,B.mul(22,m)))+" 250 "+B.s(B.add(x,B.mul(20,m)))+" 184Z"),ef,2.8),G.E(B.add(x,B.mul(10,m)),200,5.5,5.5,of,2.1)));
}
return r;
}
if((B.in_(k,["louros","penacho"]))){r="";
if((B.eq(k,"louros"))){r=B.add(r,G.T("M208 162 C236 90 364 90 392 162","#5E7A2A",5.5));
for([x,y,a] of B.it([[212,148,(-62)],[230,124,(-44)],[256,108,(-24)],[282,100,(-8)],[318,100,8],[344,108,24],[370,124,44],[388,148,62]])){r=B.add(r,(B.add((("<g transform=\"rotate("+B.s(a)+" "+B.s(x)+" "+B.s(y)+")\">")+G.E(x,y,19,9.5,"#8DB544",2.4)),G.T(("M"+B.s((x-12))+" "+B.s(y)+" h22"),"#5E7A2A",2.0))+"</g>"));
}
return r;
}
;[og,of]=B.it(G._rc_grad("#E9BC4A","#9A6C18","#FFF2B2"));
r=B.add(og,G.F("M200 174 C236 134 364 134 400 174 C364 142 236 142 200 174Z",G.L,0.16));
for(a of B.it([(-40),(-24),(-8),8,24,40])){r=B.add(r,(B.add((("<g transform=\"rotate("+B.s(a)+" 300 210)\">")+G.P("M288 110 L285 40 Q300 20 315 40 L312 110Z",(((B.abs(a)>20))?"#B3362A":"#E07B24"),2.6)),G.T("M300 44 V100",G.L,2.0,0.4))+"</g>"));
}
r=B.add(r,G.P("M198 168 C204 92 396 92 402 168 C366 126 234 126 198 168Z",of,2.8));
return B.add(B.add(r,G.E(300,126,10.5,10.5,"#2468B4",2.3)),G.E(297,123,3,3,"#A6D4FA",0,0.8));
}
return "";
}),["k", "cor", "cor2"]);
G._pe_base=B.def((function(cx,lado,pk,top_y,w0){var b,g,l,nx,ny,rx,ry,s,sk,x,y2;;[b,sk,l]=B.it([pk["b"],pk["s"],pk["l"]]);
g=("<g transform=\"translate("+B.s(cx)+" 1040) scale("+B.s(lado)+" 1)\">");
s=B.add(g,G.E(2,53,64,10,"#000",0,0.17));
s=B.add(s,G.P(("M"+B.s((-w0))+" "+B.s(top_y)+" C"+B.s(((-w0)-2))+" 4 -44 18 -47 34 C-49 46 -30 52 0 52 C34 52 50 47 49 32 C47 16 "+B.s((w0+4))+" 4 "+B.s(w0)+" "+B.s(top_y)+"Z"),b,2.8));
s=B.add(s,G.F(("M"+B.s(((-w0)+2))+" "+B.s((top_y+2))+" C"+B.s(((-w0)+1))+" 8 -40 20 -43 34 C-34 26 -24 22 -14 26 C-16 8 -14 -4 -10 "+B.s((top_y+2))+"Z"),sk,0.24));
s=B.add(s,G.F("M-46 36 C-34 46 28 48 47 36 C45 48 24 52 0 52 C-28 52 -44 48 -46 36Z",sk,0.34));
for([x,y2] of B.it([[(-31),48],[(-17),50],[(-1),51],[16,51]])){s=B.add(s,B.add(G.T(("M"+B.s(x)+" 36 L"+B.s((x+1))+" "+B.s(y2)),sk,2.0,0.72),G.T(("M"+B.s(x)+" 44 L"+B.s((x+1))+" "+B.s(y2)),G.L,1.6,0.42)));
}
for([nx,ny,rx,ry] of B.it([[(-38),40,3.2,2.4],[(-24),41,3.5,2.6],[(-9),42,3.8,2.8],[8,42,4.2,3.0],[31,38,7.5,4.2]])){s=B.add(s,G.F(("M"+B.s((nx-rx))+" "+B.s(ny)+" C"+B.s((nx-rx))+" "+B.s((ny-ry))+" "+B.s(B.add(nx,rx))+" "+B.s((ny-ry))+" "+B.s(B.add(nx,rx))+" "+B.s(ny)+" C"+B.s(B.add(nx,rx))+" "+B.s(B.add(ny,B.mul(ry,0.7)))+" "+B.s((nx-rx))+" "+B.s(B.add(ny,B.mul(ry,0.7)))+" "+B.s((nx-rx))+" "+B.s(ny)+"Z"),l,0.68));
}
s=B.add(s,G.P("M-50 46 C-30 62 35 64 52 44 L52 54 C34 72 -30 70 -50 56Z","#5A3118",2.7));
s=B.add(s,G.T("M-46 49 C-26 64 32 66 48 48","#9A6F44",1.5,0.55));
s=B.add(s,G.T("M-39 27 C-12 17 16 17 41 27",G.L,9.5,0.22));
s=B.add(s,B.add(G.T("M-39 24 C-12 14 16 14 41 24","#6B3A1E",9.5),G.T("M17 36 L3 18 L-6 -14","#6B3A1E",6.5)));
s=B.add(s,G.T("M-32 21 C-8 14 14 14 34 21 M14 32 L1 17","#A86A42",2.2,0.6));
s=B.add(s,B.add(G.T(("M"+B.s((-w0))+" "+B.s((top_y+22))+" C-8 "+B.s((top_y+30))+" 10 "+B.s((top_y+30))+" "+B.s(w0)+" "+B.s((top_y+22))),"#6B3A1E",7.5),G.T(("M"+B.s(((-w0)+4))+" "+B.s((top_y+21))+" C-6 "+B.s((top_y+27))+" 8 "+B.s((top_y+27))+" "+B.s((w0-4))+" "+B.s((top_y+21))),"#A86A42",2.0,0.55)));
return (s+"</g>");
}),["cx", "lado", "pk", "top_y", "w0"]);
G.pe_pastor=B.def((function(cx,lado,pk){return G._pe_base(cx,lado,pk,(-20),30);
}),["cx", "lado", "pk"]);
G.pe=B.def((function(cx,lado,pk){return G._pe_base(cx,lado,pk,(-40),21);
}),["cx", "lado", "pk"]);
G.ROUPAS=({...G.mais.BIBLICAS_NOVAS,...G.mais.ATUAIS,["simples"]:"Simples",["hebreu"]:"Hebreia",["manto"]:"Manto",["listrada"]:"Listrada",["vestido"]:"Vestido",["pastor"]:"De pastor",["real"]:"Real",["sacerdote"]:"Sacerdote",["linho"]:"Linho",["grego"]:"Grega",["armadura"]:"Armadura",["social"]:"Terno"});
G.roupas_de=B.def((function(sexo){var nao;nao=((B.eq(sexo,"f"))?["sacerdote","terno_classico"]:["vestido","nupcial","blazer","blusa_saia","vestido_midi","vestido_social"]);
return (()=>{const __r=[];for(const k of B.it(G.ROUPAS)){if(!((!B.in_(k,nao))))continue;__r.push(k);}return __r;})();
}),["sexo"]);
G.TUNICA_M="M252 426 C268 468 286 494 300 498 C314 494 332 468 348 426 C374 432 386 452 388 488 C400 620 408 860 420 1030 C380 1050 330 1042 300 1036 C270 1042 220 1050 180 1030 C192 860 200 620 212 488 C214 452 226 432 252 426Z";
G.TUNICA_F="M254 426 C272 454 286 466 300 468 C314 466 328 454 346 426 C370 432 384 450 382 486 C384 536 372 586 368 634 C396 740 418 900 432 1030 C390 1054 340 1036 300 1042 C256 1052 210 1056 168 1030 C182 900 204 740 232 634 C228 586 216 536 218 486 C216 450 230 432 254 426Z";
G.CINTO_F="M232 622 C270 638 330 638 368 622 L372 660 C330 678 270 678 228 660Z";
G.CINTO_M="M204 628 C260 646 340 646 397 628 L400 672 C340 690 260 690 201 672Z";
G._rc_grad=B.def((function(c,s,d){var gid;G._mc_n=(G._mc_n+1);
gid=("rc"+B.s(G._mc_n));
return [("<linearGradient id=\""+B.s(gid)+"\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\".18\"><stop offset=\"0\" stop-color=\""+B.s(s)+"\"/><stop offset=\".42\" stop-color=\""+B.s(c)+"\"/><stop offset=\".72\" stop-color=\""+B.s(d)+"\"/><stop offset=\"1\" stop-color=\""+B.s(s)+"\"/></linearGradient>"),("url(#"+B.s(gid)+")")];
}),["c", "s", "d"]);
G.manto_costas=B.def((function(sexo,cor){var c,d,fill,gd,s;;[c,s,d]=B.it(B.at(G.PANO,cor));
;[gd,fill]=B.it(G._rc_grad(c,s,d));
if((B.eq(sexo,"f"))){return B.add(B.add(gd,G.P("M254 426 C174 444 128 560 126 700 C124 830 112 930 102 990 C160 1012 440 1012 498 990 C488 930 476 830 474 700 C472 560 426 444 346 426Z",fill,3.0)),G.F("M204 452 C154 530 152 720 136 910 L124 986 L196 1000 C190 820 190 560 226 452Z",s,0.72));
}
return B.add(B.add(gd,G.P("M252 426 C166 446 118 560 116 700 C112 830 100 930 92 990 C150 1012 450 1012 508 990 C500 930 488 830 484 700 C482 560 434 446 348 426Z",fill,3.0)),G.F("M200 450 C150 520 142 720 130 900 L115 988 L190 1000 C185 820 185 560 222 450Z",s,0.72));
}),["sexo", "cor"]);
G.roupa_curta=B.def((function(pk,cor,capa,corpo="medio"){var b,barra,c,cp,cpd,cps,db,fm,ft,gd_m,gd_t,m,s,sb,x;;[c,sb,db]=B.it(B.at(G.PANO,cor));
;[cp,cps,cpd]=B.it(B.at(G.PANO,capa));
b=pk["b"];
barra="#E2B654";
;[gd_m,fm]=B.it(G._rc_grad(cp,cps,cpd));
;[gd_t,ft]=B.it(G._rc_grad(c,sb,db));
s=B.add(B.add(gd_m,gd_t),G.P("M254 426 C184 444 146 540 142 660 C140 760 130 830 120 880 C170 900 430 900 480 880 C470 830 460 760 458 660 C454 540 416 444 346 426Z",fm,3.0));
s=B.add(s,G.F("M210 450 C170 520 168 700 144 878 L200 890 C196 740 196 560 228 450Z",cps,0.72));
if((B.eq(corpo,"medio"))){for([x,m] of B.it([[254,1],[346,(-1)]])){s=B.add(s,G.P(("M"+B.s((x-25))+" 860 C"+B.s((x-28))+" 920 "+B.s((x-18))+" 980 "+B.s((x-20))+" 1040 L"+B.s((x+20))+" 1040 C"+B.s((x+18))+" 980 "+B.s((x+28))+" 920 "+B.s((x+25))+" 860Z"),b,2.8));
s=B.add(s,G.F(("M"+B.s((x-B.mul(25,m)))+" 870 C"+B.s((x-B.mul(27,m)))+" 920 "+B.s((x-B.mul(18,m)))+" 980 "+B.s((x-B.mul(19,m)))+" 1038 L"+B.s((x-B.mul(7,m)))+" 1038 C"+B.s((x-B.mul(10,m)))+" 980 "+B.s((x-B.mul(14,m)))+" 920 "+B.s((x-B.mul(12,m)))+" 870Z"),pk["s"],0.55));
}
}else{s=B.add(s,G.v3.pernas_nuas(pk,corpo,false,860));
}
s=B.add(s,B.add(G.pe(254,1,pk),G.pe(346,(-1),pk)));
s=B.add(s,G.P("M254 426 C272 456 286 472 300 474 C314 472 328 456 346 426 C370 432 384 452 382 490 C384 536 372 586 366 632 C386 720 396 810 408 920 C372 940 336 926 300 932 C264 938 228 942 192 920 C204 810 214 720 234 632 C228 586 216 536 218 490 C216 452 230 432 254 426Z",ft,3.0));
s=B.add(s,G.F("M238 660 C222 740 214 830 208 918 L246 928 C242 830 252 740 264 672Z",sb,0.68));
s=B.add(s,G.T("M282 680 C276 770 284 850 270 922 M328 680 C340 770 334 850 352 918",db,2.8,0.78));
s=B.add(s,B.add(G.T("M198 902 C232 922 268 914 300 912 C332 910 368 922 402 902",G.L,9.5,0.2),G.T("M198 902 C232 922 268 914 300 912 C332 910 368 922 402 902",barra,7.5)));
s=B.add(s,B.add(G.P("M258 430 L300 500 L342 430 C330 450 316 458 300 458 C284 458 270 450 258 430Z","#F1E6CC",2.5),G.T("M258 434 L300 500 L342 434",barra,5.5)));
s=B.add(s,G.F("M230 660 C270 678 330 678 370 660 L370 668 C330 686 270 686 230 668Z",G.L,0.16));
s=B.add(s,B.add(B.add(G.P("M232 626 C270 640 330 640 368 626 L371 662 C330 680 270 680 229 662Z","#6B3A1E",2.6),G.P("M286 632 h28 v36 h-28Z","#D9A93C",2.5)),G.T("M291 636 h18","#FFF4CC",1.5,0.55)));
return s;
}),["pk", "cor", "capa", "corpo"]);
G.roupa=B.def((function(k,sexo,pk,cor,cor2,uid,a=null){var a_,af,ag,b_,barra,base,bordas,c,c2,cinto,d2,db,ddm,dm,fem,fg,fm,fp,fs,ft,fv,g,gd_g,gd_m,gd_p,gd_s,gd_t,gv,gx,gy,i,m,of,og,r,s,s2,sb,t,tun,x,y;a=B.or(a,()=>({...G.BASE,"sexo":sexo,"cor":cor,"cor2":cor2}));
if((B.in_(k,G.roupas.ATUAIS))){return G.roupas.atual(k,a,pk,G.PANO,uid);
}
if((B.in_(k,G.roupas.BIB))){return G.roupas.biblica(k,a,pk,G.PANO,G.pe,uid);
}
fem=(B.eq(sexo,"f"));
if(((B.eq(k,"pastor")) && !B.t(fem))){return G.roupa_curta(pk,cor,cor2,a["corpo"]);
}
if((B.eq(k,"pescador"))){;[c,sb,db]=B.it(B.at(G.PANO,cor));
;[gd_p,fp]=B.it(G._rc_grad(c,sb,db));
r=gd_p;
r=B.add(r,G.v3.pernas_nuas(pk,a["corpo"],false,860));
r=B.add(r,B.add(B.add(G.pe(254,1,pk),G.pe(346,(-1),pk)),G.P((B.t(fem)?G.TUNICA_F:"M252 426 C268 468 286 494 300 498 C314 494 332 468 348 426 C374 432 386 452 388 488 C400 590 404 760 412 900 C372 920 336 906 300 912 C264 918 228 922 188 900 C196 760 200 590 212 488 C214 452 226 432 252 426Z"),fp,3.0)));
r=B.add(r,B.add(G.F("M240 660 C224 740 214 830 208 896 L244 908 C242 830 252 740 264 672Z",sb,0.68),G.T("M282 690 C276 770 284 850 270 902 M328 690 C340 770 334 850 352 896",db,2.8,0.78)));
r=B.add(r,G.T("M244 430 C258 470 278 494 300 497 C322 494 342 470 356 430",B.at(G.PANO,cor2)[0],8.5));
r=B.add(r,G.F("M224 646 C270 666 330 666 376 646 L376 656 C330 676 270 676 224 656Z",G.L,0.16));
r=B.add(r,B.add(B.add(G.P("M224 632 C270 652 330 652 376 632 L378 648 C330 668 270 668 222 648Z","#C9A36A",2.5),G.P("M258 652 l-12 90 12 2 10-90Z","#C9A36A",2.2)),G.P("M276 654 l4 80 10-2-4-78Z","#C9A36A",2.2)));
return B.add(r,G.P("M246 424 L300 500 L354 424 L376 436 C366 520 330 560 300 562 C270 560 234 520 224 436Z",B.at(G.PANO,cor2)[0],2.8));
}
if((B.in_(k,["nobre","viajante","nupcial"]))){base=G.roupa(B.at(({["nobre"]:"manto",["viajante"]:"simples",["nupcial"]:"vestido"}),k),sexo,pk,cor,cor2,(B.str(uid)+"b"),a);
if((B.eq(k,"nobre"))){;[og,of]=B.it(G._rc_grad("#E9BC4A","#A87A20","#FFF4C4"));
base=B.add(base,B.add(B.add(og,G.P("M266 470 L334 470 L346 1022 C316 1032 284 1032 254 1022Z",of,2.8)),G.T("M300 490 V1016",B.at(G.PANO,cor2)[0],9.5)));
for(y of B.it([560,640,720,800,880,960])){base=B.add(base,B.add(G.E(300,y,8.0,8.0,"#F7F3EA",2.2),G.E(298,(y-2),2.2,2.2,"#FFFFFF")));
}
return B.add(B.add(B.add(base,G.P("M230 448 C260 556 340 556 370 448 L364 462 C336 568 264 568 236 462Z",of,2.6)),G.E(300,534,16,16,"#2468B4",2.6)),G.E(295,529,4.5,4.5,"#A6D4FA",0,0.8));
}
if((B.eq(k,"viajante"))){;[c2,s2,d2]=B.it(B.at(G.PANO,cor2));
;[gv,fv]=B.it(G._rc_grad(c2,s2,d2));
base=B.add(base,B.add(B.add(gv,G.P("M232 428 C246 422 256 428 262 444 L392 640 C398 662 388 690 372 700 L226 476 C218 462 222 444 232 428Z",fv,2.9)),G.T("M244 448 L378 660 M228 462 L370 680",s2,3.4,0.75)));
base=B.add(base,G.P("M378 660 C396 700 404 760 396 820 C380 830 366 826 356 814 C366 760 364 710 354 672Z",fv,2.7));
return B.add(B.add(B.add(base,G.P("M352 442 L362 448 L242 672 L232 666Z","#8B5A2B",2.4)),G.P("M176 660 h70 q10 50 -8 90 q-26 16 -54 0 q-18 -40 -8 -90Z","#A56F38",2.8)),G.P("M176 660 h70 l-6 34 q-28 16 -58 0Z","#8B5A2B",2.5));
}
for(x of B.it(B.range(196,420,28))){base=B.add(base,B.add(G.E(x,1002,7.5,7.5,"#FFE08A",2.1),G.E((x-2),1000,2,2,"#FFFFFF",0,0.6)));
}
base=B.add(base,G.T("M230 440 C256 540 344 540 370 440","#E9BC4A",6.0));
for(i of B.it(B.range(9))){t=(i/8);
x=B.add(B.add(B.mul(Math.pow((1-t),2),230),B.mul(B.mul(B.mul(2,(1-t)),t),300)),B.mul(B.mul(t,t),370));
y=B.add(B.add(B.mul(Math.pow((1-t),2),440),B.mul(B.mul(B.mul(2,(1-t)),t),590)),B.mul(B.mul(t,t),440));
base=B.add(base,B.add(G.E(x,(y+12),7.2,7.2,"#E9BC4A",2.1),G.E((x-2),(y+10),2,2,"#FFF8D0",0,0.65)));
}
for(x of B.it([262,300,338])){base=B.add(base,B.add(G.P(("M"+B.s(x)+" 700 l13 18 -13 18 -13 -18Z"),"#E9BC4A",2.2),G.P(("M"+B.s(x)+" 860 l13 18 -13 18 -13 -18Z"),"#E9BC4A",2.2)));
}
return base;
}
;[c,sb,db]=B.it(B.at(G.PANO,cor));
;[c2,s2,d2]=B.it(B.at(G.PANO,cor2));
barra=B.M.get(({["hebreu"]:"#C9A04A",["vestido"]:"#E9C35A"}),k,"#E2B654");
tun=(B.t(fem)?G.TUNICA_F:G.TUNICA_M);
;[gd_t,ft]=B.it(G._rc_grad(c,sb,db));
s=gd_t;
if((B.in_(k,["hebreu","vestido","real"]))){s=B.add(s,G.manto_costas(sexo,cor2));
}
if(B.t(fem)){s=B.add(s,B.add(G.pe(248,1,pk),G.pe(352,(-1),pk)));
}else{s=B.add(s,B.add(G.pe_pastor(240,1,pk),G.pe_pastor(360,(-1),pk)));
}
s=B.add(s,G.P(tun,ft,3.0));
if(B.t(fem)){s=B.add(s,G.F("M236 660 C212 770 196 900 186 1028 L232 1038 C228 890 244 760 262 672Z",sb,0.68));
s=B.add(s,G.T("M278 680 C270 800 276 920 262 1032 M326 680 C338 800 332 930 350 1028 M300 700 C304 830 298 940 304 1026",db,2.8,0.78));
s=B.add(s,B.add(G.T("M174 1010 C214 1032 258 1026 300 1022 C342 1018 384 1032 426 1010",G.L,9.5,0.18),G.T("M174 1010 C214 1032 258 1026 300 1022 C342 1018 384 1032 426 1010",barra,7.5)));
}else{s=B.add(s,G.F("M222 456 C205 650 195 880 190 1028 L232 1036 C228 850 232 650 248 480Z",sb,0.68));
s=B.add(s,G.T("M268 690 C255 800 266 920 252 1030 M336 690 C348 820 332 930 350 1032 M300 720 C306 840 296 950 302 1025",db,2.8,0.78));
s=B.add(s,B.add(G.T("M184 1012 C220 1030 270 1020 300 1018 C330 1020 380 1030 416 1012",G.L,9,0.18),G.T("M184 1012 C220 1030 270 1020 300 1018 C330 1020 380 1030 416 1012",barra,7.2)));
}
s=(s+("<clipPath id=\"t"+B.s(uid)+"\"><path d=\""+B.s(tun)+"\"/></clipPath>"));
if((B.eq(k,"listrada"))){g="";
for([i,[a_,b_]] of B.it(B.enumerate([[240,196],[268,240],[332,360],[360,404]]))){g=B.add(g,B.add(G.T(("M"+B.s(B.add(a_,(((a_<300))?8:(-8))))+" 440 C"+B.s(a_)+" 640 "+B.s((B.add(a_,b_)/2))+" 850 "+B.s(b_)+" 1050"),c2,16,0.92),G.T(("M"+B.s(B.add(a_,(((a_<300))?8:(-8))))+" 440 C"+B.s(a_)+" 640 "+B.s((B.add(a_,b_)/2))+" 850 "+B.s(b_)+" 1050"),"#E2B654",4.0)));
}
s=B.add(s,(("<g clip-path=\"url(#t"+B.s(uid)+")\">"+B.s(g)+"</g>")+G.T(tun,G.L,3.0)));
}
s=B.add(s,(!B.t(fem)?G.T("M244 430 C258 470 278 494 300 497 C322 494 342 470 356 430",barra,7.0):G.T("M244 430 C260 456 280 468 300 470 C320 468 340 456 356 430",barra,7.5)));
cinto=B.def((function(base,fio,cauda=true){var r;if(B.t(fem)){r=B.add(B.add(B.add(G.F("M228 656 C270 674 330 674 372 656 L372 664 C330 682 270 682 228 664Z",G.L,0.16),G.P(G.CINTO_F,base,2.6)),G.T("M232 642 C270 658 330 658 368 642",fio,3.8)),G.T("M234 628 C270 644 330 644 366 628","#FFFFFF",1.4,0.22));
if(B.t(cauda)){r=B.add(r,B.add(G.P("M320 668 C326 712 332 748 342 780 L366 772 C356 740 348 704 344 666Z",base,2.6),G.T("M340 772 L364 764",fio,4.5)));
}
}else{r=B.add(B.add(B.add(G.F("M201 668 C260 686 340 686 399 668 L399 676 C340 694 260 694 201 676Z",G.L,0.16),G.P(G.CINTO_M,base,2.6)),G.T("M205 650 C260 668 340 668 397 650",fio,3.8)),G.T("M208 634 C260 652 340 652 394 634","#FFFFFF",1.4,0.22));
if(B.t(cauda)){r=B.add(r,B.add(G.P("M258 672 C250 730 246 770 240 806 L268 810 C274 766 278 720 280 678Z",base,2.6),G.T("M241 796 L268 800",fio,5.0)));
}
}
return r;
}),["base", "fio", "cauda"]);
bordas=G.T("M240 434 C214 600 184 860 176 994 M360 434 C386 600 416 860 424 994","#D9B25A",6.5);
if((B.eq(k,"hebreu"))){s=B.add(s,B.add(cinto("#6B3A1E","#C9A04A"),bordas));
}else{if((B.eq(k,"vestido"))){s=B.add(s,cinto("#D9A93C","#8A2A2A"));
}else{if((B.eq(k,"simples"))){s=B.add(s,cinto("#6B3A1E","#8A5A30",false));
}else{if((B.eq(k,"listrada"))){s=B.add(s,cinto("#6B3A1E",c2));
}else{if((B.eq(k,"manto"))){;[gd_m,fm]=B.it(G._rc_grad(c2,s2,d2));
s=B.add(s,gd_m);
for([dm,ddm] of B.it([["M248 428 C184 446 156 520 152 640 C150 780 136 900 126 996 C168 1012 214 1010 238 996 C236 860 244 700 252 560 C250 510 254 460 248 428Z","M196 520 C184 660 180 820 168 980"],["M352 428 C416 446 444 520 448 640 C450 780 464 900 474 996 C432 1012 386 1010 362 996 C364 860 356 700 348 560 C350 510 346 460 352 428Z","M404 520 C416 660 420 820 432 980"]])){s=B.add(s,B.add(G.P(dm,fm,3.0),G.T(ddm,s2,5.8,0.75)));
}
s=B.add(s,G.T("M244 432 C250 466 254 510 254 560 C246 700 238 860 240 994 M356 432 C350 466 346 510 346 560 C354 700 362 860 360 994","#E2B654",5.8));
s=B.add(s,B.add(B.add(B.add(B.add(B.add(G.T("M242 500 C270 530 330 530 358 500",G.L,9,0.22),G.T("M242 500 C270 530 330 530 358 500","#D9A93C",5.8)),G.E(244,500,12,12,"#E9BC4A",2.6)),G.E(241,497,3.5,3.5,"#FFF8D0",0,0.7)),G.E(356,500,12,12,"#E9BC4A",2.6)),G.E(353,497,3.5,3.5,"#FFF8D0",0,0.7)));
}else{if((B.eq(k,"real"))){;[og,of]=B.it(G._rc_grad("#E9BC4A","#A87A20","#FFF4C4"));
s=B.add(s,B.add(B.add(og,G.P("M272 480 L328 480 L338 1022 C312 1030 288 1030 262 1022Z",of,2.6)),G.T("M300 500 V1016",c,4.5)));
for(y of B.it([720,800,880,960])){s=B.add(s,B.add(G.E(300,y,7.5,10.5,"#B3202A",2.2),G.E(297,(y-3),2.2,2.8,"#F6A6A6",0,0.7)));
}
s=B.add(s,B.add(B.add(cinto("#E9BC4A","#B3202A",false),G.E(300,652,12,12,"#2468B4",2.5)),G.E(296,648,3.5,3.5,"#A6D4FA",0,0.8)));
s=B.add(s,G.F("M244 432 C256 502 276 544 300 550 C324 544 344 502 356 432 L412 454 C396 546 352 598 300 604 C248 598 204 546 188 454Z",G.L,0.14));
s=B.add(s,G.P("M244 426 C256 496 276 538 300 544 C324 538 344 496 356 426 L412 448 C396 540 352 592 300 598 C248 592 204 540 188 448Z","#F7F3EA",2.7));
for([x,y] of B.it([[204,462],[226,516],[256,554],[300,570],[344,554],[374,516],[396,462]])){s=B.add(s,G.F(("M"+B.s(x)+" "+B.s((y-9))+" C"+B.s((x+6))+" "+B.s(y)+" "+B.s((x+6))+" "+B.s((y+8))+" "+B.s(x)+" "+B.s((y+8))+" C"+B.s((x-6))+" "+B.s((y+8))+" "+B.s((x-6))+" "+B.s(y)+" "+B.s(x)+" "+B.s((y-9))+"Z"),"#2A1A14"));
}
}else{if((B.eq(k,"sacerdote"))){s=B.add(s,B.add(G.P("M236 462 L262 476 L256 1026 L224 1030Z",c2,2.6),G.P("M364 462 L338 476 L344 1026 L376 1030Z",c2,2.6)));
s=B.add(s,cinto(c2,"#E2B654",false));
;[og,of]=B.it(G._rc_grad("#E9BC4A","#A87A20","#FFF4C4"));
s=B.add(s,og);
s=B.add(s,B.add(B.add(G.T("M262 520 L236 440 M338 520 L364 440","#E2B654",5.0),G.F("M250 522 h100 v108 c-30 8-70 8-100 0Z",G.L,0.18)),G.P("M250 516 h100 v108 c-30 8 -70 8 -100 0Z",of,2.8)));
for([i,g] of B.it(B.enumerate(["#C0392B","#1E9E5A","#2468B4","#7D3C98","#E08E0B","#0E8F7E","#D6453D","#3498DB","#27AE60","#8E44AD","#D4AC0D","#16A085"]))){gx=(262+B.mul(B.mod(i,3),28));
gy=(528+B.mul(Math.floor(i/3),23));
s=B.add(s,(("<rect x=\""+B.s(gx)+"\" y=\""+B.s(gy)+"\" width=\"20\" height=\"16\" rx=\"4.5\" fill=\""+B.s(g)+"\" stroke=\""+B.s(G.L)+"\" stroke-width=\"2.0\"/>")+G.T(("M"+B.s((gx+4))+" "+B.s((gy+3))+" h9"),"#FFFFFF",1.4,0.55)));
}
for([x,y] of B.it([[196,1022],[232,1032],[268,1026],[300,1022],[332,1026],[368,1032],[404,1022]])){s=B.add(s,B.add(G.E(x,y,8.5,9.5,"#E9BC4A",2.3),G.E((x-2.5),(y-3),2.2,2.2,"#FFFFFF",0,0.6)));
}
}else{if((B.eq(k,"linho"))){s=B.add(s,B.add(B.add(G.P("M250 646 C280 656 320 656 350 646 L366 930 C326 948 274 948 234 930Z",c2,2.8),G.T("M240 898 C274 914 326 914 360 898","#E2B654",6.5)),G.T("M278 690 L270 880 M322 690 L330 880",s2,2.8,0.75)));
s=B.add(s,cinto(c2,"#E2B654"));
}else{if((B.eq(k,"grego"))){;[gd_g,fg]=B.it(G._rc_grad(c2,s2,d2));
s=B.add(s,gd_g);
dm="M356 426 C398 446 412 480 400 516 C360 600 280 650 246 690 C228 800 214 920 204 1010 L262 1024 C270 900 300 780 360 710 C380 790 372 920 386 1024 L424 1012 C408 880 382 740 366 640 C380 560 374 480 344 462Z";
s=B.add(s,B.add(B.add(B.add(cinto("#E2B654","#8A2A2A",false),G.P(dm,fg,3.0)),G.T("M384 520 C340 610 270 650 250 720 M352 700 C340 820 330 920 326 1010",s2,4.2,0.75)),G.T("M208 996 C226 1006 244 1012 260 1010 M388 1010 C400 1008 412 1002 422 996","#E2B654",8.5)));
s=B.add(s,B.add(G.E(376,446,15,15,"#E9BC4A",2.6),G.E(372,442,4,4,"#FFF8D0",0,0.7)));
}else{if((B.eq(k,"armadura"))){;[ag,af]=B.it(G._rc_grad("#C3CBD4","#8894A2","#EFF4F9"));
s=B.add(s,ag);
s=B.add(s,G.P("M248 428 C266 456 284 470 300 472 C316 470 334 456 352 428 C374 436 386 460 390 500 C372 560 374 610 372 640 C330 668 270 668 228 640 C226 610 228 560 210 500 C214 460 226 436 248 428Z",af,3.0));
s=B.add(s,B.add(G.F("M228 470 L246 482 C244 560 240 610 236 640 L228 636 C230 590 226 540 214 500Z","#7C8794",0.55),G.T("M250 520 C272 544 290 530 300 514 C310 530 328 544 350 520 M256 580 C280 598 320 598 344 580 M300 520 V640","#6E7987",2.8)));
for(x of B.it([228,260,292,324,356])){s=B.add(s,B.add(B.add(G.P(("M"+B.s(x)+" 648 h28 l6 92 c-12 16 -28 16 -38 0Z"),"#8A2F1E",2.6),G.E((x+15),718,6,6,"#E9BC4A",2.1)),G.E((x+13),716,1.8,1.8,"#FFF8D0",0,0.7)));
}
s=B.add(s,B.add(B.add(cinto("#6B3A1E","#E9BC4A",false),G.E(300,500,17,17,"#E9BC4A",2.6)),G.E(295,495,5,5,"#FFF8D0",0,0.75)));
}else{if((B.eq(k,"social"))){;[gd_s,fs]=B.it(G._rc_grad(c2,s2,d2));
s=B.add(s,gd_s);
s=B.add(s,G.P("M252 426 C268 468 286 494 300 498 C314 494 332 468 348 426 C374 432 386 452 388 492 C398 560 394 650 398 740 C340 756 260 756 202 740 C206 650 202 560 212 492 C214 452 226 432 252 426Z",fs,3.0));
s=B.add(s,B.add(G.P("M250 446 L300 590 L350 446 C330 462 316 468 300 468 C284 468 270 462 250 446Z","#F7F5F0",2.5),G.P("M290 470 h20 l12 96 -22 30 -22-30Z",c,2.4)));
s=B.add(s,B.add(B.add(B.add(B.add(B.add(G.T("M248 448 L226 530 L254 540 L300 598 L346 540 L374 530 L352 448",G.L,2.8),G.E(300,646,6,6,"#201410",2.1)),G.E(298,644,1.6,1.6,"#FFFFFF",0,0.5)),G.E(300,690,6,6,"#201410",2.1)),G.E(298,688,1.6,1.6,"#FFFFFF",0,0.5)),G.T("M230 690 h44 M326 690 h44",s2,3.4)));
}else{if((B.eq(k,"pastor"))){s=B.add(s,cinto("#6B4423","#C9A04A"));
for(m of B.it(["M232 428 C210 470 206 540 214 600 L212 720 q10 18 22 0 q12 18 22 0 q10 14 20-2 C262 620 262 520 250 446Z","M368 428 C390 470 394 540 386 600 L388 720 q-10 18-22 0 q-12 18-22 0 q-10 14-20-2 C338 620 338 520 350 446Z"])){s=B.add(s,G.P(m,"#EDE3CC",2.8));
}
for([x,y] of B.it([[230,500],[240,570],[232,650],[252,690],[370,500],[360,570],[368,650],[348,690]])){s=B.add(s,G.T(("M"+B.s((x-8))+" "+B.s(y)+" q8-9 16 0"),"#B7A88A",2.4));
}
}
}
}
}
}
}
}
}
}
}
}
}
return s;
}),["k", "sexo", "pk", "cor", "cor2", "uid", "a"]);
G.EXTRAS=({["nada"]:"Nada",["capa"]:"Capa",["xale"]:"Xale",["estola"]:"Estola pastoral",["lenco_pescoco"]:"Lenço no pescoço",["colar"]:"Colar",["perolas"]:"Pérolas",["medalhao"]:"Medalhão",["cinto"]:"Cinto de ouro",["bolsa"]:"Bolsa",["mochila"]:"Mochila"});
G.extra_atras=B.def((function(k,cor2){var c,d,fl,gd,s;;[c,s,d]=B.it(B.at(G.PANO,cor2));
if((B.eq(k,"capa"))){;[gd,fl]=B.it(G._rc_grad(c,s,d));
return B.add(B.add(B.add(gd,G.P("M250 426 C150 448 96 600 90 740 C86 850 70 940 56 1000 C140 1030 460 1030 544 1000 C530 940 514 850 510 740 C504 600 450 448 350 426Z",fl,3.0)),G.F("M180 500 C130 640 130 840 84 996 L160 1008 C170 820 170 620 200 500Z",s,0.72)),G.F("M420 500 C470 640 470 840 516 996 L440 1008 C430 820 430 620 400 500Z",s,0.72));
}
if((B.eq(k,"mochila"))){;[gd,fl]=B.it(G._rc_grad(s,G._tom(s,(-0.25)),c));
return B.add(B.add(gd,G.P("M192 436 C164 460 156 540 162 630 C180 642 420 642 438 630 C444 540 436 460 408 436Z",fl,3.0)),G.F("M172 470 C166 530 166 590 172 626 L202 632 L202 464Z",c,0.68));
}
return "";
}),["k", "cor2"]);
G.extra=B.def((function(k,sexo,cor2){var X,c,d,fl,gd,i,lf,lg,m,of,og,r,s,t,x,y,yc;;[c,s,d]=B.it(B.at(G.PANO,cor2));
yc=((B.eq(sexo,"f"))?622:628);
if((B.eq(k,"capa"))){;[og,of]=B.it(G._rc_grad("#E9BC4A","#9A6C18","#FFF2B2"));
return B.add(B.add(B.add(B.add(B.add(B.add(og,G.T("M236 444 C270 480 330 480 364 444",G.L,8,0.22)),G.P("M234 438 C270 474 330 474 366 438 L362 446 C328 482 272 482 238 446Z",of,2.2)),G.E(234,440,13,13,of,2.5)),G.E(230,436,3.5,3.5,"#FFF8D0",0,0.8)),G.E(366,440,13,13,of,2.5)),G.E(362,436,3.5,3.5,"#FFF8D0",0,0.8));
}
if((B.eq(k,"xale"))){;[gd,fl]=B.it(G._rc_grad("#F1EAD8","#D1C4A8","#FFFDF8"));
r=B.add(gd,G.F("M246 432 C262 466 282 484 300 484 C318 484 338 466 354 432 L432 468 C404 536 354 586 300 610 C246 586 196 536 168 468Z",G.L,0.14));
r=B.add(r,G.P("M246 426 C262 460 282 478 300 478 C318 478 338 460 354 426 L432 462 C404 530 354 580 300 604 C246 580 196 530 168 462Z",fl,2.9));
r=B.add(r,B.add(G.T("M180 468 C214 522 256 560 300 578 C344 560 386 522 420 468","#2F5FA8",6.0),G.T("M196 456 C228 500 264 530 300 546 C336 530 372 500 404 456","#2F5FA8",2.5)));
for([x,y] of B.it([[196,510],[230,552],[264,582],[300,604],[336,582],[370,552],[404,510]])){r=B.add(r,G.T(("M"+B.s(x)+" "+B.s(y)+" v18"),"#C6BA9E",4.0));
}
return r;
}
if((B.eq(k,"estola"))){;[gd,fl]=B.it(G._rc_grad(c,s,d));
r=B.add(B.add(gd,G.F("M246 432 C250 496 250 616 242 752 L278 762 C284 616 282 496 272 446Z",G.L,0.14)),G.F("M354 432 C350 496 350 616 358 752 L322 762 C316 616 318 496 328 446Z",G.L,0.14));
r=B.add(r,B.add(G.P("M246 426 C250 490 250 610 242 746 L278 756 C284 610 282 490 272 440Z",fl,2.7),G.P("M354 426 C350 490 350 610 358 746 L322 756 C316 610 318 490 328 440Z",fl,2.7)));
r=B.add(r,B.add(B.add(G.T("M246 720 l28 6 M326 726 l28 -6","#E9BC4A",6.5),G.T("M262 560 v24 M254 570 h16 M338 560 v24 M330 570 h16","#E9BC4A",4.0)),G.T("M262 562 v20 M338 562 v20","#FFF4C4",1.4,0.6)));
for(x of B.it([248,260,272,328,340,352])){r=B.add(r,G.T(("M"+B.s(x)+" 746 v14"),"#D9A93C",3.0));
}
return r;
}
if((B.eq(k,"lenco_pescoco"))){;[gd,fl]=B.it(G._rc_grad(c,s,d));
r=B.add(B.add(gd,G.F("M254 435 C272 467 328 467 346 435 L358 469 C332 503 268 503 242 469Z",G.L,0.14)),G.P("M254 430 C272 462 328 462 346 430 L358 464 C332 498 268 498 242 464Z",fl,2.7));
r=B.add(r,B.add(B.add(G.P("M282 472 L264 544 L290 548 L300 482 L310 548 L336 544 L318 472Z",fl,2.5),G.E(300,474,10.5,9.5,s,2.3)),G.E(297,471,3,2.5,d,0,0.5)));
return r;
}
if((B.eq(k,"colar"))){;[og,of]=B.it(G._rc_grad("#E9BC4A","#9A6C18","#FFF2B2"));
return B.add(B.add(B.add(B.add(B.add(B.add(og,G.T("M244 452 C262 544 338 544 356 452",G.L,7,0.22)),G.T("M244 448 C262 540 338 540 356 448",G.L,6.5)),G.T("M244 448 C262 540 338 540 356 448","#E9BC4A",3.6)),G.E(300,522,17.5,17.5,of,2.5)),G.E(300,522,8.5,8.5,"#B3202A",2.1)),G.E(296,518,2.8,2.8,"#FFFFFF",0,0.85));
}
if((B.eq(k,"perolas"))){r="";
for(i of B.it(B.range(13))){t=(i/12);
x=B.add(B.add(B.mul(Math.pow((1-t),2),240),B.mul(B.mul(B.mul(2,(1-t)),t),300)),B.mul(B.mul(t,t),360));
y=B.add(B.add(B.mul(Math.pow((1-t),2),446),B.mul(B.mul(B.mul(2,(1-t)),t),586)),B.mul(B.mul(t,t),446));
r=B.add(r,B.add(G.E(x,y,7.6,7.6,"#F7F3EA",2.2),G.E((x-2.2),(y-2.2),2.2,2.2,"#FFFFFF")));
}
return r;
}
if((B.eq(k,"medalhao"))){;[og,of]=B.it(G._rc_grad("#E9BC4A","#9A6C18","#FFF2B2"));
return B.add(B.add(B.add(B.add(B.add(B.add(og,G.T("M242 446 L300 538 L358 446",G.L,5.5)),G.T("M242 446 L300 538 L358 446","#8A5A2B",3.0)),G.E(300,556,26,26,of,2.7)),G.E(300,556,21,21,"none",1.2,0.45)),G.T("M300 540 v32 M286 550 h28","#6B3A1E",4.2)),G.T("M298 542 v28 M288 549 h20","#FFF4C4",1.2,0.45));
}
if((B.eq(k,"cinto"))){;[og,of]=B.it(G._rc_grad("#E9BC4A","#9A6C18","#FFF2B2"));
return B.add(B.add(B.add(B.add(B.add(B.add(og,G.F(("M226 "+B.s((yc+24))+" C262 "+B.s((yc+40))+" 338 "+B.s((yc+40))+" 374 "+B.s((yc+24))+" L374 "+B.s((yc+32))+" C338 "+B.s((yc+48))+" 262 "+B.s((yc+48))+" 226 "+B.s((yc+32))+"Z"),G.L,0.16)),G.P(((B.eq(sexo,"f"))?G.CINTO_F:G.CINTO_M),of,2.7)),G.T(("M222 "+B.s((yc+20))+" C260 "+B.s((yc+36))+" 340 "+B.s((yc+36))+" 378 "+B.s((yc+20))),"#A87A26",3.2)),G.E(300,(yc+30),20,20,of,2.6)),G.E(300,(yc+30),8.5,8.5,"#2468B4",2.1)),G.E(296,(yc+26),2.6,2.6,"#A6D4FA",0,0.85));
}
if((B.eq(k,"bolsa"))){;[lg,lf]=B.it(G._rc_grad("#A56F38","#6E4420","#CC9258"));
r=B.add(B.add(B.add(lg,G.F("M350 444 C308 524 260 604 214 672 L222 678 C268 610 316 530 358 450Z",G.L,0.16)),G.P("M348 436 L360 443 L222 674 L210 666Z","#8B5A2B",2.6)),G.T("M350 442 L218 666","#C4904F",1.4,0.55));
r=B.add(r,B.add(B.add(G.P("M176 664 C192 650 242 656 250 674 C256 716 244 748 214 752 C180 754 164 718 176 664Z",lf,2.8),G.F("M176 672 C192 658 242 664 250 682 C244 712 222 720 208 718 C188 716 176 700 176 672Z",G.L,0.16)),G.P("M176 664 C192 650 242 656 250 674 C244 704 222 712 208 710 C188 708 176 692 176 664Z","#8B5A2B",2.6)));
return B.add(B.add(r,G.E(212,702,6.5,6.5,"#E9BC4A",2.2)),G.E(210,700,2,2,"#FFF8D0",0,0.75));
}
if((B.eq(k,"mochila"))){;[gd,fl]=B.it(G._rc_grad(c,s,d));
r=gd;
for(m of B.it([(-1),1])){X=((x)=>(300+B.mul(m,x)));
r=B.add(r,G.P(("M"+B.s(X(58))+" 434 L"+B.s(X(72))+" 434 C"+B.s(X(74))+" 500 "+B.s(X(68))+" 560 "+B.s(X(90))+" 614 L"+B.s(X(74))+" 618 C"+B.s(X(54))+" 560 "+B.s(X(60))+" 500 "+B.s(X(58))+" 434Z"),fl,2.6));
r=B.add(r,G.P(("M"+B.s(X(54))+" 526 h"+B.s(B.mul(m,24))+" v16 h"+B.s(B.mul((-m),24))+"Z"),"#E9BC4A",2.2));
}
return B.add(B.add(B.add(r,G.P("M232 576 H368 V585 H232Z","#5A3A20",2.2)),G.P("M290 572 h20 v16 h-20Z","#2A2A30",2.3)),G.T("M294 576 h12","#7A8490",1.4,0.7));
}
return "";
}),["k", "sexo", "cor2"]);
G._pulseira_local=B.def((function(k){if(!B.t(k)){return "";
}
if((B.eq(k,"couro"))){return B.add(B.add(B.add(B.add(G.T("M-21 10 C-8 16 8 16 21 10",G.L,10.5),G.T("M-21 10 C-8 16 8 16 21 10","#7A4A22",6.5)),G.T("M-16 8 C-5 12 5 12 16 8","#B87A44",1.8,0.6)),G.E(0,13.5,3.6,3.6,"#E9BC4A",1.8)),G.E((-1),12.5,1.2,1.2,"#FFF8D0"));
}
if((B.eq(k,"relogio"))){return B.add(B.add(B.add(B.add(B.add(G.T("M-21 10 C-8 16 8 16 21 10",G.L,10.0),G.T("M-21 10 C-8 16 8 16 21 10","#3A2416",6.0)),G.E(0,12,10.5,10.5,"#D5DCE3",2.5)),G.E(0,12,6.8,6.8,"#FFF8EE",1.3)),G.T("M0 12 v-4.5 M0 12 l3.5 2",G.L,1.8)),G.T("M-4 8 L-1 11","#FFFFFF",1.5,0.75));
}
return B.add(B.add(G.T("M-21 10 C-8 16 8 16 21 10",G.L,9.5),G.T("M-21 10 C-8 16 8 16 21 10","#E9BC4A",5.5)),G.T("M-14 8 C-5 12 5 12 14 8","#FFF4CC",2.0,0.82));
}),["k"]);
G._pulseira_pos=B.def((function(k,x,y,ang=0){if(!B.t(k)){return "";
}
return ("<g transform=\"translate("+B.f(x,".1f")+" "+B.f(y,".1f")+") rotate("+B.f(ang,".1f")+")\">"+B.s(G._pulseira_local(k))+"</g>");
}),["k", "x", "y", "ang"]);
G.aceno=B.def((function(pk,c,sombra,punho,esc,g=0,curta=false){var b,d,nx,ny,s,sk;;[b,sk]=B.it([pk["b"],pk["s"]]);
if(B.t(curta)){s=G.engrossar("M62 562 C64 600 72 640 84 668 C92 690 114 692 140 672 C180 640 222 590 246 540 L234 434 C206 462 164 544 128 628 C118 606 110 580 104 552Z",b,B.mul(g,0.6),3.0);
if((B.eq(curta,"justa"))){s=B.add(B.add(B.add(B.add(G.engrossar("M62 562 C64 600 72 640 84 668 C92 690 114 692 140 672 C180 640 222 590 246 540 L234 434 C206 462 164 544 128 628 C118 606 110 580 104 552Z",c,B.mul(g,0.6),3.0),G.F("M92 678 C130 668 190 620 232 552 C214 618 170 668 118 686Z",B.or(sombra,()=>c))),G.T("M64 573 L106 563",G.L,12.5)),G.T("M66 572 L104 564",punho,7.5)),G.T("M72 568 L98 562","#FFFFFF",1.6,0.22));
}else{s=B.add(s,G.F("M92 678 C130 668 190 620 232 552 C214 618 170 668 118 686Z",sk,0.55));
s=B.add(s,G.engrossar("M234 434 C210 448 184 494 166 538 L212 574 C224 554 236 532 242 512Z",c,g,3.0));
s=B.add(s,B.add(G.T("M168 537 L211 571",G.L,2.6,0.45),G.T("M164 544 L207 578",sk,4.5,0.5)));
}
}else{s=G.engrossar("M234 434 C194 452 134 556 82 628 C66 658 82 694 116 688 C160 672 210 620 244 540Z",c,g,3.0);
if(B.t(sombra)){s=B.add(s,G.F("M92 678 C130 668 190 620 232 552 C214 618 170 668 118 686Z",sombra));
}
s=B.add(s,B.add(G.engrossar("M86 652 C74 622 64 590 62 562 L104 552 C110 584 120 612 134 634Z",b,B.mul(g,0.35),3.0),G.T("M84 656 L136 634",punho,(8+B.mul(g,0.5)))));
}
g=("<g transform=\"translate(83 560) rotate(-13) scale("+B.s(esc)+")\">");
g=B.add(g,G.P("M-22 6 C-30 -12 -35 -28 -35 -43 C-39 -55 -47 -68 -49 -80 C-52 -93 -36 -98 -31 -86 C-28 -76 -24 -66 -20 -58 C-22 -73 -26 -90 -27 -102 C-29 -117 -11 -119 -9 -105 C-8 -91 -6 -75 -4 -62 C-4 -78 -4 -96 -3 -110 C-2 -126 17 -126 17 -110 C17 -94 15 -77 14 -61 C17 -74 20 -89 24 -99 C29 -113 45 -108 41 -93 C38 -79 34 -63 33 -49 C33 -43 33 -38 35 -34 C41 -42 47 -53 57 -60 C69 -68 79 -55 70 -46 C61 -36 54 -18 41 -7 C34 0 27 3 22 6 Z",b,2.8));
g=B.add(g,G.F("M-33 -42 C-28 -20 -20 -6 -12 4 L-21 4 C-29 -12 -34 -28 -33 -42Z",sk,0.52));
g=B.add(g,G.F("M-6 -42 C8 -40 20 -30 22 -14 C14 -24 4 -30 -6 -32Z",pk["l"],0.28));
g=B.add(g,B.add(B.add(G.T("M26 -46 C12 -36 8 -20 12 -6",sk,2.4),G.T("M-27 -46 C-12 -38 6 -38 18 -46",sk,2.4)),G.T("M-22 -32 C-10 -26 2 -26 10 -30",sk,2.0,0.75)));
for(d of B.it(["M-18 -60 L-19 -56","M-3 -64 L-3 -58","M14 -63 L13 -57"])){g=B.add(g,G.T(d,sk,2.1));
}
for([nx,ny] of B.it([[(-40),(-85)],[(-19),(-106)],[7,(-114)],[34,(-98)],[63,(-54)]])){g=B.add(g,G.E(nx,ny,2.3,3.2,pk["l"],0,0.55));
}
g=B.add(g,G.T("M-19 6 L19 6",b,5.0));
return (B.add(s,g)+"</g>");
}),["pk", "c", "sombra", "punho", "esc", "g", "curta"]);
G.espelho=B.def((function(x){return ("<g transform=\"translate(600 0) scale(-1 1)\">"+B.s(x)+"</g>");
}),["x"]);
G.ITENS=({["nada"]:"Mão livre",["cajado"]:"Cajado",["espada"]:"Espada",["pergaminho"]:"Pergaminho",["tabuas"]:"Tábuas",["harpa"]:"Harpa",["lamparina"]:"Lamparina",["shofar"]:"Shofar",["cesta"]:"Cesta de pão",["bengala"]:"Bengala",...G.mais.ITENS_NOVOS});
G.POSE=({["cajado"]:"haste",["espada"]:"haste",["bengala"]:"haste",["pergaminho"]:"abraco",["tabuas"]:"abraco",["harpa"]:"abraco",["lamparina"]:"palma",["shofar"]:"palma",["cesta"]:"palma",["nada"]:"palma",...G.mais.POSE_NOVA});
G.item_cajado=B.def((function(){var cj;cj="M488 1080 L488 190 C488 135 532 118 558 142 C581 165 573 205 545 205";
return B.add(B.add(B.add(G.T(cj,G.L,25.5),G.T(B.M.replace(cj,"1080","1078"),"#8A5A2B",19.5)),G.T("M482 1060 L482 192 C483 145 523 128 548 144","#C4904F",4.2)),G.T("M494 1060 L494 198 C494 166 516 146 536 148","#5A3414",3.2,0.45));
}),[]);
G.item_espada=B.def((function(){var af,ag,of,og,s;;[ag,af]=B.it(G._rc_grad("#D5DCE3","#8B96A3","#F8FBFF"));
;[og,of]=B.it(G._rc_grad("#E9BC4A","#9C6D1A","#FFF4C4"));
s=B.add(B.add(B.add(B.add(B.add(ag,og),G.P("M470 510 L472 270 L489 228 L506 270 L508 510Z",af,2.9)),G.F("M489 236 L503 272 L505 506 L489 506Z","#8894A2",0.65)),G.T("M489 276 V496","#5E6874",3.0)),G.T("M477 278 V496","#FFFFFF",1.6,0.45));
s=B.add(s,B.add(G.P("M479 512 h20 v128 h-20Z","#6B3A1E",2.6),G.T("M480 532 l18 8 M480 562 l18 8 M480 592 l18 8 M480 620 l18 8","#3A1C0C",3.0)));
s=B.add(s,B.add(B.add(G.P("M438 500 C466 514 512 514 540 500 L542 520 C512 536 466 536 436 520Z",of,2.8),G.E(489,650,16,16,of,2.8)),G.E(484,646,4,4,"#FFF8D0",0,0.75)));
return s;
}),[]);
G._mao_n=0;
G.haste_braco=B.def((function(pk,c,sombra,dobra,punho,g=0,curta=false){var b,cid,d,n,s,sk,sl,x,y;G._mao_n=(G._mao_n+1);
cid=("hm"+B.s(G._mao_n));
;[b,sk,sl]=B.it([pk["b"],pk["s"],pk["l"]]);
if(B.t(curta)){s=G.engrossar("M374 462 C414 478 438 530 444 584 C446 604 438 618 426 628 L428 631 L469 658 C458 678 440 692 418 690 C398 688 386 668 382 640 C376 600 368 560 356 528 C358 500 366 478 374 462Z",((B.eq(curta,"justa"))?c:b),B.mul(g,0.6),3.0);
if((!B.eq(curta,"justa"))){s=B.add(s,G.engrossar("M374 460 C412 472 430 504 436 544 L374 566 C368 548 362 534 356 522 C360 496 366 476 374 460Z",c,g,3.0));
s=B.add(s,B.add(G.T("M374 565 L435 544",G.L,2.6,0.45),G.T("M377 572 L437 551",sk,4.5,0.5)));
}
}else{s=G.engrossar("M374 460 C418 470 444 516 448 570 C450 594 442 612 428 624 L430 629 L470 657 C460 680 442 701 416 702 C388 702 376 676 372 646 C366 608 358 570 350 528 C356 498 366 476 374 460Z",c,g,3.0);
s=B.add(s,G.F("M372 646 C376 676 389 700 415 700 C440 699 456 682 466 662 C452 674 436 682 418 680 C396 677 384 660 379 638 C372 604 364 570 353 537 C360 576 367 611 372 646Z",sombra));
s=B.add(s,B.add(G.T("M431 626 C420 636 406 643 390 642",dobra,3.6),G.T("M429 641 C424 652 414 660 403 663",dobra,2.8)));
}
s=B.add(s,G.P("M434 634 C445 616 452 600 455 582 C458 562 468 546 484 542 L512 556 C518 580 512 598 497 610 C485 621 476 640 466 655Z",b,2.9));
s=B.add(s,G.F("M466 650 C475 634 484 620 497 610 C506 602 511 592 513 582 C505 594 492 602 484 612 C474 624 467 636 461 646Z",sk,0.55));
s=B.add(s,(((curta==true))?G.T("M433 634 L466 656",b,7.5):B.add(G.T("M430 631 L469 658",G.L,11.5),G.T("M431 632 L468 657",punho,7.2))));
g="<g transform=\"translate(489 558) rotate(-7) scale(1.24)\">";
d="M-22 -10 C-32 -9 -38 -17 -34 -25 C-29 -34 -15 -35 -4 -35 C10 -36 23 -31 30 -21 C37 -10 38 12 34 26 C31 39 21 47 8 47 C-1 48 -10 48 -15 45 C-23 45 -26 37 -18 36 C-30 38 -34 24 -22 22 C-36 23 -39 7 -24 6 C-39 7 -38 -10 -22 -10Z";
g=B.add(g,(("<clipPath id=\""+B.s(cid)+"\"><path d=\""+B.s(d)+"\"/></clipPath>")+G.F(d,b)));
g=(g+("<g clip-path=\"url(#"+B.s(cid)+")\">"));
g=B.add(g,G.F("M31 -18 C39 -2 39 22 32 34 C24 46 4 50 -16 45 C4 44 18 40 24 30 C31 18 34 2 31 -18Z",sk,0.52));
g=B.add(g,G.F("M-24 -9 C-14 -15 0 -15 18 -3 C2 -9 -12 -9 -23 -5Z",sk,0.42));
g=B.add(g,G.F("M-20 -30 C-8 -33 8 -34 19 -28 C8 -29 -6 -29 -20 -27Z",sl,0.85));
g=B.add(g,("</g>"+G.T(d,G.L,2.9)));
g=B.add(g,G.F("M-23 -11.8 C-12 -19 3 -17 18 -4 C3 -13.5 -10 -14 -22 -8.2Z",G.L));
for([x,y,n] of B.it([[(-24),6,32],[(-22),22,33],[(-18),36,30]])){g=B.add(g,G.F(("M"+B.s(x)+" "+B.s((y-1.6))+" C"+B.s((x+10))+" "+B.s((y-0.8))+" "+B.s((x+20))+" "+B.s((y-0.5))+" "+B.s(B.add(x,n))+" "+B.s((y-1.4))+" C"+B.s((x+20))+" "+B.s((y+1.6))+" "+B.s((x+10))+" "+B.s((y+2.1))+" "+B.s(x)+" "+B.s((y+1.6))+"Z"),G.L));
}
g=(g+("<path d=\"M-32 -23 C-29 -29 -22 -30 -18 -28 C-19 -23 -24 -20 -30 -19 C-32 -20 -33 -21 -32 -23Z\" fill=\""+B.s(sl)+"\" stroke=\""+B.s(sk)+"\" stroke-width=\"1.2\"/>"));
return (B.add(s,g)+"</g>");
}),["pk", "c", "sombra", "dobra", "punho", "g", "curta"]);
G.item_pergaminho=B.def((function(){var g,pf,pg,y;;[pg,pf]=B.it(G._rc_grad("#F3E3BC","#CEB37A","#FFF6DE"));
g=("<g transform=\"translate(356 596) rotate(14)\">"+pg);
for(y of B.it([(-118),98])){g=B.add(g,B.add(G.P(("M-13 "+B.s(y)+" h26 v20 h-26Z"),"#7A4A22",2.5),G.E(0,B.add(y,(((y<0))?0:20)),18,8.5,"#9A6230",2.5)));
}
g=B.add(g,G.P("M-42 -98 C-20 -108 20 -108 42 -98 L42 92 C20 102 -20 102 -42 92Z",pf,2.8));
g=B.add(g,B.add(G.F("M22 -102 L42 -96 L42 92 L22 98Z","#D8BF88",0.65),G.T("M-28 -96 L-28 92","#FFF6E0",4.5,0.75)));
g=B.add(g,B.add(B.add(B.add(G.T("M-42 -82 C-20 -90 20 -90 42 -82 M-42 76 C-20 84 20 84 42 76","#C9A04A",5.0),G.F("M-42 -13 C-15 -5 15 -5 42 -13 L42 -7 C15 1 -15 1 -42 -7Z",G.L,0.18)),G.T("M-42 -20 C-15 -12 15 -12 42 -20","#8A2A2A",10.5)),G.T("M-34 -22 C-12 -15 12 -15 34 -22","#C95A5A",1.8,0.45)));
return ("<g transform=\"translate(-12 -30)\">"+B.s(g)+"</g></g>");
}),[]);
G.item_tabuas=B.def((function(){var s,tf,tg,x,y;;[tg,tf]=B.it(G._rc_grad("#CFC6B4","#988F7E","#EAE3D5"));
s=("<g transform=\"translate(350 566) rotate(7)\">"+tg);
for(x of B.it([(-72),2])){s=B.add(s,B.add(G.P(("M"+B.s(x)+" 84 V-52 C"+B.s(x)+" -96 "+B.s((x+70))+" -96 "+B.s((x+70))+" -52 V84Z"),tf,2.9),G.F(("M"+B.s((x+52))+" -82 C"+B.s((x+66))+" -74 "+B.s((x+68))+" -62 "+B.s((x+68))+" -52 V82 H"+B.s((x+52))+"Z"),"#A79E8C",0.68)));
for(y of B.it([(-50),(-28),(-6),16,38,60])){s=B.add(s,B.add(G.T(("M"+B.s((x+14))+" "+B.s(y)+" h13 m6 0 h16"),"#6E6557",4.0),G.T(("M"+B.s((x+14))+" "+B.s((y-1.6))+" h13 m6 0 h16"),"#F4EEE2",1.2,0.4)));
}
}
return (s+"</g>");
}),[]);
G.item_harpa=B.def((function(){var arco,of,og,s,x,y2;;[og,of]=B.it(G._rc_grad("#E9BC4A","#9A6C18","#FFF2B2"));
s=("<g transform=\"translate(346 560) rotate(6)\">"+og);
for([x,y2] of B.it([[(-40),58],[(-20),74],[0,82],[20,74],[40,58]])){s=B.add(s,B.add(G.T(("M"+B.s(x)+" -70 L"+B.s(B.mul(x,0.55))+" "+B.s(y2)),"#8A6A2A",3.6),G.T(("M"+B.s(x)+" -70 L"+B.s(B.mul(x,0.55))+" "+B.s(y2)),"#FFF4CC",1.8)));
}
arco="M-62 -100 C-78 -40 -78 50 -36 82 C-14 98 14 98 36 82 C78 50 78 -40 62 -100";
s=B.add(s,B.add(B.add(G.T(arco,G.L,24),G.T(arco,of,18)),G.T("M-66 -88 C-74 -40 -72 36 -38 72","#FFE9A8",4.2)));
s=B.add(s,B.add(B.add(G.T("M-64 -76 C-20 -90 20 -90 64 -76",G.L,17),G.T("M-64 -76 C-20 -90 20 -90 64 -76","#A9702C",11.5)),G.T("M-56 -78 C-18 -90 18 -90 56 -78","#D9A058",2.2,0.6)));
for(x of B.it([(-62),62])){s=B.add(s,B.add(G.E(x,(-104),13,13,of,2.6),G.E((x-3),(-107),3.5,3.5,"#FFF8D0",0,0.75)));
}
return (s+"</g>");
}),[]);
G.mao_abraco=B.def((function(pk,punho){var b,d,l,s,sk;;[b,sk,l]=B.it([pk["b"],pk["s"],pk["l"]]);
d="M466 626 C446 606 426 594 402 588 C388 582 366 578 346 578 C332 578 326 584 327 592 C328 598 332 600 336 601 C322 601 316 608 318 616 C319 622 324 625 330 625 C319 627 316 634 319 640 C322 647 328 648 334 648 C326 651 326 659 331 664 C338 671 356 669 370 666 C388 664 404 668 416 678 C424 682 432 682 440 678Z";
s=B.add(G.F(d,b),G.F("M330 660 C345 670 362 662 380 662 C398 662 414 670 432 678 L446 660 C420 652 394 652 370 656 C354 658 342 662 330 660Z",sk,0.72));
s=B.add(s,B.add(B.add(G.T("M352 584 C370 584 386 588 398 594",l,5.5,0.8),G.E(404,616,12,18,l,0,0.22)),G.T(B.sl(d,null,(-1),null),G.L,2.9)));
s=B.add(s,G.T("M336 601 C350 602 364 602 376 600 M330 625 C346 626 362 626 376 623 M334 648 C347 649 360 648 372 645",G.L,2.6));
s=B.add(s,B.add(G.T("M356 606 v8 M352 628 v8 M356 649 v7",sk,2.0,0.45),G.E(335,588,3.4,2.1,l,0,0.6)));
return ("<g transform=\"translate(-12 -30)\">"+B.s(s)+"</g>");
}),["pk", "punho"]);
G.manga_abraco=B.def((function(c,sombra,punho,dobra,g=0,pk=null,curta=false){var s;if(B.t(curta)){s=G.engrossar("M374 452 C430 470 470 546 480 628 C486 670 470 694 448 688 C430 682 420 668 416 650 L452 610 C446 564 424 522 392 492Z",((B.eq(curta,"justa"))?c:pk["b"]),B.mul(g,0.6),3.0);
if((B.eq(curta,"justa"))){return B.add(B.add(B.add(s,G.T("M417 653 L452 609",G.L,12.0)),G.T("M419 650 L450 611",punho,7.5)),G.T("M423 645 L446 616","#FFFFFF",1.5,0.22));
}
s=B.add(s,G.engrossar("M372 448 C422 464 454 504 468 552 L422 572 C412 532 394 508 360 492 C362 476 366 460 372 448Z",c,g,3.0));
s=B.add(s,B.add(G.T("M422 571 L467 552",G.L,2.6,0.45),G.T("M424 578 L468 559",pk["s"],4.5,0.5)));
return B.add(s,G.T("M420 648 L449 613",pk["b"],7.5));
}
s=G.engrossar("M372 448 C440 466 486 552 496 638 C502 686 478 708 452 698 C434 690 424 672 416 652 L452 608 C450 562 430 510 396 480 C388 466 380 456 372 448Z",c,g,3.0);
s=B.add(s,G.F("M432 670 C442 694 466 702 482 688 C494 676 496 652 492 622 C488 660 476 678 460 680 C450 682 440 678 432 670Z",sombra,0.75));
s=B.add(s,G.T("M480 636 C470 652 458 660 444 662",dobra,3.4));
return B.add(B.add(B.add(s,G.T("M417 653 L452 609",G.L,12.0)),G.T("M419 650 L450 611",punho,7.5)),G.T("M423 645 L446 616","#FFFFFF",1.5,0.22));
}),["c", "sombra", "punho", "dobra", "g", "pk", "curta"]);
G.manga_palma=B.def((function(c,sombra,dobra,g=0,pk=null,curta=false){var s;if(B.t(curta)){s=G.engrossar("M230 452 C186 474 156 528 144 596 C134 644 144 682 170 684 C196 688 214 668 224 634 C234 592 246 552 256 528 C252 500 242 470 230 452Z",((B.eq(curta,"justa"))?c:pk["b"]),B.mul(g,0.6),3.0);
if((B.eq(curta,"justa"))){return s;
}
s=B.add(s,G.engrossar("M230 450 C192 468 172 498 160 542 L238 568 C244 548 252 534 256 522 C252 496 244 470 230 450Z",c,g,3.0));
return B.add(B.add(s,G.T("M161 542 L237 567",G.L,2.6,0.45)),G.T("M159 549 L235 574",pk["s"],4.5,0.5));
}
s=G.engrossar("M230 450 C180 470 154 530 140 592 C128 640 140 684 170 692 C202 698 224 670 232 636 C240 590 250 552 260 530 C256 500 246 470 230 450Z",c,g,3.0);
s=B.add(s,G.F("M146 650 C148 678 166 692 184 688 C206 682 222 660 230 636 C214 660 196 672 178 672 C164 672 152 664 146 650Z",sombra,0.75));
return B.add(s,G.T("M162 634 C176 648 192 650 208 642",dobra,3.4));
}),["c", "sombra", "dobra", "g", "pk", "curta"]);
G.mao_palma=B.def((function(pk,punho){var b,l,s,sk;;[b,sk,l]=B.it([pk["b"],pk["s"],pk["l"]]);
s=G.P("M184 652 C172 628 160 606 146 592 C138 580 126 576 110 578 L60 576 C46 574 36 577 36 587 C36 594 41 600 48 604 C62 618 86 622 106 624 C122 636 134 654 146 672Z",b,2.9);
s=B.add(s,G.F("M38 591 C44 604 66 616 106 618 C122 630 136 650 148 668 L156 664 C146 640 132 620 114 608 C88 610 56 602 38 591Z",sk,0.72));
s=B.add(s,B.add(G.T("M72 583 C92 582 114 584 128 590",l,3.2,0.36),G.E(46,584,3.0,2.0,l,0,0.55)));
s=B.add(s,G.T("M54 590 C64 592 76 592 86 590 M62 603 C76 605 90 604 102 601",sk,2.4));
return B.add(s,(((punho==null))?G.T("M148 670 L183 653",b,7.5):B.add(B.add(G.T("M142 674 L190 650",G.L,12.0),G.T("M145 672 L187 652",punho,7.5)),G.T("M151 669 L181 655","#FFFFFF",1.4,0.22))));
}),["pk", "punho"]);
G.item_lamparina=B.def((function(fase=null){var f2,fl,s,sc,tf,tg;fl=(((fase!=null))?G.math.sin(B.mul(B.mul(2,G.math.pi),fase)):0);
f2=(((fase!=null))?G.math.cos(B.mul(B.mul(4,G.math.pi),fase)):0);
sc=(((fase!=null))?(1+B.mul(0.07,f2)):1);
;[tg,tf]=B.it(G._rc_grad("#B8683A","#7D3C1C","#E09768"));
s=B.add(B.add(tg,G.E(52,478,B.mul(42,sc),B.mul(56,sc),"#FFD76A",0,(0.23+B.mul(0.04,f2)))),G.E(52,482,B.mul(29,sc),B.mul(39,sc),"#FFA63A",0,(0.35+B.mul(0.05,f2))));
s=B.add(s,B.add(G.P(("M"+B.f((52+B.mul(fl,4)),".1f")+" "+B.f((440-B.mul(f2,3)),".1f")+" C66 466 76 482 68 498 C62 510 42 510 36 498 C30 482 44 470 "+B.f((52+B.mul(fl,4)),".1f")+" "+B.f((440-B.mul(f2,3)),".1f")+"Z"),"#F29A2E",2.6),G.F(("M"+B.f((52+B.mul(fl,2.5)),".1f")+" "+B.f((470-B.mul(f2,2)),".1f")+" C60 482 62 494 56 501 C50 506 44 501 44 494 C44 486 50 482 "+B.f((52+B.mul(fl,2.5)),".1f")+" "+B.f((470-B.mul(f2,2)),".1f")+"Z"),"#FFE9A0")));
s=B.add(s,B.add(G.P("M140 532 C166 524 170 556 138 560","none",9.5),G.T("M140 532 C164 527 167 553 139 558","#B8683A",4.5)));
s=B.add(s,G.P("M38 506 C52 502 62 514 74 516 C96 508 128 510 144 530 C150 556 128 576 98 576 C72 576 58 560 52 536 C44 530 34 518 38 506Z",tf,2.8));
s=B.add(s,G.F("M58 540 C68 566 110 582 138 558 C128 574 112 576 98 576 C74 576 62 562 58 540Z","#7D3C1C",0.65));
s=B.add(s,B.add(B.add(B.add(B.add(G.E(104,520,30,9,"#D98A55",2.5),G.E(104,519,11,4,"#3A1C0C")),G.E(52,507,11,6,"#7A3C1E",2.2)),G.T("M68 542 C90 552 118 551 138 540","#F0C27A",3.0)),G.T("M80 518 H126","#FFF0B8",1.8,0.6)));
return ("<g transform=\"translate(0 3)\">"+B.s(s)+"</g>");
}),["fase"]);
G.item_shofar=B.def((function(){var d,s,sf,sg;;[sg,sf]=B.it(G._rc_grad("#E9CC96","#B3894C","#FFF2D6"));
d="M158 556 C154 576 128 584 96 578 C62 572 46 546 40 514 C36 494 30 484 18 470 C36 452 70 456 80 472 C70 488 70 512 82 530 C96 548 130 552 158 546Z";
s=B.add(B.add(sg,G.P(d,sf,2.8)),G.F("M42 518 C50 550 68 570 98 577 C128 582 150 574 156 560 C130 570 96 568 76 550 C60 536 50 520 42 498Z","#B3894C",0.62));
s=B.add(s,B.add(G.E(49,465,32,13,"#6A4626",2.8),G.T("M46 500 q16 2 28-10 M56 530 q14-4 22-14 M76 558 q8-10 14-20 M106 574 q4-14 4-26 M132 570 q0-12-4-22","#9A7038",3.0)));
return B.add(B.add(s,G.T("M54 488 C58 530 76 556 112 562","#FFF4D8",4.0,0.75)),G.E(158,551,5.5,7.5,"#9A7038",2.2));
}),[]);
G.item_cesta=B.def((function(){var a,arco,bf,bg,cf,cg,rx,ry,s,x,y;;[bg,bf]=B.it(G._rc_grad("#D8964A","#9E5D20","#F6CE8A"));
;[cg,cf]=B.it(G._rc_grad("#B9833F","#7A4F22","#DDA964"));
s=B.add(bg,cg);
for([x,y,rx,ry,a] of B.it([[68,526,32,23,(-14)],[114,522,34,25,10],[92,508,30,21,0]])){s=B.add(s,(B.add((("<g transform=\"rotate("+B.s(a)+" "+B.s(x)+" "+B.s(y)+")\">")+G.E(x,y,rx,ry,bf,2.7)),G.T(("M"+B.s((x-14))+" "+B.s((y-8))+" q6-8 12-6 M"+B.s((x+2))+" "+B.s((y-12))+" q8 0 12 8"),"#FCE0A6",3.6))+"</g>"));
}
arco="M44 534 C48 450 134 450 140 534";
s=B.add(s,B.add(B.add(G.T(arco,G.L,12.0),G.T(arco,"#A9702C",7.0)),G.T("M48 524 C54 456 130 456 136 524","#E0B068",1.8,0.5)));
s=B.add(s,G.P("M34 530 C70 542 114 542 150 530 C146 562 132 576 112 578 L72 578 C52 576 38 562 34 530Z",cf,2.8));
s=B.add(s,G.T("M40 546 C72 558 112 558 144 546 M48 562 C76 570 108 570 136 562 M62 540 l6 36 M92 542 v35 M122 540 l-6 36","#7A4F22",3.0));
return B.add(B.add(s,G.T("M34 530 C70 544 114 544 150 530",G.L,10.5)),G.T("M34 530 C70 544 114 544 150 530","#C99650",6.0));
}),[]);
G.item_bengala=B.def((function(){var d;d="M489 1086 L489 548 C489 512 534 512 536 546";
return B.add(B.add(B.add(B.add(B.add(G.T(d,G.L,22.5),G.T(d,"#7A4A22",16.0)),G.T("M484 1066 V556","#B98048",4.0)),G.T("M489 1066 V1084",G.L,20.0)),G.T("M489 1070 V1082","#3A2A1E",13.5)),G.T("M479 1064 h20","#D9A93C",3.5));
}),[]);
G.braco_item=B.def((function(item,pk,c,sb,db,punho,g=0,curta=false,fase=null){var it,mao,novo,pose;pose=B.at(G.POSE,item);
novo=(B.in_(item,G.mais.ITENS_NOVOS));
if((B.eq(pose,"haste"))){it=(B.t(novo)?G.mais.item_novo(item,fase):B.at(({["cajado"]:G.item_cajado,["espada"]:G.item_espada,["bengala"]:G.item_bengala}),item)());
return [it,G.haste_braco(pk,c,sb,db,punho,g,curta)];
}
if((B.eq(pose,"abraco"))){it=(B.t(novo)?G.mais.item_novo(item,fase):B.at(({["pergaminho"]:G.item_pergaminho,["tabuas"]:G.item_tabuas,["harpa"]:G.item_harpa}),item)());
mao=(((curta!=true))?G.mao_abraco(pk,punho):G.mao_abraco(pk,"none"));
return ["",B.add(B.add(it,mao),G.manga_abraco(c,sb,punho,db,g,pk,curta))];
}
it=(B.t(novo)?G.mais.item_novo(item,fase):B.at(({["lamparina"]:(()=>G.item_lamparina(fase)),["shofar"]:G.item_shofar,["cesta"]:G.item_cesta,["nada"]:(()=>"")}),item)());
return ["",B.add(B.add(G.manga_palma(c,sb,db,g,pk,curta),it),G.mao_palma(pk,(((curta==true))?null:punho)))];
}),["item", "pk", "c", "sb", "db", "punho", "g", "curta", "fase"]);
G.BRINCOS=({[""]:"Sem",["ponto"]:"Ponto de luz",["argola"]:"Argola",["argola_grande"]:"Argola grande",["gota"]:"Gota",["perola"]:"Pérola",["cruz"]:"Cruz"});
G.OCULOS=G.v3.OCULOS;
G.brincos=B.def((function(k,f){var ox,oy,rx,ry,s,x,y;s="";
;[ox,oy,rx,ry]=B.it(f["orelha"]);
for(x of B.it(((!B.eq(k,""))?[(ox+2),((600-ox)-2)]:[]))){y=(oy+28);
if((B.eq(k,"ponto"))){s=B.add(s,B.add(G.E(x,(y-2),5.0,5.0,"#F7FBFF",1.8),G.E((x-1.4),(y-3.4),1.8,1.8,"#FFFFFF")));
}else{if((B.eq(k,"gota"))){s=B.add(s,B.add(B.add(G.E(x,y,3.5,3.5,"#E9C35A",1.7),G.E(x,(y+15),7.5,10.5,"#E9C35A",2.1)),G.E((x-2),(y+11),2,3,"#FFF8D0",0,0.75)));
}else{if((B.eq(k,"argola"))){s=B.add(s,(("<circle cx=\""+B.s(x)+"\" cy=\""+B.s((y+12))+"\" r=\"13\" fill=\"none\" stroke=\""+B.s(G.L)+"\" stroke-width=\"5.6\"/><circle cx=\""+B.s(x)+"\" cy=\""+B.s((y+12))+"\" r=\"13\" fill=\"none\" stroke=\"#E9C35A\" stroke-width=\"3.0\"/>")+G.E((x-9),(y+4),2.0,2.0,"#FFF8D0",0,0.75)));
}else{if((B.eq(k,"argola_grande"))){s=B.add(s,(("<circle cx=\""+B.s(x)+"\" cy=\""+B.s((y+20))+"\" r=\"22\" fill=\"none\" stroke=\""+B.s(G.L)+"\" stroke-width=\"5.8\"/><circle cx=\""+B.s(x)+"\" cy=\""+B.s((y+20))+"\" r=\"22\" fill=\"none\" stroke=\"#E9C35A\" stroke-width=\"3.2\"/>")+G.E((x-15),(y+6),2.2,2.2,"#FFF8D0",0,0.75)));
}else{if((B.eq(k,"cruz"))){s=B.add(s,B.add(B.add(G.T(("M"+B.s(x)+" "+B.s(y)+" v24 M"+B.s((x-8))+" "+B.s((y+8))+" h16"),G.L,4.8),G.T(("M"+B.s(x)+" "+B.s(y)+" v24 M"+B.s((x-8))+" "+B.s((y+8))+" h16"),"#E9C35A",2.4)),G.E(x,(y+8),1.6,1.6,"#FFF8D0",0,0.8)));
}else{s=B.add(s,B.add(G.E(x,(y+3),7.8,7.8,"#F7F3EA",2.1),G.E((x-2.2),(y+0.5),2.2,2.2,"#FFFFFF")));
}
}
}
}
}
}
return s;
}),["k", "f"]);
G.mao_oracao=B.def((function(pk,esc=1.08,dy=0){var b,d,l,s,sk;;[b,sk,l]=B.it([pk["b"],pk["s"],pk["l"]]);
d="M-19 24 C-20 4 -15 -26 -9 -52 C-5 -66 5 -66 9 -52 C15 -26 20 4 19 24 C12 30 -12 30 -19 24Z";
s=B.add(B.add(G.P(d,b,2.8),G.F("M-2 26 C-2 0 -2 -34 0 -58 C4 -34 5 0 6 26Z",sk,0.52)),G.F("M2 24 C12 22 18 14 18 -2 C12 10 8 16 2 20Z",sk,0.3));
s=B.add(s,G.T("M0 -56 V25 M-10 -28 C-11 -6 -11 10 -10 22 M10 -28 C11 -6 11 10 10 22",G.L,2.0,0.52));
s=B.add(s,B.add(G.T("M-15 -14 C-16 0 -16 14 -14 22",l,2.8,0.5),G.E(0,(-54),2.2,4.0,l,0,0.55)));
return ("<g transform=\"translate(300 "+B.f((554+dy),".1f")+") scale("+B.f(esc,".2f")+")\">"+B.s(s)+"</g>");
}),["pk", "esc", "dy"]);
G.mao_coracao=B.def((function(x,y,pk,m,esc=1.18){var ang,b,d,l,nx,ny,s,sk;;[b,sk,l]=B.it([pk["b"],pk["s"],pk["l"]]);
d="M-12 18 C-16 4 -18 -14 -13 -32 C-10 -44 -2 -44 1 -32 C5 -42 13 -40 13 -28 C16 -36 23 -32 21 -20 C24 -22 28 -18 25 -8 C22 6 16 16 10 22 C2 24 -6 22 -12 18Z";
s=B.add(G.P(d,b,2.7),G.F("M-11 18 C-4 20 4 18 9 14 C14 4 17 -8 19 -18 C12 -4 6 8 -11 18Z",sk,0.48));
s=B.add(s,B.add(B.add(G.E((-2),4,9,10,l,0,0.22),G.T("M-2 -31 L-2 2 M7 -27 L6 4 M16 -18 L14 6",G.L,1.9,0.48)),G.T("M-8 -22 L-8 4",l,2.4,0.42)));
for([nx,ny] of B.it([[(-6),(-36)],[7,(-33)],[17,(-26)]])){s=B.add(s,G.E(nx,ny,2.0,3.0,l,0,0.55));
}
ang=(((m<0))?26:(-26));
return ("<g transform=\"translate("+B.f(x,".1f")+" "+B.f(y,".1f")+") rotate("+B.s(ang)+") scale("+B.f((((m<0))?esc:(-esc)),".2f")+" "+B.f(esc,".2f")+")\">"+B.s(s)+"</g>");
}),["x", "y", "pk", "m", "esc"]);
G.mao_louvor=B.def((function(x,y,pk,m,esc=1.14,ang=0){var b,d,l,nx,ny,s,sk;;[b,sk,l]=B.it([pk["b"],pk["s"],pk["l"]]);
d="M-12 4 C-18 -8 -24 -16 -30 -24 C-34 -31 -27 -37 -21 -30 C-17 -24 -14 -18 -11 -14 C-13 -32 -14 -50 -13 -62 C-12 -71 -2 -71 -2 -61 L-1 -34 C-1 -50 0 -66 1 -74 C2 -83 12 -83 12 -73 L10 -34 C12 -48 14 -62 16 -69 C18 -77 26 -75 24 -65 L19 -32 C22 -42 25 -52 27 -58 C29 -65 36 -62 34 -53 C30 -36 25 -12 16 4 Z";
s=B.add(G.P(d,b,2.7),G.F("M-9 2 C-12 -14 -10 -24 -5 -28 C-1 -20 4 -10 12 2 C4 5 -3 5 -9 2Z",sk,0.36));
s=B.add(s,B.add(G.E((-2),(-14),7,9,l,0,0.26),G.T("M-6 -14 Q2 -18 11 -12 M-4 -6 Q4 -8 10 -4",sk,1.8,0.42)));
for([nx,ny] of B.it([[(-8),(-62)],[6,(-73)],[19,(-65)],[30,(-53)]])){s=B.add(s,G.E(nx,ny,1.8,2.5,l,0,0.55));
}
s=B.add(s,G.T("M-11 4 L14 4",b,4.8));
return ("<g transform=\"translate("+B.f(x,".1f")+" "+B.f(y,".1f")+") rotate("+B.f(ang,".1f")+") scale("+B.f((((m<0))?esc:(-esc)),".2f")+" "+B.f(esc,".2f")+")\">"+B.s(s)+"</g>");
}),["x", "y", "pk", "m", "esc", "ang"]);
G.mao_reta=B.def((function(pk){var d;d="M-4 -17 C18 -23 46 -20 80 -13 C93 -10 93 4 80 7 C66 10 52 12 40 13 C45 23 41 33 31 29 C20 24 8 20 -4 17Z";
return B.add(B.add(B.add(B.add(B.add(G.F(d,pk["b"]),G.F("M-4 6 C18 10 50 8 84 3 C78 10 56 11 40 13 C42 22 39 29 32 29 C20 24 8 20 -4 17Z",pk["s"],0.56)),G.T("M20 -13 C42 -14 64 -12 78 -9",pk["l"],2.6,0.38)),G.E(83,(-3),2.8,1.9,pk["l"],0,0.55)),G.T(B.sl(d,null,(-1),null),G.L,2.9)),G.T("M42 -8 C56 -8 70 -6 86 -4 M42 2 C54 2 68 0 84 0 M22 10 C30 14 36 14 40 13",G.L,2.1,0.8));
}),["pk"]);
G.ovelha=B.def((function(x,y){var dx,dy,lf,lg,r,s;;[lg,lf]=B.it(G._rc_grad("#F7F3EA","#DDD6C8","#FFFFFF"));
s=B.add(B.add(B.add(lg,G.E((x+2),(y+46),34,6,"#000",0,0.14)),G.T(("M"+B.s((x-16))+" "+B.s((y+22))+" v24 M"+B.s((x+18))+" "+B.s((y+22))+" v24"),G.L,10.0)),G.T(("M"+B.s((x-16))+" "+B.s((y+22))+" v22 M"+B.s((x+18))+" "+B.s((y+22))+" v22"),"#5A463A",5.5));
for([dx,dy,r] of B.it([[(-22),2,22],[2,(-10),26],[26,4,22],[(-8),14,22],[16,16,21]])){s=B.add(s,G.E(B.add(x,dx),B.add(y,dy),(r+2.7),(r+2.7),G.L));
}
for([dx,dy,r] of B.it([[(-22),2,22],[2,(-10),26],[26,4,22],[(-8),14,22],[16,16,21]])){s=B.add(s,G.E(B.add(x,dx),B.add(y,dy),r,r,lf));
}
s=B.add(s,G.E((x+8),(y-14),14,10,"#FFFFFF",0,0.6));
s=B.add(s,B.add(B.add(B.add(G.E((x-40),(y-4),18,22,"#6A5446",2.8),G.E((x-58),(y-14),11,6,"#6A5446",2.5)),G.E((x-24),(y-16),11,6,"#6A5446",2.5)),G.E((x-40),(y-24),12,8,lf,2.4)));
return B.add(B.add(B.add(B.add(B.add(B.add(B.add(s,G.E((x-47),(y-7),3.4,4,"#fff")),G.E((x-33),(y-7),3.4,4,"#fff")),G.E((x-47),(y-6),2,2.4,G.L)),G.E((x-33),(y-6),2,2.4,G.L)),G.E((x-48),(y-7.5),0.8,0.8,"#fff")),G.E((x-34),(y-7.5),0.8,0.8,"#fff")),G.T(("M"+B.s((x-45))+" "+B.s((y+8))+" q5 4 10 0"),G.L,2.1));
}),["x", "y"]);
G.ROUPAS=({...Object.fromEntries((()=>{const __r=[];for(const [k,v] of B.it(B.M.items(G.ROUPAS))){if(!((!B.in_(k,G.mais.ATUAIS))))continue;__r.push([k,v]);}return __r;})()),...G.roupas.BIB,...G.roupas.ATUAIS});
;B.M.update(G.ROUPAS,{"hebreu":"Túnica hebraica","armadura":"Armadura de guerra","pastor":"Pastor de ovelhas","sacerdote":"Sacerdote","nupcial":"Festa hebraica"});
G.BIBLICAS_M=["simples","hebreu","manto","listrada","pastor","pescador","campones","viajante","apostolo","escriba","camelo","sacerdote","sumo","linho","nobre","real","rei","grego","armadura","romano","centuriao","filisteu"];
G.BIBLICAS_F=["simples","hebreu","vestido","manto","listrada","pastor","pescador","campones","viajante","apostolo","profetisa","diaconisa","linho","nupcial","nobre","real","rainha","grego","romana","armadura","romano","filisteu","camelo","escriba"];
G.roupas_de=B.def((function(sexo){return B.add(((B.eq(sexo,"f"))?G.BIBLICAS_F:G.BIBLICAS_M),B.list(((B.eq(sexo,"f"))?G.roupas.ATUAIS_F:G.roupas.ATUAIS_M)));
}),["sexo"]);
G.nome_roupa=B.def((function(k,sexo){if((B.in_(k,G.roupas.ATUAIS))){return B.at(((B.eq(sexo,"f"))?G.roupas.ATUAIS_F:G.roupas.ATUAIS_M),k);
}
return B.at(G.ROUPAS,k);
}),["k", "sexo"]);
;B.M.add(G.COBRE,"capuz");
G.mais.MOVIMENTOS["continencia"]="Continência";
G.BASE=({"sexo":"m","rosto":"oval","pele":"morena","marcas":"","olho":"redondo","cilios":"sem","corOlho":"castanho","sobr":"natural","corSob":null,"nariz":"natural","boca":"dentes","labios":"medios","cabelo":"curto","corCab":"castanho","barba":"sem","corBar":null,"roupa":"simples","cor":"linho","cor2":"vinho","cabeca":"nada","corCabeca":null,"brincos":"","oculos":"","argola":"","extra":"nada","pulseira":"","item":"nada","fundo":"creme","punho":null,"corpo":"medio","altura":"medio","grisalho":"","grisBarba":null,"efeito":"","movimento":"aceno","estampa":"lisa","calca":"","corCalca":"","saia":"","corSaia":"","cinto":"auto","gravata":"auto","corGravata":"","estrabismo":"","cadeira":false,"fase":null,"idade":"adulto","corOculos":"preto","lente":false,"ovelha":false});
G.PRESETS=({["pastor"]:({"sexo":"m","rosto":"classico","pele":"morena","olho":"amendoado","corOlho":"castanho","sobr":"grossa","nariz":"largo","boca":"dentes","cabelo":"careca","corCab":"escuro","barba":"cheia","roupa":"hebreu","cor":"linho","cor2":"vinho","cabeca":"pano","item":"cajado","punho":"#8B2318","marcas":""}),["mulher"]:({"sexo":"f","rosto":"suave","pele":"escura","olho":"grande","cilios":"curtos","corOlho":"escuro","sobr":"arqueada","nariz":"fino","boca":"dentes","cabelo":"tranca","corCab":"preto","roupa":"vestido","cor":"petroleo","cor2":"ocre","cabeca":"tiara","brincos":"gota","item":"pergaminho","punho":"#E9C35A"}),["jovem"]:({"sexo":"m","rosto":"oval","pele":"rosada","marcas":"sardas","olho":"redondo","corOlho":"verde","sobr":"natural","nariz":"natural","boca":"riso","cabelo":"cacheado","corCab":"ruivo","roupa":"pastor","cor":"oliva","cor2":"azul","extra":"bolsa","item":"lamparina","punho":"#E2B654"})});
G.PUNHO=({["hebreu"]:"#8B2318",["vestido"]:"#E9C35A",["social"]:"#F7F5F0"});
G._n=0;
G.figura=B.def((function(cfg,partes=false){var E_,E_L,E_R,R_,W,W_,W_L,W_R,_,_orelha,a,acenar,alt,ambos,ang,arcos,atras,atras_cab,atras_corpo,atual,bal,bar,barbudo,base_,base_cab,bigode,bk,boc,boneco,br,braco_coracao,brx,bry,bx,by,c,cap,claro_cab,cor_bar,cor_sob,corcab,corpo,curta,d,d_b,d_m,db,det,dobra,dx,dy_or,ef,ex,ey,f,f1,fase,fem,fill_c,forma,frente,frente_cab,g,gb,gd_c,girar,h,h_anim,hbob,htilt,hx,hy,i,idoso,iris,item,k,k_,lado,lado_sauda,lift,m,manga,mao,mc,mov,mover,nk,nome,nz,ombro,op,ox,oy,padrao,parametrico,pesc,pisca,pk,pose,pulo,punho,recuo,resp,rw,rx,rxx,ry,ryy,s,saudar,sb,sb_c,sd,sent,sm,sobe,solto,sombra_chao,sway,tras,uid,uma,vestir,x;G._n=(G._n+1);
uid=G._n;
a=({...G.BASE,...cfg});
pk=B.at(G.PELE,a["pele"]);
f=B.at(G.ROSTOS,a["rosto"]);
fem=(B.eq(a["sexo"],"f"));
cor_sob=B.at(G.CAB,B.or(a["corSob"],()=>a["corCab"]))[0];
cor_bar=B.or(a["corBar"],()=>a["corCab"]);
bk=(B.t(fem)?"sem":a["barba"]);
k=a["cabeca"];
corcab=B.or(a["corCabeca"],()=>a["cor2"]);
;[atras_cab,frente_cab]=B.it(G.cabelo(a["cabelo"],a["corCab"],a["sexo"]));
;[base_cab,claro_cab]=B.it(B.at(G.CAB,a["corCab"]));
if((B.in_(k,G.COBRE))){atras_cab="";
if(((B.in_(a["cabelo"],["careca","calvo"])) || (B.eq(k,"pano")))){frente_cab="";
}else{;[gd_c,fill_c,_]=B.it(G.mais._cab_grad(base_cab,claro_cab,false));
sb_c=G.mais._sombra_testa("M204 202 C226 164 260 152 292 150 C296 158 300 158 304 150 C340 152 376 164 396 202 C382 162 344 142 300 142 C256 142 218 162 204 202Z",0.13);
frente_cab=B.add(B.add(B.add(gd_c,sb_c),G.P("M198 220 C192 140 232 92 300 92 C368 92 408 140 402 220 C390 170 350 146 304 146 C300 156 296 156 292 146 C250 146 210 170 198 220Z",fill_c,2.7)),G.T("M228 148 Q260 132 290 138 M372 148 Q340 132 310 138",claro_cab,2.0,0.72));
}
}else{if(((B.in_(k,["turbante","mitra","coroa","penacho","elmo","boina","chapeu","bone"])) && (B.in_(a["cabelo"],["coque","black","topete","pompadour","moicano","coque_m","puffs","rabo_alto"])))){if(((B.in_(a["cabelo"],["coque","coque_m","puffs","rabo_alto"])) || (B.in_(k,["elmo","chapeu","bone"])))){atras_cab="";
}
if((!B.eq(k,"coroa"))){frente_cab=G.cabelo("curto",a["corCab"],a["sexo"])[1];
}
}
}
atras_cab=G.v3.grisalhar(atras_cab,base_cab,((B.eq(a["grisalho"],"temporas"))?"":a["grisalho"]),("a"+B.s(uid)));
frente_cab=G.v3.grisalhar(frente_cab,base_cab,a["grisalho"],("f"+B.s(uid)));
;[c,sb,db]=B.it(B.at(G.PANO,a["cor"]));
punho=B.or(a["punho"],()=>B.M.get(G.PUNHO,a["roupa"],"#E2B654"));
atual=(B.in_(a["roupa"],G.mais.ATUAIS));
if((B.t(atual) && !B.t(a["punho"]))){punho=B.at(G.PANO,a["cor"])[1];
}
if((B.t(fem) && (B.eq(a["corpo"],"musculoso")))){a["corpo"]="forte";
}
;[corpo,alt]=B.it([a["corpo"],a["altura"]]);
mov=a["movimento"];
sent=a["cadeira"];
R_=a["roupa"];
mc=B.M.get(G.roupas.MANGA_COR,R_);
if((B.t(mc) && !(B.t(fem) && (B.eq(R_,"romano"))))){c=mc;
sb=G.v3.mix(c,"#1A0A05",0.3);
db=G.v3.mix(c,"#FFFFFF",0.25);
}
if(((B.eq(R_,"camelo")) && B.t(fem))){;[c,sb,db]=B.it(["#8A6B4A","#66492E","#AC8C68"]);
}
if((B.eq(R_,"apostolo"))){;[c,sb,db]=B.it(G.PANO["linho"]);
}
if((B.eq(R_,"romana"))){;[c,sb,db]=B.it(G.PANO["branco"]);
}
k_=((y)=>G.v3.k_de(corpo,y,fem));
W=B.def((function(x){return G.mais.deformar(x,corpo,alt,((_c,y)=>k_(y)));
}),["x"]);
if(((B.in_(R_,G.roupas.CURTA)) || (B.in_(R_,["romano","centuriao","filisteu"])))){manga="curta";
}else{if((B.t(atual) || (B.in_(R_,["sumo","romana"])))){manga="longa";
}else{manga="media";
}
}
curta=((B.eq(manga,"curta"))?true:((B.eq(manga,"longa"))?"justa":false));
s="";
if((!B.eq(a["fundo"],"creme"))){s=B.add(s,((B.in_(a["fundo"],G.mais.FUNDOS_NOVOS))?G.mais.fundo_novo(a["fundo"]):G.fundo_app(a["fundo"])));
}
s=B.add(s,G.mais.efeito_atras(a["efeito"]));
sobe=(!B.t(sent)?B.mul((1100-440),(B.at(G.mais.ALT,alt)-1)):(B.mul(B.mul((1100-440),(B.at(G.mais.ALT,alt)-1)),0.5)-92));
idoso=(B.eq(a["idade"],"idoso"));
boneco="";
if(!B.t(sent)){boneco=B.add(boneco,G.E(300,(1092+sobe),B.mul((B.t(fem)?205:((B.eq(R_,"pastor"))?200:215)),k_(1040)),22,"#000",0,0.14));
}
atras_corpo=B.add(G.extra_atras(a["extra"],a["cor2"]),((!B.in_(k,["pano","capuz"]))?G.cabeca_atras(k,corcab):""));
fase=a["fase"];
bal=(((fase!=null))?G.math.sin(B.mul(B.mul(2,G.math.pi),fase)):0);
resp=(((fase!=null))?((1-G.math.cos(B.mul(B.mul(2,G.math.pi),fase)))/2):0);
boneco=B.add(boneco,W(G.F("M264 424 H336 L348 444 L344 522 C322 536 278 536 256 522 L252 444Z",pk["b"])));
boneco=B.add(boneco,(W(atras_corpo)+("<g transform=\"translate(0 "+B.s((B.t(idoso)?12:0))+")\">"+B.s(atras_cab)+"</g>")));
vestir=W(B.add(G.roupa(R_,a["sexo"],pk,a["cor"],a["cor2"],uid,a),G.extra(a["extra"],a["sexo"],a["cor2"])));
det=B.add(G.v3.trapezio(c,corpo,fem),G.v3.detalhes_corpo(corpo,fem));
dx=B.mul((k_(470)-1),72);
padrao=(B.eq(corpo,"medio"));
mover=B.def((function(x,m){return (B.t(dx)?("<g transform=\"translate("+B.f(B.mul(m,dx),".1f")+" 0)\">"+B.s(x)+"</g>"):x);
}),["x", "m"]);
sm=B.def((function(P_,m){return [B.add(P_[0],B.mul(m,dx)),P_[1]];
}),["P_", "m"]);
ombro=((m)=>[(300+B.mul(m,(B.mul(72,k_(470))-10))),488]);
recuo=B.M.get(({["gordinho"]:20,["forte"]:26,["musculoso"]:44}),corpo,0);
parametrico=B.def((function(pose,m){var E2,E_,W2,Wp;;[E_,Wp]=B.it(B.at(({["aceno"]:[[104,664],[83,556]],["haste"]:[[424,664],[479,584]],["abraco"]:[[470,670],[442,624]],["palma"]:[[182,694],[165,661]]}),pose));
;[E2,W2]=B.it([sm(E_,m),sm(Wp,m)]);
if((B.eq(pose,"aceno"))){E2=[(E2[0]-B.mul(B.mul(m,recuo),0.6)),E2[1]];
W2=[(W2[0]-B.mul(m,recuo)),W2[1]];
}
return G.v3.braco(ombro(m),E2,W2,corpo,fem,pk,c,sb,manga,punho);
}),["pose", "m"]);
girar=B.def((function(x,cx,cy,g){return (B.t(g)?("<g transform=\"rotate("+B.f(g,".1f")+" "+B.f(cx,".0f")+" "+B.f(cy,".0f")+")\">"+B.s(x)+"</g>"):x);
}),["x", "cx", "cy", "g"]);
acenar=B.def((function(){var arm,i,inteiro,mao,original,ps;original=B.and((B.eq(R_,"hebreu")),()=>(!B.t(fem)));
inteiro=G.aceno(pk,c,(B.t(original)?null:sb),punho,((B.t(original) && B.t(padrao))?1.04:1.02),0,curta);
i=B.M.index(inteiro,"<g transform=\"translate(83 560)");
;[arm,mao]=B.it([B.sl(inteiro,null,i,null),B.sl(inteiro,i,null,null)]);
if(B.t(a["pulseira"])){ps=G._pulseira_local(a["pulseira"]);
mao=(B.sl(mao,null,(-4),null)+("<g transform=\"translate(0 12)\">"+B.s(ps)+"</g></g>"));
}
if(!B.t(padrao)){return B.add(parametrico("aceno",(-1)),girar(mover(("<g transform=\"translate("+B.s(recuo)+" 0)\">"+B.s(mao)+"</g>"),(-1)),B.add((83-dx),recuo),560,B.mul(bal,13)));
}
return girar(B.add(arm,mao),106,664,B.mul(bal,7));
}),[]);
solto=B.def((function(m,colo=false){var E_,S,Wp,ang,folga,ps;S=ombro(m);
if(B.t(colo)){;[E_,Wp]=B.it([[(300+B.mul(m,B.mul(112,k_(600)))),628],[(300+B.mul(m,58)),700]]);
ang=B.add(B.mul(m,48),B.mul(B.mul(m,bal),1.8));
}else{folga=B.max(0,(B.mul(72,k_(600))-72));
;[E_,Wp]=B.it([[B.add((300+B.mul(m,B.add((118+B.mul(folga,0.9)),B.mul(dx,0.4)))),B.mul(B.mul(m,bal),1.6)),(604-B.mul(resp,1.8))],[B.add((300+B.mul(m,B.add((126+B.mul(folga,1.1)),B.mul(dx,0.3)))),B.mul(B.mul(m,bal),3.0)),(700-B.mul(resp,2.2))]]);
ang=B.add(B.mul((-m),4),B.mul(B.mul(m,bal),2.4));
}
ps=(((m<0))?G._pulseira_pos(a["pulseira"],Wp[0],(Wp[1]-4),ang):"");
return B.add(B.add(G.v3.braco(S,E_,Wp,corpo,fem,pk,c,sb,manga,punho),G.v3.mao_solta(Wp[0],(Wp[1]+4),pk,m,(B.t(fem)?1.35:1.5),ang)),ps);
}),["m", "colo"]);
braco_coracao=B.def((function(m){var E_,S,W_,dy_c,folga,ps;S=ombro(m);
folga=B.max(0,(B.mul(72,k_(590))-72));
dy_c=B.mul((-2.8),resp);
E_=[(300+B.mul(m,B.add((118+B.mul(folga,0.8)),B.mul(dx,0.35)))),(618+B.mul(dy_c,0.5))];
W_=[(300-B.mul(6,m)),(548+dy_c)];
ps=G._pulseira_pos(a["pulseira"],B.add(W_[0],B.mul(4,m)),(W_[1]+8),(((m<0))?58:(-58)));
return B.add(B.add(G.v3.braco(S,E_,W_,corpo,fem,pk,c,sb,manga,punho,m),G.mao_coracao((W_[0]-B.mul(4,m)),(W_[1]-18),pk,m,(B.t(fem)?1.12:1.2))),ps);
}),["m"]);
item=((B.in_(mov,["bencao","atras","oracao","louvor"]))?"nada":a["item"]);
lado_sauda=(((B.eq(mov,"continencia")) && (!B.eq(item,"nada")) && (B.eq(B.M.get(G.POSE,item),"palma")))?1:(-1));
saudar=B.def((function(){var W_,arm,dy,m;m=lado_sauda;
dy=(((B.eq(a["idade"],"idoso"))?12:0)-B.mul(1.8,resp));
;[arm,W_]=B.it(G.v3.braco_sauda(m,dx,dy,corpo,fem,pk,c,sb,manga,punho));
return (arm+("<g transform=\"translate("+B.s(W_[0])+" "+B.s((W_[1]-4))+") scale("+B.s((-m))+" 1) rotate(-34) scale("+B.s((B.t(fem)?1.0:1.12))+")\">"+B.s(G.mao_reta(pk))+"</g>"));
}),[]);
tras="";
frente="";
if(((B.eq(mov,"atras")) && B.t(sent))){frente=B.add(solto((-1),true),solto(1,true));
}else{if((B.eq(mov,"atras"))){g=B.at(G.mais.GROSSO,corpo);
if((B.eq(manga,"curta"))){d_b="M246 436 C206 458 176 520 166 600 C162 640 182 668 214 662 L262 630 L256 490Z";
d_m="M246 436 C214 452 190 488 178 534 L240 554 C248 524 252 496 256 476Z";
uma=B.add(B.add(B.add(G.engrossar(d_b,pk["b"],B.mul(g,0.5),4),G.F("M172 606 C174 646 192 662 214 652 L240 634 C214 644 188 634 172 606Z",pk["s"],0.6)),G.engrossar(d_m,c,g)),G.T("M179 534 L239 553",G.L,3,0.45));
}else{d="M246 436 C206 458 176 526 164 608 C160 650 182 678 216 666 L262 632 L256 496Z";
uma=B.add(G.engrossar(d,c,g),G.F("M172 620 C174 658 194 670 218 656 L242 638 C216 650 188 646 172 620Z",sb));
}
ambos=B.add(W(uma),W(G.espelho(uma)));
tras=(B.t(resp)?("<g transform=\"translate(0 "+B.f(B.mul((-2.2),resp),".2f")+")\">"+B.s(ambos)+"</g>"):ambos);
}else{if((B.eq(mov,"bencao"))){frente=B.add(acenar(),G.espelho(acenar()));
}else{if((B.eq(mov,"louvor"))){f1=B.max(0,(B.mul(72,k_(560))-72));
sway=B.mul(bal,4.5);
lift=B.mul((-6.0),resp);
for(m of B.it([(-1),1])){E_=[(300+B.mul(m,(150+B.mul(f1,0.85)))),(516+B.mul(lift,0.45))];
W_=[B.add((300+B.mul(m,(168+B.mul(f1,0.65)))),B.mul(sway,0.55)),(392+lift)];
ang=B.add(B.mul((-m),8),B.mul(sway,0.9));
frente=B.add(frente,B.add(B.add(G.v3.braco(ombro(m),E_,W_,corpo,fem,pk,c,sb,manga,punho,m),G.mao_louvor(W_[0],(W_[1]+2),pk,m,(B.t(fem)?1.08:1.16),ang)),(((m<0))?G._pulseira_pos(a["pulseira"],B.add(W_[0],B.mul(G.math.sin(G.math.radians(ang)),6)),(W_[1]+5),ang):"")));
}
}else{if((B.eq(mov,"oracao"))){f1=B.max(0,(B.mul(72,k_(580))-72));
dy_or=B.mul((-5.5),resp);
E_L=[(300-(110+B.mul(f1,0.9))),(614+B.mul(dy_or,0.45))];
E_R=[(300+(110+B.mul(f1,0.9))),(614+B.mul(dy_or,0.45))];
W_L=[282,(574+dy_or)];
W_R=[318,(574+dy_or)];
frente=B.add(B.add(B.add(G.v3.braco(ombro((-1)),E_L,W_L,corpo,fem,pk,c,sb,manga,punho,(-1)),G.v3.braco(ombro(1),E_R,W_R,corpo,fem,pk,c,sb,manga,punho,1)),G.mao_oracao(pk,(B.t(fem)?1.04:1.12),dy_or)),G._pulseira_pos(a["pulseira"],272,(580+dy_or),66));
}else{if((B.eq(mov,"coracao_mao"))){if((B.eq(item,"nada"))){frente=B.add(braco_coracao((-1)),solto(1,sent));
}else{;[atras,br]=B.it(G.braco_item(item,pk,c,sb,db,punho,0,curta,fase));
pose=B.at(G.POSE,item);
m=((B.eq(pose,"palma"))?(-1):1);
if(!B.t(padrao)){if((B.eq(pose,"haste"))){i=B.M.index(br,"<g transform=\"translate(489 558)");
br=B.add(parametrico("haste",1),mover(B.sl(br,i,null,null),1));
}else{if((B.eq(pose,"abraco"))){mao=G.mao_abraco(pk,(((curta!=true))?punho:"none"));
i=B.M.index(br,mao);
br=B.add(B.add(parametrico("abraco",1),mover(B.sl(br,null,i,null),1)),mover(mao,1));
}else{base_=G.manga_palma(c,sb,db,0,pk,curta);
br=B.add(parametrico("palma",(-1)),mover(B.sl(br,B.len(base_),null,null),(-1)));
}
}
atras=mover(atras,m);
}
frente=B.add(B.add(atras,braco_coracao((-m))),br);
}
}else{if((B.eq(mov,"continencia"))){if((B.eq(item,"nada"))){frente=solto(1,sent);
}else{;[atras,br]=B.it(G.braco_item(item,pk,c,sb,db,punho,0,curta,fase));
pose=B.at(G.POSE,item);
if(!B.t(padrao)){if((B.eq(pose,"haste"))){i=B.M.index(br,"<g transform=\"translate(489 558)");
br=B.add(parametrico("haste",1),mover(B.sl(br,i,null,null),1));
}else{if((B.eq(pose,"abraco"))){mao=G.mao_abraco(pk,(((curta!=true))?punho:"none"));
i=B.M.index(br,mao);
br=B.add(B.add(parametrico("abraco",1),mover(B.sl(br,null,i,null),1)),mover(mao,1));
}else{base_=G.manga_palma(c,sb,db,0,pk,curta);
br=B.add(parametrico("palma",(-1)),mover(B.sl(br,B.len(base_),null,null),(-1)));
}
}
atras=mover(atras,((B.eq(pose,"palma"))?(-1):1));
}
frente=B.add(atras,br);
}
}else{if((B.eq(item,"nada"))){frente=B.add(acenar(),solto(1,sent));
}else{;[atras,br]=B.it(G.braco_item(item,pk,c,sb,db,punho,0,curta,fase));
pose=B.at(G.POSE,item);
m=((B.eq(pose,"palma"))?(-1):1);
if(!B.t(padrao)){if((B.eq(pose,"haste"))){i=B.M.index(br,"<g transform=\"translate(489 558)");
br=B.add(parametrico("haste",1),mover(B.sl(br,i,null,null),1));
}else{if((B.eq(pose,"abraco"))){mao=G.mao_abraco(pk,(((curta!=true))?punho:"none"));
i=B.M.index(br,mao);
br=B.add(B.add(parametrico("abraco",1),mover(B.sl(br,null,i,null),1)),mover(mao,1));
}else{base_=G.manga_palma(c,sb,db,0,pk,curta);
br=B.add(parametrico("palma",(-1)),mover(B.sl(br,B.len(base_),null,null),(-1)));
}
}
atras=mover(atras,m);
}
lado=B.add(B.add(atras,(((m<0))?G.espelho(acenar()):acenar())),br);
if((B.t(sent) && (B.eq(pose,"haste")))){lado=("<clipPath id=\"hs"+B.s(uid)+"\"><rect x=\"-200\" y=\"-300\" width=\"1000\" height=\""+B.f((1390+sobe),".0f")+"\"/></clipPath><g clip-path=\"url(#hs"+B.s(uid)+")\">"+B.s(lado)+"</g>");
}
frente=lado;
}
}
}
}
}
}
}
}
if(B.t(sent)){vestir=("<clipPath id=\"se"+B.s(uid)+"\"><rect x=\"-200\" y=\"-200\" width=\"1000\" height=\"928\"/></clipPath><g clip-path=\"url(#se"+B.s(uid)+")\">"+B.s(vestir)+"</g>");
boneco=B.add(boneco,B.add(B.add(B.add(B.add(tras,vestir),det),G.colo_sentado(a,pk,corpo,fem,sobe)),frente));
}else{boneco=B.add(boneco,B.add(B.add(B.add(tras,vestir),det),frente));
}
h="";
if((B.in_(k,["pano","capuz"]))){h=B.add(h,G.cabeca_atras(k,corcab));
}
if((B.eq(k,"chapeu"))){h=B.add(h,G.P("M140 144 C196 112 404 112 460 144 C410 132 190 132 140 144Z",B.at(G.PANO,corcab)[1],4));
}
pesc=G.F("M267 342 C267 378 265 404 261 424 C282 448 318 448 339 424 C335 404 333 378 333 342Z",pk["b"]);
pesc=B.add(pesc,((B.eq(a["rosto"],"classico"))?G.F("M265 370 C285 402 315 402 335 370 L335 401 C315 422 285 422 265 401Z",pk["s"]):G.F("M265 366 C285 399 315 399 335 366 L335 396 C315 418 285 418 265 396Z",pk["s"])));
pesc=B.add(pesc,G.T("M267 342 C267 378 265 404 261 424 M333 342 C333 378 335 404 339 424",G.L,4));
pesc=B.add(pesc,B.add(G.T("M282 374 C280 398 276 414 270 426 M318 374 C320 398 324 414 330 426",pk["l"],2.5,0.28),G.T("M291 425 Q300 431 309 425",pk["s"],2.2,0.42)));
nk=(B.at(G.v3.PESCOCO,corpo)/B.at(G.v3.CABECA_SX,corpo));
h=B.add(h,((!B.eq(nk,1))?("<g transform=\"translate(300 0) scale("+B.s(nk)+" 1) translate(-300 0)\">"+B.s(pesc)+"</g>"):pesc));
;[ox,oy,rx,ry]=B.it(f["orelha"]);
_orelha=B.def((function(cx,m){var d,dc;d=("M"+B.f((cx-B.mul(B.mul(m,rx),0.18)),".1f")+" "+B.f((oy-B.mul(ry,0.96)),".1f")+" C"+B.f(B.add(cx,B.mul(B.mul(m,rx),0.82)),".1f")+" "+B.f((oy-B.mul(ry,1.04)),".1f")+" "+B.f(B.add(cx,B.mul(B.mul(m,rx),1.04)),".1f")+" "+B.f((oy-B.mul(ry,0.28)),".1f")+" "+B.f(B.add(cx,B.mul(B.mul(m,rx),0.86)),".1f")+" "+B.f(B.add(oy,B.mul(ry,0.36)),".1f")+" C"+B.f(B.add(cx,B.mul(B.mul(m,rx),0.72)),".1f")+" "+B.f(B.add(oy,B.mul(ry,0.92)),".1f")+" "+B.f(B.add(cx,B.mul(B.mul(m,rx),0.2)),".1f")+" "+B.f(B.add(oy,B.mul(ry,1.04)),".1f")+" "+B.f((cx-B.mul(B.mul(m,rx),0.22)),".1f")+" "+B.f(B.add(oy,B.mul(ry,0.72)),".1f")+"Z");
dc=("M"+B.f(B.add(cx,B.mul(B.mul(m,rx),0.05)),".1f")+" "+B.f((oy-B.mul(ry,0.62)),".1f")+" C"+B.f(B.add(cx,B.mul(B.mul(m,rx),0.66)),".1f")+" "+B.f((oy-B.mul(ry,0.58)),".1f")+" "+B.f(B.add(cx,B.mul(B.mul(m,rx),0.68)),".1f")+" "+B.f(B.add(oy,B.mul(ry,0.36)),".1f")+" "+B.f(B.add(cx,B.mul(B.mul(m,rx),0.1)),".1f")+" "+B.f(B.add(oy,B.mul(ry,0.56)),".1f")+" C"+B.f(B.add(cx,B.mul(B.mul(m,rx),0.28)),".1f")+" "+B.f(B.add(oy,B.mul(ry,0.16)),".1f")+" "+B.f(B.add(cx,B.mul(B.mul(m,rx),0.24)),".1f")+" "+B.f((oy-B.mul(ry,0.22)),".1f")+" "+B.f(B.add(cx,B.mul(B.mul(m,rx),0.05)),".1f")+" "+B.f((oy-B.mul(ry,0.62)),".1f")+"Z");
return B.add(B.add(B.add(G.P(d,pk["b"],4),G.F(dc,pk["s"],0.34)),G.T(("M"+B.f(B.add(cx,B.mul(B.mul(m,rx),0.32)),".1f")+" "+B.f((oy-B.mul(ry,0.48)),".1f")+" C"+B.f(B.add(cx,B.mul(B.mul(m,rx),0.64)),".1f")+" "+B.f((oy-B.mul(ry,0.14)),".1f")+" "+B.f(B.add(cx,B.mul(B.mul(m,rx),0.52)),".1f")+" "+B.f(B.add(oy,B.mul(ry,0.38)),".1f")+" "+B.f(B.add(cx,B.mul(B.mul(m,rx),0.16)),".1f")+" "+B.f(B.add(oy,B.mul(ry,0.46)),".1f")),pk["s"],2.3,0.68)),G.T(("M"+B.f(B.add(cx,B.mul(B.mul(m,rx),0.14)),".1f")+" "+B.f((oy-B.mul(ry,0.8)),".1f")+" Q"+B.f(B.add(cx,B.mul(B.mul(m,rx),0.76)),".1f")+" "+B.f((oy-B.mul(ry,0.68)),".1f")+" "+B.f(B.add(cx,B.mul(B.mul(m,rx),0.8)),".1f")+" "+B.f((oy-B.mul(ry,0.12)),".1f")),pk["l"],2.2,0.44));
}),["cx", "m"]);
h=B.add(h,B.add(B.add(_orelha(ox,(-1)),_orelha((600-ox),1)),G.P(f["d"],pk["b"],4.5)));
;[bx,by,brx,bry]=B.it(f["brilho"]);
;[rxx,ryy,op]=B.it(f["rubor"]);
if((B.eq(a["idade"],"jovem"))){op=B.min(0.65,B.mul(op,1.65));
ryy=(ryy+6);
}
h=(h+("<radialGradient id=\"fl"+B.s(uid)+"\"><stop offset=\"0\" stop-color=\""+B.s(pk["l"])+"\" stop-opacity=\".46\"/><stop offset=\".6\" stop-color=\""+B.s(pk["l"])+"\" stop-opacity=\".18\"/><stop offset=\"1\" stop-color=\""+B.s(pk["l"])+"\" stop-opacity=\"0\"/></radialGradient><radialGradient id=\"fr"+B.s(uid)+"\"><stop offset=\"0\" stop-color=\""+B.s(pk["rubor"])+"\" stop-opacity=\""+B.f(op,".2f")+"\"/><stop offset=\"1\" stop-color=\""+B.s(pk["rubor"])+"\" stop-opacity=\"0\"/></radialGradient>"));
h=B.add(h,B.add(B.add(G.F(f["sombra"],pk["s"],f["op"]),G.E(bx,by,brx,bry,("url(#fl"+B.s(uid)+")"),0,1)),G.E(300,(f["queixo"]-13),24,6.5,pk["l"],0,0.19)));
;[bar,bigode]=B.it(G.barba(bk,cor_bar,f));
barbudo=(B.in_(bk,["cheia","longa","curta","bigode"]));
gb=(((a["grisBarba"]==null))?a["grisalho"]:a["grisBarba"]);
bar=G.v3.grisalhar(bar,B.at(G.CAB,cor_bar)[0],gb,("b"+B.s(uid)),[[218,300],[382,300]],70,true);
bigode=B.kw(G.v3.grisalhar,[bigode,B.at(G.CAB,cor_bar)[0],((B.eq(gb,"temporas"))?"":gb),("m"+B.s(uid))],{"barba":true});
boc=G.boca(a["boca"],a["labios"],pk,fem,barbudo,bk);
if((B.eq(a["idade"],"jovem"))){boc=("<g transform=\"translate(300 322) scale(.9) translate(-300 -326)\">"+B.s(boc)+"</g>");
}
if((B.eq(bk,"rala"))){bar=("<clipPath id=\"r"+B.s(uid)+"\"><path d=\""+B.s(f["d"])+"\"/></clipPath><g clip-path=\"url(#r"+B.s(uid)+")\">"+B.s(bar)+"</g>");
}
h=B.add(h,B.add(bar,(((B.eq(bk,"cheia")) && (B.eq(a["boca"],"dentes")))?B.add(boc,bigode):B.add(bigode,boc))));
;[nome,rx,ry,iris,ey,ex,forma,dobra]=B.it(B.at(G.OLHOS,a["olho"]));
if((B.eq(a["idade"],"jovem"))){;[rx,ry,iris,ey]=B.it([B.mul(rx,1.17),B.mul(ry,1.2),B.mul(iris,1.2),(ey+6)]);
}
pisca=B.and(((a["fase"]!=null)),()=>((0.46<a["fase"])&&(a["fase"]<0.56)));
h=B.add(h,B.M.join("",(()=>{const __r=[];for(const [x,m] of B.it([[ex,(-1)],[(600-ex),1]])){__r.push(G.olho(x,ey,rx,ry,iris,B.at(G.OLHO_COR,a["corOlho"]),pk,forma,m,a["cilios"],uid,G.v3.desvio(a["estrabismo"],m,B.or(iris,()=>10)),pisca));}return __r;})()));
if(B.t(dobra)){for([x,m] of B.it([[ex,(-1)],[(600-ex),1]])){h=B.add(h,G.T(("M"+B.s((x-B.mul(rx,0.9)))+" "+B.s(B.add((ey-B.mul(ry,0.95)),((B.eq(forma,"p"))?B.mul((-4),m):0)))+" C"+B.s((x-B.mul(rx,0.4)))+" "+B.s(((ey-ry)-9))+" "+B.s(B.add(x,B.mul(rx,0.4)))+" "+B.s(((ey-ry)-9))+" "+B.s(B.add(x,B.mul(rx,0.9)))+" "+B.s(B.add((ey-B.mul(ry,0.95)),((B.eq(forma,"p"))?B.mul(4,m):0)))),pk["s"],3,0.75));
}
}
nz=G.nariz(a["nariz"],pk);
if((B.eq(a["idade"],"jovem"))){nz=("<g transform=\"translate(300 282) scale(.74) translate(-300 -276)\">"+B.s(nz)+"</g>");
}
h=B.add(h,B.add(G.sobrancelha(a["sobr"],cor_sob),nz));
if(B.t(a["argola"])){x=B.M.get(({["largo"]:281,["redondo"]:284}),a["nariz"],289);
h=B.add(h,(("<circle cx=\""+B.s(x)+"\" cy=\"297\" r=\"7.2\" fill=\"none\" stroke=\""+B.s(G.L)+"\" stroke-width=\"4.2\"/><circle cx=\""+B.s(x)+"\" cy=\"297\" r=\"7.2\" fill=\"none\" stroke=\"#E9C35A\" stroke-width=\"2.2\"/>")+G.E((x-2.4),292.6,1.6,1.6,"#FFF8D0",0,0.9)));
}
rw=(((B.eq(rxx,236)) && (B.eq(a["rosto"],"classico")))?24:22);
h=B.add(h,B.add(G.E(rxx,ryy,rw,13,("url(#fr"+B.s(uid)+")"),0,1),G.E((600-rxx),ryy,rw,13,("url(#fr"+B.s(uid)+")"),0,1)));
h=B.add(h,G.marcas(a["marcas"],pk));
if(((B.eq(k,"tiara")) && (B.eq(a["cabelo"],"tranca")))){cap=G.v3.grisalhar(G.calota(...B.it(B.at(G.CAB,a["corCab"]))),base_cab,a["grisalho"],("t"+B.s(uid)));
h=B.add(h,B.add(B.add(cap,G.cabeca_frente(k,corcab,a["cor2"])),G.v3.grisalhar(G.tranca(...B.it(B.at(G.CAB,a["corCab"]))),base_cab,((B.eq(a["grisalho"],"temporas"))?"":a["grisalho"]),("u"+B.s(uid)))));
}else{h=B.add(h,B.add(frente_cab,G.cabeca_frente(k,corcab,a["cor2"])));
}
if((B.eq(a["idade"],"idoso"))){h=B.add(h,G.v3.rugas(pk,f["queixo"]));
}
h=B.add(h,G.v3.oculos(a["oculos"],a["corOculos"],a["lente"],ex,ey));
if((!B.in_(k,G.COBRE))){h=B.add(h,G.brincos(a["brincos"],f));
}
hx=B.at(G.v3.CABECA_SX,corpo);
hy=1.02;
if((B.eq(a["idade"],"jovem"))){hx=B.mul(hx,1.13);
hy=B.mul(hy,1.035);
}
if(((B.eq(corpo,"gordinho")) && (B.in_(bk,["sem","bigode","bigode_fino","rala","costeletas"])))){h=B.add(h,G.T(("M264 "+B.s((f["queixo"]+12))+" Q300 "+B.s((f["queixo"]+32))+" 336 "+B.s((f["queixo"]+12))),G.L,3,0.45));
}
htilt=0;
hbob=0;
if(((fase!=null))){if((B.eq(mov,"oracao"))){htilt=B.mul(2.5,resp);
hbob=B.mul(2.2,resp);
}else{if((B.eq(mov,"louvor"))){htilt=B.mul((-2.2),bal);
hbob=B.mul((-2.4),resp);
}else{if((B.eq(mov,"coracao_mao"))){htilt=B.mul(2.2,resp);
hbob=B.mul(1.2,resp);
}else{if((B.eq(mov,"alegria"))){htilt=B.mul(3.0,bal);
hbob=B.mul((-1.8),B.abs(bal));
}else{if((B.eq(mov,"continencia"))){hbob=B.mul((-1.0),resp);
}else{htilt=B.mul(1.8,bal);
hbob=B.mul((-1.6),resp);
}
}
}
}
}
}
h_anim=((B.t(htilt) || B.t(hbob))?("<g transform=\"translate(0 "+B.f(hbob,".2f")+") rotate("+B.f(htilt,".2f")+" 300 380)\">"+B.s(h)+"</g>"):h);
boneco=(boneco+("<g transform=\"translate(300 "+B.s((B.t(idoso)?432:420))+") scale("+B.f(B.mul(1.02,hx),".3f")+" "+B.f(hy,".3f")+") translate(-300 -420)\">"+B.s(h_anim)+"</g>"));
if((B.eq(mov,"continencia"))){sd=saudar();
boneco=B.add(boneco,(B.t(hbob)?("<g transform=\"translate(0 "+B.f(hbob,".2f")+")\">"+B.s(sd)+"</g>"):sd));
}
if(((B.eq(a["idade"],"jovem")) && !B.t(sent))){boneco=("<g transform=\"translate(300 1092) scale(.92 .91) translate(-300 -1092)\">"+B.s(boneco)+"</g>");
}
pulo=((B.eq(mov,"alegria"))?(-46):0);
if(B.t(pulo)){boneco=B.M.replace(boneco,"opacity=\"0.14\"","opacity=\"0.07\"");
}
if(((fase!=null))){if((B.eq(mov,"alegria"))){pulo=B.mul((-46),B.abs(G.math.sin(B.mul(B.mul(2,G.math.pi),fase))));
}else{pulo=(B.mul((-4),(1-G.math.cos(B.mul(B.mul(2,G.math.pi),fase))))/2);
}
}
if((((fase!=null)) && (B.eq(mov,"alegria")) && !B.t(sent))){sombra_chao=B.M.search(G.re,"<ellipse[^>]*opacity=\"0.07\"[^>]*/>",boneco);
if(B.t(sombra_chao)){boneco=B.M.replace(boneco,B.M.group(sombra_chao,0),"");
s=(s+("<g transform=\"translate(0 "+B.f((-sobe),".1f")+")\">"+B.s(B.M.group(sombra_chao,0))+"</g>"));
}
}
if((B.t(sobe) || B.t(pulo))){boneco=("<g transform=\"translate(0 "+B.f((pulo-sobe),".1f")+")\">"+B.s(boneco)+"</g>");
}
ef=G.mais.efeito(a["efeito"],fase);
if(B.t(sent)){s=B.add(s,G.v3.cadeira_atras());
}
s=B.add(s,boneco);
if(B.t(a["ovelha"])){s=(s+("<g transform=\"translate("+B.s((B.t(sent)?118:116))+" 1038) scale(1.4)\">"+B.s(G.ovelha(0,0))+"</g>"));
}
s=B.add(s,ef);
if((B.eq(mov,"alegria"))){arcos=G.T("M70 1030 q-26 26 -6 60 M530 1030 q26 26 6 60 M110 1064 q-10 14 0 30 M490 1064 q10 14 0 30","#C29B52",9,(((fase!=null))?(0.55+B.mul(0.45,B.abs(bal))):1));
s=B.add(s,(((fase!=null))?("<g transform=\"translate(0 "+B.f(B.mul((-6),B.abs(bal)),".1f")+")\">"+B.s(arcos)+"</g>"):arcos));
}
return s;
}),["cfg", "partes"]);
G.fundo_app=B.def((function(k){var f,n,x;f=B.M.replace(B.at(G.FUNDOS,k),"<rect x=\"-90\" width=\"480\" height=\"420\"","<rect x=\"-90\" y=\"-40\" width=\"480\" height=\"460\"");
if((B.eq(k,"templo"))){for([x,n] of B.it([[6,56],[12,62],[28,78],[(-2),48],[256,206],[262,212],[278,228],[248,198]])){f=B.M.replace(f,("<rect x=\""+B.s(x)+"\" y=\""),("<rect x=\""+B.s(n)+"\" y=\""));
}
}
return B.M.replace(B.M.replace(B.M.replace(f,"cx=\"262\" cy=\"70\" r=\"24\"","cx=\"214\" cy=\"70\" r=\"22\""),"cx=\"62\" cy=\"64\" r=\"22\"","cx=\"96\" cy=\"66\" r=\"20\""),"cx=\"72\" cy=\"56\" r=\"20\"","cx=\"105\" cy=\"59\" r=\"18\"");
}),["k"]);
G.colo_sentado=B.def((function(a,pk,corpo,fem,sobe){var R_,atual,barra,cc,cor,cs,longa,s,vest;R_=a["roupa"];
atual=(B.in_(R_,G.roupas.ATUAIS));
if((!B.t(fem) && B.t(atual))){cc=(B.t(a["corCalca"])?B.at(G.PANO,a["corCalca"]):((B.in_(R_,["social","terno_slim","terno_classico"]))?B.at(G.PANO,a["cor"]):(((B.in_(R_,["camiseta","jaqueta"])) || (B.eq(a["calca"],"jeans")))?G.PANO["jeans"]:B.at(G.PANO,a["cor2"]))));
s=B.add(G.v3.colo_calca(cc[0],cc[1],corpo),G.v3.sapatos_sentado("calca",((B.eq(R_,"camiseta"))?"#F1EEE8":"#201512"),pk,corpo));
}else{if(B.t(atual)){vest=B.or(B.M.startswith(R_,"vestido"),()=>(B.in_(R_,["social","blazer"])));
cs=(B.t(a["corSaia"])?B.at(G.PANO,a["corSaia"]):(B.t(vest)?B.at(G.PANO,a["cor"]):B.at(G.PANO,((B.in_(R_,["polo","camiseta"]))?"jeans":a["cor2"]))));
longa=B.or((B.in_(R_,["vestido_longo","vestido_social","sueter","jaqueta"])),()=>(B.eq(a["saia"],"longa")));
barra=cs[1];
}else{cs=B.at(G.PANO,a["cor"]);
longa=true;
barra="#E2B654";
if(((B.in_(R_,G.roupas.MANGA_COR)) && !B.t(fem))){cor=B.at(G.roupas.MANGA_COR,R_);
cs=[cor,G.v3.mix(cor,"#1A0A05",0.3),G.v3.mix(cor,"#FFFFFF",0.25)];
}
}
s=B.add(G.v3.colo_saia(cs[0],cs[1],cs[2],barra,pk,corpo,longa),G.v3.sapatos_sentado((B.t(atual)?"saia":"sandalia"),"#3A1C14",pk,corpo));
}
return ("<g transform=\"translate(0 "+B.f(sobe,".1f")+")\">"+B.s(G.v3.pousa_pes())+B.s(s)+B.s(G.v3.apoios())+"</g>");
}),["a", "pk", "corpo", "fem", "sobe"]);
G.VB=[10,20,580,1100];
G.avatar=B.def((function(cfg,vb=null,w=null,h=null){vb=B.or(vb,()=>G.VB);
w=B.or(w,()=>vb[2]);
h=B.or(h,()=>vb[3]);
return ("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\""+B.s(vb[0])+" "+B.s(vb[1])+" "+B.s(vb[2])+" "+B.s(vb[3])+"\" width=\""+B.s(w)+"\" height=\""+B.s(h)+"\">"+B.s(G.figura(cfg))+"</svg>");
}),["cfg", "vb", "w", "h"]);
return G;})();
$m.prontos=(function(){const G={};$m.prontos=G;
G.TRACOS=({["oriente"]:["Oriente Médio",({"rosto":"classico","pele":"morena","olho":"amendoado","corOlho":"castanho","sobr":"grossa","nariz":"marcado","labios":"medios","corCab":"escuro"})],["africano"]:["Africano",({"rosto":"oval","pele":"negra","olho":"grande","corOlho":"escuro","sobr":"natural","nariz":"largo","labios":"carnudos","corCab":"preto"})],["asiatico"]:["Oriental",({"rosto":"suave","pele":"rosada","olho":"oriental","corOlho":"escuro","sobr":"suave","nariz":"pequeno","labios":"medios","corCab":"preto"})],["europeu"]:["Europeu",({"rosto":"oval","pele":"clara","olho":"redondo","corOlho":"azul","sobr":"fina","nariz":"fino","labios":"finos","corCab":"loiro"})],["indigena"]:["Indígena",({"rosto":"redondo","pele":"dourada","olho":"puxado","corOlho":"escuro","sobr":"reta","nariz":"natural","labios":"carnudos","corCab":"preto"})],["indiano"]:["Indiano",({"rosto":"classico","pele":"escura","olho":"aberto","corOlho":"escuro","sobr":"cheia","nariz":"aquilino","labios":"carnudos","corCab":"preto"})]});
G.traco=B.def((function(k,sexo){var c;c=({...B.at(G.TRACOS,k)[1],});
if((B.eq(sexo,"f"))){;B.M.update(c,{"cilios":"curtos","cabelo":B.at(({["africano"]:"cacho_longo",["asiatico"]:"franja_longa",["europeu"]:"ondas",["indigena"]:"longo",["indiano"]:"duas_trancas",["oriente"]:"ondas"}),k)});
}else{;B.M.update(c,{"cabelo":B.at(({["africano"]:"cacho_curto",["asiatico"]:"social",["europeu"]:"repartido",["indigena"]:"medio",["indiano"]:"para_tras",["oriente"]:"ondulado"}),k)});
}
return c;
}),["k", "sexo"]);
G.PERSONAGENS=({["m"]:({["profeta"]:["Profeta","hebreu","manto","terra","linho","cajado",({"barba":"cheia"})],["apostolo"]:["Apóstolo","apostolo","nada","oliva","linho","pergaminho",({"barba":"curta"})],["rei"]:["Rei","rei","coroa","azul","purpura","nada",({"barba":"cheia"})],["sacerdote"]:["Sacerdote","sacerdote","mitra","azul","vinho","shofar",({"barba":"longa"})],["levita"]:["Levita","linho","faixa","branco","azul","harpa",({"barba":"curta"})],["pastor"]:["Pastor de ovelhas","pastor","pano","oliva","ocre","cajado",({"barba":"curta","ovelha":true})],["filisteu"]:["Filisteu","filisteu","penacho","purpura","vinho","espada",({"barba":"sem"})]}),["f"]:({["profeta"]:["Profetisa","profetisa","manto","oliva","linho","pergaminho",({})],["apostolo"]:["Discípula","manto","nada","terra","linho","cesta",({})],["rei"]:["Rainha","rainha","coroa","purpura","vinho","nada",({"brincos":"gota"})],["juiza"]:["Juíza","grego","louros","vinho","bege","pergaminho",({})],["levita"]:["Levita","linho","faixa","branco","azul","pandeiro",({})],["pastor"]:["Pastora de ovelhas","pastor","pano","oliva","ocre","cajado",({"ovelha":true})],["filisteu"]:["Filisteia","filisteu","penacho","purpura","vinho","espada",({})]})});
G.personagem=B.def((function(k,sexo){var cab,cor,cor2,ex,item,n,roupa;;[n,roupa,cab,cor,cor2,item,ex]=B.it(B.at(B.at(G.PERSONAGENS,sexo),k));
return ({"roupa":roupa,"cabeca":cab,"cor":cor,"cor2":cor2,"item":item,...ex});
}),["k", "sexo"]);
return G;})();
self.AV=$m;
})();
