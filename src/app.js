// ---------- helpers
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const ds=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const pd=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const addD=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return ds(d)};
const wd=s=>(pd(s).getDay()+6)%7;
const monday=s=>addD(s,-wd(s));
const today=()=>ds(new Date());
const WD=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const fmtD=s=>WD[wd(s)]+' '+pd(s).getDate()+' '+MON[pd(s).getMonth()];
const rs=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const opts=(arr,sel)=>arr.map(o=>{const[v,l]=Array.isArray(o)?o:[o,o];return`<option value="${h(v)}"${String(v)===String(sel)?' selected':''}>${h(l)}</option>`}).join('');
function toast(t){const e=$('#toast');e.textContent=t;e.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display='none',2200)}

// ---------- constants
const THEMES=[['','No theme'],['vrat','Vrat / Upwas'],['paneer','Paneer'],['chicken','Chicken'],['dal','Dal'],['fish','Seafood'],['egg','Egg'],['mutton','Mutton']];
const TIERS=[['tight','Tight budget'],['standard','Standard'],['premium','Premium'],['exq','Exquisite']];
const GOALS=[['clean','Eat clean (balanced)'],['hp','High protein'],['lowcarb','High protein + low carb'],['comfort','Home-style comfort']];
const TYPES=[['normal','Normal'],['vrat','Vrat'],['cheat','Cheat day'],['out','Eating out'],['fast','Full fast'],['skip','Away / skip']];
const KINDS=[['breakfast','Breakfast'],['fruit','Fruit'],['lunch','Lunch'],['snack','Snack'],['shake','Shake'],['dinner','Dinner']];
const ALLERG=[['d','Dairy / lactose'],['g','Gluten'],['n','Tree nuts'],['p','Peanuts'],['e','Egg'],['f','Fish'],['h','Shellfish'],['s','Soy']];
const DIETS=[['nonveg','Non-veg'],['egg','Eggetarian'],['veg','Vegetarian'],['vegan','Vegan'],['jain','Jain']];
const PLATFORMS=['Blinkit','Zepto','Swiggy Instamart','BigBasket','Amazon Fresh','JioMart','DMart','Local market / mandi','Meat / fish shop','Kirana store','Other'];
const TIERCAP={tight:60,standard:130,premium:250,exq:1e9},DAYCAP={tight:130,standard:260,premium:450,exq:0};
const SHAKE='plant-protein-shake-1-scoop-water';
const sl=(id,kind,name,time,weight,maxRoti,fixed)=>({id,kind,name,time,weight:weight||'normal',maxRoti:maxRoti??2,fixed:fixed||''});
const DEF=()=>({v:1,city:'Pune',tier:'standard',weeklyBudget:0,goal:'clean',noRepeat:5,localPref:2,vratSkipLunch:true,nvThemeOnly:true,tpl:'m3f',
 members:[{id:1,name:'Me',age:30,sex:'M',wt:72,ht:172,act:1.375,goal:'lose',diet:'nonveg',allergies:[],kcal:0,protein:0}],
 dislikes:[],
 templates:[
  {id:'m3f',name:'3 meals + fruit',slots:[sl('b','breakfast','Breakfast','08:00','light'),sl('f','fruit','Fruit','11:00'),sl('l','lunch','Lunch','13:30','heavy',2),sl('d','dinner','Dinner','19:00','light',1)]},
  {id:'if2',name:'IF 2 meals + fruit (10 PM – 12 PM fast)',slots:[sl('l','lunch','Lunch','12:30','heavy',1),sl('f','fruit','Fruit snack','16:30'),sl('d','dinner','Dinner','19:30','light',1)]},
  {id:'nodin',name:'No dinner + protein shake',slots:[sl('b','breakfast','Breakfast','10:00','normal'),sl('f','fruit','Fruit','12:00'),sl('l','lunch','Lunch','14:00','heavy',1),sl('k','shake','Protein shake','17:30','light',0,SHAKE)]},
  {id:'m3s',name:'3 meals + evening snack',slots:[sl('b','breakfast','Breakfast','08:30','normal'),sl('l','lunch','Lunch','13:30','normal',2),sl('s','snack','Evening snack','17:00'),sl('d','dinner','Dinner','20:00','normal',2)]},
  {id:'omad',name:'One meal + fruit',slots:[sl('l','lunch','Main meal','14:00','heavy',2),sl('f','fruit','Fruit','18:00')]}],
 rules:{0:{theme:'vrat'},1:{theme:'paneer'},2:{theme:'chicken'},3:{theme:'dal'},4:{theme:'fish'},5:{theme:''},6:{theme:''}},
 onb:0,pantry:['spice','oil','sugar'],portion:1,wkndUp:false,variety:2,theme:'auto',weights:[],
 days:{},orders:[],ratings:{},cing:{},cdish:{},prices:{},bought:{},ui:{view:'week',cur:today(),lib:'dish'}});
let S,ING={},DISH={};
function load(){let raw=null;try{raw=JSON.parse(localStorage.getItem('thali.v1')||'null')}catch(e){}S=Object.assign(DEF(),raw||{});if(raw&&raw.onb===undefined)S.onb=1;S.ui=Object.assign(DEF().ui,S.ui||{});S.ui.cur=today();applyTheme()}
function save(){try{localStorage.setItem('thali.v1',JSON.stringify(S))}catch(e){toast('Could not save')}}

// ---------- data build
function buildData(){
 ING={};
 ING_RAW.trim().split('\n').forEach(l=>{const a=l.split('|');ING[a[0]]={id:a[0],name:a[1],cat:+a[2],k:+a[3],p:+a[4],c:+a[5],f:+a[6],price:+a[7],fl:a[8]||'',z:a[9]?a[9].split(','):[],se:a[10]?a[10].split(',').map(Number):[],pc:+a[11]||0}});
 Object.values(S.cing).forEach(i=>ING[i.id]=Object.assign({z:[],se:[],fl:'',pc:0,custom:1},i));
 for(const k in S.prices)if(ING[k])ING[k].price=S.prices[k];
 DISH={};
 DISH_RAW.trim().split('\n').forEach(l=>{const a=l.split('|');addDish({id:slug(a[0]),name:a[0],slots:a[1].replace(/,/g,''),role:a[2],tags:a[3]?a[3].split(','):[],z:a[4]?a[4].split(','):[],ing:a[5].split(',').map(x=>{const[i,g]=x.split(':');return[i,+g]})})});
 Object.values(ING).filter(i=>i.cat===8).forEach(i=>addDish({id:'fruit-'+i.id,name:i.name,slots:'FS',role:'F',tags:['light','vrat'],z:[],ing:[[i.id,FRUIT_PORTION[i.id]||150]]}));
 Object.values(S.cdish).forEach(d=>addDish(Object.assign({custom:1},d)));
}
function addDish(d){let k=0,p=0,c=0,f=0,cost=0,fl='';d.ing=d.ing.filter(([i])=>ING[i]);
 d.ing.forEach(([i,g])=>{const n=ING[i];k+=n.k*g/100;p+=n.p*g/100;c+=n.c*g/100;f+=n.f*g/100;cost+=n.price*g/1000;fl+=n.fl});
 Object.assign(d,{k,p,c,f,cost,fl,x:fl.includes('x')});DISH[d.id]=d}
const zone=()=>CITIES[S.city]||'W';
const iname=i=>i.id==='fish'?'Fish ('+FISH[zone()]+')':i.name;

// ---------- targets & filters
function tgt(m){const b=10*m.wt+6.25*m.ht-5*m.age+(m.sex==='M'?5:-161);const k=b*m.act+(m.goal==='lose'?-400:m.goal==='gain'?300:0);
 const pk=S.goal==='hp'||S.goal==='lowcarb'?1.6:m.goal==='lose'?1.4:1.2;return{k:+m.kcal||Math.round(k/10)*10,p:+m.protein||Math.round(m.wt*pk)}}
