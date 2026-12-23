// ---------- UI kit: icons, theme, overlays, routing, toast, shared pieces
const ICONS={home:'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',basket:'M4 9h16l-1.5 11h-13zM8 9l4-6 4 6',rupee:'M7 4h10M7 8h10M7 4h3a4 4 0 0 1 0 8H7l8 8',grid:'M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z',
 refresh:'M20 11a8 8 0 0 0-14.5-4M4 4v4h4M4 13a8 8 0 0 0 14.5 4M20 20v-4h-4',pin:'M9 3h6l-1 6 3 3H7l3-3zM12 12v8',check:'M5 12.5l4.5 4.5L19 7.5',edit:'M4 20h4L19 9l-4-4L4 16zM14 6l4 4',x:'M6 6l12 12M18 6L6 18',back:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',down:'M6 9l6 6 6-6',
 spark:'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z',book:'M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h10',jar:'M7 4h10v3H7zM6 7h12v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2zM6 12h12',chart:'M5 20v-8M12 20V4M19 20v-12',share:'M12 15V4M8 8l4-4 4 4M5 13v6h14v-6',
 gear:'M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4',sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5',moon:'M19.5 14.5A8 8 0 0 1 9.5 4.500a8 8 0 1 0 10 10z',pot:'M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 6c0-1.5 1.5-1.5 1.5-3M14 6c0-1.5 1.5-1.5 1.5-3',
 heart:'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',dots:'M6 12h.01M12 12h.01M18 12h.01',plus:'M12 5v14M5 12h14',minus:'M5 12h14',search:'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM20 20l-4.5-4.5',
 copy:'M9 9h11v11H9zM5 15V4h11',image:'M4 5h16v14H4zM4 15l5-5 4 4 3-3 4 4M15 9h.01',user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',store:'M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9h16M9 20v-6h6v6',
 leaf:'M5 19C5 10 10 5 19 5c0 9-5 14-14 14zM5 19l9-9',ban:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM6 6l12 12',trash:'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13',dl:'M12 4v11M7 10l5 5 5-5M5 20h14',up:'M12 20V9M7 14l5-5 5 5M5 4h14',
 clock:'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',bell:'M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4',palette:'M12 3a9 9 0 1 0 0 18c1.600 0 2.200-1.100 2.200-2.100 0-1.400-1.100-1.500-1.100-2.600 0-.9.8-1.500 1.900-1.500h1.800a4.200 4.200 0 0 0 4.200-4.200C21 6.500 17 3 12 3zM7.500 12h.01M9.300 7.800h.01M14.500 7.500h.01',
 target:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',list:'M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01',file:'M6 3h8l4 4v14H6zM14 3v4h4',dabba:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',undo:'M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3',gift:'M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-2-4-6-4-5-1 .3.700 2 1 5 1zM12 7c2-4 6-4 5-1-.3.700-2 1-5 1z'};
const ic=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[n]||ICONS.dots}"${n==='dots'?' stroke-width="3.2"':''}/>${n==='dabba'?'<path stroke-width="3" d="M12 12h.01M12 7.200h.01M16.200 9.600h.01M16.200 14.400h.01M12 16.800h.01M7.800 14.400h.01M7.800 9.600h.01"/>':''}</svg>`;
const NATIVE=()=>typeof ThaliNative!=='undefined'?ThaliNative:null;
// long dish lists draw each picture as it comes near the screen
let LAZY;const lz=id=>`<span class="lz" data-art="${id}"></span>`;
function lazyArt(root=document){const L=root.querySelectorAll('[data-art]');if(!L.length)return;const put=e=>{const d=DISH[e.dataset.art];e.removeAttribute('data-art');if(d)e.innerHTML=ART.dish(d)};
 if(!('IntersectionObserver'in window))return L.forEach(put);LAZY=LAZY||new IntersectionObserver(E=>E.forEach(x=>{if(x.isIntersecting){LAZY.unobserve(x.target);put(x.target)}}),{rootMargin:'500px'});L.forEach(e=>LAZY.observe(e))}
