// ---------- Masala dabba: the tracker drawn as a spice box seen from above. Seven bowls, one per tracker; each fills with its own spice.
const BOWLS=['kcal','prot','water','habit','move','veg','sleep'];
const BOWL_NAME={kcal:'Calories',prot:'Protein',water:'Water',habit:'Habits',move:'Move',veg:'Fruit and veg',sleep:'Sleep',weight:'Weight'};
// filled 24px pictograms, shared by the bowls, the log and the charts
const GL={
 kcal:'M12.6 2c.5 3.6 5.9 5.900 5.900 11.700A6.600 6.600 0 0 1 12 20.500a6.600 6.600 0 0 1-6.500-7.100c.2-2.500 1.600-3.900 2.400-5.700.9.9 1.500 1.900 1.700 3.200C11.500 8.900 12.900 5.800 12.600 2z',
 prot:'M12 2.800c3.700 0 6.700 5.800 6.700 10.300a6.700 6.700 0 0 1-13.400 0C5.300 8.600 8.300 2.800 12 2.800zM9.300 8.200c-.9 1.300-1.500 2.900-1.500 4.400h1.700c0-1.200.5-2.500 1.200-3.500z',
 water:'M12 2.500S5.300 10 5.300 14.700a6.700 6.700 0 0 0 13.400 0C18.700 10 12 2.500 12 2.500zM8 14.500h1.700a2.500 2.500 0 0 0 2.300 2.600v1.700a4.200 4.200 0 0 1-4-4.300z',
 habit:'M12 2.300l2.900 6 6.600.9-4.800 4.600 1.200 6.500L12 17.200l-5.900 3.100 1.200-6.500L2.500 9.200l6.600-.9z',
 move:'M2.800 8.400c1.700 1.300 3.700 1.100 4.900-.4l1.100-1.300 4 4.700c1 1.200 2.400 2 4 2.300l2.200.4c1.400.3 2.300 1.300 2.300 2.700H2.800zM2.800 18.400h18.500v1.900H2.800z',
 veg:'M4.300 19.800C2.700 10 9.300 3.700 20.300 3.700c.1 11-6.200 17.600-14.300 16.400L15 11 13.800 9.800 5 18.700z',
 sleep:'M20.300 14.600A8.600 8.600 0 0 1 9.400 3.700a8.700 8.700 0 1 0 10.900 10.900z',
 weight:'M6.200 3.500h11.600a2.700 2.700 0 0 1 2.700 2.700v11.600a2.700 2.700 0 0 1-2.700 2.700H6.200a2.700 2.700 0 0 1-2.700-2.700V6.200a2.700 2.700 0 0 1 2.700-2.700zM7 9.500l2.200 3.400h5.600L17 9.500a7.600 7.600 0 0 0-10 0z',
 food:'M2.500 11.200h19a9.500 9.500 0 0 1-5.700 8.700v1.100H8.200v-1.100a9.500 9.500 0 0 1-5.700-8.700zM8.300 9.300c-1.200-1.900.9-2.900.2-5h1.800c.8 2.600-1.200 3.300-.2 5zM13.300 9.300c-1.200-1.900.9-2.900.2-5h1.800c.8 2.600-1.200 3.300-.2 5z',
 order:'M8.300 9l3-6 1.700.8L10.400 9h7.900l-2.600-5.200 1.700-.8 3 6h1.600l-1.800 11.500H3.800L2 9z',
 note:'M4 20l1-4.700L15.800 4.500a2.300 2.300 0 0 1 3.300 0l.4.400a2.300 2.300 0 0 1 0 3.300L8.700 19z',
 cook:'M3.500 10h17v6.300a4.200 4.200 0 0 1-4.200 4.200H7.700a4.200 4.200 0 0 1-4.200-4.200zM1.500 10h21v2h-21zM8 3h1.800v4.500H8zM14 3h1.800v4.500H14z',
 cup:'M4 4h16l-1.900 15.200a2 2 0 0 1-2 1.800H7.900a2 2 0 0 1-2-1.800zM6.300 6l.7 5h10l.7-5z'};