function hhT(){const t=S.members.map(tgt),n=t.length||1;return{k:t.reduce((a,x)=>a+x.k,0)/n||2000,p:t.reduce((a,x)=>a+x.p,0)/n||70}}
function blockedFlags(){const b=new Set();S.members.forEach(m=>{({veg:'mfhe',egg:'mfh',nonveg:'',vegan:'mfhed',jain:'mfhej'}[m.diet]||'').split('').forEach(x=>b.add(x));(m.allergies||[]).forEach(a=>b.add(a))});return b}
function avail(d,month,z){for(const[i]of d.ing){const n=ING[i];if(n.z.length&&!n.z.includes(z))return'region';if(n.se.length&&!n.se.includes(month))return'season'}return''}
const tplById=id=>S.templates.find(t=>t.id===id);
const tplOf=(date,ov)=>tplById(ov)||tplById(S.days[date]?.tpl)||tplById(S.rules[wd(date)]?.tpl)||tplById(S.tpl)||S.templates[0];
const dayType=date=>S.days[date]?.type||(S.rules[wd(date)]?.theme==='vrat'?'vrat':'normal');
const headcount=date=>S.days[date]?.hc||S.members.length||1;
const NV=['chicken','fish','mutton'];
function mkC(date){const type=dayType(date),rule=S.rules[wd(date)]||{};let theme=type==='vrat'?'vrat':(rule.theme==='vrat'?'':rule.theme||'');
 const blocked=blockedFlags(),hasNv=Object.values(S.rules).some(r=>NV.includes(r.theme));
 if(theme==='fish')blocked.add('m');else if(theme==='chicken'||theme==='mutton'){blocked.add('f');blocked.add('h')}
 else if(S.nvThemeOnly&&hasNv)['m','f','h'].forEach(x=>blocked.add(x));
 const recent=new Set(),ever=new Set();
 for(const k in S.days){const diff=(pd(date)-pd(k))/864e5;for(const m of Object.values(S.days[k].meals||{}))for(const x of m.items||[]){ever.add(x.d);if(k!==date&&Math.abs(diff)<=S.noRepeat)recent.add(x.d)}}
 return{date,type,theme,vrat:type==='vrat',month:pd(date).getMonth()+1,zone:zone(),blocked,goal:S.goal,tier:tierFor(date),recent,ever,T:hhT()}}
function okDish(d,c,igTier){
 for(const x of d.fl)if(c.blocked.has(x))return false;
 if(S.ratings[d.id]===-2)return false;
 if(d.ing.some(([i])=>S.dislikes.includes(i)))return false;
 if(avail(d,c.month,c.zone))return false;
 if(d.tags.includes('comfort')&&c.goal!=='comfort')return false;
 if(c.goal==='lowcarb'&&(d.tags.includes('rice')||d.role==='C'&&d.c*4/Math.max(d.k,1)>.5))return false;
 if(!igTier){if(d.x&&(c.tier==='tight'||c.tier==='standard'))return false;if(d.cost>TIERCAP[c.tier])return false}
 return true}
function wt(d,c){let w=!d.z.length?1.5:d.z.includes(c.zone)?1+S.localPref:Math.max(.25,1.3-.45*S.localPref);
 const r=S.ratings[d.id];if(r===1)w*=2.2;if(r===-1)w*=.15;
 if(c.recent.has(d.id))w*=d.role==='F'?.15:'RIK'.includes(d.role)?.7:.03;
 if(!c.ever.has(d.id)&&!'RIFK'.includes(d.role))w*=[1,1.4,2.6][(S.variety||2)-1];
 if(c.goal==='hp'||c.goal==='lowcarb')w*=1+d.p*4/Math.max(d.k,1)*3;
 if(!c.vrat&&d.role==='C'&&d.tags.includes('vrat'))w*=.2;if(c.tier==='tight')w*=50/(15+d.cost);if(c.tier==='exq'&&d.x)w*=2;return w}
function pickW(a,wf){let t=0;const ws=a.map(d=>{const w=Math.max(wf(d),.001);t+=w;return w});let r=Math.random()*t;for(let i=0;i<a.length;i++)if((r-=ws[i])<=0)return a[i];return a[a.length-1]}
function choose(c,used,filters){for(const ig of[false,true])for(const f of filters){const a=Object.values(DISH).filter(d=>!used.has(d.id)&&f(d)&&okDish(d,c,ig));if(a.length)return pickW(a,d=>wt(d,c))}return null}

// ---------- generator
function buildMeal(s,c,used,req){
 const it=[],add=(d,q=1)=>{if(d){it.push({d:d.id,q});used.add(d.id)}return d};
 if(s.fixed&&DISH[s.fixed])return{items:[{d:s.fixed,q:1}]};
 const k=s.kind,th=c.theme&&c.theme!=='vrat'?c.theme:'',T=d=>d.tags.includes(th),L=d=>d.tags.includes('light'),V=d=>!c.vrat||d.tags.includes('vrat');
 if(k==='fruit')add(choose(c,used,[d=>d.role==='F']));
 else if(k==='shake')add(choose(c,used,[d=>d.role==='K']));
 else if(k==='snack')add(choose(c,used,[d=>d.slots.includes('S')&&V(d)]));
 else if(k==='breakfast'){const f=d=>d.role==='C'&&d.slots.includes('B')&&V(d),fl=[];
  if(th&&Math.random()<.5)fl.push(d=>f(d)&&T(d));if(s.weight==='light')fl.push(d=>f(d)&&L(d));fl.push(f);add(choose(c,used,fl))}
 else{const SL=k==='lunch'?'L':'D',light=s.weight==='light'&&c.goal!=='comfort';
  if(c.vrat){if(k==='lunch'&&S.vratSkipLunch)return{items:[],note:'Vrat – no lunch (coconut water / water)'};
   const f=d=>d.role==='C'&&d.slots.includes(SL)&&V(d);add(choose(c,used,[...(light?[d=>f(d)&&L(d)]:[]),f]));return{items:it}}
  const M=d=>d.slots.includes(SL)&&('PAC'.includes(d.role)||light&&d.role==='O'),fl=[];
  if(th&&(req||Math.random()<.6)){if(light)fl.push(d=>M(d)&&T(d)&&L(d));fl.push(d=>M(d)&&T(d))}
  if(light)fl.push(d=>M(d)&&L(d));fl.push(M);
  const m=add(choose(c,used,fl));if(!m)return{items:it};
  const lc=c.goal==='lowcarb',mr=s.maxRoti==null||s.maxRoti===''?2:+s.maxRoti;
  const side=()=>add(choose(c,used,[d=>d.role==='I'&&d.slots.includes(SL)]));
  const sab=()=>add(choose(c,used,[...(light?[d=>d.role==='V'&&d.slots.includes(SL)&&L(d)]:[]),d=>d.role==='V'&&d.slots.includes(SL)]));
  const carb=n=>{if(n<=0)return;const r=choose(c,new Set(),[d=>d.role==='R']);if(r)it.push({d:r.id,q:r.tags.includes('rice')?1:n})};
  if(m.role==='O')add(choose(c,used,[d=>d.slots.includes('D')&&L(d)&&(d.role==='V'||d.role==='I'&&d.id!=='curd'||d.role==='P'&&(!th||T(d)))]));
  else if(m.role==='C'){if(!light&&Math.random()<.4)side()}
  else if(light){sab();if(m.role==='A'&&!lc&&c.goal!=='hp')carb(Math.min(mr,1))}
  else{sab();carb(lc?Math.min(mr,1):mr);side()}}
 return{items:it}}
const pf=()=>+S.portion||1;
function tot(meals){const t={k:0,p:0,c:0,f:0,cost:0,ek:0,ep:0},f=pf();for(const m of Object.values(meals||{})){if(m.st==='skip')continue;for(const x of m.items||[]){const d=DISH[x.d];if(!d)continue;const q=x.q*f;t.k+=d.k*q;t.p+=d.p*q;t.c+=d.c*q;t.f+=d.f*q;t.cost+=d.cost*q;if(m.st==='done'){t.ek+=d.k*q;t.ep+=d.p*q}}}return t}
const dayCap=()=>S.weeklyBudget>0?S.weeklyBudget/7/(S.members.length||1):DAYCAP[S.tier];
function score(meals,c){const t=tot(meals),T=c.T;let s=Math.abs(t.k-T.k)/T.k*4+Math.max(0,T.p-t.p)/T.p*4;const cap=dayCap();if(cap&&t.cost>cap)s+=(t.cost-cap)/cap*3;return s}
function genDay(date,o={}){
 const rec=S.days[date]||(S.days[date]={}),tpl=tplOf(date,o.tpl),c=mkC(date),old=rec.meals||{};rec.tpl=tpl.id;
 if(['cheat','out','fast','skip'].includes(c.type)){rec.meals={};tpl.slots.forEach(s=>{if(old[s.id]?.lock)rec.meals[s.id]=old[s.id]});return}
 let best=null;
 for(let i=0;i<24;i++){const meals={},used=new Set();let first=true;
  tpl.slots.forEach(s=>{const o2=old[s.id];if(o2&&o2.lock)(o2.items||[]).forEach(x=>used.add(x.d))});
  for(const s of tpl.slots){const main=s.kind==='lunch'||s.kind==='dinner',o2=old[s.id];
   if(o2&&(o2.lock||o.keep&&(o2.items||[]).length)){meals[s.id]=o2;(o2.items||[]).forEach(x=>used.add(x.d))}
   else meals[s.id]=buildMeal(s,c,used,main&&first);
   if(main)first=false}
  const sc=score(meals,c);if(!best||sc<best.sc)best={sc,meals}}
 rec.meals=best.meals}
