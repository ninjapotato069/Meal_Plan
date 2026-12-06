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
const WD=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],WDL=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const fmtD=s=>WD[wd(s)]+' '+pd(s).getDate()+' '+MON[pd(s).getMonth()];
const fmtR=(f,t)=>pd(f).getDate()+(pd(f).getMonth()!==pd(t).getMonth()?' '+MON[pd(f).getMonth()]:'')+' – '+pd(t).getDate()+' '+MON[pd(t).getMonth()];
const rs=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const opts=(arr,sel)=>arr.map(o=>{const[v,l]=Array.isArray(o)?o:[o,o];return`<option value="${h(v)}"${String(v)===String(sel)?' selected':''}>${h(l)}</option>`}).join('');
const fmtTime=t=>{if(!t)return'';const[a,b]=t.split(':').map(Number);return(a%12||12)+(b?':'+pad(b):'')+(a<12?' AM':' PM')};

// ---------- constants
const THEMES=[['','Any'],['paneer','Paneer'],['chicken','Chicken'],['dal','Dal'],['fish','Seafood'],['egg','Egg'],['mutton','Mutton']];
const RHYTHM=[['','Any'],['vrat','Vrat'],...THEMES.slice(1)];
const TIERS=[['tight','Tight','Dal, chana, eggs, seasonal sabzi'],['standard','Standard','Everyday home cooking'],['premium','Premium','More paneer, fish and variety'],['exq','Exquisite','Salmon, avocado and specials']];
const GOALS=[['clean','Eat clean','Balanced plates, light dinners'],['hp','High protein','Paneer, eggs, chicken, dal'],['lowcarb','Low carb','High protein, little rice'],['comfort','Home-style','Parathas, rajma chawal, favourites']];
const TYPES=[['normal','Normal day'],['vrat','Vrat'],['cheat','Cheat day'],['out','Eating out'],['fast','Full fast'],['skip','Away']];
const OFF=['cheat','out','fast','skip'];
const KINDS=[['breakfast','Breakfast'],['fruit','Fruit'],['lunch','Lunch'],['snack','Snack'],['shake','Shake'],['dinner','Dinner']];
const ALLERG=[['d','Dairy / lactose'],['g','Gluten'],['n','Tree nuts'],['p','Peanuts'],['e','Egg'],['f','Fish'],['h','Shellfish'],['s','Soy']];
const DIETS=[['nonveg','Non-veg'],['egg','Eggetarian'],['veg','Vegetarian'],['vegan','Vegan'],['jain','Jain']];
const PLATFORMS=['Blinkit','Zepto','Swiggy Instamart','BigBasket','Amazon Fresh','JioMart','DMart','Local market / mandi','Meat / fish shop','Kirana store','Other'];
const TIERCAP={tight:60,standard:130,premium:250,exq:1e9},DAYCAP={tight:130,standard:260,premium:450,exq:0};
const SHAKE='plant-protein-shake-1-scoop-water';
const NV=['chicken','fish','mutton'];
const sl=(id,kind,name,time,weight,maxRoti,fixed)=>({id,kind,name,time,weight:weight||'normal',maxRoti:maxRoti??2,fixed:fixed||''});
const DEF=()=>({v:2,city:'Pune',tier:'standard',monthBudget:0,goal:'clean',noRepeat:5,localPref:2,vratSkipLunch:true,nvThemeOnly:true,tpl:'m3f',
 members:[{id:1,name:'Me',age:30,sex:'M',wt:72,ht:172,act:1.375,goal:'lose',diet:'nonveg',allergies:[],kcal:0,protein:0}],
 dislikes:[],
 templates:[
  {id:'m3f',name:'3 meals + fruit',slots:[sl('b','breakfast','Breakfast','08:00','light'),sl('f','fruit','Fruit','11:00'),sl('l','lunch','Lunch','13:30','heavy',2),sl('d','dinner','Dinner','19:00','light',1)]},
  {id:'if2',name:'IF 2 meals + fruit',fast:['22:00','12:00'],slots:[sl('l','lunch','Lunch','12:30','heavy',1),sl('f','fruit','Fruit snack','16:30'),sl('d','dinner','Dinner','19:30','light',1)]},
  {id:'nodin',name:'No dinner + protein shake',slots:[sl('b','breakfast','Breakfast','10:00','normal'),sl('f','fruit','Fruit','12:00'),sl('l','lunch','Lunch','14:00','heavy',1),sl('k','shake','Protein shake','17:30','light',0,SHAKE)]},
  {id:'m3s',name:'3 meals + evening snack',slots:[sl('b','breakfast','Breakfast','08:30','normal'),sl('l','lunch','Lunch','13:30','normal',2),sl('s','snack','Evening snack','17:00'),sl('d','dinner','Dinner','20:00','normal',2)]},
  {id:'omad',name:'One meal + fruit',slots:[sl('l','lunch','Main meal','14:00','heavy',2),sl('f','fruit','Fruit','18:00')]}],
 rules:{0:{theme:'vrat'},1:{theme:'paneer'},2:{theme:'chicken'},3:{theme:'dal'},4:{theme:'fish'},5:{theme:''},6:{theme:''}},
 onb:0,pantry:['spice','oil','sugar'],portion:1,wkndUp:false,variety:2,theme:'auto',weights:[],weeks:{},gHave:{},
 days:{},orders:[],ratings:{},notes:{},cing:{},cdish:{},prices:{},bought:{},ui:{view:'week',cur:today(),lib:'dish'}});
