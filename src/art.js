// ---------- Food art: top-down illustrations (thali seen from above). All art uses viewBox 0 0 100 100.
const ART=(()=>{
const R=x=>Math.round(x*10)/10;
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0};
const rng=seed=>{let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const toH=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{const x=hx(a),y=hx(b);return toH(x.map((v,i)=>v+(y[i]-v)*t))};
const lt=(c,t)=>mix(c,'#ffffff',t),dk=(c,t)=>mix(c,'#000000',t);
const jit=(c,r,a=.1)=>{const t=(r()-.5)*2*a;return t>0?lt(c,t):dk(c,-t)};

const DEFS=`<defs><radialGradient id="aSt" cx="44%" cy="38%" r="64%"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#e8ecee"/><stop offset=".86" stop-color="#c4ccd1"/><stop offset="1" stop-color="#a3adb3"/></radialGradient>
<radialGradient id="aStI" cx="58%" cy="62%" r="62%"><stop offset="0" stop-color="#f7f9fa"/><stop offset="1" stop-color="#cdd4d8"/></radialGradient>
<radialGradient id="aSh"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient>
<radialGradient id="aHi" cx="34%" cy="28%" r="58%"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<radialGradient id="aBr" cx="38%" cy="32%" r="68%"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></radialGradient>
<radialGradient id="aPl" cx="44%" cy="38%" r="62%"><stop offset="0" stop-color="#fff"/><stop offset=".78" stop-color="#f4f2ed"/><stop offset="1" stop-color="#d9d4ca"/></radialGradient>
<radialGradient id="aTh" cx="44%" cy="38%" r="62%"><stop offset="0" stop-color="#f8fafb"/><stop offset=".84" stop-color="#e2e7ea"/><stop offset=".93" stop-color="#c6ced3"/><stop offset="1" stop-color="#a8b2b8"/></radialGradient>
<linearGradient id="aGl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#c9d4d9" stop-opacity=".75"/></linearGradient></defs>`;

// ---- primitives
const C=(x,y,r,f,o='')=>`<circle cx="${R(x)}" cy="${R(y)}" r="${R(r)}" fill="${f}"${o}/>`;
const E=(x,y,rx,ry,a,f,o='')=>`<ellipse cx="${R(x)}" cy="${R(y)}" rx="${R(rx)}" ry="${R(ry)}"${a?` transform="rotate(${Math.round(a)} ${R(x)} ${R(y)})"`:''} fill="${f}"${o}/>`;
const G=(x,y,a,s,inner)=>`<g transform="translate(${R(x)} ${R(y)}) rotate(${Math.round(a)}) scale(${Math.round(s*1000)/1000})">${inner}</g>`;
const O=v=>` opacity="${v}"`;
const ST=(c,w)=>` stroke="${c}" stroke-width="${w}"`;
const blobD=(rx,ry,rnd,n=7,j=.16)=>{const p=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,k=1-j+rnd()*j*2;p.push([Math.cos(a)*rx*k,Math.sin(a)*ry*k])}
 let d=`M${R((p[n-1][0]+p[0][0])/2)} ${R((p[n-1][1]+p[0][1])/2)}`;for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n];d+=`Q${R(a[0])} ${R(a[1])} ${R((a[0]+b[0])/2)} ${R((a[1]+b[1])/2)}`}return d+'Z'};
function scatter(rnd,cx,cy,r,n,md,fn){const pts=[];let t=0;while(pts.length<n&&t<n*45){t++;const a=rnd()*6.2832,d=Math.sqrt(rnd())*r,x=cx+Math.cos(a)*d,y=cy+Math.sin(a)*d;if(pts.every(p=>(p[0]-x)**2+(p[1]-y)**2>=md*md))pts.push([x,y])}return pts.map((p,i)=>fn(p[0],p[1],i)).join('')}

// ---- small pieces, drawn in a ±10 box then scaled to size s (s = radius in viewBox units)
const PC={
 cube:(f,r)=>`<rect x="-8" y="-8" width="16" height="16" rx="3.6" fill="${f}"${ST(dk(f,.18),1)}/><rect x="-6" y="-6" width="8" height="5" rx="2.4" fill="#fff"${O(.4)}/>`,
 char:(f,r)=>PC.cube(f,r)+`<path d="M-8 3L-3 8H-8Z" fill="#3a1a0b"${O(.45)}/><circle cx="${R(r()*6-3)}" cy="${R(r()*6-3)}" r="2.2" fill="#3a1a0b"${O(.4)}/><circle cx="5" cy="-5" r="1.6" fill="#3a1a0b"${O(.35)}/>`,
 blob:(f,r)=>`<path d="${blobD(9,7.5,r)}" fill="${f}"${ST(dk(f,.2),.9)}/>`+E(-2.5,-2.5,3.8,2.2,-20,'#fff',O(.25)),
 grill:(f,r)=>`<path d="${blobD(10,6.5,r,8,.1)}" fill="${f}"${ST(dk(f,.25),.8)}/><path d="M-6 -5L-2 5M-1 -6L3 6M4 -5L7 3" stroke="${dk(f,.55)}" stroke-width="1.6" stroke-linecap="round"${O(.7)}/>`,
 leg:(f,r)=>`<rect x="5" y="-1.6" width="6.5" height="3.2" rx="1.4" fill="#f3ead8"/><circle cx="11" cy="-2" r="1.9" fill="#f3ead8"/><circle cx="11" cy="2" r="1.9" fill="#f3ead8"/><ellipse cx="-2" cy="0" rx="8.5" ry="6.5" fill="${f}"${ST(dk(f,.25),.8)}/><path d="M-7 -3L-3 4M-3 -5L1 4M1 -5L4 3" stroke="${dk(f,.5)}" stroke-width="1.3" stroke-linecap="round"${O(.6)}/>`+E(-4,-2.5,3,1.6,-20,'#fff',O(.25)),
 fish:(f,r)=>`<rect x="-9" y="-6" width="18" height="12" rx="5" fill="${f}"${ST(dk(f,.18),.8)}/><path d="M-4 -5Q-1 0 -4 5M2 -5Q5 0 2 5" fill="none" stroke="${lt(f,.35)}" stroke-width="1.1"/>`,
 prawn:(f,r)=>`<path d="M-6 6A7.5 7.5 0 1 1 7 -1" fill="none" stroke="${f}" stroke-width="6" stroke-linecap="round"/><path d="M-6 6A7.5 7.5 0 1 1 7 -1" fill="none" stroke="${lt(f,.35)}" stroke-width="1" stroke-dasharray="2 2.4"/><path d="M7 -1L10 -5L11 0Z" fill="${dk(f,.2)}"/>`,
 egg:(f,r)=>`<ellipse rx="9.5" ry="7.5" fill="#fffdf6"${ST('#e5dfcf',.8)}/><circle cx="1" cy="0.5" r="4.4" fill="#f5b400"/><circle cx="0" cy="-0.6" r="1.8" fill="#ffd75a"/>`,
 scr:(f,r)=>`<path d="${blobD(6,5,r,6,.3)}" fill="${f}"/>`+C(-1,-1,1.6,'#fff',O(.35)),
 soy:(f,r)=>`<path d="${blobD(7,6,r,6,.25)}" fill="${f}"${ST(dk(f,.25),.8)}/>`+C(-2,-1,.9,dk(f,.35))+C(2,1.5,.8,dk(f,.35))+C(1,-2.5,.7,dk(f,.35)),
 stick:(f,r)=>`<rect x="-10" y="-2.3" width="20" height="4.6" rx="2.3" fill="${f}"/><rect x="-8" y="-1.6" width="13" height="1.3" rx=".6" fill="#fff"${O(.3)}/>`,
 dstick:(f,r)=>`<rect x="-10" y="-2.6" width="20" height="5.2" rx="2" fill="${f}"/><path d="M-6 -2.6V2.6M-1 -2.6V2.6M4 -2.6V2.6" stroke="${dk(f,.3)}" stroke-width=".9"/>`,
 pea:(f,r)=>`<circle r="8" fill="${f}"/><circle cx="-2.6" cy="-2.6" r="2.6" fill="#fff"${O(.45)}/>`,
 flo:(f,r)=>[[0,-3,5],[-4,1,4.4],[4,1,4.6],[0,4,4],[-2,-6,3],[3,-6,3]].map(([x,y,s])=>C(x,y,s,jit(f,r,.08))+C(x-1,y-1,s*.45,lt(f,.3),O(.6))).join(''),
 ring:(f,r,o)=>`<circle r="9" fill="${f}"/><circle r="5.6" fill="${o||lt(f,.45)}"/>`+[0,72,144,216,288].map(a=>C(Math.cos(a/57.3)*3,Math.sin(a/57.3)*3,1.1,'#f6f2df')).join(''),
 bitter:(f,r)=>`<circle r="9" fill="${f}"/>`+[0,40,80,120,160,200,240,280,320].map(a=>C(Math.cos(a/57.3)*8,Math.sin(a/57.3)*8,1.6,dk(f,.15))).join('')+`<circle r="5" fill="${lt(f,.5)}"/>`+C(0,0,1.6,'#e9e2c6'),
 semi:(f,r)=>`<path d="M-9 0A9 9 0 0 1 9 0Z" fill="${f}"/><path d="M-6 0A6 6 0 0 1 6 0Z" fill="${lt(f,.45)}"/>`,
 shred:(f,r)=>`<path d="M-9 2Q-2 -6 9 -1" fill="none" stroke="${f}" stroke-width="3.2" stroke-linecap="round"/>`,
 leaf:(f,r)=>`<path d="M-10 0Q-3 -7 10 0Q-3 7 -10 0Z" fill="${f}"/><path d="M-8 0H8" stroke="${lt(f,.3)}" stroke-width=".9"/>`,
 cori:(f,r)=>[[0,-4],[-4,2],[4,2]].map(([x,y])=>C(x,y,4,f)).join('')+C(0,0,1.6,dk(f,.2)),
 mush:(f,r)=>`<path d="M-9 0A9 8 0 0 1 9 0Q9 2 5 2V7Q0 9 -5 7V2Q-9 2 -9 0Z" fill="${f}"${ST(dk(f,.25),.9)}/><path d="M-6 -1A6 5 0 0 1 6 -1" fill="none" stroke="${dk(f,.2)}" stroke-width=".8"/>`,
 caps:(f,r)=>`<rect x="-8" y="-6.5" width="16" height="13" rx="4" fill="${f}"/><rect x="-6" y="-5" width="8" height="3.4" rx="1.7" fill="#fff"${O(.4)}/>`,
 onion:(f,r)=>`<path d="M-9 4Q0 -10 9 4" fill="none" stroke="${f}" stroke-width="3"/><path d="M-6 5Q0 -5 6 5" fill="none" stroke="${lt(f,.5)}" stroke-width="1.8"/>`,
 tom:(f,r)=>`<rect x="-7" y="-7" width="14" height="14" rx="4" fill="${f}"/><circle cx="-2" cy="-2" r="2.2" fill="#fff"${O(.35)}/>`,
 corn:(f,r)=>`<rect x="-7" y="-6" width="14" height="12" rx="4.5" fill="${f}"/><rect x="-5" y="-4.5" width="6" height="3" rx="1.5" fill="#fff"${O(.45)}/>`,
 bean:(f,r)=>`<path d="M-9 -1Q-8 -7 0 -6Q8 -6 9 0Q8 6 1 5Q-2 3 -5 5Q-9 5 -9 -1Z" fill="${f}"/>`+E(-2,-3,3.5,1.4,0,'#fff',O(.3)),
 chick:(f,r)=>`<circle r="8.5" fill="${f}"/><path d="M-2 -8Q1 -11 3 -7" fill="none" stroke="${dk(f,.25)}" stroke-width="1.4"/><circle cx="-3" cy="-2" r="2.5" fill="#fff"${O(.35)}/>`,
 eye:(f,r)=>`<ellipse rx="9" ry="6.4" fill="${f}"/><ellipse cx="2" rx="2.6" ry="2" fill="#2b2320"/>`,
 sprout:(f,r)=>`<path d="M2 1Q9 0 10 -6" fill="none" stroke="#f1edcf" stroke-width="2" stroke-linecap="round"/><ellipse rx="7" ry="5" fill="${f}"/><ellipse cx="-2" cy="-1.5" rx="2.6" ry="1.2" fill="#fff"${O(.35)}/>`,
 pnut:(f,r)=>`<circle cx="-3.6" r="5.2" fill="${f}"/><circle cx="3.6" r="5" fill="${f}"/><circle cx="-4.5" cy="-1.5" r="1.6" fill="#fff"${O(.35)}/>`,
 alm:(f,r)=>`<path d="M-10 0Q-2 -6 10 0Q-2 6 -10 0Z" fill="${f}"/><path d="M-6 -1Q0 -3 6 -1" stroke="${dk(f,.25)}" stroke-width=".9" fill="none"/>`,
 cash:(f,r)=>`<path d="M-8 -4Q-10 6 0 7Q9 6 8 -3Q6 -6 4 -3Q3 2 0 2Q-3 2 -4 -3Q-6 -7 -8 -4Z" fill="${f}"/>`,
 wal:(f,r)=>`<path d="${blobD(8.5,7.5,r,8,.12)}" fill="${f}"/><path d="M0 -7V7M-5 -3Q-2 0 -5 3M5 -3Q2 0 5 3" stroke="${dk(f,.3)}" stroke-width="1.2" fill="none"/>`,
 mak:(f,r)=>`<circle r="9" fill="${f}"/>`+C(-3,-3,3,'#fff',O(.55))+C(3,2,1.6,'#b88d5c',O(.7))+C(-1,5,1.1,'#b88d5c',O(.6)),
 pearl:(f,r)=>`<circle r="8" fill="${f}"${ST('#d9d2bd',.8)}/><circle cx="-2.6" cy="-2.6" r="2.6" fill="#fff"${O(.85)}/>`,
 seed:(f,r)=>`<ellipse rx="10" ry="6" fill="${f}"/>`,
 rchil:(f,r)=>`<path d="M-9 0Q0 -5 9 -1Q0 4 -9 0Z" fill="${f}"/>`,
 gchil:(f,r)=>`<rect x="-10" y="-2" width="20" height="4" rx="2" fill="${f}"/><circle cx="-1" r="1.2" fill="#f2eccf"/>`,
 aril:(f,r)=>`<path d="M0 -9L8 -3L6 7L-6 7L-8 -3Z" fill="${f}" stroke-linejoin="round"${ST(f,2.5)}/><circle cx="-2.5" cy="-2.5" r="2.4" fill="#fff"${O(.55)}/>`,
 slice:(f,r,o)=>`<circle r="9.5" fill="${f}"/><circle r="7.6" fill="${o||lt(f,.5)}"/>`+[0,60,120,180,240,300].map(a=>E(Math.cos(a/57.3)*3.6,Math.sin(a/57.3)*3.6,1.4,.8,a,dk(o||f,.25))).join(''),
 tslice:(f,r)=>`<circle r="9.5" fill="${f}"/><circle r="7.2" fill="${lt(f,.15)}"/>`+[30,150,270].map(a=>E(Math.cos(a/57.3)*4,Math.sin(a/57.3)*4,3.2,2.2,a,'#f6b2a0')).join('')+`<circle r="1.8" fill="${dk(f,.1)}"/>`,
 lemon:(f,r)=>`<path d="M-10 2A10 10 0 0 1 10 2Z" fill="${f}"/><path d="M-8 1.4A8 8 0 0 1 8 1.4Z" fill="${lt(f,.55)}"/><path d="M0 1.4L-5 -4.8M0 1.4L0 -6.6M0 1.4L5 -4.8" stroke="${f}" stroke-width=".9"/>`,
 crt:(f,r)=>`<circle r="8.5" fill="${f}"/><circle r="5" fill="${lt(f,.25)}"/><circle r="2" fill="${lt(f,.45)}"/>`,
 farsan:(f,r)=>`<path d="M-9 0Q-4 -6 0 0T9 0" fill="none" stroke="${f}" stroke-width="3.4" stroke-linecap="round"/>`,
 puff:(f,r)=>`<path d="${blobD(7,4.5,r,6,.25)}" fill="${f}"${ST('#e6dcc0',.7)}/>`,
 shreds:(f,r)=>`<path d="M-8 -3H6M-6 1H8M-8 5H3" stroke="${f}" stroke-width="2" stroke-linecap="round"/>`,
 grain:(f,r)=>`<ellipse rx="10" ry="3.6" fill="${f}"/>`,
 flake:(f,r)=>`<path d="${blobD(9,6,r,6,.28)}" fill="${f}"/>`,
 ribbon:(f,r)=>`<path d="M-10 0Q-5 -6 0 0T10 0" fill="none" stroke="#fff6d8" stroke-width="3.2" stroke-linecap="round"/><path d="M-6 -1Q-3 -4 0 -1" fill="none" stroke="#f5c84a" stroke-width="1.6" stroke-linecap="round"/>`,
 noodle:(f,r)=>`<path d="M-10 0Q-5 -5 0 0T10 0" fill="none" stroke="${f}" stroke-width="2.6" stroke-linecap="round"/>`,
 ghee:(f,r)=>`<circle r="8" fill="#f6c443"${O(.55)}/><circle cx="-2" cy="-2" r="2.6" fill="#fff"${O(.5)}/>`,
 dot:(f,r)=>`<circle r="9" fill="${f}"/>`,
 berry:(f,r)=>`<path d="M0 9Q-9 2 -7 -4Q-4 -8 0 -5Q4 -8 7 -4Q9 2 0 9Z" fill="${f}"/><path d="M-5 -6Q0 -10 5 -6Q0 -4 -5 -6Z" fill="#3f8a32"/>`+[[-3,0],[2,1],[0,4],[3,-2],[-2,-3]].map(([x,y])=>C(x,y,.8,'#f6dd7a')).join(''),
 chunk:(f,r)=>`<path d="M-8 -6L6 -8L9 5L-5 8Z" fill="${f}" stroke-linejoin="round"${ST(f,3)}/><path d="M-5 -4L4 -5" stroke="#fff" stroke-width="1.6"${O(.4)} stroke-linecap="round"/>`,
};
// piece spec "type:color:count:size" -> scatter
function pcs(spec,rnd,cx,cy,r,dense){const k=Math.max(.6,Math.min(dense?1.7:1.35,r/(dense?21:25)));return spec.map(p=>{const[t,col,n,sz]=p.split(':'),cnt=Math.max(1,Math.round((+n||6)*(t==='lemon'?1:k))),s=(+sz||1)*r*(dense?.13:.12),f=PC[t]||PC.dot,o=t==='ring'?lt(col,.45):t==='slice'&&col==='#5d8f35'?'#eaf2c9':'';
 return scatter(rnd,cx,cy,r*.78,cnt,s*(dense?1.35:1.8),(x,y)=>G(x,y,rnd()*360,s/10,f(jit(col,rnd,.07),rnd,o)))}).join('')}
