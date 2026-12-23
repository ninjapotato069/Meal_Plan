// ---------- Data logger. One flat, time-stamped list (S.log) holds everything: meals, extra food, water, sleep, movement, habits, weight, notes.
// Entry: {i:id, d:'YYYY-MM-DD', t:'HH:MM', k:kind, ...}. Food values are stored with the entry, so later menu edits never rewrite history.
const LKIND={meal:'Meal',food:'Extra food',water:'Water',sleep:'Sleep',move:'Movement',habit:'Habit',weight:'Weight',note:'Note',order:'Grocery order'};
const LCOL={meal:'kcal',food:'kcal',water:'water',sleep:'sleep',move:'move',habit:'habit',weight:'weight',note:'weight',order:'veg'};
const LGL={meal:'food',food:'food',water:'water',sleep:'sleep',move:'move',habit:'habit',weight:'weight',note:'note',order:'order'};
let LIX=null;
const nowT=()=>{const d=new Date();return pad(d.getHours())+':'+pad(d.getMinutes())};
function logIx(){if(!LIX){LIX={by:{},st:{}};for(const e of S.log)(LIX.by[e.d]=LIX.by[e.d]||[]).push(e)}return LIX}
const logOf=d=>logIx().by[d]||[];
let LSEQ=0;
function addLog(e){const x=Object.assign({i:Date.now().toString(36)+(LSEQ++%1296).toString(36).padStart(2,'0'),d:today(),t:nowT()},e);S.log.push(x);LIX=null;return x}
function delLog(i){S.log=S.log.filter(e=>e.i!==i);LIX=null}
const byTime=(a,b)=>(a.d+a.t).localeCompare(b.d+b.t);

// planned meals: the tick on the plan and the log entry always move together
const r1=x=>Math.round(x*10)/10;
function mealEntry(d,sid,m,s,t){const n=mtot(m);return{k:'meal',d,t,s:sid,n:s?.name||'Meal',m:mealText(m),x:(m.items||[]).map(x=>[x.d,x.q]),K:Math.round(n.k),P:r1(n.p),C:r1(n.c),F:r1(n.f),V:r1(n.v)}}
const unlogMeal=(d,sid)=>{S.log=S.log.filter(e=>!(e.k==='meal'&&e.d===d&&e.s===sid));LIX=null};
function setEaten(d,sid,on,t){const m=meal(d,sid);unlogMeal(d,sid);if(!on){if(m.st==='done')m.st='';return}
 m.st='done';const s=tplOf(d).slots.find(x=>x.id===sid);addLog(mealEntry(d,sid,m,s,t||(d===today()?nowT():s?.time||'12:00')))}

// first run after version 1.x: turn ticked meals and saved weights into log entries
function migrateLog(){let n=0;for(const[d,r]of Object.entries(S.days))for(const[sid,m]of Object.entries(r.meals||{}))if(m.st==='done'&&(m.items||[]).length&&!S.log.some(e=>e.k==='meal'&&e.d===d&&e.s===sid)){
  const s=(tplById(r.tpl)||tplOf(d)).slots.find(x=>x.id===sid);addLog(mealEntry(d,sid,m,s,s?.time||'12:00'));n++}
 (S.weights||[]).forEach(w=>{if(w&&w.d&&+w.w>0&&!S.log.some(e=>e.k==='weight'&&e.d===w.d)){addLog({k:'weight',d:w.d,t:'07:30',kg:+w.w});n++}});delete S.weights;S.v=3;if(+S.portion===1){S.portion=0;resize(addD(monday(today()),7))}S.log.sort(byTime);LIX=null;return n}

