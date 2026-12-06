// ---------- Recipes: parsing, scaling to servings, recipe views, cook mode with timers, sharing
const RECIPE_PARTS=[];let RECIPES=null;
function parseRecipes(){if(RECIPES)return RECIPES;RECIPES={};RECIPE_PARTS.join('\n').split('\n').forEach(l=>{if(!l.trim())return;const a=l.split('|'),st=a.slice(2);RECIPES[a[0]]={t:+a[1]||0,steps:st.filter(s=>!s.startsWith('Tip: ')),tip:(st.find(s=>s.startsWith('Tip: '))||'').slice(5)}});return RECIPES}
const FRUIT_STEPS={pomegranate:[10,'Score the skin into quarters and break it open over a bowl of water.','Pull out the seeds under the water. The white pith floats up; skim it off and drain.'],
 mango:[5,'Wash and dry the mango.','Slice the two cheeks off either side of the stone, score them in a grid and push the skin up to pop out the cubes.'],
 pineapple:[10,'Cut off the top and bottom, then slice away the skin.','Quarter it lengthways, cut out the hard core and chop.'],
 papaya:[5,'Halve it lengthways and scoop out the seeds.','Peel and cut into cubes.'],
 watermelon:[5,'Wash the rind, then cut into wedges.','Flick out the black seeds, or cut the flesh into cubes.'],
 orange:[3,'Peel and separate into segments.'],mosambi:[3,'Peel and separate into segments, or juice it without straining to keep the fibre.'],
 guava:[3,'Wash well and cut into wedges. The seeds are fine to eat.'],kiwi:[3,'Halve and scoop out with a spoon, or peel and slice.'],
 grapes:[8,'Soak in water with a pinch of salt for {5m}, then rinse and drain.','Pull them off the stems.'],apple:[3,'Wash well and pat dry.','Slice with the peel on for more fibre.'],
 banana:[1,'Peel and eat, or slice into rounds.'],strawberry:[8,'Soak in water for {5m}, then rinse and pat dry.','Pull off the leaves and halve.']};
function attachRecipes(){parseRecipes();for(const d of Object.values(DISH)){
 if(d.custom)d.rc=d.steps&&d.steps.length?{t:+d.time||0,steps:d.steps,tip:''}:null;
 else if(RECIPES[d.name])d.rc=RECIPES[d.name];
 else if(d.role==='F'){const f=FRUIT_STEPS[d.ing[0]?.[0]]||[5,'Wash well, peel if needed and cut into bite-size pieces.'];d.rc={t:f[0],steps:f.slice(1),tip:''}}
 else d.rc=null}}

// scaling helpers
const FRAC={1:'⅛',2:'¼',3:'⅜',4:'½',5:'⅝',6:'¾',7:'⅞'};
function fr(v,den=8){const n=Math.round(v*den);if(n<=0)return'';const w=Math.floor(n/den),r=(n%den)*(8/den);return(w||'')+(r?FRAC[r]:'')}
const spoon=v=>v<.07?'a pinch of':v<.19?'⅛ tsp':v>=3?fr(v/3,4)+' tbsp':fr(v,4)+' tsp';
const TOK=/\{(\d*\.?\d+)(t|T|n|ml|g|m)(?::([^}\/]+)(?:\/([^}]+))?)?\}/g;
function tok(s,k,mode){return s.replace(TOK,(_,q,u,one,many)=>{q=+q;let x;
 if(u==='m'){if(mode==='cook')return`<button class="tmr" data-a="timer" data-m="${q}">${ic('clock','s')}${q} min</button>`;x=q+' min';return mode==='text'?x:`<b class="tm">${x}</b>`}
 const v=q*k;
 if(u==='t')x=spoon(v);else if(u==='T')x=spoon(v*3);
 else if(u==='n'){const c=Math.max(.5,Math.round(v*2)/2);x=fr(c,2)+(one?' '+(c>1?(many||one+'s'):one):'')}
 else if(u==='ml')x=v>=1000?(Math.round(v/100)/10)+' L':Math.max(10,Math.round(v/10)*10)+' ml';
 else x=Math.max(5,Math.round(v/5)*5)+' g';
 return mode==='text'?x:`<b>${x}</b>`})}