const tadka=(rnd,cx,cy,r)=>scatter(rnd,cx,cy,r*.62,13,r*.1,(x,y)=>E(x,y,r*.055,r*.022,rnd()*180,'#4a2a12'))+scatter(rnd,cx,cy,r*.55,3,r*.3,(x,y)=>G(x,y,rnd()*360,r*.017,PC.rchil('#b8261b')))+scatter(rnd,cx,cy,r*.55,2,r*.34,(x,y)=>G(x,y,rnd()*360,r*.024,PC.leaf('#2d5e22')));
const cori=(rnd,cx,cy,r,n=5)=>scatter(rnd,cx,cy,r*.7,n,r*.22,(x,y)=>G(x,y,rnd()*360,r*.0095,PC.cori('#3c8a3a')));
const swirl=(cx,cy,r,col='#fbf6ea')=>`<path d="M${R(cx-r*.42)} ${R(cy+r*.05)}C${R(cx-r*.3)} ${R(cy-r*.3)} ${R(cx+r*.05)} ${R(cy-r*.32)} ${R(cx+r*.12)} ${R(cy-r*.08)}S${R(cx-r*.12)} ${R(cy+r*.26)} ${R(cx+r*.1)} ${R(cy+r*.28)}S${R(cx+r*.45)} ${R(cy+r*.05)} ${R(cx+r*.4)} ${R(cy-r*.15)}" fill="none" stroke="${col}" stroke-width="${R(r*.05)}" stroke-linecap="round"${O(.78)}/>`;
const garn=(L,rnd,cx,cy,r)=>(L.tadka?tadka(rnd,cx,cy,r):'')+(L.cream?swirl(cx+r*.08,cy-r*.05,r):'')+(L.butter?`<rect x="${R(cx-r*.16)}" y="${R(cy-r*.2)}" width="${R(r*.32)}" height="${R(r*.28)}" rx="${R(r*.07)}" fill="#fbe7a0"${ST('#e9c968',R(r*.02))}/>`:'')+(L.ghee?scatter(rnd,cx,cy,r*.55,4,r*.2,(x,y)=>G(x,y,0,r*.01,PC.ghee())):'')+(L.cori!==0?cori(rnd,cx,cy,r,L.cori||(L.k==='liq'?4:3)):'')+(L.lemon?G(cx+r*.45,cy+r*.35,-30,r*.03,PC.lemon('#f4cf3a')):'');

// ---- fills (draw inside a circle r)
const FILL={
 liq:(L,rnd)=>(cx,cy,r)=>C(cx,cy,r,L.c)+C(cx,cy,r,'none',ST(dk(L.c,.16),R(r*.16))+O(.45))+scatter(rnd,cx,cy,r*.7,5,r*.3,(x,y)=>E(x,y,r*.24,r*.14,rnd()*180,dk(L.c,.08),O(.45)))+`<path d="M${R(cx-r*.55)} ${R(cy+r*.2)}Q${R(cx-r*.1)} ${R(cy+r*.45)} ${R(cx+r*.45)} ${R(cy+r*.18)}" fill="none" stroke="${lt(L.c,.25)}" stroke-width="${R(r*.05)}" stroke-linecap="round"${O(.55)}/>`+scatter(rnd,cx,cy,r*.8,6,r*.16,(x,y)=>C(x,y,r*(.03+rnd()*.03),mix(L.c,'#e8891a',.45),O(.45)))+C(cx,cy,r,'url(#aHi)')+(L.p?pcs(L.p,rnd,cx,cy,r*.92,0):'')+garn(L,rnd,cx,cy,r),
 dry:(L,rnd)=>(cx,cy,r)=>C(cx,cy,r,L.c)+scatter(rnd,cx,cy,r*.9,16,r*.13,(x,y)=>C(x,y,r*(.035+rnd()*.03),dk(L.c,.18),O(.5)))+(L.p?pcs(L.p,rnd,cx,cy,r,1):'')+C(cx,cy,r,'url(#aHi)',O(.6))+garn(L,rnd,cx,cy,r),
 grain:(L,rnd)=>(cx,cy,r)=>{let s=C(cx,cy,r,L.c);const gc=L.gc||lt(L.c,.3),n=L.n||64,z=r*(L.sz||.085);for(let i=0;i<n;i++){const a=rnd()*6.2832,d=Math.sqrt(rnd())*r*.9;s+=L.round?C(cx+Math.cos(a)*d,cy+Math.sin(a)*d,z*.55,jit(gc,rnd,.12)):E(cx+Math.cos(a)*d,cy+Math.sin(a)*d,z,z*.38,rnd()*180,jit(gc,rnd,.12))}
  return s+(L.p?pcs(L.p,rnd,cx,cy,r,0):'')+C(cx,cy,r,'url(#aBr)')+garn(L,rnd,cx,cy,r)},
};

// ---- vessels
const shadow=(cx,cy,r,o=.14)=>C(cx+r*.05,cy+r*.1,r*1.03,'#1b2a22',O(o));
const rim=(cx,cy,r)=>`<path d="M${R(cx+Math.cos(3.5)*r)} ${R(cy+Math.sin(3.5)*r)}A${R(r)} ${R(r)} 0 0 1 ${R(cx+Math.cos(4.9)*r)} ${R(cy+Math.sin(4.9)*r)}" fill="none" stroke="#fff" stroke-width="${R(r*.06)}" stroke-linecap="round"${O(.85)}/>`;
const katori=(cx,cy,r,fill)=>shadow(cx,cy,r)+C(cx,cy,r,'url(#aSt)',ST('#97a2a8',R(r*.025)))+C(cx,cy,r*.87,'url(#aStI)')+fill(cx,cy,r*.8)+C(cx,cy,r*.8,'url(#aSh)')+rim(cx,cy,r*.935);
const plate=(cx,cy,r,inner)=>shadow(cx,cy,r,.12)+C(cx,cy,r,'url(#aPl)',ST('#d6d0c4',R(r*.012)))+C(cx,cy,r*.74,'none',ST('#e6e1d6',R(r*.014)))+inner;
const thaliV=(cx,cy,r,inner)=>shadow(cx,cy,r,.16)+C(cx,cy,r,'url(#aTh)',ST('#95a0a6',R(r*.012)))+C(cx,cy,r*.9,'none',ST('#c2cacf',R(r*.016)))+inner+rim(cx,cy,r*.95);
const leafV=(cx,cy,w,h,a,inner)=>G(cx,cy,a,1,`<path d="M${-w} ${-h*.8}Q${-w} ${-h} ${-w*.8} ${-h}H${w*.85}Q${w} ${-h*.9} ${w} ${-h*.6}V${h*.7}Q${w} ${h} ${w*.8} ${h}H${-w*.85}Q${-w} ${h} ${-w} ${h*.75}Z" fill="#3d8b3d"/>`+[...Array(9)].map((_,i)=>{const x=-w*.85+i*w*.21;return`<path d="M${R(x)} 0L${R(x+w*.16)} ${-h*.95}M${R(x)} 0L${R(x+w*.16)} ${h*.95}" stroke="#2f7533" stroke-width=".7"${O(.6)}/>`}).join('')+`<path d="M${-w} 0H${w}" stroke="#7fbf62" stroke-width="${R(h*.07)}"/>`)+inner;
const glassV=(cx,cy,r,col,L,rnd)=>shadow(cx,cy,r,.12)+C(cx,cy,r,'url(#aGl)',ST('#b9c5ca',R(r*.03)))+C(cx,cy,r*.82,col)+C(cx,cy,r*.82,'url(#aHi)')+scatter(rnd,cx,cy,r*.6,L.specks?7:5,r*.16,(x,y)=>L.specks?C(x,y,r*.035,'#3c8a3a'):C(x,y,r*.05,lt(col,.4),O(.8)))+`<path d="M${R(cx+r*.1)} ${R(cy-r*.1)}L${R(cx+r*.95)} ${R(cy-r*1.05)}" stroke="${L.straw||'#e95b4b'}" stroke-width="${R(r*.12)}" stroke-linecap="round"/>`;
const cocoV=(cx,cy,r)=>shadow(cx,cy,r)+C(cx,cy,r,'#6aa33a')+C(cx,cy,r*.82,'#c9dc8a')+C(cx,cy,r*.68,'#fbfbf4')+C(cx,cy,r*.55,'#e8f1ee')+C(cx,cy,r*.55,'url(#aHi)')+`<path d="M${R(cx+r*.05)} ${R(cy)}L${R(cx+r*.9)} ${R(cy-r*1.05)}" stroke="#f2b705" stroke-width="${R(r*.11)}" stroke-linecap="round"/>`;