const gi=id=>`<div class="gi">${ART.ing(id)}</div>`;
const thKey=d=>{const ty=dayType(d);return ty!=='normal'?ty:(dayTheme(d)||'any')};
const thLabel=d=>{const ty=dayType(d);if(ty!=='normal')return TYPES.find(x=>x[0]===ty)[1];const t=dayTheme(d);return t?THEMES.find(x=>x[0]===t)[1]+' day':''};
const longD=d=>`${WDL[wd(d)]} ${pd(d).getDate()} ${MON[pd(d).getMonth()]}`;
const relD=d=>d===today()?'Today':d===addD(today(),-1)?'Yesterday':d===addD(today(),1)?'Tomorrow':fmtD(d);
const lc=s=>s?s[0].toLowerCase()+s.slice(1):s;
const relS=d=>{const r=relD(d);return/^(Today|Yesterday|Tomorrow)$/.test(r)?lc(r):r};
const plural=(n,w,ws)=>n+' '+(n===1?w:ws||w+'s');

// ---------- colour theme. "menu" follows the day's food; anything else is pinned by the person
const night=()=>{const n=NATIVE();if(n&&n.night){try{return n.night()==='1'}catch(e){}}return matchMedia('(prefers-color-scheme:dark)').matches};
const mode=()=>S.theme==='auto'?(night()?'dark':'light'):S.theme;
const dayPal=d=>DAYPAL[thKey(d)]||'leaf';
const palFor=d=>S.pal==='menu'?dayPal(d):S.pal;
function applyTheme(){const r=document.documentElement;r.dataset.theme=mode();r.dataset.pal=palFor(today());requestAnimationFrame(bars)}
const hexOf=c=>{const m=c.match(/[\d.]+/g);return m&&m.length>=3&&!(m.length>3&&+m[3]===0)?'#'+m.slice(0,3).map(v=>Math.round(+v).toString(16).padStart(2,'0')).join(''):''};
const isLite=x=>{const v=[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));return(v[0]*299+v[1]*587+v[2]*114)/1000>150};
let BARS='';
function bars(){const n=NATIVE(),o=[...OV].reverse().find(o=>o.kind==='sheet'),it=$('#intro.on'),root=o?o.el:it||document.body,el=root.querySelector('[data-bar]');
 let c=el?hexOf(getComputedStyle(el).backgroundColor):'';if(!c)c=hexOf(getComputedStyle(document.body).backgroundColor)||'#ffffff';
 const b=hexOf(getComputedStyle(o||it?root.querySelector('.ovb')||root:$('#nav')).backgroundColor)||c;const p=hexOf(getComputedStyle(document.body).backgroundColor)||c,k=c+b+p;if(k===BARS)return;BARS=k;
 const m=document.querySelector('meta[name=theme-color]');if(m)m.content=c;if(n&&n.bars){try{n.bars(c,isLite(c),b,isLite(b),p)}catch(e){}}}