// ---------- targets and daily figures
const me=()=>S.members.find(m=>m.id===S.me)||S.members[0];
const lastWeight=()=>{let b=null;for(const e of S.log)if(e.k==='weight'&&(!b||byTime(e,b)>0))b=e;return b};
function goals(){const m=me(),t=tgt(m);return{kcal:t.k,prot:t.p,water:+S.targets.water||Math.max(2000,Math.round(m.wt*35/250)*250),habit:S.habits.length,move:+S.targets.move||30,veg:+S.targets.veg||5,sleep:+S.targets.sleep||7.5}}
function dayStats(d){const ix=logIx();if(ix.st[d])return ix.st[d];const o={kcal:0,prot:0,c:0,f:0,veg:0,water:0,move:0,sleep:0,habit:0,hb:new Set(),weight:0,meals:0,off:0,offK:0,n:0,food:0,late:''};
 for(const e of logOf(d)){o.n++;const q=e.k==='food'?+e.q||1:1;
  if(e.k==='meal'||e.k==='food'){o.kcal+=e.K*q;o.prot+=e.P*q;o.c+=e.C*q;o.f+=e.F*q;o.veg+=(e.V||0)*q;o.food++;if(e.k==='meal')o.meals++;else{o.off++;o.offK+=e.K*q}if(e.t>o.late)o.late=e.t}
  else if(e.k==='water')o.water+=+e.ml||0;else if(e.k==='move')o.move+=+e.min||0;else if(e.k==='sleep')o.sleep+=+e.h||0;else if(e.k==='weight')o.weight=+e.kg;else if(e.k==='habit')o.hb.add(e.h)}
 o.habit=S.habits.filter(h=>o.hb.has(h.id)).length;return ix.st[d]=o}
function levels(d){const s=dayStats(d),g=goals(),o={};for(const k of BOWLS)o[k]=g[k]?s[k]/g[k]:0;return o}
// calories count as full inside 90 to 110 percent of target; everything else fills at its target
const isFull=(k,p)=>k==='kcal'?p>=.9&&p<=1.1:p>=.995;
const isOver=(k,p)=>k==='kcal'&&p>1.1;
const bowlView=d=>{const l=levels(d),o={};for(const k of BOWLS)o[k]=isFull(k,l[k])?1:isOver(k,l[k])?.9999:Math.min(.985,l[k]);return o};
const bowlsFull=d=>{const l=levels(d);return BOWLS.filter(k=>isFull(k,l[k])).length};
function streak(){let d=today(),n=0;if(!dayStats(d).food)d=addD(d,-1);while(dayStats(d).food){n++;d=addD(d,-1)}return n}
function bestStreak(){let b=0,n=0,p='';for(const d of Object.keys(logIx().by).sort()){if(!dayStats(d).food)continue;n=p&&addD(p,1)===d?n+1:1;p=d;b=Math.max(b,n)}return b}
const ltr=ml=>ml<1000?ml+' ml':(Math.round(ml/50)/20).toString()+' L';
const hrs=h=>{const a=Math.floor(h),b=Math.round((h-a)*60);return a+' h'+(b?' '+b+' min':'')};
const one=x=>(Math.round(x*10)/10).toString();
const fmtV={kcal:v=>Math.round(v).toLocaleString('en-IN')+' kcal',prot:v=>Math.round(v)+' g',water:ltr,habit:v=>String(v),move:v=>Math.round(v)+' min',veg:v=>one(v),sleep:hrs,weight:v=>one(v)+' kg'};
// one line of state for a tracker, e.g. "820 kcal left"
function trackLine(k,d){const v=dayStats(d)[k],g=goals()[k],p=g?v/g:0;
 if(k==='habit')return g?`${v} of ${g} done`:'No habits yet';
 if(k==='veg')return`${one(v)} of ${g} servings`;
 if(isOver(k,p))return`${fmtV[k](v-g)} over ${fmtV[k](g)}`;
 return`${fmtV[k](v)} of ${fmtV[k](g)}`}