// ---- flat items on a plate (x,y = centre, s = radius)
const FLAT={
 roti:(x,y,s,c,rnd)=>`<g transform="translate(${R(x)} ${R(y)})"><path d="${blobD(s,s,rnd,11,.035)}" fill="${c}"${ST(dk(c,.15),R(s*.03))}/></g>`+C(x,y,s*.95,'url(#aHi)',O(.7))+scatter(rnd,x,y,s*.8,9,s*.2,(px,py)=>E(px,py,s*(.05+rnd()*.07),s*(.04+rnd()*.04),rnd()*180,dk(c,.38),O(.5))),
 para:(x,y,s,c,rnd)=>FLAT.roti(x,y,s,c,rnd)+[.3,.55,.8].map(k=>C(x,y,s*k,'none',ST(dk(c,.2),R(s*.03))+O(.45))).join('')+scatter(rnd,x,y,s*.7,5,s*.28,(px,py)=>E(px,py,s*.12,s*.07,rnd()*180,'#fbe08a',O(.75))),
 thep:(x,y,s,c,rnd)=>FLAT.roti(x,y,s,c,rnd)+scatter(rnd,x,y,s*.82,12,s*.15,(px,py)=>C(px,py,s*.035,'#4f8a2e',O(.8))),
 bhak:(x,y,s,c,rnd)=>`<g transform="translate(${R(x)} ${R(y)})"><path d="${blobD(s,s,rnd,10,.05)}" fill="${c}"${ST(dk(c,.2),R(s*.05))}/></g>`+C(x,y,s*.9,'url(#aBr)')+scatter(rnd,x,y,s*.7,5,s*.3,(px,py)=>`<path d="M${R(px-s*.12)} ${R(py)}l${R(s*.1)} ${R(-s*.06)}l${R(s*.1)} ${R(s*.05)}" stroke="${dk(c,.3)}" stroke-width="${R(s*.025)}" fill="none"/>`)+scatter(rnd,x,y,s*.8,6,s*.2,(px,py)=>C(px,py,s*.04,dk(c,.35),O(.5))),
 dosa:(x,y,s,c,rnd)=>G(x,y,-22,s/10,`<path d="M-16 -2.6Q-16 -4.2 -12 -4.4L12 -5.6Q16 -5.6 16 0Q16 5.6 12 5.6L-12 4.4Q-16 4.2 -16 2.6Z" fill="${c}"${ST(dk(c,.28),.55)}/><path d="M-13 -2.6L13 -3.6" stroke="${lt(c,.4)}" stroke-width="1.6" stroke-linecap="round"${O(.7)}/>`+[...Array(16)].map(()=>E(-13+rnd()*26,(rnd()-.5)*7,.5+rnd()*.8,.3+rnd()*.4,rnd()*180,dk(c,.38),O(.55))).join('')+`<path d="M12.5 -4.6Q15 0 12.5 4.6" fill="none" stroke="${dk(c,.35)}" stroke-width=".8"/><path d="M14.2 -3Q15.6 0 14.2 3" fill="none" stroke="${dk(c,.25)}" stroke-width=".6"/>`),
 idli:(x,y,s,c,rnd)=>C(x+s*.06,y+s*.1,s,'#1b2a22',O(.1))+C(x,y,s,c,ST('#e2ddcf',R(s*.03)))+C(x,y,s,'url(#aBr)')+C(x,y,s*.5,'none',ST('#ebe6d8',R(s*.04))),
 utta:(x,y,s,c,rnd)=>C(x,y,s,c,ST(dk(c,.25),R(s*.06)))+C(x,y,s*.9,'url(#aHi)')+pcs(['onion:#b2457e:7:1.1','tom:#d9452f:6:.8','cori:#3c8a3a:5:.9','gchil:#4f9a35:3:.8'],rnd,x,y,s*.85,1),
 chee:(x,y,s,c,rnd)=>`<g transform="translate(${R(x)} ${R(y)})"><path d="${blobD(s,s*.94,rnd,9,.06)}" fill="${c}"${ST(dk(c,.18),R(s*.03))}/></g>`+scatter(rnd,x,y,s*.8,14,s*.14,(px,py)=>C(px,py,s*(.03+rnd()*.03),rnd()<.5?'#4f8a2e':dk(c,.3),O(.75))),
 puri:(x,y,s,c,rnd)=>`<g transform="translate(${R(x)} ${R(y)})"><path d="${blobD(s,s*.96,rnd,9,.05)}" fill="${c}"${ST(dk(c,.25),R(s*.035))}/></g>`+E(x-s*.12,y-s*.15,s*.62,s*.5,-20,lt(c,.35),O(.75))+C(x,y,s,'url(#aBr)')+scatter(rnd,x,y,s*.75,4,s*.3,(px,py)=>C(px,py,s*.05,dk(c,.35),O(.45))),
 pav:(x,y,s,c,rnd)=>[-.48,.48].map(k=>`<rect x="${R(x+k*s-s*.5)}" y="${R(y-s*.48)}" width="${R(s)}" height="${R(s*.96)}" rx="${R(s*.3)}" fill="${c}"${ST(dk(c,.25),R(s*.03))}/>`+E(x+k*s,y-s*.05,s*.32,s*.26,0,lt(c,.4),O(.8))).join('')+`<rect x="${R(x-s)}" y="${R(y-s*.48)}" width="${R(s*2)}" height="${R(s*.96)}" rx="${R(s*.3)}" fill="url(#aBr)"/>`,
 toast:(x,y,s,c,rnd)=>G(x,y,(rnd()-.5)*30,s/10,`<path d="M-8 -9Q-10 -10 -10 -6V8Q-10 10 -8 10H8Q10 10 10 8V-6Q10 -10 7 -9Q5 -11 0 -11Q-5 -11 -8 -9Z" fill="${dk(c,.25)}"/><path d="M-7 -7Q-8 -7.5 -8 -5V7.5H8V-5Q8 -7.5 6 -7Q4 -9 0 -9Q-4 -9 -7 -7Z" fill="${c}"/>`+[[-3,-2],[3,2],[-2,4],[4,-4],[0,0]].map(([a,b])=>C(a,b,.8,dk(c,.2))).join('')),
 sand:(x,y,s,c,rnd)=>G(x,y,(rnd()-.5)*40,s/10,`<path d="M-10 9L10 9L-10 -11Z" fill="${dk(c,.3)}" stroke="${dk(c,.3)}" stroke-width="2" stroke-linejoin="round"/><path d="M-8 7L6 7L-8 -7Z" fill="${c}"/><path d="M-9.5 8.5L9.5 8.5" stroke="#6aa84f" stroke-width="2.2"/><path d="M-9.5 6.8L9 6.8" stroke="#e0553e" stroke-width="1.2"/>`),
 wrap:(x,y,s,c,rnd)=>G(x,y,(rnd()-.5)*30,s/10,`<rect x="-11" y="-5.5" width="20" height="11" rx="5.5" fill="${c}"${ST(dk(c,.2),.6)}/><path d="M-6 -5L-3 5M0 -5L3 5" stroke="${dk(c,.4)}" stroke-width="1.1"${O(.55)}/><circle cx="9" r="5.2" fill="${dk(c,.08)}"/><circle cx="9" r="4.1" fill="#e98a3c"/><circle cx="8" cy="-1" r="1.5" fill="#6aa84f"/><circle cx="10" cy="1.5" r="1.3" fill="#fff4da"/>`),
 avot:(x,y,s,c,rnd)=>FLAT.toast(x,y,s,c,rnd)+`<g transform="translate(${R(x)} ${R(y)})"><path d="${blobD(s*.62,s*.55,rnd,7,.15)}" fill="#8db84a"/></g>`+G(x+s*.1,y,20,s*.055,PC.egg()),
 omel:(x,y,s,c,rnd)=>`<g transform="translate(${R(x)} ${R(y)})"><path d="${blobD(s,s*.9,rnd,9,.08)}" fill="${c}"${ST(dk(c,.15),R(s*.03))}/></g>`+scatter(rnd,x,y,s*.75,6,s*.3,(px,py)=>E(px,py,s*.14,s*.1,rnd()*180,dk(c,.12),O(.5)))+pcs(['caps:#4e9a3a:4:.7','tom:#d9452f:4:.6','onion:#b2457e:4:.8','cori:#3c8a3a:3:.8'],rnd,x,y,s*.85,1),
 egg:(x,y,s,c,rnd)=>G(x,y,rnd()*360,s/10,PC.egg()),
 baat:(x,y,s,c,rnd)=>C(x,y,s,c,ST(dk(c,.3),R(s*.04)))+C(x,y,s,'url(#aBr)')+`<path d="M${R(x-s*.5)} ${R(y-s*.1)}l${R(s*.3)} ${R(-s*.2)}l${R(s*.2)} ${R(s*.25)}l${R(s*.35)} ${R(-s*.15)}" stroke="${dk(c,.4)}" stroke-width="${R(s*.07)}" fill="none" stroke-linecap="round"/>`+C(x+s*.2,y+s*.3,s*.15,'#f6c443',O(.6)),
 dhok:(x,y,s,c,rnd)=>`<rect x="${R(x-s*.8)}" y="${R(y-s*.8)}" width="${R(s*1.6)}" height="${R(s*1.6)}" rx="${R(s*.25)}" fill="${c}"${ST(dk(c,.15),R(s*.04))}/>`+`<rect x="${R(x-s*.8)}" y="${R(y-s*.8)}" width="${R(s*1.6)}" height="${R(s*1.6)}" rx="${R(s*.25)}" fill="url(#aBr)"/>`+scatter(rnd,x,y,s*.6,5,s*.25,(px,py)=>C(px,py,s*.06,'#2a2420'))+G(x+s*.2,y-s*.25,rnd()*180,s*.045,PC.gchil('#4f9a35'))+G(x-s*.3,y+s*.3,0,s*.04,PC.cori('#3c8a3a')),
 lett:(x,y,s,c,rnd)=>`<g transform="translate(${R(x)} ${R(y)})"><path d="${blobD(s,s*.8,rnd,12,.14)}" fill="#9ccc5a"${ST('#6fa83a',R(s*.05))}/><path d="M${-s*.8} 0H${s*.8}" stroke="#d9efb0" stroke-width="${R(s*.06)}"/></g>`+pcs(['char:'+c+':4:1.6','caps:#d2392b:2:1','onion:#b2457e:2:1.2'],rnd,x,y,s*.75,1),
 capsh:(x,y,s,c,rnd)=>C(x,y,s,c,ST(dk(c,.2),R(s*.08)))+C(x,y,s*.78,'#efd7a6')+pcs(['scr:#f3e3bd:6:1.4','tom:#d9452f:3:.9','cori:#3c8a3a:2:1'],rnd,x,y,s*.72,1)+scatter(rnd,x,y,s*.8,3,s*.4,(px,py)=>C(px,py,s*.1,'#3a1a0b',O(.35))),
 fillet:(x,y,s,c,rnd)=>G(x,y,-15+rnd()*30,s/10,`<path d="M-11 0Q-6 -7 4 -6Q10 -4 11 0Q10 4 4 6Q-6 7 -11 0Z" fill="${c}"${ST(dk(c,.25),.6)}/><path d="M-6 -5L-3 5M-1 -6L2 6M4 -5L7 4" stroke="${dk(c,.5)}" stroke-width="1.5" stroke-linecap="round"${O(.6)}/>`)+scatter(rnd,x,y,s*.6,5,s*.2,(px,py)=>C(px,py,s*.04,'#2f6b2a')),
 salmon:(x,y,s,c,rnd)=>G(x,y,-10,s/10,`<path d="M-11 -4Q-8 -8 6 -7Q11 -5 11 2Q10 7 2 7Q-9 7 -11 2Z" fill="${c}"${ST(dk(c,.15),.6)}/><path d="M-6 -6Q-2 0 -6 6M-1 -7Q3 0 -1 7M4 -6Q8 0 4 6" stroke="#fde4d8" stroke-width="1.1" fill="none"/><path d="M-11 -2Q-12 2 -11 4" stroke="#c9c2b8" stroke-width="1.8"/>`),
 tofs:(x,y,s,c,rnd)=>G(x,y,(rnd()-.5)*30,s/10,`<rect x="-10" y="-6" width="20" height="12" rx="2.5" fill="${c}"${ST(dk(c,.15),.6)}/><path d="M-6 -6L-3 6M0 -6L3 6M6 -6L9 6" stroke="#6b4423" stroke-width="1.4"${O(.55)}/>`),
 disc:(x,y,s,c,rnd)=>C(x,y,s,c,ST(dk(c,.25),R(s*.1)))+C(x,y,s*.7,lt(c,.15))+C(x,y,s,'url(#aHi)')+scatter(rnd,x,y,s*.6,3,s*.3,(px,py)=>C(px,py,s*.07,'#b23a1b',O(.6))),
 begn:(x,y,s,c,rnd)=>G(x,y,rnd()*180,s/10,`<ellipse rx="10" ry="7" fill="#5a2b4a"/><ellipse rx="8.6" ry="5.8" fill="${c}"/>`+[[-4,-1],[-1,1],[2,-1],[4,1],[0,-2.5]].map(([a,b])=>C(a,b,.7,'#7a5a2a')).join('')),
};