const PIECE={onion:110,tomato:100,potato:150,carrot:70,capsicum:120,cucumber:200,beetroot:120,sweetpotato:200,brinjal:250,zucchini:200,avocado:180};
function iq(id,g){const i=ING[id];if(!i||id==='spice')return'to taste';
 if(id==='oil'||id==='olive'||id==='ghee')return spoon(g/4.5).replace('a pinch of','a few drops');
 if(id==='butter')return spoon(g/4.7).replace('a pinch of','a little');
 if(id==='sugar')return spoon(g/4.2);
 if(id==='milk'||id==='cocowater')return g>=1000?(Math.round(g/100)/10)+' L':Math.max(10,Math.round(g/10)*10)+' ml';
 if(i.pc){const c=g/i.pc;if(id==='bread')return fr(Math.max(.5,c),2)+(c>1.25?' slices':' slice');if(id==='protein')return fr(Math.max(.5,c),2)+(c>1.25?' scoops':' scoop');if(id==='egg')return String(Math.max(1,Math.round(c)));return fr(Math.max(.25,c),4)}
 const b=g>=1000?(Math.round(g/100)/10)+' kg':Math.max(5,Math.round(g/5)*5)+' g',p=PIECE[id];return p&&g>=p*.3?b+' (about '+fr(g/p,4)+' medium)':b}
const rowI=(i,g,still)=>`<div class="ri"${still?'':` data-a="ingpop" data-id="${i}"`}>${gi(i)}<span class="sp">${h(iname(ING[i]))}</span><b>${h(iq(i,g))}</b></div>`;
const servRow=(serv,cost)=>{const ps={.75:'small',1.25:'large',1.5:'extra large'}[pf()],note=[cost?'About '+rs(cost)+' of ingredients.':'',ps?'Amounts are for '+ps+' portions, as set in Household.':''].filter(Boolean).join(' ');
 return`<div class="row"><span class="sp">Serves</span><span class="stp"><button data-a="rserv" data-n="-1" aria-label="Fewer servings">−</button><b>${serv}</b><button data-a="rserv" data-n="1" aria-label="More servings">+</button></span></div>${note?`<div class="mut" style="margin-top:6px">${note}</div>`:''}`};

// dish recipe card (dish page)
function recipeCard(d,serv){const rc=d.rc,k=serv*pf();
 return`<div class="card"><div class="row" style="margin-bottom:12px"><h3 class="sp" style="margin:0">Recipe</h3>${rc&&rc.t?`<span class="chip n">${ic('clock','s')}${rc.t} min</span>`:''}</div>${servRow(serv,d.cost*k)}
 <div class="rsub">Ingredients</div>${d.ing.map(([i,g])=>rowI(i,g*k)).join('')}<div class="mut" style="margin-top:6px">${d.ing.some(([i])=>i==='spice')?'Spices and extras are named in the steps. ':''}Tap an ingredient to skip it.</div>
 <div class="rsub">Steps</div>${rc?`<ol class="steps">${rc.steps.map(s=>`<li>${tok(h(s),k)}</li>`).join('')}</ol>${rc.tip?`<div class="tipb"><b>Tip</b>${h(rc.tip)}</div>`:''}
 <div class="row" style="margin-top:14px">${d.role!=='F'?`<button class="btn p sp" data-a="cook" data-id="${d.id}">${ic('pot')}Start cooking</button><button class="btn" data-a="sharerc" data-id="${d.id}" aria-label="Share recipe">${ic('share')}</button>`:`<button class="btn sp" data-a="sharerc" data-id="${d.id}">${ic('share')}Share</button>`}</div>${d.custom?`<button class="btn ghost w" style="margin-top:6px" data-a="editrc" data-id="${d.id}">${ic('edit','s')}Edit the steps</button>`:''}`
 :`<p class="mut">No steps yet.</p>${d.custom?`<button class="btn w" data-a="editrc" data-id="${d.id}">${ic('edit')}Add the steps</button>`:''}`}</div>
 <div class="card"><h3>Your notes</h3><textarea class="note" rows="3" data-c="note" data-id="${d.id}" placeholder="For example: less chilli, or how your family likes it">${h(S.notes[d.id]||'')}</textarea></div>`}
