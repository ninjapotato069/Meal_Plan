// ---------- actions
const findIng=n=>Object.values(ING).find(i=>i.name.toLowerCase()===String(n).trim().toLowerCase());
const findDish=n=>Object.values(DISH).find(i=>i.name.toLowerCase()===String(n).trim().toLowerCase());
const meal=(d,s)=>{const rec=S.days[d]||(S.days[d]={});rec.tpl=rec.tpl||tplOf(d).id;rec.meals=rec.meals||{};return rec.meals[s]||(rec.meals[s]={items:[]})};
const dayRange=(f,t)=>{const a=[];for(let d=f;d<=t;d=addD(d,1))a.push(d);return a};
function copy(t){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');toast('Copied')}catch(e){toast('Copy did not work on this phone')}a.remove()}
const shareText=t=>{const n=NATIVE();if(n){try{if(n.shareText(t)==='ok')return}catch(e){}}location.href='https://wa.me/?text='+encodeURIComponent(t)};
const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}};
const logged=(msg,id)=>toast(msg,'Undo',()=>{delLog(id);refresh();toast('Removed')});
const FT=()=>nowT();
const wzKey={wx:'excl',wu:'use',wm:'must'};
function eatToggle(d,s,after){const m=meal(d,s);if(!(m.items||[]).length)return;if(d>today()){toast('That day hasn\'t come yet');return}const on=m.st!=='done';setEaten(d,s,on);buzz();
 if(!on){refresh();toast('Taken out of the log');return}
 const k=Math.round(mtot(m).k),nm=tplOf(d).slots.find(x=>x.id===s)?.name||'Meal',say=()=>toast(`${nm} logged, ${k} kcal`,'Undo',()=>{setEaten(d,s,false);refresh();toast('Removed')});after?after(say):(refresh(),say())}
