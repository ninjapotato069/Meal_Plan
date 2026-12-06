// ---------- actions
const findIng=n=>Object.values(ING).find(i=>i.name.toLowerCase()===String(n).trim().toLowerCase());
const findDish=n=>Object.values(DISH).find(i=>i.name.toLowerCase()===String(n).trim().toLowerCase());
const meal=(d,s)=>{const rec=S.days[d]||(S.days[d]={});rec.tpl=rec.tpl||tplOf(d).id;rec.meals=rec.meals||{};return rec.meals[s]||(rec.meals[s]={items:[]})};
const dayRange=(f,t)=>{const a=[];for(let d=f;d<=t;d=addD(d,1))a.push(d);return a};
function copy(t){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');toast('Copied')}catch(e){toast('Copy did not work on this phone')}a.remove()}
const shareText=t=>{const n=NATIVE();if(n){try{if(n.shareText(t)==='ok')return}catch(e){}}location.href='https://wa.me/?text='+encodeURIComponent(t)};
const A={
 tab:e=>closeAll(()=>go(e.v)),
 go:e=>closeAll(()=>go(e.v,1)),
 back:()=>history.back(),
 close:()=>closeOv(),
 toastAct:()=>{$('#toast').classList.remove('on');const f=TOASTFN;TOASTFN=null;f&&f()},
 view:e=>{S.ui.view=e.v;refresh()},
 nav:e=>{const n=+e.n;if(Math.abs(n)===30){const d=pd(S.ui.cur);d.setDate(1);d.setMonth(d.getMonth()+Math.sign(n));S.ui.cur=ds(d)}else S.ui.cur=addD(S.ui.cur,n);refresh();scrollTo(0,0)},
 day:e=>openFromPop('sheet',daySheet(e.d)),
 eat:e=>{const m=meal(e.d,e.s);if(!(m.items||[]).length)return;m.st=m.st==='done'?'':'done';refresh();if(m.st==='done')toast('Marked eaten')},
 swapopen:e=>{delete ALT[e.d+e.s];openFromPop('pop',swapPop(e.d,e.s))},
 usealt:e=>{const k=e.d+e.s,m=ALT[k]?.[+e.i];if(!m)return;snap();const rec=S.days[e.d]||(S.days[e.d]={tpl:tplOf(e.d).id});rec.meals=rec.meals||{};rec.meals[e.s]=JSON.parse(JSON.stringify(m));delete ALT[k];closeThen(()=>{refresh();withUndo('Meal swapped')})},
 morealt:e=>{delete ALT[e.d+e.s];refresh()},
 mealmore:e=>openOv('pop',mealMorePop(e.d,e.s)),
 lock:e=>{const m=meal(e.d,e.s);m.lock=!m.lock;closeThen(()=>{refresh();toast(m.lock?'Kept. It stays when you make a new menu':'No longer kept')})},
 skipmeal:e=>{const m=meal(e.d,e.s);m.st=m.st==='skip'?'':'skip';closeThen(refresh)},
 clearmeal:e=>{snap();const m=meal(e.d,e.s);m.items=[];delete m.note;m.st='';m.lock=false;closeThen(()=>{refresh();withUndo('Meal cleared')})},
 pick:e=>openFromPop('sheet',pickSheet(e.d,e.s)),
 addpick:e=>{const m=meal(e.d,e.s);m.items.push({d:e.id,q:1});delete m.note;m.lock=true;refresh();toast('Added '+DISH[e.id].name)},
 rmpick:e=>{const m=meal(e.d,e.s);m.items.splice(+e.i,1);refresh()},
 daysettings:e=>openOv('pop',daySettingsPop(e.d)),
 settype:e=>{const r=S.days[e.d]||(S.days[e.d]={}),was=planned(e.d)||OFF.includes(dayType(e.d));r.type=e.v;if(was||OFF.includes(e.v))genDay(e.d);ALT={};refresh()},
 settheme:e=>{const r=S.days[e.d]||(S.days[e.d]={});r.theme=e.v;if(planned(e.d)){snap();genDay(e.d);ALT={};refresh();withUndo('Menu changed for the new theme')}else refresh()},
 hc:e=>{const r=S.days[e.d]||(S.days[e.d]={});r.hc=Math.max(1,Math.min(20,headcount(e.d)+ +e.n));refresh()},
 regen:e=>{snap();genDay(e.d);ALT={};refresh();withUndo('New menu for '+WDL[wd(e.d)])},
 clear:e=>{snap();if(S.days[e.d])S.days[e.d].meals={};refresh();withUndo(WDL[wd(e.d)]+' cleared')},
 dish:e=>{S.ui.rserv=e.d?headcount(e.d):S.members.length||1;openFromPop('sheet',dishSheet(e.id))},
 rate:e=>{const v=+e.v;S.ratings[e.id]=S.ratings[e.id]===v?0:v;refresh();toast(!S.ratings[e.id]?'Rating removed':v===1?'It will come up more often':v===-1?'It will come up less often':'It won\'t be suggested again')},
 addto:e=>{S.ui.addd='';openOv('pop',addToPop(e.id))},
 adddday:e=>{S.ui.addd=e.v;refresh()},
 addhere:e=>{snap();const m=meal(e.d,e.s),role=DISH[e.id].role;if('CFKN'.includes(role)||!(m.items||[]).length)m.items=[{d:e.id,q:1}];else{const j=m.items.findIndex(x=>DISH[x.d]?.role===role);if(j>=0)m.items[j]={d:e.id,q:1};else m.items.unshift({d:e.id,q:1})}delete m.note;m.lock=true;m.st='';closeThen(()=>{refresh();withUndo('Added to '+WDL[wd(e.d)])})},
 deldish:e=>{delete S.cdish[e.id];delete S.notes[e.id];buildData();save();closeThen(refresh)},
 ingpop:e=>openOv('pop',ingPop(e.id)),
 wkexcl:e=>{const m=planWeek(),w=wkSet(m),name=ING[e.id].name;w.excl=w.excl||[];if(w.excl.includes(e.id)){w.excl=w.excl.filter(x=>x!==e.id);closeThen(()=>{refresh();toast(name+' is back on the menu this week')})}
  else{snap();w.excl.push(e.id);w.use=(w.use||[]).filter(x=>x!==e.id);const n=replaceIng(e.id,m<today()?today():m,addD(m,6));closeThen(()=>{refresh();withUndo('Skipping '+name+' this week'+(n?'. '+n+' meal'+(n>1?'s':'')+' changed':''))})}},
 wkuse:e=>{const w=wkSet(planWeek());w.use=w.use||[];w.use=w.use.includes(e.id)?w.use.filter(x=>x!==e.id):[...w.use,e.id];closeThen(()=>{refresh();toast(w.use.includes(e.id)?'It will be used up in the next menu you make':'No longer prioritised')})},
 never:e=>{const name=ING[e.id].name;if(S.dislikes.includes(e.id)){S.dislikes=S.dislikes.filter(x=>x!==e.id);closeThen(()=>{refresh();toast(name+' allowed again')})}
  else{snap();S.dislikes.push(e.id);const m=planWeek(),n=replaceIng(e.id,m<today()?today():m,addD(m,13));closeThen(()=>{refresh();withUndo(name+' won\'t be used'+(n?'. '+n+' meal'+(n>1?'s':'')+' changed':''))})}},
 unex:e=>{S.dislikes=S.dislikes.filter(x=>x!==e.id);refresh()},
 // plan your week
 wizard:e=>{wzInit(e.f,e.t,e.keep);openFromPop('sheet',wizard)},
 wzrange:e=>{wzRange(e.f,e.t);refresh()},
 wzday:e=>openOv('pop',wzDayPop(e.d)),
 wzdtype:e=>{WZ.type[e.d]=e.v;refresh()},
 wzdtheme:e=>{WZ.theme[e.d]=e.v;if(OFF.includes(WZ.type[e.d]))WZ.type[e.d]='normal';refresh()},
 wzrm:e=>{const k={wx:'excl',wu:'use',wm:'must'}[e.k];WZ[k]=WZ[k].filter(x=>x!==e.id);refresh()},
 wzadd:e=>{const k={wx:'excl',wu:'use',wm:'must'}[e.k];if(!WZ[k].includes(e.id))WZ[k].push(e.id);if(k==='excl')WZ.use=WZ.use.filter(x=>x!==e.id);refresh()},
 wzset:e=>{WZ[e.k]=e.k==='variety'?+e.v:e.v;refresh()},
 wzhc:e=>{WZ.hc=Math.max(1,Math.min(20,WZ.hc+ +e.n));refresh()},
 wzgo:()=>{const W=WZ;snap();W.days.forEach(d=>{const r=S.days[d]||(S.days[d]={});r.type=W.type[d];r.theme=W.theme[d]});
  if(W.usual)W.days.forEach(d=>{const i=wd(d);S.rules[i]=Object.assign(S.rules[i]||{},{theme:W.type[d]==='vrat'?'vrat':W.theme[d]})});
  [...new Set(W.days.map(monday))].forEach(m=>{S.weeks[m]=Object.assign(S.weeks[m]||{},{excl:[...W.excl],use:[...W.use],must:[...W.must],hc:W.hc===S.members.length?0:W.hc,tpl:W.tpl})});
  Object.assign(S,{tier:W.tier,goal:W.goal,variety:W.variety,wkndUp:W.wknd});
  const ck=cooking();setTimeout(()=>{W.days.forEach(d=>genDay(d,{keep:W.keep}));Object.assign(S.ui,{gf:W.f,gt:W.t,cur:W.f,view:'week'});delete S.ui.grf;delete S.ui.grt;S.bought={};ALT={};save();closeAll(()=>{go('plan');setTimeout(()=>{ck.remove();withUndo('Your menu is ready')},120)})},750)},
 fillweek:()=>{snap();let n=0;for(let d=today();d<=addD(monday(today()),6);d=addD(d,1))if(!planned(d)&&!OFF.includes(dayType(d))){genDay(d,{keep:1});n++}refresh();withUndo(n+' day'+(n>1?'s':'')+' filled')},
 repeat:()=>{const m=monday(S.ui.cur);let n=0;snap();for(let i=0;i<7;i++){const src=S.days[addD(m,i-7)];if(src&&src.meals&&Object.keys(src.meals).length){const c=JSON.parse(JSON.stringify(src));Object.values(c.meals).forEach(x=>delete x.st);S.days[addD(m,i)]=c;n++}}closeThen(()=>{refresh();n?withUndo('Copied '+n+' day'+(n>1?'s':'')+' from last week'):toast('Last week has no menu to copy')})},
 clearweek:()=>{const m=monday(S.ui.cur);snap();for(let i=0;i<7;i++){const r=S.days[addD(m,i)];if(r)r.meals={}}closeThen(()=>{refresh();withUndo('Week cleared')})},
 weekmore:()=>openOv('pop',weekMorePop),
 shareplan:()=>{const m=monday(S.ui.cur);closeThen(()=>shareText(planText(m,addD(m,6))))},
 poster:()=>{POSTER=null;const m=monday(S.ui.cur);openFromPop('sheet',posterSheet);setTimeout(async()=>{try{POSTER={url:await makePoster(m),m};refresh()}catch(err){toast('Could not draw the poster')}},120)},
 postershare:()=>{const n=NATIVE();if(!n||!POSTER)return;let r='err';try{r=n.shareImage(POSTER.url.split(',')[1],'ThaliPlan-'+POSTER.m+'-'+Date.now().toString(36)+'.png')}catch(e){}if(r!=='ok')toast(r==='err:api'?'Sharing images needs Android 10 or newer. Take a screenshot instead.':'Could not share the poster')},
 postersave:()=>{const n=NATIVE();if(!n||!POSTER)return;let r='err';try{r=n.saveImage(POSTER.url.split(',')[1],'ThaliPlan-'+POSTER.m+'-'+Date.now().toString(36)+'.png')}catch(e){}toast(r==='ok'?'Saved to Pictures, ThaliPlan':r==='err:api'?'Saving needs Android 10 or newer. Take a screenshot instead.':'Could not save the poster')},
 // grocery
 grsel:e=>{S.ui.grf=e.f;S.ui.grt=e.t;refresh()},
 grange:()=>openOv('pop',gRangePop),
 gitem:e=>openOv('pop',gItemPop(e.id)),
 gbuy:e=>{S.bought[e.id]=!S.bought[e.id];refresh()},
 gshare:()=>shareText(gText()),
 gcopy:()=>copy(gText()),
 gclear:()=>{S.bought={};refresh()},
 gshowhave:()=>{delete S.gHave[haveKey()];refresh()},
 ghave:e=>{const k=haveKey(),a=S.gHave[k]||[];S.gHave[k]=a.includes(e.id)?a.filter(x=>x!==e.id):[...a,e.id];closeThen(()=>{refresh();toast(S.gHave[k].includes(e.id)?'Taken off this list':'Back on the list')})},
 gpantry:e=>{S.pantry=S.pantry.includes(e.id)?S.pantry.filter(x=>x!==e.id):[...S.pantry,e.id];closeThen(()=>{refresh();toast(S.pantry.includes(e.id)?'Added to pantry staples':'Removed from pantry staples')})},
 gskip:e=>{const[f,t]=gRange(),name=ING[e.id].name;snap();[...new Set(dayRange(f,t).map(monday))].forEach(m=>{const w=wkSet(m);w.excl=[...new Set([...(w.excl||[]),e.id])];w.use=(w.use||[]).filter(x=>x!==e.id)});const n=replaceIng(e.id,f<today()?today():f,t);closeThen(()=>{refresh();withUndo('Skipping '+name+(n?'. '+n+' meal'+(n>1?'s':'')+' changed':''))})},
 gstore:e=>{location.href=e.u},
 gorder:()=>{const[f,t]=gRange(),agg=gList(f,t),ids=Object.keys(agg).filter(i=>ING[i]&&!hidden(i)&&i!=='spice'),tk=ids.filter(i=>S.bought[i]),use=tk.length?tk:ids;openOv('sheet',orderSheet({items:use.map(i=>{const n=ING[i],g=agg[i];return{n:n.name,q:n.pc?Math.ceil(g/n.pc):Math.ceil(g/50)*50,u:n.pc?'pc':'g',p:Math.round(g/1000*n.price)}})}))},
 pantry:()=>openFromPop('sheet',pantrySheet),
 // spend
 smon:e=>{const[y,m]=(S.ui.sm||today().slice(0,7)).split('-').map(Number),d=new Date(y,m-1+ +e.n,1);S.ui.sm=d.getFullYear()+'-'+pad(d.getMonth()+1);refresh()},
 setbudget:()=>openOv('pop',budgetPop),
 neworder:()=>openOv('sheet',orderSheet({})),
 editorder:e=>openOv('sheet',orderSheet(S.orders.find(o=>o.id==e.id)||{})),
 ostore:(e,el)=>{$('#op').value=e.v;el.parentNode.querySelectorAll('.opt').forEach(b=>b.classList.toggle('on',b===el))},
 addorow:()=>$('#orows').insertAdjacentHTML('beforeend',orow()),
 addirow:()=>$('#irows').insertAdjacentHTML('beforeend',irow()),
 addsrow:()=>$('#srows').insertAdjacentHTML('beforeend',srow({})),
 rmrow:(e,el)=>el.closest('.orow,.irow,.srow').remove(),
 saveorder:e=>{const items=$$('#orows .orow').map(r=>{const i=r.querySelectorAll('input,select');return{n:i[0].value.trim(),q:+i[1].value||0,u:i[2].value,p:+i[3].value||0}}).filter(i=>i.n);
  const total=+$('#ot').value||items.reduce((a,i)=>a+i.p,0);if(!total)return toast('Enter the total you paid');
  items.forEach(i=>{const n=findIng(i.n);if(n&&i.q&&i.p){const g=i.u==='kg'||i.u==='L'?i.q*1000:i.u==='pc'?i.q*(n.pc||100):i.q;if(g>0){S.prices[n.id]=Math.round(i.p/g*1000);if(n.custom)S.cing[n.id].price=S.prices[n.id]}}});
  const o={id:e.id||Date.now(),date:$('#od').value||today(),platform:$('#op').value,note:$('#on').value.trim(),total,items};S.orders=S.orders.filter(x=>x.id!=o.id);S.orders.push(o);S.ui.sm=o.date.slice(0,7);buildData();save();closeThen(()=>{refresh();toast('Order saved: '+rs(total))})},
 delorder:e=>{S.orders=S.orders.filter(o=>o.id!=e.id);save();closeThen(()=>{refresh();toast('Order deleted')})},
 // library, settings
 lib:e=>{S.ui.lib=e.v;S.ui.lq='';S.ui.lf='';refresh()},
 libf:e=>{S.ui.lf=e.v;refresh()},
 ing:e=>openOv('sheet',ingSheet(e.id)),newing:()=>openOv('sheet',ingSheet('')),newdish:()=>openOv('sheet',newDishSheet),
 saveing:e=>{const pr=+$('#ipr').value||0;if(e.id&&!ING[e.id].custom){S.prices[e.id]=pr}else{const name=$('#in').value.trim();if(!name)return toast('Give it a name');const id=e.id||'c-'+slug(name)+'-'+Date.now().toString(36);
   S.cing[id]={id,name,cat:+$('#ic').value,k:+$('#ik').value||0,p:+$('#ip').value||0,c:+$('#icb').value||0,f:+$('#if').value||0,price:pr,fl:$$('.ifl:checked').map(x=>x.value).join(''),custom:1};delete S.prices[id]}
  buildData();save();closeThen(()=>{refresh();toast('Saved')})},
 deling:e=>{delete S.cing[e.id];S.dislikes=S.dislikes.filter(x=>x!==e.id);buildData();save();closeThen(refresh)},
 savedish:()=>{const name=$('#dn').value.trim(),slots=$$('.dsl:checked').map(x=>x.value).join(''),ing=$$('#irows .irow').map(r=>{const i=r.querySelectorAll('input'),n=findIng(i[0].value);return n&&+i[1].value>0?[n.id,+i[1].value]:null}).filter(Boolean);
  if(!name||!slots||!ing.length)return toast('Add a name, when it\'s eaten and at least one ingredient');const id='c-'+slug(name)+'-'+Date.now().toString(36);
  const steps=$('#dst').value.split('\n').map(x=>x.trim()).filter(Boolean),time=Math.max(0,Math.round(+$('#dtm').value||0));
  S.cdish[id]={id,name,slots,role:$('#dr').value,tags:$$('.dtg:checked').map(x=>x.value),z:[],ing};if(steps.length)S.cdish[id].steps=steps;if(time)S.cdish[id].time=time;buildData();save();closeThen(()=>{refresh();toast(name+' added. It can now come up in menus')})},
 member:e=>openOv('sheet',memberSheet(e.id)),
 savemember:e=>{const m={id:+e.id||Date.now(),name:$('#mn').value.trim()||'Person',age:+$('#ma').value||30,sex:$('#ms').value,wt:+$('#mw').value||65,ht:+$('#mh').value||165,act:+$('#mact').value,goal:$('#mg').value,diet:$('#md').value,allergies:$$('.mal:checked').map(x=>x.value),kcal:+$('#mk').value||0,protein:+$('#mp').value||0};
  const i=S.members.findIndex(x=>x.id==m.id);if(i>=0)S.members[i]=m;else S.members.push(m);save();closeThen(()=>{refresh();toast('Saved')})},
 delmember:e=>{S.members=S.members.filter(m=>m.id!=e.id);save();closeThen(refresh)},
 setnum:e=>{S[e.k]=+e.v;refresh()},
 kset:e=>{S[e.k]=e.v;refresh()},
 norep:e=>{S.noRepeat=Math.max(0,Math.min(14,(+S.noRepeat||0)+ +e.n));refresh()},
 tpl:e=>openOv('sheet',tplSheet(e.id)),
 savetpl:e=>{const name=$('#tn').value.trim(),ff=$('#tff').value,ft=$('#tft').value,slots=$$('#srows .srow').map(r=>({id:r.dataset.id,name:r.querySelector('.sn').value.trim()||'Meal',kind:r.querySelector('.sk').value,time:r.querySelector('.stm').value,weight:r.querySelector('.sw').value,maxRoti:+r.querySelector('.sr').value||0,fixed:findDish(r.querySelector('.sf').value)?.id||''}));
  if(!name||!slots.length)return toast('Add a name and at least one meal');const t=tplById(e.id),o={name,slots,fast:ff&&ft?[ff,ft]:undefined};if(t)Object.assign(t,o);else S.templates.push(Object.assign({id:'t'+Date.now().toString(36)},o));save();closeThen(()=>{refresh();toast('Saved')})},
 deltpl:e=>{S.templates=S.templates.filter(t=>t.id!==e.id);if(S.tpl===e.id)S.tpl=S.templates[0].id;save();closeThen(refresh)},
 export:()=>openOv('sheet',()=>sheet('Export data',`<div class="card"><div class="mut">Copy this text and keep it somewhere safe, like your email or WhatsApp to yourself.</div><textarea id="ex" rows="12" style="margin-top:10px" readonly>${h(JSON.stringify(S))}</textarea><button class="btn p w" style="margin-top:10px" data-a="excopy">${ic('copy')}Copy all</button></div>`)),
 excopy:()=>copy($('#ex').value),
 import:()=>openOv('sheet',()=>sheet('Import data',`<div class="card"><div class="mut">Paste a previous export. This replaces everything in the app.</div><textarea id="im" rows="12" style="margin-top:10px"></textarea><button class="btn y w" style="margin-top:10px" data-a="doimport">Replace my data</button></div>`)),
 doimport:()=>{try{const o=JSON.parse($('#im').value);if(!o.members||!o.templates)throw 0;localStorage.setItem('thali.v1',JSON.stringify(Object.assign(o,{onb:1})));load();applyTheme();buildData();save();closeAll(()=>{go('home');toast('Imported')})}catch(e){toast('That text is not a ThaliPlan export')}},
 reset:()=>openOv('pop',()=>pop('Reset the app?',`<p class="mut" style="margin-bottom:14px">This deletes all menus, orders, your own dishes and settings. It can't be undone, so export first if unsure.</p><button class="btn y w" data-a="doreset">Delete everything</button>`)),
 doreset:()=>{localStorage.removeItem('thali.v1');load();applyTheme();buildData();save();closeAll(()=>{go('home');IW=0;showIntro()})},
 tour:()=>closeAll(()=>{IW=0;showIntro()}),
 addweight:()=>{const w=+$('#wv').value;if(!(w>20&&w<300))return toast('Enter your weight in kg');S.weights=S.weights.filter(x=>x.d!==today());S.weights.push({d:today(),w});refresh();toast('Weight saved')},
 // updates
 updcheck:()=>{toast('Checking…');checkUpdate(true)},
 updshow:()=>openOv('sheet',updateSheet),
 upddl:()=>{if(updAvail())location.href=S.upd.url},
 updskip:()=>{S.updSkip=S.upd.code;save();closeThen(refresh)},
 // welcome
 iskip:()=>endIntro(false),
 iback:()=>{IW=Math.max(0,IW-1);showIntro()},
 inext:()=>{const m=S.members[0];
  if(IW===1){m.name=$('#wn').value.trim()||'Me';S.city=$('#wc').value;const n=Math.min(12,Math.max(1,+$('#wp').value||1)),diet=$('#wdi').value;while(S.members.length<n)S.members.push(Object.assign({},m,{id:Date.now()+S.members.length,name:'Person '+(S.members.length+1),allergies:[],kcal:0,protein:0}));S.members.length=n;S.members.forEach(x=>x.diet=diet)}
  else if(IW===2)Object.assign(m,{age:+$('#ma').value||30,sex:$('#ms').value,wt:+$('#mw').value||65,ht:+$('#mh').value||165,act:+$('#mact').value,goal:$('#mg').value});
  else if(IW===4){endIntro(true);return}
  IW++;save();showIntro()},
 ichoice:e=>{S.tpl=e.v;showIntro()},
 rhday:e=>openOv('pop',rhPop(+e.i)),
 rhset:e=>{S.rules[e.i]=Object.assign(S.rules[e.i]||{},{theme:e.v});refresh()},
 // autocomplete
 cpick:(e,el)=>{const box=el.closest('.combo'),inp=box.querySelector('input'),to=inp.dataset.to;
  if(to==='wx'||to==='wu'||to==='wm'){A.wzadd({k:to,id:e.id});return}
  if(to==='kx'){if(!S.dislikes.includes(e.id))S.dislikes.push(e.id);refresh();return}
  inp.value=e.v;box.querySelector('.cl').innerHTML=''},
 cadd:(e,el)=>{const id='c-'+slug(e.v)+'-'+Date.now().toString(36);S.cing[id]={id,name:e.v,cat:13,k:0,p:0,c:0,f:0,price:0,fl:'',custom:1};buildData();save();A.cpick({id,v:e.v},el);toast('Added '+e.v+'. Fill in its details under Dishes and ingredients')}
};
Object.assign(A,RA);

// ---------- events
document.addEventListener('click',ev=>{const el=ev.target.closest('[data-a]');if(!el)return;const f=A[el.dataset.a];if(!f)return;if(el.tagName==='A'&&el.hasAttribute('download'))return;ev.preventDefault();f(el.dataset,el)});
document.addEventListener('change',ev=>{const el=ev.target,c=el.dataset.c;if(!c)return;const v=el.type==='checkbox'?el.checked:el.value;
 switch(c){
  case'daytpl':{const r=S.days[el.dataset.d]||(S.days[el.dataset.d]={});r.tpl=v;snap();genDay(el.dataset.d,{tpl:v});ALT={};break}
  case'wzusual':WZ.usual=v?1:0;break;case'wzwknd':WZ.wknd=v;break;case'wzkeep':WZ.keep=v?1:0;break;case'wztpl':WZ.tpl=v;break;
  case'wzf':case'wzt':{let f=c==='wzf'?v:WZ.f,t=c==='wzt'?v:WZ.t;if(!f||!t)return;if(f<today())f=today();if(t<f)t=f;if((pd(t)-pd(f))/864e5>27){t=addD(f,27);toast('Up to four weeks at a time')}wzRange(f,t);break}
  case'grf':case'grt':{const[f,t]=gRange();S.ui.grf=c==='grf'?v:f;S.ui.grt=c==='grt'?v:t;if(S.ui.grt<S.ui.grf)S.ui.grt=S.ui.grf;break}
  case'monthBudget':S.monthBudget=Math.max(0,Math.round(+v||0));break;
  case'price':{const id=el.dataset.id;S.prices[id]=Math.max(0,+v||0);if(ING[id]?.custom)S.cing[id].price=S.prices[id];buildData();break}
  case'pantry':S.pantry=v?[...S.pantry,el.dataset.id]:S.pantry.filter(x=>x!==el.dataset.id);save();renderMain();return;
  case'rtheme':case'rtpl':{const r=S.rules[el.dataset.i]||(S.rules[el.dataset.i]={});r[c==='rtheme'?'theme':'tpl']=v;break}
  case'theme':S.theme=v;applyTheme();break;
  case'note':{const t=String(v).trim();if(t)S.notes[el.dataset.id]=t;else delete S.notes[el.dataset.id];save();return}
  default:S[c]=v}
 refresh()});
let noteT;
document.addEventListener('input',ev=>{const el=ev.target,i=el.dataset.i;
 if(el.dataset.c==='note'){S.notes[el.dataset.id]=el.value;clearTimeout(noteT);noteT=setTimeout(save,500);return}
 if(i==='lq'){S.ui.lq=el.value;$('#llist').innerHTML=libList();return}
 if(i==='panq'||i==='pickq'){const q=el.value.toLowerCase();$$((i==='panq'?'#panlist':'#plist')+' [data-n]').forEach(r=>r.style.display=r.dataset.n.includes(q)?'':'none');return}
 const k=el.dataset.combo;if(!k)return;const q=el.value.trim().toLowerCase(),box=el.parentNode.querySelector('.cl'),to=el.dataset.to;if(!q){box.innerHTML='';return}
 const src=Object.values(k==='dish'?DISH:ING),m=src.filter(i=>i.name.toLowerCase().includes(q)).sort((a,b)=>a.name.toLowerCase().indexOf(q)-b.name.toLowerCase().indexOf(q)||a.name.length-b.name.length).slice(0,7);
 box.innerHTML=m.map(i=>`<button data-a="cpick" data-id="${i.id}" data-v="${h(i.name)}">${k==='dish'?`<span style="width:30px;flex:0 0 30px">${ART.dish(i)}</span>`:ART.ing(i.id)}${h(i.name)}</button>`).join('')+(k==='ing'&&!m.some(i=>i.name.toLowerCase()===q)?`<button class="add" data-a="cadd" data-v="${h(el.value.trim())}">${ic('plus','s')}Add “${h(el.value.trim())}” as a new ingredient</button>`:'')});

// ---------- start
load();applyTheme();buildData();
document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute" aria-hidden="true">'+ART.DEFS+'</svg>');
history.replaceState({r:'home',ov:0},'');route='home';renderMain();
if(!S.onb)showIntro();
if(S.autoUpd!==false&&S.upd?.at!==today())setTimeout(()=>checkUpdate(false),1500);
try{matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>{if(S.theme==='auto')applyTheme()})}catch(e){}