function editRcSheet(id){return()=>{const c=S.cdish[id]||{};return sheet('Steps for '+(c.name||'dish'),`<div class="card"><label class="f" style="margin-top:0">Time in minutes</label><input type="number" id="rctm" value="${h(c.time||'')}" placeholder="For example 30"><label class="f">Steps, one per line</label><textarea class="note" id="rcst" rows="10" placeholder="Heat the oil and add cumin seeds&#10;Add the onion and cook until golden">${h((c.steps||[]).join('\n'))}</textarea></div><button class="btn p big w" data-a="savercedit" data-id="${id}">Save the steps</button>`)}}

// meal recipe page: every dish of one meal, longest first, with one combined ingredient list
function mealItems(d,sid){const m=S.days[d]?.meals?.[sid];return(m?.items||[]).map(x=>({x,dd:DISH[x.d]})).filter(o=>o.dd).sort((a,b)=>(b.dd.rc?.t||0)-(a.dd.rc?.t||0))}
const cookable=o=>o.dd.rc&&o.dd.role!=='F';
const hasRecipe=m=>(m?.items||[]).some(x=>DISH[x.d]?.rc&&DISH[x.d].role!=='F');
function mealAgg(items,k){const agg={};items.forEach(({x,dd})=>dd.ing.forEach(([i,g])=>agg[i]=(agg[i]||0)+g*x.q*k));return agg}
function mealRecipeSheet(d,sid){return()=>{const s=tplOf(d).slots.find(x=>x.id===sid),serv=S.ui.rserv||headcount(d),k=serv*pf(),items=mealItems(d,sid);
 if(!items.length)return sheet('Recipe','<p class="mut">Nothing is planned for this meal.</p>');
 const first=items[0].dd,cooks=items.filter(cookable).length;
 return sheet(`${s?.name||'Meal'}, ${fmtD(d)}`,`<div class="card">${servRow(serv,items.reduce((a,{x,dd})=>a+dd.cost*x.q*k,0))}${items.length>1&&first.rc?`<div class="mut" style="margin-top:10px">Start with ${h(first.name)}; it takes the longest, about ${first.rc.t} min.</div>`:''}
  <div class="row" style="margin-top:14px">${cooks?`<button class="btn p sp" data-a="cookmeal" data-d="${d}" data-s="${sid}">${ic('pot')}Start cooking</button>`:''}<button class="btn${cooks?'':' sp'}" data-a="sharemeal" data-d="${d}" data-s="${sid}" aria-label="Share these recipes">${ic('share')}${cooks?'':'Share'}</button></div></div>
  <div class="card"><h3>Everything you need</h3>${Object.entries(mealAgg(items,k)).map(([i,g])=>rowI(i,g)).join('')}</div>
  ${items.map(({x,dd})=>`<div class="card"><div class="row" style="margin-bottom:8px"><div style="width:58px;flex:0 0 58px">${ART.dish(dd)}</div><div class="sp"><b class="disp" style="font-size:18px">${x.q>1?x.q+' × ':''}${h(dd.name)}</b><div class="mut">${dd.rc?.t?dd.rc.t+' min':'No steps yet'}</div></div><button class="link" data-a="dish" data-id="${dd.id}" data-d="${d}">Details</button></div>${dd.rc?`<ol class="steps">${dd.rc.steps.map(st=>`<li>${tok(h(st),k*x.q)}</li>`).join('')}</ol>${dd.rc.tip?`<div class="tipb"><b>Tip</b>${h(dd.rc.tip)}</div>`:''}`:''}</div>`).join('')}`)}}