const A={
 tab:e=>closeAll(()=>go(e.v)),
 go:e=>closeAll(()=>go(e.v,1)),
 back:()=>history.back(),
 close:()=>closeOv(),
 toastAct:()=>{$('#toast').classList.remove('on');const f=TOASTFN;TOASTFN=null;f&&f()},
 view:e=>{S.ui.view=e.v;refresh()},
 nav:e=>{const n=+e.n;if(Math.abs(n)===30){const d=pd(S.ui.cur);d.setDate(1);d.setMonth(d.getMonth()+Math.sign(n));S.ui.cur=ds(d)}else S.ui.cur=addD(S.ui.cur,n);refresh();scrollTo(0,0)},
 day:e=>openFromPop('sheet',daySheet(e.d),{pal:palFor(e.d)}),
 mealpop:e=>openFromPop('pop',mealPop(e.d,e.s),{pal:palFor(e.d)}),
 reelto:e=>reelTo(+e.i),
 reeltap:e=>{const i=+e.i;if(i!==REEL.i)return reelTo(i);const x=reelSlots()[i];if(x)openOv('pop',mealPop(today(),x.s.id))},
 eat:e=>{const onReel=route==='home'&&!OV.length&&e.d===today()&&meal(e.d,e.s).st!=='done';eatToggle(e.d,e.s,onReel?say=>{const r=$('#reel'),el=r&&r.children[REEL.i];if(!el){refresh();say();return}const pl=el.querySelector('.pl');pl.innerHTML=ART.meal([])+`<div class="food" style="position:absolute;inset:0">${ART.meal(meal(e.d,e.s).items)}</div>`;el.classList.add('eat');
   setTimeout(()=>{refresh();say();const L=reelSlots(),nx=L.findIndex((x,i)=>i>REEL.i&&(x.m.items||[]).length&&!x.m.st);if(nx>0)setTimeout(()=>reelTo(nx),900)},460)}:null)},
 eatlog:e=>closeThen(()=>{if(meal(e.d,e.s).st!=='done')eatToggle(e.d,e.s)}),
 swapopen:e=>{delete ALT[e.d+e.s];openFromPop('pop',swapPop(e.d,e.s),{pal:palFor(e.d)})},
 usealt:e=>{const k=e.d+e.s,m=ALT[k]?.[+e.i];if(!m)return;snap();unlogMeal(e.d,e.s);const rec=S.days[e.d]||(S.days[e.d]={tpl:tplOf(e.d).id});rec.meals=rec.meals||{};rec.meals[e.s]=JSON.parse(JSON.stringify(m));delete ALT[k];closeThen(()=>{refresh();withUndo('Meal swapped')})},
 morealt:e=>{delete ALT[e.d+e.s];refresh()},
 lock:e=>{const m=meal(e.d,e.s);m.lock=!m.lock;closeThen(()=>{refresh();toast(m.lock?'Kept. A new menu won\'t change it':'No longer kept')})},
 skipmeal:e=>{const m=meal(e.d,e.s);if(m.st==='done')unlogMeal(e.d,e.s);m.st=m.st==='skip'?'':'skip';closeThen(refresh)},
 clearmeal:e=>{snap();unlogMeal(e.d,e.s);const m=meal(e.d,e.s);m.items=[];delete m.note;m.st='';m.lock=false;closeThen(()=>{refresh();withUndo('Meal cleared')})},
 pick:e=>openFromPop('sheet',pickSheet(e.d,e.s),{pal:palFor(e.d)}),
 addpick:e=>{const m=meal(e.d,e.s);m.items=m.items||[];const x=m.items.find(x=>x.d===e.id);if(x)x.q=Math.floor(x.q)+1;else m.items.push({d:e.id,q:1});delete m.note;m.lock=true;if(m.st==='done')setEaten(e.d,e.s,true);refresh();toast('Added '+DISH[e.id].name)},
 rmpick:e=>{const m=meal(e.d,e.s);m.items.splice(+e.i,1);if(m.st==='done')setEaten(e.d,e.s,m.items.length>0);refresh()},
 daysettings:e=>openOv('pop',daySettingsPop(e.d),{pal:palFor(e.d)}),
 settype:e=>{const r=S.days[e.d]||(S.days[e.d]={}),was=planned(e.d)||OFF.includes(dayType(e.d));r.type=e.v;if(was||OFF.includes(e.v))genDay(e.d);ALT={};repal(e.d);refresh()},
 settheme:e=>{const r=S.days[e.d]||(S.days[e.d]={});r.theme=e.v;if(dayType(e.d)==='vrat')r.type='normal';repal(e.d);if(planned(e.d)){snap();genDay(e.d);ALT={};refresh();withUndo('Menu changed for the new theme')}else refresh()},
 hc:e=>{const r=S.days[e.d]||(S.days[e.d]={});r.hc=Math.max(1,Math.min(20,headcount(e.d)+ +e.n));refresh()},
 regen:e=>{snap();genDay(e.d);ALT={};REEL.i=-1;refresh();withUndo('New menu for '+WDL[wd(e.d)])},
 clear:e=>{snap();const r=S.days[e.d];if(r)r.meals=keepDone(r.meals);refresh();withUndo(WDL[wd(e.d)]+' cleared')},
 dish:e=>{S.ui.rserv=e.d?headcount(e.d):S.members.length||1;const x=e.d&&plateItem(e.id,e.d);S.ui.rmul=x&&!Number.isInteger(x.q)?x.q:1;openFromPop('sheet',dishSheet(e.id,e.d),{pal:dishPal(e.id)})},
 dishlog:e=>{FORM={food:foodHits(DISH[e.id].name).find(x=>x.id==='d-'+e.id)||{id:'d-'+e.id,name:DISH[e.id].name,unit:'1 serving',k:DISH[e.id].k,p:DISH[e.id].p,c:DISH[e.id].c,f:DISH[e.id].f,v:DISH[e.id].v},q:1,t:FT()};openOv('pop',foodPop(today()))},
 rate:e=>{const v=+e.v;S.ratings[e.id]=S.ratings[e.id]===v?0:v;refresh();toast(!S.ratings[e.id]?'Rating removed':v===1?'It will come up more often':v===-1?'It will come up less often':'It won\'t be suggested again')},
 addto:e=>{S.ui.addd='';openOv('pop',addToPop(e.id))},
 adddday:e=>{S.ui.addd=e.v;refresh()},
 addhere:e=>{snap();unlogMeal(e.d,e.s);const m=meal(e.d,e.s),role=DISH[e.id].role;if('CFKN'.includes(role)||!(m.items||[]).length)m.items=[{d:e.id,q:1}];else{const j=m.items.findIndex(x=>DISH[x.d]?.role===role);if(j>=0)m.items[j]={d:e.id,q:1};else m.items.unshift({d:e.id,q:1})}delete m.note;m.lock=true;m.st='';closeThen(()=>{refresh();withUndo('Added to '+WDL[wd(e.d)])})},
 deldish:e=>openOv('pop',()=>pop('Delete '+(DISH[e.id]?.name||'this dish')+'?',`<p class="mut" style="margin-bottom:18px">It also comes out of any meals it's planned for. Meals you've logged stay in the log.</p><button class="btn d big w" data-a="deldishok" data-id="${e.id}">Delete dish</button><button class="btn w" style="margin-top:8px" data-a="close">Keep it</button>`)),
 deldishok:e=>{const n=DISH[e.id]?.name;delete S.cdish[e.id];delete S.notes[e.id];delete S.ratings[e.id];for(const r of Object.values(S.days))for(const m of Object.values(r.meals||{}))if(m.items)m.items=m.items.filter(x=>x.d!==e.id);buildData();save();closeAll(()=>{refresh();toast((n||'Dish')+' deleted')})},
 ingpop:e=>openOv('pop',ingPop(e.id)),
 wkexcl:e=>{const m=planWeek(),w=wkSet(m),name=ING[e.id].name;w.excl=w.excl||[];if(w.excl.includes(e.id)){w.excl=w.excl.filter(x=>x!==e.id);closeThen(()=>{refresh();toast(name+' is back on the menu this week')})}
  else{snap();w.excl.push(e.id);w.use=(w.use||[]).filter(x=>x!==e.id);const n=replaceIng(e.id,m<today()?today():m,addD(m,6));closeThen(()=>{refresh();withUndo('Skipping '+name+' this week'+(n?'. '+plural(n,'meal')+' changed':''))})}},
 wkuse:e=>{const w=wkSet(planWeek());w.use=w.use||[];w.use=w.use.includes(e.id)?w.use.filter(x=>x!==e.id):[...w.use,e.id];closeThen(()=>{refresh();toast(w.use.includes(e.id)?'Your next menu will use it up':'No longer prioritised')})},
 never:e=>{const name=ING[e.id].name;if(S.dislikes.includes(e.id)){S.dislikes=S.dislikes.filter(x=>x!==e.id);closeThen(()=>{refresh();toast(name+' allowed again')})}
  else{snap();S.dislikes.push(e.id);const m=planWeek(),n=replaceIng(e.id,m<today()?today():m,addD(m,13));closeThen(()=>{refresh();withUndo(name+' won\'t be used'+(n?'. '+plural(n,'meal')+' changed':''))})}},
 unex:e=>{S.dislikes=S.dislikes.filter(x=>x!==e.id);refresh()},
 // plan your week
 wizard:e=>{wzInit(e.f,e.t,e.keep);openFromPop('sheet',wizard)},
 wzrange:e=>{wzRange(e.f,e.t);refresh()},
 wzpart:e=>openOv('pop',wzPartPop(e.v)),
 wzday:e=>openOv('pop',wzDayPop(e.d)),
 wzdtype:e=>{WZ.type[e.d]=e.v;refresh()},
 wzdtheme:e=>{WZ.theme[e.d]=e.v;if(OFF.includes(WZ.type[e.d])||WZ.type[e.d]==='vrat')WZ.type[e.d]='normal';refresh()},
 wzrm:e=>{const k=wzKey[e.k];WZ[k]=WZ[k].filter(x=>x!==e.id);refresh()},
 wzadd:e=>{const k=wzKey[e.k];if(!WZ[k].includes(e.id))WZ[k].push(e.id);if(k==='excl')WZ.use=WZ.use.filter(x=>x!==e.id);if(k==='use')WZ.excl=WZ.excl.filter(x=>x!==e.id);refresh()},
 wzset:e=>{WZ[e.k]=e.v;refresh()},
 wzvar:e=>{WZ.variety=+e.v;refresh()},
 wzhc:e=>{WZ.hc=Math.max(1,Math.min(20,WZ.hc+ +e.n));refresh()},
 wzgo:()=>{const W=WZ,chg=Object.fromEntries(W.days.map(d=>[d,wzK(d)]));snap();W.days.forEach(d=>{const r=S.days[d]||(S.days[d]={});r.type=W.type[d];r.theme=W.theme[d]});
  if(W.usual)W.days.forEach(d=>{const i=wd(d);S.rules[i]=Object.assign(S.rules[i]||{},{theme:W.type[d]==='vrat'?'vrat':W.theme[d]})});
  [...new Set(W.days.map(monday))].forEach(m=>{S.weeks[m]=Object.assign(S.weeks[m]||{},{excl:[...W.excl],use:[...W.use],must:[...W.must],hc:W.hc===S.members.length?0:W.hc,tpl:W.tpl})});
  Object.assign(S,{tier:W.tier,goal:W.goal,variety:W.variety,wkndUp:W.wknd});
  const ck=cooking();setTimeout(()=>{W.days.forEach(d=>genDay(d,{keep:W.keep&&W.was[d]===chg[d]}));if(W.keep)W.excl.forEach(i=>replaceIng(i,W.f,W.t));
   const miss=W.must.filter(i=>!placeDish(i,W.days)).map(i=>DISH[i].name);Object.assign(S.ui,{grf:monday(W.f)===monday(W.t)?W.f:W.f,grt:W.t,cur:W.f,view:'week'});S.bought={};ALT={};REEL.i=-1;applyTheme();save();closeAll(()=>{go('plan');setTimeout(()=>{ck.remove();withUndo(miss.length?'Menu ready, but no day fits '+miss.slice(0,2).join(' or '):'Your menu is ready')},150)})},850)},
 fillweek:()=>{snap();let n=0;for(let d=today();d<=addD(monday(today()),6);d=addD(d,1))if(!planned(d)&&!OFF.includes(dayType(d))){genDay(d,{keep:1});n++}REEL.i=-1;refresh();withUndo(plural(n,'day')+' filled')},
 repeat:()=>{const m=monday(S.ui.cur);let n=0;snap();for(let i=0;i<7;i++){const d=addD(m,i),src=S.days[addD(d,-7)];if(d<today())continue;if(src&&src.meals&&Object.keys(src.meals).length){const c=JSON.parse(JSON.stringify(src));Object.values(c.meals).forEach(x=>delete x.st);S.days[d]=c;n++}}closeThen(()=>{refresh();n?withUndo('Copied '+plural(n,'day')+' from last week'):toast('Last week has no menu to copy')})},
 clearweek:()=>{const m=monday(S.ui.cur);snap();for(let i=0;i<7;i++){const r=S.days[addD(m,i)];if(r)r.meals=keepDone(r.meals)}closeThen(()=>{refresh();withUndo('Week cleared')})},
 weekmore:()=>openOv('pop',weekMorePop),
 shareplan:()=>{const m=monday(S.ui.cur);closeThen(()=>shareText(planText(m,addD(m,6))))},
 poster:()=>{POSTER=null;const m=monday(S.ui.cur);openFromPop('sheet',posterSheet);setTimeout(async()=>{try{POSTER={url:await makePoster(m),m,name:'plan',title:'Week poster'};refresh()}catch(err){toast('Could not draw the poster')}},120)},
 report:e=>{POSTER=null;openFromPop('sheet',posterSheet);setTimeout(async()=>{try{POSTER={url:await makeReport(e.d),m:e.d,name:'report',title:'Week report'};refresh()}catch(err){toast('Could not draw the report')}},120)},
 postershare:()=>{const n=NATIVE();if(!n||!POSTER)return;let r='err';try{r=n.shareImage(POSTER.url.split(',')[1],posterFile())}catch(e){}if(r!=='ok')toast(r==='err:api'?'Sharing images needs Android 10 or newer. Take a screenshot instead.':'Could not share the image')},
 postersave:()=>{const n=NATIVE();if(!n||!POSTER)return;let r='err';try{r=n.saveImage(POSTER.url.split(',')[1],posterFile())}catch(e){}toast(r==='ok'?'Saved to Pictures, ThaliPlan':r==='err:api'?'Saving needs Android 10 or newer. Take a screenshot instead.':'Could not save the image')},
 // track
 tview:e=>{S.ui.tv=e.v;refresh();scrollTo(0,0)},
 tnav:e=>{const n=+e.n,v=S.ui.tv||'day';let d=S.ui.td||today();if(v==='month'){const x=pd(d);x.setDate(1);x.setMonth(x.getMonth()+Math.sign(n));d=ds(x)}else d=addD(d,n);S.ui.td=clampD(d);refresh()},
 tday:e=>{S.ui.td=e.d;S.ui.tv='day';refresh();scrollTo(0,0)},
 bowl:e=>{const d=S.ui.td||today();({kcal:()=>A.foodlog({d}),prot:()=>openOv('pop',trkPop('prot',d)),water:()=>openOv('pop',waterPop(d)),habit:()=>openOv('pop',habitPop(d)),move:()=>A.movepop({d}),veg:()=>openOv('pop',trkPop('veg',d)),sleep:()=>A.sleeppop({d})}[e.k]||(()=>{}))()},
 trk:e=>openOv('pop',trkPop(e.k,e.d)),
 settgt:e=>{const k=e.k,n=+e.n*+e.st,m=me(),g=goals(),cl=(v,a,b)=>Math.max(a,Math.min(b,v));if(k==='kcal')m.kcal=cl(Math.round((g.kcal+n)/50)*50,1000,5000);else if(k==='prot')m.protein=cl(Math.round((g.prot+n)/5)*5,20,300);else S.targets[k]=cl(+(g[k]+n).toFixed(2),{water:500,veg:1,move:5,sleep:4}[k],{water:6000,veg:12,move:240,sleep:12}[k]);LIX&&(LIX.st={});refresh()},
 autotgt:()=>{const m=me();m.kcal=0;m.protein=0;S.targets.water=0;refresh();toast('Back to suggested targets')},
 setme:e=>{S.me=S.members.find(m=>String(m.id)===e.id)?.id??S.me;refresh()},
 habitadd:()=>{const v=$('#hbn').value.trim();if(!v)return;S.habits.push({id:'h'+Date.now().toString(36),n:v.slice(0,40)});LIX=null;refresh()},
 habitdel:e=>{S.habits=S.habits.filter(x=>x.id!==e.id);LIX=null;refresh()},
 // logging
 logopen:e=>{LD=e.d&&e.d!==today()?e.d:null;openOv('pop',logPop)},
 logday:e=>{LD=e.v===today()?null:e.v;refresh()},
 water:e=>{const x=addLog({k:'water',ml:+e.ml,d:e.d||today()});buzz();refresh();const s=dayStats(x.d),g=goals();logged(s.water>=g.water&&s.water-x.ml<g.water?`Water target reached, ${ltr(s.water)}`:`${ltr(x.ml)} added, ${ltr(s.water)} so far`,x.i)},
 unwater:e=>{const L=logOf(e.d).filter(x=>x.k==='water');if(L.length)delLog(L[L.length-1].i);refresh()},
 waterpop:e=>openFromPop('pop',waterPop(e.d)),
 weightpop:e=>{const w=logOf(e.d).find(x=>x.k==='weight')||lastWeight();FORM={kg:w?w.kg:me().wt};openFromPop('pop',weightPop(e.d))},
 sleeppop:e=>{const s=dayStats(e.d).sleep;FORM={h:s||goals().sleep};openFromPop('pop',sleepPop(e.d))},
 movepop:e=>{const l=[...S.log].reverse().find(x=>x.k==='move');FORM={n:l?.n&&MOVES.includes(l.n)?l.n:'Walk',min:30};openFromPop('pop',movePop(e.d))},
 habitpop:e=>openFromPop('pop',habitPop(e.d)),
 notepop:e=>openFromPop('pop',notePop(e.d)),
 fstep:e=>{const i=$('#fkg'),v=Math.max(20,Math.min(300,Math.round((+i.value+ +e.n)*10)/10));FORM.kg=v;i.value=v},
 fset:e=>{FORM[e.k]=e.k==='n'?e.v:+e.v;refresh()},
 fsleep:e=>{FORM.h=Math.max(1,Math.min(14,FORM.h+ +e.n*.25));refresh()},
 saveweight:e=>{const kg=Math.round(+$('#fkg').value*10)/10;if(!(kg>20&&kg<300))return toast('Enter your weight in kg');S.log=S.log.filter(x=>!(x.k==='weight'&&x.d===e.d));const x=addLog({k:'weight',kg,d:e.d}),lw=lastWeight();if(lw&&lw.i===x.i)me().wt=kg;closeThen(()=>{refresh();logged(one(kg)+' kg saved',x.i)})},
 savesleep:e=>{S.log=S.log.filter(x=>!(x.k==='sleep'&&x.d===e.d));const x=addLog({k:'sleep',h:FORM.h,d:e.d,t:e.d===today()?nowT():'07:00'});closeThen(()=>{refresh();logged(hrs(x.h)+' of sleep saved',x.i)})},
 savemove:e=>{const x=addLog({k:'move',n:FORM.n,min:FORM.min,d:e.d});closeThen(()=>{refresh();logged(`${FORM.n}, ${FORM.min} min logged`,x.i)})},
 habit:e=>{const x=logOf(e.d).find(x=>x.k==='habit'&&x.h===e.id);if(x)delLog(x.i);else addLog({k:'habit',h:e.id,d:e.d});buzz();refresh()},
 savenote:e=>{const v=$('#fnote').value.trim();if(!v)return toast('Write something first');const x=addLog({k:'note',n:v,d:e.d});closeThen(()=>{refresh();logged('Note saved',x.i)})},
 foodlog:e=>{FQ=e.q||'';const d=e.d||today();LD=d===today()?null:d;openFromPop('sheet',foodSheet(d))},
 foodcat:e=>{FQ=FQ===e.v?'':e.v;refresh()},
 foodadd:e=>{const x=foodBy(e);if(!x)return;logFood(x,1,logDay())},
 foodpick:e=>{const x=foodBy(e);if(!x)return;FORM={food:x,q:1,t:FT()};openOv('pop',foodPop(logDay()))},
 fq:e=>{FORM.q=Math.max(.5,Math.min(20,FORM.q+ +e.n*.5));refresh()},
 foodsave:e=>{const f=FORM;closeThen(()=>logFood(f.food,f.q,e.d,f.t))},
 foodown:e=>openOv('pop',ownFoodPop(e.d)),
 ownsave:e=>{const n=$('#on1').value.trim(),K=+$('#ok1').value;if(!n||!(K>=0)||$('#ok1').value==='')return toast('Add a name and the calories');const x={id:'m-'+Date.now().toString(36),name:n,unit:'1 portion',k:K,p:+$('#op1').value||0,c:+$('#oc1').value||0,f:+$('#of1').value||0,v:0};if($('#os1').checked){S.foods[x.id]=x;buildFoods()}closeThen(()=>logFood(x,1,e.d))},
 entry:e=>openOv('pop',entryPop(e.id)),
 eq:e=>{const x=S.log.find(x=>x.i===e.id);if(x){x.q=Math.max(.5,Math.min(20,(+x.q||1)+ +e.n*.5));LIX=null;refresh()}},
 delentry:e=>{const x=S.log.find(x=>x.i===e.id);if(!x)return closeOv();snap();if(x.k==='meal')setEaten(x.d,x.s,false);delLog(x.i);closeThen(()=>{refresh();withUndo('Entry deleted')})},
 logf:e=>{S.ui.logf=e.v;S.ui.logn=30;refresh()},
 logmore:()=>{S.ui.logn=(S.ui.logn||30)+60;refresh()},
 // grocery
 shoptab:e=>{S.ui.st=e.v;closeAll(()=>go('gro'))},
 grsel:e=>{S.ui.grf=e.f;S.ui.grt=e.t;refresh()},
 grange:()=>openOv('pop',gRangePop),
 gitem:e=>openOv('pop',gItemPop(e.id)),
 gbuy:e=>{S.bought[e.id]=!S.bought[e.id];buzz();refresh()},
 gxadd:()=>openOv('pop',gxPop),
 gxsave:()=>{const n=$('#gxn').value.trim();if(!n)return toast('Name the item');S.gx.push({id:'x'+Date.now().toString(36),k:haveKey(),n:n.slice(0,60),q:$('#gxq').value.trim().slice(0,30)});closeThen(()=>{refresh();toast(n+' added')})},
 gxok:e=>{const x=S.gx.find(x=>x.id===e.id);if(x){x.ok=!x.ok;buzz();refresh()}},
 gxdel:e=>{snap();S.gx=S.gx.filter(x=>x.id!==e.id);refresh();withUndo('Item removed')},
 gshare:()=>shareText(gText()),
 gcopy:()=>copy(gText()),
 gclear:()=>{S.bought={};extras().forEach(x=>x.ok=false);refresh()},
 gshowhave:()=>{delete S.gHave[haveKey()];refresh()},
 ghave:e=>{const k=haveKey(),a=S.gHave[k]||[];S.gHave[k]=a.includes(e.id)?a.filter(x=>x!==e.id):[...a,e.id];closeThen(()=>{refresh();toast(S.gHave[k].includes(e.id)?'Taken off this list':'Back on the list')})},
 gpantry:e=>{S.pantry=S.pantry.includes(e.id)?S.pantry.filter(x=>x!==e.id):[...S.pantry,e.id];closeThen(()=>{refresh();toast(S.pantry.includes(e.id)?'Added to pantry staples':'Removed from pantry staples')})},
 gskip:e=>{const[f,t]=gRange(),name=ING[e.id].name;snap();[...new Set(dayRange(f,t).map(monday))].forEach(m=>{const w=wkSet(m);w.excl=[...new Set([...(w.excl||[]),e.id])];w.use=(w.use||[]).filter(x=>x!==e.id)});const n=replaceIng(e.id,f<today()?today():f,t);closeThen(()=>{refresh();withUndo('Skipping '+name+(n?'. '+plural(n,'meal')+' changed':''))})},
 gstore:e=>{location.href=e.u},
 gorder:()=>{const[f,t]=gRange(),agg=gList(f,t),ids=Object.keys(agg).filter(i=>ING[i]&&!hidden(i)&&i!=='spice'),tk=ids.filter(i=>S.bought[i]),X=extras(),xk=X.filter(x=>x.ok),any=tk.length||xk.length,use=any?tk:ids;LD=null;openOv('sheet',orderSheet({items:[...use.map(i=>{const n=ING[i],g=agg[i];return{n:n.name,q:n.pc?Math.ceil(g/n.pc):Math.ceil(g/50)*50,u:n.pc?'pc':'g',p:Math.round(g/1000*n.price)}}),...(any?xk:X).map(x=>({n:x.n,q:'',u:'pc',p:''}))]}))},
 pantry:()=>openFromPop('sheet',pantrySheet),
 // spend
 smon:e=>{const[y,m]=(S.ui.sm||today().slice(0,7)).split('-').map(Number),d=new Date(y,m-1+ +e.n,1);S.ui.sm=d.getFullYear()+'-'+pad(d.getMonth()+1);refresh()},
 smset:e=>{S.ui.sm=e.v;refresh()},
 setbudget:()=>openOv('pop',budgetPop),
 neworder:()=>openFromPop('sheet',orderSheet({})),
 editorder:e=>openOv('sheet',orderSheet(S.orders.find(o=>o.id==e.id)||{})),
 ostore:(e,el)=>{$('#op').value=e.v;el.parentNode.querySelectorAll('.opt').forEach(b=>b.classList.toggle('on',b===el))},
 addorow:()=>$('#orows').insertAdjacentHTML('beforeend',orow()),
 addirow:()=>$('#irows').insertAdjacentHTML('beforeend',irow()),
 addsrow:()=>$('#srows').insertAdjacentHTML('beforeend',srow({})),
 rmrow:(e,el)=>el.closest('.orow,.irow,.srow').remove(),
 saveorder:e=>{const items=$$('#orows .orow').map(r=>{const i=r.querySelectorAll('input,select');return{n:i[0].value.trim(),q:+i[1].value||0,u:i[2].value,p:+i[3].value||0}}).filter(i=>i.n);
  const total=+$('#ot').value||items.reduce((a,i)=>a+i.p,0);if(!total)return toast('Enter the total you paid');
  items.forEach(i=>{const n=findIng(i.n);if(n&&i.q&&i.p){const g=i.u==='kg'||i.u==='L'?i.q*1000:i.u==='pc'?i.q*(n.pc||100):i.q;if(g>0){S.prices[n.id]=Math.round(i.p/g*1000);if(n.custom)S.cing[n.id].price=S.prices[n.id]}}});
  const old=S.orders.find(x=>x.id==e.id),o={id:old?old.id:Date.now(),date:$('#od').value||today(),time:old?old.time:nowT(),platform:$('#op').value,note:$('#on').value.trim(),total,items};S.orders=S.orders.filter(x=>x.id!=o.id);S.orders.push(o);S.ui.sm=o.date.slice(0,7);S.ui.lastp=o.platform;buildData();save();closeThen(()=>{refresh();toast('Order saved, '+rs(total))})},
 delorder:e=>{S.orders=S.orders.filter(o=>o.id!=e.id);save();closeThen(()=>{refresh();toast('Order deleted')})},
 // library
 lib:e=>{S.ui.lib=e.v;S.ui.lq='';S.ui.lf='';refresh()},
 libf:e=>{S.ui.lf=e.v;refresh()},
 libnew:()=>{S.ui.lib='dish';S.ui.lq='';S.ui.lf='new';closeAll(()=>go('lib',1))},
 ing:e=>openOv('sheet',ingSheet(e.id)),newing:()=>openOv('sheet',ingSheet('')),newdish:()=>openOv('sheet',newDishSheet),
 saveing:e=>{const pr=+$('#ipr').value||0;if(e.id&&!ING[e.id].custom){S.prices[e.id]=pr}else{const name=$('#in').value.trim();if(!name)return toast('Give it a name');const id=e.id||'c-'+slug(name)+'-'+Date.now().toString(36);
   S.cing[id]={id,name,cat:+$('#ic').value,k:+$('#ik').value||0,p:+$('#ip').value||0,c:+$('#icb').value||0,f:+$('#if').value||0,price:pr,fl:$$('.ifl:checked').map(x=>x.value).join(''),custom:1};delete S.prices[id]}
  buildData();save();closeThen(()=>{refresh();toast('Saved')})},
 deling:e=>{delete S.cing[e.id];S.dislikes=S.dislikes.filter(x=>x!==e.id);buildData();save();closeThen(refresh)},
 savedish:()=>{const name=$('#dn').value.trim(),slots=$$('.dsl:checked').map(x=>x.value).join(''),ing=$$('#irows .irow').map(r=>{const i=r.querySelectorAll('input'),n=findIng(i[0].value);return n&&+i[1].value>0?[n.id,+i[1].value]:null}).filter(Boolean);
  if(!name||!slots||!ing.length)return toast('Add a name, when it\'s eaten and at least one ingredient');const id='c-'+slug(name)+'-'+Date.now().toString(36);
  const steps=$('#dst').value.split('\n').map(x=>x.trim()).filter(Boolean),time=Math.max(0,Math.round(+$('#dtm').value||0));
  S.cdish[id]={id,name,slots,role:$('#dr').value,tags:$$('.dtg:checked').map(x=>x.value),z:[],ing};if(steps.length)S.cdish[id].steps=steps;if(time)S.cdish[id].time=time;buildData();save();closeThen(()=>{refresh();toast(name+' can now come up in menus')})},
 // settings
 pal:e=>{S.pal=e.v;applyTheme();refresh();toast(e.v==='menu'?'Colours follow the day\'s food':PAL[e.v].name)},
 mode:e=>{S.theme=e.v;applyTheme();refresh()},
 newslook:()=>closeAll(()=>go('look',1)),
 member:e=>openOv('sheet',memberSheet(e.id)),
 savemember:e=>{const m={id:+e.id||Date.now(),name:$('#mn').value.trim()||'Person',age:+$('#ma').value||30,sex:$('#ms').value,wt:+$('#mw').value||65,ht:+$('#mh').value||165,act:+$('#mact').value,goal:$('#mg').value,diet:$('#md').value,allergies:$$('.mal:checked').map(x=>x.value),kcal:+$('#mk').value||0,protein:+$('#mp').value||0};
  const i=S.members.findIndex(x=>x.id==m.id);if(i>=0)S.members[i]=m;else S.members.push(m);save();closeThen(()=>{refresh();toast('Saved')})},
 delmember:e=>{S.members=S.members.filter(m=>m.id!=e.id);if(!S.members.some(m=>m.id===S.me))S.me=S.members[0].id;save();closeThen(refresh)},
 setportion:e=>{S.portion=+e.v;resize(today());refresh()},setlocal:e=>{S.localPref=+e.v;refresh()},
 kset:e=>{S[e.k]=e.v;refresh()},
 norep:e=>{S.noRepeat=Math.max(0,Math.min(14,(+S.noRepeat||0)+ +e.n));refresh()},
 tpl:e=>openOv('sheet',tplSheet(e.id)),
 savetpl:e=>{const name=$('#tn').value.trim(),ff=$('#tff').value,ft=$('#tft').value,slots=$$('#srows .srow').map(r=>({id:r.dataset.id,name:r.querySelector('.sn').value.trim()||'Meal',kind:r.querySelector('.sk').value,time:r.querySelector('.stm').value,weight:r.querySelector('.sw').value,maxRoti:+r.querySelector('.sr').value||0,fixed:findDish(r.querySelector('.sf').value)?.id||''}));
  if(!name||!slots.length)return toast('Add a name and at least one meal');const t=tplById(e.id),o={name,slots,fast:ff&&ft?[ff,ft]:undefined};if(t)Object.assign(t,o);else S.templates.push(Object.assign({id:'t'+Date.now().toString(36)},o));save();closeThen(()=>{refresh();toast('Saved')})},
 deltpl:e=>{S.templates=S.templates.filter(t=>t.id!==e.id);if(S.tpl===e.id)S.tpl=S.templates[0].id;save();closeThen(refresh)},
 asknotify:()=>{const n=NATIVE();try{n&&n.askNotify&&n.askNotify()}catch(e){}[800,2500,6000].forEach(t=>setTimeout(()=>{if(route==='remind'&&!OV.length)renderMain()},t))},
 // data
 expfile:e=>{const day=today(),f={log:['ThaliPlan-log-'+day+'.csv','text/csv',csvLog],daily:['ThaliPlan-daily-'+day+'.csv','text/csv',csvDaily],orders:['ThaliPlan-orders-'+day+'.csv','text/csv',csvOrders],backup:['ThaliPlan-backup-'+day+'.json','application/json',()=>JSON.stringify(S)]}[e.k],r=fileOut(f[0],f[1],f[2](),e.share);if(r==='ok'){if(!e.share)toast(NATIVE()?'Saved to Downloads, ThaliPlan':'Saved to your downloads')}else if(r==='api')openOv('sheet',()=>sheet('Copy the text',`<div class="pan"><p class="mut" style="margin-bottom:12px">Saving files needs Android 10 or newer. Copy this and paste it somewhere safe.</p><textarea id="ex" class="code" rows="12" readonly>${h(f[2]())}</textarea><button class="btn p w" style="margin-top:12px" data-a="excopy">Copy all</button></div>`));else toast('Could not save the file')},
 excopy:()=>copy($('#ex').value),
 importopen:()=>openOv('sheet',importSheet),
 doimport:()=>restoreFrom($('#im').value),
 reset:()=>openOv('pop',()=>pop('Delete everything?',`<p class="mut" style="margin-bottom:18px">Menus, the log, orders, your own dishes and settings all go. This can't be undone, so save a backup first if you're unsure.</p><button class="btn d big w" data-a="doreset">Delete everything</button><button class="btn w" style="margin-top:8px" data-a="close">Keep my data</button>`)),
 doreset:()=>{localStorage.removeItem(KEY);const n=NATIVE();if(n&&n.backup)try{n.backup('')}catch(e){}load();applyTheme();buildData();save();closeAll(()=>{go('home');IW=0;showIntro()})},
 tour:()=>closeAll(()=>{IW=0;showIntro()}),
 // updates
 updcheck:()=>{toast('Checking');checkUpdate(true)},
 updshow:()=>openOv('sheet',updateSheet),
 upddl:()=>{if(!updAvail())return;const n=NATIVE();if(n&&n.updStart){let r='err';try{r=n.updStart(S.upd.url,'ThaliPlan-'+S.upd.version.replace(/[^0-9.]/g,'')+'.apk')}catch(e){}if(r==='ok'){DLS={st:'run',p:0};refresh();setTimeout(dlPoll,500);return}}location.href=S.upd.url},
 updweb:()=>{if(updAvail())location.href=S.upd.url},
 updinst:()=>{try{NATIVE().updInstall()}catch(e){location.href=S.upd.url}},
 updskip:()=>{S.updSkip=S.upd.code;save();closeThen(refresh)},
 // welcome
 iskip:()=>endIntro(false),
 iback:()=>{IW=Math.max(0,IW-1);showIntro()},
 inext:()=>{const m=S.members[0];
  if(IW===1){m.name=$('#wn').value.trim()||'Me';S.city=$('#wc').value;const n=Math.min(12,Math.max(1,Math.round(+$('#wp').value||1))),diet=$('#wdi').value;while(S.members.length<n)S.members.push(Object.assign({},m,{id:Date.now()+S.members.length,name:'Person '+(S.members.length+1),allergies:[],kcal:0,protein:0}));S.members.length=n;S.onb?m.diet=diet:S.members.forEach(x=>x.diet=diet)}
  else if(IW===2)Object.assign(m,{age:+$('#ma').value||30,sex:$('#ms').value,wt:+$('#mw').value||65,ht:+$('#mh').value||165,act:+$('#mact').value,goal:$('#mg').value});
  else if(IW===4){endIntro(true);return}
  IW++;save();showIntro()},
 ichoice:e=>{S.tpl=e.v;showIntro2()},
 rhday:e=>openOv('pop',rhPop(+e.i)),
 rhset:e=>{S.rules[e.i]=Object.assign(S.rules[e.i]||{},{theme:e.v});applyTheme();refresh()},
 // autocomplete
 cpick:(e,el)=>{const box=el.closest('.combo'),inp=box.querySelector('input'),to=inp.dataset.to;
  if(wzKey[to]){A.wzadd({k:to,id:e.id});return}
  if(to==='kx'){if(!S.dislikes.includes(e.id))S.dislikes.push(e.id);refresh();return}
  inp.value=e.v;box.querySelector('.cl').innerHTML=''},
 cadd:(e,el)=>{const id='c-'+slug(e.v)+'-'+Date.now().toString(36);S.cing[id]={id,name:e.v,cat:13,k:0,p:0,c:0,f:0,price:0,fl:'',custom:1};buildData();save();A.cpick({id,v:e.v},el);toast('Added '+e.v+'. Fill in its details under Dishes and ingredients')}
};
Object.assign(A,RA);
const keepDone=ms=>Object.fromEntries(Object.entries(ms||{}).filter(([,m])=>m.st==='done'));
const showIntro2=()=>{const e=$('#intro'),y=e.scrollTop;e.innerHTML=introHTML();e.scrollTop=y};
const repal=d=>{OV.forEach(o=>{if(o.el.dataset.pal)o.el.dataset.pal=palFor(d)});if(d===today())applyTheme()};
const foodBy=e=>{if(e.id.startsWith('d-')){const d=DISH[e.id.slice(2)];if(d)return{id:e.id,name:d.name,unit:'1 serving',k:d.k,p:d.p,c:d.c,f:d.f,v:d.v}}return FOODS.find(f=>f.id===e.id)||foodHits(FQ).find(x=>x.name===e.n)};
function logFood(x,q,d,t){const e=addLog({k:'food',f:x.id,n:x.name,u:x.unit,q,K:Math.round(x.k),P:r1(x.p),C:r1(x.c),F:r1(x.f),V:r1(x.v||0),d,t:t||(d===today()?nowT():'12:00')});buzz();refresh();logged(`${x.name} logged, ${Math.round(x.k*q)} kcal`,e.i)}
const posterFile=()=>`ThaliPlan-${POSTER.name}-${POSTER.m}-${Date.now().toString(36)}.png`;
function restoreFrom(text){try{const o=JSON.parse(text);if(!o.members||!o.templates||!o.days)throw 0;localStorage.setItem(KEY,JSON.stringify(Object.assign(o,{onb:1})));const raw=load();buildData();if(raw.v!==3)migrateLog();S.seen=BUILD;applyTheme();save();REEL={i:-1,d:''};closeAll(()=>{go('home');toast('Backup restored')})}catch(e){toast('That isn\'t a ThaliPlan backup')}}