// ---- looks: how each dish is drawn
const L=(k,o)=>Object.assign({k},o);
const liq=(c,o)=>L('liq',Object.assign({c},o)),dry=(c,p,o)=>L('dry',Object.assign({c,p},o)),grain=(c,o)=>L('grain',Object.assign({c},o)),flat=(t,c,n,o)=>L('flat',Object.assign({t,c,n},o)),combo=(...parts)=>L('combo',{parts}),drink=(c,o)=>L('drink',Object.assign({c},o));
const PAN='cube:#fff3d6',TIK='char:#e48536',CHKC='blob:#a3542b',RICE=grain('#fbf8ef',{gc:'#fffdf8',cori:0,rice:1}),CURD=liq('#f8f5ec',{cori:0}),RAITA=liq('#f4f1e5',{p:['ring:#5d8f35:5:.8'],cori:3}),GCH=liq('#5fa043',{cori:0}),CCH=liq('#efe9d4',{p:['seed:#2a2420:6:.35','leaf:#2d5e22:2:.8'],cori:0}),SAMB=liq('#d0652a',{p:['dstick:#6c8f3a:2:1.2','cube:#ef9a3c:3:.8'],tadka:1}),SALAD=L('salad',{p:['slice:#5d8f35:3','tslice:#d9452f:2','onion:#b2457e:2']});
const DL={dal:liq('#efb33c',{tadka:1}),moong:liq('#f3c64f',{cori:5}),kadhi:liq('#f1d57e',{tadka:1}),rajma:liq('#8f2d22',{p:['bean:#7a2620:9:.9'],cream:1}),chole:liq('#8a4524',{p:['chick:#d9b26a:9:.85','onion:#c67ba8:2']}),pulao:grain('#f8f1dc',{gc:'#fffaf0',p:['pea:#7bb542:6:.6','cube:#f07f2a:5:.55','stick:#5e9e3a:3:.6'],cori:3,rice:1})};
const LOOKS={
 'Vegetable Poha with Peanuts':grain('#f3d45e',{gc:'#f8e38e',v:'plate',p:['pea:#7bb542:6:.6','pnut:#c98b4b:5:.7','cube:#f07f2a:4:.5'],lemon:1}),
 'Rava Upma':grain('#f1e1a6',{gc:'#f8edc6',round:1,n:90,p:['cube:#f07f2a:5:.5','pea:#7bb542:5:.55','leaf:#2d5e22:3:.9','cash:#ead2a0:2:.8'],v:'plate'}),
 'Masala Oats with Vegetables':grain('#d6a35a',{gc:'#e8c187',round:1,n:80,p:['cube:#f07f2a:5:.55','pea:#7bb542:5:.55','tom:#d9452f:4:.55']}),
 'Masala Oats + 2 Boiled Eggs':combo(grain('#d6a35a',{gc:'#e8c187',round:1,n:70,p:['cube:#f07f2a:4:.55','pea:#7bb542:4:.55']}),flat('egg','#fff',2)),
 'Idli Sambar':combo(flat('idli','#f8f5ec',3),SAMB,CCH),
 'Dosa Sambar':combo(flat('dosa','#e2a64c',1),SAMB,CCH),
 'Onion Uttapam with Chutney':combo(flat('utta','#ecc684',1),CCH),
 'Moong Dal Cheela with Green Chutney':combo(flat('chee','#e2c050',2),GCH),
 'Besan Veggie Cheela + Curd':combo(flat('chee','#e6ad48',2),CURD),
 'Vegetable Dalia':grain('#c99a5b',{gc:'#dcb67c',p:['cube:#f07f2a:4:.55','pea:#7bb542:5:.55','stick:#5e9e3a:3:.6']}),
 '2 Boiled Eggs + Multigrain Toast':combo(flat('egg','#fff',4),flat('toast','#c99a5e',2)),
 'Vegetable Omelette + Toast':combo(flat('omel','#f4cb48',1),flat('toast','#d2a56a',2)),
 'Egg Bhurji + Toast':combo(dry('#f2c843',['scr:#f6d65a:10:1.1','tom:#d9452f:4:.6','onion:#b2457e:3']),flat('toast','#d2a56a',2)),
 'Paneer Bhurji + Curd':combo(dry('#f3e2bb',['scr:#fbf0d4:10:1.1','tom:#d9452f:4:.6','caps:#4e9a3a:3:.6']),CURD),
 'Paneer Egg Bhurji':dry('#f1d77a',['scr:#fbf0d4:8:1.1','scr:#f6d65a:6:1','leaf:#2f6e2c:4:.9','tom:#d9452f:3:.6']),
 'Greek Yogurt + Chia + Flax + Fruit':liq('#f8f5ee',{p:['seed:#2a2420:16:.3','seed:#8a5a32:8:.35','cube:#e85a4a:4:.8','cube:#fff2cc:3:.8'],cori:0}),
 'Protein Overnight Oats':grain('#c9a47a',{gc:'#dcc09a',round:1,n:70,p:['slice:#f6edc6:4:1.1','alm:#b87a48:4:.8','seed:#2a2420:8:.3'],cori:0}),
 'Steamed Moong Sprouts with Lemon':dry('#e7e3b8',['sprout:#8fbf4a:16:.75','tom:#d9452f:4:.6','onion:#b2457e:3'],{lemon:1}),
 'Aloo Paratha + Curd':combo(flat('para','#e5ae55',2),CURD,liq('#c9502a',{p:['cube:#e78a2c:5:.7'],cori:0})),
 'Paneer Paratha + Curd':combo(flat('para','#e8b860',2),CURD),
 'Methi Thepla + Curd':combo(flat('thep','#d9b464',3),CURD),
 'Thalipeeth + Curd':combo(flat('bhak','#bf8f52',1,{butter:1}),CURD),
 'Misal Pav':combo(liq('#c8481f',{p:['farsan:#e7b444:9:.9','onion:#b2457e:3','sprout:#8fbf4a:4:.7']}),flat('pav','#e2a24e',1)),
 'Ragi Dosa with Chutney':combo(flat('dosa','#8c5a3c',1),CCH),
 'Pesarattu':combo(flat('dosa','#b9ae4a',1),liq('#e8d9b0',{cori:0})),
 'Vegetable Sandwich (Multigrain)':flat('sand','#d9b27a',2),
 'Vegetable Egg Sandwich':flat('sand','#e2bd84',2),
 'Oats Vegetable Uttapam':combo(flat('utta','#d9b272',1),liq('#d2512e',{cori:0})),
 'Spicy Paneer Oats Upma':grain('#e3c27a',{gc:'#efd59e',round:1,n:70,p:[PAN+':5:.8','pea:#7bb542:4:.55','cube:#f07f2a:3:.5']}),
 'Avocado Egg Toast':flat('avot','#d2a56a',2),
 'Luchi + Aloo Dum':combo(flat('puri','#f1d9a0',3),liq('#c4512a',{p:['cube:#efc05a:6:1']})),
 'Chole Bhature':combo(flat('puri','#e8b25a',2,{big:1}),DL.chole),
 'Puri Bhaji':combo(flat('puri','#e3a64a',3),dry('#ebc25a',['cube:#f2cf6a:9:1','leaf:#2d5e22:2:.8'])),
 'Sabudana Khichdi + Curd':combo(grain('#efe9da',{gc:'#f7f4ea',round:1,n:60,sz:.12,p:['pnut:#c98b4b:6:.7','cube:#efc05a:4:.6','gchil:#4f9a35:2:.7']}),CURD),
 'Kuttu Cheela + Curd':combo(flat('chee','#9c7b5a',2),CURD),
 'Kuttu Dosa + Aloo Sabzi + Curd':combo(flat('dosa','#8e6e4e',1),dry('#e9bf5a',['cube:#f2cf6a:8:1']),CURD),
 'Makhana Kheer (no sugar)':liq('#f3e6c8',{p:['mak:#f4eedd:6:1.1','alm:#c99a62:4:.7'],cori:0}),
 'Shakarkandi Chaat with Peanuts':dry('#e2a35a',['cube:#ea8a38:9:1','pnut:#c98b4b:5:.7'],{lemon:1}),
 'Samak Khichdi + Cucumber Raita':combo(grain('#ece2c0',{gc:'#f6efd8',round:1,n:80,p:['cube:#efc05a:4:.6','pnut:#c98b4b:4:.6']}),RAITA),
 'Fruit Chaat + Roasted Makhana':combo(dry('#f1d9b0',['cube:#f48c2b:5:.9','cube:#f3e4b0:4:.8','aril:#c81e3a:6:.55'],{cori:0}),dry('#efe6d0',['mak:#f4eedd:8:1'],{cori:0})),
 'Lauki Peanut Curry + Cucumber Raita':combo(liq('#d9c77a',{p:['cube:#cbdda0:6:.85','pnut:#c98b4b:4:.6']}),RAITA),
 'Coconut Water + Curd + Roasted Peanuts':combo(drink('#e8f1ee',{t:'coco'}),CURD,dry('#d9a86a',['pnut:#c98b4b:9:.8'],{cori:0})),
 'Vrat Paneer Tikka + Cucumber':combo(dry('#f0c48a',[TIK+':6:1.15'],{cori:2}),SALAD),
 'Rajgira Roti + Aloo Tamatar':combo(flat('roti','#d9b07a',2),liq('#c8502c',{p:['cube:#efc05a:6:.9']})),
 'Lauki Raita + Roasted Makhana + Cucumber':combo(liq('#f2efe2',{p:['shred:#b9d48a:6:.8'],cori:3}),dry('#efe6d0',['mak:#f4eedd:8:1'],{cori:0}),SALAD),
 'Vrat Fruit & Nut Bowl':dry('#f1dfb5',['slice:#f6edc6:5:1','cube:#e85a4a:4:.8','alm:#b87a48:4:.7','wal:#9b6b3e:3:.8'],{cori:0}),
 'Tofu Veggie Scramble':dry('#efe2b4',['scr:#f6eed2:10:1.1','caps:#4e9a3a:3:.6','tom:#d9452f:3:.6']),
 'Besan Cheela with Green Chutney':combo(flat('chee','#e6ad48',2),GCH),
 'Grilled Chicken':combo(L('grill',{t:'grc',c:'#c98545',n:3}),SALAD),
 'Tandoori Chicken':combo(L('grill',{t:'leg',c:'#c9452a',n:3}),liq('#5fa043',{cori:0})),
 'Lemon Pepper Chicken':L('grill',{t:'grc',c:'#d9a45a',n:3,pepper:1,lemon:1}),
 'Home-style Chicken Curry':liq('#8e3e22',{p:[CHKC+':6:1.15']}),
 'Butter Chicken':liq('#df7a35',{p:['blob:#c4683a:5:1.1'],cream:1}),
 'Chicken Sukka':dry('#7a3b1e',['blob:#8c4520:8:1.1','shreds:#fbf6ea:5:.8','leaf:#2d5e22:3:.8'],{cori:0}),
 'Chicken Chettinad':liq('#7e2e1c',{p:['blob:#8c3d22:6:1.1','leaf:#2d5e22:3:.9']}),
 'Tawa Fish':combo(L('grill',{t:'fillet',c:'#d0782e',n:2,lemon:1}),SALAD),
 'Grilled Garlic-Herb Fish':L('grill',{t:'fillet',c:'#e7b070',n:2,lemon:1}),
 'Light Fish Curry':liq('#d9772f',{p:['fish:#ecb27a:5:1.1']}),
 'Coconut Fish Curry':liq('#e8a93e',{p:['fish:#f1c28c:5:1.1','leaf:#2d5e22:3:.9'],cori:0}),
 'Macher Jhol':liq('#e39b33',{p:['fish:#e9a66a:4:1.1','cube:#f2cf6a:3:.9']}),
 'Prawn Masala':liq('#b9411f',{p:['prawn:#f08c5a:6:1.1']}),
 'Grilled Salmon':L('grill',{t:'salmon',c:'#f08a64',n:1,lemon:1}),
 'Paneer Bhurji':dry('#f3e2bb',['scr:#fbf0d4:10:1.1','tom:#d9452f:4:.6','caps:#4e9a3a:3:.6']),
 'Air-fried Paneer Tikka':combo(L('grill',{t:'tikk',c:'#e48536',n:6}),liq('#5fa043',{cori:0})),
 'Palak Paneer':liq('#3f7a2e',{p:[PAN+':6:1'],cream:1,cori:0}),
 'Paneer Tikka Masala':liq('#c9502b',{p:[TIK+':5:1.05'],cream:1}),
 'Matar Paneer':liq('#c25a2a',{p:[PAN+':5:.95','pea:#7bb542:7:.6']}),
 'Paneer Capsicum Stir-fry':dry('#e5c48a',[PAN+':6:1','caps:#4e9a3a:4:.85','caps:#d2392b:3:.85','onion:#b2457e:2']),
 'Stuffed Capsicum with Paneer':flat('capsh','#4e9a3a',3),
 'Egg Curry':liq('#b8452a',{p:['egg:#fff:3:1.5']}),
 'Egg Bhurji':dry('#f2c843',['scr:#f6d65a:10:1.1','tom:#d9452f:4:.6','onion:#b2457e:3']),
 'Soya Chunks Curry':liq('#8b4524',{p:['soy:#b98a55:7:1']}),
 'Tofu Vegetable Stir-fry':dry('#e9d7a6',['cube:#f6f0dd:6:1','caps:#4e9a3a:3:.8','stick:#5e9e3a:3:.7','cube:#f07f2a:3:.55']),
 'Grilled Tofu':combo(L('grill',{t:'tofs',c:'#efe3c2',n:3}),SALAD),
 'Kala Chana Masala':liq('#6a3420',{p:['chick:#5b3a29:10:.75']}),
 'Chole Masala':DL.chole,'Rajma Masala':DL.rajma,
 'Mutton Curry':liq('#6e2a1a',{p:['chunk:#7a3a22:5:1.25'],ghee:1}),
 'Moong Dal':DL.moong,'Toor Dal Tadka':DL.dal,'Masoor Dal':liq('#e89446',{cori:5}),'Chana Dal':liq('#e3a533',{p:['chick:#eec25a:6:.5'],tadka:1}),
 'Palak Dal':liq('#9aa23c',{p:['leaf:#2f6e2c:5:.8']}),'Methi Moong Dal':liq('#e7c04b',{p:['leaf:#4c8a33:7:.55']}),
 'Dal Makhani':liq('#6e3622',{cream:1,butter:1,cori:0}),'Mixed Vegetable Sambar':SAMB,'Light Kadhi':DL.kadhi,
 'Varan (Maharashtrian dal)':liq('#f3d06a',{ghee:1,cori:0}),'Amti':liq('#d78a32',{p:['shreds:#fbf6ea:4:.8'],cori:4}),'Panchmel Dal':liq('#d9a13a',{p:['chick:#eec25a:4:.45','bean:#3a2a22:4:.45'],tadka:1}),
 'Lobia Curry':liq('#a65a2c',{p:['eye:#efe3c7:9:.8']}),
 'Lauki Sabzi':dry('#c9d79a',['cube:#d6e4ab:10:.95']),'Lauki Chana Dal Sabzi':dry('#d4cf8a',['cube:#d6e4ab:8:.95','chick:#eec25a:6:.5']),
 'Bhindi Sabzi':dry('#6e8e3a',['ring:#4f8a35:12:.85','onion:#b2457e:3']),'French Beans & Carrot Sabzi':dry('#8daa5a',['stick:#5e9e3a:9:.75','cube:#f07f2a:7:.55']),
 'Cauliflower & Peas Sabzi':dry('#e7c66a',['flo:#f4edd6:6:1.15','pea:#7bb542:7:.55']),'Tinda Sabzi':dry('#c6c77e',['semi:#a9c46e:8:1']),'Turai Sabzi':dry('#a9bf6e',['semi:#7ea65a:9:.95']),
 'Baingan Bharta':dry('#7a5244',['scr:#8a5f4c:8:1','onion:#b2457e:3','tom:#d9452f:3:.6']),'Cabbage Peas Sabzi':dry('#d9e3a6',['shred:#e6eec4:12:.9','pea:#7bb542:6:.55']),
 'Gawar Sabzi':dry('#7c9a48',['stick:#6fa247:10:.6']),'Pumpkin Sabzi':dry('#e88b35',['cube:#f1953a:9:1']),'Karela Sabzi':dry('#5b7a34',['bitter:#3d7a2f:9:.9','onion:#b2457e:3']),
 'Methi Aloo':dry('#c8b54e',['cube:#efc05a:8:.9','leaf:#3f7d2c:8:.55']),'Aloo Gobi':dry('#e8be52',['cube:#f2cf6a:6:.85','flo:#f4edd6:5:1']),
 'Sarson ka Saag':liq('#3f6b26',{butter:1,cori:0}),'Beans Poriyal':dry('#86ad56',['stick:#5e9e3a:10:.5','shreds:#fbf6ea:5:.7','seed:#2a2420:6:.3'],{cori:0}),
 'Cabbage Thoran':dry('#e2e6b0',['shred:#eef1c8:12:.9','shreds:#fbf6ea:5:.7','leaf:#2d5e22:2:.8'],{cori:0}),
 'Drumstick Masala':liq('#b8542a',{p:['dstick:#6c8f3a:6:1.2']}),'Mushroom Masala':liq('#8e4a28',{p:['mush:#d9c3a5:7:1']}),
 'Sauteed Mushrooms & Spinach':dry('#5c6e3a',['mush:#d9c3a5:6:1','leaf:#2f6e2c:7:.9'],{cori:0}),
 'Stir-fried Vegetables':dry('#b9b66a',['caps:#4e9a3a:3:.8','caps:#d2392b:3:.8','caps:#f2c12e:2:.8','stick:#5e9e3a:3:.6','cube:#f07f2a:3:.55']),
 'Steamed Vegetables':dry('#dce4c2',['flo:#4e8f35:4:1','crt:#f07f2a:5:.8','stick:#5e9e3a:4:.6'],{cori:0}),
 'Grilled Vegetables':L('grill',{t:'veg',c:'#4e9a3a',n:1}),'Grilled Zucchini & Bell Peppers':L('grill',{t:'veg',c:'#5c8f3a',n:1,zuc:1}),
 'Raw Banana Fry':flat('disc','#e2b04e',5),'Begun Bhaja':flat('begn','#d9a84e',4),
 'Multigrain Roti':flat('roti','#c99a5e',2),'Phulka (wheat roti)':flat('roti','#e0b474',2),'Steamed Rice (small bowl)':RICE,'Brown Rice (small bowl)':grain('#cfa877',{gc:'#dcbc90',cori:0,rice:1}),
 'Jowar Bhakri':flat('bhak','#eadbb8',1),'Bajra Roti':flat('bhak','#b8a88a',1),'Ragi Roti':flat('roti','#8e5e44',2),
 'Cucumber Salad':L('salad',{p:['slice:#5d8f35:6']}),'Green Salad':SALAD,'Curd':CURD,'Cucumber Raita':RAITA,
 'Beetroot Salad':dry('#a8285a',['cube:#9c1e4a:9:.9'],{lemon:1}),'Roasted Makhana':dry('#efe6d0',['mak:#f4eedd:9:1'],{cori:0}),
 'Sprouts Chaat':dry('#e7e3b8',['sprout:#8fbf4a:12:.75','tom:#d9452f:5:.6','onion:#b2457e:3'],{lemon:1}),'Buttermilk (Chaas)':drink('#f4f2e8',{specks:1}),
 'Vegetable Khichdi + Kadhi':combo(grain('#e9c25a',{gc:'#f3d987',p:['pea:#7bb542:5:.55','cube:#f07f2a:4:.5'],ghee:1,cori:0}),DL.kadhi),
 'Dal Khichdi + Cucumber Raita':combo(grain('#edc960',{gc:'#f5dc8f',ghee:1,cori:0}),RAITA),
 'Vegetable Pulao + Raita':combo(DL.pulao,RAITA),'Quinoa Veg Pulao + Moong Dal':combo(grain('#e9dfc2',{gc:'#f4ecd6',round:1,n:110,sz:.07,p:['pea:#7bb542:5:.5','cube:#f07f2a:4:.5']}),DL.moong),
 'Rajma Chawal':combo(RICE,DL.rajma),'Kadhi Chawal':combo(RICE,DL.kadhi),
 'Curd Rice':grain('#f5f2e7',{gc:'#fffdf6',p:['aril:#c81e3a:4:.5','leaf:#2d5e22:3:.8','seed:#2a2420:6:.3'],cori:0}),
 'Sambar Rice':grain('#d9893c',{gc:'#e8a55e',p:['cube:#ef9a3c:4:.6','dstick:#6c8f3a:2:.8'],cori:3}),
 'Bisi Bele Bath':grain('#c9692e',{gc:'#dd8a4a',p:['cash:#ead2a0:4:.7','pea:#7bb542:4:.5'],ghee:1,cori:0}),
 'Lemon Rice + Curd':combo(grain('#f2cf44',{gc:'#f8e07a',p:['pnut:#c98b4b:5:.6','leaf:#2d5e22:3:.8'],cori:0,rice:1}),CURD),
 'Rasam Rice + Beans Poriyal':combo(RICE,liq('#c9472c',{cori:5}),dry('#86ad56',['stick:#5e9e3a:9:.5','shreds:#fbf6ea:4:.7'],{cori:0})),
 'Chicken Biryani + Raita':combo(grain('#f6ead0',{gc:'#fff9ec',p:['blob:#b5602e:4:1','grain:#f0a030:8:.6','onion:#8a4a20:4'],cori:0,mint:1,rice:1}),RAITA),
 'Chicken Tikka Roll':flat('wrap','#e6c68e',2),'Paneer Tikka Roll':flat('wrap','#e9cc96',2),
 'Mediterranean Chicken Bowl':L('bowl',{seg:[['#c98545','grill'],['#7fb24a','noodle'],['#d9b26a','chick'],['#5d8f35','slice'],['#d9452f','tom'],['#fbfaf4','cube']]}),
 'Paneer Peri-Peri Lettuce Cups':flat('lett','#e2703a',3),
 'Mushroom & Paneer Rice Bowl':L('bowl',{seg:[['#fbf8ef','grain'],['#cdb390','mush'],['#fff3d6','cube'],['#4e9a3a','caps'],['#5e9e3a','stick'],['#5d8f35','slice']]}),
 'Fish Curry Rice':combo(RICE,liq('#d9772f',{p:['fish:#ecb27a:4:1.1']})),
 'Grilled Fish with Paneer Salad':combo(L('grill',{t:'fillet',c:'#d99a52',n:1,lemon:1}),L('salad',{p:['cube:#fff3d6:4','slice:#5d8f35:3','tslice:#d9452f:2']})),
 'Pithla Bhakri':combo(liq('#edc04b',{cori:5}),flat('bhak','#eadbb8',2)),'Zunka Bhakri + Thecha':combo(dry('#e3b648',['scr:#ecc560:9:1','onion:#b2457e:3']),flat('bhak','#eadbb8',1),GCH),
 'Dal Baati':combo(flat('baat','#c98c4a',4),DL.dal),'Litti Chokha':combo(flat('baat','#a8733e',4),dry('#9c6b4e',['scr:#a87658:8:1','onion:#b2457e:3','gchil:#4f9a35:2:.8'])),
 'Pav Bhaji':combo(liq('#c9472a',{butter:1,p:['onion:#b2457e:3']}),flat('pav','#e2a24e',1)),
 'Egg Fried Rice + Vegetables':grain('#f0dfa6',{gc:'#f9eec8',p:['scr:#f6d65a:6:.8','cube:#f07f2a:4:.5','stick:#5e9e3a:4:.5'],cori:0,rice:1}),
 'Masoor Pulao + Raita':combo(grain('#f1dcc0',{gc:'#fbf0e0',p:['chick:#e89446:6:.45','pea:#7bb542:3:.5'],rice:1}),RAITA),'Soya Pulao + Raita':combo(grain('#f1e2c4',{gc:'#fbf3e2',p:['soy:#b98a55:5:.75','pea:#7bb542:4:.5'],rice:1}),RAITA),
 'Sweet Corn Chaat + 2 Egg Omelette':combo(dry('#f2d46a',['corn:#f4c430:14:.6','caps:#4e9a3a:3:.55',PAN+':3:.6']),flat('omel','#f4cb48',1)),
 'Mushroom Soup':liq('#d8c4a4',{p:['mush:#c9b08c:4:.9'],cream:1,cori:2}),'Lemon Coriander Soup':liq('#e6dc94',{p:['cube:#f07f2a:4:.45','shred:#e6eec4:4:.6'],cori:6}),
 'Tomato Soup':liq('#d2402b',{cream:1,cori:3}),'Tomato Egg Drop Soup':liq('#d9592f',{p:['ribbon:#fff:5:1.3'],cori:4}),'Pumpkin Soup':liq('#ee8e2e',{cream:1,p:['seed:#5c7a3a:5:.4'],cori:0}),
 'Palak-Tomato Shorba':liq('#5a7f2c',{cream:1,cori:0}),'Chicken Clear Soup':liq('#e9c77a',{p:['blob:#e3c08e:5:.7','cube:#f07f2a:4:.45'],cori:5}),
 'Mixed Vegetable Clear Soup':liq('#e9d58e',{p:['cube:#f07f2a:4:.45','pea:#7bb542:4:.45','corn:#f4c430:4:.45']}),'Moong Dal Shorba':liq('#f0c24c',{cori:5,lemon:1}),
 'Sweet Corn Vegetable Soup':liq('#f1d16a',{p:['corn:#f4c430:9:.5','cube:#f07f2a:3:.45']}),'Tomato Rasam':liq('#c9472c',{p:['leaf:#2d5e22:2:.8'],cori:5}),
 'Roasted Chana':dry('#6e4a32',['chick:#7a5236:14:.7'],{cori:0}),'Peanut Chaat':dry('#d9a86a',['pnut:#c98b4b:10:.75','onion:#b2457e:3','tom:#d9452f:3:.6'],{lemon:1}),
 'Sweet Corn Chaat':dry('#f2d46a',['corn:#f4c430:16:.6'],{butter:1,cori:2}),'Boiled Eggs (2)':flat('egg','#fff',4),'Dhokla':flat('dhok','#f2cc48',4),
 'Bhel':dry('#eadcb8',['puff:#f6efd8:14:.8','farsan:#e7b444:6:.8','onion:#b2457e:2','tom:#d9452f:3:.5']),'Fruit + Nuts Bowl':dry('#f1dfb5',['cube:#e85a4a:5:.85','alm:#b87a48:4:.7','wal:#9b6b3e:3:.8'],{cori:0}),
 'Plant Protein Shake (1 scoop, water)':drink('#d9c3a3'),'Banana Peanut Smoothie':drink('#e3cda0'),'Masala Chaas':drink('#f1efe4',{specks:1}),
};
const FRUIT={papaya:dry('#d9701e',['cube:#f6913a:16:1.25','seed:#2a2420:3:.4'],{cori:0}),apple:L('fruitw',{t:'apple'}),banana:L('fruitw',{t:'banana'}),orange:L('fruitw',{t:'orange',c:'#f39a1e'}),mosambi:L('fruitw',{t:'orange',c:'#c9cf3a'}),
 pomegranate:dry('#8f1428',['aril:#d0243e:26:.85'],{cori:0}),guava:L('fruitw',{t:'guava'}),grapes:L('fruitw',{t:'grapes'}),kiwi:L('fruitw',{t:'kiwi'}),watermelon:L('fruitw',{t:'melon'}),
 mango:dry('#d98a12',['cube:#f6b23a:16:1.25'],{cori:0}),pineapple:dry('#d9b02a',['chunk:#f7dc5a:15:1.15'],{cori:0}),strawberry:dry('#a8222c',['berry:#d8343a:12:1.35'],{cori:0})};