let S,ING={},DISH={};
function load(){let raw=null;try{raw=JSON.parse(localStorage.getItem('thali.v1')||'null')}catch(e){}
 S=Object.assign(DEF(),raw||{});if(raw&&raw.onb===undefined)S.onb=1;
 if(raw&&!raw.monthBudget&&raw.weeklyBudget>0)S.monthBudget=Math.round(raw.weeklyBudget*30.4/7/100)*100;
 const ift=S.templates.find(t=>t.id==='if2');if(ift&&!ift.fast)ift.fast=['22:00','12:00'];
 S.ui=Object.assign(DEF().ui,S.ui||{});S.ui.cur=today();S.weeks=S.weeks||{};S.gHave=S.gHave||{};S.notes=S.notes||{}}
function save(){try{localStorage.setItem('thali.v1',JSON.stringify(S))}catch(e){toast('Could not save on this phone')}}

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
 attachRecipes();
 if(typeof ART!=='undefined')ART.reset()}
function addDish(d){let k=0,p=0,c=0,f=0,cost=0,fl='';d.ing=d.ing.filter(([i])=>ING[i]);
 d.ing.forEach(([i,g])=>{const n=ING[i];k+=n.k*g/100;p+=n.p*g/100;c+=n.c*g/100;f+=n.f*g/100;cost+=n.price*g/1000;fl+=n.fl});
 Object.assign(d,{k,p,c,f,cost,fl,x:fl.includes('x')});DISH[d.id]=d}
const zone=()=>CITIES[S.city]||'W';
const iname=i=>i.id==='fish'?'Fish ('+FISH[zone()]+')':i.name;

// ---------- days, weeks, targets
const wk=date=>S.weeks[monday(date)]||{};
const wkSet=date=>S.weeks[monday(date)]||(S.weeks[monday(date)]={excl:[],use:[],must:[]});
const dayType=date=>S.days[date]?.type||(S.rules[wd(date)]?.theme==='vrat'?'vrat':'normal');
const dayTheme=date=>{const o=S.days[date]?.theme;if(o!==undefined)return o;const r=S.rules[wd(date)]?.theme||'';return r==='vrat'?'':r};
const headcount=date=>S.days[date]?.hc||wk(date).hc||S.members.length||1;
const TORDER=['tight','standard','premium','exq'];
const tierFor=d=>S.wkndUp&&wd(d)>=5?TORDER[Math.min(3,TORDER.indexOf(S.tier)+1)]:S.tier;
function tgt(m){const b=10*m.wt+6.25*m.ht-5*m.age+(m.sex==='M'?5:-161);const k=b*m.act+(m.goal==='lose'?-400:m.goal==='gain'?300:0);
 const pk=S.goal==='hp'||S.goal==='lowcarb'?1.6:m.goal==='lose'?1.4:1.2;return{k:+m.kcal||Math.round(k/10)*10,p:+m.protein||Math.round(m.wt*pk)}}