function swapMeal(date,sid){const tpl=tplOf(date),s=tpl.slots.find(x=>x.id===sid),rec=S.days[date]||(S.days[date]={tpl:tpl.id});rec.meals=rec.meals||{};
 const c=mkC(date),used=new Set();Object.values(rec.meals).forEach(m=>(m.items||[]).forEach(x=>{if(!'RIFK'.includes(DISH[x.d]?.role)||m===rec.meals[sid])used.add(x.d)}));
 const mains=tpl.slots.filter(x=>x.kind==='lunch'||x.kind==='dinner');rec.meals[sid]=buildMeal(Object.assign({},s,{fixed:''}),c,used,mains[0]===s)}
const mealText=m=>!m?'—':(m.items||[]).length?m.items.map(x=>(x.q>1?x.q+' × ':'')+(DISH[x.d]?.name||'?')).join(' + '):(m.note||'—');
const planned=date=>Object.values(S.days[date]?.meals||{}).some(m=>(m.items||[]).length);

// ---------- sheets / routing
let sheetFn=null;
const tab=()=>(location.hash.slice(1).split('/')[0])||'home';
function openSheet(fn){sheetFn=fn;const e=$('#sheet');e.classList.add('on');e.innerHTML=fn();e.scrollTop=0;if(!location.hash.endsWith('/s'))location.hash=tab()+'/s'}
function hideSheet(){sheetFn=null;const e=$('#sheet');e.classList.remove('on');e.innerHTML=''}
function closeSheet(){if(location.hash.endsWith('/s'))history.back();else hideSheet()}
function refresh(){save();renderTab();if(sheetFn)$('#sheet').innerHTML=sheetFn()}
const sheet=(title,body,extra='')=>`<div class="sh-h"><button class="back" data-a="close" aria-label="Back">${ic('back')}</button><h2>${h(title)}</h2>${extra}</div><div class="sh-b">${body}</div>`;
window.addEventListener('hashchange',()=>{if(!location.hash.endsWith('/s'))hideSheet();renderTab()});

// ---------- calendar tab
function dayCard(d){const rec=S.days[d]||{},type=dayType(d),tpl=tplOf(d),t=tot(rec.meals),th=S.rules[wd(d)]?.theme;
 const tl=TYPES.find(x=>x[0]===type)[1];
 let body='';
 if(['cheat','out','fast','skip'].includes(type))body=`<div class="mut">${tl} – nothing planned</div>`;
 else if(!planned(d)&&!Object.values(rec.meals||{}).some(m=>m.note))body='<div class="mut">Not planned yet</div>';
 else body=tpl.slots.map(s=>{const m=rec.meals?.[s.id];return`<div class="ml ${m?.st||''}"><span class="sl">${h(s.name)}</span><span>${m?.lock?ic('lock','s')+' ':''}${m?.st==='done'?ic('check','s')+' ':''}${h(mealText(m))}</span></div>`}).join('');
 return`<div class="card day t-${type}" data-a="day" data-d="${d}"><div class="dh"><b>${fmtD(d)}</b>${d===today()?'<span class="chip">Today</span>':''}${type!=='normal'?`<span class="chip w">${tl}</span>`:th?`<span class="chip">${h(THEMES.find(x=>x[0]===th)?.[1]||'')}</span>`:''}<span class="sp"></span>${t.k?`<span class="mut">${Math.round(t.k)} kcal · ${Math.round(t.p)} g protein</span>`:''}</div>${body}</div>`}
function vCal(){const cur=S.ui.cur,T=hhT();let out='';
 if(S.ui.view==='week'){const m=monday(cur),days=[...Array(7)].map((_,i)=>addD(m,i));let k=0,p=0,cost=0,n=0;
  days.forEach(d=>{if(planned(d)){const t=tot(S.days[d].meals);k+=t.k;p+=t.p;cost+=t.cost*headcount(d);n++}});
  out+=`<div class="card"><div class="row"><button class="sm" data-a="nav" data-n="-7">‹</button><b class="sp" style="text-align:center">${fmtD(m).slice(4)} – ${fmtD(days[6]).slice(4)}</b><button class="sm" data-a="nav" data-n="7">›</button></div>
  ${n?`<div class="mut" style="margin-top:8px">Avg per planned day: <b>${Math.round(k/n)} kcal</b> (target ${Math.round(T.k)}) · <b>${Math.round(p/n)} g protein</b> (target ${Math.round(T.p)}) · est. groceries <b>${rs(cost)}</b></div>`:''}<div class="row" style="margin-top:10px"><button class="sm" data-a="repeat">${ic('refresh','s')} Repeat last week</button><button class="sm" data-a="shareplan">${ic('share','s')} Share plan</button></div></div>`+days.map(dayCard).join('')}
 else{const f=pd(cur);f.setDate(1);const y=f.getFullYear(),mo=f.getMonth(),n=new Date(y,mo+1,0).getDate(),off=(f.getDay()+6)%7;
  out+=`<div class="card"><div class="row"><button class="sm" data-a="nav" data-n="-30">‹</button><b class="sp" style="text-align:center">${MON[mo]} ${y}</b><button class="sm" data-a="nav" data-n="30">›</button></div>
  <div class="mg" style="margin-top:8px">${WD.map(w=>`<div class="wh">${w}</div>`).join('')}${'<div></div>'.repeat(off)}${[...Array(n)].map((_,i)=>{const d=ds(new Date(y,mo,i+1)),t=dayType(d);return`<div class="mc t-${t}${d===today()?' td':''}" data-a="day" data-d="${d}">${i+1}${planned(d)?'<i></i>':''}</div>`}).join('')}</div>
  <div class="chips" style="margin-top:10px"><span class="chip n">● planned</span><span class="chip t-vrat">Vrat</span><span class="chip t-cheat">Cheat</span><span class="chip t-out">Eating out</span><span class="chip t-fast">Fast</span><span class="chip t-skip">Away</span></div>
  <div class="mut" style="margin-top:6px">Tap a date to mark it or see its meals.</div></div>`}
 return`<div class="row" style="margin-bottom:10px"><button class="p sp" data-a="gen">${ic('spark')} Generate plan</button><button class="${S.ui.view==='week'?'on':''}" data-a="view" data-v="week">Week</button><button class="${S.ui.view==='month'?'on':''}" data-a="view" data-v="month">Month</button></div>`+out}
function genSheet(){const t=today(),w=wd(t),from=S.ui.gf||(w>=5?addD(monday(t),7):t),to=S.ui.gt||addD(monday(from),6);
 return sheet('Generate plan',`<div class="card"><div class="g2"><div><label>From</label><input type="date" id="gf" value="${from}"></div><div><label>To</label><input type="date" id="gt" value="${to}"></div></div>
 <label>Meal setup</label><select id="gtpl">${opts([['','As per weekly rhythm (Setup)'],...S.templates.map(t=>[t.id,t.name])],'')}</select>
 <div class="g2"><div><label>Budget</label><select id="gtier">${opts(TIERS,S.tier)}</select></div><div><label>Goal</label><select id="ggoal">${opts(GOALS,S.goal)}</select></div></div>
 <label>Variety</label><select id="gvar">${opts([[1,'Stick to what I know'],[2,'Balanced'],[3,'Lots of new dishes']],S.variety)}</select>
 <label class="ck" style="margin-top:12px"><input type="checkbox" id="gwk"${S.wkndUp?' checked':''}> Weekend special (one budget level up on Sat and Sun)</label>
 <label class="ck"><input type="checkbox" id="gkeep"> Keep meals already planned (fill gaps only)</label>
 <div class="mut">Locked meals 🔒 are always kept. Cheat, eating-out, fast and away days are left empty.</div>
 <button class="p w" style="margin-top:12px" data-a="dogen">Generate</button></div>
 <div class="card mut">Uses: ${h(S.city)} (${ZONE_NAME[zone()]} India) sourcing and season, ${S.members.length} member(s), their diet and allergies, your weekly themes and excluded ingredients.</div>`)}