// ---------- events
document.addEventListener('click',ev=>{const el=ev.target.closest('[data-a]');if(!el)return;const f=A[el.dataset.a];if(!f)return;if(el.tagName==='A'&&el.hasAttribute('download'))return;ev.preventDefault();f(el.dataset,el)});
document.addEventListener('change',ev=>{const el=ev.target,c=el.dataset.c,v=el.type==='checkbox'?el.checked:el.value;
 if(el.dataset.f){FORM[el.dataset.f]=el.dataset.f==='kg'?+v:v;return}
 if(el.dataset.e){const x=S.log.find(x=>x.i===el.dataset.id),k=el.dataset.e;if(!x||v==='')return;x[k]=['ml','kg','h','min'].includes(k)?Math.max(0,+v||0):k==='d'&&v>today()?today():v;LIX=null;save();renderMain();return}
 if(!c)return;
 switch(c){
  case'daytpl':{const r=S.days[el.dataset.d]||(S.days[el.dataset.d]={});r.tpl=v;snap();genDay(el.dataset.d,{tpl:v});ALT={};REEL.i=-1;break}
  case'wzusual':WZ.usual=v?1:0;return;case'wzwknd':WZ.wknd=v;break;case'wzkeep':WZ.keep=v?1:0;break;case'wztpl':WZ.tpl=v;break;
  case'wzf':case'wzt':{let f=c==='wzf'?v:WZ.f,t=c==='wzt'?v:WZ.t;if(!f||!t)return;if(f<today())f=today();if(t<f)t=f;if((pd(t)-pd(f))/864e5>27){t=addD(f,27);toast('Up to four weeks at a time')}wzRange(f,t);break}
  case'grf':case'grt':{const[f,t]=gRange();S.ui.grf=c==='grf'?v:f;S.ui.grt=c==='grt'?v:t;if(S.ui.grt<S.ui.grf)S.ui.grt=S.ui.grf;break}
  case'monthBudget':S.monthBudget=Math.max(0,Math.round(+v||0));break;
  case'price':{const id=el.dataset.id;S.prices[id]=Math.max(0,+v||0);if(ING[id]?.custom)S.cing[id].price=S.prices[id];buildData();break}
  case'pantry':S.pantry=v?[...S.pantry,el.dataset.id]:S.pantry.filter(x=>x!==el.dataset.id);save();renderMain();return;
  case'rtheme':case'rtpl':{const r=S.rules[el.dataset.i]||(S.rules[el.dataset.i]={});r[c==='rtheme'?'theme':'tpl']=v;applyTheme();break}
  case'note':{const t=String(v).trim();if(t)S.notes[el.dataset.id]=t;else delete S.notes[el.dataset.id];save();return}
  case'habitname':{const x=S.habits.find(x=>x.id===el.dataset.id);if(x&&String(v).trim())x.n=String(v).trim().slice(0,40);save();return}
  case'autoport':S.portion=v?0:1;resize(today());ALT={};break;
  case'remon':S.rem.on=v;if(v&&canNotify()==='no')A.asknotify();break;
  case'rem':S.rem[el.dataset.k]=v;break;
  case'importfile':{const f=el.files&&el.files[0];if(!f)return;const r=new FileReader();r.onload=()=>restoreFrom(String(r.result));r.onerror=()=>toast('Could not read that file');r.readAsText(f);return}
  default:S[c]=v}
 refresh()});