// sharing as plain text (for WhatsApp or your cook)
function recipeBody(d,k){const rc=d.rc;let o='Ingredients\n'+d.ing.map(([i,g])=>`• ${iname(ING[i])}: ${iq(i,g*k)}`).join('\n');
 if(rc){o+='\n\nSteps\n'+rc.steps.map((s,n)=>`${n+1}. ${tok(s,k,'text')}`).join('\n');if(rc.tip)o+='\nTip: '+rc.tip}
 if(S.notes[d.id])o+='\n\nNote: '+S.notes[d.id];return o}
const recipeText=(d,serv)=>`${d.name} (serves ${serv}${d.rc?.t?', about '+d.rc.t+' min':''})\n\n`+recipeBody(d,serv*pf());
function mealShareText(d,sid){const items=mealItems(d,sid),serv=S.ui.rserv||headcount(d),k=serv*pf(),s=tplOf(d).slots.find(x=>x.id===sid);
 return`${s?.name||'Meal'} for ${fmtD(d)}, serves ${serv}\n\n`+items.map(({x,dd})=>`${x.q>1?x.q+' × ':''}${dd.name}${dd.rc?.t?' (about '+dd.rc.t+' min)':''}\n`+recipeBody(dd,k*x.q)).join('\n\n———\n\n')}

// cook mode: one big step at a time, tap-to-start timers, screen kept on where the phone allows
let COOK=null,TMR=null,AC=null;
function cookSteps(list,k){const out=[];list.forEach(({dd,q})=>(dd.rc?.steps||[]).forEach((t,j,a)=>out.push({dish:dd.name,dd,text:t,k:k*q,last:j===a.length-1})));return out}
function awake(on){const n=NATIVE();if(n&&n.keepAwake){try{n.keepAwake(!!on);return}catch(e){}}
 if(!on){try{COOK&&COOK.lock&&COOK.lock.release()}catch(e){}return}
 try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(l=>{if(COOK)COOK.lock=l;else l.release()}).catch(()=>{})}catch(e){}}
function openCook(title,steps,ctx,ings,multi){COOK={title,steps,i:0,ctx,ings,multi};const o=openOv('sheet',cookView);o.onclose=endCook;awake(1)}
function endCook(){if(COOK){awake(0);COOK=null}}
document.addEventListener('visibilitychange',()=>{if(COOK&&document.visibilityState==='visible'&&!NATIVE())awake(1)});
function tPill(){if(!TMR)return'';const left=Math.max(0,Math.round((TMR.end-Date.now())/1000));return`<div class="tpill">${ic('clock')}<b class="tleft">${pad(Math.floor(left/60))}:${pad(left%60)}</b><span class="sp">${h(TMR.label)}</span><button class="btn sm lt" data-a="timerstop">Stop</button></div>`}
function cookView(){const c=COOK;if(!c||!c.steps.length)return sheet('Cook','<p class="mut">No steps to show.</p>');const st=c.steps[c.i],n=c.steps.length,last=c.i===n-1;
 return`<div class="cook"><div class="shh"><button class="icb" data-a="close" aria-label="Close cook mode">${ic('x')}</button><h2>${h(c.title)}</h2><button class="btn sm" data-a="cookings">Ingredients</button></div>
 <div class="ck-prog"><b style="width:${((c.i+1)/n*100).toFixed(1)}%"></b></div><div class="tpw">${tPill()}</div>
 <div class="ck-body"><div class="ck-art">${ART.dish(st.dd)}</div><div class="ck-n">Step ${c.i+1} of ${n}${c.multi?', '+h(st.dish):''}</div><div class="ck-t">${tok(h(st.text),st.k,'cook')}</div>${st.last&&st.dd.rc?.tip?`<div class="tipb" style="margin-top:18px"><b>Tip</b>${h(st.dd.rc.tip)}</div>`:''}</div>
 <div class="ck-nav"><button class="btn big" data-a="cookprev"${c.i?'':' disabled'}>${ic('back')}Back</button><button class="btn p big sp" data-a="cooknext">${last?'Done':'Next step'}${last?'':ic('next')}</button></div></div>`}