// guesses for custom dishes and anything not listed
function guess(d){const has=i=>d.ing.some(x=>x[0]===i),main=(d.ing.slice().sort((a,b)=>b[1]-a[1])[0]||[])[0];
 if(d.role==='F')return FRUIT[(d.ing[0]||[])[0]]||dry('#f1d9b0',['cube:#f48c2b:5:.9','cube:#e85a4a:4:.8'],{cori:0});
 if(d.role==='K')return drink('#e3cda0');if(d.role==='R')return has('rice')||has('brice')?RICE:flat('roti','#d9ac6c',2);
 if(d.role==='O')return liq(has('tomato')?'#d2402b':has('spinach')?'#5a7f2c':'#e6d08a',{cori:4});
 if(d.role==='A')return liq('#efb33c',{tadka:1});if(d.role==='I')return has('curd')?RAITA:SALAD;
 if(has('paneer'))return liq('#c9502b',{p:[PAN+':5:1']});if(has('chickenb')||has('chickenc'))return liq('#8e3e22',{p:[CHKC+':6:1.1']});
 if(has('fish')||has('prawn'))return liq('#d9772f',{p:['fish:#ecb27a:5:1']});if(has('egg'))return dry('#f2c843',['scr:#f6d65a:10:1.1']);
 if(has('rice')||has('poha')||has('dalia'))return grain('#f3e3b0');
 const vc={potato:'#efc05a',carrot:'#f07f2a',pumpkin:'#f1953a',beetroot:'#9c1e4a',lauki:'#d6e4ab',cauliflower:'#f4edd6'}[main];
 return dry(vc?dk(vc,.08):'#a9b86a',[`cube:${vc||'#8fb04a'}:9:.9`])}
// a dish pack can borrow a listed dish's artwork by name, or describe its own: "dry #e98a3c cube:#f07f2a:10:.8 pea:#7bb542:8:.6", "bhak #e9dfc8 2 + curd"
const SIDES={curd:CURD,raita:RAITA,rice:RICE,kadhi:DL.kadhi,dal:DL.dal,salad:SALAD,chutney:GCH},HEXC=/^#[0-9a-f]{6}$/i,own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function drawn(s){const parts=String(s||'').split(' + ').map(t=>{if(own(SIDES,t))return SIDES[t];const[k,c,...r]=t.split(' ');if(!HEXC.test(c||''))return null;
  const p=r.filter(x=>{const[n,col,q,z='1']=x.split(':');return own(PC,n)&&HEXC.test(col||'')&&+q>0&&+q<=30&&+z>0&&+z<=2}),o=p.length?{p}:{};for(const f of['lemon','cream','butter','tadka','ghee','round'])if(r.includes(f))o[f]=1;if(r.includes('plain'))o.cori=0;
  return k==='liq'?liq(c,o):k==='dry'?dry(c,p,o):k==='grain'?grain(c,Object.assign({gc:lt(c,.35)},o)):own(FLAT,k)?flat(k,c,Math.min(5,Math.max(1,+r[0]||1))):null});
 return parts.every(Boolean)?(parts.length>1?combo(...parts):parts[0]):null}
const look=d=>d.look||(d.look=LOOKS[d.like]||(d.like&&drawn(d.like))||LOOKS[d.name]||guess(d));

// ---- standalone dish art
function single(lk,rnd){switch(lk.k){
 case'liq':case'dry':case'grain':return lk.v==='plate'?plate(50,50,46,'')+FILL[lk.k](lk,rnd)(50,50,34)+C(50,50,34,'none',ST(lt(lk.c,.2),'1.2')+O(.4)):katori(50,50,45,FILL[lk.k](lk,rnd));
 case'flat':return plate(50,50,46,flats(lk,rnd,50,50,30));
 case'grill':return plate(50,50,46,grills(lk,rnd,50,50,30));
 case'salad':return plate(50,50,46,salad(lk,rnd,50,50,30));
 case'drink':return lk.t==='coco'?cocoV(50,52,38):glassV(50,54,38,lk.c,lk,rnd);
 case'fruitw':return plate(50,50,46,fruitw(lk,rnd,50,50,30));
 case'bowl':return bowl(lk,rnd,50,50,45);
 case'combo':return compose(lk.parts,rnd,'plate')}}