let noteT;
document.addEventListener('input',ev=>{const el=ev.target,i=el.dataset.i;
 if(el.dataset.c==='note'){S.notes[el.dataset.id]=el.value;clearTimeout(noteT);noteT=setTimeout(save,500);return}
 if(i==='lq'){S.ui.lq=el.value;$('#llist').innerHTML=libList();lazyArt($('#llist'));return}
 if(i==='foodq'){FQ=el.value;$('#flist').innerHTML=foodList();return}
 if(i==='panq'||i==='pickq'){const q=el.value.toLowerCase();$$((i==='panq'?'#panlist':'#plist')+' [data-n]').forEach(r=>r.style.display=r.dataset.n.includes(q)?'':'none');return}
 const k=el.dataset.combo;if(!k)return;const q=el.value.trim().toLowerCase(),box=el.parentNode.querySelector('.cl'),to=el.dataset.to;if(!q){box.innerHTML='';return}
 const src=Object.values(k==='dish'?DISH:ING),m=src.filter(i=>i.name.toLowerCase().includes(q)).sort((a,b)=>a.name.toLowerCase().indexOf(q)-b.name.toLowerCase().indexOf(q)||a.name.length-b.name.length).slice(0,to==='gx'?4:6);
 box.innerHTML=m.map(i=>`<button data-a="cpick" data-id="${i.id}" data-v="${h(i.name)}">${k==='dish'?`<span style="width:36px;flex:0 0 36px">${ART.dish(i)}</span>`:ART.ing(i.id)}${h(i.name)}</button>`).join('')+(k==='ing'&&to!=='gx'&&!m.some(i=>i.name.toLowerCase()===q)?`<button class="add" data-a="cadd" data-v="${h(el.value.trim())}">${ic('plus','s')}Add “${h(el.value.trim())}” as a new ingredient</button>`:'')});