function ding(){const n=NATIVE();if(n&&n.alert){try{if(n.alert()==='ok')return}catch(e){}}try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const t0=AC.currentTime;[0,.45,.9].forEach(t=>{const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=880;o.connect(g);g.connect(AC.destination);g.gain.setValueAtTime(.0001,t0+t);g.gain.exponentialRampToValueAtTime(.5,t0+t+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+t+.38);o.start(t0+t);o.stop(t0+t+.42)})}catch(e){}try{navigator.vibrate&&navigator.vibrate([300,150,300,150,300])}catch(e){}}
setInterval(()=>{if(!TMR)return;const left=TMR.end-Date.now();if(left<=0){const lab=TMR.label;TMR=null;ding();$$('.tpw').forEach(p=>p.innerHTML='');toast('Time\'s up: '+lab);return}const s=Math.round(left/1000);$$('.tleft').forEach(e=>e.textContent=pad(Math.floor(s/60))+':'+pad(s%60))},500);
const RA={
 rserv:e=>{S.ui.rserv=Math.max(1,Math.min(20,(S.ui.rserv||1)+ +e.n));refresh()},
 mealrc:e=>{S.ui.rserv=headcount(e.d);openFromPop('sheet',mealRecipeSheet(e.d,e.s))},
 cook:e=>{const d=DISH[e.id];if(!d?.rc)return;const k=(S.ui.rserv||1)*pf();openCook(d.name,cookSteps([{dd:d,q:1}],k),null,d.ing.map(([i,g])=>[i,g*k]),false)},
 cookmeal:e=>{const items=mealItems(e.d,e.s),k=(S.ui.rserv||headcount(e.d))*pf(),s=tplOf(e.d).slots.find(x=>x.id===e.s);const ck=items.filter(cookable);openCook(s?.name||'Meal',cookSteps(ck.map(({x,dd})=>({dd,q:x.q})),k),{d:e.d,s:e.s},Object.entries(mealAgg(ck,k)),ck.length>1)},
 cookprev:()=>{if(COOK&&COOK.i>0){COOK.i--;refresh()}},
 cooknext:()=>{if(!COOK)return;if(COOK.i<COOK.steps.length-1){COOK.i++;refresh();return}const ctx=COOK.ctx;closeThen(()=>{if(ctx&&!(meal(ctx.d,ctx.s).st==='done'))toast('Enjoy your meal','Mark eaten',()=>{meal(ctx.d,ctx.s).st='done';refresh();toast('Marked eaten')});else toast('Enjoy your meal')})},
 cookings:()=>openOv('pop',()=>pop('Ingredients',(COOK?.ings||[]).map(([i,g])=>rowI(i,g,1)).join('')+'<div class="mut" style="margin-top:8px">Spices and extras are named in the steps.</div><button class="btn p w" style="margin-top:14px" data-a="close">Back to the steps</button>')),
 timer:e=>{const m=+e.m;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume&&AC.resume()}catch(err){}const st=COOK?.steps[COOK.i];TMR={end:Date.now()+m*60000,label:(COOK?.multi&&st?st.dish+', ':'')+m+' min'};refresh();toast('Timer set for '+m+' min')},
 timerstop:()=>{TMR=null;refresh()},
 sharerc:e=>{const d=DISH[e.id];if(d)shareText(recipeText(d,S.ui.rserv||1))},
 sharemeal:e=>shareText(mealShareText(e.d,e.s)),
 editrc:e=>openOv('sheet',editRcSheet(e.id)),
 savercedit:e=>{const c=S.cdish[e.id];if(!c)return;c.steps=$('#rcst').value.split('\n').map(x=>x.trim()).filter(Boolean);c.time=+$('#rctm').value||0;buildData();save();closeThen(()=>{refresh();toast('Steps saved')})}
};
