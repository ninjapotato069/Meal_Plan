// ---------- v1.1: icons, theme, home, more, pantry, insights, share, welcome flow
const ICONS={home:'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',basket:'M4 9h16l-1.5 11h-13zM8 9l4-6 4 6',rupee:'M7 4h10M7 8h10M7 4h3a4 4 0 0 1 0 8H7l8 8',more:'M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z',
 refresh:'M20 11a8 8 0 0 0-14.5-4M4 4v4h4M4 13a8 8 0 0 0 14.5 4M20 20v-4h-4',lock:'M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3',check:'M5 12.5l4.5 4.5L19 7.5',edit:'M4 20h4L19 9l-4-4L4 16zM14 6l4 4',x:'M6 6l12 12M18 6L6 18',back:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',
 spark:'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z',book:'M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h10',jar:'M7 4h10v3H7zM6 7h12v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2zM6 12h12',chart:'M4 20V10M10 20V4M16 20v-7M21 20H3',share:'M12 15V4M8 8l4-4 4 4M5 13v6h14v-6',
 gear:'M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4',sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5',pot:'M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 6c0-1.5 1.5-1.5 1.5-3M14 6c0-1.5 1.5-1.5 1.5-3'};
const ic=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[n]}"/></svg>`;
function applyTheme(){const t=S.theme==='auto'?(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'):S.theme;document.documentElement.dataset.theme=t}
const TORDER=['tight','standard','premium','exq'];
const tierFor=d=>S.wkndUp&&wd(d)>=5?TORDER[Math.min(3,TORDER.indexOf(S.tier)+1)]:S.tier;

// prep reminders derived from the next day's ingredients
const PREP=[[['rajma','chole','kalachana','lobia'],'Soak overnight'],[['moongw'],'Soak or sprout'],[['sabudana'],'Soak for 4–5 hours'],[['chickenb','chickenc','mutton'],'Thaw and marinate'],[['fish','prawn','salmon'],'Buy fresh or thaw, then marinate'],[['idlibatter'],'Keep batter ready']];
function prep(d){const out=new Map();for(const m of Object.values(S.days[d]?.meals||{}))for(const x of m.items||[]){const q=DISH[x.d];if(q)for(const[i]of q.ing)for(const[ids,t]of PREP)if(ids.includes(i))out.set(i,[t,ING[i].name+' for '+q.name])}return[...out.values()]}
function planText(f,t){let o='Meal plan '+fmtD(f)+' – '+fmtD(t)+'\n';for(let d=f;d<=t;d=addD(d,1)){const ty=dayType(d),r=S.days[d]||{};o+='\n'+fmtD(d)+(ty!=='normal'?' ('+TYPES.find(x=>x[0]===ty)[1]+')':'')+'\n';
 if(['cheat','out','fast','skip'].includes(ty)||!r.meals){o+='  nothing planned\n';continue}tplOf(d).slots.forEach(s=>o+='  '+s.name+': '+mealText(r.meals[s.id])+'\n')}return o}

// ---------- home
function thali(d){const rec=S.days[d]||{},sl=tplOf(d).slots,n=sl.length,t=tot(rec.meals),nx=sl.findIndex(s=>{const m=rec.meals?.[s.id];return m&&(m.items||[]).length&&!m.st});
 const R=n>4?62:58,r=n>5?17:n>4?19:22;
 return`<svg class="thali" viewBox="0 0 220 220" role="img" aria-label="Today's meals. Tap a bowl to mark it eaten."><circle class="pl" cx="110" cy="110" r="106"/><circle class="rim" cx="110" cy="110" r="95"/>${sl.map((s,i)=>{const a=-Math.PI/2+i*2*Math.PI/n,x=(110+R*Math.cos(a)).toFixed(1),y=(110+R*Math.sin(a)).toFixed(1),st=rec.meals?.[s.id]?.st||'';
 return`<g data-a="st" data-d="${d}" data-s="${s.id}"><circle class="k ${st}${i===nx?' next':''}" cx="${x}" cy="${y}" r="${r}"/><text class="kl ${st}" x="${x}" y="${+y+4}">${({breakfast:'Bfast',fruit:'Fruit',lunch:'Lunch',snack:'Snack',shake:'Shake',dinner:'Dinner'})[s.kind]}</text></g>`}).join('')}
 <text x="110" y="113" font-size="${n>1?22:26}">${Math.round(t.ek||t.k)}</text><text class="kl" x="110" y="127">${t.ek?'kcal eaten':'kcal planned'}</text></svg>`}
function vHome(){const d=today(),tm=addD(d,1),type=dayType(d),rec=S.days[d]||{},tpl=tplOf(d),T=hhT(),t=tot(rec.meals),off=['cheat','out','fast','skip'].includes(type);
 const mk=d.slice(0,7),spent=S.orders.filter(o=>o.date.startsWith(mk)).reduce((a,o)=>a+ +o.total,0),dim=new Date(+d.slice(0,4),+d.slice(5,7),0).getDate(),bud=S.weeklyBudget>0?S.weeklyBudget*dim/7:0;
 const pr=planned(tm)?prep(tm):[],m=monday(d),wk=[...Array(7)].map((_,i)=>addD(m,i)),mo=pd(d).getMonth()+1,z=zone();
 const seas=Object.values(ING).filter(i=>i.se.length&&i.se.includes(mo)&&(!i.z.length||i.z.includes(z)));
 let top;
 if(off)top=`<div class="card empty"><h3>${TYPES.find(x=>x[0]===type)[1]} today</h3><div class="mut">Nothing is planned. Change the day type if plans changed.</div><button class="sm" style="margin-top:10px" data-a="day" data-d="${d}">Open today</button></div>`;
 else if(!planned(d)&&!Object.values(rec.meals||{}).some(x=>x.note))top=`<div class="card empty"><h3>No meals planned for today</h3><div class="mut">Generate a plan and today fills in along with the rest of the week.</div><button class="p" style="margin-top:12px" data-a="gen">${ic('spark')} Generate plan</button></div>`;
 else top=`<div class="card"><div class="row"><h3 class="sp" style="margin:0">Today's thali</h3>${type==='vrat'?'<span class="chip w">Vrat</span>':''}<button class="sm" data-a="day" data-d="${d}">Open day</button></div>${thali(d)}
 <div class="mut" style="text-align:center;margin-bottom:8px">Tap a bowl when you've eaten it. Target ${Math.round(T.k)} kcal, ${Math.round(t.p)} of ${Math.round(T.p)} g protein planned.</div>
 ${tpl.slots.map(s=>{const x=rec.meals?.[s.id];return`<div class="ml ${x?.st||''}"><span class="sl">${h(s.name)}${s.time?'<br>'+h(s.time):''}</span><span>${h(mealText(x))}</span></div>`}).join('')}</div>`;
 const ub=updAvail()&&S.updSkip!==S.upd.code?`<div class="card" style="border-color:var(--haldi);background:var(--haldi2)"><div class="row"><div class="sp"><b>Version ${h(S.upd.version)} is available</b><div class="mut">You have ${VERSION}.</div></div><button class="o sm" data-a="updshow">Update</button></div></div>`:'';
 return ub+top+`<div class="qa"><button data-a="gen">${ic('spark')}Generate plan</button><button data-a="tab" data-v="gro">${ic('basket')}Grocery list</button><button data-a="neworder">${ic('rupee')}Log an order</button></div>
 ${pr.length?`<div class="card"><h3>Prep tonight for ${WD[wd(tm)]}</h3>${pr.map(([a,b])=>`<div class="li"><div class="ico">${ic('pot')}</div><div class="n">${h(a)}<div class="mut">${h(b)}</div></div></div>`).join('')}</div>`:''}
 <div class="card"><div class="row" style="margin-bottom:8px"><h3 class="sp" style="margin:0">This week</h3><button class="sm" data-a="tab" data-v="cal">Full plan</button></div><div class="wk">${wk.map(x=>`<div class="${x===d?'td ':''}${planned(x)?'pl ':''}" data-a="day" data-d="${x}">${WD[wd(x)]}<b>${pd(x).getDate()}</b></div>`).join('')}</div></div>
 <div class="card"><div class="row"><div class="sp"><h3 style="margin:0">Groceries in ${MON[mo-1]}</h3><div class="mut">${bud?(spent>bud?'Over budget by '+rs(spent-bud):rs(bud-spent)+' left of '+rs(bud)):'Set a weekly budget in Settings to track against it'}</div></div><span class="big">${rs(spent)}</span></div>${bud?`<div class="bar" style="margin-top:10px"><b class="${spent>bud?'o':''}" style="width:${Math.min(100,spent/bud*100)}%"></b></div>`:''}</div>
 <div class="card"><h3>In season in ${h(S.city)}</h3><div class="chips">${seas.map(i=>`<span class="chip">${h(i.name)}</span>`).join('')||'<span class="mut">Nothing seasonal flagged this month.</span>'}</div></div>`}

// ---------- more
function vMore(){const row=(a,v,i,t,sub)=>`<div class="li" data-a="${a}" data-v="${v}"><div class="ico">${ic(i)}</div><div class="n">${t}<div class="mut">${sub}</div></div>${ic('next','s')}</div>`;
 return`<div class="card">${row('go','lib','book','Dishes and ingredients',Object.values(DISH).filter(d=>d.role!=='F').length+' dishes, '+Object.keys(ING).length+' ingredients, add your own')}
 ${row('pantry','','jar','Pantry staples',S.pantry.length+' item(s) you always have, left off grocery lists')}
 ${row('insights','','chart','Insights','Calories, protein, meals eaten and weight')}
 ${row('shareplan','','share','Share this week\'s plan','Send the menu on WhatsApp or copy it')}
 ${row('updcheck','','refresh','Check for updates',updAvail()?'Version '+h(S.upd.version)+' is available':'Version '+VERSION+(S.upd?.at?', last checked '+fmtD(S.upd.at):''))}
 ${row('go','set','gear','Settings','City, budget, household, weekly rhythm, meal setups, backup')}</div>
 <div class="card"><div class="row"><div class="ico" style="width:38px;height:38px;border-radius:12px;background:var(--leaf2);color:var(--leaf);display:flex;align-items:center;justify-content:center">${ic('sun')}</div><span class="sp">Appearance</span><select style="width:auto" data-c="theme">${opts([['auto','Match phone'],['light','Light'],['dark','Dark']],S.theme)}</select></div></div>
 <div class="card"><h3>About</h3><div class="mut">ThaliPlan ${VERSION}. Works offline; everything is stored on this phone. Only the update check uses the internet. Calorie, protein and price figures are estimates, not medical or dietetic advice.</div><label class="ck" style="margin-top:10px"><input type="checkbox" data-c="autoUpd"${S.autoUpd!==false?' checked':''}> Check for updates once a day (needs internet)</label><button class="sm" style="margin-top:6px" data-a="tour">See the welcome screens again</button></div>`}
function pantrySheet(){return sheet('Pantry staples',`<div class="mut" style="margin:0 4px 8px">Tick what your kitchen always has. Ticked items are left off grocery lists and cost estimates.</div><input placeholder="Search ingredients…" data-i="panq">
 <div class="card" id="panlist" style="margin-top:8px">${Object.values(ING).sort((a,b)=>S.pantry.includes(b.id)-S.pantry.includes(a.id)||a.cat-b.cat||a.name.localeCompare(b.name)).map(i=>`<label class="li ck" style="margin:0" data-n="${h(i.name.toLowerCase())}"><input type="checkbox" data-c="pantry" data-id="${i.id}"${S.pantry.includes(i.id)?' checked':''}><span class="n">${h(i.name)}<span class="mut"> ${CATS[i.cat]}</span></span></label>`).join('')}</div>`)}
function insightsSheet(){const T=hhT(),t=today(),days=[...Array(14)].map((_,i)=>addD(t,i-13)),data=days.map(d=>tot(S.days[d]?.meals)),mx=Math.max(T.k*1.15,...data.map(x=>x.k));
 let meals=0,done=0,kp=0,pp=0,n=0,cheat=0;days.forEach((d,i)=>{if(dayType(d)==='cheat')cheat++;if(data[i].k){kp+=data[i].k;pp+=data[i].p;n++}Object.values(S.days[d]?.meals||{}).forEach(m=>{if((m.items||[]).length&&d<=t){meals++;if(m.st==='done')done++}})});
 const H=120,bw=16,gap=6,W=14*(bw+gap),y=v=>H-v/mx*H,ws=[...S.weights].sort((a,b)=>a.d.localeCompare(b.d)),last=ws[ws.length-1];
 let wl='';if(ws.length>1){const lo=Math.min(...ws.map(w=>w.w)),hi=Math.max(...ws.map(w=>w.w)),sp=hi-lo||1;wl=`<svg viewBox="0 0 300 70" style="width:100%;margin-top:8px"><polyline fill="none" stroke="var(--leaf)" stroke-width="2.5" stroke-linejoin="round" points="${ws.map((w,i)=>(6+i*288/(ws.length-1)).toFixed(1)+','+(62-(w.w-lo)/sp*54).toFixed(1)).join(' ')}"/></svg>`}
 return sheet('Insights',`<div class="card"><h3>Calories, last 14 days</h3><svg viewBox="0 0 ${W} ${H+18}" style="width:100%">${days.map((d,i)=>{const x=i*(bw+gap),v=data[i];return`<rect x="${x}" y="${y(v.k)}" width="${bw}" height="${v.k/mx*H}" rx="3" fill="var(--steel2)"/><rect x="${x}" y="${y(v.ek)}" width="${bw}" height="${v.ek/mx*H}" rx="3" fill="var(--leaf)"/><text x="${x+bw/2}" y="${H+13}" font-size="9" text-anchor="middle" fill="var(--mut)">${pd(d).getDate()}</text>`}).join('')}<line x1="0" x2="${W}" y1="${y(T.k)}" y2="${y(T.k)}" stroke="var(--haldi)" stroke-width="2" stroke-dasharray="5 4"/></svg>
 <div class="chips"><span class="chip n">Planned</span><span class="chip">Eaten</span><span class="chip w">Target ${Math.round(T.k)} kcal</span></div></div>
 <div class="card"><div class="g2"><div><div class="big">${n?Math.round(kp/n):'–'}</div><div class="mut">avg kcal planned per day</div></div><div><div class="big">${n?Math.round(pp/n):'–'} g</div><div class="mut">avg protein, target ${Math.round(T.p)} g</div></div><div style="margin-top:10px"><div class="big">${meals?Math.round(done/meals*100)+'%':'–'}</div><div class="mut">planned meals marked eaten</div></div><div style="margin-top:10px"><div class="big">${cheat}</div><div class="mut">cheat day(s) in 14 days</div></div></div></div>
 <div class="card"><h3>Weight</h3>${last?`<div><span class="big">${last.w} kg</span> <span class="mut">on ${fmtD(last.d)}${ws.length>1?', '+((last.w-ws[0].w)>0?'+':'')+(last.w-ws[0].w).toFixed(1)+' kg since '+fmtD(ws[0].d):''}</span></div>`:'<div class="mut">Log your weight now and then to see the trend next to your plan.</div>'}${wl}
 <div class="row" style="margin-top:10px"><input type="number" step="0.1" id="wv" placeholder="Today's weight (kg)" class="sp" style="width:auto"><button class="p" data-a="addweight">Save</button></div></div>`)}
function shareSheet(){const m=monday(S.ui.cur);return sheet('Share plan',`<div class="card"><textarea id="ex" rows="16" readonly>${h(planText(m,addD(m,6)))}</textarea><div class="row" style="margin-top:10px"><button class="p sp" data-a="washare">Send on WhatsApp</button><button class="sp" data-a="excopy">Copy</button></div></div>`)}

// ---------- in-app update check (reads release/version.json from the GitHub repo)
const UPDATE_URL='https://raw.githubusercontent.com/ninjapotato069/Meal_Plan/main/release/version.json';
const UPDATE_OK=/^https:\/\/(github\.com|raw\.githubusercontent\.com)\/ninjapotato069\/Meal_Plan\//i;
const updAvail=()=>S.upd&&+S.upd.code>BUILD&&UPDATE_OK.test(S.upd.url||'');
async function checkUpdate(manual){try{const r=await fetch(UPDATE_URL+'?t='+Date.now(),{cache:'no-store'});if(!r.ok)throw 0;const j=await r.json();
  S.upd={at:today(),code:+j.code||0,version:String(j.version||''),url:String(j.url||''),notes:Array.isArray(j.notes)?j.notes.slice(0,8).map(String):[]};save();
  if(updAvail()){if(manual)openSheet(updateSheet);else if(!sheetFn)renderTab()}else if(manual){toast('You have the latest version');renderTab()}}
 catch(e){if(manual)toast('Could not check. Are you online?')}}
function updateSheet(){const u=S.upd||{};return sheet('Update available',`<div class="card"><div><span class="big">Version ${h(u.version)}</span></div><div class="mut">You have ${VERSION}.</div>
 ${u.notes.length?`<div style="margin-top:10px">${u.notes.map(n=>`<div class="ml"><span>${ic('check','s')}</span><span>${h(n)}</span></div>`).join('')}</div>`:''}
 <button class="p w" style="margin-top:14px;min-height:48px" data-a="upddl">Download update</button><button class="w" style="margin-top:8px" data-a="updskip">Skip this version</button></div>
 <div class="card"><h3>How to install</h3><div class="ml"><span class="sl" style="flex-basis:20px">1</span><span>Your browser opens and downloads the APK file.</span></div><div class="ml"><span class="sl" style="flex-basis:20px">2</span><span>Open the downloaded file and tap Update. Allow installs from your browser if Android asks.</span></div><div class="ml"><span class="sl" style="flex-basis:20px">3</span><span>Your plans, orders and settings stay as they are.</span></div></div>`)}

// ---------- welcome flow
let W=0;
const PLATE=`<svg class="plate" viewBox="0 0 220 220" aria-hidden="true"><circle cx="110" cy="110" r="106" fill="#dfe5e7" stroke="#c3ccd0"/><circle cx="110" cy="110" r="95" fill="#f4f6f7" stroke="#d5dcde"/><circle cx="110" cy="52" r="24" fill="#f2b705" stroke="#c3ccd0" stroke-width="5"/><circle cx="163" cy="88" r="22" fill="#0f6b4a" stroke="#c3ccd0" stroke-width="5"/><circle cx="57" cy="88" r="22" fill="#fff" stroke="#c3ccd0" stroke-width="5"/><circle cx="150" cy="150" r="21" fill="#b4235a" stroke="#c3ccd0" stroke-width="5"/><circle cx="96" cy="142" r="38" fill="#e9cf9c"/><circle cx="84" cy="132" r="4" fill="#c9a66b"/><circle cx="106" cy="150" r="5" fill="#c9a66b"/><circle cx="98" cy="124" r="3" fill="#c9a66b"/><circle cx="82" cy="154" r="3" fill="#c9a66b"/></svg>`;
function introHTML(){const m=S.members[0],dots=`<div class="row"><button class="back" data-a="iback" aria-label="Back">${ic('back')}</button><div class="dots sp" style="margin:0">${[1,2,3,4].map(i=>`<i class="${i<=W?'on':''}"></i>`).join('')}</div></div>`;
 if(W===0)return`<div class="in"><div class="hero">${PLATE}<h1>Sunday meal planning, done in a minute.</h1><p>Tell ThaliPlan your city, your people and your routine. It writes the week's menu, the grocery list and keeps the spend log.</p>
 <ul class="pts"><li>${ic('check')}<span>Menus built from what is local and in season where you live</span></li><li>${ic('check')}<span>Vrat days, cheat days and fasting windows are part of the plan</span></li><li>${ic('check')}<span>Calories, protein and grocery cost for every day</span></li></ul></div>
 <button class="p w" style="margin-top:20px;min-height:50px;font-size:16px" data-a="inext">Set up my kitchen</button><button class="w" style="border:0;background:none;color:var(--mut);margin-top:4px" data-a="iskip">Skip and use the defaults</button></div>`;
 const foot=l=>`<div class="sp"></div><button class="p w" style="margin-top:20px;min-height:50px;font-size:16px" data-a="inext">${l}</button>`;
 if(W===1)return`<div class="in">${dots}<h2 style="margin-top:14px">Your kitchen</h2><p>Sets which ingredients, fish and seasons the planner draws from.</p>
 <label>Your name</label><input id="wn" value="${h(m.name==='Me'?'':m.name)}" placeholder="Optional"><label>City</label><select id="wc">${opts(Object.keys(CITIES),S.city)}</select>
 <div class="g2"><div><label>People eating at home</label><input type="number" id="wp" min="1" max="12" value="${S.members.length}"></div><div><label>Household diet</label><select id="wdi">${opts(DIETS,m.diet)}</select></div></div>${foot('Next')}</div>`;
 if(W===2)return`<div class="in">${dots}<h2 style="margin-top:14px">About you</h2><p>Used only to estimate your daily calorie and protein targets.</p>
 <div class="g2"><div><label>Age</label><input type="number" id="ma" value="${m.age}"></div><div><label>Sex</label><select id="ms">${opts([['M','Male'],['F','Female']],m.sex)}</select></div><div><label>Weight (kg)</label><input type="number" id="mw" value="${m.wt}"></div><div><label>Height (cm)</label><input type="number" id="mh" value="${m.ht}"></div></div>
 <label>Activity</label><select id="mact">${opts([[1.2,'Mostly sitting'],[1.375,'Light (1–3 workouts a week)'],[1.55,'Moderate (3–5 workouts a week)'],[1.725,'Very active (6–7 workouts a week)']],m.act)}</select>
 <label>Goal</label><select id="mg">${opts([['lose','Lose fat'],['maintain','Maintain'],['gain','Gain']],m.goal)}</select>${foot('Next')}</div>`;
 if(W===3)return`<div class="in">${dots}<h2 style="margin-top:14px">How you eat</h2><p>Pick the closest routine. You can edit timings and slots later.</p>
 ${S.templates.map(t=>`<label class="opt"><input type="radio" name="wtpl" value="${t.id}"${t.id===S.tpl?' checked':''}><span><b>${h(t.name)}</b><br><span class="mut">${t.slots.map(s=>h(s.name)+(s.time?' '+s.time:'')).join(', ')}</span></span></label>`).join('')}
 <div class="g2"><div><label>Food style</label><select id="wg">${opts(GOALS,S.goal)}</select></div><div><label>Budget</label><select id="wt">${opts(TIERS,S.tier)}</select></div></div>${foot('Next')}</div>`;
 return`<div class="in">${dots}<h2 style="margin-top:14px">Your weekly rhythm</h2><p>Give days a theme if you follow one. Leave the rest open.</p>
 ${WD.map((w,i)=>`<div class="row" style="margin-top:8px"><b style="flex:0 0 40px">${w}</b><select class="sp" style="width:auto" data-c="rtheme" data-i="${i}">${opts(THEMES,S.rules[i]?.theme||'')}</select></div>`).join('')}
 <label class="ck" style="margin-top:14px"><input type="checkbox" data-c="nvThemeOnly"${S.nvThemeOnly?' checked':''}> Non-veg only on chicken, seafood and mutton days</label>
 <label class="ck"><input type="checkbox" data-c="vratSkipLunch"${S.vratSkipLunch?' checked':''}> Skip lunch on vrat days</label>${foot('Build my first week')}</div>`}
function showIntro(){const e=$('#intro');e.classList.add('on');e.innerHTML=introHTML();e.scrollTop=0}
function endIntro(gen){S.onb=1;if(gen){const t=today(),f=wd(t)>=5?addD(monday(t),7):t,to=addD(monday(f),6);for(let d=f;d<=to;d=addD(d,1))genDay(d);S.ui.gf=f;S.ui.gt=to}
 save();W=0;$('#intro').classList.remove('on');$('#intro').innerHTML='';location.replace('#home');renderTab();if(gen)toast('Your first week is planned')}
Object.assign(A,{
 go:e=>{location.hash=e.v;window.scrollTo(0,0)},
 hback:()=>{if(history.length>1)history.back();else A.tab({v:'more'})},
 pantry:()=>openSheet(pantrySheet),insights:()=>openSheet(insightsSheet),shareplan:()=>openSheet(shareSheet),
 washare:()=>{location.href='https://wa.me/?text='+encodeURIComponent($('#ex').value)},
 addweight:()=>{const w=+$('#wv').value;if(!(w>20&&w<300))return toast('Enter a weight in kg');S.weights=S.weights.filter(x=>x.d!==today());S.weights.push({d:today(),w});refresh()},
 repeat:()=>{const m=monday(S.ui.cur);let n=0;for(let i=0;i<7;i++){const src=S.days[addD(m,i-7)];if(src&&src.meals){const c=JSON.parse(JSON.stringify(src));Object.values(c.meals).forEach(x=>delete x.st);S.days[addD(m,i)]=c;n++}}toast(n?'Copied '+n+' day(s) from last week':'Last week has no plan to copy');refresh()},
 tour:()=>{W=0;showIntro()},
 updcheck:()=>{toast('Checking…');checkUpdate(true)},updshow:()=>openSheet(updateSheet),
 upddl:()=>{if(updAvail())location.href=S.upd.url},
 updskip:()=>{S.updSkip=S.upd.code;save();closeSheet()},
 iskip:()=>endIntro(false),
 iback:()=>{W=Math.max(0,W-1);showIntro()},
 inext:()=>{const m=S.members[0];
  if(W===1){m.name=$('#wn').value.trim()||'Me';S.city=$('#wc').value;const n=Math.min(12,Math.max(1,+$('#wp').value||1)),diet=$('#wdi').value;
   while(S.members.length<n)S.members.push(Object.assign({},m,{id:Date.now()+S.members.length,name:'Person '+(S.members.length+1),allergies:[],kcal:0,protein:0}));S.members.length=n;S.members.forEach(x=>x.diet=diet)}
  else if(W===2)Object.assign(m,{age:+$('#ma').value||30,sex:$('#ms').value,wt:+$('#mw').value||65,ht:+$('#mh').value||165,act:+$('#mact').value,goal:$('#mg').value});
  else if(W===3){S.tpl=(document.querySelector('input[name=wtpl]:checked')||{}).value||S.tpl;S.goal=$('#wg').value;S.tier=$('#wt').value}
  else if(W===4){endIntro(true);return}
  W++;save();showIntro()}
});
const TABS=[['home','home','Home',vHome],['cal','cal','Plan',vCal],['gro','basket','Grocery',vGro],['spend','rupee','Spend',vSpend],['more','more','More',vMore]];
const SUB={lib:['Dishes and ingredients',vLib],set:['Settings',vSet]};
const TTL={home:'ThaliPlan',cal:'Meal plan',gro:'Grocery list',spend:'Grocery spend',more:'More'};
function renderTab(){const k=tab(),sub=SUB[k],t=TABS.find(x=>x[0]===k)||(sub?TABS[4]:TABS[0]);
 $('main').innerHTML=(sub?sub[1]:t[3])();
 $('nav').innerHTML=TABS.map(x=>`<a data-a="tab" data-v="${x[0]}" class="${x===t?'on':''}">${ic(x[1])}${x[2]}</a>`).join('');
 $('#hdr').innerHTML=sub?`<button class="back" data-a="hback" aria-label="Back">${ic('back')}</button><h1>${sub[0]}</h1>`:`<h1>${TTL[t[0]]}</h1>${t[0]==='home'?`<span class="dt">${fmtD(today())}, ${h(S.city)}</span>`:''}`}
load();buildData();if(location.hash.endsWith('/s'))location.replace('#'+tab());renderTab();if(!S.onb)showIntro();
if(S.autoUpd!==false&&S.upd?.at!==today())setTimeout(()=>checkUpdate(false),1500);