function flats(lk,rnd,x,y,r){const n=lk.n||1,t=lk.t,f=FLAT[t]||FLAT.roti,c=lk.c;
 if(t==='roti'||t==='para'||t==='thep'||t==='bhak'||t==='chee'){const s=r*(n>1?.78:.92);let o='';for(let i=n-1;i>=0;i--)o+=f(x-s*.2+i*s*.28,y-s*.12+i*s*.22,s,i?dk(c,.04):c,rnd);return o+(lk.butter?`<rect x="${R(x-r*.12)}" y="${R(y-r*.15)}" width="${R(r*.26)}" height="${R(r*.22)}" rx="${R(r*.05)}" fill="#fbe7a0"/>`:'')}
 if(t==='dosa')return f(x,y,r*.74,c,rnd);if(t==='utta'||t==='omel')return f(x,y,r*.9,c,rnd);
 if(t==='pav')return f(x,y,r*.8,c,rnd);
 const s=r*(n>=5?.36:n>=4?.42:n===3?.48:n===2?.56:.82),pos=n===1?[[0,0]]:n===2?[[-.45,-.1],[.45,.12]]:n===3?[[-.48,.28],[.48,.28],[0,-.48]]:n===4?[[-.42,-.42],[.42,-.42],[-.42,.42],[.42,.42]]:[[0,0],[-.55,-.4],[.55,-.4],[-.55,.45],[.55,.45]];
 return pos.slice(0,n).map(([a,b])=>f(x+a*r,y+b*r,lk.big?s*1.3:s,c,rnd)).join('')}
function grills(lk,rnd,x,y,r){const n=lk.n||1;let o='';
 if(lk.t==='veg')return pcs(['caps:#4e9a3a:3:1.3','caps:#d2392b:3:1.3','onion:#b2457e:3:1.3',lk.zuc?'ring:#5c8f3a:4:1.2':'crt:#f07f2a:3:1.1'],rnd,x,y,r,1)+scatter(rnd,x,y,r*.7,6,r*.3,(px,py)=>`<path d="M${R(px-2)} ${R(py-2)}l4 4" stroke="#3a1a0b" stroke-width="1"${O(.35)}/>`);
 const s=r*(n===1?.9:n===2?.62:n===3?.5:.36),pos=n===1?[[0,0]]:n===2?[[-.3,-.28],[.32,.3]]:n===3?[[-.4,-.3],[.42,-.2],[0,.42]]:[[-.45,-.4],[.1,-.5],[.5,-.05],[-.5,.15],[.05,.1],[.1,.55]];
 pos.slice(0,n).forEach(([a,b])=>{const px=x+a*r,py=y+b*r;o+=lk.t==='leg'?G(px,py,rnd()*360,s/10,PC.leg(jit(lk.c,rnd,.06),rnd)):lk.t==='tikk'?G(px,py,rnd()*90,s*.75/10,PC.char(jit(lk.c,rnd,.06),rnd)):lk.t==='grc'?G(px,py,rnd()*360,s/10,PC.grill(jit(lk.c,rnd,.06),rnd)):(FLAT[lk.t]||FLAT.fillet)(px,py,s,lk.c,rnd)});
 if(lk.pepper)o+=scatter(rnd,x,y,r*.8,14,r*.1,(px,py)=>C(px,py,r*.022,'#2a2420'));
 return o+(lk.lemon?G(x+r*.7,y+r*.62,-40,r*.028,PC.lemon('#f4cf3a')):'')+(lk.t==='leg'||lk.t==='tikk'?pcs(['onion:#c67ba8:3:1.2'],rnd,x+r*.2,y+r*.5,r*.4,1):'')}
function salad(lk,rnd,x,y,r){return pcs(lk.p.map(p=>p.split(':').slice(0,3).join(':')+':1.7'),rnd,x,y,r*1.05,1)+G(x+r*.62,y+r*.5,-30,r*.028,PC.lemon('#f4cf3a'))}
function fruitw(lk,rnd,x,y,r){const t=lk.t;
 if(t==='apple')return C(x-r*.18,y-r*.1,r*.62,'#c8282e')+C(x-r*.18,y-r*.1,r*.62,'url(#aBr)')+`<path d="M${R(x-r*.18)} ${R(y-r*.1)}l${R(r*.06)} ${R(-r*.18)}" stroke="#5a3a1a" stroke-width="${R(r*.05)}" stroke-linecap="round"/>`+G(x-r*.05,y-r*.32,-30,r*.03,PC.leaf('#4a8f32'))+G(x+r*.55,y+r*.45,40,r*.045,`<path d="M-10 4A10 10 0 0 1 10 4Z" fill="#f6ecc8"/><path d="M-10 4A10 10 0 0 1 10 4" fill="none" stroke="#c8282e" stroke-width="1.6"/>`);
 if(t==='banana')return[0,1].map(i=>G(x+(i?.12:-.12)*r,y+(i?.16:-.12)*r,-25+i*14,r*.07,`<path d="M-11 -2Q0 9 11 -3Q12 -5 10 -4Q0 4 -10 -4Q-12 -4 -11 -2Z" fill="#f4cf3a"${ST('#d9a520',.6)}/><path d="M10 -4l1.5 -1.5M-10 -4l-1 1.6" stroke="#5a3a1a" stroke-width="1.4"/>`)).join('');
 if(t==='orange')return[[-.32,-.2],[.32,.22]].map(([a,b])=>C(x+a*r,y+b*r,r*.46,lk.c)+C(x+a*r,y+b*r,r*.4,'#fff3d6')+C(x+a*r,y+b*r,r*.36,lt(lk.c,.2))+[0,1,2,3,4,5,6,7].map(k=>`<path d="M${R(x+a*r)} ${R(y+b*r)}L${R(x+a*r+Math.cos(k*.785)*r*.36)} ${R(y+b*r+Math.sin(k*.785)*r*.36)}" stroke="#fff3d6" stroke-width="${R(r*.03)}"/>`).join('')).join('');
 if(t==='guava')return[[-.3,-.18],[.3,.22]].map(([a,b])=>C(x+a*r,y+b*r,r*.46,'#8fbf4a')+C(x+a*r,y+b*r,r*.4,'#f9b8b5')+C(x+a*r,y+b*r,r*.22,'#f39a96')+scatter(rnd,x+a*r,y+b*r,r*.18,6,r*.06,(px,py)=>C(px,py,r*.025,'#f7e6c8'))).join('');
 if(t==='grapes')return scatter(rnd,x,y,r*.6,16,r*.2,(px,py)=>C(px,py,r*.12,jit('#a7c94a',rnd,.08))+C(px-r*.04,py-r*.04,r*.04,'#fff',O(.6)))+`<path d="M${R(x)} ${R(y-r*.75)}l${R(r*.08)} ${R(-r*.15)}" stroke="#7a5a2a" stroke-width="${R(r*.05)}"/>`;
 if(t==='kiwi')return[[-.4,-.25],[.35,-.3],[0,.38]].map(([a,b])=>C(x+a*r,y+b*r,r*.34,'#8a6a3a')+C(x+a*r,y+b*r,r*.3,'#8fbf2a')+C(x+a*r,y+b*r,r*.12,'#f3f1c8')+[...Array(10)].map((_,k)=>C(x+a*r+Math.cos(k*.628)*r*.17,y+b*r+Math.sin(k*.628)*r*.17,r*.018,'#1d1d1d')).join('')).join('');
 if(t==='melon')return[[-.25,0,-10],[.3,.05,15]].map(([a,b,rot])=>G(x+a*r,y+b*r,rot,r*.05,`<path d="M-8 -11L8 -11L0 12Z" fill="#e8484a" stroke="#e8484a" stroke-width="2" stroke-linejoin="round"/><path d="M-9 -12L9 -12" stroke="#3f8a32" stroke-width="3" stroke-linecap="round"/><path d="M-9 -10.6L9 -10.6" stroke="#cfe6a0" stroke-width="1.4"/><circle cx="-2" cy="-4" r="1" fill="#222"/><circle cx="2" cy="0" r="1" fill="#222"/><circle cx="-1" cy="4" r="1" fill="#222"/>`)).join('');
 return''}
function bowl(lk,rnd,x,y,r){const seg=lk.seg,n=seg.length,ri=r*.84;let o=shadow(x,y,r)+C(x,y,r,'#f7f5ef',ST('#d9d4ca',R(r*.02)))+C(x,y,r*.92,'#ebe7de');
 seg.forEach(([col,t],i)=>{const a0=i/n*6.2832-1.57,a1=(i+1)/n*6.2832-1.57,p=(a)=>`${R(x+Math.cos(a)*ri)} ${R(y+Math.sin(a)*ri)}`;
  o+=`<path d="M${R(x)} ${R(y)}L${p(a0)}A${R(ri)} ${R(ri)} 0 0 1 ${p(a1)}Z" fill="${t==='grain'?col:dk(col,.12)}"${ST('#fff',.6)}/>`;
  for(let k=0;k<(t==='grain'?22:4);k++){const a=a0+.25+rnd()*(a1-a0-.5),d=ri*(.3+rnd()*.55),px=x+Math.cos(a)*d,py=y+Math.sin(a)*d;o+=t==='grain'?E(px,py,r*.06,r*.022,rnd()*180,'#fffdf8'):G(px,py,rnd()*360,r*(t==='grill'?.016:.011),(PC[t]||PC.cube)(jit(col,rnd,.08),rnd))}});
 return o+C(x,y,ri,'url(#aHi)',O(.5))+rim(x,y,r*.96)}

// ---- composition: several parts on one plate / thali (meal view)
function slotOf(lk){if(lk.k==='combo')return'combo';if(lk.k==='grain'&&lk.rice)return'rice';if(lk.k==='liq'||lk.k==='dry'||lk.k==='grain')return'kat';return lk.k}
const LAY={'1,0':[[[50,50,30]],[]],'1,1':[[[64,35,21]],[[37,62,25]]],'1,2':[[[66,32,20]],[[32,53,21],[63,73,18]]],'1,3':[[[68,30,19]],[[29,45,17],[40,74,16],[71,70,15]]],
 '2,0':[[[35,40,22],[65,61,22]],[]],'2,1':[[[33,31,18.5],[68,34,18.5]],[[46,69,23]]],'2,2':[[[33,30,17.5],[67,30,17.5]],[[33,69,18.5],[68,69,17.5]]],'2,3':[[[34,28,16],[66,28,16]],[[25,61,15],[50,75,15],[75,61,14]]],
 '3,0':[[[32,36,18],[68,36,18],[50,69,18]],[]],'3,1':[[[27,38,15.5],[50,23,15.5],[73,38,15.5]],[[50,67,21]]],'3,2':[[[27,36,15],[50,22,15],[73,36,15]],[[33,69,17],[67,69,16]]],
 '4,0':[[[32,32,16],[68,32,16],[32,68,16],[68,68,16]],[]],'4,1':[[[25,40,13.5],[41,22,13.5],[63,22,13.5],[77,42,13.5]],[[50,68,18]]],'4,2':[[[25,40,13.5],[41,22,13.5],[63,22,13.5],[77,42,13.5]],[[34,68,16],[66,68,15]]],
 '0,1':[[],[[50,50,34]]],'0,2':[[],[[35,43,24],[65,61,22]]],'0,3':[[],[[32,38,20],[67,37,19],[50,70,20]]]};
function compose(parts,rnd,vessel){const flatP=[];parts.forEach(p=>p.k==='combo'?flatP.push(...p.parts):flatP.push(p));
 const K=flatP.filter(p=>slotOf(p)==='kat').slice(0,4),Lw=[...flatP.filter(p=>slotOf(p)==='rice'),...flatP.filter(p=>!['kat','rice'].includes(slotOf(p)))].slice(0,K.length>=3?2:3);
 const lay=LAY[K.length+','+Lw.length]||LAY['0,1'];let inner='';
 Lw.forEach((p,i)=>{const[x,y,r]=lay[1][i];inner+=partAt(p,rnd,x,y,r)});
 K.forEach((p,i)=>{const[x,y,r]=lay[0][i];inner+=katori(x,y,r,FILL[p.k](p,rnd))});
 return(vessel==='thali'?thaliV:plate)(50,50,47,inner)}
function partAt(p,rnd,x,y,r){switch(p.k){
 case'grain':return p.rice?mound(p,rnd,x,y,r):katori(x,y,r,FILL.grain(p,rnd));
 case'flat':return flats(p,rnd,x,y,r);case'grill':return grills(p,rnd,x,y,r);case'salad':return salad(p,rnd,x,y,r);
 case'drink':return p.t==='coco'?cocoV(x,y,r*.8):glassV(x,y,r*.8,p.c,p,rnd);case'fruitw':return fruitw(p,rnd,x,y,r);case'bowl':return bowl(p,rnd,x,y,r);
 default:return katori(x,y,r,FILL[p.k]?FILL[p.k](p,rnd):()=>'')}}
function mound(p,rnd,x,y,r){let s=`<g transform="translate(${R(x)} ${R(y)})"><path d="${blobD(r,r*.88,rnd,9,.08)}" fill="${p.c}"/></g>`;const gc=p.gc||lt(p.c,.3);for(let i=0;i<46;i++){const a=rnd()*6.2832,d=Math.sqrt(rnd())*r*.85;s+=E(x+Math.cos(a)*d,y+Math.sin(a)*d,r*.11,r*.042,rnd()*180,jit(gc,rnd,.1))}return s+(p.p?pcs(p.p,rnd,x,y,r*.9,0):'')+C(x,y,r,'url(#aBr)')+(p.mint?cori(rnd,x,y,r,3):'')}

// ---- public API
const cache=new Map();
const svg=(inner,cls='')=>`<svg class="art ${cls}" viewBox="0 0 100 100" aria-hidden="true">${inner}</svg>`;
function dish(d){if(!d)return svg('');const k='d'+d.id;if(!cache.has(k))cache.set(k,single(look(d),rng(hash(d.id))));return svg(cache.get(k))}
function meal(items,note){items=(items||[]).filter(x=>DISH[x.d]);if(!items.length)return note?svg(plate(50,50,46,cocoV(50,52,26))):svg(plate(50,50,46,''),'empty');
 if(items.length===1)return dish(DISH[items[0].d]);
 const k='m'+items.map(x=>x.d).join('+');if(!cache.has(k))cache.set(k,compose(items.map(x=>look(DISH[x.d])),rng(hash(k)),'thali'));return svg(cache.get(k))}
const reset=()=>cache.clear();