// touch and drag on a chart reads the nearest day
let CHT=null;
document.addEventListener('pointerdown',ev=>{const c=ev.target.closest('.cht');if(c){CHT=c;readChart(c,ev.clientX)}});
document.addEventListener('pointermove',ev=>{const c=CHT||(ev.pointerType==='mouse'&&ev.target.closest&&ev.target.closest('.cht'));if(c)readChart(c,ev.clientX)});
addEventListener('pointerup',()=>CHT=null);addEventListener('pointercancel',()=>CHT=null);

// ---------- render
const NAV=[['home','home','Today'],['plan','cal','Plan'],['+','plus','Log'],['track','dabba','Track'],['gro','basket','Grocery']];
const VIEWS={home:vHome,plan:vPlan,track:vTrack,gro:vShop,you:vYou};
const PAGES={lib:['Dishes and ingredients',vLib],house:['Household',vHouse],kitchen:['Kitchen',vKitchen],routine:['Routine',vRoutine],look:['Colours',vLook],targets:['Targets and habits',vTargets],remind:['Reminders',vRemind],data:['Your data',vData],upd:['Updates',vUpd],log:['Your log',vLog]};
function renderMain(){if(!VIEWS[route]&&!PAGES[route])route='home';const p=PAGES[route];
 $('#main').innerHTML=p?`<div class="shh" data-bar><button class="icb" data-a="back" aria-label="Back">${ic('back')}</button><h2>${p[0]}</h2></div><div class="body" style="padding-top:8px">${p[1]()}</div>`:VIEWS[route]();
 $('#nav').innerHTML=NAV.map(([k,i,l])=>k==='+'?`<a class="add" data-a="logopen" href="#log"><span>${ic(i)}</span>${l}</a>`:`<a data-a="tab" data-v="${k}" class="${k===route?'on':''}"${k===route?' aria-current="page"':''} href="#${k}"><span>${ic(i)}</span>${l}</a>`).join('');
 // a long weekday at a large system font size shrinks to fit instead of running under the button
 const ttl=$('#main .htop h1');if(ttl&&ttl.scrollWidth>ttl.clientWidth){ttl.style.transformOrigin='0 50%';ttl.style.transform='scale('+(ttl.clientWidth/ttl.scrollWidth).toFixed(3)+')';ttl.style.whiteSpace='nowrap'}
 if(route==='home')mountReel();if(route==='lib')lazyArt($('#main'));pourBowls()}