function hhT(){const t=S.members.map(tgt),n=t.length||1;return{k:t.reduce((a,x)=>a+x.k,0)/n||2000,p:t.reduce((a,x)=>a+x.p,0)/n||70}}
function blockedFlags(){const b=new Set();S.members.forEach(m=>{({veg:'mfhe',egg:'mfh',nonveg:'',vegan:'mfhed',jain:'mfhej'}[m.diet]||'').split('').forEach(x=>b.add(x));(m.allergies||[]).forEach(a=>b.add(a))});return b}
function avail(d,month,z){for(const[i]of d.ing){const n=ING[i];if(n.z.length&&!n.z.includes(z))return'region';if(n.se.length&&!n.se.includes(month))return'season'}return''}
const tplById=id=>S.templates.find(t=>t.id===id);
const tplOf=(date,ov)=>tplById(ov)||tplById(S.days[date]?.tpl)||tplById(wk(date).tpl)||tplById(S.rules[wd(date)]?.tpl)||tplById(S.tpl)||S.templates[0];
function mkC(date){const type=dayType(date),theme=type==='vrat'?'vrat':dayTheme(date),w=wk(date),m=monday(date);
 const blocked=blockedFlags(),hasNv=[0,1,2,3,4,5,6].some(i=>NV.includes(dayTheme(addD(m,i))));
 if(theme==='fish')blocked.add('m');else if(theme==='chicken'||theme==='mutton'){blocked.add('f');blocked.add('h')}
 else if(S.nvThemeOnly&&hasNv)['m','f','h'].forEach(x=>blocked.add(x));
 const recent=new Set(),ever=new Set(),inWeek=new Set();
 for(const k in S.days){const diff=(pd(date)-pd(k))/864e5;for(const mm of Object.values(S.days[k].meals||{}))for(const x of mm.items||[]){ever.add(x.d);if(k!==date&&Math.abs(diff)<=S.noRepeat)recent.add(x.d);if(k!==date&&monday(k)===m)inWeek.add(x.d)}}
 return{date,type,theme,vrat:type==='vrat',month:pd(date).getMonth()+1,zone:zone(),blocked,goal:S.goal,tier:tierFor(date),recent,ever,T:hhT(),
  excl:new Set([...S.dislikes,...(w.excl||[])]),use:new Set(w.use||[]),must:new Set((w.must||[]).filter(id=>DISH[id]&&!inWeek.has(id)))}}
// hard rules (diet, allergies, skipped, never) always apply; level 1 relaxes budget, level 2 also relaxes food style and season
function okDish(d,c,lv=0){
 for(const x of d.fl)if(c.blocked.has(x))return false;
 if(S.ratings[d.id]===-2)return false;
 if(d.ing.some(([i])=>c.excl.has(i)))return false;
 if(c.must.has(d.id))return true;
 if(lv<2){if(avail(d,c.month,c.zone))return false;
  if(d.tags.includes('comfort')&&c.goal!=='comfort')return false;
  if(c.goal==='lowcarb'&&(d.tags.includes('rice')||d.role==='C'&&d.c*4/Math.max(d.k,1)>.5))return false}
 if(lv<1){if(d.x&&(c.tier==='tight'||c.tier==='standard'))return false;if(d.cost>TIERCAP[c.tier])return false}
 return true}
function wt(d,c){let w=!d.z.length?1.5:d.z.includes(c.zone)?1+S.localPref:Math.max(.25,1.3-.45*S.localPref);
 const r=S.ratings[d.id];if(r===1)w*=2.2;if(r===-1)w*=.15;
 if(c.recent.has(d.id))w*=d.role==='F'?.15:'RIK'.includes(d.role)?.7:.03;
 if(!c.ever.has(d.id)&&!'RIFK'.includes(d.role))w*=[1,1.4,2.6][(S.variety||2)-1];
 if(c.goal==='hp'||c.goal==='lowcarb')w*=1+d.p*4/Math.max(d.k,1)*3;
 if(c.use.size){const u=d.ing.filter(([i])=>c.use.has(i)).length;if(u)w*=1+2.5*u}
 if(c.must.has(d.id))w*=60;
 if(!c.vrat&&d.role==='C'&&d.tags.includes('vrat'))w*=.2;if(c.tier==='tight')w*=50/(15+d.cost);if(c.tier==='exq'&&d.x)w*=2;return w}
function pickW(a,wf){let t=0;const ws=a.map(d=>{const w=Math.max(wf(d),.001);t+=w;return w});let r=Math.random()*t;for(let i=0;i<a.length;i++)if((r-=ws[i])<=0)return a[i];return a[a.length-1]}
function choose(c,used,filters){for(const lv of[0,1,2])for(const f of filters){const a=Object.values(DISH).filter(d=>!used.has(d.id)&&f(d)&&okDish(d,c,lv));if(a.length)return pickW(a,d=>wt(d,c))}return null}