function daySheet(d){return()=>{const rec=S.days[d]||{},type=dayType(d),tpl=tplOf(d),t=tot(rec.meals),T=hhT(),hc=headcount(d);
 const pc=(a,b)=>Math.min(100,Math.round(a/b*100));
 return sheet(fmtD(d),`<div class="card"><div class="chips">${TYPES.map(([v,l])=>`<button class="sm ${type===v?'on':''}" data-a="type" data-d="${d}" data-v="${v}">${l}</button>`).join('')}</div>
 <div class="row" style="margin-top:10px"><span class="mut sp">People eating</span><button class="sm" data-a="hc" data-d="${d}" data-n="-1">−</button><b>${hc}</b><button class="sm" data-a="hc" data-d="${d}" data-n="1">+</button></div>
 <div class="row" style="margin-top:6px"><span class="mut sp">Meal setup</span><select style="width:auto;max-width:60%" data-c="daytpl" data-d="${d}">${opts(S.templates.map(x=>[x.id,x.name]),tpl.id)}</select></div></div>
 <div class="card"><div class="row"><h3 class="sp" style="margin:0">Meals</h3><button class="sm p" data-a="regen" data-d="${d}">${ic('refresh','s')} Regenerate</button></div>
 ${tpl.slots.map(s=>{const m=rec.meals?.[s.id];return`<div class="slot"><div class="st"><b>${h(s.name)}</b><span class="mut sp">${h(s.time||'')}${s.weight!=='normal'?' · '+s.weight:''}</span>
 <button class="sm ib" aria-label="Swap" data-a="swap" data-d="${d}" data-s="${s.id}">${ic('refresh','s')}</button><button class="sm ib ${m?.lock?'on':''}" aria-label="Lock" data-a="lock" data-d="${d}" data-s="${s.id}">${ic('lock','s')}</button><button class="sm ib ${m?.st?'on':''}" aria-label="Mark eaten" data-a="st" data-d="${d}" data-s="${s.id}">${ic(m?.st==='skip'?'x':'check','s')}</button><button class="sm ib" aria-label="Choose" data-a="pick" data-d="${d}" data-s="${s.id}">${ic('edit','s')}</button></div>
 ${(m?.items||[]).map(x=>{const q=DISH[x.d];return q?`<div class="it"><span data-a="dish" data-id="${q.id}">${x.q>1?x.q+' × ':''}${h(q.name)}</span><span class="mut">${Math.round(q.k*x.q*pf())} kcal, ${Math.round(q.p*x.q*pf())} g</span></div>`:''}).join('')||`<div class="mut">${h(m?.note||'Nothing planned')}</div>`}
 ${m?.st?`<div class="mut">${m.st==='done'?'Marked eaten':'Marked skipped (not counted)'}</div>`:''}</div>`}).join('')}</div>
 <div class="card"><h3>Day total (per person)</h3>
 <div class="row"><span class="sp">Calories</span><b>${Math.round(t.k)}</b><span class="mut">/ ${Math.round(T.k)} kcal</span></div><div class="bar"><b style="width:${pc(t.k,T.k)}%"></b></div>
 <div class="row"><span class="sp">Protein</span><b>${Math.round(t.p)} g</b><span class="mut">/ ${Math.round(T.p)} g</span></div><div class="bar"><b class="o" style="width:${pc(t.p,T.p)}%"></b></div>
 <div class="mut">Carbs ${Math.round(t.c)} g · Fat ${Math.round(t.f)} g · Eaten so far ${Math.round(t.ek)} kcal, ${Math.round(t.ep)} g protein<br>Est. ingredient cost ${rs(t.cost)} per person · ${rs(t.cost*hc)} for ${hc}</div></div>
 <button class="d w" data-a="clear" data-d="${d}">Clear this day</button>`)}}
function pickSheet(d,sid){return()=>{const tpl=tplOf(d),s=tpl.slots.find(x=>x.id===sid),c=mkC(d),K={breakfast:'B',lunch:'L',dinner:'D',snack:'S'}[s.kind];
 const list=Object.values(DISH).filter(q=>s.kind==='fruit'?q.role==='F':s.kind==='shake'?q.role==='K':q.slots.includes(K)).sort((a,b)=>a.name.localeCompare(b.name));
 return sheet('Choose for '+s.name,`<input placeholder="Search dishes…" data-i="pickq"><div class="mut" style="margin:6px 0">Tap to add to this meal. Greyed dishes break today's rules (diet, theme, season or budget) but can still be picked.</div>
 <div class="card" id="plist">${list.map(q=>`<div class="li" data-n="${h(q.name.toLowerCase())}" style="${okDish(q,c)?'':'opacity:.5'}"><div class="n" data-a="addpick" data-d="${d}" data-s="${sid}" data-id="${q.id}">${h(q.name)}<div class="mut">${Math.round(q.k)} kcal · ${Math.round(q.p)} g protein · ${rs(q.cost)}</div></div></div>`).join('')}</div>`,`<button data-a="pickdone" data-d="${d}">Done</button>`)}}
function dishSheet(id){return()=>{const d=DISH[id];if(!d)return sheet('Dish','Not found');const a=avail(d,pd(today()).getMonth()+1,zone()),r=S.ratings[id]||0;
 return sheet(d.name,`<div class="card"><div class="chips">${d.tags.map(t=>`<span class="chip">${h(t)}</span>`).join('')}${d.z.map(z=>`<span class="chip n">${ZONE_NAME[z]}</span>`).join('')}${a?`<span class="chip r">${a==='season'?'Out of season now':'Hard to source in '+h(S.city)}</span>`:''}${d.x?'<span class="chip w">Premium ingredients</span>':''}</div>
 <div style="margin-top:10px"><span class="big">${Math.round(d.k)}</span> kcal per serving</div><div class="mut">Protein ${Math.round(d.p)} g · Carbs ${Math.round(d.c)} g · Fat ${Math.round(d.f)} g · est. ${rs(d.cost)} per serving</div>
 <div class="row" style="margin-top:10px"><button class="sm ${r===1?'on':''}" data-a="rate" data-id="${id}" data-v="1">Like</button><button class="sm ${r===-1?'on':''}" data-a="rate" data-id="${id}" data-v="-1">Less often</button><button class="sm ${r===-2?'on':''}" data-a="rate" data-id="${id}" data-v="-2">Never</button></div></div>
 <div class="card"><h3>Ingredients per serving</h3>${d.ing.map(([i,g])=>`<div class="li"><div class="n">${h(iname(ING[i]))}</div><span class="mut">${g} g</span></div>`).join('')}</div>
 ${d.custom?`<button class="d" style="width:100%" data-a="deldish" data-id="${id}">Delete custom dish</button>`:''}`)}}

// ---------- grocery tab
function gRange(){const t=today(),f=S.ui.grf||S.ui.gf||monday(t);return[f,S.ui.grt||S.ui.gt||addD(monday(f),6)]}
function gList(){const[f,t]=gRange(),agg={};for(let d=f;d<=t;d=addD(d,1)){const hc=headcount(d);for(const m of Object.values(S.days[d]?.meals||{})){if(m.st==='skip')continue;for(const x of m.items||[]){const q=DISH[x.d];if(q)q.ing.forEach(([i,g])=>agg[i]=(agg[i]||0)+g*x.q*hc*pf())}}}return agg}
function fmtQ(i,g){if(i.id==='spice')return'pantry check';if(i.pc)return Math.max(1,Math.ceil(g/i.pc-.01))+' pc';if(i.id==='milk')return g<1000?Math.ceil(g/100)*100+' ml':(g/1000).toFixed(1)+' L';return g<1000?Math.ceil(g/50)*50+' g':(g/1000).toFixed(1)+' kg'}
function vGro(){const[f,t]=gRange(),agg=gList(),all=Object.keys(agg),ids=all.filter(i=>!S.pantry.includes(i));let total=0;const by={};
 ids.forEach(i=>{const n=ING[i];if(!n)return;(by[n.cat]=by[n.cat]||[]).push(n);if(i!=='spice')total+=agg[i]/1000*n.price});
 return`<div class="card"><div class="g2"><div><label>From</label><input type="date" data-c="grf" value="${f}"></div><div><label>To</label><input type="date" data-c="grt" value="${t}"></div></div>
 ${ids.length?`<div class="row" style="margin-top:10px"><div class="sp"><div class="big">${rs(total)}</div><div class="mut">estimated for ${ids.length} items</div></div><button class="sm" data-a="gshare">Share</button><button class="sm" data-a="gcopy">Copy</button></div>
 <div class="row" style="margin-top:8px"><button class="p sm" data-a="gorder">Log as grocery order</button><button class="sm" data-a="gclear">Clear ticks</button></div>`:'<div class="mut" style="margin-top:10px">No planned meals in this range. Generate a plan first.</div>'}</div>
 ${Object.keys(by).sort((a,b)=>a-b).map(c=>`<div class="card"><h3>${CATS[c]}</h3>${by[c].sort((a,b)=>a.name.localeCompare(b.name)).map(n=>`<label class="li ck" style="margin:0"><input type="checkbox" data-c="bought" data-id="${n.id}"${S.bought[n.id]?' checked':''}><span class="n">${h(iname(n))}</span><span class="mut">${fmtQ(n,agg[n.id])}${n.id==='spice'?'':' · '+rs(agg[n.id]/1000*n.price)}</span></label>`).join('')}</div>`).join('')}
 ${all.length?`<div class="mut" style="padding:0 4px">${all.length-ids.length} pantry staple(s) hidden. <a data-a="pantry" style="color:var(--leaf);font-weight:600">Edit pantry</a><br>Quantities are raw weights scaled by people eating each day. Prices are estimates until you log real orders.</div>`:''}`}