// ---------- start
function openFrom(t){const[k,a,b]=String(t||'').split(':');if(!k)return;closeAll(()=>{if(k==='meal'&&S.days[a]?.meals?.[b])openOv('pop',mealPop(a,b),{pal:palFor(a)});else if(k==='water')openOv('pop',waterPop(today()));else if(k==='weight')A.weightpop({d:today()});else if(k==='day')A.day({d:a});else if(k==='wizard')A.wizard({});else if(k==='log')A.logopen({})})}
window.onNativeOpen=()=>{const n=NATIVE();if(n&&n.opened){try{openFrom(n.opened())}catch(e){}}};
window.onNativeNight=()=>{if(S.theme==='auto'){applyTheme();refresh()}};
{const raw=load();buildData();if(raw&&raw.v!==3)migrateLog();
 document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute" aria-hidden="true">'+ART.DEFS+DABBA.DEFS+'</svg>');
 history.replaceState({r:'home',ov:0},'');route='home';applyTheme();renderMain();
 if(!S.onb)showIntro();
 else{const old=raw&&(raw.seen||0)<BUILD;S.seen=BUILD;save();if(old)setTimeout(()=>openOv('sheet',newsSheet),500)}
 if(S.autoUpd!==false&&(S.upd?.at!==today()||!S.pack))setTimeout(()=>checkUpdate(false),1500);
 setTimeout(()=>window.onNativeOpen(),400);
 // the day can roll over while the app sits in the background
 let shown=today();document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='visible')return flushBak();if(shown!==today()){shown=today();S.ui.cur=S.ui.td=shown;REEL={i:-1,d:''};applyTheme();if(!OV.length)renderMain();if(S.autoUpd!==false)checkUpdate(false)}window.onNativeOpen()});
 try{matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>window.onNativeNight())}catch(e){}}