function rangeStats(f,t){const o={days:0,n:0,kcal:0,prot:0,water:0,wd:0,veg:0,move:0,sleep:0,sd:0,offK:0,full:{},best:null,meals:0,off:0};BOWLS.forEach(k=>o.full[k]=0);const g=goals();
 for(let d=f;d<=t;d=addD(d,1)){const s=dayStats(d);o.days++;if(s.n)o.n++;if(s.food){o.fd=(o.fd||0)+1;o.kcal+=s.kcal;o.prot+=s.prot;o.veg+=s.veg;o.offK+=s.offK;o.meals+=s.meals;o.off+=s.off}if(s.water){o.water+=s.water;o.wd++}o.move+=s.move;if(s.sleep){o.sleep+=s.sleep;o.sd++}
  const l=levels(d);let full=0;BOWLS.forEach(k=>{if(isFull(k,l[k])){o.full[k]++;full++}});if(full&&(!o.best||full>o.best.full))o.best={d,full}}
 const F=o.fd||0;o.fd=F;o.avg={kcal:F?o.kcal/F:0,prot:F?o.prot/F:0,veg:F?o.veg/F:0,water:o.wd?o.water/o.wd:0,sleep:o.sd?o.sleep/o.sd:0,move:o.move/o.days};o.goal=g;return o}
// averages for a week that's still running stop at yesterday, so a half-logged today doesn't drag them down
const lastFull=(f,e)=>e===today()&&rangeStats(f,addD(e,-1)).fd>=2?addD(e,-1):e;
// foods that would close a protein gap, from what this person eats
const PFOOD=[['100 g paneer',18,'d'],['100 g chicken',25,'m'],['2 eggs',12,'e'],['50 g soya chunks',26,'s'],['a bowl of dal',9,''],['a bowl of curd',7,'d'],['a handful of roasted chana',6,'']];
function protTip(gap){const m=me(),no=({veg:'mfhe',egg:'mfh',nonveg:'',vegan:'mfhed',jain:'mfhej'}[m.diet]||'')+(m.allergies||[]).join(''),L=PFOOD.filter(x=>!x[2]||!no.includes(x[2]));let best=null;
 for(let i=0;i<L.length;i++)for(let j=i;j<L.length;j++){const a=i===j?[L[i]]:[L[i],L[j]],e=Math.abs(a.reduce((t,x)=>t+x[1],0)-gap)+(a.length-1);if(!best||e<best.e)best={a,e}}
 if(gap>32)return`Put a protein food in every meal, like ${L.slice(0,2).map(x=>x[0]+' ('+x[1]+' g)').join(' or ')}.`;
 const t=best.a.map(x=>x[0]).join(' and ');return t[0].toUpperCase()+t.slice(1)+` would cover it.`}
// plain-language findings for a stretch of days; only says what the log supports
function findings(f,t){const r=rangeStats(f,t),g=r.goal,out=[],add=(k,x)=>out.push([k,x]);if(r.fd<2)return out;
 const kd=r.avg.kcal/g.kcal,pd1=r.avg.prot-g.prot;
 if(kd>=.8)add('prot',pd1>=-3?`Protein averaged ${Math.round(r.avg.prot)} g a day, on target.`:`Protein averaged ${Math.round(r.avg.prot)} g a day, ${Math.round(-pd1)} g short. ${protTip(-pd1)}`);
 add('kcal',kd>1.1?`You ate about ${Math.round(r.avg.kcal-g.kcal)} kcal a day over target.`:kd<.8?`You logged only ${Math.round(kd*100)}% of your calories, so some meals are probably missing. Tick them off as you eat for a truer picture.`:kd<.9?`Calories averaged ${Math.round(r.avg.kcal).toLocaleString('en-IN')} a day, a little under your ${g.kcal.toLocaleString('en-IN')} target.`:`Calories stayed close to target at ${Math.round(r.avg.kcal).toLocaleString('en-IN')} a day.`);
 const by={};let tot=0;for(let d=f;d<=t;d=addD(d,1))for(const e of logOf(d))if(e.k==='meal'||e.k==='food'){const K=e.K*(e.k==='food'?+e.q||1:1),n=e.k==='food'?'off-plan food':e.n.toLowerCase();by[n]=(by[n]||0)+K;tot+=K}
 const top=Object.entries(by).sort((a,b)=>b[1]-a[1])[0];if(r.offK/r.kcal>.2)add('food',`${Math.round(r.offK/r.kcal*100)}% of your calories came from outside the plan.`);else if(top&&top[1]/tot>.36)add('food',`${top[0][0].toUpperCase()+top[0].slice(1)} is your biggest meal: ${Math.round(top[1]/tot*100)}% of the day's calories.`);
 if(r.wd)add('water',r.full.water>=r.days*.7?`You reached your water target on ${r.full.water} of ${r.days} days.`:`Water averaged ${ltr(Math.round(r.avg.water/50)*50)} on the days you logged it. Target is ${ltr(g.water)}.`);
 if(r.sd>=2)add('sleep',r.avg.sleep>=g.sleep-.25?`Sleep averaged ${hrs(r1(r.avg.sleep))}, on target.`:`Sleep averaged ${hrs(r1(r.avg.sleep))}, under your ${hrs(g.sleep)} target.`);
 if(r.avg.veg<g.veg*.7)add('veg',`Fruit and veg came to ${one(r.avg.veg)} servings a day. Add a salad or a fruit to reach ${g.veg}.`);
 return out}