// ---- day theme / day type glyphs (24x24)
const GLY={vrat:`<path d="M3 13.5Q12 23 21 13.5Z" fill="#c9662a"/><path d="M3 13.5H21" stroke="#9c4a1a" stroke-width="1.4" stroke-linecap="round"/><path d="M12 3C15.4 7.6 15.2 11 12 12.4C8.8 11 8.6 7.6 12 3Z" fill="#f4b400"/><path d="M12 6.6C13.4 8.6 13.3 10.3 12 11C10.7 10.3 10.6 8.6 12 6.6Z" fill="#fff1b0"/>`,
 paneer:`<rect x="3" y="9" width="10" height="10" rx="2.2" fill="#fff6de" stroke="#d9c08a" stroke-width="1.2"/><rect x="11" y="5" width="10" height="10" rx="2.2" fill="#fff6de" stroke="#d9c08a" stroke-width="1.2"/>`,
 chicken:`<path d="M15.5 8.5L20 4" stroke="#f3ead8" stroke-width="3" stroke-linecap="round"/><circle cx="20.5" cy="3.6" r="1.8" fill="#f3ead8"/><circle cx="21.6" cy="5.6" r="1.6" fill="#f3ead8"/><ellipse cx="10" cy="14" rx="7.5" ry="6" transform="rotate(-40 10 14)" fill="#c8552c"/><path d="M6 12L10 17M9 10L13 15" stroke="#8a3218" stroke-width="1.3" stroke-linecap="round"/>`,
 dal:`<path d="M3 11Q12 23 21 11Z" fill="#c4ccd1"/><ellipse cx="12" cy="11" rx="9" ry="3.2" fill="#efb33c"/><circle cx="10" cy="10.6" r=".9" fill="#3c8a3a"/><circle cx="14" cy="11.2" r=".9" fill="#b8261b"/><path d="M9 6Q10 4 9 2M13 6Q14 4 13 2" stroke="#9aa4aa" stroke-width="1.2" fill="none" stroke-linecap="round"/>`,
 fish:`<path d="M3 12Q9 4.5 16 8.5L21 5V19L16 15.5Q9 19.5 3 12Z" fill="#2c8fb8"/><circle cx="7.5" cy="11" r="1.2" fill="#fff"/><path d="M11 9Q12.5 12 11 15" stroke="#8fd0ea" stroke-width="1.2" fill="none"/>`,
 egg:`<path d="M12 3C17 3 20 10 19 14.5C18 19 15 21 12 21C9 21 6 19 5 14.5C4 10 7 3 12 3Z" fill="#fffaf0" stroke="#e0d4b8" stroke-width="1.2"/><circle cx="12" cy="13.5" r="3.6" fill="#f5b400"/>`,
 mutton:`<path d="M5 9Q8 3 15 5Q21 8 19 14Q16 20 10 18Q4 16 5 9Z" fill="#9b2f3a"/><path d="M8 9Q11 7 14 9" stroke="#f2d7c8" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="13.5" cy="13" r="2.4" fill="#f3ead8"/>`,
 any:`<path d="M4 20C4 10 10 4 20 4C20 14 14 20 4 20Z" fill="#2f8a4a"/><path d="M5 19L15 9" stroke="#bfe5c8" stroke-width="1.4" stroke-linecap="round"/>`,
 cheat:`<path d="M12 3L21 19H3Z" fill="#e7a93a" stroke="#c9822a" stroke-width="1.5" stroke-linejoin="round"/><path d="M8 15L11 13M13 16L16 14M10 10L12.5 9" stroke="#b56d1e" stroke-width="1.1" stroke-linecap="round"/>`,
 out:`<path d="M3 17H21" stroke="#8c99a0" stroke-width="2" stroke-linecap="round"/><path d="M5 16A7 7 0 0 1 19 16Z" fill="#c9d1d6"/><circle cx="12" cy="7.6" r="1.4" fill="#8c99a0"/><path d="M8 13A4 4 0 0 1 11 10" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round"/>`,
 fast:`<path d="M7 4H17L15.5 20H8.5Z" fill="#e0f0f8" stroke="#8fbcd2" stroke-width="1.2" stroke-linejoin="round"/><path d="M7.8 10H16.2L15.5 20H8.5Z" fill="#7cc3e6"/>`,
 skip:`<rect x="4" y="8" width="16" height="11" rx="2.5" fill="#8e7a64"/><path d="M9 8V5.5H15V8" stroke="#6a5a48" stroke-width="1.6" fill="none"/><path d="M4 12H20" stroke="#6a5a48" stroke-width="1.2"/>`,
 normal:`<circle cx="12" cy="12" r="9.5" fill="#dfe4e7" stroke="#a7b1b7" stroke-width="1"/><circle cx="8.5" cy="9" r="3" fill="#efb33c"/><circle cx="15.5" cy="9" r="3" fill="#5fa043"/><circle cx="12" cy="15.5" r="3.4" fill="#e0b474"/>`};
const glyph=k=>`<svg class="gly" viewBox="0 0 24 24" aria-hidden="true">${GLY[k]||GLY.any}</svg>`;