// ---------- generator
function buildMeal(s,c,used,req){const m=buildMeal0(s,c,used,req);if(!m.items.length&&!m.note)Object.assign(m,{note:'Nothing fits this day\'s rules. Choose dishes yourself.',none:1});return m}
function buildMeal0(s,c,used,req){
 const it=[],add=(d,q=1)=>{if(d){it.push({d:d.id,q});used.add(d.id)}return d};
 if(s.fixed&&DISH[s.fixed])return{items:[{d:s.fixed,q:1}]};
 const k=s.kind,th=c.theme&&c.theme!=='vrat'?c.theme:'',T=d=>d.tags.includes(th),L=d=>d.tags.includes('light'),V=d=>!c.vrat||d.tags.includes('vrat');
 if(k==='fruit')add(choose(c,used,[d=>d.role==='F']));
 else if(k==='shake')add(choose(c,used,[d=>d.role==='K']));
 else if(k==='snack')add(choose(c,used,[d=>d.slots.includes('S')&&V(d)]));
 else if(k==='breakfast'){const f=d=>d.role==='C'&&d.slots.includes('B')&&V(d),fl=[];
  if(th&&Math.random()<.5)fl.push(d=>f(d)&&T(d));if(s.weight==='light')fl.push(d=>f(d)&&L(d));fl.push(f);add(choose(c,used,fl))}
 else{const SL=k==='lunch'?'L':'D',light=s.weight==='light'&&c.goal!=='comfort';
  if(c.vrat){if(k==='lunch'&&S.vratSkipLunch)return{items:[],note:'Vrat: no lunch (coconut water, water)'};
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
const mtot=m=>tot({a:m});
const dayCap=()=>S.monthBudget>0?S.monthBudget/30.4/(S.members.length||1):DAYCAP[S.tier];
function score(meals,c){const t=tot(meals),T=c.T;let s=Math.abs(t.k-T.k)/T.k*4+Math.max(0,T.p-t.p)/T.p*4;const cap=dayCap();if(cap&&t.cost>cap)s+=(t.cost-cap)/cap*3;return s}
function genDay(date,o={}){
 const rec=S.days[date]||(S.days[date]={}),tpl=tplOf(date,o.tpl),c=mkC(date),old=rec.meals||{};rec.tpl=tpl.id;
 if(OFF.includes(c.type)){rec.meals={};tpl.slots.forEach(s=>{if(old[s.id]?.lock)rec.meals[s.id]=old[s.id]});return}
 let best=null;
 for(let i=0;i<24;i++){const meals={},used=new Set();let first=true;
  tpl.slots.forEach(s=>{const o2=old[s.id];if(o2&&o2.lock)(o2.items||[]).forEach(x=>used.add(x.d))});
  for(const s of tpl.slots){const main=s.kind==='lunch'||s.kind==='dinner',o2=old[s.id];
   if(o2&&(o2.lock||o.keep&&(o2.items||[]).length)){meals[s.id]=o2;(o2.items||[]).forEach(x=>used.add(x.d))}
   else meals[s.id]=buildMeal(s,c,used,main&&first);
   if(main)first=false}
  const sc=score(meals,c);if(!best||sc<best.sc)best={sc,meals}}
 rec.meals=best.meals}
const sig=m=>(m?.items||[]).map(x=>x.d).sort().join('+')||m?.note||'';
function mealOptions(date,sid,n=4){const tpl=tplOf(date),s=tpl.slots.find(x=>x.id===sid);if(!s)return[];const rec=S.days[date]||{},c=mkC(date);
 const base=new Set();Object.entries(rec.meals||{}).forEach(([k,m])=>{if(k!==sid)(m.items||[]).forEach(x=>{if(!'RIFK'.includes(DISH[x.d]?.role))base.add(x.d)})});
 const first=tpl.slots.find(x=>x.kind==='lunch'||x.kind==='dinner')===s,out=[],seen=new Set([sig(rec.meals?.[sid])]);
 for(let i=0;i<n*10&&out.length<n;i++){const m=buildMeal(Object.assign({},s,{fixed:''}),c,new Set(base),first);const k=sig(m);if(!seen.has(k)&&(m.items.length||m.note&&!m.none)){seen.add(k);out.push(m)}}
 return out}
function swapMeal(date,sid){const o=mealOptions(date,sid,1)[0];if(!o)return false;const rec=S.days[date]||(S.days[date]={tpl:tplOf(date).id});rec.meals=rec.meals||{};rec.meals[sid]=o;return true}
function replaceIng(ing,f,t){let n=0;for(let d=f;d<=t;d=addD(d,1)){const rec=S.days[d];if(!rec?.meals)continue;for(const[sid,m]of Object.entries(rec.meals)){if(m.lock||m.st==='done')continue;if((m.items||[]).some(x=>DISH[x.d]?.ing.some(([i])=>i===ing))&&swapMeal(d,sid))n++}}return n}
const mealText=m=>!m?'':(m.items||[]).length?m.items.map(x=>(x.q>1?x.q+' × ':'')+(DISH[x.d]?.name||'?')).join(' + '):(m.note||'');
const planned=date=>Object.values(S.days[date]?.meals||{}).some(m=>(m.items||[]).length);
const weekPlanned=m=>[0,1,2,3,4,5,6].some(i=>planned(addD(m,i)));
let UNDO=null;
const snap=()=>{UNDO=JSON.stringify({days:S.days,weeks:S.weeks})};
const undo=()=>{if(!UNDO)return false;const o=JSON.parse(UNDO);S.days=o.days;S.weeks=o.weeks;UNDO=null;return true};

// ---------- grocery
function gRange(){const t=today(),f=S.ui.grf||S.ui.gf||monday(t);return[f,S.ui.grt||S.ui.gt||addD(monday(f),6)]}
function gList(f,t){if(!f)[f,t]=gRange();const agg={};for(let d=f;d<=t;d=addD(d,1)){const hc=headcount(d);for(const m of Object.values(S.days[d]?.meals||{})){if(m.st==='skip')continue;for(const x of m.items||[]){const q=DISH[x.d];if(q)q.ing.forEach(([i,g])=>agg[i]=(agg[i]||0)+g*x.q*hc*pf())}}}return agg}
const haveKey=()=>gRange().join('_');
const hidden=id=>S.pantry.includes(id)||(S.gHave[haveKey()]||[]).includes(id);
function fmtQ(i,g){if(i.id==='spice')return'check pantry';if(i.pc)return Math.max(1,Math.ceil(g/i.pc-.01))+' pc';if(i.id==='milk'||i.id==='cocowater')return g<1000?Math.ceil(g/100)*100+' ml':(g/1000).toFixed(1)+' L';return g<1000?Math.ceil(g/50)*50+' g':(g/1000).toFixed(1)+' kg'}
function gText(){const[f,t]=gRange(),agg=gList(f,t),by={};Object.keys(agg).forEach(i=>{const n=ING[i];if(n&&!hidden(i))(by[n.cat]=by[n.cat]||[]).push('• '+iname(n)+' – '+fmtQ(n,agg[i]))});
 return`Grocery list ${fmtR(f,t)}\n`+Object.keys(by).sort((a,b)=>a-b).map(c=>`\n${CATS[c]}\n${by[c].join('\n')}`).join('\n')}
function planText(f,t){let o='Meal plan '+fmtR(f,t)+'\n';for(let d=f;d<=t;d=addD(d,1)){const ty=dayType(d),r=S.days[d]||{};o+='\n'+fmtD(d)+(ty!=='normal'?' ('+TYPES.find(x=>x[0]===ty)[1]+')':'')+'\n';
 if(OFF.includes(ty)||!r.meals){o+='  nothing planned\n';continue}tplOf(d).slots.forEach(s=>o+='  '+s.name+': '+(mealText(r.meals[s.id])||'—')+'\n')}return o}
const PREP=[[['rajma','chole','kalachana','lobia'],'Soak overnight'],[['moongw'],'Soak or sprout'],[['sabudana'],'Soak 4–5 hours ahead'],[['chickenb','chickenc','mutton'],'Thaw and marinate'],[['fish','prawn','salmon'],'Buy fresh or thaw, then marinate'],[['idlibatter'],'Keep the batter ready']];
function prep(d){const out=new Map();for(const m of Object.values(S.days[d]?.meals||{}))for(const x of m.items||[]){const q=DISH[x.d];if(q)for(const[i]of q.ing)for(const[ids,t]of PREP)if(ids.includes(i))out.set(i,[t,ING[i].name+' for '+q.name,i])}return[...out.values()]}