const gl=(k,c='')=>`<svg class="g ${c}" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${GL[k]||GL.food}"/></svg>`;
const DABBA=(()=>{
 const R=x=>Math.round(x*10)/10,mixc=(a,b,t)=>{const p=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),x=p(a),y=p(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
 const lt=(c,t)=>mixc(c,'#ffffff',t),dk=(c,t)=>mixc(c,'#000000',t);
 const DEFS=`<defs><linearGradient id="dbRim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fdfefe"/><stop offset=".35" stop-color="#cfd6da"/><stop offset=".6" stop-color="#9aa5ab"/><stop offset="1" stop-color="#dfe5e8"/></linearGradient>
 <radialGradient id="dbFl" cx="42%" cy="36%" r="75%"><stop offset="0" stop-color="#dbe1e4"/><stop offset=".7" stop-color="#aeb8bd"/><stop offset="1" stop-color="#8b979d"/></radialGradient>
 <radialGradient id="dbIn" cx="56%" cy="60%" r="60%"><stop offset="0" stop-color="#eef2f3"/><stop offset=".75" stop-color="#c8d0d4"/><stop offset="1" stop-color="#a5b0b6"/></radialGradient>
 <radialGradient id="dbHp" cx="40%" cy="34%" r="62%"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".5" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></radialGradient></defs>`;
 // spice textures, drawn in a ±23 circle around 0,0
 const tex={};
 function texture(k){if(tex[k])return tex[k];const c=TCOL[k],r=ART.rng(ART.hash('spice'+k)),pts=(n,f,rad=20.5)=>{let o='';for(let i=0;i<n;i++){const a=r()*6.2832,d=Math.sqrt(r())*rad;o+=f(Math.cos(a)*d,Math.sin(a)*d,r()*180)}return o};
  const seed=(rx,ry,cs)=>(x,y,a)=>`<ellipse cx="${R(x)}" cy="${R(y)}" rx="${rx}" ry="${ry}" transform="rotate(${Math.round(a)} ${R(x)} ${R(y)})" fill="${cs[Math.floor(r()*cs.length)]}"/>`;
  const dust=(cs,s)=>(x,y)=>`<circle cx="${R(x)}" cy="${R(y)}" r="${R(s*(.6+r()*.8))}" fill="${cs[Math.floor(r()*cs.length)]}"/>`;
  let s=`<circle r="23" fill="${c}"/>`;
  if(k==='kcal')s+=pts(70,dust([lt(c,.22),lt(c,.38),dk(c,.12)],.8));
  else if(k==='prot')s+=pts(46,dust([lt(c,.18),dk(c,.18),'#f0b04a'],.85))+`<path d="M-11 5Q-2 -7 11 -6Q14 -6 12 -3.500Q3 2 -9 8Q-13 8 -11 5Z" fill="${dk(c,.28)}"/><path d="M-9 5.500Q-1 -3 9 -4.500" stroke="${lt(c,.25)}" stroke-width="1.200" fill="none" stroke-linecap="round"/><path d="M12 -5L16 -8" stroke="#5a7a2a" stroke-width="1.800" stroke-linecap="round"/>`;
  else if(k==='water')s+=`<circle r="23" fill="${lt(c,.12)}"/><circle cx="2" cy="3" r="15" fill="none" stroke="#fff" stroke-width="1.100" opacity=".5"/><circle cx="2" cy="3" r="8.500" fill="none" stroke="#fff" stroke-width="1.100" opacity=".7"/><path d="M-15 -8Q-10 -16 -1 -17" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round" opacity=".85"/>`;
  else if(k==='habit')s+=pts(78,seed(3.1,1.05,[lt(c,.28),lt(c,.1),dk(c,.28),dk(c,.1)]));
  else if(k==='move')s+=pts(26,(x,y,a)=>`<path d="M-4 0Q0 -4.500 4.500 0Q0 3.500 -4 0Z" transform="translate(${R(x)} ${R(y)}) rotate(${Math.round(a*2)}) scale(${R(.8+r()*.5)})" fill="${[lt(c,.3),lt(c,.12),dk(c,.22)][Math.floor(r()*3)]}"/>`);
  else if(k==='veg')s+=pts(30,(x,y,a)=>`<g transform="translate(${R(x)} ${R(y)}) rotate(${Math.round(a*2)})" fill="${[lt(c,.24),lt(c,.08),dk(c,.24)][Math.floor(r()*3)]}"><circle cx="0" cy="-2.200" r="2.100"/><circle cx="-2" cy="1" r="2.100"/><circle cx="2" cy="1" r="2.100"/></g>`);
  else if(k==='sleep')s+=pts(90,seed(1.75,1.2,[lt(c,.3),dk(c,.3),dk(c,.45),lt(c,.12)]));
  return tex[k]=s+'<circle r="23" fill="url(#dbHp)"/>'}
 const fill=p=>p<=0?0:Math.min(1,.3+.7*Math.sqrt(Math.min(1,p)));
 function bowl(k,x,y,s,p,o={}){const f=fill(p),full=p>=1,ink=f>0;
  return`<g transform="translate(${R(x)} ${R(y)}) scale(${s})"${o.tap?` data-a="bowl" data-k="${k}" role="button" aria-label="${BOWL_NAME[k]}, ${Math.round(p*100)}%"`:''}><circle cx="1.200" cy="2.200" r="28.500" fill="#1a2226" opacity=".28"/><circle r="28" fill="url(#aSt)" stroke="#8b969c" stroke-width=".7"/><circle r="24.600" fill="url(#dbIn)"/>
  <circle r="18" fill="none" stroke="${TCOL[k]}" stroke-width="1.300" stroke-dasharray="2.500 3.500" opacity="${f?0:.75}"/><g class="hp" data-k="${k}" style="transform:scale(${R(f*100)/100})">${texture(k)}</g><circle r="24.600" fill="none" stroke="#000" stroke-width="1.600" opacity=".13"/><path d="M-22.500 -14A26.500 26.500 0 0 1 -5 -26" fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round" opacity=".9"/>
  ${o.bare?'':`<g transform="translate(-9.500 -9.500) scale(.79)"><path d="${GL[k]}" fill-rule="evenodd" fill="${ink?'#fff':'#33424a'}" ${ink?`stroke="${dk(TCOL[k],.45)}" stroke-width="2.200" stroke-linejoin="round" paint-order="stroke"`:'opacity=".6"'}/></g>`}
  ${full&&!o.bare?`<g transform="translate(18 -18)"><circle r="7.500" fill="#fff"/><circle r="6.300" fill="#1f8a47"/><path d="M-3 0L-.9 2.200L3.200 -2.200" stroke="#fff" stroke-width="1.800" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`:''}</g>`}
 const pos=i=>i===0?[100,100]:[100+57.500*Math.cos((i-1)*Math.PI/3-Math.PI/2),100+57.500*Math.sin((i-1)*Math.PI/3-Math.PI/2)];
 const box=(v,o)=>`<circle cx="102" cy="106" r="96" fill="#10181c" opacity=".26"/><circle cx="100" cy="100" r="97" fill="url(#dbRim)"/><circle cx="100" cy="100" r="91.500" fill="#7f8b91"/><circle cx="100" cy="100" r="90" fill="url(#dbFl)"/><path d="M14 74A90 90 0 0 1 74 14" fill="none" stroke="#fff" stroke-width="2.400" stroke-linecap="round" opacity=".8"/>`+BOWLS.map((k,i)=>bowl(k,...pos(i),1,v[k]||0,o)).join('');
 return{DEFS,svg:(v,o={})=>`<svg class="dabba" viewBox="0 0 200 206" ${o.label?`role="img" aria-label="${o.label}"`:'aria-hidden="true"'}>${box(v,o)}</svg>`,
  one:(k,p,o={})=>`<svg class="kat" viewBox="-30 -30 60 60" aria-hidden="true">${bowl(k,0,0,1,p,o)}</svg>`,fill,
  solo:v=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 206" width="600" height="618">${ART.DEFS}${DEFS}${box(v,{})}</svg>`}})();