// ---- ingredient icons (32x32)
const IC=(()=>{const mound=(c)=>`<path d="M3 25Q6 12 16 11Q26 12 29 25Z" fill="${c}"/><path d="M9 18Q13 14 17 14" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".45"/><path d="M3 25H29" stroke="${dk(c,.2)}" stroke-width="1.6" stroke-linecap="round"/>`;
 const heap=(c,sh)=>{const r=rng(hash(c+sh));let o='';[[9,22],[15,22],[21,22],[12,17],[18,17],[15,12],[6,25],[24,25],[27,22],[5,20]].forEach(([x,y])=>{o+=sh==='bean'?E(x,y,3.4,2.2,r()*180,jit(c,r,.12)):sh==='grain'?E(x,y,3.4,1.3,r()*180,jit(c,r,.1)):C(x,y,2.6,jit(c,r,.12))});return o+(sh==='grain'?'':C(13,15,1.1,'#fff',O(.5)))};
 const veg={onion:`<path d="M16 4C17 7 25 11 25 19C25 25 21 28 16 28C11 28 7 25 7 19C7 11 15 7 16 4Z" fill="#b2457e"/><path d="M16 6V27M12 10Q10 18 12 27M20 10Q22 18 20 27" stroke="#d987b5" stroke-width="1" fill="none"/>`,
  tomato:`<circle cx="16" cy="18" r="11" fill="#d9452f"/><circle cx="12" cy="14" r="3" fill="#fff" opacity=".35"/><path d="M16 8L18 5M11 9L16 11L21 9L16 8Z" stroke="#3f8a32" stroke-width="2" fill="#3f8a32" stroke-linejoin="round"/>`,
  potato:`<path d="${blobD(12,9,rng(7),8,.12)}" transform="translate(16 17)" fill="#c99a5b"/><circle cx="12" cy="15" r="1" fill="#8a6234"/><circle cx="19" cy="19" r="1" fill="#8a6234"/><circle cx="17" cy="13" r=".9" fill="#8a6234"/>`,
  ginger:`<path d="M5 20Q8 14 13 16Q15 10 19 12Q22 9 25 12Q24 16 20 17Q19 22 14 21Q10 25 5 20Z" fill="#d9a85a"/><circle cx="23" cy="23" r="5" fill="#f4efe2" stroke="#d9cfba" stroke-width="1"/><path d="M23 18V28M19 21Q23 24 27 21" stroke="#d9cfba" stroke-width=".8" fill="none"/>`,
  lemon:`<ellipse cx="16" cy="16" rx="11" ry="8.5" transform="rotate(-30 16 16)" fill="#f4cf3a"/><circle cx="12" cy="13" r="2.4" fill="#fff" opacity=".4"/><path d="M24 7L27 5" stroke="#d9a520" stroke-width="2" stroke-linecap="round"/>`,
  cucumber:`<rect x="3" y="11" width="26" height="10" rx="5" transform="rotate(-25 16 16)" fill="#3f8a32"/><path d="M7 17L25 9" stroke="#8fc46a" stroke-width="1.4" opacity=".7"/>`,
  carrot:`<path d="M8 26L22 10Q26 8 26 12L10 28Q7 29 8 26Z" fill="#f07f2a"/><path d="M14 19L12 17M17 16L15 14" stroke="#c9601a" stroke-width="1.2"/><path d="M24 9Q24 3 27 2M25 10Q30 8 30 5M23 9Q20 5 22 2" stroke="#3f8a32" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
  beans:`<path d="M5 24Q12 8 27 6" stroke="#5e9e3a" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M5 27Q15 14 28 12" stroke="#4f8a30" stroke-width="3.6" fill="none" stroke-linecap="round"/>`,
  capsicum:`<path d="M8 12Q8 7 12 8Q16 6 20 8Q25 7 25 13Q26 24 20 27Q16 29 12 27Q6 24 8 12Z" fill="#4e9a3a"/><path d="M16 8V4" stroke="#3a6a2a" stroke-width="2.4" stroke-linecap="round"/><path d="M12 12Q11 20 13 25" stroke="#8fd06a" stroke-width="1.4" fill="none" opacity=".6"/>`,
  cauliflower:`<path d="M5 18Q4 26 16 28Q28 26 27 18Z" fill="#6fae4a"/>`+[[10,15,5],[16,12,5.5],[22,15,5],[13,20,4.5],[19,20,4.5]].map(([x,y,r])=>C(x,y,r,'#f4edd6')).join(''),
  cabbage:`<circle cx="16" cy="17" r="11.5" fill="#a9cf6a"/><path d="M16 6Q9 14 16 28M16 6Q23 14 16 28M6 15Q16 13 26 15" stroke="#e1f0bf" stroke-width="1.2" fill="none"/>`,
  lauki:`<path d="M10 6Q14 4 15 9Q16 14 22 17Q28 22 24 27Q19 31 14 25Q11 20 9 14Q7 8 10 6Z" fill="#a9c96a"/><path d="M11 6L9 3" stroke="#5a7a3a" stroke-width="1.8" stroke-linecap="round"/>`,
  bhindi:`<path d="M6 26L22 8Q25 5 26 8L10 27Q7 29 6 26Z" fill="#5e9440"/><path d="M24 7L27 3" stroke="#3a6a2a" stroke-width="2" stroke-linecap="round"/><path d="M10 22L21 10" stroke="#9cc46a" stroke-width="1"/>`,
  brinjal:`<path d="M10 12Q15 9 21 13Q28 19 24 26Q19 30 13 26Q6 20 10 12Z" fill="#5a2b5a"/><path d="M8 13Q12 7 18 10L15 5" stroke="#4f8a30" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="17" cy="19" r="2.4" fill="#fff" opacity=".25"/>`,
  pumpkin:`<ellipse cx="16" cy="18" rx="12" ry="9.5" fill="#f1953a"/><path d="M10 10Q8 18 10 27M16 9V28M22 10Q24 18 22 27" stroke="#d9762a" stroke-width="1.2" fill="none"/><path d="M16 9Q16 5 19 4" stroke="#5a7a3a" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  peas:`<path d="M4 20Q16 6 28 10Q18 26 4 20Z" fill="#6fae3a"/>`+[9,14,19,24].map((x,i)=>C(x,17-i*1.6,2.4,'#9fd45a')).join(''),
  mushroom:`<path d="M4 16Q4 6 16 6Q28 6 28 16Z" fill="#cfa880"/><rect x="12" y="15" width="8" height="11" rx="3" fill="#f2e8d6"/><circle cx="11" cy="11" r="1.6" fill="#f2e3cc"/>`,
  broccoli:`<rect x="14" y="17" width="4" height="10" rx="2" fill="#8fbf4a"/>`+[[10,13,5],[16,10,6],[22,13,5],[16,16,5]].map(([x,y,r])=>C(x,y,r,'#3f8a32')).join(''),
  zucchini:`<rect x="3" y="11" width="26" height="10" rx="5" transform="rotate(-25 16 16)" fill="#4f7a2a"/><path d="M7 17L25 9" stroke="#a9c96a" stroke-width="1.2" stroke-dasharray="2 2"/>`,
  beetroot:`<circle cx="16" cy="19" r="9.5" fill="#9c1e4a"/><path d="M16 9Q14 4 11 3M16 9Q18 4 22 4" stroke="#3f8a32" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M16 28.5L16 31" stroke="#9c1e4a" stroke-width="1.4"/>`,
  sweetpotato:`<path d="M4 18Q6 10 16 10Q26 10 28 16Q26 24 16 24Q6 25 4 18Z" fill="#9a3a5a"/><circle cx="12" cy="16" r="1" fill="#6a2a3e"/><circle cx="20" cy="18" r="1" fill="#6a2a3e"/>`,
  corn:`<path d="M10 28Q6 16 14 4Q22 16 18 28Z" fill="#f4c430"/><path d="M12 10H17M11 14H18M11 18H19M11 22H18" stroke="#e0a820" stroke-width="1"/><path d="M10 28Q4 18 9 8M18 28Q26 18 22 8" stroke="#6fae3a" stroke-width="2.4" fill="none"/>`,
  lettuce:`<path d="${blobD(12,11,rng(11),12,.12)}" transform="translate(16 16)" fill="#9ccc5a"/><path d="M16 6V27M10 12L16 18L22 12" stroke="#e1f0bf" stroke-width="1.2" fill="none"/>`,
  gawar:`<path d="M6 24Q14 12 26 9M8 27Q16 16 27 13M5 20Q12 9 22 6" stroke="#6fa247" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
  drumstick:`<path d="M4 25L28 9M6 28L29 13" stroke="#6c8f3a" stroke-width="3.2" stroke-linecap="round"/>`,
  rawbanana:`<path d="M5 12Q16 28 28 10Q27 8 25 10Q16 21 7 10Q5 9 5 12Z" fill="#7fae3a"/>`,
  avocado:`<path d="M16 3Q24 9 25 19Q25 28 16 28Q7 28 7 19Q8 9 16 3Z" fill="#4f7a2a"/><path d="M16 6Q22 11 22 19Q22 25 16 25Q10 25 10 19Q10 11 16 6Z" fill="#cde38a"/><circle cx="16" cy="19" r="4" fill="#8a5a2a"/>`,
  coconut:`<circle cx="16" cy="16" r="12" fill="#7a4a28"/><circle cx="16" cy="16" r="9" fill="#fbf7ec"/><circle cx="16" cy="16" r="6.5" fill="#e8f1ee"/>`,
  spinach:`<path d="M16 28V16" stroke="#5a8a3a" stroke-width="1.6"/><path d="M16 17Q6 15 7 6Q15 5 16 17Z" fill="#2f6e2c"/><path d="M16 19Q26 17 25 8Q17 7 16 19Z" fill="#3f7d34"/>`,
  methi:[[10,10],[20,9],[15,15],[9,20],[21,19]].map(([x,y])=>C(x,y,3.6,'#4c8a33')).join('')+`<path d="M15 28V15" stroke="#5a8a3a" stroke-width="1.4"/>`,
  sarson:`<path d="M16 28V14" stroke="#5a8a3a" stroke-width="1.6"/><path d="M16 15Q5 13 6 4Q16 4 16 15Z" fill="#4a7a2a"/><path d="M16 18Q27 16 26 6Q17 6 16 18Z" fill="#5a8a3a"/><circle cx="16" cy="6" r="2.4" fill="#f2cf3a"/>`,
  greens:`<path d="M16 28V12M16 20L10 12M16 18L22 10" stroke="#5a8a3a" stroke-width="1.4" fill="none"/>`+[[16,9],[10,10],[22,8],[9,15],[23,14]].map(([x,y])=>[[0,-2.2],[-2,1],[2,1]].map(([a,b])=>C(x+a,y+b,2.2,'#3c8a3a')).join('')).join(''),
  papaya:`<path d="M16 3Q26 6 26 18Q26 28 16 28Q6 28 6 18Q6 6 16 3Z" fill="#f48c2b"/><path d="M16 9Q21 12 21 18Q21 23 16 23Q11 23 11 18Q11 12 16 9Z" fill="#f7b05a"/>`+[[16,13],[14,16],[18,16],[16,19],[15,21]].map(([x,y])=>C(x,y,1.1,'#2a2420')).join(''),
  apple:`<circle cx="16" cy="18" r="11" fill="#c8282e"/><circle cx="12" cy="14" r="3" fill="#fff" opacity=".3"/><path d="M16 8Q16 5 18 3" stroke="#5a3a1a" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M17 6Q22 3 24 7Q20 9 17 6Z" fill="#4a8f32"/>`,
  banana:`<path d="M5 9Q14 30 28 12Q29 9 27 10Q16 22 8 7Q5 6 5 9Z" fill="#f4cf3a" stroke="#d9a520" stroke-width="1"/><path d="M27 10L29 8" stroke="#5a3a1a" stroke-width="1.8"/>`,
  orange:`<circle cx="16" cy="17" r="11" fill="#f39a1e"/><circle cx="12" cy="13" r="3" fill="#fff" opacity=".3"/><path d="M17 6Q20 3 23 6Q20 8 17 6Z" fill="#4a8f32"/>`,
  mosambi:`<circle cx="16" cy="17" r="11" fill="#c9cf3a"/><circle cx="12" cy="13" r="3" fill="#fff" opacity=".3"/><path d="M17 6Q20 3 23 6Q20 8 17 6Z" fill="#4a8f32"/>`,
  pomegranate:`<circle cx="16" cy="18" r="11" fill="#b41e36"/><path d="M12 7L14 9L16 6L18 9L20 7L19 10H13Z" fill="#8a1426"/><circle cx="12" cy="14" r="3" fill="#fff" opacity=".25"/>`,
  guava:`<circle cx="16" cy="17" r="11" fill="#8fbf4a"/><circle cx="16" cy="17" r="8" fill="#f9b8b5"/><circle cx="16" cy="17" r="4" fill="#f39a96"/>`,
  grapes:[[11,9],[17,9],[23,10],[14,14],[20,15],[11,19],[17,20],[14,25]].map(([x,y])=>C(x,y,3.6,'#9cc43a')+C(x-1,y-1,1.1,'#fff',O(.5))).join(''),
  kiwi:`<circle cx="16" cy="16" r="12" fill="#8a6a3a"/><circle cx="16" cy="16" r="10.5" fill="#8fbf2a"/><circle cx="16" cy="16" r="4" fill="#f3f1c8"/>`+[...Array(10)].map((_,k)=>C(16+Math.cos(k*.628)*6,16+Math.sin(k*.628)*6,.8,'#1d1d1d')).join(''),
  watermelon:`<path d="M3 10A13 13 0 0 0 29 10Z" fill="#3f8a32"/><path d="M5 10A11 11 0 0 0 27 10Z" fill="#e8484a"/>`+[[11,14],[16,17],[21,14]].map(([x,y])=>C(x,y,1.1,'#222')).join(''),
  mango:`<path d="M9 7Q20 2 26 12Q29 24 18 28Q8 30 6 20Q4 11 9 7Z" fill="#f2a51e"/><path d="M9 7Q11 3 14 4" stroke="#5a7a3a" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="12" cy="13" r="3" fill="#fff" opacity=".3"/>`,
  pineapple:`<ellipse cx="16" cy="20" rx="8.5" ry="10" fill="#f2c12e"/><path d="M10 14L22 26M10 22L20 12M12 28L22 18M8 18L16 10" stroke="#c99a1a" stroke-width="1"/><path d="M16 10L12 2M16 10L16 1M16 10L20 2" stroke="#3f8a32" stroke-width="2.2" stroke-linecap="round"/>`,
  strawberry:`<path d="M16 28Q5 18 7 11Q10 6 16 9Q22 6 25 11Q27 18 16 28Z" fill="#d8343a"/><path d="M10 9Q16 3 22 9Q16 11 10 9Z" fill="#3f8a32"/>`+[[12,14],[17,15],[14,19],[19,20],[16,24],[21,12]].map(([x,y])=>C(x,y,.8,'#f6dd7a')).join('')};
 const by={atta:mound('#e3c48c'),mgatta:mound('#c99f68'),maida:mound('#f4efe2'),suji:mound('#eed9a0'),besan:mound('#ebc45a'),ragi:mound('#9a6a50'),jowar:mound('#eadbbb'),bajra:mound('#b5a78c'),kuttu:mound('#8a7058'),rajgira:mound('#e3cf9a'),
  rice:heap('#f6f2e6','grain'),brice:heap('#cfa877','grain'),poha:heap('#f1e3b5','bean'),oats:heap('#d9c39a','bean'),dalia:heap('#cfa76a','grain'),quinoa:heap('#e6dab8','round'),samak:heap('#ece2c0','round'),sabudana:heap('#f4f1e8','round'),
  moong:heap('#f2c94c','round'),moongw:heap('#7da84a','round'),toor:heap('#e9b03d','round'),masoor:heap('#e5823c','round'),chanadal:heap('#e3b23c','round'),urad:heap('#3a3434','bean'),rajma:heap('#8c2f2a','bean'),chole:heap('#d9b26a','round'),kalachana:heap('#5b3a29','round'),lobia:heap('#efe3c7','bean'),soya:heap('#b88a55','round'),
  peanut:heap('#c98b4b','bean'),almond:heap('#b87a48','bean'),walnut:heap('#9b6b3e','round'),cashew:heap('#ebd3a2','bean'),chia:heap('#3a3434','round'),flax:heap('#8a5a32','bean'),seeds:heap('#7a9a4a','bean'),makhana:heap('#f4eedd','round'),
  milk:`<path d="M10 8H22L24 13V27Q24 29 22 29H10Q8 29 8 27V13Z" fill="#fff" stroke="#c9d6e0" stroke-width="1.4"/><path d="M8 17H24V23H8Z" fill="#3c7fd1"/><path d="M11 3H21V8H11Z" fill="#3c7fd1"/>`,
  curd:`<path d="M5 13H27Q26 26 16 27Q6 26 5 13Z" fill="#c9d1d6"/><ellipse cx="16" cy="13" rx="11" ry="4" fill="#f8f5ec" stroke="#c9d1d6"/>`,
  gyog:`<path d="M7 10H25L23 27H9Z" fill="#fff" stroke="#c9d6e0" stroke-width="1.4"/><path d="M7 10H25" stroke="#2f8a4a" stroke-width="3"/>`,
  paneer:`<rect x="5" y="11" width="13" height="13" rx="2.6" fill="#fff6de" stroke="#d9c08a" stroke-width="1.2"/><rect x="14" y="6" width="13" height="13" rx="2.6" fill="#fff6de" stroke="#d9c08a" stroke-width="1.2"/>`,
  cheese:`<path d="M4 22L24 10L28 22Z" fill="#f4c430"/><path d="M4 22H28V26H4Z" fill="#e0a820"/><circle cx="18" cy="18" r="1.6" fill="#e0a820"/>`,feta:`<rect x="7" y="9" width="18" height="15" rx="2" fill="#fbfaf2" stroke="#d9d4c4" stroke-width="1.2"/>`,
  butter:`<rect x="5" y="12" width="22" height="11" rx="2" fill="#fbe7a0" stroke="#e0c068" stroke-width="1.2"/><path d="M5 16H27" stroke="#e0c068"/>`,ghee:`<rect x="8" y="10" width="16" height="18" rx="3" fill="#f6c443"/><rect x="7" y="6" width="18" height="5" rx="1.5" fill="#2f8a4a"/>`,
  tofu:`<rect x="5" y="9" width="22" height="15" rx="2.5" fill="#f6f0dd" stroke="#d9cfb4" stroke-width="1.2"/>`,egg:`<path d="M16 3C22 3 26 12 25 18C24 25 20 28 16 28C12 28 8 25 7 18C6 12 10 3 16 3Z" fill="#f3e3c6" stroke="#d9c4a0" stroke-width="1.2"/>`,
  chickenb:`<path d="M5 18Q6 8 18 7Q28 8 27 17Q25 25 15 25Q6 25 5 18Z" fill="#f2b7a8"/><path d="M11 13Q16 11 21 14" stroke="#fff" stroke-width="1.4" opacity=".6" fill="none"/>`,
  chickenc:`<path d="M19 13L26 6" stroke="#f3ead8" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="13" cy="19" rx="9" ry="7" transform="rotate(-40 13 19)" fill="#f2b7a8"/>`,
  mutton:`<path d="M5 13Q8 5 17 6Q27 8 26 17Q24 26 14 25Q4 23 5 13Z" fill="#b8323e"/><path d="M9 12Q14 9 20 11" stroke="#f6e2d8" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
  fish:`<path d="M3 16Q11 6 20 11L28 6V26L20 21Q11 26 3 16Z" fill="#7aa6b8"/><circle cx="8.5" cy="14.5" r="1.4" fill="#fff"/>`,prawn:`<path d="M8 22A9 9 0 1 1 24 14" fill="none" stroke="#f08c5a" stroke-width="6" stroke-linecap="round"/><path d="M24 14L28 10L28 17Z" fill="#d9703e"/>`,
  salmon:`<path d="M4 12Q8 6 22 7Q28 9 28 16Q27 24 18 25Q6 25 4 18Z" fill="#f08a64"/><path d="M10 8Q14 16 10 24M16 7Q20 16 16 25" stroke="#fde4d8" stroke-width="1.4" fill="none"/>`,
  bread:`<path d="M6 12Q4 4 16 4Q28 4 26 12V27H6Z" fill="#c99a5e"/><path d="M9 13Q8 7 16 7Q24 7 23 13V25H9Z" fill="#f0d9a8"/>`,wrap:`<circle cx="16" cy="16" r="12" fill="#e9cc96"/>`+[[11,12],[20,13],[14,20],[21,20]].map(([x,y])=>C(x,y,1.4,'#c99a5e')).join(''),
  idlibatter:`<path d="M5 13H27Q26 26 16 27Q6 26 5 13Z" fill="#c9d1d6"/><ellipse cx="16" cy="13" rx="11" ry="4" fill="#f4efe0" stroke="#c9d1d6"/>`,
  oil:`<path d="M12 4H20V9Q25 11 25 16V27Q25 29 23 29H9Q7 29 7 27V16Q7 11 12 9Z" fill="#f6d36a" stroke="#d9a520" stroke-width="1.2"/><rect x="11" y="2" width="10" height="4" rx="1" fill="#d9452f"/>`,
  olive:`<path d="M12 4H20V9Q25 11 25 16V27Q25 29 23 29H9Q7 29 7 27V16Q7 11 12 9Z" fill="#9ab43a" stroke="#6a8a2a" stroke-width="1.2"/><rect x="11" y="2" width="10" height="4" rx="1" fill="#3a5a2a"/>`,
  spice:`<path d="M6 8Q18 4 26 10Q28 14 24 13Q16 9 9 14Q4 16 6 8Z" fill="#d33a2c"/><path d="M5 7Q3 4 5 2" stroke="#3f8a32" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="14" cy="22" r="6" fill="#f2b705"/><circle cx="14" cy="22" r="6" fill="none" stroke="#c98a05" stroke-width="1"/>`,
  sugar:`<rect x="5" y="14" width="10" height="10" rx="1.5" fill="#fff" stroke="#d9d4c4"/><rect x="17" y="14" width="10" height="10" rx="1.5" fill="#fff" stroke="#d9d4c4"/><rect x="11" y="5" width="10" height="10" rx="1.5" fill="#fff" stroke="#d9d4c4"/>`,
  cocowater:veg.coconut+`<path d="M18 14L26 4" stroke="#f2b705" stroke-width="2.4" stroke-linecap="round"/>`,
  protein:`<rect x="7" y="8" width="18" height="21" rx="3" fill="#2f8a4a"/><rect x="9" y="4" width="14" height="5" rx="1.5" fill="#1e5c32"/><rect x="10" y="14" width="12" height="8" rx="1.5" fill="#fff" opacity=".85"/>`};
 return id=>by[id]||veg[id]||null})();
function ing(id){const i=ING[id];let inner=IC(id)||(i?.ic&&IC(i.ic));
 if(!inner){const cat=i?.cat??13,col=HEXC.test(i?.ic||'')?i.ic:['#e3c48c','#e9b03d','#f6f0dd','#f3e3c6','#d9776a','#7aa6b8','#7fae3a','#3f7d34','#f39a1e','#c98b4b','#f6d36a','#d33a2c','#f4eedd','#b9c4c9'][cat]||'#b9c4c9';inner=cat===0||cat===1||cat===9||cat===12?`<path d="M3 25Q6 12 16 11Q26 12 29 25Z" fill="${col}"/>`:`<circle cx="16" cy="17" r="10.5" fill="${col}"/><circle cx="12" cy="13" r="3" fill="#fff" opacity=".35"/>`}
 return`<svg class="ico32" viewBox="0 0 32 32" aria-hidden="true">${inner}</svg>`}

return{DEFS,dish,meal,glyph,ing,reset,look,hash,rng,svgSolo:(inner)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${DEFS}${inner}</svg>`,raw:{single,compose,plate,thaliV,katori,FILL,leafV}}})();