// ---------- export
const csvCell=v=>{v=v==null?'':String(v);if(/^[=+@-]/.test(v)&&isNaN(v))v="'"+v;return/[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
const csv=rows=>'\ufeff'+rows.map(r=>r.map(csvCell).join(',')).join('\r\n')+'\r\n';
function logRow(e){const q=e.k==='food'?+e.q||1:1,f=e.k==='meal'||e.k==='food';
 const what={meal:e.m,food:e.n,water:'Water',sleep:'Sleep',move:e.n||'Movement',habit:(S.habits.find(h=>h.id===e.h)||{}).n||e.h,weight:'Weight',note:e.n}[e.k];
 const val={meal:'',food:q,water:e.ml,sleep:e.h,move:e.min,habit:1,weight:e.kg,note:''}[e.k],unit={food:e.u,water:'ml',sleep:'hours',move:'minutes',habit:'done',weight:'kg'}[e.k]||'';
 return[e.d,e.t,e.k==='meal'?e.n:LKIND[e.k],what,val,unit,f?Math.round(e.K*q):'',f?r1(e.P*q):'',f?r1(e.C*q):'',f?r1(e.F*q):'']}
const csvLog=()=>csv([['Date','Time','Type','Item','Amount','Unit','Calories','Protein g','Carbs g','Fat g'],...S.log.slice().sort(byTime).map(logRow)]);
function csvDaily(){const g=goals(),ds=Object.keys(logIx().by).sort();return csv([['Date','Day','Calories','Calorie target','Protein g','Protein target g','Carbs g','Fat g','Fruit and veg servings','Water ml','Movement min','Sleep h','Habits done','Weight kg','Bowls full of 7'],
 ...ds.map(d=>{const s=dayStats(d);return[d,WD[wd(d)],Math.round(s.kcal),g.kcal,r1(s.prot),g.prot,r1(s.c),r1(s.f),r1(s.veg),s.water,s.move,s.sleep||'',s.habit,s.weight||'',bowlsFull(d)]})])}
const csvOrders=()=>csv([['Date','Store','Item','Quantity','Unit','Price Rs','Order total Rs','Note'],...S.orders.slice().sort((a,b)=>a.date.localeCompare(b.date)).flatMap(o=>(o.items||[]).length?o.items.map((i,n)=>[o.date,o.platform,i.n,i.q||'',i.u||'',i.p||'',n?'':o.total,n?'':o.note]):[[o.date,o.platform,'','','','',o.total,o.note]])]);
function fileOut(name,mime,text,share){const n=NATIVE();if(n&&(share?n.shareFile:n.saveText)){let r='err';try{r=share?n.shareFile(name,mime,text):n.saveText(name,mime,text)}catch(e){}if(r==='ok')return'ok';if(r!=='err:api')return'err';if(n)return'api'}
 try{const u=URL.createObjectURL(new Blob([text],{type:mime})),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);return'ok'}catch(e){return'err'}}
