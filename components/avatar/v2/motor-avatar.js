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
G.L="#35190F";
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
G.engrossar=B.def((function(d,cor,g,w=4.5){if(!B.t(g)){return G.P(d,cor,w);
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
G.CAB_M_NOVOS=({["raspado"]:"Raspado",["degrade"]:"Degradê",["social"]:"Social de lado",["para_tras"]:"Para trás",["repartido"]:"Repartido ao meio",["entradas"]:"Com entradas",["ralo"]:"Calvo com fios",["moicano"]:"Moicano baixo",["crespo"]:"Crespo curto",["cacho_curto"]:"Cachos curtos",["dreads"]:"Dreads",["coque_m"]:"Coque samurai"});
G.CAB_F_NOVOS=({["pixie"]:"Curtinho",["chanel_franja"]:"Chanel com franja",["franja_longa"]:"Longo com franja",["lateral"]:"Longo de lado",["meio_preso"]:"Meio preso",["coque_baixo"]:"Coque baixo",["rabo_alto"]:"Rabo alto",["duas_trancas"]:"Duas tranças",["nago"]:"Tranças nagô",["puffs"]:"Dois coques afro",["cacho_longo"]:"Cacheado longo",["crespo_f"]:"Crespo curto"});
G._calota=B.def((function(c,cl,d,riscos=[]){return B.add(G.P(d,c,4.5),B.M.join("",(()=>{const __r=[];for(const r of B.it(riscos)){__r.push(G.T(r,cl,5));}return __r;})()));
}),["c", "cl", "d", "riscos"]);
G._bolas=B.def((function(pts,bojo){var d,dx,dy,n,nx,ny,x0,x1,y0,y1;d=("M"+B.s(pts[0][0])+" "+B.s(pts[0][1]));
for([[x0,y0],[x1,y1]] of B.it(B.zip(pts,B.sl(pts,1,null,null)))){;[dx,dy]=B.it([(x1-x0),(y1-y0)]);
n=G.math.hypot(dx,dy);
;[nx,ny]=B.it([B.mul((dy/n),bojo),B.mul(((-dx)/n),bojo)]);
d=(d+(" C"+B.f(B.add(x0,nx),".1f")+" "+B.f(B.add(y0,ny),".1f")+" "+B.f(B.add(x1,nx),".1f")+" "+B.f(B.add(y1,ny),".1f")+" "+B.s(x1)+" "+B.s(y1)));
}
return d;
}),["pts", "bojo"]);
G._cc=B.def((function(lista,cl){return B.M.join("",(()=>{const __r=[];for(const [x,y,r] of B.it(lista)){__r.push(G.T(("M"+B.s((x-r))+" "+B.s((y+3))+" C"+B.s((x-r))+" "+B.s((y-r))+" "+B.s(B.add(x,r))+" "+B.s((y-r))+" "+B.s(B.add(x,B.mul(r,0.8)))+" "+B.s((y+2))+" C"+B.s(B.add(x,B.mul(r,0.6)))+" "+B.s(B.add(y,B.mul(r,0.7)))+" "+B.s((x-B.mul(r,0.2)))+" "+B.s(B.add(y,B.mul(r,0.6)))+" "+B.s((x-B.mul(r,0.1)))+" "+B.s(y)),cl,4.5));}return __r;})());
}),["lista", "cl"]);
G._lados=B.def((function(c,op=0.5){return B.add(G.F("M205 250 C196 200 200 160 224 140 L236 160 C222 180 216 205 214 232 L212 262Z",c,op),G.F("M395 250 C404 200 400 160 376 140 L364 160 C378 180 384 205 386 232 L388 262Z",c,op));
}),["c", "op"]);
G._pontos=B.def((function(c,x0,x1,y0,y1,passo,dentro){var j,s,x,y;s="";
j=0;
y=y0;
while(((y<y1))){x=B.add(x0,(B.mul(B.mod(j,2),passo)/2));
while(((x<x1))){if(B.t(dentro(x,y))){s=B.add(s,G.E(x,y,1.7,1.7,c,0,0.75));
}
x=B.add(x,passo);
}
y=B.add(y,B.mul(passo,0.85));
j=(j+1);
}
return s;
}),["c", "x0", "x1", "y0", "y1", "passo", "dentro"]);
G.FUNDO_LONGO="M300 70 C200 68 172 150 176 236 C178 330 168 420 156 500 C192 524 240 512 260 490 L340 490 C360 512 408 524 444 500 C432 420 422 330 424 236 C428 150 400 68 300 70Z";
G.CALOTA="M197 250 C182 138 228 80 300 80 C372 80 418 138 403 250 C396 204 384 176 356 152 C338 176 290 190 246 182 C270 172 290 156 300 136 C272 160 232 176 214 194 C204 208 200 228 197 250Z";
G.CURTO="M202 236 C186 130 232 82 300 82 C368 82 414 130 398 236 C392 206 388 186 376 170 C344 182 270 182 228 160 C214 178 208 204 202 236Z";
G.REPUXADO="M202 232 C188 130 232 78 300 78 C368 78 412 130 398 232 C392 190 380 152 340 138 C316 130 284 130 260 138 C220 152 208 190 202 232Z";
G.FRANJA="M199 270 C182 138 228 80 300 80 C372 80 418 138 401 270 C394 228 390 200 386 180 C356 190 332 184 320 176 C308 188 290 190 276 180 C256 190 232 188 216 180 C210 204 206 232 199 270Z";
G.cabelo_novo=B.def((function(k,c,cl,tranca){var atras,cx,d,dx,f,fim,fora,m,pts,t,v,x,x0,x1;if((B.eq(k,"raspado"))){d="M205 214 C198 134 244 100 300 100 C356 100 402 134 395 214 C388 176 374 152 352 142 C320 132 280 132 248 142 C226 152 212 176 205 214Z";
return ["",B.add(B.add(G.F(d,c,0.55),G._pontos(c,208,394,106,212,11,((x,y)=>B.and(((B.add(Math.pow(((x-300)/94),2),Math.pow(((y-200)/97),2))<1)),()=>B.or(((y<138)),()=>((B.abs((x-300))>(62+B.mul((y-138),0.35))))))))),G.T("M250 142 C280 132 320 132 350 142",c,3,0.7))];
}
if((B.eq(k,"degrade"))){d="M222 170 C210 112 250 78 306 78 C360 76 394 114 378 170 C358 142 332 136 300 138 C270 138 244 148 222 170Z";
return ["",B.add(B.add(B.add(G._lados(c),G.P(d,c,4.5)),G.T("M246 126 C272 96 322 90 362 110",cl,5)),G.T("M236 148 C262 128 294 120 326 120",cl,4))];
}
if((B.eq(k,"social"))){return ["",B.add(G._calota(c,cl,G.CURTO,["M266 100 C300 118 340 122 380 150","M258 98 C236 114 222 136 214 164"]),G.T("M262 92 C258 118 250 140 240 160","#F3D9C0",4,0.8))];
}
if((B.eq(k,"para_tras"))){return ["",B.add(G.P(G.REPUXADO,c,4.5),B.M.join("",(()=>{const __r=[];for(const d of B.it(["M232 158 C244 120 268 98 298 90","M268 134 C278 110 300 96 328 92","M308 132 C326 108 346 100 366 108","M346 140 C364 122 378 124 388 140"])){__r.push(G.T(d,cl,4.5));}return __r;})()))];
}
if((B.eq(k,"repartido"))){d="M200 264 C180 140 230 78 300 90 C370 78 420 140 400 264 C392 212 382 176 344 156 C322 146 308 128 300 110 C292 128 278 146 256 156 C218 176 208 212 200 264Z";
return ["",B.add(G.P(d,c,4.5),G.T("M286 104 C250 112 220 150 212 196 M314 104 C350 112 380 150 388 196",cl,5))];
}
if((B.eq(k,"entradas"))){d="M204 240 C188 130 238 86 300 86 C362 86 412 130 396 240 C390 200 386 172 372 152 C352 112 338 116 328 134 C318 150 308 142 300 154 C292 142 282 150 272 134 C262 116 248 112 228 152 C214 172 210 200 204 240Z";
return ["",B.add(G.P(d,c,4.5),G.T("M262 112 C280 100 320 100 340 112",cl,5))];
}
if((B.eq(k,"ralo"))){f=B.add(G.P("M206 270 C190 230 192 180 214 154 C216 180 216 200 228 208 C214 214 212 244 206 270Z",c,4),G.P("M394 270 C410 230 408 180 386 154 C384 180 384 200 372 208 C386 214 388 244 394 270Z",c,4));
for(d of B.it(["M250 128 C270 100 310 100 330 108","M246 140 C276 112 320 114 350 126","M266 118 C296 96 336 102 356 118"])){f=B.add(f,G.T(d,c,3.5,0.9));
}
return ["",f];
}
if((B.eq(k,"moicano"))){d="M246 160 C234 114 258 74 308 66 C344 76 366 112 354 160 C326 140 274 140 246 160Z";
return ["",B.add(B.add(B.add(B.add(G._lados(c,0.45),G.F("M224 140 C240 110 264 102 270 104 L264 142 C250 146 238 152 230 160Z",c,0.45)),G.F("M376 140 C360 110 336 102 330 104 L336 142 C350 146 362 152 370 160Z",c,0.45)),G.P(d,c,4.5)),G.T("M272 138 C266 112 278 92 296 82 M302 136 C300 110 310 90 324 80 M332 140 C338 118 336 102 330 92",cl,4.5))];
}
if((B.eq(k,"crespo"))){pts=[[204,232],[200,196],[206,162],[222,132],[244,110],[270,96],[300,92],[330,96],[356,110],[378,132],[394,162],[400,196],[396,232]];
d=(G._bolas(pts,7)+" C388 196 378 174 362 164 C330 154 270 154 238 164 C222 174 212 196 204 232Z");
return ["",B.add(G.P(d,c,4),G._pontos(cl,214,390,108,166,16,((x,y)=>((B.add(Math.pow(((x-300)/88),2),Math.pow(((y-200)/98),2))<0.92)))))];
}
if((B.eq(k,"cacho_curto"))){pts=[[226,166],[214,136],[234,108],[262,86],[296,78],[332,82],[362,98],[384,124],[382,154],[374,166]];
d=(G._bolas(pts,14)+" C350 150 330 160 304 150 C280 162 250 148 226 166Z");
return ["",B.add(B.add(G._lados(c,0.6),G.P(d,c,4.5)),G._cc([[244,128,11],[274,106,11],[308,102,11],[342,112,11],[362,138,9],[288,134,9],[322,134,9]],cl))];
}
if((B.eq(k,"dreads"))){atras="";
for([x0,x1,fim] of B.it([[214,182,400],[236,208,420],[364,392,420],[386,418,400],[204,170,350],[396,430,350]])){d=("M"+B.s(x0)+" 150 C"+B.s(x1)+" 220 "+B.s(B.add(x1,(((x0<300))?8:(-8))))+" 300 "+B.s(x1)+" "+B.s(fim));
atras=B.add(atras,B.add(B.add(G.T(d,G.L,25),G.T(d,c,17)),G.T(d,cl,3,0.8)));
}
f=G.P(G.CURTO,c,4.5);
for(d of B.it(["M230 168 C224 130 250 100 280 90","M258 176 C256 134 272 108 294 92","M298 176 C298 140 302 108 310 90","M340 176 C346 140 336 110 320 92","M374 176 C384 140 364 108 342 94"])){f=B.add(f,B.add(B.add(G.T(d,G.L,14),G.T(d,c,8)),G.T(d,cl,2.5)));
}
for([x,fim] of B.it([[208,262],[392,262]])){d=("M"+B.s(B.add(x,(((x<300))?10:(-10))))+" 166 C"+B.s((x-(((x<300))?6:(-6))))+" 196 "+B.s((x-(((x<300))?4:(-4))))+" 230 "+B.s(x)+" "+B.s(fim));
f=B.add(f,B.add(B.add(G.T(d,G.L,19),G.T(d,c,12)),G.T(d,cl,3)));
}
return [atras,f];
}
if((B.eq(k,"coque_m"))){atras=B.add(G.E(300,66,32,30,c,5),G.T("M280 62 q20-20 40 0",cl,5));
return [atras,B.add(B.add(G._lados(c,0.6),G._calota(c,cl,G.REPUXADO,["M240 132 C262 104 284 92 298 88","M360 132 C338 104 316 92 302 88"])),G.T("M272 82 q28 12 56 0","#6B3A1E",8))];
}
if((B.eq(k,"pixie"))){atras=G.P("M300 76 C216 76 184 146 188 232 C190 270 196 300 214 322 L252 300 L348 300 L386 322 C404 300 410 270 412 232 C416 146 384 76 300 76Z",c,5);
d="M200 270 C182 140 230 80 300 80 C372 80 420 138 400 272 C392 232 386 206 378 190 C350 200 318 196 292 182 C270 196 240 200 220 196 C210 214 206 240 200 270Z";
return [atras,G._calota(c,cl,d,["M366 120 C330 108 286 128 236 182","M380 146 C350 150 316 166 290 180"])];
}
if((B.eq(k,"chanel_franja"))){atras=G.P("M300 72 C204 72 176 148 180 232 C182 280 180 320 164 348 C190 374 236 372 256 344 L344 344 C364 372 410 374 436 348 C420 320 418 280 420 232 C424 148 396 72 300 72Z",c,5);
return [atras,G._calota(c,cl,G.FRANJA,["M250 118 q-10 24-18 46","M304 108 v54","M356 120 q10 22 16 44"])];
}
if((B.eq(k,"franja_longa"))){atras=B.add(G.P(G.FUNDO_LONGO,c,5),G.T("M194 260 C196 320 190 380 182 440 M406 260 C404 320 410 380 418 440",cl,6));
f=G._calota(c,cl,G.FRANJA,["M250 118 q-10 24-18 46","M304 108 v54","M356 120 q10 22 16 44"]);
for([x0,m] of B.it([[206,1],[394,(-1)]])){f=B.add(f,G.P(("M"+B.s(x0)+" 220 C"+B.s((x0-B.mul(20,m)))+" 270 "+B.s((x0-B.mul(16,m)))+" 350 "+B.s((x0-B.mul(26,m)))+" 430 C"+B.s((x0-B.mul(8,m)))+" 440 "+B.s(B.add(x0,B.mul(10,m)))+" 420 "+B.s(B.add(x0,B.mul(12,m)))+" 390 C"+B.s(B.add(x0,B.mul(6,m)))+" 330 "+B.s(B.add(x0,B.mul(2,m)))+" 270 "+B.s(x0)+" 220Z"),c,4));
}
return [atras,f];
}
if((B.eq(k,"lateral"))){atras=G.P("M300 72 C206 72 172 150 178 236 C180 300 168 360 180 400 C210 420 260 400 270 372 L346 356 C380 366 412 350 418 320 C408 290 420 260 420 232 C424 146 394 72 300 72Z",c,5);
f=G._calota(c,cl,G.CALOTA,["M236 112 C268 92 330 90 366 116"]);
f=B.add(f,B.add(G.P("M214 196 C178 260 188 330 172 400 C154 470 170 540 214 572 C216 540 232 546 240 560 C270 500 258 430 246 390 C228 330 214 270 214 196Z",c,4.5),G.T("M206 270 C204 340 180 420 196 530 M222 320 C232 390 250 450 232 520",cl,6)));
return [atras,f];
}
if((B.eq(k,"meio_preso"))){atras=B.add(B.add(B.add(G.P(G.FUNDO_LONGO,c,5),G.T("M194 260 C196 320 190 380 182 440 M406 260 C404 320 410 380 418 440",cl,6)),G.E(300,76,38,32,c,5)),G.T("M276 70 q24-24 48 0",cl,5));
return [atras,B.add(G._calota(c,cl,G.REPUXADO,["M236 140 C258 108 282 94 298 90","M364 140 C342 108 318 94 302 90"]),G.T("M266 90 q34 14 68 0","#D9A93C",9))];
}
if((B.eq(k,"coque_baixo"))){atras=B.add(G.E(392,330,46,42,c,5),G.T("M366 318 q28-28 54 4 M372 346 q22 16 44-6",cl,5));
return [atras,B.add(G._calota(c,cl,G.CALOTA,["M236 112 C268 92 330 90 366 116"]),G.E(390,296,9,9,"#D9A93C",3.5))];
}
if((B.eq(k,"rabo_alto"))){atras=B.add(G.P("M286 82 C296 30 368 16 418 46 C468 80 470 180 452 250 C440 310 452 344 478 368 C438 394 396 372 394 320 C390 250 432 190 396 118 C372 84 330 80 312 96Z",c,5),G.T("M320 60 C390 36 440 90 438 180 C434 260 426 320 456 366",cl,6));
return [atras,B.add(G._calota(c,cl,G.REPUXADO,["M244 136 C268 102 300 88 330 84","M300 132 C316 110 330 100 344 94"]),G.T("M290 80 q20-8 38 8","#C0392B",10))];
}
if((B.eq(k,"duas_trancas"))){t=tranca(c,cl);
atras=G.P("M300 74 C206 74 178 146 184 232 C186 290 180 330 196 362 C226 380 260 372 278 350 L322 350 C340 372 374 380 404 362 C420 330 414 290 416 232 C422 146 394 74 300 74Z",c,5);
d="M200 252 C184 140 230 82 300 82 C370 82 416 140 400 252 C390 196 362 152 300 122 C238 152 210 196 200 252Z";
return [atras,(B.add(B.add(B.add(G.P(d,c,4.5),G.T("M300 86 V122",G.L,4)),G.T("M236 130 C254 112 274 100 290 96 M364 130 C346 112 326 100 310 96",cl,5)),t)+("<g transform=\"translate(600 0) scale(-1 1)\">"+B.s(t)+"</g>"))];
}
if((B.eq(k,"nago"))){atras="";
for([x0,m] of B.it([[192,(-1)],[408,1]])){for([dx,fim] of B.it([[0,440],[B.mul(18,(-m)),420]])){d=("M"+B.s(B.add(x0,dx))+" 190 C"+B.s(B.add(B.add(x0,dx),B.mul(14,m)))+" 270 "+B.s(B.add(B.add(x0,dx),B.mul(4,m)))+" 350 "+B.s(B.add(B.add(x0,dx),B.mul(18,m)))+" "+B.s(fim));
atras=B.add(atras,B.add(B.add(B.add(G.T(d,G.L,19),G.T(d,c,12)),B.M.replace(G.T(d,cl,4,0.8),"stroke-linecap","stroke-dasharray=\"3 12\" stroke-linecap")),G.E(B.add(B.add(x0,dx),B.mul(18,m)),fim,9,8,"#D9A93C",3)));
}
}
f=G.P(G.CURTO,c,4.5);
for(d of B.it(["M222 196 C220 140 246 104 282 88","M252 172 C252 130 270 100 296 88","M294 174 C296 140 300 108 304 86","M336 174 C340 140 328 106 312 88","M372 176 C380 140 354 104 322 88"])){f=B.add(f,B.add(G.T(d,"#C98A5E",3,0.55),B.M.replace(G.T(d,cl,6,0.6),"stroke-linecap","stroke-dasharray=\"2 10\" stroke-linecap")));
}
return [atras,f];
}
if((B.eq(k,"puffs"))){atras="";
for(cx of B.it([196,404])){pts=(()=>{const __r=[];for(const t of B.it(B.range(11))){__r.push([B.add(cx,B.mul(56,G.math.cos((B.mul(t,G.math.pi)/5)))),(104+B.mul(54,G.math.sin((B.mul(t,G.math.pi)/5))))]);}return __r;})();
pts=(()=>{const __r=[];for(const [x,y] of B.it(pts)){__r.push([B.round(x),B.round(y)]);}return __r;})();
atras=B.add(atras,B.add(G.P((G._bolas(pts,16)+"Z"),c,5),G._cc([[(cx-22),84,11],[(cx+20),88,11],[(cx-4),116,11],[(cx+22),124,9],[(cx-28),118,9]],cl)));
}
return [atras,B.add(B.add(G._calota(c,cl,G.REPUXADO,["M300 80 V132"]),G.E(238,122,16,9,"#D9A93C",3.5)),G.E(362,122,16,9,"#D9A93C",3.5))];
}
if((B.eq(k,"cacho_longo"))){v=[[250,500],[200,520],[160,494],[148,450],[164,412],[138,372],[160,330],[140,286],[162,246],[160,196],[180,146],[214,102],[260,74],[312,68],[364,82],[408,116],[434,170],[440,226],[460,270],[440,316],[462,362],[436,404],[454,446],[436,492],[398,520],[350,500]];
atras=B.add(G.P((G._bolas(v,17)+" Z"),c,5),G._cc([[176,300,14],[180,360,14],[196,420,13],[176,462,12],[218,488,12],[424,300,14],[420,360,14],[404,420,13],[424,462,12],[382,488,12],[180,240,12],[420,240,12],[224,450,11],[376,450,11]],cl));
fora=[[204,268],[190,230],[188,190],[200,150],[222,118],[254,96],[296,84],[340,92],[374,110],[398,142],[412,190],[410,230],[396,268]];
d=(G._bolas(fora,15)+" C388 220 374 186 344 170 C318 184 298 160 280 172 C254 184 232 172 224 188 C214 206 208 234 204 268Z");
return [atras,B.add(G.P(d,c,4.5),G._cc([[222,160,13],[252,124,13],[292,112,13],[334,118,13],[368,142,12],[392,186,11],[206,210,11],[280,146,10],[318,144,10]],cl))];
}
if((B.eq(k,"crespo_f"))){pts=[[196,286],[180,244],[176,196],[186,150],[212,112],[250,86],[300,78],[350,86],[388,112],[414,150],[424,196],[420,244],[404,286]];
d=(G._bolas(pts,8)+" C394 230 386 190 366 172 C330 154 270 154 234 172 C214 190 206 230 196 286Z");
return ["",B.add(B.add(G.P(d,c,4),G._pontos(cl,190,412,96,200,18,((x,y)=>B.and(((B.add(Math.pow(((x-300)/108),2),Math.pow(((y-200)/108),2))<0.95)),()=>B.or(((y<156)),()=>((B.abs((x-300))>92))))))),G.T("M228 150 C270 124 330 124 372 150","#D9A93C",11))];
}
return null;
}),["k", "c", "cl", "tranca"]);
G.OLHOS_NOVOS=({["oriental"]:["Oriental",27,12,11,238,256,"p",1],["oriental_grande"]:["Oriental aberto",26,16,12.5,238,256,"p",1],["aberto"]:["Bem aberto",28,23,14,239,256,"a",0],["fechado"]:["Semicerrado",27,10,11.5,239,256,"a",0],["alongado"]:["Alongado",31,15,13,237,254,"a",0],["gatinho"]:["Gatinho",27,16,12.5,237,256,"p",0],["pesado"]:["Pálpebra caída",27,13,12,239,256,"m",1],["feliz"]:["Sorridente",26,14,0,238,256,"f",0]});
G.SOBR_NOVAS=({["angulada"]:"Angulada",["suave"]:"Suave",["alta"]:"Alta",["curta"]:"Curta",["cheia"]:"Cheia",["unidas"]:"Quase unidas"});
G.sobr_nova=B.def((function(k,c){var par;par=B.def((function(d){return (d+("<g transform=\"translate(600 0) scale(-1 1)\">"+B.s(d)+"</g>"));
}),["d"]);
if((B.eq(k,"angulada"))){return par(G.P("M229 209 L262 190 L286 203 C274 201 268 199 262 199 C250 202 240 206 229 209Z",c,4));
}
if((B.eq(k,"suave"))){return par(G.T("M236 204 C250 197 264 197 278 201",c,4.5,0.75));
}
if((B.eq(k,"alta"))){return par(G.T("M229 192 C245 178 268 177 284 188",c,5.5));
}
if((B.eq(k,"curta"))){return par(G.T("M244 202 C254 196 268 196 278 201",c,7));
}
if((B.eq(k,"cheia"))){return par(G.P("M225 205 C234 186 270 188 287 199 C288 206 284 210 276 208 C258 204 244 204 232 212 C226 213 223 210 225 205Z",c,3));
}
if((B.eq(k,"unidas"))){return B.add(par(G.T("M229 205 C248 194 272 196 292 205",c,8)),G.T("M292 208 q8 3 16 0",c,3,0.6));
}
}),["k", "c"]);
G.NARIZ_NOVOS=({["pequeno"]:"Pequeno",["achatado"]:"Achatado",["comprido"]:"Comprido",["botao"]:"Botão",["marcado"]:"Marcado"});
G.nariz_novo=B.def((function(k,pk){var l,s;;[s,l]=B.it([pk["s"],pk["l"]]);
if((B.eq(k,"pequeno"))){return B.add(G.T("M291 286 C295 292 305 292 309 286",s,4),G.E(300,278,5,6,l,0,0.8));
}
if((B.eq(k,"achatado"))){return B.add(G.T("M284 280 C272 284 276 298 290 293 C296 300 304 300 310 293 C324 298 328 284 316 280",s,4),G.E(300,284,9,6,l,0,0.8));
}
if((B.eq(k,"comprido"))){return G.T("M298 232 C296 262 292 286 288 294 C294 302 304 300 312 294",s,4);
}
if((B.eq(k,"botao"))){return B.add(G.T("M292 280 C288 292 312 292 308 280",s,4),G.E(300,279,8,6,l,0,0.9));
}
if((B.eq(k,"marcado"))){return B.add(G.T("M290 244 C292 262 288 278 282 288 C286 298 294 294 300 298 C306 294 314 298 318 288 C312 278 308 262 310 244",s,3.5,0.75),G.E(300,282,6,10,l,0,0.8));
}
}),["k", "pk"]);
G.BOCA_NOVA=({["meio"]:"Meio sorriso",["largo"]:"Sorriso largo",["aberto"]:"Sorrisão",["cantando"]:"Cantando",["contente"]:"Contente",["concentrado"]:"Concentrado"});
G.boca_nova=B.def((function(k,m,cor,pk){if((B.eq(k,"meio"))){return B.add(G.F("M274 330 C288 322 294 324 300 327 C308 322 320 318 330 318 C320 338 290 342 274 330Z",cor),G.T("M272 330 C290 336 314 332 332 316 M332 309 q6 7 1 16","#5E241E",3.5));
}
if((B.eq(k,"largo"))){return B.add(B.add(G.F(("M256 316 C280 "+B.s((318-B.mul(6,m)))+" 320 "+B.s((318-B.mul(6,m)))+" 344 316 C326 "+B.s((338+B.mul(10,m)))+" 274 "+B.s((338+B.mul(10,m)))+" 256 316Z"),cor),G.T("M256 316 C278 338 322 338 344 316","#5E241E",4)),G.T("M253 309 q-3 8 4 13 M347 309 q3 8-4 13",pk["s"],3));
}
if((B.eq(k,"aberto"))){return B.add(B.add(G.P("M254 316 C280 322 320 322 346 316 C340 362 260 362 254 316Z","#6E2A20",3.5),G.F("M262 321 C286 327 314 327 338 321 L334 334 C312 339 288 339 266 334Z","#FFF6EA")),G.F("M276 346 C288 337 312 337 324 346 C312 355 288 355 276 346Z","#C4625A"));
}
if((B.eq(k,"cantando"))){return B.add(B.add(G.E(300,336,19,21,cor,3.5),G.E(300,336,13,15,"#5E1F1C")),G.F("M289 345 C295 339 305 339 311 345 C305 352 295 352 289 345Z","#C4625A"));
}
if((B.eq(k,"contente"))){return B.add(G.P("M274 324 C290 330 310 330 326 324 C320 346 280 346 274 324Z","#6E2A20",3),G.F("M281 328 C292 332 308 332 319 328 L316 334 C306 336 294 336 284 334Z","#FFF6EA"));
}
if((B.eq(k,"concentrado"))){return B.add(G.F(("M284 332 C290 "+B.s((324-B.mul(4,m)))+" 310 "+B.s((324-B.mul(4,m)))+" 316 332 C310 "+B.s((342+B.mul(4,m)))+" 290 "+B.s((342+B.mul(4,m)))+" 284 332Z"),cor),G.T("M283 332 h34","#5E241E",3.5));
}
}),["k", "m", "cor", "pk"]);
G.BARBA_NOVA=({["cavanhaque"]:"Cavanhaque",["van"]:"Cavanhaque e bigode",["bigode_fino"]:"Bigode fino",["desenhada"]:"Desenhada"});
G.barba_nova=B.def((function(k,c,cl,big){var aro,d,queixo;queixo="M266 364 C276 372 290 368 300 370 C310 368 324 372 334 364 C338 396 322 414 300 416 C278 414 262 396 266 364Z";
if((B.eq(k,"cavanhaque"))){return [B.add(G.P(queixo,c,4),G.T("M290 386 v18 M310 386 v18",cl,4)),""];
}
if((B.eq(k,"van"))){aro=G.P("M264 312 C278 300 290 304 300 308 C310 304 322 300 336 312 C352 340 348 396 326 410 C310 420 290 420 274 410 C252 396 248 340 264 312Z",c,4);
return [B.add(aro,G.T("M288 394 v18 M312 394 v18",cl,4)),""];
}
if((B.eq(k,"bigode_fino"))){return ["",G.P("M300 312 C286 304 270 308 258 322 C272 318 286 320 300 317 C314 320 328 318 342 322 C330 308 314 304 300 312Z",c,3)];
}
if((B.eq(k,"desenhada"))){d="M212 258 C216 340 254 392 300 394 C346 392 384 340 388 258 C380 318 360 346 338 344 C330 312 314 306 300 310 C286 306 270 312 262 344 C240 346 220 318 212 258Z";
return [G.P(d,c,3.5),big];
}
}),["k", "c", "cl", "big"]);
G.ATUAIS=({["social"]:"Terno",["terno_slim"]:"Terno slim",["terno_classico"]:"Terno de pastor",["camisa"]:"Camisa social",["polo"]:"Polo e calça",["camiseta"]:"Camiseta",["blazer"]:"Blazer e saia",["blusa_saia"]:"Blusa e saia",["vestido_midi"]:"Vestido midi",["vestido_social"]:"Vestido de gala"});
G.ATUAIS_M=["social","terno_slim","terno_classico","camisa","polo","camiseta"];
G.ATUAIS_F=["social","terno_slim","camisa","polo","camiseta","blazer","blusa_saia","vestido_midi","vestido_social"];
G.CURTA_MANGA=["polo","camiseta"];
G._sapato=B.def((function(cx,lado,cor,bico){return (B.add(B.add(B.add((("<g transform=\"translate("+B.s(cx)+" 1040) scale("+B.s(lado)+" 1)\">")+G.E(0,50,56,10,"#000",0,0.18)),G.P(("M-22 18 C-"+B.s((26+bico))+" 26 -"+B.s((40+bico))+" 34 -"+B.s((38+bico))+" 46 C-"+B.s((36+bico))+" 56 4 56 22 52 C32 48 30 28 22 18Z"),cor,4)),G.F(("M-"+B.s((36+bico))+" 47 C-20 54 6 54 24 48 L22 53 C4 58 -30 58 -"+B.s((36+bico))+" 47Z"),"#000",0.35)),G.T("M-22 32 C-10 28 0 28 10 32","#FFFFFF",3,0.35))+"</g>");
}),["cx", "lado", "cor", "bico"]);
G._sapatilha=B.def((function(cx,lado,cor){return (B.add(B.add(B.add((("<g transform=\"translate("+B.s(cx)+" 1040) scale("+B.s(lado)+" 1)\">")+G.E(0,48,40,9,"#000",0,0.18)),G.P("M-16 20 C-18 30 -32 34 -32 44 C-30 54 4 54 16 48 C22 40 18 28 16 20Z",cor,4)),G.T("M-18 34 C-6 40 6 38 16 30",cor,3)),G.T("M-24 42 C-12 38 -2 40 8 38","#FFFFFF",3,0.3))+"</g>");
}),["cx", "lado", "cor"]);
G.pes_atuais=B.def((function(k,sexo,cor_calca){var bico,cor;if(((B.eq(sexo,"f")) && (!B.in_(k,["polo","camiseta"])))){cor=((!B.eq(k,"vestido_social"))?"#3A1C14":"#B98A34");
return B.add(G._sapatilha(266,1,cor),G._sapatilha(334,(-1),cor));
}
cor=B.M.get(({["terno_classico"]:"#5A3018",["camiseta"]:"#F1EEE8",["polo"]:"#6B3A1E"}),k,"#201512");
bico=((B.eq(k,"terno_slim"))?8:0);
return B.add(G._sapato(258,1,cor,bico),G._sapato(342,(-1),cor,bico));
}),["k", "sexo", "cor_calca"]);
G.calca=B.def((function(k,c,s){var fim,larg,r;larg=B.M.get(({["terno_slim"]:30,["terno_classico"]:52,["social"]:44,["camisa"]:40,["polo"]:40,["camiseta"]:36}),k,40);
fim=1062;
r=G.P(("M228 632 C262 640 338 640 372 632 C378 720 "+B.s(((342+larg)+2))+" 900 "+B.s((340+larg))+" "+B.s(fim)+" L"+B.s(344)+" "+B.s(fim)+" C336 920 314 800 302 740 L298 740 C286 800 264 920 256 "+B.s(fim)+" L"+B.s((260-larg))+" "+B.s(fim)+" C"+B.s((258-larg))+" 900 222 720 228 632Z"),c,5);
r=B.add(r,B.add(G.F(("M232 660 C228 780 "+B.s((264-larg))+" 940 "+B.s((266-larg))+" 1054 L"+B.s((276-larg))+" 1054 C248 920 254 780 262 672Z"),s),G.F("M300 740 C316 800 334 920 344 1056 L356 1056 C346 920 326 800 300 700Z",s)));
r=B.add(r,B.add(G.T(("M"+B.s((262-(larg/2)))+" 790 L"+B.s((258-(larg/2)))+" 1030 M"+B.s((338+(larg/2)))+" 790 L"+B.s((342+(larg/2)))+" 1030"),s,4),G.T("M300 660 V736",G.L,3.5)));
return r;
}),["k", "c", "s"]);
G.saia=B.def((function(c,s,d,longa=1000,roda=60){var r;r=G.P(("M232 624 C270 640 330 640 368 624 C396 720 "+B.s((368+roda))+" 880 "+B.s((372+roda))+" "+B.s(longa)+" C340 "+B.s((longa+22))+" 260 "+B.s((longa+22))+" "+B.s((228-roda))+" "+B.s(longa)+" C"+B.s((232-roda))+" 880 204 720 232 624Z"),c,5);
r=B.add(r,G.F(("M244 660 C222 780 "+B.s((236-roda))+" 900 "+B.s((236-roda))+" "+B.s((longa-6))+" L"+B.s((268-roda))+" "+B.s((longa+4))+" C250 900 254 780 270 668Z"),s));
r=B.add(r,G.T(("M282 670 C270 780 262 900 "+B.s((264-(roda/2)))+" "+B.s((longa+4))+" M322 670 C336 780 340 900 "+B.s((342+(roda/2)))+" "+B.s((longa+4))),d,4.5));
return r;
}),["c", "s", "d", "longa", "roda"]);
G.pernas_f=B.def((function(pk,y0){var b,r,x;b=pk["b"];
r="";
for(x of B.it([268,332])){r=B.add(r,G.P(("M"+B.s((x-19))+" "+B.s(y0)+" C"+B.s((x-18))+" 1010 "+B.s((x-13))+" 1030 "+B.s((x-13))+" 1062 L"+B.s((x+13))+" 1062 C"+B.s((x+13))+" 1030 "+B.s((x+18))+" 1010 "+B.s((x+19))+" "+B.s(y0)+"Z"),b,4));
}
return r;
}),["pk", "y0"]);
G._tronco=B.def((function(sexo,barra=660){if((B.eq(sexo,"f"))){return ("M224 424 C244 452 272 466 300 468 C328 466 356 452 376 424 C396 488 382 552 368 610 C376 634 380 646 380 "+B.s(barra)+" C330 "+B.s((barra+14))+" 270 "+B.s((barra+14))+" 220 "+B.s(barra)+" C220 646 224 634 232 610 C218 552 204 488 224 424Z");
}
return ("M222 424 C244 456 272 470 300 472 C328 470 356 456 378 424 C398 500 384 590 376 "+B.s(barra)+" C330 "+B.s((barra+14))+" 270 "+B.s((barra+14))+" 224 "+B.s(barra)+" C216 590 202 500 222 424Z");
}),["sexo", "barra"]);
G.roupa_atual=B.def((function(k,sexo,pk,cor,cor2,PANO){var X,abre,barra,c,c2,cc,d,d2,fem,fim,fundo_v,lg,longa,m,r,s,s2,saia_,sc,terno,x,y;;[c,s,d]=B.it(B.at(PANO,cor));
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
if(B.t(terno)){barra=B.at(({["terno_classico"]:752,["terno_slim"]:690,["social"]:722,["blazer"]:700}),k);
r=B.add(r,B.add(G.P(G._tronco(sexo,barra),c,5),G.F(("M232 470 C216 560 226 640 230 "+B.s((barra-6))+" L248 "+B.s((barra+2))+" C244 600 246 530 252 480Z"),s)));
fundo_v=((!B.eq(k,"terno_classico"))?590:610);
r=B.add(r,G.P(("M252 444 L300 "+B.s(fundo_v)+" L348 444 C330 464 316 470 300 470 C284 470 270 464 252 444Z"),"#F7F5F0",4));
if((B.eq(k,"terno_classico"))){r=B.add(r,G.P(("M262 512 L300 "+B.s(fundo_v)+" L338 512 L346 "+B.s((barra-30))+" L300 "+B.s((barra-6))+" L254 "+B.s((barra-30))+"Z"),s,4));
for(y of B.it([636,672,708])){r=B.add(r,G.E(300,y,6,6,"#D9B25A",2.5));
}
}
if(!B.t(fem)){lg=B.at(({["terno_slim"]:8,["social"]:13,["terno_classico"]:18,["blazer"]:12}),k);
r=B.add(r,G.P(("M"+B.s((300-B.mul(lg,0.7)))+" 470 h"+B.s(B.mul(lg,1.4))+" l-3 14 L"+B.s((300+lg))+" 566 L300 "+B.s((fundo_v-4))+" L"+B.s((300-lg))+" 566 L"+B.s(((300-B.mul(lg,0.7))+3))+" 484Z"),c2,3.5));
}
abre=B.at(({["terno_slim"]:22,["social"]:30,["terno_classico"]:44,["blazer"]:30}),k);
for(m of B.it([1,(-1)])){X=((x)=>(300+B.mul((x-300),m)));
r=B.add(r,G.P(("M"+B.s(X(250))+" 440 L"+B.s(X(300))+" "+B.s((fundo_v+4))+" L"+B.s(X((300-abre)))+" "+B.s((fundo_v-24))+" L"+B.s(X(((300-abre)-18)))+" 530 L"+B.s(X(((300-abre)-4)))+" 520 L"+B.s(X(236))+" 446Z"),c,4));
r=B.add(r,G.T(("M"+B.s(X(250))+" 440 L"+B.s(X(((300-abre)-4)))+" 520"),d,3));
}
r=B.add(r,G.T(("M300 "+B.s((fundo_v+4))+" V"+B.s((barra+6))),G.L,4));
for(y of B.it(((!B.eq(k,"social"))?[(fundo_v+40)]:[(fundo_v+36),(fundo_v+84)]))){r=B.add(r,G.E(312,y,7,7,((!B.eq(cor,"preto"))?"#201410":"#8A8A8A"),2.5));
}
r=B.add(r,G.T(("M246 "+B.s((barra-70))+" h36 M318 "+B.s((barra-70))+" h36"),((!B.eq(cor,"preto"))?s:d),5));
if((B.in_(k,["terno_classico","social"]))){r=B.add(r,G.P("M330 536 l28 -6 v10 l-10 6 -6 -5 -6 8Z","#F7F5F0",3));
}
}else{if((B.in_(k,["camisa","polo","camiseta","blusa_saia"]))){barra=(!B.t(fem)?652:640);
r=B.add(r,B.add(G.P(G._tronco(sexo,barra),c,5),G.F(("M232 472 C218 550 226 610 230 "+B.s((barra-6))+" L248 "+B.s((barra+2))+" C244 590 246 530 252 482Z"),s)));
r=B.add(r,G.T("M262 620 q14 10 26 2 M344 560 q-12 14-26 14",d,4));
if((B.eq(k,"camiseta"))){r=B.add(r,B.add(B.add(G.P("M258 436 C268 476 332 476 342 436 C326 452 312 458 300 458 C288 458 274 452 258 436Z",pk["b"],3.5),G.T("M250 440 C262 490 338 490 350 440",s,9)),G.T("M276 560 h48 M300 534 v66","#F7F5F0",11)));
}else{r=B.add(r,G.P("M270 444 L300 500 L330 444 C318 456 310 460 300 460 C290 460 282 456 270 444Z",pk["b"],3));
if((B.eq(k,"blusa_saia"))){r=B.add(r,B.add(G.T("M252 438 C270 494 330 494 348 438","#F7F5F0",9),G.E(300,508,9,9,"#E9BC4A",3.5)));
}else{for(m of B.it([1,(-1)])){X=((x)=>(300+B.mul((x-300),m)));
r=B.add(r,G.P(("M"+B.s(X(254))+" 434 L"+B.s(X(300))+" 500 L"+B.s(X(276))+" 512 L"+B.s(X(236))+" 452Z"),c,4));
}
fim=((B.eq(k,"camisa"))?(barra+4):570);
r=B.add(r,G.T(("M300 500 V"+B.s(fim)),G.L,3.5));
for(y of B.it(B.range(522,(B.int(fim)-10),38))){r=B.add(r,G.E(300,y,5,5,"#F7F5F0",2.5));
}
if((B.eq(k,"camisa"))){r=B.add(r,G.T("M322 540 h34 v30 h-34z",d,3.5));
}else{r=B.add(r,G.T("M322 540 h30",d,4));
}
}
}
if((!B.t(fem) || (B.eq(k,"polo")))){r=B.add(r,B.add(G.P(("M226 "+B.s((barra-20))+" C270 "+B.s((barra-6))+" 330 "+B.s((barra-6))+" 374 "+B.s((barra-20))+" L375 "+B.s((barra+6))+" C330 "+B.s((barra+20))+" 270 "+B.s((barra+20))+" 225 "+B.s((barra+6))+"Z"),((!B.eq(k,"camiseta"))?"#3A2216":s),4),G.P(("M288 "+B.s((barra-10))+" h24 v24 h-24Z"),((!B.eq(k,"camiseta"))?"#D9A93C":s),3)));
}
}else{if((B.eq(k,"vestido_midi"))){r=B.add(r,B.add(G.P(G._tronco("f",640),c,5),G.F("M232 472 C218 550 226 610 230 634 L248 642 C244 590 246 530 252 482Z",s)));
r=B.add(r,B.add(G.P("M262 440 C270 470 330 470 338 440 C322 452 312 456 300 456 C288 456 278 452 262 440Z",pk["b"],3.5),G.T("M254 444 C268 486 332 486 346 444","#F7F5F0",8)));
r=B.add(r,G.P("M228 618 C270 634 330 634 372 618 L376 650 C330 668 270 668 224 650Z",c2,4));
for(y of B.it([510,552,594])){r=B.add(r,G.E(300,y,6,6,"#F7F5F0",2.5));
}
}else{r=B.add(r,B.add(G.P(G._tronco("f",640),c,5),G.F("M232 472 C218 550 226 610 230 634 L248 642 C244 590 246 530 252 482Z",s)));
r=B.add(r,B.add(G.P("M248 436 C264 500 336 500 352 436 C330 458 314 464 300 464 C286 464 270 458 248 436Z",pk["b"],3.5),G.T("M242 442 C260 516 340 516 358 442","#E9BC4A",9)));
r=B.add(r,G.P("M228 616 C270 632 330 632 372 616 L376 650 C330 668 270 668 224 650Z","#E9BC4A",4));
for([x,y] of B.it([[262,540],[338,546],[300,580],[254,730],[344,780],[286,860],[236,930],[370,900],[316,960]])){r=B.add(r,G.T(("M"+B.s(x)+" "+B.s((y-9))+" v18 M"+B.s((x-9))+" "+B.s(y)+" h18"),"#FFE9A0",3.5));
}
}
}
}
return r;
}),["k", "sexo", "pk", "cor", "cor2", "PANO"]);
G.BIBLICAS_NOVAS=({["pescador"]:"Pescador",["nobre"]:"Nobre",["viajante"]:"Viajante",["nupcial"]:"Festa hebraica"});
G.ITENS_NOVOS=({["biblia"]:"Bíblia",["microfone"]:"Microfone",["baqueta"]:"Baqueta",["violao"]:"Violão",["pandeiro"]:"Pandeiro",["flauta"]:"Flauta",["flores"]:"Flores",["calice"]:"Cálice",["pomba"]:"Pomba"});
G.POSE_NOVA=({["biblia"]:"abraco",["violao"]:"abraco",["pandeiro"]:"abraco",["microfone"]:"haste",["baqueta"]:"haste",["flauta"]:"haste",["flores"]:"haste",["calice"]:"palma",["pomba"]:"palma"});
G.item_novo=B.def((function(k){var a,c,d,s,x,y;if((B.eq(k,"biblia"))){s=B.add(("<g transform=\"translate(350 562) rotate(8)\">"+G.P("M-60 -92 h112 q10 0 10 10 v168 q0 8 -10 8 h-112Z","#F3E3BC",4.5)),G.P("M-70 -98 h112 q8 0 8 8 v170 q0 8 -8 8 h-112 q-8 0 -8 -8 v-170 q0 -8 8 -8Z","#5A1A12",5));
s=B.add(s,B.add(B.add(B.add(G.T("M-60 -96 V86","#7F170F",5),G.T("M-46 -82 h82 v150 h-82z","#D9A93C",4)),G.T("M-5 -56 v62 M-24 -36 h38","#EBD49A",11)),G.P("M10 88 h16 v30 l-8 -8 -8 8Z","#C0392B",3)));
return (s+"</g>");
}
if((B.eq(k,"violao"))){s="<g transform=\"translate(356 606) rotate(-46) scale(.9)\">";
s=B.add(s,B.add(G.P("M-12 -250 h24 v200 h-24Z","#5A3118",4.5),G.P("M-19 -300 h38 l-4 54 h-30Z","#3A1C0C",4.5)));
for(y of B.it([(-290),(-272),(-256)])){s=B.add(s,B.add(G.E((-24),y,6,5,"#D9B25A",3),G.E(24,y,6,5,"#D9B25A",3)));
}
s=B.add(s,G.P("M0 -84 C50 -86 66 -52 54 -22 C46 0 54 8 76 30 C102 62 84 128 0 132 C-84 128 -102 62 -76 30 C-54 8 -46 0 -54 -22 C-66 -52 -50 -86 0 -84Z","#C8803A",5));
s=B.add(s,B.add(B.add(B.add(G.F("M-70 40 C-90 70 -70 118 -10 126 C-52 104 -66 76 -70 40Z","#8F4E22"),G.E(0,8,26,26,"#3A1C0C",4)),G.E(0,8,32,32,"none",0)),G.P("M-30 72 h60 v14 h-60Z","#3A1C0C",3)));
s=B.add(s,G.T("M-7 -290 V74 M0 -290 V74 M7 -290 V74","#FFF4CC",2));
return (s+"</g>");
}
if((B.eq(k,"pandeiro"))){s=B.add(B.add(G.E(348,558,86,86,"#A9602A",5),G.E(348,558,66,66,"#F5E6C4",4.5)),G.F("M300 520 C318 500 352 494 378 502 C346 506 318 522 304 548Z","#FFFFFF",0.7));
for(a of B.it(B.range(0,360,45))){x=(348+B.mul(76,G.math.cos(G.math.radians(a))));
y=(558+B.mul(76,G.math.sin(G.math.radians(a))));
s=B.add(s,((("<g transform=\"rotate("+B.s((a+90))+" "+B.f(x,".1f")+" "+B.f(y,".1f")+")\">")+G.E(x,y,15,7,"#E9BC4A",3))+"</g>"));
}
return s;
}
if((B.eq(k,"microfone"))){s=G.T("M489 650 C492 700 470 720 478 800 C486 880 520 900 510 1000",G.L,9);
s=B.add(s,B.add(B.add(G.P("M474 500 h30 l-5 150 h-20Z","#2B2B31",4.5),G.F("M480 506 h8 l-2 138 h-4Z","#6A6A74")),G.P("M470 488 h38 v18 h-38Z","#B9BEC6",4)));
s=B.add(s,B.add(B.add(G.E(489,456,36,38,"#C3CAD3",5),G.T("M462 440 h54 M456 458 h66 M464 476 h50 M476 422 v68 M502 422 v68","#6E7987",3)),G.E(476,442,8,11,"#FFFFFF",0,0.6)));
return s;
}
if((B.eq(k,"baqueta"))){s=B.add(B.add(G.T("M489 660 L489 330",G.L,24),G.T("M489 658 L489 332","#D9A862",15)),G.T("M485 650 L485 342","#F3D29A",4));
return B.add(s,G.E(489,318,15,24,"#E8BE78",4.5));
}
if((B.eq(k,"flauta"))){s=B.add(B.add(B.add(G.P("M476 330 h26 v380 h-26Z","#B9783C",4.5),G.F("M492 336 h7 v368 h-7Z","#8A5424")),G.P("M472 326 h34 v22 h-34Z","#E9BC4A",4)),G.P("M472 694 h34 v22 h-34Z","#E9BC4A",4));
for(y of B.it([384,416,448,480,656])){s=B.add(s,G.E(487,y,6,7,"#3A1C0C"));
}
return s;
}
if((B.eq(k,"flores"))){s="";
for(d of B.it(["M489 640 C486 560 456 500 444 456","M489 640 V420","M489 640 C494 560 524 500 536 462"])){s=B.add(s,B.add(G.T(d,G.L,13),G.T(d,"#4E7A30",7)));
}
s=B.add(s,B.add(G.E(462,500,24,10,"#6F9E40",3.5),G.E(520,510,24,10,"#6F9E40",3.5)));
for([x,y,c] of B.it([[444,450,"#F2879B"],[536,456,"#FFD34E"],[489,414,"#E8607A"],[470,478,"#FFFFFF"]])){for(a of B.it(B.range(0,360,72))){s=B.add(s,((("<g transform=\"rotate("+B.s(a)+" "+B.s(x)+" "+B.s(y)+")\">")+G.E(x,(y-17),11,17,c,3.5))+"</g>"));
}
s=B.add(s,G.E(x,y,9,9,"#F5A623",3));
}
return s;
}
if((B.eq(k,"calice"))){s=G.P("M58 470 h82 c0 40 -18 58 -32 60 l0 22 c14 4 22 10 24 18 h-66 c2 -8 10 -14 24 -18 l0 -22 c-14 -2 -32 -20 -32 -60Z","#E9BC4A",5);
return B.add(B.add(B.add(s,G.E(99,470,41,9,"#7A1F2A",4)),G.F("M68 484 c2 22 10 34 20 40 c-4 -14 -6 -26 -4 -40Z","#FFF0B0")),G.E(99,500,8,10,"#B3202A",3));
}
if((B.eq(k,"pomba"))){s=G.P("M50 548 C40 520 60 500 80 506 C78 484 92 470 110 474 C130 478 132 500 124 510 C150 508 170 516 188 504 C186 530 170 540 152 540 C148 566 116 578 88 572 C68 570 54 562 50 548Z","#FDFCF8",4.5);
s=B.add(s,B.add(G.P("M92 520 C110 486 144 466 176 470 C170 490 160 494 152 494 C162 500 160 508 150 510 C154 520 144 528 118 538 C104 540 94 532 92 520Z","#FFFFFF",4),G.T("M112 520 C128 508 140 498 160 488","#C9C5BF",3.5)));
return B.add(B.add(B.add(B.add(B.add(s,G.E(100,492,4.5,5,"#2A1A14")),G.P("M81 498 L62 504 L82 512Z","#F5A623",3.5)),G.T("M56 508 C40 520 30 540 34 556","#5E7A2A",5)),G.E(34,540,9,5,"#8DB544",2.5)),G.E(44,558,9,5,"#8DB544",2.5));
}
return "";
}),["k"]);
G.FUNDOS_NOVOS=({["igreja"]:"Igreja",["pulpito"]:"Púlpito",["louvor"]:"Palco de louvor",["gabinete"]:"Gabinete",["jerusalem"]:"Jerusalém",["jordao"]:"Rio Jordão",["campo"]:"Campo ao entardecer",["ceu"]:"Céu",["vinho"]:"Vinho",["azul"]:"Azul"});
G._grad=B.def((function(i,a,b){return ("<linearGradient id=\""+B.s(i)+"\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\""+B.s(a)+"\"/><stop offset=\"1\" stop-color=\""+B.s(b)+"\"/></linearGradient>");
}),["i", "a", "b"]);
G._r=B.def((function(x,y,w,h,f,o=1,rx=0){return ("<rect x=\""+B.s(x)+"\" y=\""+B.s(y)+"\" width=\""+B.s(w)+"\" height=\""+B.s(h)+"\" rx=\""+B.s(rx)+"\" fill=\""+B.s(f)+"\" opacity=\""+B.s(o)+"\"/>");
}),["x", "y", "w", "h", "f", "o", "rx"]);
G._chao=B.def((function(c){return G._r((-200),1010,1000,300,c);
}),["c"]);
G.fundo_novo=B.def((function(k){var c,ceu,h,i,r,s,w,x,y;ceu=B.at(({["igreja"]:["#F6E7C4","#E3C58E"],["pulpito"]:["#5E140E","#2E0806"],["louvor"]:["#120A2E","#3B1D63"],["gabinete"]:["#7A5234","#5A3A24"],["jerusalem"]:["#5B8FC4","#F7D9A0"],["jordao"]:["#6FB0D8","#E2F0E0"],["campo"]:["#6B3F7A","#F7A650"],["ceu"]:["#4C93D6","#D8EEFC"],["vinho"]:["#8E2016","#3E0906"],["azul"]:["#2F5C9A","#152A4E"]}),k);
s=B.add(G._grad(("f"+k),...B.it(ceu)),G._r((-200),(-150),1000,1500,("url(#f"+B.s(k)+")")));
if((B.eq(k,"igreja"))){for(x of B.it([30,450])){s=B.add(s,B.add(G.P(("M"+B.s(x)+" 720 V330 Q"+B.s((x+60))+" 220 "+B.s((x+120))+" 330 V720Z"),"#9CC7E8",5),G.T(("M"+B.s((x+60))+" 270 V720 M"+B.s(x)+" 420 h120 M"+B.s(x)+" 560 h120"),"#7A5A34",7)));
}
s=B.add(s,B.add(B.add(B.add(G._r(80,70,18,120,"#8A6231"),G._r(48,100,82,18,"#8A6231")),G._chao("#8A5A30")),G.T("M-100 1060 h800 M-100 1110 h800","#6E4522",4)));
}
if((B.eq(k,"pulpito"))){for(x of B.it(B.range((-60),700,90))){s=B.add(s,G.F(("M"+B.s(x)+" -100 C"+B.s((x+40))+" 300 "+B.s((x-10))+" 700 "+B.s((x+30))+" 1010 L"+B.s((x+70))+" 1010 C"+B.s((x+40))+" 600 "+B.s((x+80))+" 300 "+B.s((x+45))+" -100Z"),"#7F170F",0.8));
}
s=B.add(s,B.add(B.add(B.add(G._chao("#4A2614"),G.P("M420 760 h160 l-18 340 h-124Z","#8A5A30",5)),G.P("M408 736 h184 v30 h-184Z","#A9702C",5)),G.T("M500 800 v120 M466 836 h68","#EBD49A",12)));
}
if((B.eq(k,"louvor"))){for([x,c] of B.it([[40,"#7C4DFF"],[300,"#FFC857"],[560,"#2EC4B6"]])){s=B.add(s,B.add(G.F(("M"+B.s(x)+" -150 L"+B.s((x-170))+" 1010 H"+B.s((x+170))+"Z"),c,0.22),G.E(x,0,24,24,c,0,0.9)));
}
for([x,y] of B.it([[60,300],[120,160],[500,220],[540,420],[420,90],[180,520],[470,600]])){s=B.add(s,G.E(x,y,5,5,"#FFF4CC",0,0.8));
}
s=B.add(s,B.add(B.add(B.add(B.add(G._chao("#1C1230"),G.T("M-100 1014 h800","#C29B52",8)),G._r(30,780,100,240,"#14101F",1,10)),G.E(80,850,32,32,"#3A3350")),G.E(80,950,42,42,"#3A3350")));
}
if((B.eq(k,"gabinete"))){for(y of B.it([120,330,540,750])){s=B.add(s,G._r((-100),(y+160),800,18,"#3A2414"));
x=(-40);
for([i,c] of B.it(B.enumerate(B.mul(["#7F170F","#2F4A7A","#4B5C29","#C9A04A","#5E3478","#8A4A2C"],4)))){w=(26+B.mod(B.mul(i,7),16));
h=(110+B.mod(B.mul(i,29),48));
s=B.add(s,B.add(G._r(x,((y+160)-h),w,h,c,1,3),G._r((x+4),((y+170)-h),(w-8),6,"#EBD49A",0.7)));
x=B.add(x,(w+6));
if(((x>650))){break;
}
}
}
s=B.add(s,G._chao("#6B4226"));
}
if((B.eq(k,"jerusalem"))){s=B.add(s,G.E(470,160,52,52,"#FFF0B0"));
for([x,y,w,h] of B.it([[(-60),640,130,380],[60,700,90,320],[400,660,100,360],[490,580,150,440],[140,760,80,260],[340,750,80,260]])){s=B.add(s,B.add(B.add(G._r(x,y,w,h,"#D8B87A"),B.M.join("",(()=>{const __r=[];for(const i of B.it(B.range(B.int(Math.floor(w/26))))){__r.push(G._r(B.add(x,B.mul(i,26)),(y-18),16,20,"#D8B87A"));}return __r;})())),G._r((B.add(x,(w/2))-12),(y+50),24,44,"#7A5A34",1,12)));
}
s=B.add(s,B.add(B.add(G.P("M200 760 q40-90 100-90 q60 0 100 90Z","#E9BC4A",4),G._r(196,760,208,260,"#E4C68C")),G._chao("#C9A064")));
}
if((B.eq(k,"jordao"))){s=B.add(s,B.add(G.F("M-100 640 C60 520 180 660 320 590 C440 540 560 600 700 540 V1010 H-100Z","#7FA862"),G.F("M-100 800 C100 750 260 830 420 790 C540 760 620 800 700 780 V1010 H-100Z","#2F8FBF")));
s=B.add(s,B.add(G.T("M20 850 h90 M180 900 h70 M430 860 h100 M330 960 h80 M60 970 h60","#CDEFFB",8,0.8),G._chao("#C9A36A")));
for([x,y] of B.it([[40,800],[560,790],[590,810],[10,815]])){s=B.add(s,B.add(G.T(("M"+B.s(x)+" "+B.s(y)+" q-8-70 4-130"),"#4E7A30",7),G.E((x+4),(y-136),8,26,"#8A5A30")));
}
}
if((B.eq(k,"campo"))){s=B.add(s,B.add(B.add(G.E(300,560,130,130,"#FFD58A",0,0.85),G.F("M-100 760 C80 640 220 760 360 700 C500 640 620 720 700 680 V1010 H-100Z","#8A6A2C")),G._chao("#B58A3A")));
for(x of B.it(B.range((-40),660,38))){s=B.add(s,B.add(G.T(("M"+B.s(x)+" 1012 q6-50 "+B.s(B.mul(Math.pow((-1),Math.floor(x/38)),12))+"-92"),"#E9BC4A",5),G.E(B.add(x,B.mul(Math.pow((-1),Math.floor(x/38)),12)),915,6,16,"#F6D77A")));
}
}
if((B.eq(k,"ceu"))){for([x,y,r] of B.it([[60,200,54],[120,180,70],[190,214,48],[430,330,50],[500,310,66],[560,346,44],[40,700,60],[560,760,70]])){s=B.add(s,G.E(x,y,B.mul(r,1.2),B.mul(r,0.8),"#FFFFFF",0,0.92));
}
s=B.add(s,B.add(G.E(150,1100,260,90,"#FFFFFF"),G.E(440,1110,260,100,"#FFFFFF")));
}
if((B.in_(k,["vinho","azul"]))){s=B.add(s,(B.add(G.E(300,520,300,420,"#FFFFFF",0,0.09),G.E(300,520,200,280,"#FFFFFF",0,0.08))+("<rect x=\"34\" y=\"40\" width=\"532\" height=\"1060\" rx=\"40\" fill=\"none\" stroke=\"#C29B52\" stroke-width=\"6\" opacity=\".7\"/>")));
}
return s;
}),["k"]);
G.EFEITOS=({[""]:"Nenhum",["brilho"]:"Brilhos",["notas"]:"Notas musicais",["pomba"]:"Pomba",["luz"]:"Luz do céu",["petalas"]:"Pétalas",["coracoes"]:"Corações",["fogo"]:"Línguas de fogo"});
G.MOVIMENTOS=({["aceno"]:"Tchau",["bencao"]:"Bênção",["alegria"]:"Alegria",["atras"]:"Mãos para trás"});
G.efeito_atras=B.def((function(k){if((B.eq(k,"luz"))){return B.add(B.M.join("",(()=>{const __r=[];for(const x of B.it([60,180,300,420,540])){__r.push(G.F(("M300 -60 L"+B.s((x-46))+" 640 L"+B.s((x+46))+" 640Z"),"#FFF2B0",0.38));}return __r;})()),G.E(300,230,190,190,"#FFF6C8",0,0.55));
}
return "";
}),["k"]);
G.efeito=B.def((function(k){var c,i,r,s,x,y,z;s="";
if((B.eq(k,"brilho"))){for([x,y,r] of B.it([[70,170,30],[530,240,36],[90,420,18],[520,520,22],[160,80,16],[470,90,24],[60,760,24],[545,820,18]])){s=B.add(s,G.P(("M"+B.s(x)+" "+B.s((y-r))+" Q"+B.s(B.add(x,B.mul(r,0.18)))+" "+B.s((y-B.mul(r,0.18)))+" "+B.s(B.add(x,r))+" "+B.s(y)+" Q"+B.s(B.add(x,B.mul(r,0.18)))+" "+B.s(B.add(y,B.mul(r,0.18)))+" "+B.s(x)+" "+B.s(B.add(y,r))+" Q"+B.s((x-B.mul(r,0.18)))+" "+B.s(B.add(y,B.mul(r,0.18)))+" "+B.s((x-r))+" "+B.s(y)+" Q"+B.s((x-B.mul(r,0.18)))+" "+B.s((y-B.mul(r,0.18)))+" "+B.s(x)+" "+B.s((y-r))+"Z"),"#FFD34E",3));
}
}
if((B.eq(k,"notas"))){for([x,y,c] of B.it([[80,200,"#7F170F"],[500,150,"#2F4A7A"],[540,380,"#5E3478"],[60,390,"#2F6B45"],[130,90,"#C4762C"]])){s=B.add(s,B.add(B.add(G.E(x,(y+52),17,13,c,3.5),G.T(("M"+B.s((x+15))+" "+B.s((y+50))+" V"+B.s(y)+" q26 8 26 34"),G.L,11)),G.T(("M"+B.s((x+15))+" "+B.s((y+50))+" V"+B.s(y)+" q26 8 26 34"),c,6)));
}
}
if((B.eq(k,"pomba"))){s=B.add(s,(("<g transform=\"translate(390 -440) scale(1.05)\">"+G.item_novo("pomba"))+"</g>"));
}
if((B.eq(k,"petalas"))){for([i,[x,y]] of B.it(B.enumerate([[70,120],[150,230],[520,160],[470,300],[60,520],[540,590],[90,840],[520,900],[120,60],[440,70]]))){s=B.add(s,((("<g transform=\"rotate("+B.s(B.mul(i,47))+" "+B.s(x)+" "+B.s(y)+")\">")+G.E(x,y,11,19,B.at(["#F2879B","#FFC0CB","#E8607A"],B.mod(i,3)),3))+"</g>"));
}
}
if((B.eq(k,"coracoes"))){for([x,y,z] of B.it([[80,190,1.3],[510,160,1.6],[540,390,1],[70,420,0.9],[150,80,0.8]])){s=B.add(s,((("<g transform=\"translate("+B.s(x)+" "+B.s(y)+") scale("+B.s(z)+")\">")+G.P("M0 30 C-34 8 -32 -22 -14 -22 C-6 -22 -1 -16 0 -10 C1 -16 6 -22 14 -22 C32 -22 34 8 0 30Z","#D9364A",3.5))+"</g>"));
}
}
if((B.eq(k,"fogo"))){for([x,y,z] of B.it([[300,34,1.3],[150,120,0.9],[450,120,0.9],[90,260,0.7],[510,260,0.7]])){s=B.add(s,(B.add((("<g transform=\"translate("+B.s(x)+" "+B.s(y)+") scale("+B.s(z)+")\">")+G.P("M0 -40 C14 -12 30 0 22 22 C14 42 -16 42 -22 22 C-28 2 -8 -12 0 -40Z","#F29A2E",3.5)),G.F("M0 -8 C10 8 14 18 6 28 C-4 34 -12 24 -8 14 C-4 6 0 2 0 -8Z","#FFE9A0"))+"</g>"));
}
}
return s;
}),["k"]);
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
G.K_M=({["magro"]:[0.82,0.78,0.66,0.72,0.76,0.82],["medio"]:B.mul([1],6),["gordinho"]:[1.08,1.3,1.82,1.62,1.34,1.3],["forte"]:[1.28,1.3,1.38,1.3,1.22,1.24],["musculoso"]:[1.58,1.52,0.82,0.94,1.14,1.2]});
G.K_F=({["magro"]:[0.84,0.8,0.66,0.8,0.78,0.84],["medio"]:B.mul([1],6),["gordinho"]:[1.06,1.24,1.66,1.7,1.36,1.24],["forte"]:[1.18,1.22,1.28,1.26,1.18,1.14],["musculoso"]:[1.36,1.3,0.8,1.02,1.12,1.14]});
G.k_de=B.def((function(corpo,y,fem=false){var i,ks,t;ks=B.at((B.t(fem)?G.K_F:G.K_M),corpo);
if(((y<=G._Y[0]))){return ks[0];
}
for(i of B.it(B.range(1,B.len(G._Y)))){if(((y<=B.at(G._Y,i)))){t=((y-B.at(G._Y,(i-1)))/(B.at(G._Y,i)-B.at(G._Y,(i-1))));
return B.add(B.at(ks,(i-1)),B.mul((B.at(ks,i)-B.at(ks,(i-1))),t));
}
}
return B.at(ks,(-1));
}),["corpo", "y", "fem"]);
G.CABECA_SX=({["magro"]:0.94,["medio"]:1,["gordinho"]:1.12,["forte"]:1.04,["musculoso"]:1.05});
G.PESCOCO=({["magro"]:0.82,["medio"]:1,["gordinho"]:1.5,["forte"]:1.4,["musculoso"]:1.56});
G.PERNA=({["magro"]:[40,30,28,34],["medio"]:[58,46,40,44],["gordinho"]:[104,78,54,57],["forte"]:[80,60,46,46],["musculoso"]:[84,58,44,43]});
G.inv=B.def((function(corpo,fem,X,y){return (300+((X-300)/G.k_de(corpo,y,fem)));
}),["corpo", "fem", "X", "y"]);
G._f=B.def((function(corpo,fem,X,y){return (B.f(G.inv(corpo,fem,X,y),".1f")+" "+B.f(y,".0f"));
}),["corpo", "fem", "X", "y"]);
G.calca=B.def((function(estilo,cor,sombra,dobra,corpo,pele="#C98A5E"){var a,af,b,base,c,ca,cj,ct,d,fx,hip,m,perna,q,r,w,x0,x1;;[ct,cj,ca,af]=B.it(B.at(G.PERNA,corpo));
fx=B.at(({["social"]:[1,1,1.08],["slim"]:[0.82,0.68,0.62],["jeans"]:[0.96,0.92,0.98],["sarja"]:[1,0.9,0.82],["cargo"]:[1.06,1.16,0.96],["larga"]:[1.1,1.38,2.0],["moletom"]:[1.08,1.3,0.7]}),estilo);
;[ct,cj,ca]=B.it([B.mul(ct,fx[0]),B.mul(cj,fx[1]),B.mul(ca,fx[2])]);
q=((X,y)=>G._f(corpo,false,X,y));
base=B.M.get(({["slim"]:1026,["moletom"]:1036,["sarja"]:1042,["larga"]:1066}),estilo,1056);
hip=B.max(B.mul(72,G.k_de(corpo,648)),B.add(af,(ct/2)));
r="";
if(((base<1050))){for(m of B.it([(-1),1])){c=(300+B.mul(m,af));
w=B.max(B.mul(ca,0.7),18);
r=B.add(r,G.P(("M"+B.s(q((c-(w/2)),(base-20)))+" L"+B.s(q(B.add(c,(w/2)),(base-20)))+" L"+B.s(q(B.add(c,(w/2)),1064))+" L"+B.s(q((c-(w/2)),1064))+"Z"),((B.eq(estilo,"moletom"))?"#EDE7DA":pele),4));
}
}
perna=B.def((function(m){var c;c=(300+B.mul(m,af));
return [q((300+B.mul(m,hip)),632),q((300+B.mul(m,(hip+4))),700),q(B.add(c,(B.mul(m,ct)/2)),740),q(B.add(c,(B.mul(m,cj)/2)),880),q(B.add(c,(B.mul(m,ca)/2)),base),q((c-(B.mul(m,ca)/2)),base),q((c-(B.mul(m,cj)/2)),880)];
}),["m"]);
a=perna((-1));
b=perna(1);
d=("M"+B.s(a[0])+" C"+B.s(a[1])+" "+B.s(a[2])+" "+B.s(a[3])+" L"+B.s(a[4])+" L"+B.s(a[5])+" L"+B.s(a[6])+" L"+B.s(q(300,752))+" L"+B.s(b[6])+" L"+B.s(b[5])+" L"+B.s(b[4])+" L"+B.s(b[3])+" C"+B.s(b[2])+" "+B.s(b[1])+" "+B.s(b[0])+" C"+B.s(q(340,646))+" "+B.s(q(260,646))+" "+B.s(a[0])+"Z");
r=B.add(r,G.P(d,cor,5));
for(m of B.it([(-1),1])){c=(300+B.mul(m,af));
r=B.add(r,G.F(("M"+B.s(q(B.add(c,B.mul(B.mul(m,ct),0.42)),750))+" L"+B.s(q(B.add(c,B.mul(B.mul(m,cj),0.44)),880))+" L"+B.s(q(B.add(c,B.mul(B.mul(m,ca),0.44)),(base-6)))+" L"+B.s(q(B.add(c,B.mul(B.mul(m,ca),0.16)),(base-6)))+" C"+B.s(q(B.add(c,B.mul(B.mul(m,cj),0.1)),920))+" "+B.s(q(B.add(c,B.mul(B.mul(m,ct),0.12)),830))+" "+B.s(q(B.add(c,B.mul(B.mul(m,ct),0.2)),742))+"Z"),sombra,0.85));
if((B.eq(estilo,"social"))){r=B.add(r,B.add(G.T(("M"+B.s(q(c,752))+" L"+B.s(q(c,880))+" L"+B.s(q(c,1040))),dobra,4.5),G.T(("M"+B.s(q((c+4),756))+" L"+B.s(q((c+4),1040))),G.L,2,0.6)));
r=B.add(r,G.T(("M"+B.s(q((c-B.mul(ca,0.45)),1040))+" Q"+B.s(q(c,1030))+" "+B.s(q(B.add(c,B.mul(ca,0.2)),1044))),G.L,3));
}
if((B.eq(estilo,"slim"))){r=B.add(r,G.T(("M"+B.s(q((c-B.mul(B.mul(m,cj),0.3)),872))+" L"+B.s(q(B.add(c,B.mul(B.mul(m,cj),0.2)),884))+" M"+B.s(q((c-B.mul(ca,0.4)),(base-26)))+" L"+B.s(q(B.add(c,B.mul(ca,0.3)),(base-18)))+" M"+B.s(q((c-B.mul(ca,0.4)),(base-14)))+" L"+B.s(q(B.add(c,B.mul(ca,0.3)),(base-8)))),G.L,3,0.8));
r=B.add(r,G.T(("M"+B.s(q((c-B.mul(B.mul(m,ct),0.36)),760))+" L"+B.s(q((c-B.mul(B.mul(m,cj),0.28)),870))),"#FFFFFF",5,0.18));
}
if((B.eq(estilo,"jeans"))){r=B.add(r,G.F(("M"+B.s(q((c-B.mul(ct,0.2)),740))+" C"+B.s(q((c-B.mul(ct,0.3)),800))+" "+B.s(q((c-B.mul(cj,0.3)),860))+" "+B.s(q(c,884))+" C"+B.s(q(B.add(c,B.mul(cj,0.3)),860))+" "+B.s(q(B.add(c,B.mul(ct,0.3)),800))+" "+B.s(q(B.add(c,B.mul(ct,0.2)),740))+"Z"),"#A9CBE8",0.38));
r=B.add(r,B.add(G.T(("M"+B.s(q(B.add(c,B.mul(B.mul(m,ct),0.34)),668))+" C"+B.s(q(B.add(c,B.mul(m,4)),716))+" "+B.s(q((c-B.mul(m,14)),706))+" "+B.s(q((c-B.mul(B.mul(m,ct),0.34)),676))),"#E8A838",4.5),G.E(B.float(B.M.split(q(B.add(c,B.mul(B.mul(m,ct),0.3)),680))[0]),680,5,5,"#E8A838",2)));
r=B.add(r,G.T(("M"+B.s(q(B.add(c,B.mul(B.mul(m,ct),0.4)),720))+" L"+B.s(q(B.add(c,B.mul(B.mul(m,cj),0.34)),880))+" L"+B.s(q(B.add(c,B.mul(B.mul(m,ca),0.34)),1026))),"#E8A838",3.5));
r=B.add(r,G.T(("M"+B.s(q((c-B.mul(B.mul(m,cj),0.34)),866))+" L"+B.s(q(B.add(c,B.mul(B.mul(m,cj),0.1)),876))+" M"+B.s(q((c-B.mul(B.mul(m,cj),0.34)),888))+" L"+B.s(q(c,894))),"#A9CBE8",4));
r=B.add(r,B.add(G.P(("M"+B.s(q((c-B.mul(ca,0.62)),1026))+" L"+B.s(q(B.add(c,B.mul(ca,0.62)),1026))+" L"+B.s(q(B.add(c,B.mul(ca,0.6)),1058))+" L"+B.s(q((c-B.mul(ca,0.6)),1058))+"Z"),"#8FB4D6",4),G.T(("M"+B.s(q((c-B.mul(ca,0.5)),1035))+" L"+B.s(q(B.add(c,B.mul(ca,0.5)),1035))),"#E8A838",2.5)));
}
if((B.eq(estilo,"sarja"))){r=B.add(r,B.add(G.T(("M"+B.s(q(B.add(c,B.mul(B.mul(m,ct),0.02)),652))+" L"+B.s(q(B.add(c,B.mul(B.mul(m,ct),0.46)),724))),G.L,5),G.T(("M"+B.s(q(B.add(c,B.mul(B.mul(m,ct),0.08)),650))+" L"+B.s(q(B.add(c,B.mul(B.mul(m,ct),0.5)),718))),dobra,3)));
r=B.add(r,G.P(("M"+B.s(q((c-B.mul(ca,0.6)),(base-18)))+" L"+B.s(q(B.add(c,B.mul(ca,0.6)),(base-18)))+" L"+B.s(q(B.add(c,B.mul(ca,0.58)),(base+2)))+" L"+B.s(q((c-B.mul(ca,0.58)),(base+2)))+"Z"),dobra,3.5));
}
if((B.eq(estilo,"cargo"))){;[x0,x1]=B.it([B.add(c,B.mul(B.mul(m,ct),0.02)),B.add(c,B.mul(m,(B.mul(cj,0.5)+16)))]);
r=B.add(r,G.P(("M"+B.s(q(x0,790))+" L"+B.s(q(x1,796))+" Q"+B.s(q(B.add(x1,B.mul(m,5)),840))+" "+B.s(q((x1-B.mul(m,6)),880))+" L"+B.s(q(B.add(x0,B.mul(m,2)),872))+"Z"),cor,4.5));
r=B.add(r,G.P(("M"+B.s(q((x0-B.mul(m,3)),776))+" L"+B.s(q(B.add(x1,B.mul(m,4)),782))+" L"+B.s(q(B.add(x1,B.mul(m,2)),808))+" L"+B.s(q((B.add(x0,x1)/2),820))+" L"+B.s(q((x0-B.mul(m,3)),802))+"Z"),sombra,4));
r=B.add(r,G.E(B.float(B.M.split(q((B.add(x0,x1)/2),804))[0]),804,5.5,5.5,"#D9C48A",2.5));
r=B.add(r,B.add(B.add(G.T(("M"+B.s(q((c-B.mul(ca,0.5)),1028))+" L"+B.s(q(B.add(c,B.mul(ca,0.5)),1028))),G.L,9),G.T(("M"+B.s(q((c-B.mul(ca,0.5)),1028))+" L"+B.s(q(B.add(c,B.mul(ca,0.5)),1028))),"#D9C48A",3.5)),G.T(("M"+B.s(q(c,1030))+" l-7 24 M"+B.s(q(c,1030))+" l9 22"),"#D9C48A",4)));
}
if((B.eq(estilo,"larga"))){r=B.add(r,B.add(G.T(("M"+B.s(q((c-B.mul(ct,0.14)),750))+" L"+B.s(q((c-B.mul(ca,0.22)),1058))+" M"+B.s(q(B.add(c,B.mul(ct,0.14)),750))+" L"+B.s(q(B.add(c,B.mul(ca,0.22)),1058))),dobra,4.5),G.T(("M"+B.s(q(c,900))+" L"+B.s(q(c,1060))),G.L,3,0.6)));
}
if((B.eq(estilo,"moletom"))){r=B.add(r,G.T(("M"+B.s(q(B.add(c,B.mul(B.mul(m,ct),0.36)),660))+" L"+B.s(q(B.add(c,B.mul(B.mul(m,cj),0.4)),880))+" L"+B.s(q(B.add(c,B.mul(B.mul(m,ca),0.44)),1000))),"#F4EFE4",8));
r=B.add(r,G.T(("M"+B.s(q((c-B.mul(cj,0.4)),990))+" q10 16 0 26 M"+B.s(q((c-B.mul(m,4)),996))+" q8 14 0 28"),G.L,3,0.7));
r=B.add(r,G.P(("M"+B.s(q((c-B.mul(ca,0.55)),1008))+" L"+B.s(q(B.add(c,B.mul(ca,0.55)),1008))+" L"+B.s(q(B.add(c,B.mul(ca,0.5)),(base+6)))+" L"+B.s(q((c-B.mul(ca,0.5)),(base+6)))+"Z"),sombra,4));
r=B.add(r,G.T(("M"+B.s(q((c-B.mul(ca,0.3)),1012))+" v24 M"+B.s(q(c,1012))+" v26 M"+B.s(q(B.add(c,B.mul(ca,0.3)),1012))+" v24"),G.L,2.5,0.7));
}
}
if((B.eq(estilo,"moletom"))){r=B.add(r,B.add(G.T(("M"+B.s(q(288,646))+" l-6 62 M"+B.s(q(312,646))+" l5 56"),"#F4EFE4",6),G.E(300,646,8,6,sombra,2)));
}
return B.add(r,G.T(("M"+B.s(q(300,660))+" L"+B.s(q(300,750))),G.L,3.5));
}),["estilo", "cor", "sombra", "dobra", "corpo", "pele"]);
G.pernas_nuas=B.def((function(pk,corpo,fem,y0){var af,b,barr,c,ca,cj,ct,m,q,r,ym;;[ct,cj,ca,af]=B.it(B.at(G.PERNA,corpo));
b=pk["b"];
if(B.t(fem)){;[ct,cj,ca]=B.it([B.mul(ct,0.8),B.mul(cj,0.78),B.mul(ca,0.7)]);
}else{cj=B.mul(cj,0.92);
ca=B.mul(ca,0.72);
}
q=((X,y)=>G._f(corpo,fem,X,y));
r="";
for(m of B.it([(-1),1])){c=(300+B.mul(B.mul(m,af),(B.t(fem)?0.82:1)));
barr=B.mul(cj,((B.in_(corpo,["forte","musculoso"]))?1.3:1.08));
ym=B.add(y0,B.mul((1062-y0),0.34));
r=B.add(r,G.P(("M"+B.s(q((c-(cj/2)),y0))+" C"+B.s(q(((c-(barr/2))-2),ym))+" "+B.s(q((c-(ca/2)),1010))+" "+B.s(q((c-(ca/2)),1062))+" L"+B.s(q(B.add(c,(ca/2)),1062))+" C"+B.s(q(B.add(c,(ca/2)),1010))+" "+B.s(q((B.add(c,(barr/2))+2),ym))+" "+B.s(q(B.add(c,(cj/2)),y0))+"Z"),b,4));
r=B.add(r,G.F(("M"+B.s(q(B.add(c,B.mul(B.mul(m,cj),0.34)),(y0+8)))+" C"+B.s(q(B.add(c,B.mul(B.mul(m,barr),0.46)),ym))+" "+B.s(q(B.add(c,B.mul(B.mul(m,ca),0.36)),1000))+" "+B.s(q(B.add(c,B.mul(B.mul(m,ca),0.36)),1056))+" L"+B.s(q(B.add(c,B.mul(B.mul(m,ca),0.08)),1056))+" C"+B.s(q(B.add(c,B.mul(B.mul(m,ca),0.2)),990))+" "+B.s(q(B.add(c,B.mul(B.mul(m,cj),0.14)),ym))+" "+B.s(q(B.add(c,B.mul(B.mul(m,cj),0.1)),(y0+8)))+"Z"),pk["s"],0.6));
if(((B.eq(corpo,"musculoso")) && !B.t(fem))){r=B.add(r,G.T(("M"+B.s(q((c-B.mul(B.mul(m,cj),0.2)),(ym-22)))+" C"+B.s(q((c-B.mul(B.mul(m,barr),0.36)),(ym+10)))+" "+B.s(q((c-B.mul(m,4)),(ym+34)))+" "+B.s(q((c-B.mul(m,3)),(ym+52)))),pk["s"],4));
}
}
return r;
}),["pk", "corpo", "fem", "y0"]);
G.detalhes_corpo=B.def((function(corpo,fem){var q,r,rx;r="";
if((B.eq(corpo,"gordinho"))){rx=B.mul(B.mul(72,G.k_de(corpo,590,fem)),0.86);
q=(B.t(fem)?14:0);
r=B.add(r,G.F(("M"+B.s((300-rx))+" "+B.s((580+q))+" C"+B.s((300-B.mul(rx,0.7)))+" "+B.s((652+q))+" "+B.s((300+B.mul(rx,0.7)))+" "+B.s((652+q))+" "+B.s((300+rx))+" "+B.s((580+q))+" C"+B.s((300+B.mul(rx,0.66)))+" "+B.s((626+q))+" "+B.s((300-B.mul(rx,0.66)))+" "+B.s((626+q))+" "+B.s((300-rx))+" "+B.s((580+q))+"Z"),"#000",0.18));
r=B.add(r,G.T(("M"+B.s((300-rx))+" "+B.s((576+q))+" C"+B.s((300-B.mul(rx,0.74)))+" "+B.s((650+q))+" "+B.s((300+B.mul(rx,0.74)))+" "+B.s((650+q))+" "+B.s((300+rx))+" "+B.s((576+q))),G.L,4));
}
if(((B.eq(corpo,"forte")) && !B.t(fem))){rx=B.mul(B.mul(72,G.k_de(corpo,505)),0.66);
r=B.add(r,G.T(("M"+B.s((300-rx))+" 540 q"+B.s(B.mul(rx,0.5))+" 16 "+B.s((rx-14))+" 2 M"+B.s((300+rx))+" 540 q"+B.s(B.mul((-rx),0.5))+" 16 "+B.s(((-rx)+14))+" 2"),G.L,4,0.28));
}
if(((B.eq(corpo,"musculoso")) && !B.t(fem))){rx=B.mul(B.mul(72,G.k_de(corpo,505)),0.72);
r=B.add(r,G.F(("M"+B.s((300-rx))+" 508 C"+B.s((300-rx))+" 542 270 548 300 532 C330 548 "+B.s((300+rx))+" 542 "+B.s((300+rx))+" 508 C"+B.s((300+B.mul(rx,0.8)))+" 532 326 536 300 520 C274 536 "+B.s((300-B.mul(rx,0.8)))+" 532 "+B.s((300-rx))+" 508Z"),"#000",0.15));
r=B.add(r,(B.add(("<g opacity=\"0.6\">"+G.T(("M"+B.s((300-rx))+" 504 C"+B.s((300-rx))+" 542 270 548 300 532 C330 548 "+B.s((300+rx))+" 542 "+B.s((300+rx))+" 504"),G.L,5.5)),G.T("M300 492 V532",G.L,4))+"</g>"));
r=B.add(r,(("<g opacity=\"0.42\">"+G.T("M300 556 V620 M276 566 q12 7 22 2 M302 568 q10 5 22-2 M279 592 q10 6 19 2 M302 594 q9 4 19-2",G.L,4.5))+"</g>"));
r=B.add(r,G.T(("M"+B.s((300-B.mul(rx,0.96)))+" 560 Q"+B.s((300-B.mul(rx,0.66)))+" 600 "+B.s((300-B.mul(rx,0.62)))+" 640 M"+B.s((300+B.mul(rx,0.96)))+" 560 Q"+B.s((300+B.mul(rx,0.66)))+" 600 "+B.s((300+B.mul(rx,0.62)))+" 640"),G.L,4,0.35));
}
return r;
}),["corpo", "fem"]);
G.trapezio=B.def((function(cor,corpo,fem){var X,m,r;if(((!B.eq(corpo,"musculoso")) || B.t(fem))){return "";
}
r="";
for(m of B.it([(-1),1])){X=((x)=>(300+B.mul(m,x)));
r=B.add(r,B.add(G.F(("M"+B.s(X(26))+" 396 C"+B.s(X(36))+" 428 "+B.s(X(66))+" 432 "+B.s(X(104))+" 446 L"+B.s(X(60))+" 470 L"+B.s(X(26))+" 450Z"),cor),G.T(("M"+B.s(X(34))+" 402 C"+B.s(X(40))+" 430 "+B.s(X(66))+" 432 "+B.s(X(104))+" 446"),G.L,4.5)));
}
return r;
}),["cor", "corpo", "fem"]);
G.BRACO=({["magro"]:[58,46,36,42,36],["medio"]:[64,54,42,48,40],["gordinho"]:[92,90,70,70,48],["forte"]:[94,82,62,70,50],["musculoso"]:[106,104,48,80,44]});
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
G._seg=B.def((function(a,b,wa,wm,wb,tm=0.45){var m,mm,nx,ny,o,ux,uy;;[ux,uy]=B.it(G._u(a,b));
;[nx,ny]=B.it([(-uy),ux]);
m=G._lerp(a,b,tm);
o=((p,w)=>[B.add(p[0],(B.mul(nx,w)/2)),B.add(p[1],(B.mul(ny,w)/2))]);
mm=(B.mul(wm,1.18)-B.mul(B.add(wa,wb),0.09));
return ("M"+B.s(G._pt(o(a,wa)))+" Q"+B.s(G._pt(o(m,mm)))+" "+B.s(G._pt(o(b,wb)))+" C"+B.s(G._pt([B.add(o(b,wb)[0],B.mul(B.mul(ux,wb),0.6)),B.add(o(b,wb)[1],B.mul(B.mul(uy,wb),0.6))]))+" "+B.s(G._pt([B.add(o(b,(-wb))[0],B.mul(B.mul(ux,wb),0.6)),B.add(o(b,(-wb))[1],B.mul(B.mul(uy,wb),0.6))]))+" "+B.s(G._pt(o(b,(-wb))))+" Q"+B.s(G._pt(o(m,(-mm))))+" "+B.s(G._pt(o(a,(-wa))))+" C"+B.s(G._pt([(o(a,(-wa))[0]-B.mul(B.mul(ux,wa),0.6)),(o(a,(-wa))[1]-B.mul(B.mul(uy,wa),0.6))]))+" "+B.s(G._pt([(o(a,wa)[0]-B.mul(B.mul(ux,wa),0.6)),(o(a,wa)[1]-B.mul(B.mul(uy,wa),0.6))]))+" "+B.s(G._pt(o(a,wa)))+"Z");
}),["a", "b", "wa", "wm", "wb", "tm"]);
G._braco_sup=B.def((function(S,E_,m,om,bi,co,corpo,fim=1.0){var N,P_,aberto,axila,cint,d,d1,d2,d3,delta,fi,fo,meio,n,pi,po,topo,tx,u,w;u=G._u(S,E_);
n=[B.mul(m,u[1]),B.mul((-m),u[0])];
d=G.math.hypot((E_[0]-S[0]),(E_[1]-S[1]));
N=[(300+B.mul(m,30)),421];
tx=(B.abs((S[0]-300))+20);
topo=G._mais(G._mais(S,u,B.mul((-om),0.02)),n,B.mul(om,0.46));
delta=G._mais(G._lerp(S,E_,0.26),n,B.mul(om,0.54));
cint=G._mais(G._lerp(S,E_,0.45),n,B.mul(bi,((B.eq(corpo,"musculoso"))?0.4:0.5)));
axila=G._mais(G._lerp(S,E_,0.3),n,B.mul((-bi),0.46));
d1=("M"+B.s(G._pt(N))+" C"+B.s(G._pt([(300+B.mul(m,(30+B.mul((tx-30),0.45)))),420]))+" "+B.s(G._pt([(300+B.mul(m,(tx+1))),419]))+" "+B.s(G._pt(topo))+" C"+B.s(G._pt(G._mais(topo,u,B.mul(om,0.16))))+" "+B.s(G._pt(G._mais(delta,u,B.mul((-d),0.08))))+" "+B.s(G._pt(delta)));
if(((fim>=1))){fo=G._mais(E_,n,B.mul(co,0.5));
fi=G._mais(E_,n,B.mul((-co),0.5));
meio=G._mais(G._lerp(S,E_,0.68),n,B.mul(bi,((B.eq(corpo,"musculoso"))?0.6:0.52)));
d2=(" C"+B.s(G._pt(G._mais(delta,u,B.mul(d,0.08))))+" "+B.s(G._pt(G._mais(cint,u,B.mul((-d),0.06))))+" "+B.s(G._pt(cint))+" Q"+B.s(G._pt(meio))+" "+B.s(G._pt(fo)));
d3=(" C"+B.s(G._pt(G._mais(fo,u,B.mul(co,0.6))))+" "+B.s(G._pt(G._mais(fi,u,B.mul(co,0.6))))+" "+B.s(G._pt(fi))+" Q"+B.s(G._pt(G._mais(G._lerp(S,E_,0.62),n,B.mul((-bi),0.56))))+" "+B.s(G._pt(axila)));
}else{P_=G._lerp(S,E_,fim);
w=B.mul(bi,1.04);
po=G._mais(P_,n,B.mul(w,0.52));
pi=G._mais(P_,n,B.mul((-w),0.5));
d2=(" C"+B.s(G._pt(G._mais(delta,u,B.mul(d,0.1))))+" "+B.s(G._pt(G._mais(po,u,B.mul((-d),0.06))))+" "+B.s(G._pt(po)));
d3=(" Q"+B.s(G._pt(G._mais(P_,u,B.mul(w,0.12))))+" "+B.s(G._pt(pi))+" L"+B.s(G._pt(axila)));
}
aberto=B.add(B.add(d1,d2),d3);
return [aberto,(aberto+(" Q"+B.s(G._pt([(S[0]-B.mul(B.mul(m,om),0.12)),(S[1]+2)]))+" "+B.s(G._pt([N[0],(N[1]+26)]))+" L"+B.s(G._pt(N))+"Z"))];
}),["S", "E_", "m", "om", "bi", "co", "corpo", "fim"]);
G._juntos=B.def((function(partes,cor,w=9){return B.add(B.M.join("",(()=>{const __r=[];for(const [c,_] of B.it(partes)){__r.push(("<path d=\""+B.s(c)+"\" fill=\"none\" stroke=\""+B.s(G.L)+"\" stroke-width=\""+B.s(w)+"\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>"));}return __r;})()),B.M.join("",(()=>{const __r=[];for(const [_,f] of B.it(partes)){__r.push(G.F(f,cor));}return __r;})()));
}),["partes", "cor", "w"]);
G.braco=B.def((function(S,E_,W,corpo,fem,pk,cor,sombra,manga,punho,m=null){var a,an,ante,b,bi,co,em,fim,n,nx,ny,om,op,pu,s,sl,u,ux,uy,wf;;[om,bi,co,an,pu]=B.it(B.at(G.BRACO,corpo));
if(B.t(fem)){;[om,bi,co,an,pu]=B.it([B.mul(om,0.8),B.mul(bi,0.78),B.mul(co,0.82),B.mul(an,0.8),B.mul(B.min(pu,40),0.95)]);
if((B.eq(corpo,"musculoso"))){bi=B.mul(bi,1.04);
co=B.mul(co,0.94);
}
}
if(((m==null))){m=(((S[0]<300))?(-1):1);
}
ante=G._seg(E_,W,co,an,pu,0.34);
s=G._juntos([G._braco_sup(S,E_,m,om,bi,co,corpo),[ante,ante]],pk["b"]);
s=B.add(s,G.T(("M"+B.s(G._pt(G._lerp(E_,W,0.14)))+" L"+B.s(G._pt(G._lerp(E_,W,0.6)))),pk["s"],B.max(5,B.mul(an,0.13)),0.3));
u=G._u(S,E_);
n=[B.mul(m,u[1]),B.mul((-m),u[0])];
em=B.def((function(t,q){return G._mais(G._lerp(S,E_,t),n,q);
}),["t", "q"]);
if((B.eq(manga,"curta"))){s=B.add(s,G._juntos([G._braco_sup(S,E_,m,om,bi,co,corpo,0.56)],cor));
s=B.add(s,G.T(("M"+B.s(G._pt(em(0.48,B.mul(bi,0.46))))+" Q"+B.s(G._pt(em(0.54,0)))+" "+B.s(G._pt(em(0.48,B.mul((-bi),0.42))))),sombra,5,0.8));
}else{fim=G._lerp(E_,W,((B.eq(manga,"longa"))?0.82:0.4));
wf=((B.eq(manga,"longa"))?B.add(co,B.mul((pu-co),0.82)):B.mul(an,1.02));
sl=G._seg(E_,fim,co,B.max(B.mul(an,((B.eq(manga,"longa"))?0.98:1.0)),co),wf,((B.eq(manga,"longa"))?0.4:0.5));
s=B.add(s,G._juntos([G._braco_sup(S,E_,m,om,bi,co,corpo),[sl,sl]],cor));
;[ux,uy]=B.it(G._u(E_,W));
;[nx,ny]=B.it([(-uy),ux]);
a=[B.add(fim[0],B.mul(B.mul(nx,wf),0.53)),B.add(fim[1],B.mul(B.mul(ny,wf),0.53))];
b=[(fim[0]-B.mul(B.mul(nx,wf),0.53)),(fim[1]-B.mul(B.mul(ny,wf),0.53))];
s=B.add(s,B.add(G.T(("M"+B.s(G._pt(a))+" L"+B.s(G._pt(b))),G.L,19),G.T(("M"+B.s(G._pt(a))+" L"+B.s(G._pt(b))),punho,11)));
}
s=B.add(s,G.T(("M"+B.s(G._pt(em(((B.eq(manga,"curta"))?0.62:0.3),B.mul((-bi),0.3))))+" Q"+B.s(G._pt(em(0.76,B.mul((-bi),0.4))))+" "+B.s(G._pt(em(0.92,B.mul((-co),0.28))))),((B.eq(manga,"curta"))?pk["s"]:sombra),B.max(6,B.mul(bi,0.13)),0.65));
if((!B.eq(manga,"curta"))){s=B.add(s,G.T(("M"+B.s(G._pt(em(0.2,B.mul(om,0.22))))+" Q"+B.s(G._pt(em(0.44,B.mul(bi,0.26))))+" "+B.s(G._pt(em(0.7,B.mul(bi,0.24))))),"#FFFFFF",B.max(5,B.mul(bi,0.1)),0.13));
}
if((B.eq(corpo,"musculoso"))){op=(!B.t(fem)?0.6:0.38);
s=B.add(s,G.T(("M"+B.s(G._pt(em(0.2,B.mul(om,0.44))))+" Q"+B.s(G._pt(em(0.5,B.mul(om,0.1))))+" "+B.s(G._pt(em(0.34,B.mul((-om),0.3))))),G.L,3.4,op));
s=B.add(s,G.T(("M"+B.s(G._pt(em(0.5,B.mul((-bi),0.2))))+" Q"+B.s(G._pt(em(0.66,B.mul((-bi),0.52))))+" "+B.s(G._pt(em(0.84,B.mul((-bi),0.22))))),G.L,3.4,op));
s=B.add(s,G.E(...B.it(em(0.66,B.mul((-bi),0.12))),B.mul(bi,0.14),B.mul(bi,0.1),"#FFFFFF",0,0.18));
if((!B.eq(manga,"longa"))){s=B.add(s,G.T(("M"+B.s(G._pt(G._lerp(E_,W,0.14)))+" Q"+B.s(G._pt([(G._lerp(E_,W,0.36)[0]-B.mul(m,7)),G._lerp(E_,W,0.36)[1]]))+" "+B.s(G._pt(G._lerp(E_,W,0.58)))),G.L,3,B.mul(op,0.7)));
}
}
if((B.eq(corpo,"gordinho"))){s=B.add(s,G.T(("M"+B.s(G._pt(em(0.88,B.mul(co,0.4))))+" Q"+B.s(G._pt(em(1.02,0)))+" "+B.s(G._pt(em(0.9,B.mul((-co),0.34))))),G.L,3,0.35));
}
return s;
}),["S", "E_", "W", "corpo", "fem", "pk", "cor", "sombra", "manga", "punho", "m"]);
G.mao_solta=B.def((function(x,y,pk,m,esc=1.5,ang=0){var d,s;d="M-15 -8 C-20 6 -23 22 -22 36 C-22 46 -19 54 -14 57 C-12 63 -6 66 -2 63 C2 68 9 66 10 60 C14 58 15 52 14 46 C14 40 13 34 12 30 C16 36 18 44 22 46 C28 49 32 44 30 36 C28 24 22 8 15 -8Z";
s=B.add(B.add(G.F(d,pk["b"]),G.F("M-15 -6 C-19 8 -21 24 -20 36 C-20 46 -17 52 -13 55 C-14 40 -13 18 -8 -6Z",pk["s"],0.55)),G.T(B.sl(d,null,(-1),null),G.L,3.2));
s=B.add(s,G.T("M-12 40 C-12 48 -12 52 -11 56 M-2 40 C-1 50 -1 56 -2 62 M8 40 C10 48 10 54 10 59",G.L,2.4,0.85));
s=B.add(s,G.T("M-12 -8 L12 -8",pk["b"],4));
return ("<g transform=\"translate("+B.f(x,".1f")+" "+B.f(y,".1f")+") rotate("+B.f(ang,".0f")+") scale("+B.s((((m<0))?esc:(-esc)))+" "+B.s(esc)+")\">"+B.s(s)+"</g>");
}),["x", "y", "pk", "m", "esc", "ang"]);
;[G.TUBO,G.LUZ]=B.it(["#8793A3","#E6EBF2"]);
G._tubo=B.def((function(d,w=15){return B.add(B.add(G.T(d,G.L,(w+8)),G.T(d,G.TUBO,w)),G.T(d,G.LUZ,B.max(3,B.mul(w,0.22)),0.85));
}),["d", "w"]);
G._el=B.def((function(x,y,rx,ry,cor,w,o=1){return ("<ellipse cx=\""+B.s(x)+"\" cy=\""+B.s(y)+"\" rx=\""+B.s(rx)+"\" ry=\""+B.s(ry)+"\" fill=\"none\" stroke=\""+B.s(cor)+"\" stroke-width=\""+B.s(w)+"\" opacity=\""+B.s(o)+"\"/>");
}),["x", "y", "rx", "ry", "cor", "w", "o"]);
G._roda=B.def((function(x,m){var cy,i,s,t;cy=914;
s=("<g transform=\"rotate("+B.s(B.mul(m,3))+" "+B.s(x)+" 1086)\">");
s=B.add(s,B.add(B.add(G._el(x,cy,60,170,G.L,36),G._el(x,cy,60,170,"#2B2F38",28)),G._el((x-B.mul(m,4)),cy,64,174,"#6A7180",4,0.8)));
s=B.add(s,B.add((("<ellipse cx=\""+B.s(x)+"\" cy=\""+B.s(cy)+"\" rx=\"46\" ry=\"156\" fill=\"#DCE2EA\" opacity=\".28\"/>")+G._el(x,cy,46,156,G.L,11)),G._el(x,cy,46,156,"#C3CBD6",6)));
for(i of B.it(B.range(12))){t=((B.mul(i,G.math.pi)/6)+0.2);
s=B.add(s,G.T(("M"+B.s(x)+" "+B.s(cy)+" L"+B.f(B.add(x,B.mul(44,G.math.cos(t))),".1f")+" "+B.f(B.add(cy,B.mul(153,G.math.sin(t))),".1f")),"#8A94A4",3.5));
}
s=B.add(s,B.add(B.add(G._el(B.add(x,B.mul(m,15)),cy,45,146,G.L,15),G._el(B.add(x,B.mul(m,15)),cy,45,146,"#AEB7C4",9)),G._el(B.add(x,B.mul(m,17)),cy,45,146,"#F4F7FA",2.5,0.9)));
s=(s+("<ellipse cx=\""+B.s(x)+"\" cy=\""+B.s(cy)+"\" rx=\"15\" ry=\"30\" fill=\"#3A4150\" stroke=\""+B.s(G.L)+"\" stroke-width=\"5\"/><ellipse cx=\""+B.s(B.add(x,B.mul(m,3)))+"\" cy=\""+B.s(cy)+"\" rx=\"7\" ry=\"15\" fill=\"#D5DBE4\" stroke=\""+B.s(G.L)+"\" stroke-width=\"3\"/>"));
return (s+"</g>");
}),["x", "m"]);
G.cadeira_atras=B.def((function(){var X,m,s;s=("<ellipse cx=\"300\" cy=\"1094\" rx=\"262\" ry=\"26\" fill=\"#000\" opacity=\".17\"/>");
for(m of B.it([(-1),1])){X=((x)=>(300+B.mul(m,x)));
s=B.add(s,G._tubo(("M"+B.s(X(104))+" 880 L"+B.s(X(104))+" 556 Q"+B.s(X(104))+" 536 "+B.s(X(126))+" 534 L"+B.s(X(148))+" 532"),14));
s=B.add(s,B.add(B.add(G.T(("M"+B.s(X(130))+" 533.5 L"+B.s(X(158))+" 531"),G.L,30),G.T(("M"+B.s(X(130))+" 533.5 L"+B.s(X(158))+" 531"),"#1E222B",22)),G.T(("M"+B.s(X(134))+" 528 L"+B.s(X(154))+" 526"),"#6A7180",4)));
}
s=B.add(s,G.P("M198 566 C246 546 354 546 402 566 L406 806 C340 824 260 824 194 806Z","#2F3A52",6));
s=B.add(s,B.add(G.F("M198 572 C204 660 204 740 198 802 L226 810 C222 720 224 640 230 566Z","#1D2538"),G.T("M214 578 C262 562 338 562 386 578 M214 792 C262 806 338 806 386 792","#8FA0C0",3,0.8)));
for(m of B.it([(-1),1])){X=((x)=>(300+B.mul(m,x)));
s=B.add(s,G.P(("M"+B.s(X(96))+" 782 L"+B.s(X(150))+" 782 C"+B.s(X(158))+" 830 "+B.s(X(150))+" 866 "+B.s(X(124))+" 884 L"+B.s(X(100))+" 884Z"),"#3C465E",5));
}
s=B.add(s,B.add(G._roda(150,(-1)),G._roda(450,1)));
s=B.add(s,B.add(B.add(G._tubo("M188 884 H412",14),G._tubo("M196 884 L404 1000",10)),G._tubo("M404 884 L196 1000",10)));
s=B.add(s,G.P("M186 806 C240 794 360 794 414 806 L420 846 C420 862 410 868 396 868 L204 868 C190 868 180 862 180 846Z","#2F3A52",6));
s=B.add(s,B.add(G.F("M186 844 C240 852 360 852 414 844 L414 860 L186 860Z","#1B2233"),G.T("M196 814 C248 804 352 804 404 814","#8FA0C0",4,0.8)));
return s;
}),[]);
G.apoios=B.def((function(){var X,m,r;r="";
for(m of B.it([(-1),1])){X=((x)=>(300+B.mul(m,x)));
r=B.add(r,G._tubo(("M"+B.s(X(128))+" 796 L"+B.s(X(128))+" 846"),12));
r=B.add(r,B.add(G.P(("M"+B.s(X(98))+" 772 C"+B.s(X(100))+" 764 "+B.s(X(150))+" 764 "+B.s(X(156))+" 774 L"+B.s(X(154))+" 794 C"+B.s(X(150))+" 802 "+B.s(X(102))+" 802 "+B.s(X(98))+" 794Z"),"#20242E",5),G.T(("M"+B.s(X(106))+" 773 H"+B.s(X(148))),"#6A7180",4)));
}
return r;
}),[]);
G.pousa_pes=B.def((function(){var X,m,s;s="";
for(m of B.it([(-1),1])){X=((x)=>(300+B.mul(m,x)));
s=B.add(s,G._tubo(("M"+B.s(X(98))+" 858 C"+B.s(X(102))+" 930 "+B.s(X(96))+" 990 "+B.s(X(84))+" 1048"),13));
s=B.add(s,G._tubo(("M"+B.s(X(108))+" 884 L"+B.s(X(120))+" 1040"),11));
s=B.add(s,G.P(("M"+B.s(X(106))+" 1030 h"+B.s(B.mul(m,28))+" l"+B.s(B.mul(m,2))+" 30 h"+B.s(B.mul((-m),10))+" l"+B.s(B.mul((-m),2))+" -18 h"+B.s(B.mul((-m),18))+"Z"),"#8793A3",4));
s=B.add(s,B.add(G.E(X(132),1064,19,29,"#2B2F38",6),G.E(X(132),1064,8,13,"#D5DBE4",3)));
s=B.add(s,B.add(G.P(("M"+B.s(X(14))+" 1040 L"+B.s(X(96))+" 1040 L"+B.s(X(106))+" 1066 L"+B.s(X(8))+" 1066Z"),"#59627A",5),G.P(("M"+B.s(X(8))+" 1066 L"+B.s(X(106))+" 1066 L"+B.s(X(104))+" 1078 L"+B.s(X(10))+" 1078Z"),"#2F3545",4)));
s=B.add(s,G.T(("M"+B.s(X(22))+" 1047 H"+B.s(X(90))),"#AEB7C4",3,0.8));
}
return s;
}),[]);
G.colo_calca=B.def((function(cor,sombra,corpo){var af,c,ca,cj,ct,hip,m,s;;[ct,cj,ca,af]=B.it(B.at(G.PERNA,corpo));
af=B.max(af,48);
hip=B.max(B.mul(78,G.k_de(corpo,650)),82);
s=G.P(("M"+B.s((300-hip))+" 720 C"+B.s((300-B.mul(hip,0.5)))+" 704 "+B.s((300+B.mul(hip,0.5)))+" 704 "+B.s((300+hip))+" 720 L"+B.s(B.add((300+af),B.mul(ct,0.62)))+" 830 C"+B.s(B.add((300+af),B.mul(ct,0.3)))+" 890 "+B.s(((300+af)-B.mul(ct,0.4)))+" 880 300 836 C"+B.s(B.add((300-af),B.mul(ct,0.4)))+" 880 "+B.s(((300-af)-B.mul(ct,0.3)))+" 890 "+B.s(((300-af)-B.mul(ct,0.62)))+" 830Z"),cor,5);
for(m of B.it([(-1),1])){c=(300+B.mul(m,(af+4)));
s=B.add(s,G.P(("M"+B.s((c-(cj/2)))+" 846 C"+B.s((c-(cj/2)))+" 920 "+B.s((c-(ca/2)))+" 990 "+B.s((c-(ca/2)))+" 1040 L"+B.s(B.add(c,(ca/2)))+" 1040 C"+B.s(B.add(c,(ca/2)))+" 990 "+B.s(B.add(c,(cj/2)))+" 920 "+B.s(B.add(c,(cj/2)))+" 846 C"+B.s(B.add(c,B.mul(cj,0.3)))+" 876 "+B.s((c-B.mul(cj,0.3)))+" 876 "+B.s((c-(cj/2)))+" 846Z"),cor,5));
s=B.add(s,G.F(("M"+B.s(B.add(c,B.mul(B.mul(m,cj),0.3)))+" 872 C"+B.s(B.add(c,B.mul(B.mul(m,cj),0.34)))+" 930 "+B.s(B.add(c,B.mul(B.mul(m,ca),0.34)))+" 990 "+B.s(B.add(c,B.mul(B.mul(m,ca),0.36)))+" 1034 L"+B.s(B.add(c,B.mul(B.mul(m,ca),0.08)))+" 1034 L"+B.s(B.add(c,B.mul(B.mul(m,cj),0.06)))+" 876Z"),sombra,0.85));
s=B.add(s,G.T(("M"+B.s((c-B.mul(cj,0.42)))+" 838 C"+B.s((c-B.mul(cj,0.2)))+" 868 "+B.s(B.add(c,B.mul(cj,0.2)))+" 868 "+B.s(B.add(c,B.mul(cj,0.42)))+" 838"),G.L,4));
}
return B.add(s,G.T("M300 724 V832",G.L,3.5));
}),["cor", "sombra", "corpo"]);
G.colo_saia=B.def((function(cor,sombra,dobra,barra,pk,corpo,longa){var af,c,ca,cj,ct,fim,hip,m,s,w;;[ct,cj,ca,af]=B.it(B.at(G.PERNA,corpo));
af=B.max(B.mul(af,0.8),34);
s="";
hip=B.max(B.mul(76,G.k_de(corpo,650,true)),82);
fim=(B.t(longa)?1020:940);
if(!B.t(longa)){for(m of B.it([(-1),1])){c=(300+B.mul(m,af));
s=B.add(s,G.P(("M"+B.s((c-B.mul(cj,0.36)))+" 920 C"+B.s((c-B.mul(cj,0.4)))+" 970 "+B.s((c-B.mul(ca,0.34)))+" 1000 "+B.s((c-B.mul(ca,0.34)))+" 1044 L"+B.s(B.add(c,B.mul(ca,0.34)))+" 1044 C"+B.s(B.add(c,B.mul(ca,0.34)))+" 1000 "+B.s(B.add(c,B.mul(cj,0.4)))+" 970 "+B.s(B.add(c,B.mul(cj,0.36)))+" 920Z"),pk["b"],4));
}
}
w=B.max(B.add(af,B.mul(cj,0.6)),B.mul(hip,0.92));
s=B.add(s,G.P(("M"+B.s((300-hip))+" 720 C"+B.s((300-B.mul(hip,0.5)))+" 704 "+B.s((300+B.mul(hip,0.5)))+" 704 "+B.s((300+hip))+" 720 C"+B.s(((300+hip)+22))+" 770 "+B.s(((300+w)+20))+" 810 "+B.s(((300+w)+10))+" 846 C"+B.s((300+w))+" 890 "+B.s(((300+w)-4))+" "+B.s((fim-40))+" "+B.s(((300+w)+4))+" "+B.s(fim)+" C340 "+B.s((fim+18))+" 260 "+B.s((fim+18))+" "+B.s(((300-w)-4))+" "+B.s(fim)+" C"+B.s(((300-w)+4))+" "+B.s((fim-40))+" "+B.s((300-w))+" 890 "+B.s(((300-w)-10))+" 846 C"+B.s(((300-w)-20))+" 810 "+B.s(((300-hip)-22))+" 770 "+B.s((300-hip))+" 720Z"),cor,5));
s=B.add(s,G.F(("M"+B.s(((300-w)-6))+" 848 C"+B.s(((300-w)+6))+" 900 "+B.s(((300-w)+2))+" "+B.s((fim-40))+" "+B.s(((300-w)+2))+" "+B.s((fim-4))+" L"+B.s(((300-w)+34))+" "+B.s((fim+6))+" C"+B.s(((300-w)+24))+" 940 "+B.s(((300-w)+28))+" 890 "+B.s(((300-w)+40))+" 866Z"),sombra));
s=B.add(s,G.T(("M"+B.s(((300-w)-4))+" 848 C"+B.s((300-B.mul(w,0.45)))+" 866 "+B.s((300+B.mul(w,0.45)))+" 866 "+B.s(((300+w)+4))+" 848"),sombra,8));
return B.add(B.add(s,G.T(("M300 850 C296 910 300 "+B.s((fim-40))+" 296 "+B.s((fim+8))),dobra,4.5)),G.T(("M"+B.s((300-w))+" "+B.s((fim-16))+" C260 "+B.s((fim+2))+" 340 "+B.s((fim+2))+" "+B.s((300+w))+" "+B.s((fim-16))),barra,9));
}),["cor", "sombra", "dobra", "barra", "pk", "corpo", "longa"]);
G.sapatos_sentado=B.def((function(tipo,cor,pk,corpo){var af,ca,cj,ct,dx,m,s,x;;[ct,cj,ca,af]=B.it(B.at(G.PERNA,corpo));
af=((B.eq(tipo,"calca"))?(B.max(af,48)+4):B.max(B.mul(af,0.8),34));
s="";
for(m of B.it([(-1),1])){x=(300+B.mul(m,(af+2)));
if((B.eq(tipo,"sandalia"))){s=B.add(s,G.P(("M"+B.s((x-22))+" 1026 C"+B.s((x-24))+" 1044 "+B.s((x-34))+" 1048 "+B.s((x-32))+" 1056 C"+B.s((x-28))+" 1068 "+B.s((x+28))+" 1068 "+B.s((x+32))+" 1056 C"+B.s((x+34))+" 1048 "+B.s((x+24))+" 1044 "+B.s((x+22))+" 1026Z"),pk["b"],4));
for(dx of B.it([(-18),(-6),7,20])){s=B.add(s,G.E(B.add(x,dx),1052,7.5,8,pk["b"],3));
}
s=B.add(s,B.add(G.T(("M"+B.s((x-28))+" 1040 C"+B.s((x-10))+" 1032 "+B.s((x+10))+" 1032 "+B.s((x+28))+" 1040"),"#6B3A1E",9),G.T(("M"+B.s((x-33))+" 1062 C"+B.s((x-14))+" 1070 "+B.s((x+14))+" 1070 "+B.s((x+33))+" 1062"),"#5A3118",9)));
}else{s=B.add(s,B.add(G.P(("M"+B.s((x-22))+" 1030 C"+B.s((x-24))+" 1040 "+B.s((x-38))+" 1044 "+B.s((x-36))+" 1056 C"+B.s((x-30))+" 1068 "+B.s((x+30))+" 1068 "+B.s((x+36))+" 1056 C"+B.s((x+38))+" 1044 "+B.s((x+24))+" 1040 "+B.s((x+22))+" 1030Z"),cor,4),G.T(("M"+B.s((x-18))+" 1046 q18-6 36 0"),"#FFFFFF",3,0.35)));
}
}
return s;
}),["tipo", "cor", "pk", "corpo"]);
G.tranca=B.def((function(c,cl,x0=214,y0=352,x1=238,y1=556,w0=25,w1=13,fita="#D9A93C"){var a,b,cx,d,dy,h,i,m,n,s,ww,y;n=7;
h=((y1-y0)/n);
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
s=G.P((d+"Z"),c,4);
for(i of B.it(B.range(n))){a=B.add(y0,B.mul(i,h));
for([m,dy] of B.it([[(-1),0],[1,B.mul(h,0.5)]])){y=B.add(a,dy);
if(((B.add(y,B.mul(h,0.95))>(y1+4)))){continue;
}
s=B.add(s,G.T(("M"+B.f(B.add(cx(y),B.mul(B.mul(m,ww(y)),0.84)),".1f")+" "+B.f((y+2),".1f")+" C"+B.f(B.add(cx(y),B.mul(B.mul(m,ww(y)),0.8)),".1f")+" "+B.f(B.add(y,B.mul(h,0.55)),".1f")+" "+B.f(B.add(cx(y),B.mul(B.mul(m,ww(y)),0.3)),".1f")+" "+B.f(B.add(y,B.mul(h,0.8)),".1f")+" "+B.f((cx(B.add(y,h))-B.mul(B.mul(m,ww(y)),0.12)),".1f")+" "+B.f(B.add(y,B.mul(h,0.92)),".1f")),G.L,3.6));
s=B.add(s,G.T(("M"+B.f(B.add(cx(y),B.mul(B.mul(m,ww(y)),0.56)),".1f")+" "+B.f((y+6),".1f")+" C"+B.f(B.add(cx(y),B.mul(B.mul(m,ww(y)),0.5)),".1f")+" "+B.f(B.add(y,B.mul(h,0.4)),".1f")+" "+B.f(B.add(cx(y),B.mul(B.mul(m,ww(y)),0.25)),".1f")+" "+B.f(B.add(y,B.mul(h,0.55)),".1f")+" "+B.f(B.add(cx(y),B.mul(m,1)),".1f")+" "+B.f(B.add(y,B.mul(h,0.66)),".1f")),cl,4));
}
}
s=B.add(s,G.P(("M"+B.f((x1-B.mul(w1,0.9)),".1f")+" "+B.s(y1)+" h"+B.f(B.mul(w1,1.8),".1f")+" v15 h"+B.f(B.mul((-w1),1.8),".1f")+"Z"),fita,3.5));
return B.add(s,G.P(("M"+B.f((x1-B.mul(w1,0.8)),".1f")+" "+B.s((y1+15))+" C"+B.f((x1-B.mul(w1,1.3)),".1f")+" "+B.s((y1+40))+" "+B.f((x1-B.mul(w1,0.6)),".1f")+" "+B.s((y1+54))+" "+B.s((x1+2))+" "+B.s((y1+66))+" C"+B.s(x1)+" "+B.s((y1+48))+" "+B.f(B.add(x1,B.mul(w1,0.6)),".1f")+" "+B.s((y1+48))+" "+B.f(B.add(x1,B.mul(w1,0.7)),".1f")+" "+B.s((y1+60))+" C"+B.f(B.add(x1,B.mul(w1,1.3)),".1f")+" "+B.s((y1+44))+" "+B.f(B.add(x1,B.mul(w1,1.2)),".1f")+" "+B.s((y1+28))+" "+B.f(B.add(x1,B.mul(w1,0.8)),".1f")+" "+B.s((y1+15))+"Z"),c,3.5));
}),["c", "cl", "x0", "y0", "x1", "y1", "w0", "w1", "fita"]);
G.CINZA="#CFCBC4";
G.grisalhar=B.def((function(frag,base,nivel,uid,lados=[[214,205],[386,205]],ry=62,barba=false){var clip,ds,dx,f,finas,i,largas,m,op,rx,s,soft,x,y;if((!B.t(nivel) || !B.t(frag))){return frag;
}
ds=B.M.findall(G.re,B.mod("<path d=\"([^\"]+)\" fill=\"%s\"",base),frag);
if(!B.t(ds)){return frag;
}
clip=((("<clipPath id=\"gt"+B.s(uid)+"\">")+B.M.join("",(()=>{const __r=[];for(const d of B.it(ds)){__r.push(("<path d=\""+B.s(d)+"\"/>"));}return __r;})()))+"</clipPath>");
if((B.eq(nivel,"temporas"))){s=(clip+("<radialGradient id=\"gr"+B.s(uid)+"\"><stop offset=\"0\" stop-color=\"#E4E1DB\" stop-opacity=\"1\"/><stop offset=\".55\" stop-color=\"#D5D1CA\" stop-opacity=\".85\"/><stop offset=\"1\" stop-color=\"#CFCBC4\" stop-opacity=\"0\"/></radialGradient><g clip-path=\"url(#gt"+B.s(uid)+")\">"));
for([x,y] of B.it(lados)){s=(s+("<ellipse cx=\""+B.s(x)+"\" cy=\""+B.s(y)+"\" rx=\"28\" ry=\""+B.f(B.mul(ry,0.85),".0f")+"\" fill=\"url(#gr"+B.s(uid)+")\" opacity=\".85\"/>"));
}
return (B.add(frag,s)+"</g>");
}
;[f,op]=B.it(B.at(({["pouco"]:[0.14,0.34],["meio"]:[0.36,0.45],["muito"]:[0.64,0.55]}),nivel));
frag=B.M.replace(frag,("fill=\""+B.s(base)+"\""),("fill=\""+B.s(G.mix(base,G.CINZA,f))+"\""));
soft=("<filter id=\"gb"+B.s(uid)+"\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feGaussianBlur stdDeviation=\"7\"/></filter>");
largas="";
finas="";
if(B.t(barba)){for([x,y,rx,ry] of B.it([[262,372,17,44],[338,372,17,44],[300,408,20,40],[226,300,10,50],[374,300,10,50]])){largas=(largas+("<ellipse cx=\""+B.s(x)+"\" cy=\""+B.s(y)+"\" rx=\""+B.s(rx)+"\" ry=\""+B.s(ry)+"\"/>"));
}
for([i,dx] of B.it(B.enumerate([(-58),(-40),(-22),(-6),12,30,48,64,(-66),4]))){finas=(finas+("<path d=\"M"+B.s((300+dx))+" "+B.s((340+B.mod(B.mul(i,7),26)))+" q"+B.f(B.mul(dx,0.08),".0f")+" 22 "+B.f(B.mul((-dx),0.1),".0f")+" "+B.s((38+B.mod(B.mul(i,5),18)))+"\"/>"));
}
}else{for([i,dx] of B.it(B.enumerate([(-70),(-22),40,88,(-108),112]))){m=(((dx>0))?1:(-1));
largas=(largas+("<path d=\"M"+B.f((300+B.mul(dx,0.3)),".0f")+" "+B.s((90+B.mul(B.mod(i,3),8)))+" C"+B.f((300+B.mul(dx,0.9)),".0f")+" 100 "+B.s(B.add((300+dx),B.mul(m,8)))+" 160 "+B.s(B.add((300+dx),B.mul(m,6)))+" "+B.s((230+B.mul(B.mod(i,2),40)))+" S"+B.f((300+B.mul(dx,0.9)),".0f")+" 380 "+B.s(B.add((300+dx),B.mul(m,12)))+" 470\" fill=\"none\" stroke=\"#E4E1DB\" stroke-width=\"17\"/>"));
}
for([i,dx] of B.it(B.enumerate([(-58),(-44),(-10),6,54,70,(-92),96,(-118),118]))){m=(((dx>0))?1:(-1));
finas=(finas+("<path d=\"M"+B.f((300+B.mul(dx,0.45)),".0f")+" "+B.s((96+B.mod(B.mul(i,13),40)))+" Q"+B.f((300+B.mul(dx,0.95)),".0f")+" "+B.s((112+B.mod(B.mul(i,7),30)))+" "+B.s(B.add((300+dx),B.mul(m,5)))+" "+B.s((170+B.mod(B.mul(i,17),60)))+"\"/>"));
}
}
return ((B.add(B.add(frag,clip),soft)+("<g clip-path=\"url(#gt"+B.s(uid)+")\"><g filter=\"url(#gb"+B.s(uid)+")\" opacity=\""+B.s(op)+"\" fill=\"#E4E1DB\" stroke-linecap=\"round\">"+B.s(largas)+"</g>"))+("<g fill=\"none\" stroke=\"#EDEAE4\" stroke-width=\"2.4\" stroke-linecap=\"round\" opacity=\""+B.s(B.min(0.8,(op+0.2)))+"\">"+B.s(finas)+"</g></g>"));
}),["frag", "base", "nivel", "uid", "lados", "ry", "barba"]);
G.EXPR=({["serena"]:[30,325,329,0,0,0,0],["sorriso"]:[38,317,336,0,0,0,0],["serio"]:[28,331,329,0,0,0,0],["meio"]:[33,322,332,0,0,0,13],["largo"]:[50,314,338,0,0,0,0],["dentes"]:[35,320,324,22,1,0,0],["riso"]:[42,316,322,40,1,1,0],["aberto"]:[50,313,318,46,1,1,0],["contente"]:[30,320,328,16,1,0,0],["cerrado"]:[42,318,322,24,2,0,0],["timido"]:[20,326,333,0,0,0,0],["torto"]:[32,328,327,0,0,0,(-12)],["triste"]:[30,338,323,0,0,0,0],["dentes_cima"]:[36,320,326,14,1,0,0]});
G.LABIOS=({["finos"]:["Finos",1.5,2.5,1.0],["medios"]:["Médios",7,11,1.0],["carnudos"]:["Carnudos",15,21,1.06],["coracao"]:["Coração",17,12,0.78],["largos"]:["Boca larga",8,13,1.34],["pequenos"]:["Boca pequena",11,13,0.66],["inferior"]:["De baixo cheio",3,24,1.0],["superior"]:["De cima cheio",18,6,1.0]});
G.BOCA_NOMES=({["serena"]:"Serena",["sorriso"]:"Sorrindo",["largo"]:"Sorriso largo",["meio"]:"Meio sorriso",["torto"]:"Boca torta",["timido"]:"Tímido",["serio"]:"Séria",["triste"]:"Tristonha",["dentes"]:"Com dentes",["dentes_cima"]:"Dentes de cima",["contente"]:"Contente",["cerrado"]:"Sorriso aberto",["riso"]:"Gargalhada",["aberto"]:"Sorrisão",["surpresa"]:"Surpresa",["cantando"]:"Cantando",["bico"]:"Biquinho",["concentrado"]:"Concentrado"});
G.boca=B.def((function(k,lab,pk,fem){var ab,assim,base,claro,cor,dentes,esc,fw,hw,interior,ling,meio,nome,r,s,t,tl,tu,uid,w,x0,x1,y0,y1,yc,ym;;[nome,tu,tl,fw]=B.it(B.at(G.LABIOS,lab));
cor=pk["labio"];
claro=G.mix(cor,"#FFFFFF",0.2);
esc="#4E1C18";
if((B.in_(k,["surpresa","cantando","concentrado","bico"]))){t=(B.add(tu,tl)/2);
if((B.eq(k,"surpresa"))){return B.add(G.E(300,332,(13+B.mul(t,0.3)),(15+B.mul(t,0.35)),cor,3.5),G.E(300,332,8,10,"#5E1F1C"));
}
if((B.eq(k,"cantando"))){return B.add(B.add(G.E(300,336,B.add(B.mul(20,fw),B.mul(t,0.2)),(22+B.mul(t,0.2)),cor,3.5),G.E(300,336,B.mul(15,fw),16,"#5E1F1C")),G.F("M289 346 C295 339 305 339 311 346 C305 354 295 354 289 346Z","#C4625A"));
}
if((B.eq(k,"bico"))){return B.add(G.P(("M284 330 C286 "+B.s((320-B.mul(tu,0.6)))+" 298 "+B.s((322-B.mul(tu,0.4)))+" 300 326 C302 "+B.s((322-B.mul(tu,0.4)))+" 314 "+B.s((320-B.mul(tu,0.6)))+" 316 330 C318 "+B.s((340+B.mul(tl,0.7)))+" 282 "+B.s((340+B.mul(tl,0.7)))+" 284 330Z"),cor,3.5),G.E(300,331,7,4.5,esc));
}
w=B.mul(20,fw);
return B.add(G.F(("M"+B.s((300-w))+" 332 C"+B.s((300-B.mul(w,0.5)))+" "+B.s((328-tu))+" 296 "+B.s((326-B.mul(tu,0.7)))+" 300 "+B.s((330-B.mul(tu,0.4)))+" C304 "+B.s((326-B.mul(tu,0.7)))+" "+B.s((300+B.mul(w,0.5)))+" "+B.s((328-tu))+" "+B.s((300+w))+" 332 C"+B.s((300+B.mul(w,0.6)))+" "+B.s((336+tl))+" "+B.s((300-B.mul(w,0.6)))+" "+B.s((336+tl))+" "+B.s((300-w))+" 332Z"),cor),G.T(("M"+B.s((300-w))+" 332 H"+B.s((300+w))),esc,4));
}
;[hw,yc,ym,ab,dentes,ling,assim]=B.it(B.at(G.EXPR,k));
w=B.mul(hw,fw);
;[x0,x1]=B.it([(300-w),(300+w)]);
;[y0,y1]=B.it([B.add(yc,B.mul(assim,0.5)),(yc-B.mul(assim,0.5))]);
s="";
if(B.t(ab)){base=B.add(ym,ab);
interior=("M"+B.s(x0)+" "+B.s(y0)+" C"+B.s((300-B.mul(w,0.5)))+" "+B.s(ym)+" "+B.s((300+B.mul(w,0.5)))+" "+B.s(ym)+" "+B.s(x1)+" "+B.s(y1)+" C"+B.s((300+B.mul(w,0.78)))+" "+B.s((base+4))+" "+B.s((300-B.mul(w,0.78)))+" "+B.s((base+4))+" "+B.s(x0)+" "+B.s(y0)+"Z");
uid=("bc"+B.s(B.int(w))+B.s(B.int(ab))+B.s(B.int(tu))+B.s(B.int(tl)));
s=B.add(s,(G.F(interior,"#6E2A20")+("<clipPath id=\""+B.s(uid)+"\"><path d=\""+B.s(interior)+"\"/></clipPath><g clip-path=\"url(#"+B.s(uid)+")\">")));
if((B.eq(dentes,2))){s=B.add(s,B.add(G.F(("M"+B.s(x0)+" "+B.s((yc-6))+" H"+B.s(x1)+" V"+B.s((base+8))+" H"+B.s(x0)+"Z"),"#FFF8EE"),G.T(("M"+B.s(x0)+" "+B.s(yc)+" C"+B.s((300-B.mul(w,0.4)))+" "+B.s(B.add(ym,B.mul(ab,0.62)))+" "+B.s((300+B.mul(w,0.4)))+" "+B.s(B.add(ym,B.mul(ab,0.62)))+" "+B.s(x1)+" "+B.s(yc)),"#B9A79A",3)));
}else{if(B.t(dentes)){s=B.add(s,G.F(("M"+B.s(x0)+" "+B.s((yc-8))+" H"+B.s(x1)+" V"+B.s((B.add(ym,B.min(14,B.mul(ab,0.45)))+4))+" C"+B.s((300+B.mul(w,0.4)))+" "+B.s((B.add(ym,B.min(14,B.mul(ab,0.45)))+9))+" "+B.s((300-B.mul(w,0.4)))+" "+B.s((B.add(ym,B.min(14,B.mul(ab,0.45)))+9))+" "+B.s(x0)+" "+B.s((B.add(ym,B.min(14,B.mul(ab,0.45)))+4))+"Z"),"#FFF8EE"));
}
}
if(B.t(ling)){s=B.add(s,G.E(300,(base+4),B.mul(w,0.6),B.mul(ab,0.34),"#D4706A"));
}
s=(s+"</g>");
s=B.add(s,G.F(("M"+B.s((x0-2))+" "+B.s(y0)+" C"+B.s((300-B.mul(w,0.6)))+" "+B.s((ym-B.mul(tu,1.3)))+" 292 "+B.s((ym-B.mul(tu,1.35)))+" 300 "+B.s((ym-B.mul(tu,0.55)))+" C308 "+B.s((ym-B.mul(tu,1.35)))+" "+B.s((300+B.mul(w,0.6)))+" "+B.s((ym-B.mul(tu,1.3)))+" "+B.s((x1+2))+" "+B.s(y1)+" C"+B.s((300+B.mul(w,0.5)))+" "+B.s((ym+1))+" "+B.s((300-B.mul(w,0.5)))+" "+B.s((ym+1))+" "+B.s((x0-2))+" "+B.s(y0)+"Z"),cor));
s=B.add(s,G.F(("M"+B.s(x0)+" "+B.s(y0)+" C"+B.s((300-B.mul(w,0.78)))+" "+B.s((base+4))+" "+B.s((300+B.mul(w,0.78)))+" "+B.s((base+4))+" "+B.s(x1)+" "+B.s(y1)+" C"+B.s((300+B.mul(w,0.7)))+" "+B.s(B.add((base+4),B.mul(tl,1.25)))+" "+B.s((300-B.mul(w,0.7)))+" "+B.s(B.add((base+4),B.mul(tl,1.25)))+" "+B.s(x0)+" "+B.s(y0)+"Z"),claro));
s=B.add(s,G.T(interior,esc,3.2));
}else{meio=B.add(ym,B.mul((ym-yc),0.35));
s=B.add(s,G.F(("M"+B.s(x0)+" "+B.s(y0)+" C"+B.s((300-B.mul(w,0.62)))+" "+B.s((meio-B.mul(tu,1.5)))+" 290 "+B.s((meio-B.mul(tu,1.55)))+" 300 "+B.s((meio-B.mul(tu,0.62)))+" C310 "+B.s((meio-B.mul(tu,1.55)))+" "+B.s((300+B.mul(w,0.62)))+" "+B.s((meio-B.mul(tu,1.5)))+" "+B.s(x1)+" "+B.s(y1)+" C"+B.s((300+B.mul(w,0.5)))+" "+B.s((meio+2))+" "+B.s((300-B.mul(w,0.5)))+" "+B.s((meio+2))+" "+B.s(x0)+" "+B.s(y0)+"Z"),cor));
s=B.add(s,G.F(("M"+B.s((x0+2))+" "+B.s((y0+1))+" C"+B.s((300-B.mul(w,0.5)))+" "+B.s((meio+2))+" "+B.s((300+B.mul(w,0.5)))+" "+B.s((meio+2))+" "+B.s((x1-2))+" "+B.s((y1+1))+" C"+B.s((300+B.mul(w,0.62)))+" "+B.s(B.add(meio,B.mul(tl,1.5)))+" "+B.s((300-B.mul(w,0.62)))+" "+B.s(B.add(meio,B.mul(tl,1.5)))+" "+B.s((x0+2))+" "+B.s((y0+1))+"Z"),claro));
s=B.add(s,G.T(("M"+B.s(x0)+" "+B.s(y0)+" C"+B.s((300-B.mul(w,0.5)))+" "+B.s((meio+2))+" "+B.s((300+B.mul(w,0.5)))+" "+B.s((meio+2))+" "+B.s(x1)+" "+B.s(y1)),esc,4));
if(((tl>12))){s=B.add(s,G.E((300+B.mul(w,0.2)),B.add(meio,B.mul(tl,0.66)),B.mul(w,0.2),B.mul(tl,0.14),"#FFFFFF",0,0.4));
}
}
if((B.in_(k,["sorriso","largo","meio","riso","aberto","cerrado"]))){r=("M"+B.s((x1+4))+" "+B.s((y1-8))+" q4 8 -3 15");
if((!B.eq(k,"meio"))){r=(r+(" M"+B.s((x0-4))+" "+B.s((y0-8))+" q-4 8 3 15"));
}
s=B.add(s,G.T(r,pk["s"],3.2));
}
return s;
}),["k", "lab", "pk", "fem"]);
G.NARIZ_NOMES=({["natural"]:"Natural",["fino"]:"Fino",["largo"]:"Largo",["muito_largo"]:"Bem largo",["alto"]:"Alto",["grande"]:"Grande",["comprido"]:"Comprido",["pequeno"]:"Pequeno",["arrebitado"]:"Arrebitado",["aquilino"]:"Aquilino",["achatado"]:"Amassado",["quebrado"]:"Quebrado (torto)",["redondo"]:"Redondo",["batata"]:"Batatinha",["marcado"]:"Marcado"});
G.nariz=B.def((function(k,pk){var l,s,sb;s=G.mix(pk["s"],"#4A2010",0.18);
sb=pk["s"];
l=pk["l"];
if((B.eq(k,"muito_largo"))){return B.add(B.add(B.add(B.add(G.F("M286 262 C280 280 258 284 262 298 C272 308 328 308 338 298 C342 284 320 280 314 262 C308 284 292 284 286 262Z",sb,0.55),G.T("M286 250 C286 272 260 280 262 294 C264 306 280 302 286 298 C292 306 308 306 314 298 C320 302 336 306 338 294 C340 280 314 272 314 250",s,4.5)),G.E(277,295,7,4,"#6E3418",0,0.75)),G.E(323,295,7,4,"#6E3418",0,0.75)),G.E(300,281,13,9,l,0,0.8));
}
if((B.eq(k,"alto"))){return B.add(B.add(G.F("M292 214 C292 250 286 278 284 290 L294 290 C300 262 300 232 300 214Z",sb,0.7),G.T("M290 214 C292 250 288 272 280 286 C280 298 292 298 296 294 C300 299 308 298 314 292 M310 214 C308 250 312 272 320 286 C320 292 317 294 313 293",s,4)),G.F("M302 220 C302 248 303 270 305 282 C310 270 308 244 306 220Z",l,0.9));
}
if((B.eq(k,"grande"))){return B.add(B.add(G.F("M290 232 C290 262 262 282 270 298 C282 312 318 312 330 298 C338 282 312 268 310 232 C312 268 326 280 322 290 C308 302 292 302 278 290 C282 276 296 262 290 232Z",sb,0.75),G.T("M290 234 C292 264 268 276 268 292 C270 304 284 304 289 300 C294 308 308 308 313 300 C320 304 332 302 332 290 C332 276 310 266 310 234",s,4.5)),G.E(303,282,11,12,l,0,0.9));
}
if((B.eq(k,"arrebitado"))){return B.add(B.add(B.add(B.add(G.F("M292 236 C292 252 289 264 286 270 L294 270 C298 258 298 244 296 236Z",sb,0.6),G.T("M296 236 C295 256 286 266 284 272 C280 284 292 286 300 282 C308 286 320 284 316 272 C314 268 310 264 308 260",s,4)),G.E(292,277,4.5,4,"#6E3418",0,0.85)),G.E(308,277,4.5,4,"#6E3418",0,0.85)),G.E(300,265,7,6,l,0,0.95));
}
if((B.eq(k,"aquilino"))){return B.add(B.add(G.F("M294 228 C316 244 322 270 312 294 C308 298 302 298 298 297 C312 282 308 258 294 228Z",sb,0.8),G.T("M292 226 C308 236 320 254 319 272 C318 288 310 300 296 296 C292 293 289 290 287 288 M287 288 C284 290 282 286 283 282",s,4.5)),G.T("M303 243 C310 250 313 258 313 266",l,4));
}
if((B.eq(k,"achatado"))){return B.add(B.add(B.add(B.add(G.F("M270 282 C274 270 326 270 330 282 C334 296 266 296 270 282Z",sb,0.45),G.T("M292 250 C292 262 284 268 276 274 C262 284 268 298 282 294 C290 290 292 290 300 292 C308 290 310 290 318 294 C332 298 338 284 324 274 C316 268 308 262 308 250",s,4.5)),G.E(281,291,6,3,"#6E3418",0,0.75)),G.E(319,291,6,3,"#6E3418",0,0.75)),G.E(300,276,15,7,l,0,0.85));
}
if((B.eq(k,"quebrado"))){return B.add(B.add(G.F("M292 230 C300 240 314 250 310 258 C304 266 300 276 306 290 L314 288 C310 276 312 268 318 260 C322 250 306 240 300 230Z",sb,0.7),G.T("M293 228 C296 240 312 248 311 256 C308 264 298 272 300 284 C302 296 292 300 284 294 C288 298 296 298 302 296 C308 300 318 296 317 288",s,4.5)),G.T("M300 234 q4 6 10 10",l,4));
}
if((B.eq(k,"redondo"))){return B.add((B.add(G.F("M282 290 C290 306 310 306 318 290Z",sb,0.5),G.T("M295 246 C295 262 292 270 289 274",s,3.5))+("<circle cx=\"300\" cy=\"288\" r=\"15\" fill=\""+B.s(pk["b"])+"\" stroke=\""+B.s(s)+"\" stroke-width=\"4\"/>")),G.E(295,282,5,5,l,0,0.95));
}
if((B.eq(k,"batata"))){return B.add(B.add(B.add(G.T("M296 244 C296 258 294 264 290 270",s,3.5),G.F("M284 272 C292 262 310 262 318 272 C334 276 334 300 316 300 C308 308 292 308 284 300 C266 300 266 276 284 272Z",G.mix(pk["b"],pk["l"],0.35))),G.T("M290 268 C268 272 264 300 286 300 C292 308 308 308 314 300 C336 300 332 272 310 268",s,4)),G.E(297,280,9,8,l,0,0.95));
}
if((B.eq(k,"pequeno"))){return B.add(G.T("M293 284 C296 290 304 290 307 284",s,4),G.E(300,279,4,5,l,0,0.8));
}
if((B.eq(k,"comprido"))){return B.add(B.add(G.F("M296 224 C294 260 290 290 286 304 L298 302 C304 270 302 244 302 224Z",sb,0.65),G.T("M296 224 C296 262 290 290 285 302 C290 312 302 308 308 312 C312 310 316 306 315 302",s,4)),G.T("M305 232 V288",l,4));
}
if((B.eq(k,"marcado"))){return B.add(B.add(G.F("M286 234 C290 262 286 278 278 290 C286 300 294 296 300 300 C292 282 294 258 286 234Z",sb,0.6),G.T("M288 232 C292 262 288 278 280 288 C282 302 294 296 300 302 C306 296 318 302 320 288 C312 278 308 262 312 232",s,3.6)),G.E(300,280,7,12,l,0,0.9));
}
return null;
}),["k", "pk"]);
G.ESTRABISMO=({[""]:"Não",["esquerdo"]:"Olho esquerdo",["direito"]:"Olho direito",["dentro"]:"Os dois para dentro",["fora"]:"Um para fora"});
G.desvio=B.def((function(k,lado,iris){var q;q=B.mul(iris,0.62);
if(((B.eq(k,"esquerdo")) && ((lado<0)))){return q;
}
if(((B.eq(k,"direito")) && ((lado>0)))){return (-q);
}
if((B.eq(k,"dentro"))){return B.mul(B.mul((-lado),q),0.75);
}
if(((B.eq(k,"fora")) && ((lado>0)))){return q;
}
return 0;
}),["k", "lado", "iris"]);
G.OCULOS=({[""]:"Sem óculos",["redondo"]:"Redondo",["quadrado"]:"Quadrado",["retangular"]:"Retangular",["gatinho"]:"Gatinho",["aviador"]:"Aviador",["leitura"]:"Meia-lua (leitura)",["grosso"]:"Armação grossa",["fino"]:"Armação fina",["sem_aro"]:"Sem aro"});
G.COR_OCULOS=({["preto"]:"#2A1A14",["tartaruga"]:"#8A4A1E",["dourado"]:"#D2A23E",["prata"]:"#8D97A4",["vinho"]:"#8B2318",["azul"]:"#2F5A9A",["rosa"]:"#C85A78"});
G.oculos=B.def((function(k,cor,escuro,ex,ey){var c,cy,d,esp,m,s,x,yh,yp;if(!B.t(k)){return "";
}
c=B.at(G.COR_OCULOS,cor);
s="";
esp=B.M.get(({["grosso"]:10,["fino"]:3,["sem_aro"]:2.2,["aviador"]:4,["leitura"]:5}),k,6);
for([m,x] of B.it([[(-1),ex],[1,(600-ex)]])){cy=ey;
if((B.eq(k,"redondo"))){d=("M"+B.s((x-35))+" "+B.s(cy)+" a35 34 0 1 0 70 0 a35 34 0 1 0 -70 0");
}else{if((B.in_(k,["quadrado","grosso"]))){d=("M"+B.s((x-35))+" "+B.s((cy-25))+" q0-6 6-6 h58 q6 0 6 6 v40 q0 15-15 15 h-40 q-15 0-15-15Z");
}else{if((B.eq(k,"retangular"))){d=("M"+B.s((x-38))+" "+B.s((cy-19))+" q0-5 5-5 h66 q5 0 5 5 v32 q0 9-9 9 h-58 q-9 0-9-9Z");
}else{if((B.eq(k,"gatinho"))){d=("M"+B.s(B.add(x,B.mul(m,46)))+" "+B.s((cy-34))+" C"+B.s(B.add(x,B.mul(m,44)))+" "+B.s((cy+6))+" "+B.s(B.add(x,B.mul(m,34)))+" "+B.s((cy+28))+" "+B.s(x)+" "+B.s((cy+28))+" C"+B.s((x-B.mul(m,30)))+" "+B.s((cy+28))+" "+B.s((x-B.mul(m,36)))+" "+B.s((cy+10))+" "+B.s((x-B.mul(m,34)))+" "+B.s((cy-16))+" C"+B.s((x-B.mul(m,6)))+" "+B.s((cy-30))+" "+B.s(B.add(x,B.mul(m,22)))+" "+B.s((cy-22))+" "+B.s(B.add(x,B.mul(m,46)))+" "+B.s((cy-34))+"Z");
}else{if((B.eq(k,"aviador"))){d=("M"+B.s((x-B.mul(m,34)))+" "+B.s((cy-24))+" C"+B.s((x-B.mul(m,6)))+" "+B.s((cy-32))+" "+B.s(B.add(x,B.mul(m,30)))+" "+B.s((cy-30))+" "+B.s(B.add(x,B.mul(m,38)))+" "+B.s((cy-20))+" C"+B.s(B.add(x,B.mul(m,42)))+" "+B.s((cy+14))+" "+B.s(B.add(x,B.mul(m,20)))+" "+B.s((cy+38))+" "+B.s((x-B.mul(m,2)))+" "+B.s((cy+36))+" C"+B.s((x-B.mul(m,26)))+" "+B.s((cy+34))+" "+B.s((x-B.mul(m,36)))+" "+B.s((cy+4))+" "+B.s((x-B.mul(m,34)))+" "+B.s((cy-24))+"Z");
}else{if((B.eq(k,"leitura"))){d=("M"+B.s((x-34))+" "+B.s((cy+14))+" H"+B.s((x+34))+" C"+B.s((x+32))+" "+B.s((cy+50))+" "+B.s((x-32))+" "+B.s((cy+50))+" "+B.s((x-34))+" "+B.s((cy+14))+"Z");
}else{d=("M"+B.s((x-35))+" "+B.s((cy-4))+" a35 29 0 1 0 70 0 a35 29 0 1 0 -70 0");
}
}
}
}
}
}
if((B.t(escuro) && (!B.eq(k,"leitura")))){s=B.add(s,B.add(G.F(d,"#14181F",0.86),G.T(("M"+B.s((x-22))+" "+B.s((cy-8))+" q10-14 26-14"),"#FFFFFF",5,0.4)));
}else{s=B.add(s,B.add(G.F(d,"#BFE3F2",0.14),G.T(("M"+B.s((x-22))+" "+B.s(B.add(cy,((B.eq(k,"leitura"))?24:(-8))))+" q6-10 18-12"),"#FFFFFF",3.5,0.6)));
}
s=B.add(s,G.T(d,((!B.eq(k,"sem_aro"))?c:G.mix(c,"#FFFFFF",0.35)),esp));
if((B.eq(k,"aviador"))){}
yh=((B.eq(k,"leitura"))?(cy+14):(cy-8));
s=B.add(s,G.T(("M"+B.s(B.add(x,B.mul(m,((!B.eq(k,"gatinho"))?36:44))))+" "+B.s(((!B.eq(k,"gatinho"))?yh:(cy-30)))+" L"+B.s((300+B.mul(m,102)))+" "+B.s((cy-10))),c,B.max(4,B.mul(esp,0.7))));
}
yp=((B.eq(k,"leitura"))?(ey+14):(ey-8));
s=B.add(s,G.T(("M"+B.s((ex+34))+" "+B.s(yp)+" Q300 "+B.s((yp-12))+" "+B.s(((600-ex)-34))+" "+B.s(yp)),c,B.max(3.5,B.mul(esp,0.75))));
if((B.eq(k,"aviador"))){s=B.add(s,G.T(("M"+B.s((ex+28))+" "+B.s((ey-27))+" H"+B.s(((600-ex)-28))),c,4));
}
return s;
}),["k", "cor", "escuro", "ex", "ey"]);
G.IDADES=({["jovem"]:"Jovem",["adulto"]:"Adulto",["idoso"]:"Idoso"});
G.rugas=B.def((function(pk,q){var r,s;s=G.mix(pk["s"],"#5A2A14",0.15);
r=G.T("M260 156 q40-9 80 0 M270 171 q30-6 60 0",s,3,0.75);
r=B.add(r,G.T("M220 240 l-12-5 M220 250 l-13 1 M221 259 l-11 7 M380 240 l12-5 M380 250 l13 1 M379 259 l11 7",s,2.8,0.8));
r=B.add(r,G.T("M238 265 q17 11 36 3 M362 265 q-17 11-36 3",s,2.8,0.65));
r=B.add(r,G.T("M270 294 q-15 14-14 36 M330 294 q15 14 14 36",s,3.2,0.7));
r=B.add(r,G.T(("M290 "+B.s(B.min((q-12),368))+" q10 4 20 0"),s,2.8,0.5));
return r;
}),["pk", "q"]);
G.braco_sauda=B.def((function(m,dx,dy,corpo,fem,pk,cor,sombra,manga,punho){var E_,W,X,a,an,ante,b,bi,cima,co,ex,ey,fim,hb,nx,ny,om,op,pu,s,sl,tx,ux,uy,wf;;[om,bi,co,an,pu]=B.it(B.at(G.BRACO,corpo));
if(B.t(fem)){;[om,bi,co,an,pu]=B.it([B.mul(om,0.8),B.mul(bi,0.78),B.mul(co,0.82),B.mul(an,0.8),B.mul(B.min(pu,40),0.95)]);
}
tx=(B.abs((B.mul(72,G.k_de(corpo,470,fem))-10))+20);
X=((d)=>(300+B.mul(m,d)));
;[ex,ey]=B.it([B.add((tx+106),B.mul(dx,0.3)),526]);
W=[X(138),(262+dy)];
E_=[X(ex),ey];
hb=B.mul(bi,0.52);
cima=B.def((function(ate=1.0){var d,fx,topo;fx=B.add(tx,B.mul((ex-tx),ate));
topo=("M"+B.s(X(30))+" 421 C"+B.s(X(B.mul(tx,0.7)))+" 423 "+B.s(X((tx-4)))+" 422 "+B.s(X((tx+18)))+" 438 C"+B.s(X((tx+42)))+" 455 "+B.s(X((fx-26)))+" "+B.s(((ey-hb)-10))+" "+B.s(X(fx))+" "+B.s((ey-B.mul(hb,0.96))));
if(((ate>=1))){d=(topo+(" C"+B.s(X(B.add(ex,B.mul(co,0.72))))+" "+B.s((ey-B.mul(co,0.56)))+" "+B.s(X(B.add(ex,B.mul(co,0.66))))+" "+B.s(B.add(ey,B.mul(co,0.6)))+" "+B.s(X((ex-4)))+" "+B.s(B.add(ey,B.mul(co,0.56)))));
}else{d=(topo+(" L"+B.s(X((fx-3)))+" "+B.s(B.add(ey,B.mul(hb,0.86)))));
}
d=(d+(" C"+B.s(X(B.add(tx,B.mul((ex-tx),0.55))))+" "+B.s(B.add(ey,B.mul(hb,0.72)))+" "+B.s(X((tx+10)))+" "+B.s(B.add(ey,B.mul(hb,0.2)))+" "+B.s(X((tx-20)))+" "+B.s(B.add(ey,B.mul(hb,0.5)))));
return [d,(d+(" Q"+B.s(X((tx-34)))+" 466 "+B.s(X(30))+" 447Z"))];
}),["ate"]);
ante=G._seg(E_,W,co,an,pu,0.34);
s=G._juntos([cima(),[ante,ante]],pk["b"]);
if((B.eq(manga,"curta"))){s=B.add(s,G._juntos([cima(0.62)],cor));
}else{fim=G._lerp(E_,W,((B.eq(manga,"longa"))?0.8:0.38));
wf=((B.eq(manga,"longa"))?B.add(co,B.mul((pu-co),0.8)):B.mul(an,1.04));
sl=G._seg(E_,fim,co,B.max(B.mul(an,((B.eq(manga,"longa"))?0.98:1.0)),co),wf,0.4);
s=B.add(s,G._juntos([cima(),[sl,sl]],cor));
;[ux,uy]=B.it(G._u(E_,W));
;[nx,ny]=B.it([(-uy),ux]);
a=[B.add(fim[0],B.mul(B.mul(nx,wf),0.53)),B.add(fim[1],B.mul(B.mul(ny,wf),0.53))];
b=[(fim[0]-B.mul(B.mul(nx,wf),0.53)),(fim[1]-B.mul(B.mul(ny,wf),0.53))];
s=B.add(s,B.add(G.T(("M"+B.s(G._pt(a))+" L"+B.s(G._pt(b))),G.L,19),G.T(("M"+B.s(G._pt(a))+" L"+B.s(G._pt(b))),punho,11)));
}
s=B.add(s,G.T(("M"+B.s(X((tx+24)))+" "+B.s(B.add(ey,B.mul(hb,0.62)))+" Q"+B.s(X((ex-44)))+" "+B.s(B.add(ey,B.mul(hb,0.66)))+" "+B.s(X((ex-8)))+" "+B.s(B.add(ey,B.mul(co,0.28)))),((!B.eq(manga,"curta"))?sombra:pk["s"]),B.max(6,B.mul(bi,0.13)),0.7));
if((B.eq(corpo,"musculoso"))){op=(!B.t(fem)?0.6:0.38);
s=B.add(s,B.add(G.T(("M"+B.s(X((tx+34)))+" 440 Q"+B.s(X((tx+44)))+" "+B.s((ey-8))+" "+B.s(X((tx+12)))+" "+B.s((ey+8))),G.L,3.4,op),G.T(("M"+B.s(X((tx+52)))+" "+B.s((ey-B.mul(hb,0.2)))+" Q"+B.s(X((ex-46)))+" "+B.s((ey-B.mul(hb,0.8)))+" "+B.s(X((ex-22)))+" "+B.s((ey-B.mul(hb,0.2)))),G.L,3.4,op)));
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
G.ATUAIS_M=({["social"]:"Terno",["terno_slim"]:"Terno slim",["terno_classico"]:"Terno de pastor",["camisa"]:"Camisa social",["camisa_curta"]:"Camisa manga curta",["polo"]:"Polo",["camiseta"]:"Camiseta",["sueter"]:"Suéter",["jaqueta"]:"Jaqueta",["colete"]:"Colete",["moletom"]:"Moletom"});
G.ATUAIS_F=({["social"]:"Terninho e saia",["camisa"]:"Camisa e saia",["camisa_curta"]:"Camisa curta e saia",["polo"]:"Polo e saia",["camiseta"]:"Camiseta e saia",["blusa_saia"]:"Blusa e saia",["blusa_laco"]:"Blusa com laço",["blusa_babado"]:"Blusa de babado",["blazer"]:"Blazer e saia",["cardigan"]:"Cardigã e saia",["sueter"]:"Suéter e saia",["jaqueta"]:"Jaqueta e saia",["vestido_midi"]:"Vestido evasê",["vestido_rodado"]:"Vestido rodado",["vestido_reto"]:"Vestido reto",["vestido_longo"]:"Vestido longo",["vestido_plissado"]:"Vestido plissado",["vestido_envelope"]:"Vestido transpassado",["vestido_gola"]:"Vestido com gola",["vestido_social"]:"Vestido de festa"});
G.ATUAIS=({...G.ATUAIS_F,...G.ATUAIS_M});
G.CALCAS=({["social"]:"Social",["slim"]:"Justa",["jeans"]:"Jeans",["sarja"]:"Sarja",["cargo"]:"Cargo",["larga"]:"Reta larga",["moletom"]:"Moletom"});
G.SAIAS=({["evase"]:"Evasê",["lapis"]:"Lápis",["plissada"]:"Plissada",["rodada"]:"Rodada",["longa"]:"Longa",["babados"]:"Em babados",["jeans"]:"Jeans"});
G.ESTAMPAS=({["lisa"]:"Lisa",["listras"]:"Listras",["xadrez"]:"Xadrez",["poa"]:"Bolinhas",["floral"]:"Florida"});
G.CINTOS=({["auto"]:"Do modelo",[""]:"Sem cinto",["couro"]:"Couro",["preto"]:"Preto",["dourado"]:"Dourado",["trancado"]:"Trançado"});
G.GRAVATAS=({["auto"]:"Do modelo",[""]:"Sem gravata",["comum"]:"Comum",["fina"]:"Fina",["borboleta"]:"Borboleta",["listrada"]:"Listrada"});
G.CURTA=["polo","camiseta","camisa_curta"];
G.estampa=B.def((function(k,cor,uid){var c,claro,h,i,inner,w,x,y;if((B.eq(k,"lisa"))){return ["",cor];
}
claro=(((B.sum((()=>{const __r=[];for(const i of B.it([1,3,5])){__r.push(B.int(B.sl(cor,i,(i+2),null),16));}return __r;})())<560))?G.mix(cor,"#FFFFFF",0.55):G.mix(cor,"#3A1408",0.4));
i=("es"+B.s(uid));
{const __a1=34;w=__a1;h=__a1;}
inner="";
if((B.eq(k,"listras"))){{const __a2=22;w=__a2;h=__a2;}
inner=("<rect width=\"7\" height=\"22\" fill=\""+B.s(claro)+"\"/>");
}
if((B.eq(k,"xadrez"))){inner=("<rect width=\"12\" height=\"34\" fill=\""+B.s(claro)+"\" opacity=\".45\"/><rect width=\"34\" height=\"12\" fill=\""+B.s(claro)+"\" opacity=\".45\"/><path d=\"M24 0V34M0 24H34\" stroke=\""+B.s(claro)+"\" stroke-width=\"2.5\" fill=\"none\"/>");
}
if((B.eq(k,"poa"))){inner=("<circle cx=\"9\" cy=\"9\" r=\"5\" fill=\""+B.s(claro)+"\"/><circle cx=\"26\" cy=\"26\" r=\"5\" fill=\""+B.s(claro)+"\"/>");
}
if((B.eq(k,"floral"))){{const __a3=52;w=__a3;h=__a3;}
for([x,y,c] of B.it([[13,13,claro],[39,38,"#F6C453"]])){inner=B.add(inner,(B.M.join("",(()=>{const __r=[];for(const a of B.it(B.range(5))){__r.push(("<circle cx=\""+B.f(B.add(x,B.mul(7,G.math.cos(B.mul(a,1.2566)))),".1f")+"\" cy=\""+B.f(B.add(y,B.mul(7,G.math.sin(B.mul(a,1.2566)))),".1f")+"\" r=\"5\" fill=\""+B.s(c)+"\"/>"));}return __r;})())+("<circle cx=\""+B.s(x)+"\" cy=\""+B.s(y)+"\" r=\"4\" fill=\"#8A2A2A\"/>")));
}
inner=(inner+"<path d=\"M36 10 q7-4 10 2 q-7 4-10-2 M8 40 q7-4 10 2 q-7 4-10-2\" fill=\"#7FA862\"/>");
}
return [("<pattern id=\""+B.s(i)+"\" patternUnits=\"userSpaceOnUse\" width=\""+B.s(w)+"\" height=\""+B.s(h)+"\"><rect width=\""+B.s(w)+"\" height=\""+B.s(h)+"\" fill=\""+B.s(cor)+"\"/>"+B.s(inner)+"</pattern>"),("url(#"+B.s(i)+")")];
}),["k", "cor", "uid"]);
G.cinto=B.def((function(k,y){var cor,r;if(!B.t(k)){return "";
}
cor=B.at(({["couro"]:"#7A4A22",["preto"]:"#1E1A18",["dourado"]:"#E9BC4A",["trancado"]:"#B98A52"}),k);
r=G.P(("M225 "+B.s((y-13))+" C270 "+B.s((y+2))+" 330 "+B.s((y+2))+" 375 "+B.s((y-13))+" L377 "+B.s((y+15))+" C330 "+B.s((y+31))+" 270 "+B.s((y+31))+" 223 "+B.s((y+15))+"Z"),cor,4);
if((B.eq(k,"trancado"))){return B.add(r,G.T(("M236 "+B.s(y)+" l14 14 l14-10 l14 12 l14-10 l14 12 l14-12 l14 10 l14-14"),G.mix(cor,"#3A1408",0.45),4));
}
return B.add(B.add(r,G.P(("M286 "+B.s((y-6))+" h28 v30 h-28Z"),((!B.eq(k,"dourado"))?"#D9A93C":"#FFF0B8"),4)),G.T(("M295 "+B.s((y+9))+" h10"),G.L,4));
}),["k", "y"]);
G.gravata=B.def((function(k,cor,fv){var lg,r;if(!B.t(k)){return "";
}
if((B.eq(k,"borboleta"))){return B.add(G.P("M300 478 L268 462 Q262 478 268 496 L300 482 L332 496 Q338 478 332 462Z",cor,4),G.E(300,480,9,11,cor,3.5));
}
lg=B.at(({["comum"]:14,["fina"]:8,["listrada"]:15}),k);
r=G.P(("M"+B.s((300-B.mul(lg,0.8)))+" 470 h"+B.s(B.mul(lg,1.6))+" l-4 16 L"+B.s((300+lg))+" "+B.s((fv-26))+" L300 "+B.s((fv-2))+" L"+B.s((300-lg))+" "+B.s((fv-26))+" L"+B.s(((300-B.mul(lg,0.8))+4))+" 486Z"),cor,3.5);
if((B.eq(k,"listrada"))){r=B.add(r,B.M.join("",(()=>{const __r=[];for(const y of B.it(B.range(496,(B.int(fv)-30),24))){__r.push(G.T(("M"+B.s((300-B.mul(lg,0.5)))+" "+B.s((y+8))+" L"+B.s((300+B.mul(lg,0.55)))+" "+B.s((y-4))),"#F4EFE4",5));}return __r;})()));
}
return B.add(r,G.T(("M"+B.s((300-B.mul(lg,0.6)))+" 486 h"+B.s(B.mul(lg,1.2))),G.L,3));
}),["k", "cor", "fv"]);
G.saia=B.def((function(k,cor,s,d,fill,defs){var fim,forma,i,n,p,ql,qr,r,roda,t,w,x0,x1,xa,xb,y;fim=B.at(({["evase"]:950,["lapis"]:915,["plissada"]:955,["rodada"]:920,["longa"]:1025,["babados"]:980,["jeans"]:935}),k);
roda=B.at(({["evase"]:46,["lapis"]:(-2),["plissada"]:54,["rodada"]:104,["longa"]:40,["babados"]:62,["jeans"]:14}),k);
ql=(232-B.mul(B.max(roda,0),0.4));
qr=(600-ql);
forma=("M232 622 C270 638 330 638 368 622 C"+B.s((qr+6))+" 700 "+B.s((368+roda))+" "+B.s((fim-110))+" "+B.s((372+roda))+" "+B.s(fim)+" C340 "+B.s((fim+20))+" 260 "+B.s((fim+20))+" "+B.s((228-roda))+" "+B.s(fim)+" C"+B.s((232-roda))+" "+B.s((fim-110))+" "+B.s((ql-6))+" 700 232 622Z");
r=B.add(defs,G.P(forma,fill,5));
r=B.add(r,G.F(("M248 664 C"+B.s((236-B.mul(roda,0.4)))+" 790 "+B.s((240-roda))+" 880 "+B.s((234-roda))+" "+B.s((fim-4))+" L"+B.s((268-B.mul(roda,0.8)))+" "+B.s((fim+6))+" C"+B.s((252-B.mul(roda,0.4)))+" 880 256 780 270 668Z"),s,0.75));
if((B.eq(k,"plissada"))){for(i of B.it(B.range(1,8))){t=(i/8);
xa=(236+B.mul(128,t));
xb=B.add((232-roda),B.mul((136+B.mul(2,roda)),t));
r=B.add(r,B.add(G.T(("M"+B.s(xa)+" 640 L"+B.s(xb)+" "+B.s(B.add((fim+4),B.mul(12,G.math.sin(B.mul(G.math.pi,t)))))),G.L,3.2,0.65),G.T(("M"+B.s((xa+8))+" 650 L"+B.s((xb+11))+" "+B.s(B.add((fim-2),B.mul(12,G.math.sin(B.mul(G.math.pi,t)))))),d,4,0.8)));
}
}else{if((B.eq(k,"babados"))){for([y,w] of B.it([[740,0.34],[850,0.66],[(fim-8),1.0]])){x0=((232-B.mul(roda,w))-6);
x1=(600-x0);
n=8;
p=((x1-x0)/n);
r=B.add(r,B.add(G.P(((("M"+B.s(x0)+" "+B.s((y-24))+" L"+B.s(x1)+" "+B.s((y-24))+" L"+B.s((x1+5))+" "+B.s((y+10)))+B.M.join("",(()=>{const __r=[];for(const i of B.it(B.range(n))){__r.push((" q"+B.s(((-p)/2))+" 24 "+B.s((-p))+" 0"));}return __r;})()))+" Z"),fill,4),G.T(("M"+B.s((x0+8))+" "+B.s((y-20))+" H"+B.s((x1-8))),s,5,0.8)));
}
}else{if((B.eq(k,"jeans"))){r=B.add(r,B.add(B.add(G.T(("M300 646 V"+B.s((fim+8))),G.L,3.5),G.T(("M310 648 V"+B.s(fim)),"#D9A24A",3)),G.T(("M246 652 q4 46 46 46 M354 652 q-4 46 -46 46 M"+B.s(((232-roda)+6))+" "+B.s((fim-16))+" C260 "+B.s((fim+4))+" 340 "+B.s((fim+4))+" "+B.s(((368+roda)-6))+" "+B.s((fim-16))),"#D9A24A",3.5)));
for(y of B.it([690,740])){r=B.add(r,G.E(300,y,6,6,"#C9A04A",3));
}
}else{if((B.eq(k,"lapis"))){r=B.add(r,B.add(G.T(("M300 "+B.s((fim-90))+" V"+B.s((fim+10))),G.L,4),G.T(("M256 668 C252 760 254 850 258 "+B.s((fim-4))+" M344 668 C348 760 346 850 342 "+B.s((fim-4))),d,4)));
}else{r=B.add(r,G.T(("M282 668 C270 780 "+B.s((266-B.mul(roda,0.5)))+" 880 "+B.s((262-B.mul(roda,0.6)))+" "+B.s((fim+8))+" M322 668 C336 780 "+B.s((338+B.mul(roda,0.4)))+" 880 "+B.s((344+B.mul(roda,0.6)))+" "+B.s((fim+8))),d,4.5));
if((B.eq(k,"rodada"))){r=B.add(r,G.T(("M300 668 C300 800 298 870 300 "+B.s((fim+14))+" M258 670 C232 760 "+B.s((210-B.mul(roda,0.4)))+" 850 "+B.s((200-B.mul(roda,0.6)))+" "+B.s((fim-2))+" M342 670 C368 760 "+B.s((390+B.mul(roda,0.4)))+" 850 "+B.s((400+B.mul(roda,0.6)))+" "+B.s((fim-2))),d,4));
}
}
}
}
}
return [r,fim];
}),["k", "cor", "s", "d", "fill", "defs"]);
G.atual=B.def((function(k,a,pk,PANO,uid){var X,abre,barra,bico,botoes,c,c2,careca_gola,cc,cf,cg,cint,cint_auto,ck,colarinho,corpo,cs,cv,d,d2,decote,dentro,e,e2,f2,fem,fill,fim,fv,g,inner,m,p,r,s,s2,sap,sv,terno,tipo,vestido,w,x,y;fem=(B.eq(a["sexo"],"f"));
corpo=a["corpo"];
if((B.t(fem) && (!B.in_(k,G.ATUAIS_F)))){k="camisa";
}
if((!B.t(fem) && (!B.in_(k,G.ATUAIS_M)))){k="camisa";
}
;[c,s,d]=B.it(B.at(PANO,a["cor"]));
;[c2,s2,d2]=B.it(B.at(PANO,a["cor2"]));
vestido=B.M.startswith(k,"vestido");
terno=(B.in_(k,["social","terno_slim","terno_classico","blazer"]));
r="";
if(!B.t(fem)){ck=B.or(a["calca"],()=>B.at(({["social"]:"social",["terno_classico"]:"larga",["terno_slim"]:"slim",["camisa"]:"social",["camisa_curta"]:"sarja",["polo"]:"sarja",["camiseta"]:"jeans",["sueter"]:"sarja",["jaqueta"]:"jeans",["colete"]:"social",["moletom"]:"moletom"}),k));
if(B.t(a["corCalca"])){cc=B.at(PANO,a["corCalca"]);
}else{if(B.t(terno)){cc=B.at(PANO,a["cor"]);
}else{cc=((B.eq(ck,"jeans"))?PANO["jeans"]:B.at(PANO,a["cor2"]));
}
}
sap=B.M.get(({["terno_classico"]:"#5A3018",["camiseta"]:"#F1EEE8",["moletom"]:"#F1EEE8",["jaqueta"]:"#4A2A16",["polo"]:"#6B3A1E",["camisa_curta"]:"#6B3A1E",["sueter"]:"#6B3A1E"}),k,"#201512");
bico=((B.eq(k,"terno_slim"))?8:0);
r=B.add(r,B.add(B.add(G.mais._sapato(258,1,sap,bico),G.mais._sapato(342,(-1),sap,bico)),G.v3.calca(ck,cc[0],cc[1],cc[2],corpo,pk["b"])));
}else{if(B.t(vestido)){;[e,fill]=B.it(G.estampa(a["estampa"],c,uid));
tipo=B.at(({["vestido_midi"]:"evase",["vestido_rodado"]:"rodada",["vestido_reto"]:"lapis",["vestido_longo"]:"longa",["vestido_plissado"]:"plissada",["vestido_envelope"]:"evase",["vestido_gola"]:"evase",["vestido_social"]:"longa"}),k);
;[sv,fim]=B.it(G.saia(tipo,c,s,d,fill,e));
sap=((B.eq(k,"vestido_social"))?"#B98A34":"#3A1C14");
r=B.add(r,B.add(B.add(B.add(G.v3.pernas_nuas(pk,corpo,true,B.min((fim-20),1000)),G.mais._sapatilha(266,1,sap)),G.mais._sapatilha(334,(-1),sap)),sv));
}else{tipo=B.or(a["saia"],()=>B.M.get(({["social"]:"lapis",["camisa"]:"evase",["camisa_curta"]:"evase",["polo"]:"jeans",["camiseta"]:"jeans",["blusa_saia"]:"evase",["blusa_laco"]:"lapis",["blusa_babado"]:"rodada",["blazer"]:"lapis",["cardigan"]:"plissada",["sueter"]:"longa",["jaqueta"]:"longa"}),k,"evase"));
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
;[e,fill]=B.it(((B.t(terno) || (B.eq(k,"jaqueta")))?["",c]:G.estampa(a["estampa"],c,(B.s(uid)+"t"))));
r=B.add(r,e);
cint=a["cinto"];
if(B.t(terno)){barra=(B.t(fem)?680:B.at(({["terno_classico"]:752,["terno_slim"]:690,["social"]:722,["blazer"]:700}),k));
r=B.add(r,B.add(G.P(G.mais._tronco(a["sexo"],barra),c,5),G.F(("M232 470 C216 560 226 640 230 "+B.s((barra-6))+" L248 "+B.s((barra+2))+" C244 600 246 530 252 480Z"),s)));
fv=((!B.eq(k,"terno_classico"))?590:610);
;[e2,f2]=B.it(G.estampa(a["estampa"],"#F7F5F0",(B.s(uid)+"c")));
r=B.add(r,B.add(e2,G.P(("M252 444 L300 "+B.s(fv)+" L348 444 C330 464 316 470 300 470 C284 470 270 464 252 444Z"),f2,4)));
if((B.eq(k,"terno_classico"))){r=B.add(r,G.P(("M262 512 L300 "+B.s(fv)+" L338 512 L346 "+B.s((barra-30))+" L300 "+B.s((barra-6))+" L254 "+B.s((barra-30))+"Z"),s,4));
for(y of B.it([636,672,708])){r=B.add(r,G.E(300,y,6,6,"#D9B25A",2.5));
}
}
if(!B.t(fem)){g=((!B.eq(a["gravata"],"auto"))?a["gravata"]:B.M.get(({["terno_slim"]:"fina"}),k,"comum"));
r=B.add(r,G.gravata(g,(B.t(a["corGravata"])?B.at(PANO,a["corGravata"])[0]:c2),fv));
}
abre=B.at(({["terno_slim"]:22,["social"]:30,["terno_classico"]:44,["blazer"]:30}),k);
for(m of B.it([1,(-1)])){X=((x)=>(300+B.mul((x-300),m)));
r=B.add(r,B.add(G.P(("M"+B.s(X(250))+" 440 L"+B.s(X(300))+" "+B.s((fv+4))+" L"+B.s(X((300-abre)))+" "+B.s((fv-24))+" L"+B.s(X(((300-abre)-18)))+" 530 L"+B.s(X(((300-abre)-4)))+" 520 L"+B.s(X(236))+" 446Z"),c,4),G.T(("M"+B.s(X(250))+" 440 L"+B.s(X(((300-abre)-4)))+" 520"),d,3)));
}
r=B.add(r,G.T(("M300 "+B.s((fv+4))+" V"+B.s((barra+6))),G.L,4));
for(y of B.it(((!B.eq(k,"social"))?[(fv+40)]:[(fv+36),(fv+84)]))){r=B.add(r,G.E(312,y,7,7,((!B.eq(a["cor"],"preto"))?"#201410":"#8A8A8A"),2.5));
}
r=B.add(r,G.T(("M246 "+B.s((barra-70))+" h36 M318 "+B.s((barra-70))+" h36"),((!B.eq(a["cor"],"preto"))?s:d),5));
if((B.in_(k,["terno_classico","social"]))){r=B.add(r,G.P("M330 536 l28 -6 v10 l-10 6 -6 -5 -6 8Z","#F7F5F0",3));
}
return B.add(r,(((!B.in_(cint,["auto",""])) && (B.eq(k,"blazer")))?G.cinto(cint,640):""));
}
decote=G.P("M270 444 L300 500 L330 444 C318 456 310 460 300 460 C290 460 282 456 270 444Z",pk["b"],3);
colarinho=((cor_)=>B.M.join("",(()=>{const __r=[];for(const m of B.it([1,(-1)])){__r.push(G.P(("M"+B.s((300+B.mul((254-300),m)))+" 434 L300 500 L"+B.s((300+B.mul((276-300),m)))+" 512 L"+B.s((300+B.mul((236-300),m)))+" 452Z"),cor_,4));}return __r;})()));
botoes=((y0,y1)=>B.add(G.T(("M300 "+B.s(y0)+" V"+B.s((y1+14))),G.L,3.5),B.M.join("",(()=>{const __r=[];for(const y of B.it(B.range((y0+22),y1,38))){__r.push(G.E(300,y,5,5,"#F7F5F0",2.5));}return __r;})())));
careca_gola=G.P("M258 436 C268 476 332 476 342 436 C326 452 312 458 300 458 C288 458 274 452 258 436Z",pk["b"],3.5);
barra=(B.t(fem)?648:662);
if(!B.t(vestido)){r=B.add(r,B.add(G.P(G.mais._tronco(a["sexo"],barra),fill,5),G.F(("M232 472 C218 550 226 610 230 "+B.s((barra-6))+" L248 "+B.s((barra+2))+" C244 590 246 530 252 482Z"),s,0.8)));
r=B.add(r,G.T("M262 620 q14 10 26 2 M344 560 q-12 14-26 14",d,4));
}else{r=B.add(r,B.add(G.P(G.mais._tronco("f",640),fill,5),G.F("M232 472 C218 550 226 610 230 634 L248 642 C244 590 246 530 252 482Z",s,0.8)));
}
cint_auto=(B.t(fem)?"":B.M.get(({["polo"]:"couro",["camisa"]:"couro",["camisa_curta"]:"couro",["camiseta"]:"preto",["colete"]:"couro"}),k,""));
cg=(B.t(a["corGravata"])?B.at(PANO,a["corGravata"])[0]:c2);
if((B.in_(k,["camisa","camisa_curta","polo"]))){r=B.add(r,B.add(B.add(decote,colarinho(((!B.eq(k,"polo"))?fill:c))),botoes(500,((!B.eq(k,"polo"))?barra:570))));
r=B.add(r,G.T(((!B.eq(k,"polo"))?"M322 540 h34 v30 h-34z":"M322 540 h30"),d,3.5));
if((!B.t(fem) && (!B.in_(a["gravata"],["auto",""])) && (!B.eq(k,"polo")))){r=B.add(r,B.add(G.gravata(a["gravata"],cg,628),colarinho(fill)));
}
}else{if((B.eq(k,"camiseta"))){r=B.add(r,B.add(B.add(careca_gola,G.T("M250 440 C262 490 338 490 350 440",s,9)),G.T("M276 560 h48 M300 534 v66","#F7F5F0",11)));
}else{if((B.eq(k,"moletom"))){r=B.add(r,B.add(G.P("M240 436 C232 500 262 526 300 526 C338 526 368 500 360 436 C348 470 326 486 300 486 C274 486 252 470 240 436Z",s,4.5),G.T("M284 508 l-4 64 M316 508 l4 58","#F4EFE4",6)));
r=B.add(r,B.add(G.P("M252 590 H348 L362 648 C320 660 280 660 238 648Z",c,4),G.P(("M224 "+B.s((barra-18))+" C270 "+B.s((barra-2))+" 330 "+B.s((barra-2))+" 376 "+B.s((barra-18))+" L376 "+B.s((barra+8))+" C330 "+B.s((barra+22))+" 270 "+B.s((barra+22))+" 224 "+B.s((barra+8))+"Z"),s,4)));
}else{if((B.eq(k,"sueter"))){r=B.add(r,B.add(B.add(decote,colarinho("#F7F5F0")),G.P("M240 438 L300 548 L360 438 L348 434 L300 522 L252 434Z",s,3.5)));
r=B.add(r,B.add(G.P(("M224 "+B.s((barra-22))+" C270 "+B.s((barra-6))+" 330 "+B.s((barra-6))+" 376 "+B.s((barra-22))+" L376 "+B.s((barra+8))+" C330 "+B.s((barra+22))+" 270 "+B.s((barra+22))+" 224 "+B.s((barra+8))+"Z"),s,4),G.T(("M240 "+B.s((barra-10))+"v22 M264 "+B.s((barra-4))+"v22 M288 "+B.s(barra)+"v22 M312 "+B.s(barra)+"v22 M336 "+B.s((barra-4))+"v22 M360 "+B.s((barra-10))+"v22"),d,4)));
if((!B.t(fem) && (!B.in_(a["gravata"],["auto",""])))){r=B.add(r,G.gravata(a["gravata"],cg,532));
}
}else{if((B.eq(k,"jaqueta"))){dentro=B.at(PANO,((!B.eq(a["cor"],"branco"))?"branco":"cinza"))[0];
r=B.add(r,B.add(G.P("M262 438 L300 500 L338 438 L346 662 C316 670 284 670 254 662Z",dentro,4),careca_gola));
for(m of B.it([1,(-1)])){X=((x)=>(300+B.mul((x-300),m)));
r=B.add(r,B.add(B.add(B.add(G.P(("M"+B.s(X(252))+" 436 L"+B.s(X(272))+" 520 L"+B.s(X(248))+" 512 L"+B.s(X(232))+" 446Z"),c,4),G.T(("M"+B.s(X(262))+" 500 V"+B.s((barra+6))),G.L,5)),G.T(("M"+B.s(X(254))+" 520 V"+B.s(barra)),"#D9A24A",3)),G.P(("M"+B.s(X(232))+" 548 h"+B.s(B.mul(26,m))+" v26 h"+B.s(B.mul((-26),m))+"Z"),c,3.5)));
for(y of B.it([556,600,644])){r=B.add(r,G.E(X(254),y,5,5,"#C9A04A",2.5));
}
}
}else{if((B.eq(k,"colete"))){r=B.add(r,B.add(decote,colarinho(fill)));
r=B.add(r,G.gravata(((!B.eq(a["gravata"],"auto"))?a["gravata"]:"comum"),cg,620));
cv=((!B.eq(a["cor2"],a["cor"]))?B.at(PANO,a["cor2"]):PANO["preto"]);
r=B.add(r,G.P("M236 446 L262 436 C266 500 284 540 300 560 C316 540 334 500 338 436 L364 446 C376 510 368 590 370 650 L300 690 L230 650 C232 590 224 510 236 446Z",cv[0],5));
r=B.add(r,B.add(B.add(G.T("M300 562 V686",G.L,4),B.M.join("",(()=>{const __r=[];for(const y of B.it([584,618,652])){__r.push(G.E(312,y,6,6,"#D9B25A",2.5));}return __r;})())),G.T("M244 600 h34 M322 600 h34",cv[1],5)));
}else{if((B.eq(k,"blusa_saia"))){r=B.add(r,B.add(B.add(G.P("M262 438 C274 484 326 484 338 438 C324 452 312 458 300 458 C288 458 276 452 262 438Z",pk["b"],3.5),G.T("M254 442 C270 494 330 494 346 442","#F7F5F0",8)),G.E(300,490,9,9,"#E9BC4A",3.5)));
}else{if((B.eq(k,"blusa_laco"))){r=B.add(r,G.P("M266 440 C276 458 324 458 334 440 L330 432 C318 444 282 444 270 432Z",c2,4));
r=B.add(r,B.add(B.add(G.P("M292 468 L270 552 L288 556 L300 480 L312 556 L330 552 L308 468Z",c2,4),G.P("M300 462 C270 436 246 452 256 476 C266 492 288 478 300 466 C312 478 334 492 344 476 C354 452 330 436 300 462Z",c2,4)),G.E(300,464,11,10,c2,4)));
}else{if((B.eq(k,"blusa_babado"))){r=B.add(r,G.P("M262 438 C274 476 326 476 338 438 C324 450 312 456 300 456 C288 456 276 450 262 438Z",pk["b"],3.5));
for([y,w] of B.it([[470,70],[510,62]])){p=(B.mul(2,w)/6);
r=B.add(r,G.P(((("M"+B.s((300-w))+" "+B.s((y-18))+" C"+B.s((300-B.mul(w,0.4)))+" "+B.s((y+14))+" "+B.s((300+B.mul(w,0.4)))+" "+B.s((y+14))+" "+B.s((300+w))+" "+B.s((y-18))+" L"+B.s((300+w))+" "+B.s((y+6)))+B.M.join("",(()=>{const __r=[];for(const i of B.it(B.range(6))){__r.push((" q"+B.s(((-p)/2))+" 22 "+B.s((-p))+" 0"));}return __r;})()))+" Z"),fill,3.5));
}
}else{if((B.eq(k,"cardigan"))){inner=B.at(PANO,((!B.eq(a["cor"],"branco"))?"branco":"rosa"))[0];
r=B.add(r,B.add(G.P("M258 438 L300 560 L342 438 L344 660 C316 668 284 668 256 660Z",inner,4),G.P("M266 438 C276 468 324 468 334 438 C322 450 312 454 300 454 C288 454 278 450 266 438Z",pk["b"],3)));
for(m of B.it([1,(-1)])){X=((x)=>(300+B.mul((x-300),m)));
r=B.add(r,B.add(G.T(("M"+B.s(X(256))+" 436 C"+B.s(X(262))+" 520 "+B.s(X(280))+" 560 "+B.s(X(280))+" "+B.s((barra+10))),G.L,17),G.T(("M"+B.s(X(256))+" 436 C"+B.s(X(262))+" 520 "+B.s(X(280))+" 560 "+B.s(X(280))+" "+B.s((barra+10))),s,10)));
}
for(y of B.it([572,606,640])){r=B.add(r,G.E(280,y,6,6,"#F4EFE4",2.5));
}
}else{if(B.t(vestido)){if((B.eq(k,"vestido_envelope"))){r=B.add(r,B.add(B.add(G.P("M262 438 L300 534 L338 438 C324 448 312 452 300 452 C288 452 276 448 262 438Z",pk["b"],3.5),G.T("M256 436 L352 610 M344 436 L292 540",G.L,17)),G.T("M256 436 L352 610 M344 436 L292 540",c2,10)));
r=B.add(r,G.P("M340 620 q30 6 30 44 q-14-4-18-18 q-4 24-18 34 q-4-30 6-56Z",c2,3.5));
}else{if((B.eq(k,"vestido_gola"))){r=B.add(r,B.add(botoes(466,620),G.P("M300 452 C288 430 262 434 244 448 C254 480 284 484 300 462 C316 484 346 480 356 448 C338 434 312 430 300 452Z","#F7F5F0",4)));
}else{if((B.eq(k,"vestido_social"))){r=B.add(r,B.add(G.P("M248 436 C264 500 336 500 352 436 C330 458 314 464 300 464 C286 464 270 458 248 436Z",pk["b"],3.5),G.T("M242 442 C260 516 340 516 358 442","#E9BC4A",9)));
for([x,y] of B.it([[262,540],[338,546],[300,580],[254,730],[344,780],[286,860],[236,930],[370,900],[316,960]])){r=B.add(r,G.T(("M"+B.s(x)+" "+B.s((y-9))+" v18 M"+B.s((x-9))+" "+B.s(y)+" h18"),"#FFE9A0",3.5));
}
}else{if((B.eq(k,"vestido_reto"))){r=B.add(r,B.add(G.P("M264 440 C274 466 326 466 336 440 C322 450 312 454 300 454 C288 454 278 450 264 440Z",pk["b"],3.5),G.T("M256 444 C272 480 328 480 344 444",c2,9)));
}else{r=B.add(r,B.add(G.P("M262 440 C270 470 330 470 338 440 C322 452 312 456 300 456 C288 456 278 452 262 440Z",pk["b"],3.5),G.T("M254 444 C268 486 332 486 346 444","#F7F5F0",8)));
}
}
}
}
r=B.add(r,G.P("M228 616 C270 632 330 632 372 616 L376 650 C330 668 270 668 224 650Z",((B.eq(k,"vestido_social"))?"#E9BC4A":c2),4));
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
G.BIB=({["sumo"]:"Sumo sacerdote",["romano"]:"Soldado romano",["filisteu"]:"Guerreiro filisteu",["camelo"]:"Profeta (pele de camelo)",["apostolo"]:"Apóstolo",["escriba"]:"Escriba",["campones"]:"Semeador",["rei"]:"Rei",["rainha"]:"Rainha",["profetisa"]:"Profetisa",["romana"]:"Dama romana"});
G.MANGA_COR=({["sumo"]:"#2F4A8A",["romano"]:"#9E2B20",["filisteu"]:"#6E4A8A",["camelo"]:"#8E6338"});
G.manto=B.def((function(cor,fem){var _,c,s;;[c,s,_]=B.it(cor);
return B.add(B.add(G.P("M224 424 C150 446 112 560 104 700 C96 830 84 930 70 996 C140 1018 460 1018 530 996 C516 930 504 830 496 700 C488 560 450 446 376 424Z",c,5),G.F("M200 452 C148 530 140 720 108 910 L98 990 L176 1002 C186 820 186 560 222 452Z",s)),G.F("M400 452 C452 530 460 720 492 910 L502 990 L424 1002 C414 820 414 560 378 452Z",s));
}),["cor", "fem"]);
G.biblica=B.def((function(k,a,pk,PANO,pe){var X,base_longa,c,c2,cor,cor_,corpo,d,d2,dentes,faixa,fem,fim,g,i,j,longa,luz,m,mm,ouro,pelo,pernas,r,s,s2,sb,x,y;fem=(B.eq(a["sexo"],"f"));
corpo=a["corpo"];
;[c,s,d]=B.it(B.at(PANO,a["cor"]));
;[c2,s2,d2]=B.it(B.at(PANO,a["cor2"]));
ouro="#E9BC4A";
longa="M222 424 C240 470 270 495 300 498 C330 495 360 470 378 424 C398 560 408 850 420 1030 C380 1050 330 1042 300 1036 C270 1042 220 1050 180 1030 C192 850 202 560 222 424Z";
if(B.t(fem)){longa="M224 424 C244 452 272 466 300 468 C328 466 356 452 376 424 C392 500 374 580 368 634 C396 740 418 900 432 1030 C390 1054 340 1036 300 1042 C256 1052 210 1056 168 1030 C182 900 204 740 232 634 C226 580 208 500 224 424Z";
}
base_longa=B.def((function(cor,sb,db,barra){return B.add(B.add(B.add(B.add(B.add(pe((B.t(fem)?248:240),1,pk),pe((B.t(fem)?352:360),(-1),pk)),G.P(longa,cor,5)),G.F("M236 650 C212 770 196 900 190 1028 L234 1036 C228 890 244 760 262 672Z",sb)),G.T("M278 690 C270 800 276 920 264 1030 M326 690 C338 800 332 930 348 1028",db,4.5)),G.T("M184 1012 C220 1032 268 1022 300 1020 C332 1018 380 1032 418 1012",barra,11));
}),["cor", "sb", "db", "barra"]);
faixa=B.def((function(cor,fio,y=632){return B.add(G.P(("M222 "+B.s((y-6))+" C260 "+B.s((y+10))+" 340 "+B.s((y+10))+" 378 "+B.s((y-6))+" L381 "+B.s((y+34))+" C340 "+B.s((y+52))+" 260 "+B.s((y+52))+" 219 "+B.s((y+34))+"Z"),cor,4),G.T(("M222 "+B.s((y+14))+" C262 "+B.s((y+30))+" 338 "+B.s((y+30))+" 379 "+B.s((y+14))),fio,6));
}),["cor", "fio", "y"]);
pernas=((y0)=>B.add(B.add(G.v3.pernas_nuas(pk,corpo,false,y0),pe(256,1,pk)),pe(344,(-1),pk)));
if((B.eq(k,"sumo"))){r=base_longa("#2F4A8A","#20355C","#4C6A9E",ouro);
for([i,x] of B.it(B.enumerate(B.range(192,412,27)))){r=B.add(r,G.E(x,(1030+(((1<i)&&(i<6))?6:2)),10,13,(B.t(B.mod(i,2))?"#B3202A":ouro),3.5));
}
r=B.add(r,G.P("M250 470 L350 470 L368 840 C330 858 270 858 232 840Z","#F4EFE4",4.5));
for([x,cor] of B.it([[262,ouro],[282,"#B3202A"],[300,"#5E3478"],[318,"#B3202A"],[338,ouro]])){r=B.add(r,G.T(("M"+B.s(x)+" 650 L"+B.s((300+B.mul((x-300),1.5)))+" 846"),cor,9));
}
r=B.add(r,faixa(ouro,"#B3202A",628));
for(x of B.it([246,354])){r=B.add(r,B.add(B.add(G.T(("M"+B.s(x)+" 438 L"+B.s((300+B.mul((x-300),0.82)))+" 540"),G.L,30),G.T(("M"+B.s(x)+" 438 L"+B.s((300+B.mul((x-300),0.82)))+" 540"),"#C9A04A",20)),G.E(x,452,15,13,"#2F6B45",4)));
}
r=B.add(r,B.add(G.T("M258 530 L236 448 M342 530 L364 448",ouro,6),G.P("M246 516 h108 v112 c-32 9 -76 9 -108 0Z",ouro,5)));
for([i,g] of B.it(B.enumerate(["#C0392B","#1E9E5A","#2468B4","#7D3C98","#E08E0B","#0E8F7E","#D6453D","#3498DB","#27AE60","#8E44AD","#D4AC0D","#16A085"]))){r=(r+("<rect x=\""+B.s((260+B.mul(B.mod(i,3),30)))+"\" y=\""+B.s((528+B.mul(Math.floor(i/3),24)))+"\" width=\"22\" height=\"17\" rx=\"5\" fill=\""+B.s(g)+"\" stroke=\""+B.s(G.L)+"\" stroke-width=\"2.5\"/>"));
}
return r;
}
if((B.eq(k,"romano"))){if(!B.t(fem)){r=pernas(860);
for(x of B.it([256,344])){r=B.add(r,G.T(("M"+B.s((x-20))+" 940 L"+B.s((x+20))+" 975 M"+B.s((x+20))+" 940 L"+B.s((x-20))+" 975 M"+B.s((x-18))+" 985 L"+B.s((x+18))+" 1015 M"+B.s((x+18))+" 985 L"+B.s((x-18))+" 1015"),"#6B3A1E",7));
}
r=B.add(r,G.P("M226 620 C270 636 330 636 374 620 C388 720 392 810 398 884 C340 900 260 900 202 884 C208 810 212 720 226 620Z","#9E2B20",5));
}else{r=base_longa("#9E2B20","#6E1A12","#C4503F",ouro);
}
for(x of B.it(B.range(216,384,28))){r=B.add(r,B.add(G.P(("M"+B.s(x)+" 640 h26 l4 "+B.s((110+(B.mod(x,56)/4)))+" q-17 14 -34 0Z"),"#7A4A26",4),G.E((x+14),746,6,6,ouro,2.5)));
}
r=B.add(r,G.P("M222 432 C244 458 272 470 300 472 C328 470 356 458 378 432 L390 500 C374 570 376 610 374 646 C330 672 270 672 226 646 C224 610 226 570 210 500Z","#B9C1CC",5));
for(y of B.it([522,556,590,622])){r=B.add(r,B.add(G.T(("M226 "+B.s(y)+" C262 "+B.s((y+16))+" 338 "+B.s((y+16))+" 374 "+B.s(y)),G.L,5),G.T(("M230 "+B.s((y+9))+" C264 "+B.s((y+24))+" 336 "+B.s((y+24))+" 370 "+B.s((y+9))),"#E6EBF0",4)));
}
r=B.add(r,G.T("M300 472 V660",G.L,4));
for(m of B.it([1,(-1)])){X=((x)=>(300+B.mul((x-300),m)));
for(i of B.it(B.range(3))){r=B.add(r,G.P(("M"+B.s(X((214-B.mul(i,4))))+" "+B.s((440+B.mul(i,24)))+" Q"+B.s(X(250))+" "+B.s((420+B.mul(i,26)))+" "+B.s(X(282))+" "+B.s((446+B.mul(i,24)))+" L"+B.s(X(280))+" "+B.s((466+B.mul(i,24)))+" Q"+B.s(X(248))+" "+B.s((446+B.mul(i,26)))+" "+B.s(X((212-B.mul(i,4))))+" "+B.s((464+B.mul(i,24)))+"Z"),"#B9C1CC",3.5));
}
}
return B.add(r,faixa("#6B3A1E",ouro,634));
}
if((B.eq(k,"filisteu"))){if(!B.t(fem)){r=pernas(840);
for(x of B.it([256,344])){r=B.add(r,B.add(G.P(("M"+B.s((x-21))+" 930 C"+B.s((x-18))+" 960 "+B.s((x-15))+" 990 "+B.s((x-14))+" 1014 L"+B.s((x+14))+" 1014 C"+B.s((x+15))+" 990 "+B.s((x+18))+" 960 "+B.s((x+21))+" 930Z"),"#B98A34",4),G.T(("M"+B.s(x)+" 938 V1008"),"#FFE08A",5)));
}
r=B.add(r,G.P("M226 620 C270 636 330 636 374 620 L400 836 C380 870 350 846 326 874 C312 850 288 850 274 874 C250 846 220 870 200 836Z","#E8D9B5",5));
r=B.add(r,B.add(B.add(G.T("M206 806 C260 830 340 830 394 806","#6E4A8A",14),G.T("M214 776 C262 798 338 798 386 776","#B3362A",9)),G.T("M238 660 L226 836 M300 670 V846 M362 660 L374 836","#C9B68A",5)));
}else{r=base_longa("#6E4A8A","#4E3264","#8F6AAC","#E8D9B5");
}
r=B.add(r,G.P("M224 428 C244 456 272 470 300 472 C328 470 356 456 376 428 L392 500 C374 560 376 606 374 646 C330 670 270 670 226 646 C224 606 226 560 208 500Z","#B98A34",5));
for([j,y] of B.it(B.enumerate(B.range(490,650,22)))){for(x of B.it(B.range((232+B.mul(B.mod(j,2),12)),372,24))){r=B.add(r,G.T(("M"+B.s((x-11))+" "+B.s(y)+" q11 17 22 0"),"#6E4A12",4));
}
}
return B.add(B.add(B.add(B.add(r,G.T("M236 444 L364 640 M364 444 L236 640",G.L,17)),G.T("M236 444 L364 640 M364 444 L236 640","#6B3A1E",10)),G.E(300,542,22,22,ouro,4)),faixa("#B3362A",ouro,634));
}
if((B.eq(k,"camelo"))){;[pelo,sb,luz]=B.it(["#A87845","#7E5830","#D2A56C"]);
if(!B.t(fem)){r=pernas(880);
fim=910;
}else{r=base_longa("#8A6B4A","#66492E","#AC8C68","#5A3A20");
fim=930;
}
dentes=B.M.join("",(()=>{const __r=[];for(const [i,x] of B.it(B.enumerate(B.range(396,196,(-22))))){__r.push((" L"+B.s(x)+" "+B.s(B.add(fim,(B.t(B.mod(i,2))?30:(-4))))));}return __r;})());
r=B.add(r,B.add(G.P(("M224 424 C244 456 272 472 300 474 C328 472 356 456 376 424 C398 520 370 590 370 634 C390 720 404 830 414 "+B.s(fim)+B.s(dentes)+" L186 "+B.s(fim)+" C196 830 210 720 230 634 C230 590 202 520 224 424Z"),pelo,5),G.F(("M238 650 C220 740 208 830 202 "+B.s((fim-6))+" L244 "+B.s((fim+10))+" C240 830 250 750 264 670Z"),sb)));
for([x,y] of B.it([[250,500],[350,506],[272,556],[326,566],[246,590],[356,596],[300,520],[262,690],[330,700],[296,740],[230,760],[366,768],[270,800],[336,820],[300,860],[220,860],[382,866],[256,872],[350,884],[300,610]])){r=B.add(r,B.add(G.T(("M"+B.s((x-12))+" "+B.s((y-7))+" q5 14 4 18 M"+B.s(x)+" "+B.s((y-9))+" q4 14 2 20 M"+B.s((x+12))+" "+B.s((y-7))+" q2 14 -2 18"),sb,4.5),G.T(("M"+B.s((x-6))+" "+B.s((y-12))+" q3 8 2 12"),luz,3.5)));
}
r=B.add(r,B.add(B.add(G.P("M222 628 C260 646 340 646 378 628 L380 664 C340 682 260 682 220 664Z","#4A2A16",4),G.T("M286 668 l-10 74 M306 670 l8 62",G.L,15)),G.T("M286 668 l-10 74 M306 670 l8 62","#6B3A1E",8)));
return B.add(r,G.P("M226 428 C206 450 210 470 224 486 C240 470 252 480 262 494 C272 478 286 482 300 500 C314 482 328 478 338 494 C348 480 360 470 376 486 C390 470 394 450 374 428 C356 456 328 472 300 474 C272 472 244 456 226 428Z","#C49663",4));
}
if((B.eq(k,"apostolo"))){r=base_longa(...B.it(PANO["linho"]),c2);
m=B.at(PANO,a["cor"]);
r=B.add(r,G.P("M224 430 C186 450 176 540 176 640 C172 780 160 900 150 990 C186 1006 232 1004 258 990 C250 860 260 740 278 660 C316 620 360 560 396 500 C396 468 388 440 374 428 C340 500 290 570 244 600 C236 540 236 470 224 430Z",m[0],5));
r=B.add(r,B.add(G.T("M206 500 C196 640 196 820 184 978 M250 612 C300 580 350 530 388 474",m[1],8),G.T("M232 660 C228 780 226 890 230 984",m[2],5)));
return B.add(r,G.T("M262 640 C290 662 340 660 374 636","#8A5A30",13));
}
if((B.eq(k,"escriba"))){r=B.add(base_longa(c,s,d,ouro),faixa("#6B3A1E",ouro));
r=B.add(r,B.add(G.P("M230 426 C214 500 232 640 232 900 L268 908 C268 700 262 540 262 450Z",c2,4.5),G.P("M370 426 C386 500 368 640 368 900 L332 908 C332 700 338 540 338 450Z",c2,4.5)));
r=B.add(r,B.add(B.add(G.T("M240 870 h20 M340 870 h20 M240 888 h20 M340 888 h20",ouro,5),G.P("M338 668 h44 v52 h-44Z","#2B2118",4)),G.E(360,668,16,7,"#4A3A2A",3)));
return B.add(B.add(r,G.T("M352 664 L338 600 M368 664 L378 610",G.L,9)),G.T("M352 664 L338 600 M368 664 L378 610","#C9A36A",4));
}
if((B.eq(k,"campones"))){if(!B.t(fem)){r=B.add(pernas(860),G.P("M222 424 C240 470 270 495 300 498 C330 495 360 470 378 424 C398 560 402 720 410 880 C372 900 336 886 300 892 C264 898 228 902 190 880 C198 720 202 560 222 424Z",c,5));
r=B.add(r,G.F("M240 660 C224 740 214 820 210 876 L246 888 C242 820 252 740 264 672Z",s));
}else{r=base_longa(c,s,d,c2);
}
r=B.add(r,B.add(B.add(faixa("#8A6A3A","#C9A36A",628),G.P("M250 668 C262 760 250 800 236 840 C272 862 330 862 366 840 C350 800 338 760 350 668Z","#C9B489",4.5)),G.T("M262 800 C290 816 320 816 342 800","#9C865C",6)));
for([x,y] of B.it([[276,810],[292,818],[312,816],[326,806],[300,802]])){r=B.add(r,G.E(x,y,7,5,"#C9A04A",2.5));
}
return B.add(B.add(r,G.T("M238 440 L352 660",G.L,19)),G.T("M238 440 L352 660","#8B5A2B",12));
}
if((B.eq(k,"rei"))){r=B.add(G.manto(((!B.eq(a["cor"],"vinho"))?PANO["vinho"]:PANO["purpura"]),fem),base_longa(c,s,d,ouro));
r=B.add(r,G.P("M268 480 L332 480 L346 1022 C316 1032 284 1032 254 1022Z",ouro,4.5));
for(y of B.it([560,720,800,880,960])){r=B.add(r,G.P(("M300 "+B.s((y-18))+" l14 18 -14 18 -14 -18Z"),"#B3202A",3));
}
r=B.add(r,B.add(faixa(ouro,"#B3202A",628),G.E(300,652,16,16,"#2468B4",4)));
r=B.add(r,G.P("M222 424 C240 500 270 540 300 544 C330 540 360 500 378 424 L416 452 C398 546 352 598 300 604 C248 598 202 546 184 452Z","#F7F3EA",4.5));
for([x,y] of B.it([[204,466],[226,522],[258,562],[300,576],[342,562],[374,522],[396,466]])){r=B.add(r,G.F(("M"+B.s(x)+" "+B.s((y-9))+" C"+B.s((x+6))+" "+B.s(y)+" "+B.s((x+6))+" "+B.s((y+8))+" "+B.s(x)+" "+B.s((y+8))+" C"+B.s((x-6))+" "+B.s((y+8))+" "+B.s((x-6))+" "+B.s(y)+" "+B.s(x)+" "+B.s((y-9))+"Z"),"#2A1A14"));
}
return B.add(B.add(B.add(r,G.T("M240 448 C262 540 338 540 360 448",ouro,10)),G.E(300,518,18,18,ouro,4)),G.E(300,518,8,8,"#B3202A",3));
}
if((B.eq(k,"rainha"))){r=B.add(G.manto(B.at(PANO,a["cor2"]),true),base_longa(c,s,d,ouro));
r=B.add(r,B.add(G.P("M286 480 L314 480 L362 1022 C322 1036 278 1036 238 1022Z",G.mix(c,"#FFFFFF",0.35),4.5),G.T("M286 480 L238 1022 M314 480 L362 1022",ouro,8)));
for([x,y] of B.it([[300,600],[300,720],[286,840],[314,840],[268,950],[300,950],[332,950]])){r=B.add(r,G.E(x,y,8,8,"#F7F3EA",3));
}
r=B.add(r,B.add(faixa(ouro,"#2468B4",616),G.P("M286 636 h28 l6 120 -20 24 -20 -24Z",ouro,4)));
r=B.add(r,G.P("M232 430 C236 520 272 556 300 558 C328 556 364 520 368 430 C350 462 326 474 300 474 C274 474 250 462 232 430Z",ouro,4.5));
for([x,y,cor_] of B.it([[250,484,"#B3202A"],[272,514,"#2468B4"],[300,528,"#B3202A"],[328,514,"#2468B4"],[350,484,"#B3202A"]])){r=B.add(r,G.E(x,y,9,11,cor_,3));
}
return r;
}
if((B.eq(k,"profetisa"))){r=B.add(base_longa(c,s,d,c2),faixa(c2,ouro));
m=B.at(PANO,a["cor2"]);
for(mm of B.it([1,(-1)])){X=((x)=>(300+B.mul((x-300),mm)));
r=B.add(r,B.add(G.P(("M"+B.s(X(228))+" 428 C"+B.s(X(196))+" 500 "+B.s(X(200))+" 640 "+B.s(X(170))+" 790 C"+B.s(X(196))+" 804 "+B.s(X(216))+" 796 "+B.s(X(232))+" 780 C"+B.s(X(240))+" 660 "+B.s(X(262))+" 560 "+B.s(X(268))+" 456Z"),m[0],4.5),G.T(("M"+B.s(X(246))+" 446 C"+B.s(X(236))+" 560 "+B.s(X(214))+" 680 "+B.s(X(206))+" 786"),ouro,7)));
}
return B.add(B.add(r,G.T("M262 470 C280 520 320 520 338 470","#7A5A34",6)),G.E(300,512,15,15,ouro,4));
}
r=base_longa(...B.it(PANO["branco"]),c2);
m=B.at(PANO,a["cor"]);
r=B.add(r,G.P("M376 426 C402 448 414 486 398 522 C350 600 268 650 240 700 C226 830 214 930 208 1004 L268 1020 C274 900 300 790 362 724 C380 800 372 920 386 1024 L426 1012 C408 870 384 740 368 636 C378 560 372 480 346 460Z",m[0],5));
r=B.add(r,B.add(G.T("M386 516 C340 604 268 658 250 722 M356 710 C344 830 332 930 330 1010",m[1],7),G.E(376,446,17,17,ouro,4)));
return B.add(r,G.T("M232 630 C270 652 330 652 368 630",ouro,12));
}),["k", "a", "pk", "PANO", "pe"]);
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
G.PELE=({["clara"]:G._pk("#F6D2B4","#DCA582","#FFE8D6","#E57368","#C06A5C"),["rosada"]:G._pk("#EDBC94","#CF9067","#FAD5B4","#E0685A","#B9604F"),["dourada"]:G._pk("#DDA474","#BC7F52","#F0C296","#D96A55","#A95444"),["morena"]:G._pk("#C98A5E","#A9663F","#E2AC80","#D9655A","#9A4A3A"),["escura"]:G._pk("#8E5537","#6E3D26","#A96E4C","#B4463C","#8C3B36"),["negra"]:G._pk("#6B3F2A","#4F2A1B","#8A5840","#9E3B34","#7E332F")});
G.NOME_PELE=({["clara"]:"Clara",["rosada"]:"Rosada",["dourada"]:"Dourada",["morena"]:"Morena",["escura"]:"Morena escura",["negra"]:"Negra"});
G.CAB=({["escuro"]:["#2E1A10","#573420"],["preto"]:["#22140F","#4A2E24"],["castanho"]:["#4A2A17","#754628"],["ruivo"]:["#8A3D1C","#B8602E"],["loiro"]:["#B98232","#E4B660"],["grisalho"]:["#8E8984","#BDB8B2"],["branco"]:["#D9D5CE","#F6F3EE"]});
G.NOME_CAB=({["escuro"]:"Castanho escuro",["preto"]:"Preto",["castanho"]:"Castanho",["ruivo"]:"Ruivo",["loiro"]:"Loiro",["grisalho"]:"Grisalho",["branco"]:"Branco"});
G.OLHO_COR=({["preto"]:"#1F120C",["ambar"]:"#B5741C",["escuro"]:"#3E2210",["castanho"]:"#5A3216",["mel"]:"#9A6B24",["verde"]:"#4F6B32",["azul"]:"#3E6FA8",["cinza"]:"#6E7C8A"});
G.PANO=({["linho"]:["#EBDDBB","#CDB98F","#BFA878"],["vinho"]:["#8B2318","#5E140E","#B04A3A"],["petroleo"]:["#1F6468","#154A4F","#3F8688"],["oliva"]:["#64793A","#4B5C29","#88A055"],["azul"]:["#2F4A7A","#20355C","#4C6A9E"],["purpura"]:["#5E3478","#43235A","#80549A"],["ocre"]:["#C4762C","#9C571B","#DC9A50"],["terra"]:["#8A4A2C","#63321D","#A86A48"],["branco"]:["#F4EFE4","#D8CEB8","#C6BA9E"]});
;B.M.update(G.PANO,({["preto"]:["#2A2A30","#17171B","#55555F"],["cinza"]:["#6E7178","#515359","#92969E"],["marinho"]:["#1F2F52","#131E36","#3C5080"],["rosa"]:["#C86A80","#A34F64","#E08FA2"],["bege"]:["#C9A87A","#A8875A","#E0C49A"],["jeans"]:["#3F6690","#2D4C6E","#6289B4"]}));
G.NOME_PANO=({["preto"]:"Preto",["cinza"]:"Cinza",["marinho"]:"Marinho",["rosa"]:"Rosa",["bege"]:"Bege",["jeans"]:"Jeans",["linho"]:"Linho",["vinho"]:"Vinho",["petroleo"]:"Verde-azul",["oliva"]:"Oliva",["azul"]:"Azul",["purpura"]:"Púrpura",["ocre"]:"Ocre",["terra"]:"Terra",["branco"]:"Branco"});
G.ROSTOS=({["classico"]:({"nome":"Clássico","d":"M204 195 C206 120 252 105 300 105 C348 105 394 120 396 195 C400 250 394 305 368 348 C348 378 325 390 300 390 C275 390 252 378 232 348 C206 305 200 250 204 195Z","orelha":[204,252,17,28],"sombra":"M370 170 C392 220 390 300 355 350 C385 320 398 270 396 205Z","op":0.75,"brilho":[268,170,42,22],"rubor":[236,285,0.28],"sx":1.0,"queixo":390}),["suave"]:({"nome":"Suave","d":"M208 200 C208 128 254 108 300 108 C346 108 392 128 392 200 C394 262 382 308 352 344 C334 366 318 378 300 378 C282 378 266 366 248 344 C218 308 206 262 208 200Z","orelha":[207,254,16,27],"sombra":"M372 185 C388 240 376 306 340 352 C368 330 386 290 388 240Z","op":0.7,"brilho":[272,166,40,20],"rubor":[237,288,0.26],"sx":0.95,"queixo":378}),["oval"]:({"nome":"Oval","d":"M206 198 C207 126 253 106 300 106 C347 106 393 126 394 198 C396 258 390 306 364 342 C346 368 324 384 300 384 C276 384 254 368 236 342 C210 306 204 258 206 198Z","orelha":[207,254,16,27],"sombra":"M372 185 C388 240 376 306 340 352 C368 330 386 290 388 240Z","op":0.7,"brilho":[272,166,40,20],"rubor":[237,288,0.26],"sx":0.97,"queixo":384}),["redondo"]:({"nome":"Redondo","d":"M204 205 C205 128 252 106 300 106 C348 106 395 128 396 205 C402 260 396 312 370 342 C350 366 326 376 300 376 C274 376 250 366 230 342 C204 312 198 260 204 205Z","orelha":[204,254,16,27],"sombra":"M376 190 C394 250 382 312 344 348 C374 330 392 288 392 235Z","op":0.7,"brilho":[270,166,42,21],"rubor":[235,290,0.3],"sx":1.03,"queixo":376}),["quadrado"]:({"nome":"Quadrado","d":"M205 195 C206 122 252 105 300 105 C348 105 394 122 395 195 C398 250 398 300 386 338 C368 366 340 384 300 384 C260 384 232 366 214 338 C202 300 202 250 205 195Z","orelha":[204,252,16,27],"sombra":"M374 185 C390 240 392 300 376 340 C362 358 350 364 340 370 C372 362 390 336 392 300Z","op":0.7,"brilho":[270,166,42,21],"rubor":[236,286,0.24],"sx":1.04,"queixo":384}),["coracao"]:({"nome":"Coração","d":"M204 195 C206 120 252 105 300 105 C348 105 394 120 396 195 C398 248 386 292 356 332 C336 362 318 388 300 388 C282 388 264 362 244 332 C214 292 202 248 204 195Z","orelha":[206,250,16,27],"sombra":"M372 180 C392 232 378 296 336 350 C366 322 390 280 392 232Z","op":0.7,"brilho":[270,166,42,21],"rubor":[238,284,0.3],"sx":0.94,"queixo":386})});
G.OLHOS=({["amendoado"]:["Amendoado",26,17,13,232,256,"a"],["grande"]:["Grande",27,20,14.5,240,257,"a"],["redondo"]:["Redondo",27,19,13.5,238,257,"a"],["puxado"]:["Puxado",28,14,11.5,238,256,"p"],["sereno"]:["Sereno",26,17,12.5,239,256,"s"],["marcante"]:["Marcante",27,15,12,238,256,"m"],["pequeno"]:["Pequeno",20,13,10,238,258,"a"]});
G.OLHOS=Object.fromEntries((()=>{const __r=[];for(const [k,v] of B.it(B.M.items(G.OLHOS))){__r.push([k,B.add(v,[0])]);}return __r;})());
;B.M.update(G.OLHOS,G.mais.OLHOS_NOVOS);
G.olho=B.def((function(cx,cy,rx,ry,iris,cor,pk,forma,lado,cilios,uid,dv=0,fechado=false){var cima,cl,d,ix,p,s,top,x,y,yd,ye;p=B.def((function(x,y){return (B.f(x,".1f")+" "+B.f(y,".1f"));
}),["x", "y"]);
if(B.t(fechado)){return G.T(("M"+B.s((cx-rx))+" "+B.s((cy+2))+" Q"+B.s(cx)+" "+B.s(B.add(cy,B.mul(ry,0.7)))+" "+B.s(B.add(cx,rx))+" "+B.s((cy+2))),G.L,6);
}
if((B.eq(forma,"f"))){s=G.T(("M"+B.s((cx-rx))+" "+B.s((cy+6))+" C"+B.s((cx-B.mul(rx,0.5)))+" "+B.s((cy-ry))+" "+B.s(B.add(cx,B.mul(rx,0.5)))+" "+B.s((cy-ry))+" "+B.s(B.add(cx,rx))+" "+B.s((cy+6))),G.L,7);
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
cl=("o"+B.s(uid)+B.s(B.int(cx)));
s=(("<clipPath id=\""+B.s(cl)+"\"><path d=\""+B.s(d)+"\"/></clipPath>")+G.F(d,"#FFF8EF"));
ix=B.add(cx,dv);
s=B.add(s,(B.add(B.add(B.add(B.add((("<g clip-path=\"url(#"+B.s(cl)+")\">")+G.E(ix,(cy-1),iris,B.mul(iris,1.05),cor)),G.E(ix,(cy-1),B.mul(iris,0.52),B.mul(iris,0.55),"#140A05")),G.E((ix-B.mul(iris,0.35)),(cy-B.mul(iris,0.45)),B.mul(iris,0.3),B.mul(iris,0.3),"#fff")),G.E(B.add(ix,B.mul(iris,0.35)),B.add(cy,B.mul(iris,0.3)),B.mul(iris,0.14),B.mul(iris,0.14),"#fff")),G.F(("M"+B.s((cx-rx))+" "+B.s((cy-ry))+" h"+B.s(B.mul(2,rx))+" v"+B.s(B.mul(ry,0.55))+" q"+B.s((-rx))+" "+B.s(B.mul(ry,0.25))+" "+B.s(B.mul((-2),rx))+" 0z"),"#000",0.16))+"</g>"));
s=B.add(s,G.T(("M"+B.s(p(((cx-rx)-2),ye))+" C"+B.s(p((cx-B.mul(rx,0.55)),((cy-top)-2)))+" "+B.s(p(B.add(cx,B.mul(rx,0.55)),((cy-top)-2)))+" "+B.s(p((B.add(cx,rx)+2),yd))),G.L,6));
if((!B.eq(cilios,"sem"))){x=B.add(cx,B.mul(lado,(rx+1)));
y=(((lado<0))?ye:yd);
s=B.add(s,G.T(("M"+B.s(x)+" "+B.s(y)+" q"+B.s(B.mul(lado,7))+" -3 "+B.s(B.mul(lado,10))+" -10 M"+B.s((x-B.mul(lado,5)))+" "+B.s((y-6))+" q"+B.s(B.mul(lado,5))+" -4 "+B.s(B.mul(lado,6))+" -11"),G.L,3.5));
if((B.eq(cilios,"volumosos"))){s=B.add(s,G.T(("M"+B.s((x-B.mul(lado,6)))+" "+B.s((y-7))+" q"+B.s(B.mul(lado,7))+" -6 "+B.s(B.mul(lado,10))+" -14 M"+B.s((x-B.mul(lado,13)))+" "+B.s((y-12))+" q"+B.s(B.mul(lado,5))+" -8 "+B.s(B.mul(lado,6))+" -16 M"+B.s((x-B.mul(lado,22)))+" "+B.s((cy-B.mul(top,0.76)))+" q"+B.s(B.mul(lado,3))+" -8 "+B.s(B.mul(lado,3))+" -15 M"+B.s((x-B.mul(lado,32)))+" "+B.s((cy-B.mul(top,0.78)))+" q0 -7 "+B.s(B.mul(lado,(-1)))+" -12 M"+B.s(x)+" "+B.s(y)+" q"+B.s(B.mul(lado,9))+" -2 "+B.s(B.mul(lado,14))+" -7"),G.L,4));
}
if((B.eq(cilios,"longos"))){s=B.add(s,G.T(("M"+B.s((x-B.mul(lado,12)))+" "+B.s((y-11))+" q"+B.s(B.mul(lado,4))+" -6 "+B.s(B.mul(lado,4))+" -13 M"+B.s((x-B.mul(lado,22)))+" "+B.s((cy-B.mul(top,0.74)))+" q"+B.s(B.mul(lado,2))+" -6 "+B.s(B.mul(lado,1))+" -12 M"+B.s(B.add(x,B.mul(lado,1)))+" "+B.s((y+4))+" q"+B.s(B.mul(lado,7))+" 0 "+B.s(B.mul(lado,12))+" -4"),G.L,3.5));
}
}
s=B.add(s,G.T(("M"+B.s((cx-B.mul(rx,0.6)))+" "+B.s(B.add(cy,B.mul(ry,0.66)))+" C"+B.s((cx-B.mul(rx,0.2)))+" "+B.s(B.add(cy,B.mul(ry,0.85)))+" "+B.s(B.add(cx,B.mul(rx,0.3)))+" "+B.s(B.add(cy,B.mul(ry,0.85)))+" "+B.s(B.add(cx,B.mul(rx,0.7)))+" "+B.s(B.add(cy,B.mul(ry,0.55)))),pk["s"],2.5));
return s;
}),["cx", "cy", "rx", "ry", "iris", "cor", "pk", "forma", "lado", "cilios", "uid", "dv", "fechado"]);
G.SOBR=({["natural"]:"Natural",["fina"]:"Fina",["grossa"]:"Grossa",["arqueada"]:"Arqueada",["reta"]:"Reta",["firme"]:"Firme",...G.mais.SOBR_NOVAS});
G._par=B.def((function(d_esq,fn){return B.and(d_esq,()=>(fn(d_esq)+("<g transform=\"translate(600 0) scale(-1 1)\">"+B.s(fn(d_esq))+"</g>")));
}),["d_esq", "fn"]);
G.sobrancelha=B.def((function(k,c){var y;if((B.in_(k,G.mais.SOBR_NOVAS))){return G.mais.sobr_nova(k,c);
}
if((B.eq(k,"grossa"))){y=203;
return B.add(G.P(("M222 "+B.s((y+6))+" C240 "+B.s((y-12))+" 270 "+B.s((y-10))+" 286 "+B.s((y+2))+" C270 "+B.s(y)+" 245 "+B.s((y-1))+" 222 "+B.s((y+6))+"Z"),c,4),G.P(("M378 "+B.s((y+6))+" C360 "+B.s((y-12))+" 330 "+B.s((y-10))+" 314 "+B.s((y+2))+" C330 "+B.s(y)+" 355 "+B.s((y-1))+" 378 "+B.s((y+6))+"Z"),c,4));
}
if((B.eq(k,"natural"))){return B.add(G.P("M227 208 C243 195 268 196 285 204 C268 203 246 204 227 208Z",c,3.5),G.P("M373 208 C357 195 332 196 315 204 C332 203 354 204 373 208Z",c,3.5));
}
if((B.eq(k,"arqueada"))){return B.add(G.T("M229 205 C245 193 268 192 284 201",c,6),G.T("M371 205 C355 193 332 192 316 201",c,6));
}
if((B.eq(k,"fina"))){return B.add(G.T("M231 206 C246 197 266 196 282 202",c,3.6),G.T("M369 206 C354 197 334 196 318 202",c,3.6));
}
if((B.eq(k,"reta"))){return B.add(G.T("M229 203 C248 201 266 201 284 203",c,8),G.T("M371 203 C352 201 334 201 316 203",c,8));
}
return B.add(G.T("M229 198 C248 197 268 201 284 209",c,8),G.T("M371 198 C352 197 332 201 316 209",c,8));
}),["k", "c"]);
G.NARIZ=({["natural"]:"Natural",["fino"]:"Fino",["largo"]:"Largo",["aquilino"]:"Aquilino",["arrebitado"]:"Arrebitado",["redondo"]:"Redondo",...G.mais.NARIZ_NOVOS});
G.nariz=B.def((function(k,pk){var n,s;n=G.v3.nariz(k,pk);
if(B.t(n)){return n;
}
s=pk["s"];
if((B.in_(k,G.mais.NARIZ_NOVOS))){return G.mais.nariz_novo(k,pk);
}
if((B.eq(k,"fino"))){return G.T("M300 262 C298 278 290 286 292 292 C297 297 304 297 309 292",s,3.8);
}
if((B.eq(k,"largo"))){return B.add(G.T("M297 232 C296 260 284 276 281 287 C286 298 295 293 300 297 C305 293 314 298 319 287",s,4),G.E(299,276,7,9,pk["l"],0,0.8));
}
if((B.eq(k,"aquilino"))){return G.T("M296 240 C300 256 314 270 312 284 C310 295 301 298 289 295",s,4);
}
if((B.eq(k,"arrebitado"))){return B.add(G.T("M296 264 C295 276 285 280 286 288 C291 291 296 289 300 286 C304 289 310 291 315 287",s,3.8),G.E(298,278,6,5,pk["l"],0,0.9));
}
if((B.eq(k,"redondo"))){return B.add(G.T("M290 278 C280 284 282 296 292 296 C297 300 305 300 309 296 C320 296 321 284 311 278",s,4),G.E(297,283,7,6,pk["l"],0,0.85));
}
return G.T("M300 250 C299 272 289 286 290 292 C296 299 306 299 312 292",s,4);
}),["k", "pk"]);
G.BOCA=({["serena"]:"Serena",["sorriso"]:"Sorrindo",["dentes"]:"Com dentes",["riso"]:"Gargalhada",["serio"]:"Séria",["surpresa"]:"Surpresa",...G.mais.BOCA_NOVA});
G.LABIOS=({["finos"]:["Finos",0.55],["medios"]:["Médios",1],["carnudos"]:["Carnudos",1.55]});
G.boca=B.def((function(k,lab,pk,fem,barbudo){var baixo,cor,dy,fim,g,m,meio,s,u,x0,x1,y0,ys;if(!((B.eq(lab,"medios")) && (B.in_(k,["dentes","riso"])))){return ((("<g transform=\"translate(0 "+B.s((B.t(barbudo)?14:0))+")\">")+G.v3.boca(k,lab,pk,fem))+"</g>");
}
m=1;
cor=pk["labio"];
dy=(B.t(barbudo)?14:0);
g=("<g transform=\"translate(0 "+B.s(dy)+")\">");
if((B.in_(k,G.mais.BOCA_NOVA))){return (B.add(g,G.mais.boca_nova(k,m,cor,pk))+"</g>");
}
if((B.eq(k,"dentes"))){if(B.t(barbudo)){s=B.add(B.add(G.P("M268 336 C285 328 315 328 332 336 C322 362 278 362 268 336Z","#6E2A20",3.5),G.F("M275 336 C290 333 310 333 325 336 L320 343 C305 340 295 340 280 343Z","#FFF6EA")),G.E(300,353,14,6,"#C4625A"));
return s;
}
s=B.add(G.P("M270 320 C286 326 314 326 330 320 C322 352 278 352 270 320Z","#5E1F1C",3),G.F("M277 324 C290 328 310 328 323 324 L319 332 C305 336 295 336 281 332Z","#FFF6EA"));
if((B.t(fem) || (!B.eq(lab,"medios")))){u=B.mul(8,m);
s=B.add(s,B.add(G.F(("M270 320 C280 "+B.s((320-u))+" 292 "+B.s(((320-u)+1))+" 300 "+B.s(((320-u)+5))+" C308 "+B.s(((320-u)+1))+" 320 "+B.s((320-u))+" 330 320 C314 "+B.s((320+B.mul(6,m)))+" 286 "+B.s((320+B.mul(6,m)))+" 270 320Z"),cor),G.F(("M284 342 C292 "+B.s((342-B.mul(5,m)))+" 308 "+B.s((342-B.mul(5,m)))+" 316 342 C308 "+B.s((342+B.mul(7,m)))+" 292 "+B.s((342+B.mul(7,m)))+" 284 342Z"),cor)));
}
return s;
}
if((B.eq(k,"riso"))){s=B.add(B.add(G.P("M262 318 C282 326 318 326 338 318 C330 362 270 362 262 318Z","#6E2A20",3.5),G.F("M269 323 C285 328 315 328 331 323 L326 333 C308 337 292 337 274 333Z","#FFF6EA")),G.F("M282 347 C292 340 308 340 318 347 C308 354 292 354 282 347Z","#C4625A"));
if(B.t(fem)){s=B.add(s,G.F("M262 318 C276 310 292 310 300 314 C308 310 324 310 338 318 C318 326 282 326 262 318Z",cor));
}
return (B.add(g,s)+"</g>");
}
if((B.eq(k,"surpresa"))){return (B.add(B.add(g,G.E(300,332,15,17,cor,3)),G.E(300,332,8,10,"#5E1F1C"))+"</g>");
}
ys=((!B.eq(k,"serio"))?326:330);
fim=B.at(({["serena"]:[276,324],["sorriso"]:[266,318],["serio"]:[278,330]}),k);
;[x0,y0]=B.it(fim);
x1=(600-x0);
baixo=B.at(({["serena"]:(ys+12),["sorriso"]:(ys+24),["serio"]:330}),k);
meio=B.at(({["serena"]:(ys+4),["sorriso"]:(ys+10),["serio"]:330}),k);
s=G.F(("M"+B.s(x0)+" "+B.s(y0)+" C"+B.s((x0+14))+" "+B.s((meio-B.mul(9,m)))+" 292 "+B.s((meio-B.mul(10,m)))+" 300 "+B.s((meio-B.mul(6,m)))+" C308 "+B.s((meio-B.mul(10,m)))+" "+B.s((x1-14))+" "+B.s((meio-B.mul(9,m)))+" "+B.s(x1)+" "+B.s(y0)+" C"+B.s((x1-16))+" "+B.s((meio+4))+" "+B.s((x0+16))+" "+B.s((meio+4))+" "+B.s(x0)+" "+B.s(y0)+"Z"),cor);
s=B.add(s,G.F(("M"+B.s((x0+6))+" "+B.s((y0+2))+" C"+B.s((x0+18))+" "+B.s((meio+4))+" "+B.s((x1-18))+" "+B.s((meio+4))+" "+B.s((x1-6))+" "+B.s((y0+2))+" C"+B.s((x1-14))+" "+B.s(B.add(meio,B.mul(13,m)))+" "+B.s((x0+14))+" "+B.s(B.add(meio,B.mul(13,m)))+" "+B.s((x0+6))+" "+B.s((y0+2))+"Z"),G._tom(cor,0.18)));
s=B.add(s,G.T(("M"+B.s(x0)+" "+B.s(y0)+" C"+B.s((x0+16))+" "+B.s((meio+4))+" "+B.s((x1-16))+" "+B.s((meio+4))+" "+B.s(x1)+" "+B.s(y0)),"#5E241E",3.5));
if((B.eq(k,"sorriso"))){s=B.add(s,G.T(("M"+B.s((x0-4))+" "+B.s((y0-5))+" q-1 6 5 9 M"+B.s((x1+4))+" "+B.s((y0-5))+" q1 6-5 9"),pk["s"],3));
}
return (B.add(g,s)+"</g>");
}),["k", "lab", "pk", "fem", "barbudo"]);
G.MARCAS=({[""]:"Lisa",["corada"]:"Corada",["sardas"]:"Sardas",["pinta"]:"Pinta",["covinhas"]:"Covinhas",["experiente"]:"Experiente"});
G.marcas=B.def((function(k,pk){var s,x,y;s="";
if((B.eq(k,"corada"))){s=B.add(s,B.add(G.E(236,288,24,14,pk["rubor"],0,0.3),G.E(364,288,24,14,pk["rubor"],0,0.3)));
}
if((B.eq(k,"sardas"))){for([x,y] of B.it([[240,274],[252,281],[236,286],[360,274],[348,281],[364,286],[292,268],[308,268]])){s=B.add(s,G.E(x,y,2.4,2.4,pk["s"]));
}
}
if((B.eq(k,"pinta"))){s=B.add(s,G.E(346,308,4,4,"#3A1C0E"));
}
if((B.eq(k,"covinhas"))){s=B.add(s,G.T("M248 318 q-8 11 0 22 M352 318 q8 11 0 22",pk["s"],3.5));
}
if((B.eq(k,"experiente"))){s=B.add(s,G.T("M262 158 q38-11 76 0 M272 174 q28-7 56 0 M222 244 l-11-4 M222 253 l-11 3 M378 244 l11-4 M378 253 l11 3 M262 298 q-14 14-13 32 M338 298 q14 14 13 32",pk["s"],3,0.8));
}
return s;
}),["k", "pk"]);
G.BARBA=({["sem"]:"Sem barba",["rala"]:"Por fazer",["bigode"]:"Bigode",["curta"]:"Curta",["cheia"]:"Cheia",["longa"]:"Longa",...G.mais.BARBA_NOVA});
G.barba=B.def((function(k,cab,f){var a,b,big,c,cl,d,g,i,q,s,sx,x,y;;[c,cl]=B.it(B.at(G.CAB,cab));
sx=f["sx"];
q=f["queixo"];
big=G.P("M300 308 C282 298 255 305 244 332 C262 324 280 336 300 326 C320 336 338 324 356 332 C345 305 318 298 300 308Z",c,3.5);
g=("<g transform=\"translate(300 390) scale("+B.s(sx)+" 1) translate(-300 -390) translate(0 "+B.s(B.mul((q-390),0.6))+")\">");
if((B.eq(k,"sem"))){return ["",""];
}
if((B.in_(k,G.mais.BARBA_NOVA))){;[a,b]=B.it(G.mais.barba_nova(k,c,cl,big));
return [(B.t(a)?(B.add(g,a)+"</g>"):""),b];
}
if((B.eq(k,"bigode"))){return ["",big];
}
if((B.eq(k,"rala"))){s=G.F("M210 262 C214 340 250 392 300 394 C350 392 386 340 390 262 C378 306 362 316 344 312 C330 300 312 302 300 306 C288 302 270 300 256 312 C238 316 222 306 210 262Z",c,0.28);
for([i,[x,y]] of B.it(B.enumerate([[222,310],[232,330],[244,348],[258,362],[274,372],[292,378],[308,378],[326,372],[342,362],[356,348],[368,330],[378,310],[250,328],[350,328],[270,352],[330,352],[300,362],[286,360],[314,360]]))){s=B.add(s,G.E(x,y,2,2,c,0,0.6));
}
return [(B.add(g,s)+"</g>"),""];
}
if((B.eq(k,"curta"))){s=G.P("M209 252 C210 340 248 404 300 406 C352 404 390 340 391 252 C380 302 362 318 344 314 C330 298 312 300 300 306 C288 300 270 298 256 314 C238 318 220 302 209 252Z",c,4.5);
s=B.add(s,G.T("M240 362 q10 14 26 20 M360 362 q-10 14-26 20 M294 384 v10",cl,4));
return [(B.add(g,s)+"</g>"),big];
}
if((B.eq(k,"cheia"))){s=G.P("M205 245 C200 330 215 390 250 420 C262 440 285 436 300 448 C315 436 338 440 350 420 C385 390 400 330 395 245 C385 295 365 312 345 310 C330 292 312 298 300 304 C288 298 270 292 255 310 C235 312 215 295 205 245Z",c,4.5);
for(d of B.it(["M228 340 C235 375 250 395 265 405","M372 340 C365 375 350 395 335 405","M285 390 C288 410 296 422 300 428","M250 330 C255 355 265 370 275 378","M350 330 C345 355 335 370 325 378"])){s=B.add(s,G.T(d,cl,5));
}
return [(B.add(g,s)+"</g>"),big];
}
s=G.P("M205 245 C198 330 206 392 226 420 C236 476 268 510 300 532 C332 510 364 476 374 420 C394 392 402 330 395 245 C385 295 365 312 345 310 C330 292 312 298 300 304 C288 298 270 292 255 310 C235 312 215 295 205 245Z",c,4.5);
for(d of B.it(["M228 340 C232 390 246 420 262 440","M372 340 C368 390 354 420 338 440","M300 390 C302 440 298 480 300 510","M262 392 C264 430 276 466 284 486","M338 392 C336 430 324 466 316 486"])){s=B.add(s,G.T(d,cl,5));
}
return [(B.add(g,s)+"</g>"),big];
}),["k", "cab", "f"]);
G.LABIOS=G.v3.LABIOS;
G.CABELOS_F=({...G.mais.CAB_F_NOVOS,["careca"]:"Sem cabelo",["longo"]:"Liso longo",["ondas"]:"Ondulado",["cacheado"]:"Cacheado",["franja"]:"Franja",["rabo"]:"Rabo de cavalo",["black"]:"Black power",["trancinhas"]:"Trancinhas",["tranca"]:"Trança",["coque"]:"Coque",["chanel"]:"Curto"});
G.CABELOS_M=({...G.mais.CAB_M_NOVOS,["careca"]:"Careca",["calvo"]:"Calvo",["curto"]:"Curto",["topete"]:"Topete",["medio"]:"Médio",["ondulado"]:"Ondulado",["longo"]:"Comprido",["cacheado"]:"Cacheado",["black"]:"Black power",["trancinhas"]:"Trancinhas"});
G._bolas=B.def((function(d_fora,bojo,pts){var d,dx,dy,n,nx,ny,x0,x1,y0,y1;d=("M"+B.s(pts[0][0])+" "+B.s(pts[0][1]));
for([[x0,y0],[x1,y1]] of B.it(B.zip(pts,B.sl(pts,1,null,null)))){;[dx,dy]=B.it([(x1-x0),(y1-y0)]);
n=G.math.hypot(dx,dy);
;[nx,ny]=B.it([B.mul((dy/n),bojo),B.mul(((-dx)/n),bojo)]);
d=(d+(" C"+B.f(B.add(x0,nx),".1f")+" "+B.f(B.add(y0,ny),".1f")+" "+B.f(B.add(x1,nx),".1f")+" "+B.f(B.add(y1,ny),".1f")+" "+B.s(x1)+" "+B.s(y1)));
}
return d;
}),["d_fora", "bojo", "pts"]);
G._caracois=B.def((function(lista,cl){var r,s,x,y;s="";
for([x,y,r] of B.it(lista)){s=B.add(s,G.T(("M"+B.s((x-r))+" "+B.s((y+3))+" C"+B.s((x-r))+" "+B.s((y-r))+" "+B.s(B.add(x,r))+" "+B.s((y-r))+" "+B.s(B.add(x,B.mul(r,0.8)))+" "+B.s((y+2))+" C"+B.s(B.add(x,B.mul(r,0.6)))+" "+B.s(B.add(y,B.mul(r,0.7)))+" "+B.s((x-B.mul(r,0.2)))+" "+B.s(B.add(y,B.mul(r,0.6)))+" "+B.s((x-B.mul(r,0.1)))+" "+B.s(y)),cl,4.5));
}
return s;
}),["lista", "cl"]);
G.CALOTA="M197 250 C182 138 228 80 300 80 C372 80 418 138 403 250 C396 204 384 176 356 152 C338 176 290 190 246 182 C270 172 290 156 300 136 C272 160 232 176 214 194 C204 208 200 228 197 250Z";
G.calota=B.def((function(c,cl,d=G.CALOTA,riscos=["M236 112 C268 92 330 90 366 116 M226 150 C250 140 276 126 292 106"]){return B.add(G.P(d,c,4.5),B.M.join("",(()=>{const __r=[];for(const r of B.it(riscos)){__r.push(G.T(r,cl,5));}return __r;})()));
}),["c", "cl", "d", "riscos"]);
G.CURTO="M202 236 C186 130 232 82 300 82 C368 82 414 130 398 236 C392 206 388 186 376 170 C344 182 270 182 228 160 C214 178 208 204 202 236Z";
G.tranca=B.def((function(c,cl){return G.v3.tranca(c,cl);
}),["c", "cl"]);
G.cabelo=B.def((function(k,cor,sexo){var atras,c,cl,d,f,fem,fim,fora,franja,novo,pts,t,v,x,x0,x1,xs,y;;[c,cl]=B.it(B.at(G.CAB,cor));
fem=(B.eq(sexo,"f"));
novo=G.mais.cabelo_novo(k,c,cl,G.tranca);
if(B.t(novo)){return novo;
}
if((B.eq(k,"careca"))){return ["",G.E(264,142,26,11,"#fff",0,0.3)];
}
if((B.eq(k,"longo"))){atras=(B.t(fem)?G.P("M300 70 C200 68 172 150 176 236 C178 330 168 420 156 500 C192 524 240 512 260 490 L340 490 C360 512 408 524 444 500 C432 420 422 330 424 236 C428 150 400 68 300 70Z",c,5):G.P("M300 72 C212 72 182 140 184 224 C186 300 178 360 164 404 C190 424 232 418 252 394 L348 394 C368 418 410 424 436 404 C422 360 414 300 416 224 C418 140 388 72 300 72Z",c,5));
atras=B.add(atras,G.T((B.t(fem)?"M194 260 C196 320 190 380 182 440 M406 260 C404 320 410 380 418 440":"M194 250 C196 300 192 340 184 376 M406 250 C404 300 408 340 416 376"),cl,6));
return [atras,G.calota(c,cl,"M199 280 C180 140 226 80 300 80 C374 80 420 140 401 280 C394 220 392 190 372 168 C346 146 316 134 300 110 C284 134 254 146 228 168 C208 190 206 220 199 280Z",["M232 128 C254 112 276 104 292 98 M368 128 C346 112 324 104 308 98"])];
}
if((B.eq(k,"ondas"))){atras=G.P("M300 70 C204 68 166 150 176 226 C156 260 186 290 164 322 C142 356 184 374 162 408 C150 440 172 462 158 484 C192 520 240 500 258 468 L342 468 C360 500 408 520 442 484 C428 462 450 440 438 408 C416 374 458 356 436 322 C414 290 444 260 424 226 C434 150 396 68 300 70Z",c,5);
atras=B.add(atras,G.T("M192 240 C176 270 204 300 184 334 C170 364 200 384 184 420 M408 240 C424 270 396 300 416 334 C430 364 400 384 416 420",cl,6));
return [atras,G.calota(c,cl)];
}
if((B.eq(k,"tranca"))){atras=G.P("M300 70 C200 68 166 150 172 236 C176 300 150 336 160 392 C168 440 148 474 170 504 C198 530 240 500 252 450 L348 450 C360 500 402 530 430 504 C452 474 432 440 440 392 C450 336 424 300 428 236 C434 150 400 68 300 70Z",c,5);
for(d of B.it(["M184 260 C190 330 162 380 184 440","M416 260 C410 330 438 380 416 440","M208 380 C200 420 214 450 196 490","M392 380 C400 420 386 450 404 490"])){atras=B.add(atras,G.T(d,cl,6));
}
return [atras,B.add(G.calota(c,cl),G.tranca(c,cl))];
}
if((B.eq(k,"franja"))){atras=G.P("M300 72 C206 72 178 150 180 236 C182 320 176 390 168 440 C196 462 236 454 256 434 L344 434 C364 454 404 462 432 440 C424 390 418 320 420 236 C422 150 394 72 300 72Z",c,5);
return [atras,G.calota(c,cl,"M199 270 C182 138 228 80 300 80 C372 80 418 138 401 270 C394 228 390 200 386 180 C356 190 332 184 320 176 C308 188 290 190 276 180 C256 190 232 188 216 180 C210 204 206 232 199 270Z",["M250 118 q-10 24-18 46 M304 108 v54 M356 120 q10 22 16 44"])];
}
if((B.eq(k,"chanel"))){atras=G.P("M300 72 C204 72 176 148 180 232 C182 280 180 320 164 348 C190 374 236 372 256 344 L344 344 C364 372 410 374 436 348 C420 320 418 280 420 232 C424 148 396 72 300 72Z",c,5);
return [atras,G.calota(c,cl)];
}
if((B.eq(k,"rabo"))){atras=B.add(G.P("M370 96 C440 92 464 160 456 240 C450 300 462 340 486 362 C452 392 408 378 398 330 C386 270 412 210 376 160Z",c,5),G.T("M416 130 C446 170 436 250 440 300 C442 330 452 346 464 354",cl,6));
f=G.calota(c,cl,"M202 236 C186 130 232 82 300 82 C368 82 414 130 398 236 C392 190 374 156 342 140 C300 168 248 180 222 176 C210 190 206 212 202 236Z",["M240 126 C280 100 340 98 378 126 M232 154 C272 146 312 128 340 108"]);
return [atras,B.add(f,G.P("M366 98 C380 90 394 102 390 116 C380 124 366 116 366 98Z","#D9A93C",3.5))];
}
if((B.eq(k,"coque"))){atras=B.add(G.E(300,74,44,40,c,5),G.T("M272 68 q28-28 56 0 M284 82 q18-16 34 0",cl,5));
return [atras,B.add(G.calota(c,cl,G.CURTO,["M250 132 C268 108 288 98 300 94 M350 132 C332 108 312 98 300 94"]),G.T("M268 92 q32 16 64 0","#D9A93C",8))];
}
if((B.eq(k,"black"))){pts=[[196,292],[164,262],[150,214],[158,164],[186,116],[228,82],[280,62],[336,66],[386,92],[424,132],[444,184],[442,236],[428,272],[404,292]];
d=(G._bolas(null,17,pts)+" C390 270 380 240 376 218 Z");
atras=B.add(G.P((G._bolas(null,17,pts)+" Z"),c,5),G._caracois([[180,200,12],[184,254,11],[196,148,12],[404,150,12],[422,200,11],[414,254,11],[232,108,11],[368,108,11]],cl));
f=B.add(G.P("M208 246 C194 130 236 84 300 84 C364 84 406 130 392 246 C390 212 382 188 370 174 C346 160 326 172 300 164 C274 172 254 160 230 174 C218 188 210 212 208 246Z",c,4),G._caracois([[236,130,12],[274,112,12],[318,110,12],[360,130,12],[300,140,10]],cl));
return [atras,f];
}
if((B.eq(k,"cacheado"))){fora=[[204,268],[184,238],[180,200],[188,164],[204,132],[232,104],[266,86],[304,80],[342,88],[374,108],[398,136],[414,170],[420,206],[414,242],[396,268]];
franja=[[396,268],[384,212],[366,178],[336,168],[306,178],[274,166],[246,180],[222,178],[214,214],[204,268]];
d=(B.add(G._bolas(null,19,fora),B.sl(G._bolas(null,13,franja),B.len(("M"+B.s(franja[0][0])+" "+B.s(franja[0][1]))),null,null))+"Z");
f=B.add(G.P(d,c,4.5),G._caracois([[214,160,13],[246,128,15],[288,112,14],[330,116,15],[366,140,13],[392,184,12],[202,208,12],[262,150,11],[316,146,12],[356,162,9],[228,148,9],[398,230,9],[200,242,9]],cl));
atras="";
if(B.t(fem)){v=[[232,440],[192,436],[166,402],[174,362],[154,324],[172,284],[158,240],[174,196],[184,150],[216,104],[262,76],[312,70],[362,86],[400,122],[420,170],[440,214],[428,258],[446,300],[428,342],[440,386],[414,424],[368,440]];
atras=B.add(G.P((G._bolas(null,16,v)+" Z"),c,5),G._caracois([[184,300,13],[196,356,13],[196,408,11],[416,300,13],[404,356,13],[404,408,11],[182,240,11],[418,240,11]],cl));
}
return [atras,f];
}
if((B.eq(k,"trancinhas"))){atras="";
xs=[[186,196],[202,214],[398,386],[414,404]];
fim=(B.t(fem)?470:330);
for([x0,x1] of B.it(xs)){y=190;
while(((y<fim))){t=((y-190)/(fim-190));
x=B.add(B.add(x0,B.mul((x1-x0),0)),B.mul((((x0<300))?(-8):8),t));
atras=B.add(atras,B.add(G.E(x,y,11,14,c,3.5),G.T(("M"+B.s((x-6))+" "+B.s((y-4))+" l6 7 l6-7"),cl,3)));
y=(y+20);
}
atras=B.add(atras,G.E(x,y,8,7,"#D9A93C",3));
}
f=G.P(G.CURTO,c,4.5);
for(d of B.it(["M222 190 C224 140 252 104 284 90","M254 176 C254 134 270 106 298 88","M296 174 L306 86","M338 176 C340 132 330 106 314 90","M372 176 C374 140 356 108 330 92"])){f=B.add(f,B.add(G.T(d,G.L,3),G.T(d,cl,5,0.7)));
}
return [atras,f];
}
if((B.eq(k,"calvo"))){f=B.add(G.P("M206 270 C190 230 192 180 214 154 C216 180 216 200 228 208 C214 214 212 244 206 270Z",c,4),G.P("M394 270 C410 230 408 180 386 154 C384 180 384 200 372 208 C386 214 388 244 394 270Z",c,4));
return ["",B.add(f,G.E(266,140,28,11,"#fff",0,0.3))];
}
if((B.eq(k,"curto"))){return ["",G.calota(c,cl,G.CURTO,["M240 130 C270 104 320 98 360 120 M230 156 C250 146 262 136 272 126"])];
}
if((B.eq(k,"topete"))){d="M202 236 C188 150 210 100 252 90 C262 44 352 38 384 84 C412 118 414 160 398 236 C392 204 388 184 376 168 C340 160 300 156 262 176 C244 182 230 182 226 174 C212 188 208 208 202 236Z";
return ["",G.calota(c,cl,d,["M256 130 C276 82 332 70 368 98 M278 150 C300 122 340 112 374 128"])];
}
if((B.eq(k,"medio"))){atras=G.P("M300 74 C206 74 174 146 180 224 C182 268 176 296 162 318 C190 342 228 340 250 316 L350 316 C372 340 410 342 438 318 C424 296 418 268 420 224 C426 146 394 74 300 74Z",c,5);
f=G.calota(c,cl,"M198 290 C180 140 226 80 300 80 C374 80 420 140 402 290 C390 260 392 208 372 176 C348 150 316 144 300 114 C284 144 252 150 228 176 C208 208 210 260 198 290Z",["M232 132 C254 116 276 108 292 100 M368 132 C346 116 324 108 308 100"]);
return [atras,f];
}
d="M201 256 C184 140 224 82 300 80 C376 78 418 138 399 256 C394 220 392 196 380 174 C376 150 362 140 348 134 C330 168 272 170 246 162 C236 174 222 180 216 190 C208 208 204 230 201 256Z";
return ["",G.calota(c,cl,d,["M232 138 C252 104 292 96 320 108 C338 116 358 108 372 122 M262 150 C290 150 312 140 322 124"])];
}),["k", "cor", "sexo"]);
G.CABECA=({["nada"]:"Nada",["pano"]:"Pano de pastor",["manto"]:"Manto na cabeça",["veu"]:"Véu",["lenco"]:"Lenço",["turbante"]:"Turbante",["coroa"]:"Coroa",["mitra"]:"Mitra",["faixa"]:"Faixa",["tiara"]:"Tiara",["flor"]:"Flor",["louros"]:"Ramos",["penacho"]:"Penacho"});
G.COBRE=new Set(["pano","manto","veu"]);
G.cabeca_atras=B.def((function(k,cor){var _,c,fim,r,s;;[c,s,_]=B.it(B.at(G.PANO,cor));
if((B.eq(k,"capuz"))){r=G.P("M300 42 C196 46 164 140 168 236 C170 320 160 372 128 424 C180 456 420 456 472 424 C440 372 430 320 432 236 C436 140 404 46 300 42Z",s,5);
r=B.add(r,G.P("M142 414 C190 432 232 420 300 424 C368 420 410 432 458 414 C470 448 470 468 458 484 C404 470 368 508 300 508 C232 508 196 470 142 484 C130 468 130 448 142 414Z",s,6));
return B.add(B.add(B.add(r,G.T("M150 470 C210 458 240 500 300 500 C360 500 390 458 450 470",G.L,5)),G.T("M168 450 C206 446 240 486 300 488 C360 486 394 446 432 450",c,8)),G.T("M190 434 q30 30 60 40 M410 434 q-30 30 -60 40",c,5));
}
if((B.eq(k,"pano"))){r=G.P("M300 62 C195 62 158 150 156 240 C154 330 128 380 112 430 C160 450 215 440 232 400 L370 400 C388 440 440 450 490 430 C472 380 446 330 444 240 C442 150 405 62 300 62Z","#F3ECDD",5);
r=B.add(r,G.F("M180 170 C165 260 168 340 130 428 C170 440 205 430 222 395 C195 330 190 250 200 180Z","#CFC3A8"));
return B.add(r,G.F("M420 170 C436 260 432 340 470 426 C430 440 395 430 378 395 C405 330 410 250 400 180Z","#CFC3A8"));
}
if((B.in_(k,["manto","veu"]))){fim=((B.eq(k,"manto"))?470:540);
r=G.P(("M300 62 C196 62 164 148 164 236 C164 340 146 420 126 "+B.s(fim)+" C170 "+B.s((fim+22))+" 222 "+B.s((fim+4))+" 240 "+B.s((fim-46))+" L360 "+B.s((fim-46))+" C378 "+B.s((fim+4))+" 430 "+B.s((fim+22))+" 474 "+B.s(fim)+" C454 420 436 340 436 236 C436 148 404 62 300 62Z"),c,5);
return B.add(B.add(r,G.F(("M184 190 C178 300 170 400 142 "+B.s((fim-6))+" C178 "+B.s((fim+6))+" 208 "+B.s((fim-4))+" 224 "+B.s((fim-36))+" C206 340 200 260 204 190Z"),s)),G.F(("M416 190 C422 300 430 400 458 "+B.s((fim-6))+" C422 "+B.s((fim+6))+" 392 "+B.s((fim-4))+" 376 "+B.s((fim-36))+" C394 340 400 260 396 190Z"),s));
}
return "";
}),["k", "cor"]);
G.cabeca_frente=B.def((function(k,cor,cor2){var a,c,d,m,r,s,x,y;;[c,s,d]=B.it(B.at(G.PANO,cor));
if((B.eq(k,"capuz"))){r=G.P("M300 54 C204 56 170 140 176 240 C180 320 170 372 152 420 C170 442 204 440 226 424 C206 370 196 310 198 232 C200 142 238 98 300 98 C362 98 400 142 402 232 C404 310 394 370 374 424 C396 440 430 442 448 420 C430 372 420 320 424 240 C430 140 396 56 300 54Z",c,5);
r=B.add(r,G.T("M214 392 C204 340 204 290 206 232 C208 150 244 108 300 108 C356 108 392 150 394 232 C396 290 396 340 386 392",s,9));
return B.add(B.add(r,G.T("M232 92 C270 68 330 68 368 92",d,6)),G.T("M186 190 C182 260 188 330 178 396 M414 190 C418 260 412 330 422 396",s,6));
}
if((B.eq(k,"pano"))){r=G.P("M194 196 C190 100 240 66 300 66 C360 66 410 100 406 196 C385 140 350 128 300 130 C250 128 215 140 194 196Z","#F8F2E6",5);
r=B.add(r,G.F("M205 165 C222 138 255 128 300 130 C345 128 378 138 395 165 C370 148 340 143 300 144 C260 143 230 148 205 165Z","#000",0.12));
return B.add(B.add(B.add(r,G.T("M197 143 C235 105 365 105 403 143",G.L,19)),G.T("M197 143 C235 105 365 105 403 143","#8B2318",12)),G.T("M205 135 C242 107 358 107 395 135","#D9B25A",3));
}
if((B.in_(k,["manto","veu"]))){r=G.P("M194 214 C184 96 240 66 300 66 C360 66 416 96 406 214 C390 150 354 122 300 122 C246 122 210 150 194 214Z",c,5);
r=B.add(r,G.T("M214 150 C234 104 270 90 300 90 C330 90 366 104 386 150",d,5));
if((B.eq(k,"veu"))){r=B.add(r,G.T("M199 190 C214 142 252 124 300 124 C348 124 386 142 401 190","#E2B654",8));
}
return r;
}
if((B.eq(k,"lenco"))){r=G.P("M198 178 C194 98 240 66 300 66 C360 66 406 98 402 178 C366 130 234 130 198 178Z",c,5);
r=B.add(r,G.P("M390 140 C420 150 436 178 432 204 C416 196 402 190 394 192 C404 214 402 232 392 246 C380 220 378 180 390 140Z",c,4.5));
return B.add(B.add(r,G.T("M214 134 C250 100 350 100 386 134",d,6)),G.E(394,152,11,13,s,4));
}
if((B.eq(k,"turbante"))){r=G.P("M194 172 C172 86 232 46 300 46 C368 46 428 86 406 172 C378 128 222 128 194 172Z",c,5);
r=B.add(r,G.T("M208 130 C250 92 330 74 394 108 M200 150 C262 118 344 108 402 140 M236 70 C290 60 348 74 384 96",G.L,3,0.45));
r=B.add(r,G.T("M222 104 C262 76 320 66 368 76",d,6));
return B.add(B.add(r,G.E(300,122,15,17,"#B3202A",4)),G.E(295,116,4,5,"#F6A6A6"));
}
if((B.eq(k,"coroa"))){r=G.P("M222 122 L210 40 L256 76 L300 26 L344 76 L390 40 L378 122 C340 106 260 106 222 122Z","#E9BC4A",5);
r=B.add(r,G.F("M230 104 C266 92 334 92 370 104 L372 116 C336 104 264 104 228 116Z","#A87A26"));
for([x,y] of B.it([[210,40],[300,26],[390,40]])){r=B.add(r,G.E(x,y,9,9,"#FFE08A",4));
}
return B.add(B.add(B.add(r,G.E(300,82,10,12,"#B3202A",3.5)),G.E(256,94,7,8,"#2468B4",3)),G.E(344,94,7,8,"#2468B4",3));
}
if((B.eq(k,"mitra"))){r=G.P("M212 150 C200 60 246 24 300 24 C354 24 400 60 388 150 C354 118 246 118 212 150Z","#F7F2E4",5);
r=B.add(r,G.T("M224 100 C266 80 334 80 376 100 M240 62 C270 50 330 50 360 62","#C6BA9E",4));
return B.add(r,G.P("M236 124 C270 110 330 110 364 124 L364 142 C330 128 270 128 236 142Z","#E9BC4A",4));
}
if((B.eq(k,"faixa"))){r=G.P("M392 150 C414 176 424 214 422 244 L400 236 C400 206 394 180 384 166Z",c,4);
r=B.add(r,B.add(G.T("M199 176 C236 120 364 120 401 176",G.L,24),G.T("M199 176 C236 120 364 120 401 176",c,17)));
return B.add(r,G.T("M206 166 C244 124 356 124 394 166","#E2B654",3.5));
}
if((B.eq(k,"tiara"))){return B.add(B.add(G.T("M207 160 C240 110 360 110 393 160",G.L,15),G.T("M207 160 C240 110 360 110 393 160","#D9A93C",9)),G.E(300,122,9,9,"#1F6A70",3));
}
if((B.eq(k,"flor"))){r="";
for(a of B.it(B.range(0,360,72))){r=B.add(r,((("<g transform=\"rotate("+B.s(a)+" 382 150)\">")+G.E(382,129,13,21,"#F2879B",3.5))+"</g>"));
}
return B.add(r,G.E(382,150,11,11,"#FFD34E",3.5));
}
if((B.eq(k,"elmo"))){r=B.add(G.P("M262 96 C262 36 338 36 338 96 L322 100 C318 66 282 66 278 100Z","#B3261E",4.5),G.T("M278 74 l-6-18 M300 66 v-22 M322 74 l6-18","#7A1410",4));
r=B.add(r,B.add(G.P("M192 186 C188 100 240 74 300 74 C360 74 412 100 408 186 C372 150 228 150 192 186Z","#C3CBD4",5),G.P("M194 178 C230 138 370 138 406 178 L406 196 C370 160 230 160 194 196Z","#E9BC4A",4)));
for([x,m] of B.it([[196,1],[404,(-1)]])){r=B.add(r,B.add(G.P(("M"+B.s((x-B.mul(6,m)))+" 186 C"+B.s((x-B.mul(4,m)))+" 240 "+B.s(B.add(x,B.mul(4,m)))+" 290 "+B.s(B.add(x,B.mul(22,m)))+" 312 C"+B.s(B.add(x,B.mul(30,m)))+" 290 "+B.s(B.add(x,B.mul(22,m)))+" 250 "+B.s(B.add(x,B.mul(20,m)))+" 184Z"),"#C3CBD4",4.5),G.E(B.add(x,B.mul(10,m)),200,6,6,"#E9BC4A",3)));
}
return r;
}
if((B.in_(k,["louros","penacho"]))){r="";
if((B.eq(k,"louros"))){r=B.add(r,G.T("M208 162 C236 90 364 90 392 162","#5E7A2A",8));
for([x,y,a] of B.it([[212,148,(-62)],[230,124,(-44)],[256,108,(-24)],[282,100,(-8)],[318,100,8],[344,108,24],[370,124,44],[388,148,62]])){r=B.add(r,(B.add((("<g transform=\"rotate("+B.s(a)+" "+B.s(x)+" "+B.s(y)+")\">")+G.E(x,y,20,10,"#8DB544",3.5)),G.T(("M"+B.s((x-12))+" "+B.s(y)+" h22"),"#5E7A2A",2.5))+"</g>"));
}
return r;
}
for(a of B.it([(-40),(-24),(-8),8,24,40])){r=B.add(r,(B.add((("<g transform=\"rotate("+B.s(a)+" 300 210)\">")+G.P("M288 110 L285 40 Q300 20 315 40 L312 110Z",(((B.abs(a)>20))?"#B3362A":"#E07B24"),4)),G.T("M300 44 V100",G.L,2.5,0.45))+"</g>"));
}
r=B.add(r,G.P("M198 168 C204 92 396 92 402 168 C366 126 234 126 198 168Z","#E9BC4A",5));
return B.add(r,G.E(300,126,11,11,"#2468B4",3.5));
}
return "";
}),["k", "cor", "cor2"]);
G.pe_pastor=B.def((function(cx,lado,pk){var g,rx,ry,s,x;g=("<g transform=\"translate("+B.s(cx)+" 1040) scale("+B.s(lado)+" 1)\">");
s=B.add(g,G.E(2,52,66,11,"#000",0,0.18));
s=B.add(s,G.P("M-30 -20 C-32 5 -46 18 -48 34 C-48 46 -30 50 0 50 C34 50 52 46 50 30 C46 14 32 4 30 -20Z",pk["b"],4));
for([x,rx,ry] of B.it([[(-38),9,10],[(-23),9.5,11],[(-7),10,12],[10,11,13],[33,15,16]])){s=B.add(s,B.add(G.E(x,42,rx,ry,pk["b"],3.5),G.E(x,46,B.mul(rx,0.45),B.mul(ry,0.3),pk["l"])));
}
s=B.add(s,G.P("M-52 46 C-30 62 35 64 54 44 L54 54 C35 72 -30 70 -52 56Z","#5A3118",4));
return (B.add(B.add(B.add(s,G.T("M-40 24 C-12 14 18 14 42 24","#6B3A1E",11)),G.T("M18 36 L4 18 L-6 -16","#6B3A1E",8)),G.T("M-30 -8 C-8 2 12 2 30 -8","#6B3A1E",9))+"</g>");
}),["cx", "lado", "pk"]);
G.pe=B.def((function(cx,lado,pk){var b,l,rx,ry,s,x;;[b,l]=B.it([pk["b"],pk["l"]]);
s=(("<g transform=\"translate("+B.s(cx)+" 1040) scale("+B.s(lado)+" 1)\">")+G.E(2,52,62,11,"#000",0,0.18));
s=B.add(s,G.P("M-20 -40 C-22 0 -44 18 -46 34 C-46 46 -30 50 0 50 C34 50 50 46 48 30 C44 14 22 4 22 -40Z",b,4));
for([x,rx,ry] of B.it([[(-36),9,10],[(-22),9.5,11],[(-7),10,12],[10,11,13],[31,14,15]])){s=B.add(s,B.add(G.E(x,42,rx,ry,b,3.5),G.E(x,46,B.mul(rx,0.45),B.mul(ry,0.3),l)));
}
s=B.add(s,G.P("M-50 46 C-30 62 35 64 52 44 L52 54 C34 72 -30 70 -50 56Z","#5A3118",4));
return (B.add(B.add(B.add(s,G.T("M-38 24 C-12 14 16 14 40 24","#6B3A1E",11)),G.T("M17 36 L3 18 L-6 -14","#6B3A1E",8)),G.T("M-19 -12 C-6 -3 8 -3 21 -12","#6B3A1E",9))+"</g>");
}),["cx", "lado", "pk"]);
G.ROUPAS=({...G.mais.BIBLICAS_NOVAS,...G.mais.ATUAIS,["simples"]:"Simples",["hebreu"]:"Hebreia",["manto"]:"Manto",["listrada"]:"Listrada",["vestido"]:"Vestido",["pastor"]:"De pastor",["real"]:"Real",["sacerdote"]:"Sacerdote",["linho"]:"Linho",["grego"]:"Grega",["armadura"]:"Armadura",["social"]:"Terno"});
G.roupas_de=B.def((function(sexo){var nao;nao=((B.eq(sexo,"f"))?["sacerdote","terno_classico"]:["vestido","nupcial","blazer","blusa_saia","vestido_midi","vestido_social"]);
return (()=>{const __r=[];for(const k of B.it(G.ROUPAS)){if(!((!B.in_(k,nao))))continue;__r.push(k);}return __r;})();
}),["sexo"]);
G.TUNICA_M="M222 424 C240 470 270 495 300 498 C330 495 360 470 378 424 C398 560 408 850 420 1030 C380 1050 330 1042 300 1036 C270 1042 220 1050 180 1030 C192 850 202 560 222 424Z";
G.TUNICA_F="M224 424 C244 452 272 466 300 468 C328 466 356 452 376 424 C392 500 374 580 368 634 C396 740 418 900 432 1030 C390 1054 340 1036 300 1042 C256 1052 210 1056 168 1030 C182 900 204 740 232 634 C226 580 208 500 224 424Z";
G.CINTO_F="M232 622 C270 638 330 638 368 622 L372 660 C330 678 270 678 228 660Z";
G.CINTO_M="M204 628 C260 646 340 646 397 628 L400 672 C340 690 260 690 201 672Z";
G.manto_costas=B.def((function(sexo,cor){var _,c,s;;[c,s,_]=B.it(B.at(G.PANO,cor));
if((B.eq(sexo,"f"))){return B.add(G.P("M224 424 C150 446 128 560 126 700 C124 830 112 930 102 990 C160 1012 440 1012 498 990 C488 930 476 830 474 700 C472 560 450 446 376 424Z",c,5),G.F("M204 452 C154 530 152 720 136 910 L124 986 L196 1000 C190 820 190 560 226 452Z",s));
}
return B.add(G.P("M222 420 C140 455 118 560 116 700 C112 830 100 930 92 990 C150 1012 450 1012 508 990 C500 930 488 830 484 700 C482 560 460 455 378 420Z",c,5),G.F("M200 450 C150 520 142 720 130 900 L115 988 L190 1000 C185 820 185 560 222 450Z",s));
}),["sexo", "cor"]);
G.roupa_curta=B.def((function(pk,cor,capa,corpo="medio"){var _,b,barra,c,cp,cps,db,m,s,sb,x;;[c,sb,db]=B.it(B.at(G.PANO,cor));
;[cp,cps,_]=B.it(B.at(G.PANO,capa));
b=pk["b"];
barra="#E2B654";
s=G.P("M224 424 C168 444 146 540 142 660 C140 760 130 830 120 880 C170 900 430 900 480 880 C470 830 460 760 458 660 C454 540 432 444 376 424Z",cp,5);
s=B.add(s,G.F("M210 450 C170 520 168 700 144 878 L200 890 C196 740 196 560 228 450Z",cps));
if((B.eq(corpo,"medio"))){for([x,m] of B.it([[254,1],[346,(-1)]])){s=B.add(s,G.P(("M"+B.s((x-25))+" 860 C"+B.s((x-28))+" 920 "+B.s((x-18))+" 980 "+B.s((x-20))+" 1040 L"+B.s((x+20))+" 1040 C"+B.s((x+18))+" 980 "+B.s((x+28))+" 920 "+B.s((x+25))+" 860Z"),b,4));
s=B.add(s,G.F(("M"+B.s((x-B.mul(25,m)))+" 870 C"+B.s((x-B.mul(27,m)))+" 920 "+B.s((x-B.mul(18,m)))+" 980 "+B.s((x-B.mul(19,m)))+" 1038 L"+B.s((x-B.mul(7,m)))+" 1038 C"+B.s((x-B.mul(10,m)))+" 980 "+B.s((x-B.mul(14,m)))+" 920 "+B.s((x-B.mul(12,m)))+" 870Z"),pk["s"],0.6));
}
}else{s=B.add(s,G.v3.pernas_nuas(pk,corpo,false,860));
}
s=B.add(s,B.add(G.pe(254,1,pk),G.pe(346,(-1),pk)));
s=B.add(s,G.P("M224 424 C244 456 272 472 300 474 C328 472 356 456 376 424 C390 500 372 580 366 632 C386 720 396 810 408 920 C372 940 336 926 300 932 C264 938 228 942 192 920 C204 810 214 720 234 632 C228 580 210 500 224 424Z",c,5));
s=B.add(s,G.F("M238 660 C222 740 214 830 208 918 L246 928 C242 830 252 740 264 672Z",sb));
s=B.add(s,G.T("M282 680 C276 770 284 850 270 922 M328 680 C340 770 334 850 352 918",db,4.5));
s=B.add(s,G.T("M198 902 C232 922 268 914 300 912 C332 910 368 922 402 902",barra,10));
s=B.add(s,B.add(G.P("M258 430 L300 500 L342 430 C330 450 316 458 300 458 C284 458 270 450 258 430Z","#F1E6CC",4),G.T("M258 434 L300 500 L342 434",barra,8)));
s=B.add(s,B.add(G.P("M232 626 C270 640 330 640 368 626 L371 662 C330 680 270 680 229 662Z","#6B3A1E",4),G.P("M286 632 h28 v36 h-28Z","#D9A93C",4)));
return s;
}),["pk", "cor", "capa", "corpo"]);
G.roupa=B.def((function(k,sexo,pk,cor,cor2,uid,a=null){var b,barra,base,bordas,c,c2,cinto,d,d2,db,dd,fem,g,i,m,r,s,s2,sb,t,tun,x,y;a=B.or(a,()=>({...G.BASE,"sexo":sexo,"cor":cor,"cor2":cor2}));
if((B.in_(k,G.roupas.ATUAIS))){return G.roupas.atual(k,a,pk,G.PANO,uid);
}
if((B.in_(k,G.roupas.BIB))){return G.roupas.biblica(k,a,pk,G.PANO,G.pe);
}
fem=(B.eq(sexo,"f"));
if(((B.eq(k,"pastor")) && !B.t(fem))){return G.roupa_curta(pk,cor,cor2,a["corpo"]);
}
if((B.eq(k,"pescador"))){;[c,sb,db]=B.it(B.at(G.PANO,cor));
b=pk["b"];
r="";
r=B.add(r,G.v3.pernas_nuas(pk,a["corpo"],false,860));
r=B.add(r,B.add(B.add(G.pe(254,1,pk),G.pe(346,(-1),pk)),G.P((B.t(fem)?G.TUNICA_F:"M222 424 C240 470 270 495 300 498 C330 495 360 470 378 424 C398 560 404 760 412 900 C372 920 336 906 300 912 C264 918 228 922 188 900 C196 760 202 560 222 424Z"),c,5)));
r=B.add(r,B.add(G.F("M240 660 C224 740 214 830 208 896 L244 908 C242 830 252 740 264 672Z",sb),G.T("M282 690 C276 770 284 850 270 902 M328 690 C340 770 334 850 352 896",db,4.5)));
r=B.add(r,G.T("M226 428 C242 470 270 494 300 497 C330 494 358 470 376 428",B.at(G.PANO,cor2)[0],12));
r=B.add(r,B.add(B.add(B.add(G.T("M224 640 C270 660 330 660 376 640",G.L,20),G.T("M224 640 C270 660 330 660 376 640","#C9A36A",13)),G.T("M262 654 l-12 92 M278 656 l4 80",G.L,12)),G.T("M262 654 l-12 92 M278 656 l4 80","#C9A36A",7)));
return B.add(r,G.P("M246 424 L300 500 L354 424 L376 436 C366 520 330 560 300 562 C270 560 234 520 224 436Z",B.at(G.PANO,cor2)[0],4.5));
}
if((B.in_(k,["nobre","viajante","nupcial"]))){base=G.roupa(B.at(({["nobre"]:"manto",["viajante"]:"simples",["nupcial"]:"vestido"}),k),sexo,pk,cor,cor2,(B.str(uid)+"b"),a);
if((B.eq(k,"nobre"))){base=B.add(base,B.add(G.P("M266 470 L334 470 L346 1022 C316 1032 284 1032 254 1022Z","#E9BC4A",4.5),G.T("M300 490 V1016",B.at(G.PANO,cor2)[0],14)));
for(y of B.it([560,640,720,800,880,960])){base=B.add(base,G.E(300,y,9,9,"#F7F3EA",3));
}
return B.add(B.add(B.add(base,G.T("M232 452 C262 560 338 560 368 452",G.L,24)),G.T("M232 452 C262 560 338 560 368 452","#E9BC4A",16)),G.E(300,534,18,18,"#2468B4",4));
}
if((B.eq(k,"viajante"))){;[c2,s2,d2]=B.it(B.at(G.PANO,cor2));
base=B.add(base,B.add(G.P("M214 430 C232 420 248 428 256 444 L392 640 C398 662 388 690 372 700 L226 476 C216 462 212 446 214 430Z",c2,5),G.T("M238 448 L378 660 M222 462 L370 680",s2,5)));
base=B.add(base,G.P("M378 660 C396 700 404 760 396 820 C380 830 366 826 356 814 C366 760 364 710 354 672Z",c2,4.5));
return B.add(B.add(B.add(B.add(base,G.T("M356 444 L236 668",G.L,18)),G.T("M356 444 L236 668","#8B5A2B",11)),G.P("M176 660 h70 q10 50 -8 90 q-26 16 -54 0 q-18 -40 -8 -90Z","#A56F38",4.5)),G.P("M176 660 h70 l-6 34 q-28 16 -58 0Z","#8B5A2B",4));
}
for(x of B.it(B.range(196,420,28))){base=B.add(base,G.E(x,1002,8,8,"#FFE08A",3));
}
base=B.add(base,G.T("M230 440 C256 540 344 540 370 440","#E9BC4A",8));
for(i of B.it(B.range(9))){t=(i/8);
x=B.add(B.add(B.mul(Math.pow((1-t),2),230),B.mul(B.mul(B.mul(2,(1-t)),t),300)),B.mul(B.mul(t,t),370));
y=B.add(B.add(B.mul(Math.pow((1-t),2),440),B.mul(B.mul(B.mul(2,(1-t)),t),590)),B.mul(B.mul(t,t),440));
base=B.add(base,G.E(x,(y+12),8,8,"#E9BC4A",3));
}
for(x of B.it([262,300,338])){base=B.add(base,B.add(G.P(("M"+B.s(x)+" 700 l14 20 -14 20 -14 -20Z"),"#E9BC4A",3),G.P(("M"+B.s(x)+" 860 l14 20 -14 20 -14 -20Z"),"#E9BC4A",3)));
}
return base;
}
;[c,sb,db]=B.it(B.at(G.PANO,cor));
;[c2,s2,d2]=B.it(B.at(G.PANO,cor2));
barra=B.M.get(({["hebreu"]:"#C9A04A",["vestido"]:"#E9C35A"}),k,"#E2B654");
tun=(B.t(fem)?G.TUNICA_F:G.TUNICA_M);
s="";
if((B.in_(k,["hebreu","vestido","real"]))){s=B.add(s,G.manto_costas(sexo,cor2));
}
if(B.t(fem)){s=B.add(s,B.add(G.pe(248,1,pk),G.pe(352,(-1),pk)));
}else{s=B.add(s,B.add(G.pe_pastor(240,1,pk),G.pe_pastor(360,(-1),pk)));
}
s=B.add(s,G.P(tun,c,5));
if(B.t(fem)){s=B.add(s,G.F("M236 660 C212 770 196 900 186 1028 L232 1038 C228 890 244 760 262 672Z",sb));
s=B.add(s,G.T("M278 680 C270 800 276 920 262 1032 M326 680 C338 800 332 930 350 1028 M300 700 C304 830 298 940 304 1026",db,4.5));
s=B.add(s,G.T("M174 1010 C214 1032 258 1026 300 1022 C342 1018 384 1032 426 1010",barra,10));
}else{s=B.add(s,G.F("M222 440 C205 650 195 880 190 1028 L232 1036 C228 850 232 650 248 480Z",sb));
s=B.add(s,G.T("M268 690 C255 800 266 920 252 1030 M336 690 C348 820 332 930 350 1032 M300 720 C306 840 296 950 302 1025",db,4.5));
s=B.add(s,G.T("M184 1012 C220 1030 270 1020 300 1018 C330 1020 380 1030 416 1012",barra,9));
}
s=(s+("<clipPath id=\"t"+B.s(uid)+"\"><path d=\""+B.s(tun)+"\"/></clipPath>"));
if((B.eq(k,"listrada"))){g="";
for([i,[a,b]] of B.it(B.enumerate([[240,196],[268,240],[332,360],[360,404]]))){g=B.add(g,B.add(G.T(("M"+B.s(B.add(a,(((a<300))?8:(-8))))+" 440 C"+B.s(a)+" 640 "+B.s((B.add(a,b)/2))+" 850 "+B.s(b)+" 1050"),c2,20),G.T(("M"+B.s(B.add(a,(((a<300))?8:(-8))))+" 440 C"+B.s(a)+" 640 "+B.s((B.add(a,b)/2))+" 850 "+B.s(b)+" 1050"),"#E2B654",5)));
}
s=B.add(s,(("<g clip-path=\"url(#t"+B.s(uid)+")\">"+B.s(g)+"</g>")+G.T(tun,G.L,5)));
}
s=B.add(s,(!B.t(fem)?G.T("M224 428 C242 470 270 494 300 497 C330 494 358 470 376 428",barra,9):G.T("M226 428 C244 454 272 468 300 470 C328 468 356 454 374 428",barra,10)));
cinto=B.def((function(base,fio,cauda=true){var r;if(B.t(fem)){r=B.add(G.P(G.CINTO_F,base,4),G.T("M232 642 C270 658 330 658 368 642",fio,5));
if(B.t(cauda)){r=B.add(r,B.add(G.P("M320 668 C326 712 332 748 342 780 L366 772 C356 740 348 704 344 666Z",base,4),G.T("M340 772 L364 764",fio,6)));
}
}else{r=B.add(G.P(G.CINTO_M,base,4),G.T("M205 650 C260 668 340 668 397 650",fio,5));
if(B.t(cauda)){r=B.add(r,B.add(G.P("M258 672 C250 730 246 770 240 806 L268 810 C274 766 278 720 280 678Z",base,4),G.T("M241 796 L268 800",fio,7)));
}
}
return r;
}),["base", "fio", "cauda"]);
bordas=G.T("M222 424 C200 600 176 860 168 994 M378 424 C400 600 424 860 432 994","#D9B25A",10);
if((B.eq(k,"hebreu"))){s=B.add(s,B.add(cinto("#6B3A1E","#C9A04A"),bordas));
}else{if((B.eq(k,"vestido"))){s=B.add(s,cinto("#D9A93C","#8A2A2A"));
}else{if((B.eq(k,"simples"))){s=B.add(s,cinto("#6B3A1E","#8A5A30",false));
}else{if((B.eq(k,"listrada"))){s=B.add(s,cinto("#6B3A1E",c2));
}else{if((B.eq(k,"manto"))){for([d,dd] of B.it([["M224 426 C176 444 156 520 152 640 C150 780 136 900 126 996 C168 1012 214 1010 238 996 C236 860 244 700 252 560 C250 510 238 460 224 426Z","M196 520 C184 660 180 820 168 980"],["M376 426 C424 444 444 520 448 640 C450 780 464 900 474 996 C432 1012 386 1010 362 996 C364 860 356 700 348 560 C350 510 362 460 376 426Z","M404 520 C416 660 420 820 432 980"]])){s=B.add(s,B.add(G.P(d,c2,5),G.T(dd,s2,9)));
}
s=B.add(s,G.T("M226 432 C240 466 252 510 254 560 C246 700 238 860 240 994 M374 432 C360 466 348 510 346 560 C354 700 362 860 360 994","#E2B654",9));
s=B.add(s,B.add(B.add(B.add(G.T("M242 500 C270 530 330 530 358 500",G.L,13),G.T("M242 500 C270 530 330 530 358 500","#D9A93C",7)),G.E(244,500,14,14,"#E9BC4A",4)),G.E(356,500,14,14,"#E9BC4A",4)));
}else{if((B.eq(k,"real"))){s=B.add(s,B.add(G.P("M272 480 L328 480 L338 1022 C312 1030 288 1030 262 1022Z","#E9BC4A",4),G.T("M300 500 V1016",c,6)));
for(y of B.it([720,800,880,960])){s=B.add(s,G.E(300,y,8,11,"#B3202A",3));
}
s=B.add(s,B.add(cinto("#E9BC4A","#B3202A",false),G.E(300,652,13,13,"#2468B4",4)));
s=B.add(s,G.P("M222 424 C240 500 270 540 300 544 C330 540 360 500 378 424 L412 448 C396 540 352 592 300 598 C248 592 204 540 188 448Z","#F7F3EA",4.5));
for([x,y] of B.it([[204,462],[226,516],[256,554],[300,570],[344,554],[374,516],[396,462]])){s=B.add(s,G.F(("M"+B.s(x)+" "+B.s((y-9))+" C"+B.s((x+6))+" "+B.s(y)+" "+B.s((x+6))+" "+B.s((y+8))+" "+B.s(x)+" "+B.s((y+8))+" C"+B.s((x-6))+" "+B.s((y+8))+" "+B.s((x-6))+" "+B.s(y)+" "+B.s(x)+" "+B.s((y-9))+"Z"),"#2A1A14"));
}
}else{if((B.eq(k,"sacerdote"))){s=B.add(s,B.add(G.P("M236 462 L262 476 L256 1026 L224 1030Z",c2,4),G.P("M364 462 L338 476 L344 1026 L376 1030Z",c2,4)));
s=B.add(s,cinto(c2,"#E2B654",false));
s=B.add(s,B.add(G.T("M262 520 L236 440 M338 520 L364 440","#E2B654",7),G.P("M250 516 h100 v108 c-30 8 -70 8 -100 0Z","#E9BC4A",4.5)));
for([i,g] of B.it(B.enumerate(["#C0392B","#1E9E5A","#2468B4","#7D3C98","#E08E0B","#0E8F7E","#D6453D","#3498DB","#27AE60","#8E44AD","#D4AC0D","#16A085"]))){s=(s+("<rect x=\""+B.s((262+B.mul(B.mod(i,3),28)))+"\" y=\""+B.s((528+B.mul(Math.floor(i/3),23)))+"\" width=\"20\" height=\"16\" rx=\"5\" fill=\""+B.s(g)+"\" stroke=\""+B.s(G.L)+"\" stroke-width=\"2.5\"/>"));
}
for([x,y] of B.it([[196,1022],[232,1032],[268,1026],[300,1022],[332,1026],[368,1032],[404,1022]])){s=B.add(s,G.E(x,y,9,10,"#E9BC4A",3.5));
}
}else{if((B.eq(k,"linho"))){s=B.add(s,B.add(B.add(G.P("M250 646 C280 656 320 656 350 646 L366 930 C326 948 274 948 234 930Z",c2,4.5),G.T("M240 898 C274 914 326 914 360 898","#E2B654",9)),G.T("M278 690 L270 880 M322 690 L330 880",s2,4)));
s=B.add(s,cinto(c2,"#E2B654"));
}else{if((B.eq(k,"grego"))){d="M376 424 C404 450 412 480 400 516 C360 600 280 650 246 690 C228 800 214 920 204 1010 L262 1024 C270 900 300 780 360 710 C380 790 372 920 386 1024 L424 1012 C408 880 382 740 366 640 C380 560 374 480 344 462Z";
s=B.add(s,B.add(B.add(B.add(cinto("#E2B654","#8A2A2A",false),G.P(d,c2,5)),G.T("M384 520 C340 610 270 650 250 720 M352 700 C340 820 330 920 326 1010",s2,6)),G.T("M208 996 C226 1006 244 1012 260 1010 M388 1010 C400 1008 412 1002 422 996","#E2B654",12)));
s=B.add(s,G.E(376,446,17,17,"#E9BC4A",4));
}else{if((B.eq(k,"armadura"))){s=B.add(s,G.P("M224 430 C244 458 272 470 300 472 C328 470 356 458 376 430 L392 500 C372 560 374 610 372 640 C330 668 270 668 228 640 C226 610 228 560 208 500Z","#C3CBD4",5));
s=B.add(s,B.add(G.F("M228 470 L246 482 C244 560 240 610 236 640 L228 636 C230 590 226 540 214 500Z","#8E99A6"),G.T("M250 520 C272 544 290 530 300 514 C310 530 328 544 350 520 M256 580 C280 598 320 598 344 580 M300 520 V640","#6E7987",4)));
for(x of B.it([228,260,292,324,356])){s=B.add(s,B.add(G.P(("M"+B.s(x)+" 648 h28 l6 92 c-12 16 -28 16 -38 0Z"),"#8A2F1E",4),G.E((x+15),718,7,7,"#E9BC4A",3)));
}
s=B.add(s,B.add(cinto("#6B3A1E","#E9BC4A",false),G.E(300,500,19,19,"#E9BC4A",4)));
}else{if((B.eq(k,"social"))){s=B.add(s,G.P("M222 424 C240 470 270 495 300 498 C330 495 360 470 378 424 C398 520 394 640 398 740 C340 756 260 756 202 740 C206 640 202 520 222 424Z",c2,5));
s=B.add(s,B.add(G.P("M250 446 L300 590 L350 446 C330 462 316 468 300 468 C284 468 270 462 250 446Z","#F7F5F0",4),G.P("M290 470 h20 l12 96 -22 30 -22-30Z",c,3.5)));
s=B.add(s,B.add(B.add(B.add(G.T("M248 448 L226 530 L254 540 L300 598 L346 540 L374 530 L352 448",G.L,4.5),G.E(300,646,7,7,"#201410",3)),G.E(300,690,7,7,"#201410",3)),G.T("M230 690 h44 M326 690 h44",s2,5)));
}else{if((B.eq(k,"pastor"))){s=B.add(s,cinto("#6B4423","#C9A04A"));
for(m of B.it(["M224 428 C204 470 206 540 214 600 L212 720 q10 18 22 0 q12 18 22 0 q10 14 20-2 C262 620 262 520 250 446Z","M376 428 C396 470 394 540 386 600 L388 720 q-10 18-22 0 q-12 18-22 0 q-10 14-20-2 C338 620 338 520 350 446Z"])){s=B.add(s,G.P(m,"#EDE3CC",4.5));
}
for([x,y] of B.it([[230,500],[240,570],[232,650],[252,690],[370,500],[360,570],[368,650],[348,690]])){s=B.add(s,G.T(("M"+B.s((x-8))+" "+B.s(y)+" q8-9 16 0"),"#B7A88A",3.5));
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
G.EXTRAS=({["nada"]:"Nada",["capa"]:"Capa",["xale"]:"Xale",["colar"]:"Colar",["perolas"]:"Pérolas",["medalhao"]:"Medalhão",["cinto"]:"Cinto de ouro",["bolsa"]:"Bolsa"});
G.extra_atras=B.def((function(k,cor2){var _,c,s;if((!B.eq(k,"capa"))){return "";
}
;[c,s,_]=B.it(B.at(G.PANO,cor2));
return B.add(B.add(G.P("M230 424 C130 450 96 600 90 740 C86 850 70 940 56 1000 C140 1030 460 1030 544 1000 C530 940 514 850 510 740 C504 600 470 450 370 424Z",c,5),G.F("M180 500 C130 640 130 840 84 996 L160 1008 C170 820 170 620 200 500Z",s)),G.F("M420 500 C470 640 470 840 516 996 L440 1008 C430 820 430 620 400 500Z",s));
}),["k", "cor2"]);
G.extra=B.def((function(k,sexo,cor2){var _,c,i,r,s,t,x,y,yc;;[c,s,_]=B.it(B.at(G.PANO,cor2));
yc=((B.eq(sexo,"f"))?622:628);
if((B.eq(k,"capa"))){return B.add(B.add(B.add(G.T("M236 440 C270 476 330 476 364 440",G.L,13),G.T("M236 440 C270 476 330 476 364 440","#D9A93C",7)),G.E(234,440,14,14,"#E9BC4A",4)),G.E(366,440,14,14,"#E9BC4A",4));
}
if((B.eq(k,"xale"))){r=G.P("M230 420 C250 460 280 478 300 478 C320 478 350 460 370 420 L432 462 C404 530 354 580 300 604 C246 580 196 530 168 462Z","#F1EAD8",5);
r=B.add(r,B.add(G.T("M180 468 C214 522 256 560 300 578 C344 560 386 522 420 468","#2F5FA8",8),G.T("M196 456 C228 500 264 530 300 546 C336 530 372 500 404 456","#2F5FA8",3)));
for([x,y] of B.it([[196,510],[230,552],[264,582],[300,604],[336,582],[370,552],[404,510]])){r=B.add(r,G.T(("M"+B.s(x)+" "+B.s(y)+" v18"),"#C6BA9E",5));
}
return r;
}
if((B.eq(k,"colar"))){return B.add(B.add(B.add(G.T("M244 448 C262 540 338 540 356 448",G.L,13),G.T("M244 448 C262 540 338 540 356 448","#E9BC4A",7)),G.E(300,522,19,19,"#E9BC4A",4)),G.E(300,522,9,9,"#B3202A",3));
}
if((B.eq(k,"perolas"))){r="";
for(i of B.it(B.range(13))){t=(i/12);
x=B.add(B.add(B.mul(Math.pow((1-t),2),240),B.mul(B.mul(B.mul(2,(1-t)),t),300)),B.mul(B.mul(t,t),360));
y=B.add(B.add(B.mul(Math.pow((1-t),2),446),B.mul(B.mul(B.mul(2,(1-t)),t),586)),B.mul(B.mul(t,t),446));
r=B.add(r,B.add(G.E(x,y,8,8,"#F7F3EA",3),G.E((x-2),(y-2),2.4,2.4,"#fff")));
}
return r;
}
if((B.eq(k,"medalhao"))){return B.add(B.add(B.add(G.T("M242 446 L300 538 L358 446",G.L,9),G.T("M242 446 L300 538 L358 446","#8A5A2B",5)),G.E(300,556,28,28,"#E9BC4A",4.5)),G.T("M300 540 v32 M286 550 h28","#6B3A1E",5));
}
if((B.eq(k,"cinto"))){return B.add(B.add(B.add(G.P(((B.eq(sexo,"f"))?G.CINTO_F:G.CINTO_M),"#E9BC4A",4.5),G.T(("M222 "+B.s((yc+20))+" C260 "+B.s((yc+36))+" 340 "+B.s((yc+36))+" 378 "+B.s((yc+20))),"#A87A26",4)),G.E(300,(yc+30),22,22,"#E9BC4A",4.5)),G.E(300,(yc+30),9,9,"#2468B4",3));
}
if((B.eq(k,"bolsa"))){r=B.add(G.T("M352 440 C310 520 262 600 216 668",G.L,22),G.T("M352 440 C310 520 262 600 216 668","#8B5A2B",15));
return B.add(B.add(B.add(r,G.P("M176 664 C192 650 242 656 250 674 C256 716 244 748 214 752 C180 754 164 718 176 664Z","#A56F38",4.5)),G.P("M176 664 C192 650 242 656 250 674 C244 704 222 712 208 710 C188 708 176 692 176 664Z","#8B5A2B",4)),G.E(212,702,7,7,"#D9A93C",3));
}
return "";
}),["k", "sexo", "cor2"]);
G.aceno=B.def((function(pk,c,sombra,punho,esc,g=0,curta=false){var b,d,s,sk;;[b,sk]=B.it([pk["b"],pk["s"]]);
if(B.t(curta)){s=G.engrossar("M62 562 C64 600 72 640 84 668 C92 690 114 692 140 672 C180 640 222 590 246 540 L222 464 C196 486 160 552 128 628 C118 606 110 580 104 552Z",b,B.mul(g,0.6),4);
if((B.eq(curta,"justa"))){s=B.add(B.add(B.add(G.engrossar("M62 562 C64 600 72 640 84 668 C92 690 114 692 140 672 C180 640 222 590 246 540 L222 464 C196 486 160 552 128 628 C118 606 110 580 104 552Z",c,B.mul(g,0.6),4),G.F("M92 678 C130 668 190 620 232 552 C214 618 170 668 118 686Z",B.or(sombra,()=>c))),G.T("M64 573 L106 563",G.L,19)),G.T("M66 572 L104 564",punho,11));
}else{s=B.add(s,G.F("M92 678 C130 668 190 620 232 552 C214 618 170 668 118 686Z",sk,0.6));
s=B.add(s,G.engrossar("M222 462 C202 474 178 508 160 542 L214 604 C228 584 238 562 244 540Z",c,g));
}
}else{s=G.engrossar("M222 462 C180 480 130 560 82 628 C66 658 82 694 116 688 C160 672 210 620 244 540Z",c,g);
if(B.t(sombra)){s=B.add(s,G.F("M92 678 C130 668 190 620 232 552 C214 618 170 668 118 686Z",sombra));
}
s=B.add(s,B.add(G.engrossar("M86 652 C74 622 64 590 62 562 L104 552 C110 584 120 612 134 634Z",b,B.mul(g,0.35),4),G.T("M84 656 L136 634",punho,(11+B.mul(g,0.7)))));
}
g=("<g transform=\"translate(83 560) rotate(-13) scale("+B.s(esc)+")\">");
g=B.add(g,G.P("M-22 6 C-30 -12 -35 -28 -35 -43 C-39 -55 -47 -68 -49 -80 C-52 -93 -36 -98 -31 -86 C-28 -76 -24 -66 -20 -58 C-22 -73 -26 -90 -27 -102 C-29 -117 -11 -119 -9 -105 C-8 -91 -6 -75 -4 -62 C-4 -78 -4 -96 -3 -110 C-2 -126 17 -126 17 -110 C17 -94 15 -77 14 -61 C17 -74 20 -89 24 -99 C29 -113 45 -108 41 -93 C38 -79 34 -63 33 -49 C33 -43 33 -38 35 -34 C41 -42 47 -53 57 -60 C69 -68 79 -55 70 -46 C61 -36 54 -18 41 -7 C34 0 27 3 22 6 Z",b,3.8));
g=B.add(g,G.F("M-33 -42 C-28 -20 -20 -6 -12 4 L-21 4 C-29 -12 -34 -28 -33 -42Z",sk,0.55));
g=B.add(g,B.add(B.add(G.T("M26 -46 C12 -36 8 -20 12 -6",sk,3),G.T("M-27 -46 C-12 -38 6 -38 18 -46",sk,3)),G.T("M-22 -32 C-10 -26 2 -26 10 -30",sk,2.5,0.8)));
for(d of B.it(["M-18 -60 L-19 -56","M-3 -64 L-3 -58","M14 -63 L13 -57"])){g=B.add(g,G.T(d,sk,2.5));
}
g=B.add(g,G.T("M-19 6 L19 6",b,5.5));
return (B.add(s,g)+"</g>");
}),["pk", "c", "sombra", "punho", "esc", "g", "curta"]);
G.espelho=B.def((function(x){return ("<g transform=\"translate(600 0) scale(-1 1)\">"+B.s(x)+"</g>");
}),["x"]);
G.ITENS=({["nada"]:"Mão livre",["cajado"]:"Cajado",["espada"]:"Espada",["pergaminho"]:"Pergaminho",["tabuas"]:"Tábuas",["harpa"]:"Harpa",["lamparina"]:"Lamparina",["shofar"]:"Shofar",["cesta"]:"Cesta de pão",...G.mais.ITENS_NOVOS});
G.POSE=({["cajado"]:"haste",["espada"]:"haste",["pergaminho"]:"abraco",["tabuas"]:"abraco",["harpa"]:"abraco",["lamparina"]:"palma",["shofar"]:"palma",["cesta"]:"palma",["nada"]:"palma",...G.mais.POSE_NOVA});
G.item_cajado=B.def((function(){var cj;cj="M488 1080 L488 190 C488 135 532 118 558 142 C581 165 573 205 545 205";
return B.add(B.add(G.T(cj,G.L,30),G.T(B.M.replace(cj,"1080","1078"),"#8A5A2B",22)),G.T("M482 1060 L482 192 C483 145 523 128 548 144","#C4904F",5));
}),[]);
G.item_espada=B.def((function(){var s;s=B.add(B.add(G.P("M470 510 L472 270 L489 228 L506 270 L508 510Z","#D5DCE3",5),G.F("M489 236 L503 272 L505 506 L489 506Z","#9AA5B1")),G.T("M489 280 V496","#6E7987",4));
s=B.add(s,B.add(G.P("M479 512 h20 v128 h-20Z","#6B3A1E",4),G.T("M480 532 l18 8 M480 620 l18 8","#3A1C0C",4)));
s=B.add(s,B.add(G.P("M438 500 C466 514 512 514 540 500 L542 520 C512 536 466 536 436 520Z","#E9BC4A",5),G.E(489,650,17,17,"#E9BC4A",5)));
return s;
}),[]);
G.haste_braco=B.def((function(pk,c,sombra,dobra,punho,g=0,curta=false){var b,d,n,s,sk,sl,x,y;;[b,sk,sl]=B.it([pk["b"],pk["s"],pk["l"]]);
if(B.t(curta)){s=G.engrossar("M376 462 C416 478 440 530 446 584 C448 604 440 618 428 628 L430 631 L469 658 C458 678 440 692 418 690 C398 688 386 668 382 640 C376 600 368 560 356 528 C358 500 366 478 376 462Z",((B.eq(curta,"justa"))?c:b),B.mul(g,0.6),4);
if((!B.eq(curta,"justa"))){s=B.add(s,G.engrossar("M376 460 C418 472 440 508 446 556 L368 582 C362 560 356 542 350 528 C356 498 366 476 376 460Z",c,g));
}
}else{s=G.engrossar("M376 460 C420 470 444 516 448 570 C450 594 442 612 428 624 L430 629 L470 657 C460 680 442 701 416 702 C388 702 376 676 372 646 C366 608 358 570 350 528 C356 498 366 476 376 460Z",c,g);
s=B.add(s,G.F("M372 646 C376 676 389 700 415 700 C440 699 456 682 466 662 C452 674 436 682 418 680 C396 677 384 660 379 638 C372 604 364 570 353 537 C360 576 367 611 372 646Z",sombra));
s=B.add(s,B.add(G.T("M431 626 C420 636 406 643 390 642",dobra,4.5),G.T("M429 641 C424 652 414 660 403 663",dobra,3.5)));
}
s=B.add(s,G.P("M434 634 C445 616 452 600 455 582 C458 562 468 546 484 542 L512 556 C518 580 512 598 497 610 C485 621 476 640 466 655Z",b,4));
s=B.add(s,G.F("M466 650 C475 634 484 620 497 610 C506 602 511 592 513 582 C505 594 492 602 484 612 C474 624 467 636 461 646Z",sk,0.6));
s=B.add(s,(((curta==true))?G.T("M433 634 L466 656",b,9):G.T("M430 631 L469 658",punho,12)));
g="<g transform=\"translate(489 558) rotate(-7) scale(1.24)\">";
d="M-22 -10 C-32 -9 -38 -17 -34 -25 C-29 -34 -15 -35 -4 -35 C10 -36 23 -31 30 -21 C37 -10 38 12 34 26 C31 39 21 47 8 47 C-1 48 -10 48 -15 45 C-23 45 -26 37 -18 36 C-30 38 -34 24 -22 22 C-36 23 -39 7 -24 6 C-39 7 -38 -10 -22 -10Z";
g=B.add(g,(("<clipPath id=\"mao\"><path d=\""+B.s(d)+"\"/></clipPath>")+G.F(d,b)));
g=(g+"<g clip-path=\"url(#mao)\">");
g=B.add(g,G.F("M31 -18 C39 -2 39 22 32 34 C24 46 4 50 -16 45 C4 44 18 40 24 30 C31 18 34 2 31 -18Z",sk,0.55));
g=B.add(g,G.F("M-24 -9 C-14 -15 0 -15 18 -3 C2 -9 -12 -9 -23 -5Z",sk,0.45));
g=B.add(g,G.F("M-20 -30 C-8 -33 8 -34 19 -28 C8 -29 -6 -29 -20 -27Z",sl,0.9));
g=B.add(g,("</g>"+G.T(d,G.L,3.6)));
g=B.add(g,G.F("M-23 -11.8 C-12 -19 3 -17 18 -4 C3 -13.5 -10 -14 -22 -8.2Z",G.L));
for([x,y,n] of B.it([[(-24),6,32],[(-22),22,33],[(-18),36,30]])){g=B.add(g,G.F(("M"+B.s(x)+" "+B.s((y-1.8))+" C"+B.s((x+10))+" "+B.s((y-1))+" "+B.s((x+20))+" "+B.s((y-0.6))+" "+B.s(B.add(x,n))+" "+B.s((y-1.6))+" C"+B.s((x+20))+" "+B.s((y+1.8))+" "+B.s((x+10))+" "+B.s((y+2.4))+" "+B.s(x)+" "+B.s((y+1.8))+"Z"),G.L));
}
g=(g+("<path d=\"M-32 -23 C-29 -29 -22 -30 -18 -28 C-19 -23 -24 -20 -30 -19 C-32 -20 -33 -21 -32 -23Z\" fill=\""+B.s(sl)+"\" stroke=\""+B.s(sk)+"\" stroke-width=\"1.3\"/>"));
return (B.add(s,g)+"</g>");
}),["pk", "c", "sombra", "dobra", "punho", "g", "curta"]);
G.item_pergaminho=B.def((function(){var g,y;g="<g transform=\"translate(356 596) rotate(14)\">";
for(y of B.it([(-118),98])){g=B.add(g,B.add(G.P(("M-13 "+B.s(y)+" h26 v20 h-26Z"),"#7A4A22",4),G.E(0,B.add(y,(((y<0))?0:20)),19,9,"#9A6230",4)));
}
g=B.add(g,G.P("M-42 -98 C-20 -108 20 -108 42 -98 L42 92 C20 102 -20 102 -42 92Z","#F3E3BC",5));
g=B.add(g,B.add(G.F("M22 -102 L42 -96 L42 92 L22 98Z","#D8BF88"),G.T("M-28 -96 L-28 92","#FFF4D8",7)));
g=B.add(g,B.add(G.T("M-42 -82 C-20 -90 20 -90 42 -82 M-42 76 C-20 84 20 84 42 76","#C9A04A",7),G.T("M-42 -20 C-15 -12 15 -12 42 -20","#8A2A2A",13)));
return ("<g transform=\"translate(-12 -30)\">"+B.s(g)+"</g></g>");
}),[]);
G.item_tabuas=B.def((function(){var s,x,y;s="<g transform=\"translate(350 566) rotate(7)\">";
for(x of B.it([(-72),2])){s=B.add(s,B.add(G.P(("M"+B.s(x)+" 84 V-52 C"+B.s(x)+" -96 "+B.s((x+70))+" -96 "+B.s((x+70))+" -52 V84Z"),"#CFC6B4",5),G.F(("M"+B.s((x+52))+" -82 C"+B.s((x+66))+" -74 "+B.s((x+68))+" -62 "+B.s((x+68))+" -52 V82 H"+B.s((x+52))+"Z"),"#A79E8C")));
for(y of B.it([(-50),(-28),(-6),16,38,60])){s=B.add(s,G.T(("M"+B.s((x+14))+" "+B.s(y)+" h13 m6 0 h16"),"#6E6557",5));
}
}
return (s+"</g>");
}),[]);
G.item_harpa=B.def((function(){var arco,s,x,y2;s="<g transform=\"translate(346 560) rotate(6)\">";
for([x,y2] of B.it([[(-40),58],[(-20),74],[0,82],[20,74],[40,58]])){s=B.add(s,B.add(G.T(("M"+B.s(x)+" -70 L"+B.s(B.mul(x,0.55))+" "+B.s(y2)),"#8A6A2A",5),G.T(("M"+B.s(x)+" -70 L"+B.s(B.mul(x,0.55))+" "+B.s(y2)),"#FFF4CC",2.5)));
}
arco="M-62 -100 C-78 -40 -78 50 -36 82 C-14 98 14 98 36 82 C78 50 78 -40 62 -100";
s=B.add(s,B.add(B.add(G.T(arco,G.L,30),G.T(arco,"#D9A441",21)),G.T("M-66 -88 C-74 -40 -72 36 -38 72","#FFE08A",6)));
s=B.add(s,B.add(G.T("M-64 -76 C-20 -90 20 -90 64 -76",G.L,22),G.T("M-64 -76 C-20 -90 20 -90 64 -76","#A9702C",14)));
for(x of B.it([(-62),62])){s=B.add(s,G.E(x,(-104),14,14,"#E9BC4A",4.5));
}
return (s+"</g>");
}),[]);
G.mao_abraco=B.def((function(pk,punho){var b,d,l,s,sk;;[b,sk,l]=B.it([pk["b"],pk["s"],pk["l"]]);
d="M466 626 C446 606 426 594 402 588 C388 582 366 578 346 578 C332 578 326 584 327 592 C328 598 332 600 336 601 C322 601 316 608 318 616 C319 622 324 625 330 625 C319 627 316 634 319 640 C322 647 328 648 334 648 C326 651 326 659 331 664 C338 671 356 669 370 666 C388 664 404 668 416 678 C424 682 432 682 440 678Z";
s=B.add(G.F(d,b),G.F("M330 660 C345 670 362 662 380 662 C398 662 414 670 432 678 L446 660 C420 652 394 652 370 656 C354 658 342 662 330 660Z",sk,0.75));
s=B.add(s,B.add(G.T("M352 584 C370 584 386 588 398 594",l,7,0.9),G.T(B.sl(d,null,(-1),null),G.L,4)));
s=B.add(s,G.T("M336 601 C350 602 364 602 376 600 M330 625 C346 626 362 626 376 623 M334 648 C347 649 360 648 372 645",G.L,3.6));
return ("<g transform=\"translate(-12 -30)\">"+B.s(s)+"</g>");
}),["pk", "punho"]);
G.manga_abraco=B.def((function(c,sombra,punho,dobra,g=0,pk=null,curta=false){var s;if(B.t(curta)){s=G.engrossar("M374 452 C430 470 470 546 480 628 C486 670 470 694 448 688 C430 682 420 668 416 650 L452 610 C446 564 424 522 392 492Z",((B.eq(curta,"justa"))?c:pk["b"]),B.mul(g,0.6),4);
if((B.eq(curta,"justa"))){return B.add(B.add(s,G.T("M417 653 L452 609",G.L,19)),G.T("M419 650 L450 611",punho,11));
}
s=B.add(s,G.engrossar("M372 448 C428 464 462 512 476 570 L420 590 C412 540 394 510 356 492 C360 476 364 460 372 448Z",c,g));
return B.add(s,G.T("M420 648 L449 613",pk["b"],9));
}
s=G.engrossar("M372 448 C440 466 486 552 496 638 C502 686 478 708 452 698 C434 690 424 672 416 652 L452 608 C450 562 430 510 396 480 C388 466 380 456 372 448Z",c,g);
s=B.add(s,G.F("M432 670 C442 694 466 702 482 688 C494 676 496 652 492 622 C488 660 476 678 460 680 C450 682 440 678 432 670Z",sombra));
s=B.add(s,G.T("M480 636 C470 652 458 660 444 662",dobra,4.5));
return B.add(B.add(s,G.T("M417 653 L452 609",G.L,19)),G.T("M419 650 L450 611",punho,11));
}),["c", "sombra", "punho", "dobra", "g", "pk", "curta"]);
G.manga_palma=B.def((function(c,sombra,dobra,g=0,pk=null,curta=false){var s;if(B.t(curta)){s=G.engrossar("M230 452 C186 474 156 528 144 596 C134 644 144 682 170 684 C196 688 214 668 224 634 C234 592 246 552 256 528 C252 500 242 470 230 452Z",((B.eq(curta,"justa"))?c:pk["b"]),B.mul(g,0.6),4);
if((B.eq(curta,"justa"))){return s;
}
return B.add(s,G.engrossar("M230 450 C190 468 166 500 152 552 L240 584 C246 562 254 544 260 530 C256 500 246 470 230 450Z",c,g));
}
s=G.engrossar("M230 450 C180 470 154 530 140 592 C128 640 140 684 170 692 C202 698 224 670 232 636 C240 590 250 552 260 530 C256 500 246 470 230 450Z",c,g);
s=B.add(s,G.F("M146 650 C148 678 166 692 184 688 C206 682 222 660 230 636 C214 660 196 672 178 672 C164 672 152 664 146 650Z",sombra));
return B.add(s,G.T("M162 634 C176 648 192 650 208 642",dobra,4.5));
}),["c", "sombra", "dobra", "g", "pk", "curta"]);
G.mao_palma=B.def((function(pk,punho){var b,s,sk;;[b,sk]=B.it([pk["b"],pk["s"]]);
s=G.P("M184 652 C172 628 160 606 146 592 C138 580 126 576 110 578 L60 576 C46 574 36 577 36 587 C36 594 41 600 48 604 C62 618 86 622 106 624 C122 636 134 654 146 672Z",b,4);
s=B.add(s,G.F("M38 591 C44 604 66 616 106 618 C122 630 136 650 148 668 L156 664 C146 640 132 620 114 608 C88 610 56 602 38 591Z",sk,0.75));
s=B.add(s,G.T("M54 590 C64 592 76 592 86 590 M62 603 C76 605 90 604 102 601",sk,3));
return B.add(s,(((punho==null))?G.T("M148 670 L183 653",b,9):B.add(G.T("M142 674 L190 650",G.L,19),G.T("M145 672 L187 652",punho,11))));
}),["pk", "punho"]);
G.item_lamparina=B.def((function(){var s;s=B.add(G.E(52,478,40,54,"#FFD76A",0,0.22),G.E(52,482,28,38,"#FFD76A",0,0.35));
s=B.add(s,B.add(G.P("M52 440 C66 466 76 482 68 498 C62 510 42 510 36 498 C30 482 44 470 52 440Z","#F29A2E",3.5),G.F("M52 470 C60 482 62 494 56 501 C50 506 44 501 44 494 C44 486 50 482 52 470Z","#FFE9A0")));
s=B.add(s,B.add(G.P("M140 532 C166 524 170 556 138 560","none",13),G.T("M140 532 C164 527 167 553 139 558","#B8683A",6)));
s=B.add(s,G.P("M38 506 C52 502 62 514 74 516 C96 508 128 510 144 530 C150 556 128 576 98 576 C72 576 58 560 52 536 C44 530 34 518 38 506Z","#B8683A",4.5));
s=B.add(s,G.F("M58 540 C68 566 110 582 138 558 C128 574 112 576 98 576 C74 576 62 562 58 540Z","#8F4A26"));
s=B.add(s,B.add(B.add(B.add(G.E(104,520,30,9,"#D98A55",3.5),G.E(104,519,11,4,"#3A1C0C")),G.E(52,507,11,6,"#7A3C1E",3)),G.T("M68 542 C90 552 118 551 138 540","#F0C27A",4)));
return ("<g transform=\"translate(0 3)\">"+B.s(s)+"</g>");
}),[]);
G.item_shofar=B.def((function(){var d,s;d="M158 556 C154 576 128 584 96 578 C62 572 46 546 40 514 C36 494 30 484 18 470 C36 452 70 456 80 472 C70 488 70 512 82 530 C96 548 130 552 158 546Z";
s=B.add(G.P(d,"#E9CC96",4.5),G.F("M42 518 C50 550 68 570 98 577 C128 582 150 574 156 560 C130 570 96 568 76 550 C60 536 50 520 42 498Z","#C9A465"));
s=B.add(s,B.add(G.E(49,465,32,13,"#7A5430",4.5),G.T("M46 500 q16 2 28-10 M56 530 q14-4 22-14 M76 558 q8-10 14-20 M106 574 q4-14 4-26 M132 570 q0-12-4-22","#9A7038",4)));
return B.add(B.add(s,G.T("M54 488 C58 530 76 556 112 562","#FFF0C8",5,0.7)),G.E(158,551,6,8,"#9A7038",3));
}),[]);
G.item_cesta=B.def((function(){var a,arco,rx,ry,s,x,y;s="";
for([x,y,rx,ry,a] of B.it([[68,526,32,23,(-14)],[114,522,34,25,10],[92,508,30,21,0]])){s=B.add(s,(B.add((("<g transform=\"rotate("+B.s(a)+" "+B.s(x)+" "+B.s(y)+")\">")+G.E(x,y,rx,ry,"#D8964A",4)),G.T(("M"+B.s((x-14))+" "+B.s((y-8))+" q6-8 12-6 M"+B.s((x+2))+" "+B.s((y-12))+" q8 0 12 8"),"#F6CE8A",5))+"</g>"));
}
arco="M44 534 C48 450 134 450 140 534";
s=B.add(s,B.add(G.T(arco,G.L,15),G.T(arco,"#A9702C",8)));
s=B.add(s,G.P("M34 530 C70 542 114 542 150 530 C146 562 132 576 112 578 L72 578 C52 576 38 562 34 530Z","#B9833F",4.5));
s=B.add(s,G.T("M40 546 C72 558 112 558 144 546 M48 562 C76 570 108 570 136 562 M62 540 l6 36 M92 542 v35 M122 540 l-6 36","#7A4F22",4));
return B.add(B.add(s,G.T("M34 530 C70 544 114 544 150 530",G.L,13)),G.T("M34 530 C70 544 114 544 150 530","#C99650",7));
}),[]);
G.braco_item=B.def((function(item,pk,c,sb,db,punho,g=0,curta=false){var it,mao,novo,pose;pose=B.at(G.POSE,item);
novo=(B.in_(item,G.mais.ITENS_NOVOS));
if((B.eq(pose,"haste"))){it=(B.t(novo)?G.mais.item_novo(item):B.at(({["cajado"]:G.item_cajado,["espada"]:G.item_espada,["bengala"]:G.item_bengala}),item)());
return [it,G.haste_braco(pk,c,sb,db,punho,g,curta)];
}
if((B.eq(pose,"abraco"))){it=(B.t(novo)?G.mais.item_novo(item):B.at(({["pergaminho"]:G.item_pergaminho,["tabuas"]:G.item_tabuas,["harpa"]:G.item_harpa}),item)());
mao=(((curta!=true))?G.mao_abraco(pk,punho):G.mao_abraco(pk,"none"));
return ["",B.add(B.add(it,mao),G.manga_abraco(c,sb,punho,db,g,pk,curta))];
}
it=(B.t(novo)?G.mais.item_novo(item):B.at(({["lamparina"]:G.item_lamparina,["shofar"]:G.item_shofar,["cesta"]:G.item_cesta,["nada"]:(()=>"")}),item)());
return ["",B.add(B.add(G.manga_palma(c,sb,db,g,pk,curta),it),G.mao_palma(pk,(((curta==true))?null:punho)))];
}),["item", "pk", "c", "sb", "db", "punho", "g", "curta"]);
G.BRINCOS=({[""]:"Sem",["argola"]:"Argola",["gota"]:"Gota",["perola"]:"Pérola"});
G.OCULOS=({[""]:"Sem",["redondo"]:"Redondo",["quadrado"]:"Quadrado"});
G.brincos=B.def((function(k,f){var ox,oy,rx,ry,s,x,y;s="";
;[ox,oy,rx,ry]=B.it(f["orelha"]);
for(x of B.it(((!B.eq(k,""))?[(ox+2),((600-ox)-2)]:[]))){y=(oy+30);
if((B.eq(k,"gota"))){s=B.add(s,B.add(G.E(x,y,4,4,"#E9C35A",2),G.E(x,(y+16),8,11,"#E9C35A",3)));
}else{if((B.eq(k,"argola"))){s=(s+("<circle cx=\""+B.s(x)+"\" cy=\""+B.s((y+12))+"\" r=\"15\" fill=\"none\" stroke=\""+B.s(G.L)+"\" stroke-width=\"9\"/><circle cx=\""+B.s(x)+"\" cy=\""+B.s((y+12))+"\" r=\"15\" fill=\"none\" stroke=\"#E9C35A\" stroke-width=\"5\"/>"));
}else{s=B.add(s,B.add(G.E(x,(y+3),9,9,"#F7F3EA",3),G.E((x-3),y,2.6,2.6,"#fff")));
}
}
}
return s;
}),["k", "f"]);
G.oculos=B.def((function(k,cy){var d,s,x;if(!B.t(k)){return "";
}
d=[];
for(x of B.it([256,344])){;d.append(((B.eq(k,"redondo"))?("M"+B.s((x-35))+" "+B.s(cy)+" a35 33 0 1 0 70 0 a35 33 0 1 0 -70 0"):("M"+B.s((x-35))+" "+B.s((cy-24))+" q0-6 6-6 h58 q6 0 6 6 v40 q0 14-14 14 h-42 q-14 0-14-14Z")));
}
s=B.M.join("",(()=>{const __r=[];for(const p of B.it(d)){__r.push(B.add(G.F(p,"#BFE3F2",0.16),G.T(p,"#2A1A14",5)));}return __r;})());
return B.add(s,G.T(("M291 "+B.s((cy-6))+" q9-8 18 0 M221 "+B.s((cy-6))+" L204 "+B.s((cy-10))+" M379 "+B.s((cy-6))+" L396 "+B.s((cy-10))),"#2A1A14",5));
}),["k", "cy"]);
G.BOCA=G.v3.BOCA_NOMES;
G.NARIZ=G.v3.NARIZ_NOMES;
G.OCULOS=G.v3.OCULOS;
G.ROUPAS=({...Object.fromEntries((()=>{const __r=[];for(const [k,v] of B.it(B.M.items(G.ROUPAS))){if(!((!B.in_(k,G.mais.ATUAIS))))continue;__r.push([k,v]);}return __r;})()),...G.roupas.BIB,...G.roupas.ATUAIS});
;B.M.update(G.ROUPAS,{"hebreu":"Túnica hebraica","armadura":"Armadura de guerra","pastor":"Pastor de ovelhas","sacerdote":"Sacerdote","nupcial":"Festa hebraica"});
G.BIBLICAS_M=["simples","hebreu","manto","listrada","pastor","pescador","campones","viajante","apostolo","escriba","camelo","sacerdote","sumo","linho","nobre","real","rei","grego","armadura","romano","filisteu"];
G.BIBLICAS_F=["simples","hebreu","vestido","manto","listrada","pastor","pescador","campones","viajante","apostolo","profetisa","linho","nupcial","nobre","real","rainha","grego","romana","armadura","romano","filisteu","camelo","escriba"];
G.roupas_de=B.def((function(sexo){return B.add(((B.eq(sexo,"f"))?G.BIBLICAS_F:G.BIBLICAS_M),B.list(((B.eq(sexo,"f"))?G.roupas.ATUAIS_F:G.roupas.ATUAIS_M)));
}),["sexo"]);
G.nome_roupa=B.def((function(k,sexo){if((B.in_(k,G.roupas.ATUAIS))){return B.at(((B.eq(sexo,"f"))?G.roupas.ATUAIS_F:G.roupas.ATUAIS_M),k);
}
return B.at(G.ROUPAS,k);
}),["k", "sexo"]);
G.CABECA["elmo"]="Elmo romano";
G.ITENS["bengala"]="Bengala";
G.POSE["bengala"]="haste";
G.CABECA["capuz"]="Capuz";
;B.M.add(G.COBRE,"capuz");
G.mais.MOVIMENTOS["continencia"]="Continência";
G.mao_reta=B.def((function(pk){var d;d="M-4 -17 C18 -23 46 -20 80 -13 C93 -10 93 4 80 7 C66 10 52 12 40 13 C45 23 41 33 31 29 C20 24 8 20 -4 17Z";
return B.add(B.add(B.add(G.F(d,pk["b"]),G.F("M-4 6 C18 10 50 8 84 3 C78 10 56 11 40 13 C42 22 39 29 32 29 C20 24 8 20 -4 17Z",pk["s"],0.6)),G.T(B.sl(d,null,(-1),null),G.L,4)),G.T("M42 -8 C56 -8 70 -6 86 -4 M42 2 C54 2 68 0 84 0 M22 10 C30 14 36 14 40 13",G.L,2.6,0.85));
}),["pk"]);
G.ovelha=B.def((function(x,y){var dx,dy,r,s;s=B.add(G.T(("M"+B.s((x-16))+" "+B.s((y+22))+" v24 M"+B.s((x+18))+" "+B.s((y+22))+" v24"),G.L,13),G.T(("M"+B.s((x-16))+" "+B.s((y+22))+" v22 M"+B.s((x+18))+" "+B.s((y+22))+" v22"),"#5A463A",6));
for([dx,dy,r] of B.it([[(-22),2,22],[2,(-10),26],[26,4,22],[(-8),14,22],[16,16,21]])){s=B.add(s,G.E(B.add(x,dx),B.add(y,dy),(r+3.5),(r+3.5),G.L));
}
for([dx,dy,r] of B.it([[(-22),2,22],[2,(-10),26],[26,4,22],[(-8),14,22],[16,16,21]])){s=B.add(s,G.E(B.add(x,dx),B.add(y,dy),r,r,"#F7F3EA"));
}
s=B.add(s,B.add(B.add(B.add(G.E((x-40),(y-4),18,22,"#6A5446",4),G.E((x-58),(y-14),11,6,"#6A5446",3.5)),G.E((x-24),(y-16),11,6,"#6A5446",3.5)),G.E((x-40),(y-24),12,8,"#F7F3EA",3)));
return B.add(B.add(B.add(B.add(B.add(s,G.E((x-47),(y-7),3.4,4,"#fff")),G.E((x-33),(y-7),3.4,4,"#fff")),G.E((x-47),(y-6),2,2.4,G.L)),G.E((x-33),(y-6),2,2.4,G.L)),G.T(("M"+B.s((x-45))+" "+B.s((y+8))+" q5 4 10 0"),G.L,2.5));
}),["x", "y"]);
G.item_bengala=B.def((function(){var d;d="M489 1086 L489 548 C489 512 534 512 536 546";
return B.add(B.add(B.add(B.add(G.T(d,G.L,27),G.T(d,"#7A4A22",18)),G.T("M484 1066 V556","#B98048",5)),G.T("M489 1066 V1084",G.L,24)),G.T("M489 1070 V1082","#3A2A1E",15));
}),[]);
G.BASE=({"sexo":"m","rosto":"oval","pele":"morena","marcas":"","olho":"redondo","cilios":"sem","corOlho":"castanho","sobr":"natural","corSob":null,"nariz":"natural","boca":"dentes","labios":"medios","cabelo":"curto","corCab":"castanho","barba":"sem","corBar":null,"roupa":"simples","cor":"linho","cor2":"vinho","cabeca":"nada","corCabeca":null,"brincos":"","oculos":"","argola":"","extra":"nada","pulseira":"","item":"nada","fundo":"creme","punho":null,"corpo":"medio","altura":"medio","grisalho":"","grisBarba":null,"efeito":"","movimento":"aceno","estampa":"lisa","calca":"","corCalca":"","saia":"","corSaia":"","cinto":"auto","gravata":"auto","corGravata":"","estrabismo":"","cadeira":false,"fase":null,"idade":"adulto","corOculos":"preto","lente":false,"ovelha":false});
G.PRESETS=({["pastor"]:({"sexo":"m","rosto":"classico","pele":"morena","olho":"amendoado","corOlho":"castanho","sobr":"grossa","nariz":"largo","boca":"dentes","cabelo":"careca","corCab":"escuro","barba":"cheia","roupa":"hebreu","cor":"linho","cor2":"vinho","cabeca":"pano","item":"cajado","punho":"#8B2318","marcas":""}),["mulher"]:({"sexo":"f","rosto":"suave","pele":"escura","olho":"grande","cilios":"curtos","corOlho":"escuro","sobr":"arqueada","nariz":"fino","boca":"dentes","cabelo":"tranca","corCab":"preto","roupa":"vestido","cor":"petroleo","cor2":"ocre","cabeca":"tiara","brincos":"gota","item":"pergaminho","punho":"#E9C35A"}),["jovem"]:({"sexo":"m","rosto":"oval","pele":"rosada","marcas":"sardas","olho":"redondo","corOlho":"verde","sobr":"natural","nariz":"natural","boca":"riso","cabelo":"cacheado","corCab":"ruivo","roupa":"pastor","cor":"oliva","cor2":"azul","extra":"bolsa","item":"lamparina","punho":"#E2B654"})});
G.PUNHO=({["hebreu"]:"#8B2318",["vestido"]:"#E9C35A",["social"]:"#F7F5F0"});
G._n=0;
G.figura=B.def((function(cfg,partes=false){var R_,W,a,acenar,alt,atras,atras_cab,atras_corpo,atual,b_,bal,bar,barbudo,base_,base_cab,bigode,bk,boc,boneco,br,c,cap,cor_bar,cor_sob,corcab,corpo,curta,d,db,det,dobra,dx,ef,ex,ey,f,fase,fem,forma,frente,frente_cab,g,gb,girar,h,hx,hy,i,idoso,iris,item,k,k_,lado,lado_sauda,m,manga,mao,mc,mov,mover,nk,nome,nz,ombro,op,ox,oy,padrao,parametrico,pesc,pisca,pk,pose,pulo,punho,recuo,rx,rxx,ry,ryy,s,saudar,sb,sent,sm,sobe,solto,sombra_chao,tras,uid,vestir,x;G._n=(G._n+1);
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
base_cab=B.at(G.CAB,a["corCab"])[0];
atras_cab=G.v3.grisalhar(atras_cab,base_cab,((B.eq(a["grisalho"],"temporas"))?"":a["grisalho"]),("a"+B.s(uid)));
frente_cab=G.v3.grisalhar(frente_cab,base_cab,a["grisalho"],("f"+B.s(uid)));
if((B.in_(k,G.COBRE))){atras_cab="";
frente_cab=(((B.in_(a["cabelo"],["careca","calvo"])) || (B.eq(k,"pano")))?"":G.P("M198 220 C192 140 232 92 300 92 C368 92 408 140 402 220 C390 170 350 146 304 146 C300 156 296 156 292 146 C250 146 210 170 198 220Z",B.at(G.CAB,a["corCab"])[0],4));
}else{if(((B.in_(k,["turbante","mitra","coroa","penacho"])) && (B.in_(a["cabelo"],["coque","black","topete","moicano","coque_m","puffs","rabo_alto"])))){atras_cab=((B.in_(a["cabelo"],["coque","coque_m","puffs"]))?"":atras_cab);
if((!B.eq(k,"coroa"))){frente_cab=G.cabelo("curto",a["corCab"],a["sexo"])[1];
}
}
}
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
if(((B.in_(R_,G.roupas.CURTA)) || (B.in_(R_,["romano","filisteu"])))){manga="curta";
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
if(((B.in_(R_,G.ROUPAS)) && !B.t(atual))){boneco=B.add(boneco,W(B.add(G.F("M228 430 C244 466 270 496 300 498 C330 496 356 466 372 430 C350 414 330 410 300 410 C270 410 250 414 228 430Z","#F3E8CC"),((B.eq(R_,"pastor"))?"":G.T("M264 412 C248 415 236 421 226 430",G.L,4)))));
}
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
acenar=B.def((function(){var arm,i,inteiro,mao,original;original=B.and((B.eq(R_,"hebreu")),()=>(!B.t(fem)));
inteiro=G.aceno(pk,c,(B.t(original)?null:sb),punho,((B.t(original) && B.t(padrao))?1.04:1.02),0,curta);
i=B.M.index(inteiro,"<g transform=\"translate(83 560)");
;[arm,mao]=B.it([B.sl(inteiro,null,i,null),B.sl(inteiro,i,null,null)]);
if(B.t(a["pulseira"])){mao=B.add(mao,B.add(G.T("M62 578 C74 584 92 580 104 570",G.L,13),G.T("M62 578 C74 584 92 580 104 570","#E9BC4A",7)));
}
if(!B.t(padrao)){return B.add(parametrico("aceno",(-1)),girar(mover(("<g transform=\"translate("+B.s(recuo)+" 0)\">"+B.s(mao)+"</g>"),(-1)),B.add((83-dx),recuo),560,B.mul(bal,13)));
}
return girar(B.add(arm,mao),106,664,B.mul(bal,7));
}),[]);
solto=B.def((function(m,colo=false){var E_,S,Wp,ang,folga;S=ombro(m);
if(B.t(colo)){;[E_,Wp]=B.it([[(300+B.mul(m,B.mul(112,k_(600)))),628],[(300+B.mul(m,58)),700]]);
ang=B.mul(m,48);
}else{folga=B.max(0,(B.mul(72,k_(600))-72));
;[E_,Wp]=B.it([[(300+B.mul(m,B.add((118+B.mul(folga,0.9)),B.mul(dx,0.4)))),604],[(300+B.mul(m,B.add((126+B.mul(folga,1.1)),B.mul(dx,0.3)))),700]]);
ang=B.mul((-m),4);
}
return B.add(G.v3.braco(S,E_,Wp,corpo,fem,pk,c,sb,manga,punho),G.v3.mao_solta(Wp[0],(Wp[1]+4),pk,m,(B.t(fem)?1.35:1.5),ang));
}),["m", "colo"]);
item=((B.in_(mov,["bencao","atras"]))?"nada":a["item"]);
lado_sauda=(((B.eq(mov,"continencia")) && (!B.eq(item,"nada")) && (B.eq(B.M.get(G.POSE,item),"palma")))?1:(-1));
saudar=B.def((function(){var W_,arm,dy,m;m=lado_sauda;
dy=((B.eq(a["idade"],"idoso"))?12:0);
;[arm,W_]=B.it(G.v3.braco_sauda(m,dx,dy,corpo,fem,pk,c,sb,manga,punho));
return (arm+("<g transform=\"translate("+B.s(W_[0])+" "+B.s((W_[1]-4))+") scale("+B.s((-m))+" 1) rotate(-34) scale("+B.s((B.t(fem)?1.0:1.12))+")\">"+B.s(G.mao_reta(pk))+"</g>"));
}),[]);
tras="";
frente="";
if(((B.eq(mov,"atras")) && B.t(sent))){frente=B.add(solto((-1),true),solto(1,true));
}else{if((B.eq(mov,"atras"))){d="M232 452 C196 470 168 540 158 620 C154 662 178 688 214 676 L262 640 L256 500Z";
g=B.at(G.mais.GROSSO,corpo);
b_=B.add(G.engrossar(d,c,g),G.F("M166 632 C168 670 190 682 214 668 L240 648 C212 660 184 656 166 632Z",sb));
tras=B.add(W(b_),W(("<g transform=\"translate(600 0) scale(-1 1)\">"+B.s(G.engrossar(d,c,g))+"</g>")));
}else{if((B.eq(mov,"bencao"))){frente=B.add(acenar(),G.espelho(acenar()));
}else{if((B.eq(mov,"continencia"))){if((B.eq(item,"nada"))){frente=solto(1,sent);
}else{;[atras,br]=B.it(G.braco_item(item,pk,c,sb,db,punho,0,curta));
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
}else{;[atras,br]=B.it(G.braco_item(item,pk,c,sb,db,punho,0,curta));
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
if(B.t(sent)){vestir=("<clipPath id=\"se"+B.s(uid)+"\"><rect x=\"-200\" y=\"-200\" width=\"1000\" height=\"928\"/></clipPath><g clip-path=\"url(#se"+B.s(uid)+")\">"+B.s(vestir)+"</g>");
boneco=B.add(boneco,B.add(B.add(B.add(B.add(tras,vestir),det),G.colo_sentado(a,pk,corpo,fem,sobe)),frente));
}else{boneco=B.add(boneco,B.add(B.add(B.add(tras,vestir),det),frente));
}
h="";
if((B.in_(k,["pano","capuz"]))){h=B.add(h,G.cabeca_atras(k,corcab));
}
pesc=G.P("M262 340 L262 430 C285 450 315 450 338 430 L338 340Z",pk["b"],4);
pesc=B.add(pesc,((B.eq(a["rosto"],"classico"))?G.F("M262 370 C285 405 315 405 338 370 L338 405 C315 430 285 430 262 405Z",pk["s"]):G.F("M262 366 C285 402 315 402 338 366 L338 400 C315 424 285 424 262 400Z",pk["s"])));
nk=(B.at(G.v3.PESCOCO,corpo)/B.at(G.v3.CABECA_SX,corpo));
h=B.add(h,((!B.eq(nk,1))?("<g transform=\"translate(300 0) scale("+B.s(nk)+" 1) translate(-300 0)\">"+B.s(pesc)+"</g>"):pesc));
;[ox,oy,rx,ry]=B.it(f["orelha"]);
h=B.add(h,B.add(B.add(G.E(ox,oy,rx,ry,pk["b"],4),G.E((600-ox),oy,rx,ry,pk["b"],4)),G.P(f["d"],pk["b"],4.5)));
h=B.add(h,B.add(G.F(f["sombra"],pk["s"],f["op"]),G.E(...B.it(f["brilho"]),pk["l"],0,0.6)));
;[bar,bigode]=B.it(G.barba(bk,cor_bar,f));
barbudo=(B.in_(bk,["cheia","longa","curta","bigode"]));
gb=(((a["grisBarba"]==null))?a["grisalho"]:a["grisBarba"]);
bar=G.v3.grisalhar(bar,B.at(G.CAB,cor_bar)[0],gb,("b"+B.s(uid)),[[218,300],[382,300]],70,true);
bigode=B.kw(G.v3.grisalhar,[bigode,B.at(G.CAB,cor_bar)[0],((B.eq(gb,"temporas"))?"":gb),("m"+B.s(uid))],{"barba":true});
boc=G.boca(a["boca"],a["labios"],pk,fem,barbudo);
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
if(B.t(dobra)){for([x,m] of B.it([[ex,(-1)],[(600-ex),1]])){h=B.add(h,G.T(("M"+B.s((x-B.mul(rx,0.9)))+" "+B.s(B.add((ey-B.mul(ry,0.95)),((B.eq(forma,"p"))?B.mul((-4),m):0)))+" C"+B.s((x-B.mul(rx,0.4)))+" "+B.s(((ey-ry)-9))+" "+B.s(B.add(x,B.mul(rx,0.4)))+" "+B.s(((ey-ry)-9))+" "+B.s(B.add(x,B.mul(rx,0.9)))+" "+B.s(B.add((ey-B.mul(ry,0.95)),((B.eq(forma,"p"))?B.mul(4,m):0)))),pk["s"],3.5));
}
}
nz=G.nariz(a["nariz"],pk);
if((B.eq(a["idade"],"jovem"))){nz=("<g transform=\"translate(300 282) scale(.74) translate(-300 -276)\">"+B.s(nz)+"</g>");
}
h=B.add(h,B.add(G.sobrancelha(a["sobr"],cor_sob),nz));
if(B.t(a["argola"])){x=B.M.get(({["largo"]:281,["redondo"]:284}),a["nariz"],289);
h=(h+("<circle cx=\""+B.s(x)+"\" cy=\"297\" r=\"8\" fill=\"none\" stroke=\""+B.s(G.L)+"\" stroke-width=\"6\"/><circle cx=\""+B.s(x)+"\" cy=\"297\" r=\"8\" fill=\"none\" stroke=\"#E9C35A\" stroke-width=\"3\"/>"));
}
;[rxx,ryy,op]=B.it(f["rubor"]);
if((B.eq(a["idade"],"jovem"))){op=B.min(0.75,B.mul(op,1.8));
ryy=(ryy+6);
}
h=B.add(h,B.add(G.E(rxx,ryy,(((B.eq(rxx,236)) && (B.eq(a["rosto"],"classico")))?20:19),11,pk["rubor"],0,op),G.E((600-rxx),ryy,((B.eq(a["rosto"],"classico"))?20:19),11,pk["rubor"],0,op)));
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
if(((B.eq(corpo,"gordinho")) && (B.in_(bk,["sem","bigode","bigode_fino","rala"])))){h=B.add(h,G.T(("M264 "+B.s((f["queixo"]+12))+" Q300 "+B.s((f["queixo"]+34))+" 336 "+B.s((f["queixo"]+12))),G.L,3.5,0.6));
}
boneco=(boneco+("<g transform=\"translate(300 "+B.s((B.t(idoso)?432:420))+") scale("+B.f(B.mul(1.02,hx),".3f")+" "+B.f(hy,".3f")+") translate(-300 -420)\">"+B.s(h)+"</g>"));
if((B.eq(mov,"continencia"))){boneco=B.add(boneco,saudar());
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
ef=G.mais.efeito(a["efeito"]);
if((((fase!=null)) && B.t(ef))){ef=("<g transform=\"translate("+B.f(B.mul(7,G.math.sin(B.mul(B.mul(2,G.math.pi),fase))),".1f")+" "+B.f(B.mul((-12),G.math.cos(B.mul(B.mul(2,G.math.pi),fase))),".1f")+")\">"+B.s(ef)+"</g>");
}
if(B.t(sent)){s=B.add(s,G.v3.cadeira_atras());
}
s=B.add(s,boneco);
if(B.t(a["ovelha"])){s=(s+("<g transform=\"translate("+B.s((B.t(sent)?118:116))+" 1038) scale(1.4)\">"+B.s(G.ovelha(0,0))+"</g>"));
}
s=B.add(s,ef);
if((B.eq(mov,"alegria"))){s=B.add(s,G.T("M70 1030 q-26 26 -6 60 M530 1030 q26 26 6 60 M110 1064 q-10 14 0 30 M490 1064 q10 14 0 30","#C29B52",9));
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