function gText(){const[f,t]=gRange(),agg=gList(),by={};Object.keys(agg).forEach(i=>{const n=ING[i];if(n&&!S.pantry.includes(i))(by[n.cat]=by[n.cat]||[]).push('• '+iname(n)+' – '+fmtQ(n,agg[i]))});
 return`Grocery list ${fmtD(f)} – ${fmtD(t)}\n`+Object.keys(by).sort((a,b)=>a-b).map(c=>`\n${CATS[c]}\n${by[c].join('\n')}`).join('\n')}
function copy(t){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');toast('Copied')}catch(e){toast('Copy failed')}a.remove()}

// ---------- spend tab
const UNITS=['g','kg','ml','L','pc'];
const orow=(i={})=>`<div class="orow"><div class="combo"><input placeholder="Item" data-combo="ing" value="${h(i.n||'')}"><div class="cl"></div></div><input type="number" placeholder="Qty" value="${h(i.q||'')}"><select>${opts(UNITS,i.u||'g')}</select><input type="number" placeholder="₹" value="${h(i.p||'')}"><button class="x" data-a="rmrow">✕</button></div>`;
function orderSheet(o){return()=>sheet(o.id?'Edit order':'Log grocery order',`<div class="card"><div class="g2"><div><label>Date</label><input type="date" id="od" value="${o.date||today()}"></div><div><label>Total paid (₹)</label><input type="number" id="ot" value="${h(o.total||'')}" placeholder="auto from items"></div></div>
 <label>Ordered from</label><select id="op">${opts(PLATFORMS,o.platform||'Blinkit')}</select><label>Note</label><input id="on" value="${h(o.note||'')}" placeholder="optional">
 <label>Items (optional – prices here update your ingredient price list)</label><div id="orows">${(o.items||[]).map(orow).join('')}</div><button class="sm" data-a="addorow">+ Add item</button>
 <div class="row" style="margin-top:14px"><button class="p sp" data-a="saveorder" data-id="${o.id||''}">Save order</button>${o.id?`<button class="d" data-a="delorder" data-id="${o.id}">Delete</button>`:''}</div></div>`)}
function vSpend(){const mk=S.ui.sm||today().slice(0,7),[y,m]=mk.split('-').map(Number),os=S.orders.filter(o=>o.date.startsWith(mk)).sort((a,b)=>b.date.localeCompare(a.date));
 const total=os.reduce((a,o)=>a+ +o.total,0),dim=new Date(y,m,0).getDate(),days=mk===today().slice(0,7)?pd(today()).getDate():dim,by={};os.forEach(o=>by[o.platform]=(by[o.platform]||0)+ +o.total);
 const bud=S.weeklyBudget>0?S.weeklyBudget*dim/7:0,mx=Math.max(1,...Object.values(by));
 const hist=[...Array(6)].map((_,i)=>{const d=new Date(y,m-1-(5-i),1),k=d.getFullYear()+'-'+pad(d.getMonth()+1);return[MON[d.getMonth()],S.orders.filter(o=>o.date.startsWith(k)).reduce((a,o)=>a+ +o.total,0)]}),hm=Math.max(1,...hist.map(x=>x[1]));
 return`<div class="card"><div class="row"><button class="sm" data-a="smon" data-n="-1">‹</button><b class="sp" style="text-align:center">${MON[m-1]} ${y}</b><button class="sm" data-a="smon" data-n="1">›</button></div>
 <div style="margin-top:10px"><span class="big">${rs(total)}</span> <span class="mut">spent · ${os.length} order(s) · ${rs(total/days)} per day · ${rs(total/days/(S.members.length||1))} per person per day</span></div>
 ${bud?`<div class="mut" style="margin-top:6px">Monthly budget ${rs(bud)} (from ₹${S.weeklyBudget}/week) · ${total>bud?'over by '+rs(total-bud):rs(bud-total)+' left'}</div><div class="bar"><b class="${total>bud?'o':''}" style="width:${Math.min(100,total/bud*100)}%"></b></div>`:''}
 <button class="p w" style="margin-top:10px" data-a="neworder">+ Log grocery order</button></div>
 ${os.length?`<div class="card"><h3>By store / app</h3>${Object.entries(by).sort((a,b)=>b[1]-a[1]).map(([p,v])=>`<div class="pb"><span>${h(p)}</span><div class="bar"><b style="width:${v/mx*100}%"></b></div><b>${rs(v)}</b></div>`).join('')}</div>`:''}
 <div class="card"><h3>Last 6 months</h3>${hist.map(([l,v])=>`<div class="pb"><span style="flex-basis:40px">${l}</span><div class="bar"><b style="width:${v/hm*100}%"></b></div><b>${rs(v)}</b></div>`).join('')}</div>
 <div class="card"><h3>Orders</h3>${os.map(o=>`<div class="li" data-a="editorder" data-id="${o.id}"><div class="n">${fmtD(o.date)} · ${h(o.platform)}<div class="mut">${(o.items||[]).length} item(s)${o.note?' · '+h(o.note):''}</div></div><b>${rs(o.total)}</b></div>`).join('')||'<div class="mut">No orders logged this month.</div>'}</div>`}

// ---------- library tab
const DF=[['','All dishes'],['B','Breakfast'],['L','Lunch'],['D','Dinner'],['S','Snacks'],['vrat','Vrat-friendly'],['paneer','Paneer'],['chicken','Chicken'],['fish','Seafood'],['egg','Egg'],['dal','Dal'],['light','Light'],['custom','My custom dishes']];
function libList(){const q=(S.ui.lq||'').toLowerCase(),f=S.ui.lf||'';
 if(S.ui.lib==='dish'){const mo=pd(today()).getMonth()+1,z=zone();
  return Object.values(DISH).filter(d=>d.role!=='F'&&d.name.toLowerCase().includes(q)&&(!f||(f.length===1?d.slots.includes(f):f==='custom'?d.custom:d.tags.includes(f)))).sort((a,b)=>a.name.localeCompare(b.name))
  .map(d=>{const a=avail(d,mo,z),r=S.ratings[d.id];return`<div class="li" data-a="dish" data-id="${d.id}"><div class="n">${r===1?'<span class="chip">liked</span> ':r===-1?'<span class="chip n">less often</span> ':r===-2?'<span class="chip r">never</span> ':''}${h(d.name)}<div class="mut">${Math.round(d.k)} kcal · ${Math.round(d.p)} g protein · ${rs(d.cost)}${a?' · <span style="color:#c0392b">'+(a==='season'?'out of season':'not local')+'</span>':''}</div></div>${ic('next','s')}</div>`}).join('')||'<div class="mut">No dishes match.</div>'}
 return Object.values(ING).filter(i=>i.name.toLowerCase().includes(q)&&(f===''||i.cat===+f)).sort((a,b)=>a.cat-b.cat||a.name.localeCompare(b.name))
  .map(i=>`<div class="li" data-a="ing" data-id="${i.id}"><div class="n">${h(iname(i))}${S.dislikes.includes(i.id)?' <span class="chip r">excluded</span>':''}<div class="mut">${CATS[i.cat]} · ${i.k} kcal, ${i.p} g protein /100 g · ₹${i.price}/kg</div></div>${ic('next','s')}</div>`).join('')||'<div class="mut">No ingredients match.</div>'}
function vLib(){const dl=S.ui.lib==='dish';return`<div class="row" style="margin-bottom:10px"><button class="sp ${dl?'on':''}" data-a="lib" data-v="dish">Dishes (${Object.values(DISH).filter(d=>d.role!=='F').length})</button><button class="sp ${dl?'':'on'}" data-a="lib" data-v="ing">Ingredients (${Object.keys(ING).length})</button></div>
 <div class="card"><div class="g2"><input placeholder="Search…" data-i="lq" value="${h(S.ui.lq||'')}"><select data-c="lf">${opts(dl?DF:[['','All categories'],...CATS.map((c,i)=>[i,c])],S.ui.lf||'')}</select></div>
 <button class="p w" style="margin-top:8px" data-a="${dl?'newdish':'newing'}">+ Add custom ${dl?'dish':'ingredient'}</button></div><div class="card" id="llist">${libList()}</div>`}
function ingSheet(id){return()=>{const i=id?ING[id]:{name:'',cat:13,k:'',p:'',c:'',f:'',price:'',fl:'',pc:''},cu=!id||i.custom;
 return sheet(id?i.name:'New ingredient',`<div class="card">${cu?`<label>Name</label><input id="in" value="${h(i.name)}"><label>Category</label><select id="ic">${opts(CATS.map((c,x)=>[x,c]),i.cat)}</select>
 <div class="g2"><div><label>kcal /100 g</label><input type="number" id="ik" value="${h(i.k)}"></div><div><label>Protein g</label><input type="number" id="ip" value="${h(i.p)}"></div><div><label>Carbs g</label><input type="number" id="icb" value="${h(i.c)}"></div><div><label>Fat g</label><input type="number" id="if" value="${h(i.f)}"></div></div>
 <label>Contains / type</label><div class="g2">${[...ALLERG,['m','Meat'],['j','Not Jain (onion, garlic, roots)'],['x','Premium / exotic']].map(([v,l])=>`<label class="ck"><input type="checkbox" class="ifl" value="${v}"${i.fl.includes(v)?' checked':''}>${l}</label>`).join('')}</div>`
 :`<div class="mut">${CATS[i.cat]} · ${i.k} kcal · protein ${i.p} g · carbs ${i.c} g · fat ${i.f} g per 100 g${i.z.length?'<br>Easy to source in: '+i.z.map(z=>ZONE_NAME[z]).join(', ')+' India':''}${i.se.length?'<br>In season: '+i.se.map(m=>MON[m-1]).join(', '):''}</div>`}
 <label>Price (₹ per kg / litre)</label><input type="number" id="ipr" value="${h(i.price)}">
 <div class="row" style="margin-top:14px"><button class="p sp" data-a="saveing" data-id="${id||''}">Save</button>${id?`<button data-a="excl" data-id="${id}">${S.dislikes.includes(id)?'Allow again':'Never use'}</button>`:''}${id&&i.custom?`<button class="d" data-a="deling" data-id="${id}">Delete</button>`:''}</div></div>`)}}
const irow=(n='',g='')=>`<div class="irow"><div class="combo"><input placeholder="Ingredient" data-combo="ing" value="${h(n)}"><div class="cl"></div></div><input type="number" placeholder="grams" value="${h(g)}"><button class="x" data-a="rmrow">✕</button></div>`;
function newDishSheet(){return sheet('New custom dish',`<div class="card"><label>Dish name</label><input id="dn"><label>Fits in</label><div class="g2">${[['B','Breakfast'],['L','Lunch'],['D','Dinner'],['S','Snack']].map(([v,l])=>`<label class="ck"><input type="checkbox" class="dsl" value="${v}">${l}</label>`).join('')}</div>
 <label>Type</label><select id="dr">${opts([['C','Complete meal on its own'],['P','Protein main (paneer, chicken, fish, egg…)'],['A','Dal'],['V','Sabzi'],['O','Soup'],['I','Side (salad, raita)'],['N','Snack']],'C')}</select>
 <label>Tags</label><div class="g2">${['light','vrat','comfort','paneer','chicken','fish','egg','dal','mutton'].map(t=>`<label class="ck"><input type="checkbox" class="dtg" value="${t}">${t==='comfort'?'indulgent / comfort':t}</label>`).join('')}</div>
 <label>Ingredients per serving</label><div id="irows">${irow()+irow()}</div><button class="sm" data-a="addirow">+ Add ingredient</button>
 <button class="p w" style="margin-top:14px" data-a="savedish">Save dish</button></div>`)}

// ---------- setup tab
function vSet(){const T=hhT();return`
 <div class="card"><h3>Location & budget</h3><label>City (drives local ingredients, fish and seasons)</label><select data-c="city">${opts(Object.keys(CITIES),S.city)}</select>
 <div class="g2"><div><label>Budget level</label><select data-c="tier">${opts(TIERS,S.tier)}</select></div><div><label>Weekly grocery budget ₹ (optional)</label><input type="number" data-c="weeklyBudget" value="${S.weeklyBudget||''}"></div></div>
 <label>Goal</label><select data-c="goal">${opts(GOALS,S.goal)}</select>
 <label>Prefer local cuisine</label><select data-c="localPref">${opts([[1,'A little'],[2,'Mostly local'],[3,'Strongly local']],S.localPref)}</select>
 <div class="g2"><div><label>Portion size</label><select data-c="portion">${opts([[.75,'Small (75%)'],[1,'Regular'],[1.25,'Large (125%)'],[1.5,'Extra large (150%)']],S.portion)}</select></div><div><label>Variety</label><select data-c="variety">${opts([[1,'Stick to what I know'],[2,'Balanced'],[3,'Lots of new dishes']],S.variety)}</select></div></div>
 <label class="ck" style="margin-top:12px"><input type="checkbox" data-c="wkndUp"${S.wkndUp?' checked':''}> Weekend special (one budget level up on Sat and Sun)</label></div>
 <div class="card"><h3>Household</h3>${S.members.map(m=>{const t=tgt(m);return`<div class="li" data-a="member" data-id="${m.id}"><div class="n">${h(m.name)}<div class="mut">${DIETS.find(d=>d[0]===m.diet)[1]} · ${t.k} kcal · ${t.p} g protein${(m.allergies||[]).length?' · allergies: '+m.allergies.map(a=>ALLERG.find(x=>x[0]===a)[1]).join(', '):''}</div></div>${ic('next','s')}</div>`}).join('')}
 <button class="sm" style="margin-top:8px" data-a="member" data-id="">+ Add person</button><div class="mut" style="margin-top:8px">One shared menu is planned for everyone: it follows the strictest diet and every allergy listed. Average target ${Math.round(T.k)} kcal, ${Math.round(T.p)} g protein per person.</div></div>
 <div class="card"><h3>Excluded ingredients</h3><div class="chips">${S.dislikes.map(i=>`<span class="chip r" data-a="unex" data-id="${i}">${h(ING[i]?.name||i)} ✕</span>`).join('')||'<span class="mut">None. Dishes using these are never suggested.</span>'}</div>
 <div class="combo" style="margin-top:8px"><input placeholder="Add ingredient to exclude…" data-combo="ing" data-then="excl"><div class="cl"></div></div></div>
 <div class="card"><h3>Weekly rhythm</h3><label>Default meal setup</label><select data-c="tpl">${opts(S.templates.map(t=>[t.id,t.name]),S.tpl)}</select>
 ${WD.map((w,i)=>`<div class="row" style="margin-top:8px"><b style="flex:0 0 36px">${w}</b><select class="sp" style="width:auto" data-c="rtheme" data-i="${i}">${opts(THEMES,S.rules[i]?.theme||'')}</select><select class="sp" style="width:auto" data-c="rtpl" data-i="${i}">${opts([['','Default setup'],...S.templates.map(t=>[t.id,t.name])],S.rules[i]?.tpl||'')}</select></div>`).join('')}
 <label class="ck" style="margin-top:12px"><input type="checkbox" data-c="nvThemeOnly"${S.nvThemeOnly?' checked':''}> Non-veg only on chicken / seafood / mutton days</label>
 <label class="ck"><input type="checkbox" data-c="vratSkipLunch"${S.vratSkipLunch?' checked':''}> Skip lunch on vrat days</label>
 <label>Don't repeat a dish within (days)</label><input type="number" data-c="noRepeat" value="${S.noRepeat}"></div>
 <div class="card"><h3>Meal setups</h3>${S.templates.map(t=>`<div class="li" data-a="tpl" data-id="${t.id}"><div class="n">${h(t.name)}<div class="mut">${t.slots.map(s=>h(s.name)+(s.time?' '+s.time:'')).join(' · ')}</div></div>${ic('next','s')}</div>`).join('')}<button class="sm" style="margin-top:8px" data-a="tpl" data-id="">+ New meal setup</button></div>
 <div class="card"><h3>Backup</h3><div class="mut">Everything is stored on this phone only. Export before uninstalling or changing phones.</div><div class="row" style="margin-top:8px"><button class="sm" data-a="export">Export data</button><button class="sm" data-a="import">Import data</button><button class="sm d" data-a="reset">Reset app</button></div></div>
 `}
function memberSheet(id){return()=>{const m=S.members.find(x=>x.id==id)||{name:'',age:30,sex:'M',wt:65,ht:165,act:1.375,goal:'maintain',diet:'nonveg',allergies:[],kcal:'',protein:''};
 return sheet(id?m.name:'Add person',`<div class="card"><label>Name</label><input id="mn" value="${h(m.name)}"><div class="g2"><div><label>Age</label><input type="number" id="ma" value="${m.age}"></div><div><label>Sex</label><select id="ms">${opts([['M','Male'],['F','Female']],m.sex)}</select></div><div><label>Weight (kg)</label><input type="number" id="mw" value="${m.wt}"></div><div><label>Height (cm)</label><input type="number" id="mh" value="${m.ht}"></div></div>
 <label>Activity</label><select id="mact">${opts([[1.2,'Mostly sitting'],[1.375,'Light (1–3 workouts/week)'],[1.55,'Moderate (3–5 workouts/week)'],[1.725,'Very active (6–7 workouts/week)']],m.act)}</select>
 <div class="g2"><div><label>Goal</label><select id="mg">${opts([['lose','Lose fat'],['maintain','Maintain'],['gain','Gain']],m.goal)}</select></div><div><label>Diet</label><select id="md">${opts(DIETS,m.diet)}</select></div></div>
 <label>Allergies / intolerances</label><div class="g2">${ALLERG.map(([v,l])=>`<label class="ck"><input type="checkbox" class="mal" value="${v}"${(m.allergies||[]).includes(v)?' checked':''}>${l}</label>`).join('')}</div>
 <div class="g2"><div><label>Calorie target (blank = auto)</label><input type="number" id="mk" value="${m.kcal||''}"></div><div><label>Protein target g (blank = auto)</label><input type="number" id="mp" value="${m.protein||''}"></div></div>
 <div class="row" style="margin-top:14px"><button class="p sp" data-a="savemember" data-id="${id||''}">Save</button>${id&&S.members.length>1?`<button class="d" data-a="delmember" data-id="${id}">Remove</button>`:''}</div></div>`)}}
const srow=(s={})=>`<div class="srow" data-id="${h(s.id||'x'+Math.random().toString(36).slice(2,8))}"><div class="g2"><input class="sn" placeholder="Name" value="${h(s.name||'')}"><select class="sk">${opts(KINDS,s.kind||'lunch')}</select><input class="stm" type="time" value="${h(s.time||'')}"><select class="sw">${opts([['normal','Normal'],['heavy','Heavy'],['light','Light']],s.weight||'normal')}</select></div>
 <div class="row" style="margin-top:6px"><span class="mut">Max roti</span><input class="sr" type="number" style="width:60px" value="${s.maxRoti??2}"><div class="combo sp"><input class="sf" placeholder="Fixed item (optional)" data-combo="dish" value="${h(DISH[s.fixed]?.name||'')}"><div class="cl"></div></div><button class="x" data-a="rmrow">✕</button></div></div>`;
function tplSheet(id){return()=>{const t=tplById(id)||{name:'',slots:[sl('','lunch','Lunch','13:00','heavy',2)]};
 return sheet(id?'Edit meal setup':'New meal setup',`<div class="card"><label>Name</label><input id="tn" value="${h(t.name)}"><label>Meal slots (in order)</label><div id="srows">${t.slots.map(srow).join('')}</div><button class="sm" data-a="addsrow">+ Add slot</button>
 <div class="mut" style="margin-top:8px">Heavy = full plate (main + sabzi + roti/rice + side). Light = soup, grilled or one-bowl meals. A fixed item (e.g. protein shake) is placed in that slot every day.</div>
 <div class="row" style="margin-top:14px"><button class="p sp" data-a="savetpl" data-id="${id||''}">Save</button>${id&&S.templates.length>1?`<button class="d" data-a="deltpl" data-id="${id}">Delete</button>`:''}</div></div>`)}}

// ---------- render
const findIng=n=>Object.values(ING).find(i=>i.name.toLowerCase()===String(n).trim().toLowerCase());
const findDish=n=>Object.values(DISH).find(i=>i.name.toLowerCase()===String(n).trim().toLowerCase());
const meal=(d,s)=>{const rec=S.days[d]||(S.days[d]={});rec.tpl=rec.tpl||tplOf(d).id;rec.meals=rec.meals||{};return rec.meals[s]||(rec.meals[s]={items:[]})};
const A={
 tab:e=>{hideSheet();location.replace('#'+e.v);renderTab();window.scrollTo(0,0)},
 close:()=>closeSheet(),
 view:e=>{S.ui.view=e.v;refresh()},
 nav:e=>{const n=+e.n;if(Math.abs(n)===30){const d=pd(S.ui.cur);d.setDate(1);d.setMonth(d.getMonth()+Math.sign(n));S.ui.cur=ds(d)}else S.ui.cur=addD(S.ui.cur,n);refresh()},
 gen:()=>openSheet(genSheet),
 dogen:()=>{const f=$('#gf').value,t=$('#gt').value;if(!f||!t||t<f)return toast('Check the dates');if((pd(t)-pd(f))/864e5>62)return toast('Max 2 months at a time');
  S.tier=$('#gtier').value;S.goal=$('#ggoal').value;S.variety=+$('#gvar').value;S.wkndUp=$('#gwk').checked;const o={tpl:$('#gtpl').value,keep:$('#gkeep').checked};let n=0;for(let d=f;d<=t;d=addD(d,1)){genDay(d,o);n++}
  S.ui.gf=f;S.ui.gt=t;delete S.ui.grf;delete S.ui.grt;S.bought={};S.ui.cur=f;S.ui.view='week';save();closeSheet();setTimeout(()=>{renderTab();toast('Planned '+n+' day(s)')},60)},
 day:e=>openSheet(daySheet(e.d)),
 type:e=>{const was=planned(e.d),r=S.days[e.d]||(S.days[e.d]={});r.type=e.v;if(was||['cheat','out','fast','skip'].includes(e.v))genDay(e.d);refresh()},
 hc:e=>{const r=S.days[e.d]||(S.days[e.d]={});r.hc=Math.max(1,headcount(e.d)+ +e.n);refresh()},
 regen:e=>{genDay(e.d);refresh()},
 swap:e=>{swapMeal(e.d,e.s);refresh()},
 lock:e=>{const m=meal(e.d,e.s);m.lock=!m.lock;refresh()},
 st:e=>{const m=meal(e.d,e.s);m.st=m.st==='done'?'skip':m.st==='skip'?'':'done';refresh()},
 pick:e=>{const m=meal(e.d,e.s);m.items=[];delete m.note;save();openSheet(pickSheet(e.d,e.s))},
 addpick:e=>{const m=meal(e.d,e.s);m.items.push({d:e.id,q:1});m.lock=true;save();toast('Added: '+DISH[e.id].name)},
 pickdone:e=>openSheet(daySheet(e.d)),
 clear:e=>{delete S.days[e.d];refresh()},
 dish:e=>openSheet(dishSheet(e.id)),
 rate:e=>{S.ratings[e.id]=S.ratings[e.id]==e.v?0:+e.v;refresh()},
 deldish:e=>{delete S.cdish[e.id];buildData();save();closeSheet()},
 gshare:()=>{location.href='https://wa.me/?text='+encodeURIComponent(gText())},
 gcopy:()=>copy(gText()),
 gclear:()=>{S.bought={};refresh()},
 gorder:()=>{const agg=gList(),ids=Object.keys(agg).filter(i=>!S.pantry.includes(i)&&ING[i]),tk=ids.filter(i=>S.bought[i]),use=tk.length?tk:ids;
  openSheet(orderSheet({items:use.map(i=>{const n=ING[i],g=agg[i];return{n:n.name,q:n.pc?Math.ceil(g/n.pc):Math.ceil(g/50)*50,u:n.pc?'pc':'g',p:Math.round(g/1000*n.price)}})}))},
 neworder:()=>openSheet(orderSheet({})),
 editorder:e=>openSheet(orderSheet(S.orders.find(o=>o.id==e.id))),
 addorow:()=>$('#orows').insertAdjacentHTML('beforeend',orow()),
 addirow:()=>$('#irows').insertAdjacentHTML('beforeend',irow()),
 addsrow:()=>$('#srows').insertAdjacentHTML('beforeend',srow({})),
 rmrow:(e,el)=>el.closest('.orow,.irow,.srow').remove(),
 saveorder:e=>{const items=$$('#orows .orow').map(r=>{const i=r.querySelectorAll('input,select');return{n:i[0].value.trim(),q:+i[1].value||0,u:i[2].value,p:+i[3].value||0}}).filter(i=>i.n);
  const total=+$('#ot').value||items.reduce((a,i)=>a+i.p,0);if(!total)return toast('Enter the total paid');
  items.forEach(i=>{const n=findIng(i.n);if(n&&i.q&&i.p){const g=i.u==='kg'||i.u==='L'?i.q*1000:i.u==='pc'?i.q*(n.pc||100):i.q;if(g>0){S.prices[n.id]=Math.round(i.p/g*1000);if(n.custom)S.cing[n.id].price=S.prices[n.id]}}});
  const o={id:e.id||Date.now(),date:$('#od').value||today(),platform:$('#op').value,note:$('#on').value,total,items};S.orders=S.orders.filter(x=>x.id!=o.id);S.orders.push(o);S.ui.sm=o.date.slice(0,7);buildData();save();closeSheet();toast('Order saved')},
 delorder:e=>{S.orders=S.orders.filter(o=>o.id!=e.id);save();closeSheet()},
 smon:e=>{const[y,m]=(S.ui.sm||today().slice(0,7)).split('-').map(Number),d=new Date(y,m-1+ +e.n,1);S.ui.sm=d.getFullYear()+'-'+pad(d.getMonth()+1);refresh()},
 lib:e=>{S.ui.lib=e.v;S.ui.lq='';S.ui.lf='';refresh()},
 ing:e=>openSheet(ingSheet(e.id)),newing:()=>openSheet(ingSheet('')),newdish:()=>openSheet(newDishSheet),
 saveing:e=>{const pr=+$('#ipr').value||0;if(e.id&&!ING[e.id].custom){S.prices[e.id]=pr}else{const name=$('#in').value.trim();if(!name)return toast('Enter a name');const id=e.id||'c-'+slug(name)+'-'+Date.now().toString(36);
   S.cing[id]={id,name,cat:+$('#ic').value,k:+$('#ik').value||0,p:+$('#ip').value||0,c:+$('#icb').value||0,f:+$('#if').value||0,price:pr,fl:$$('.ifl:checked').map(x=>x.value).join(''),custom:1};delete S.prices[id]}
  buildData();save();closeSheet();toast('Saved')},
 deling:e=>{delete S.cing[e.id];S.dislikes=S.dislikes.filter(x=>x!==e.id);buildData();save();closeSheet()},
 excl:e=>{S.dislikes=S.dislikes.includes(e.id)?S.dislikes.filter(x=>x!==e.id):[...S.dislikes,e.id];refresh()},
 unex:e=>{S.dislikes=S.dislikes.filter(x=>x!==e.id);refresh()},
 savedish:()=>{const name=$('#dn').value.trim(),slots=$$('.dsl:checked').map(x=>x.value).join(''),ing=$$('#irows .irow').map(r=>{const i=r.querySelectorAll('input'),n=findIng(i[0].value);return n&&+i[1].value>0?[n.id,+i[1].value]:null}).filter(Boolean);
  if(!name||!slots||!ing.length)return toast('Need a name, a meal slot and at least one ingredient');const id='c-'+slug(name)+'-'+Date.now().toString(36);
  S.cdish[id]={id,name,slots,role:$('#dr').value,tags:$$('.dtg:checked').map(x=>x.value),z:[],ing};buildData();save();closeSheet();toast('Dish added')},
 member:e=>openSheet(memberSheet(e.id)),
 savemember:e=>{const m={id:+e.id||Date.now(),name:$('#mn').value.trim()||'Person',age:+$('#ma').value||30,sex:$('#ms').value,wt:+$('#mw').value||65,ht:+$('#mh').value||165,act:+$('#mact').value,goal:$('#mg').value,diet:$('#md').value,allergies:$$('.mal:checked').map(x=>x.value),kcal:+$('#mk').value||0,protein:+$('#mp').value||0};
  const i=S.members.findIndex(x=>x.id==m.id);if(i>=0)S.members[i]=m;else S.members.push(m);save();closeSheet()},
 delmember:e=>{S.members=S.members.filter(m=>m.id!=e.id);save();closeSheet()},
 tpl:e=>openSheet(tplSheet(e.id)),
 savetpl:e=>{const name=$('#tn').value.trim(),slots=$$('#srows .srow').map(r=>({id:r.dataset.id,name:r.querySelector('.sn').value.trim()||'Meal',kind:r.querySelector('.sk').value,time:r.querySelector('.stm').value,weight:r.querySelector('.sw').value,maxRoti:+r.querySelector('.sr').value||0,fixed:findDish(r.querySelector('.sf').value)?.id||''}));
  if(!name||!slots.length)return toast('Need a name and at least one slot');const t=tplById(e.id);if(t)Object.assign(t,{name,slots});else S.templates.push({id:'t'+Date.now().toString(36),name,slots});save();closeSheet()},
 deltpl:e=>{S.templates=S.templates.filter(t=>t.id!==e.id);if(S.tpl===e.id)S.tpl=S.templates[0].id;save();closeSheet()},
 export:()=>openSheet(()=>sheet('Export data',`<div class="card"><div class="mut">Copy this text and keep it somewhere safe (email, notes, WhatsApp to yourself).</div><textarea id="ex" rows="12" style="margin-top:8px" readonly>${h(JSON.stringify(S))}</textarea><button class="p w" style="margin-top:8px" data-a="excopy">Copy all</button></div>`)),
 excopy:()=>copy($('#ex').value),
 import:()=>openSheet(()=>sheet('Import data',`<div class="card"><div class="mut">Paste a previous export. This replaces everything currently in the app.</div><textarea id="im" rows="12" style="margin-top:8px"></textarea><button class="o w" style="margin-top:8px" data-a="doimport">Replace my data</button></div>`)),
 doimport:()=>{try{const o=JSON.parse($('#im').value);if(!o.members||!o.templates)throw 0;S=Object.assign(DEF(),o);S.onb=1;applyTheme();buildData();save();closeSheet();toast('Imported')}catch(e){toast('That text is not a valid export')}},
 reset:()=>openSheet(()=>sheet('Reset app',`<div class="card"><b>Delete all plans, orders, custom items and settings?</b><div class="mut" style="margin-top:6px">This cannot be undone. Export first if unsure.</div><button class="o w" style="margin-top:12px" data-a="doreset">Yes, delete everything</button></div>`)),
 doreset:()=>{S=DEF();applyTheme();buildData();save();closeSheet();setTimeout(showIntro,80)},
 cpick:(e,el)=>{const box=el.closest('.combo'),inp=box.querySelector('input');inp.value=e.v;box.querySelector('.cl').innerHTML='';if(inp.dataset.then==='excl'){const n=findIng(e.v);if(n&&!S.dislikes.includes(n.id))S.dislikes.push(n.id);refresh()}},
 cadd:(e,el)=>{const id='c-'+slug(e.v)+'-'+Date.now().toString(36);S.cing[id]={id,name:e.v,cat:13,k:0,p:0,c:0,f:0,price:0,fl:'',custom:1};buildData();save();A.cpick(e,el);toast('Added to ingredient list – fill details in Library')}
};
document.addEventListener('click',ev=>{const el=ev.target.closest('[data-a]');if(!el)return;const f=A[el.dataset.a];if(f){if(el.tagName==='A'||el.tagName==='BUTTON')ev.preventDefault();f(el.dataset,el)}});
document.addEventListener('change',ev=>{const el=ev.target,c=el.dataset.c;if(!c)return;const v=el.type==='checkbox'?el.checked:el.value;
 if(c==='bought'){S.bought[el.dataset.id]=v;save();return}
 if(c==='daytpl'){const r=S.days[el.dataset.d]||(S.days[el.dataset.d]={});r.tpl=v;genDay(el.dataset.d,{tpl:v})}
 else if(c==='rtheme'||c==='rtpl'){const r=S.rules[el.dataset.i]||(S.rules[el.dataset.i]={});r[c==='rtheme'?'theme':'tpl']=v}
 else if(c==='grf'||c==='grt'||c==='lf')S.ui[c]=v;
 else if(c==='pantry'){S.pantry=v?[...S.pantry,el.dataset.id]:S.pantry.filter(x=>x!==el.dataset.id);save();return}
 else if(['weeklyBudget','noRepeat','localPref','portion','variety'].includes(c))S[c]=+v||0;
 else S[c]=v;
 if(c==='theme')applyTheme();
 refresh()});
document.addEventListener('input',ev=>{const el=ev.target;
 if(el.dataset.i==='lq'){S.ui.lq=el.value;$('#llist').innerHTML=libList();return}
 if(el.dataset.i==='panq'){const q=el.value.toLowerCase();$$('#panlist .li').forEach(r=>r.style.display=r.dataset.n.includes(q)?'':'none');return}
 if(el.dataset.i==='pickq'){const q=el.value.toLowerCase();$$('#plist .li').forEach(r=>r.style.display=r.dataset.n.includes(q)?'':'none');return}
 const k=el.dataset.combo;if(!k)return;const q=el.value.trim().toLowerCase(),box=el.parentNode.querySelector('.cl');if(!q){box.innerHTML='';return}
 const src=Object.values(k==='dish'?DISH:ING),m=src.filter(i=>i.name.toLowerCase().includes(q)).sort((a,b)=>a.name.toLowerCase().indexOf(q)-b.name.toLowerCase().indexOf(q)).slice(0,8);
 box.innerHTML=m.map(i=>`<div data-a="cpick" data-v="${h(i.name)}">${h(i.name)}</div>`).join('')+(k==='ing'&&!m.some(i=>i.name.toLowerCase()===q)?`<div class="add" data-a="cadd" data-v="${h(el.value.trim())}">+ Add “${h(el.value.trim())}” as a new ingredient</div>`:'')});