// ---------- overlays, routing, toast
const OV=[];let route='home';
function openOv(kind,fn,o={}){const el=document.createElement('div');el.className='ov '+kind;if(o.pal)el.dataset.pal=o.pal;$('#ovs').appendChild(el);const v=Object.assign({kind,fn,el},o);OV.push(v);drawOv(v,1);history.pushState({r:route,ov:OV.length},'');requestAnimationFrame(()=>requestAnimationFrame(()=>{el.classList.add('on');bars()}));return v}
function drawOv(o,first){const b=o.el.querySelector('.ovb'),st=b?b.scrollTop:0;o.el.innerHTML=(o.kind==='pop'?'<div class="scrim" data-a="close"></div>':'')+`<div class="ovb">${o.kind==='pop'?'<div class="grab"></div>':''}${o.fn()}</div>`;if(!first)o.el.querySelector('.ovb').scrollTop=st;lazyArt(o.el);o.after&&o.after(o.el,first)}
function dropOv(){const o=OV.pop();if(!o)return;try{o.onclose&&o.onclose()}catch(e){}o.el.classList.remove('on');setTimeout(()=>o.el.remove(),230);requestAnimationFrame(bars)}
// a quick double tap on Close shuts one layer, not two
let closedAt=0;const closeOv=()=>{const n=Date.now();if(OV.length&&n-closedAt>260){closedAt=n;history.back()}};
// shown if a meal's slot disappears while its sheet is open, for example after changing the day's routine
const GONE=`<p class="lead" style="margin-bottom:16px">The day's routine changed, so this meal isn't part of it any more.</p><button class="btn p w" data-a="close">Close</button>`;
function closeAll(then){const n=OV.length,f=()=>{removeEventListener('popstate',f);setTimeout(()=>then&&then(),30)};if(!n)return void(then&&then());addEventListener('popstate',f);history.go(-n)}
function refresh(){save();renderMain();OV.forEach(o=>drawOv(o));const it=$('#intro');if(it&&it.classList.contains('on'))it.innerHTML=introHTML();bars()}
function closeThen(fn){if(!OV.length)return fn();const f=()=>{removeEventListener('popstate',f);setTimeout(fn,15)};addEventListener('popstate',f);history.back()}
function replaceTop(kind,fn,o){closeThen(()=>openOv(kind,fn,o))}
const openFromPop=(kind,fn,o)=>OV.length&&OV[OV.length-1].kind==='pop'?replaceTop(kind,fn,o):openOv(kind,fn,o);
// o.hero: coloured header with the display face. o.extra: button on the right
const sheet=(title,body,o={})=>`<div class="shh${o.hero?' hero':''}" data-bar><button class="icb" data-a="close" aria-label="Back">${ic('back')}</button><h2>${h(title)}</h2>${o.extra||''}</div>${o.hero&&o.band?`<div class="shband">${o.band}</div>`:''}<div class="shb">${body}</div>`;
const pop=(title,body,extra='')=>`<div class="ph"><h2>${h(title)}</h2>${extra}</div>${body}`;
let TOASTFN=null;
function toast(t,act,fn){const e=$('#toast');e.innerHTML=`<span>${h(t)}</span>`+(act?`<button data-a="toastAct">${h(act)}</button>`:'');e.classList.add('on');TOASTFN=fn||null;clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),act?5500:2400)}
const hush=()=>$('#toast').classList.remove('on');
const withUndo=msg=>toast(msg,'Undo',()=>{if(undo()){ALT={};refresh();toast('Undone')}});
addEventListener('popstate',e=>{const st=e.state||{r:'home',ov:0};while(OV.length>(st.ov||0))dropOv();if(st.r&&st.r!==route){route=st.r;renderMain();scrollTo(0,0)}});
function go(r,push){if(push)history.pushState({r,ov:0},'');else history.replaceState({r,ov:0},'');route=r;renderMain();scrollTo(0,0);bars()}

// ---------- shared pieces
const AVC=['#13693a','#b5371f','#1a6f94','#8a6410','#6646b0','#a81f54','#2f62b4','#6a5c50'];
const av=(n,c='')=>`<span class="av ${c}" style="background:${AVC[ART.hash(n)%AVC.length]}">${h(n.trim()[0]||'?')}</span>`;
const stp=(a,val,ds='',l=['Fewer','More'])=>`<span class="stp"><button data-a="${a}" data-n="-1" ${ds} aria-label="${l[0]}">${ic('minus','s')}</button><b>${val}</b><button data-a="${a}" data-n="1" ${ds} aria-label="${l[1]}">${ic('plus','s')}</button></span>`;
const meter=(p,c,cls='')=>`<div class="meter ${cls}"><b style="width:${Math.max(0,Math.min(100,p*100)).toFixed(1)}%${c?';background:'+c:''}"></b></div>`;
const act=(a,ds,i,t,sub,o={})=>`<button class="act" data-a="${a}" ${ds}><span class="ib${o.bad?' bad':''}">${o.art||ic(i)}</span><span class="sp">${t}${sub?`<small>${sub}</small>`:''}</span>${o.next?ic('next','s'):o.end||''}</button>`;
const seg=(a,cur,list)=>`<div class="seg" role="tablist">${list.map(([v,l])=>`<button role="tab" aria-selected="${v===cur}" class="${String(v)===String(cur)?'on':''}" data-a="${a}" data-v="${v}">${l}</button>`).join('')}</div>`;
const tick=(on,a,ds,l)=>`<button class="ck${on?' on':''}" data-a="${a}" ${ds} aria-label="${h(l)}" aria-pressed="${!!on}">${ic('check')}</button>`;
const empty=(art,t,p,btn)=>`<div class="emp"><div class="ea">${art}</div><h3>${t}</h3><p>${p}</p>${btn||''}</div>`;
// bowls animate from the last level drawn to the new one
const LASTF={};
function pourBowls(root){(root||document).querySelectorAll('.hp').forEach(e=>{const k=e.dataset.k,to=e.style.transform,id=(e.closest('[data-dab]')||{dataset:{}}).dataset.dab||'';if(!id)return;const key=id+k,from=LASTF[key];LASTF[key]=to;if(from===undefined||from===to)return;e.style.transition='none';e.style.transform=from;e.getBoundingClientRect();e.style.transition='';e.style.transform=to})}
