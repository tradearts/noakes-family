{
const $=i=>document.getElementById(i),E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,phone=()=>innerWidth<=600;
const ids=Object.keys(P).map(Number),G=i=>31-Math.clz32(i),GR={p:'Proven',b:'Probable',d:'Doubtful',f:'Family'};
const ini=n=>n.replace(/[^A-Za-z ,]/g,'').split(',')[0].split(' ').filter(Boolean).map(w=>w[0]).filter((c,i,a)=>i==0||i==a.length-1).join('');
const side=i=>{while(i>15)i>>=1;return{8:'sand',4:'sand',2:'sand',9:'green',5:'nz',10:'nz',11:'nz',12:'blue',6:'blue',3:'blue',13:'rose',7:'grey'}[i]||'grey'};
let how='c',cty='';const cn=i=>{for(const k in FROM)if(FROM[k].includes(i))return k;return'en'},col=i=>how=='c'?cn(i):side(i);
const basis=i=>{const p=P[i],b=(p.ev||[]).find(e=>/^(Born|Baptised)/.test(e[1]));return p.live||i==1||cn(i)=='un'?'':b?({p:'recorded',b:'probable',d:'by the tree, not proven',f:'known in the family'})[b[3]]:'from where the family lived'};
const rel=i=>{const g=G(i),m=i%2?'mother':'father';if(!g)return'You';if(g==1)return m[0].toUpperCase()+m.slice(1);if(g==2)return'Grand'+m;if(g==3)return'Great-grand'+m;const n=g-2,s=n%10==1&&n!=11?'st':n%10==2&&n!=12?'nd':n%10==3&&n!=13?'rd':'th';return n+s+' great-grand'+m};
const pl=(...k)=>ids.filter(i=>!P[i].live&&(P[i].ev||[]).some(e=>k.includes(e[2]))),cf=k=>ids.filter(i=>i>1&&!P[i].live&&cn(i)==k),has=a=>a.filter(i=>P[i]);
let grp=null;const GP=[['Getting here',[['First of their line in Australia','Arrivals, 1830s to 1922',has([12,16,17,22,26,36,37,39,41,46,54,77,80,81,83,104,105,106,107,110,111])],['Born in Australia','Or settled here, where no birthplace is known',cf('au')]]],
['Where they came from',[['Dorset','Wareham, Corfe Castle, Worth Matravers',pl('wareham','corfe','hampreston','kinson','morden','orchard','worth','maiden','chilfrome','toller','cattistock','dorchester')],['Forest of Dean','Ruardean and Walford',pl('ruardean','walford')],['London','From 1751',pl('london','southwark')],['Liverpool','Everton and Walton',pl('liverpool','walton','liverpool2')],['Ireland','',cf('ie')],['Scotland','',cf('sc')]]],
['What they did',[['Innkeepers','The Red Lion, the Railway Hotel and more',has([24,48,102,392])],['Craftsmen','Silver, watches, candles, iron, wood, shoes',has([64,68,128,204,256,514,1028])],['Soldiers','India to France',has([8,12,160])]]],
['How sure we are',[['Proven all the way to Bryce','No probable or doubtful steps',ids.filter(i=>{for(let j=i;j>1;j>>=1)if(!'pf'.includes(P[j].g))return 0;return i>1})],['Still to research','Has a next step to check',ids.filter(i=>P[i].todo)]]]];
const lit=()=>new Set(cty?ids.filter(i=>cn(i)==cty):grp?grp[2]:[]);
const path=i=>{const a=[];for(;i>1;i>>=1)a.push(i);return a};
const lab=(g,s)=>{s=(s||'').replace(/^(Proven|Probable|Doubtful)(: )?/,'');return`<span class="g ${g}">${GR[g]}${s?': '+E(s):''}</span>`};
const av=i=>`<span class="av" style="--c:var(--${col(i)})">${P[i].unk?'?':E(ini(P[i].n))}</span>`;

/* ---- pan and zoom, shared by the tree and the map ---- */
function pan(el,draw,min,max){
  const v={x:0,y:0,k:1},t={x:0,y:0,k:1};let raf=0,last=0,vx=0,vy=0,pts=new Map,moved=0,d0=0;
  const step=now=>{const dt=Math.min(50,now-last||16);last=now;
    if(!pts.size&&(Math.abs(vx)>.02||Math.abs(vy)>.02)){t.x+=vx*dt;t.y+=vy*dt;const f=Math.exp(-dt/220);vx*=f;vy*=f}
    const a=calm?1:1-Math.exp(-dt/(z.slow||70)),lk=Math.log(v.k)+(Math.log(t.k)-Math.log(v.k))*a;
    // keep the zoom centred on the same point while easing
    const nk=Math.exp(lk),w=Math.abs(t.k-v.k)<1e-9?a:(1/v.k-1/nk)/(1/v.k-1/t.k||1);
    const cx=(innerWidth/2-v.x)/v.k,cy=(innerHeight/2-v.y)/v.k,tx=(innerWidth/2-t.x)/t.k,ty=(innerHeight/2-t.y)/t.k,b=Math.max(0,Math.min(1,w));
    v.k=nk;v.x=innerWidth/2-(cx+(tx-cx)*b)*nk;v.y=innerHeight/2-(cy+(ty-cy)*b)*nk;
    if(Math.abs(v.x-t.x)+Math.abs(v.y-t.y)<.3&&Math.abs(v.k/t.k-1)<.0008&&Math.abs(vx)+Math.abs(vy)<.03){Object.assign(v,t);raf=0;z.slow=0}else raf=requestAnimationFrame(step);
    draw(v)};
  const go=()=>{if(!raf){last=0;raf=requestAnimationFrame(step)}};
  const z={v,t,slow:0,by(f,x=innerWidth/2,y=innerHeight/2){const k=Math.max(min,Math.min(max,t.k*f));t.x=x-(x-t.x)*k/t.k;t.y=y-(y-t.y)*k/t.k;t.k=k;go()},
    box(b,slow,pad){const r=pad||{l:24,r:24,t:phone()?168:84,b:phone()?140:84},k=Math.max(min,Math.min(max,Math.min((innerWidth-r.l-r.r)/b.w,(innerHeight-r.t-r.b)/b.h)));t.k=k;t.x=r.l+(innerWidth-r.l-r.r-b.w*k)/2-b.x*k;t.y=r.t+(innerHeight-r.t-r.b-b.h*k)/2-b.y*k;vx=vy=0;z.slow=slow||150;go()},
    at(x,y,k,sx=innerWidth/2,sy=innerHeight/2){t.k=Math.max(min,Math.min(max,k));t.x=sx-x*t.k;t.y=sy-y*t.k;vx=vy=0;z.slow=190;go()},jump(){Object.assign(v,t);draw(v)},moved:()=>moved,go};
  el.addEventListener('wheel',e=>{e.preventDefault();z.slow=0;vx=vy=0;if(e.ctrlKey||!e.shiftKey)z.by(Math.exp(-Math.max(-60,Math.min(60,e.deltaY*(e.deltaMode?18:1)))*(e.ctrlKey?.012:.0042)),e.clientX,e.clientY)},{passive:false});
  let lt=0;
  el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size==1)moved=0;vx=vy=0;z.slow=0;lt=e.timeStamp;if(pts.size==2){const[a,b]=[...pts.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1])}el.classList.add('grab')});
  el.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1],n=pts.size;p[0]=e.clientX;p[1]=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);
    if(n==1){t.x+=dx;t.y+=dy;v.x+=dx;v.y+=dy;const dt=Math.max(1,e.timeStamp-lt);lt=e.timeStamp;vx=.6*vx+.4*dx/dt;vy=.6*vy+.4*dy/dt}
    else{const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);t.x+=dx/n;t.y+=dy/n;if(d0)z.by(d/d0,(a[0]+b[0])/2,(a[1]+b[1])/2);d0=d;v.x+=dx/n;v.y+=dy/n}go()});
  const up=e=>{if(!pts.delete(e.pointerId))return;if(e.timeStamp-lt>60)vx=vy=0;if(!pts.size){el.classList.remove('grab');if(calm)vx=vy=0;if(moved<8&&e.type=='pointerup')z.tap?.(document.elementFromPoint(e.clientX,e.clientY),e);go()}};
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);return z}

/* ---- the fan ---- */
const kids=i=>[2*i,2*i+1].filter(j=>P[j]),wt=i=>{const k=kids(i);return Math.max(k.reduce((s,j)=>s+wt(j),0),P[i].unk?12:1+Math.max(0,4-G(i))*.9)};
const SP=104*Math.PI/180,R=g=>g<1?0:g<4?125+(g-1)*135:530+(g-4)*132,A={},L=[];
const lay=(i,a,b)=>{A[i]=[a,b];const k=kids(i),s=k.reduce((x,j)=>x+wt(j),0);let c=a;for(const j of k){const d=(b-a)*wt(j)/s;lay(j,c,c+d);c+=d}};
lay(2,-SP,0);lay(3,0,SP);
const arc=(a,b,r,R1)=>{const p=(t,q)=>(q*Math.sin(t)).toFixed(1)+' '+(-q*Math.cos(t)).toFixed(1),f=b-a>Math.PI?1:0;return`M${p(a,r)}A${r} ${r} 0 ${f} 1 ${p(b,r)}L${p(b,R1)}A${R1} ${R1} 0 ${f} 0 ${p(a,R1)}Z`};
let lim=13,sel=0;
function fan(){let s='',tx='';L.length=0;
  for(const i of ids){if(i<2||G(i)>lim)continue;const g=G(i),[a,b]=A[i],r=R(g),r1=R(g+1),d=arc(a,b,r,r1),gr=P[i].g,m=Math.max(how=='c'?62:20,how=='c'?100-g*3:88-g*5.5)*(gr=='p'||gr=='f'?1:gr=='b'?.72:.62);
    s+=`<path class="w" data-i="${i}" d="${d}" fill="color-mix(in oklab,var(--${col(i)}) ${m.toFixed(0)}%,var(--bg))"/>`;if(gr=='d')s+=`<path class="w h" data-h="${i}" d="${d}" fill="url(#hatch)"/>`;
    const am=(a+b)/2,rm=(r+r1)/2,al=(b-a)*r,wd=r1-r,tan=g<3&&al>wd,W=(tan?al*.86:wd-14),H=(tan?wd:(b-a)*rm)-6;
    let nm=P[i].n.split(', ')[0],ln=[nm];const ws=nm.split(' ');
    if(nm.length>13&&ws.length>1){let best=1e9;for(let c=1;c<ws.length;c++){const x=ws.slice(0,c).join(' '),y=ws.slice(c).join(' '),q=Math.max(x.length,y.length);if(q<best){best=q;ln=[x,y]}}}
    const y=P[i].y,f=Math.min(g<3?26:19,W/(Math.max(...ln.map(l=>l.length))*.47),H/(ln.length*1.12+(y?.85:0)));
    let deg=am*180/Math.PI;deg=tan?(Math.abs(deg)>90?deg+180:deg):deg>0?deg-90:deg+90;
    const tot=ln.length*1.1+(y?.8:0),y0=-tot/2*f+f*.85;
    tx+=`<text class="t" data-t="${i}" data-f="${f.toFixed(1)}" font-size="${f.toFixed(1)}" transform="translate(${(rm*Math.sin(am)).toFixed(1)} ${(-rm*Math.cos(am)).toFixed(1)})rotate(${deg.toFixed(1)})">${ln.map((l,n)=>`<tspan x="0" y="${(y0+n*f*1.1).toFixed(1)}">${E(l)}</tspan>`).join('')}${y?`<tspan class="y" x="0" y="${(y0+ln.length*f*1.08).toFixed(1)}" font-size="${(f*.62).toFixed(1)}">${E(y)}</tspan>`:''}</text>`}
  $('fan').innerHTML=s+tx+`<circle r="122" fill="var(--card)" data-i="1"/><text class="t" font-size="46" y="6" style="opacity:1">Bryce</text><text class="t" font-size="16" y="34" style="opacity:1;fill:var(--m)">13 generations</text>`;
  L.push(...$('fan').querySelectorAll('[data-t]'));mark();T.draw?.()}
const T=pan($('tree'),v=>{$('fan').setAttribute('transform',`translate(${v.x.toFixed(2)} ${v.y.toFixed(2)})scale(${v.k.toFixed(4)})`);for(const l of L){const o=Math.max(0,Math.min(1,(l.dataset.f*v.k-5.6)/.6)),q=o.toFixed(2);if(l._o!==q){l._o=q;l.style.opacity=q}}if(tab=='tree')pct(v.k)},.08,5);
T.draw=()=>{L.forEach(l=>l._o=null);T.go()};
const box=()=>{let x0=-130,x1=130,y0=-130,y1=130;for(const i of ids)if(i>1&&G(i)<=lim)for(const a of A[i]){const r=R(G(i)+1),x=r*Math.sin(a),y=-r*Math.cos(a);x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}return{x:x0,y:y0,w:x1-x0,h:y1-y0}};
const pct=k=>{if(tab=='tree'||tab=='places'||lives())$('pct').textContent=Math.round(k*(tab=='places'?25:100))+'%'};
T.tap=el=>{const i=+el?.closest?.('[data-i]')?.dataset.i;i?show(i):shut()};
$('tree').addEventListener('pointermove',e=>{if(e.pointerType!='mouse'||e.buttons)return $('tip').classList.remove('on');const i=+e.target.dataset?.i,t=$('tip');t.classList.toggle('on',i>1);if(i>1){t.textContent=P[i].n;t.style.left=e.clientX+'px';t.style.top=e.clientY+'px'}});
$('tree').addEventListener('pointerleave',()=>$('tip').classList.remove('on'));
function mark(){const f=$('fan'),h=sel>1?new Set(path(sel)):lit();f.classList.toggle('dim',sel>1||!!cty||!!grp);f.querySelectorAll('.w,[data-t]').forEach(e=>{const i=+(e.dataset.i||e.dataset.h||e.dataset.t);e.classList.toggle('hl',h.has(i));e.classList.toggle('sel',i==sel&&!!e.dataset.i)});lmark()}
function fly(i){if(i<2)return T.box(box());const g=G(i),[a,b]=A[i],r=(R(g)+R(g+1))/2,am=(a+b)/2,pw=phone()?0:Math.min(440,innerWidth*.5);T.at(r*Math.sin(am),-r*Math.cos(am),phone()?.95:1.05,(innerWidth-pw)/2,phone()?innerHeight*.2+30:innerHeight/2)}

/* ---- person panel ---- */
let seg='Story';
const evs=ids.flatMap(i=>(P[i].ev||[]).map(e=>({i,y:e[0],t:e[1],p:e[2],g:e[3]}))).sort((a,b)=>a.y-b.y);
const per=(i,x)=>`<button class="li" data-go="${i}">${av(i)}<span>${E(P[i].n)}<small>${x||rel(i)+(P[i].y?' · '+E(P[i].y):'')}</small></span></button>`;
const src=n=>{const f=FINDINGS[n];return`<div class="src">${lab(f.g,f.s)} <br>${E(f.c)}${f.q?`<blockquote>${E(f.q)}</blockquote>`:''}<small>${E(f.w)}</small>${f.r?`<details><summary>Others it could be</summary><small>${E(f.r)}</small></details>`:''}<small style="margin-top:6px">${f.u?`<a href="${E(f.u)}">${E(f.src||'Source')}</a>`:E(f.src)}</small></div>`};
function show(i,keep){sel=i;if(cty){cty='';leg()}if(!keep)seg='Story';if(G(i)>lim){lim=13;gen();fan()}mark();const p=P[i],w=path(i),n={d:0,b:0,p:0,f:0};w.forEach(j=>n[P[j].g]++);const weak=n.d?'d':n.b?'b':n.p?'p':'f',c=i>>1;
  let b='';if(seg=='Story'){b=`<p>${E(p.s)}</p>`+(p.live||!p.ev?'':`<h3>Life events</h3>`+p.ev.map(e=>`<div class="lf"><time>${e[0]}</time><div>${E(e[1])}<small>${e[2]?E(PLACES[e[2]][0])+' · ':''}${lab(e[3])}</small></div></div>`).join(''))}
  if(seg=='Family'){const k=kids(i);b=(i>1?`<h3>Child</h3>${per(c)}<p style="margin-top:8px;font-size:14px">This step is graded ${lab(p.g)}.</p>`:'')+(i>1&&P[i^1]?`<h3>Partner</h3>${per(i^1)}`:'')+(p.sib?`<h3>Brothers and sisters</h3>${p.sib.map(s=>`<p style="margin:6px 0">${E(s)}</p>`).join('')}`:'')+`<h3>Parents</h3>`+(k.length?k.map(j=>per(j,rel(j)+' · '+lab(P[j].g))).join(''):'<p>Not known yet.</p>')}
  if(seg=='Sources')b=(p.f||[]).length?p.f.map(src).join(''):`<p>${p.g=='f'||i<2?'Known in the family. No record has been checked for this page yet.':'Nothing beyond the Ancestry tree. No record has been opened.'}</p>`;
  if(seg=='To check')b=p.todo?p.todo.map(t=>`<div class="src"><b style="font-weight:500">${E(t[0])}</b><br>${E(t[1])}</div>`).join(''):'<p>Nothing specific listed for this person.</p>';
  $('pb').innerHTML=`${p.ph?`<img class="ph" src="${p.ph}" alt="Photograph of ${E(p.n)}">`:''}<div class="hd">${p.ph?'':av(i)}<div><h2>${E(p.n)}</h2><p>${rel(i)}${p.y?' · '+E(p.y):''}</p><p><i style="display:inline-block;width:10px;height:10px;border-radius:9px;background:var(--${cn(i)})"></i> ${cn(i)=='un'?'Country not known yet':COUNTRY[cn(i)]}${basis(i)?', '+basis(i):''}</p></div></div><button class="big" data-fly="${i}">Show in tree</button>`+(i>1?`<details class="way"><summary>${w.length} step${w.length>1?'s':''} to Bryce, weakest link ${lab(weak).replace(GR[weak],GR[weak].toLowerCase())}</summary><ol>${w.map(j=>`<li><span>${E(P[j].n)} to ${E(P[j>>1].n)}</span>${lab(P[j].g)}</li>`).join('')}</ol></details>`:'')+`<div class="seg" role="tablist">${['Story','Family','Sources','To check'].map(s=>`<button role="tab" aria-selected="${s==seg}" data-seg="${s}">${s}</button>`).join('')}</div>${b}<button class="tellb" data-tell="${E(p.n)}">I know something about ${i<2?'this':E(p.live?p.n:p.n.split(' ')[0])}</button>`;
  $('pb').scrollTop=0;$('panel').classList.add('on')}
function shut(){sel=0;if(cty){cty='';leg()}mark();$('panel').classList.remove('on');document.querySelectorAll('.c.sel').forEach(e=>e.classList.remove('sel'))}
$('px').onclick=shut;

/* ---- tabs, menus, tools ---- */
const TABS={tree:'Tree',records:'Records',timeline:'Timeline',places:'Places',summary:'Summary'},SUB={records:['Gallery','Index','Open questions'],timeline:['Stories','Lives','All events'],places:['Britain & Ireland','Australia','Everywhere']},on={records:0,timeline:0,places:0};let tab='tree';
$('tabs').innerHTML=Object.entries(TABS).map(([k,v])=>`<button role="tab" data-tab="${k}">${v}</button>`).join('');
function open(k,quiet){if(!TABS[k])k='tree';if(k!=tab)shut();tab=k;for(const t in TABS)$(t).classList.toggle('on',t==k);document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab==k));$('tip').classList.remove('on');
  $('tools').hidden=k!='tree'&&k!='places'&&!lives();$('yr').hidden=k!='places';if(k!='places')stop();if(lives())lset();$('gw').hidden=k!='tree';sub();if(k=='places'){if(!M.set){M.set=1;view(0);M.jump()}else M.go()}if(k=='tree')T.go();if(!quiet)syncTabHash()}
function sub(){const s=SUB[tab];$('sub').hidden=!s;$('leg').classList.toggle('low',!!grp&&tab!='tree');document.body.classList.toggle('gp',!!grp);$('leg').hidden=!grp&&(tab!='tree'||how!='c')||!!grp&&(tab=='records'||tab=='summary');if(s)$('sub').innerHTML=s.map((x,n)=>`<button data-sub="${n}" aria-pressed="${on[tab]==n}">${E(x)}</button>`).join('')}
function syncTabHash(){
  const key=tab==='records'&&on.records===2?'questions':tab;
  if(location.hash!=='#'+key)history.replaceState(null,'','#'+key);
}
const setSub=n=>{on[tab]=n;sub();if(tab=='records'){$('gal').hidden=n!=0;$('idx').hidden=n!=1;$('myq').hidden=n!=2;$('rf').hidden=n==2;$('records').scrollTop=0;syncTabHash()}if(tab=='timeline'){$('tl').hidden=n!=0;$('lv').hidden=n!=1;$('te').hidden=n!=2;$('tools').hidden=n!=1;$('gw').hidden=true;$('timeline').scrollTop=0;if(n==1)lset()}if(tab=='places')view(n)};
const gen=()=>$('gb').innerHTML=(lim>12?'13 generations':lim+' generations')+' <span style="font-size:11px">▾</span>';gen();
let mn;const menu=(btn,html,up)=>{if(mn){const same=mn.b==btn;mn.remove();mn=null;if(same)return}mn=document.createElement('div');mn.b=btn;mn.className='menu';mn.innerHTML=html;document.body.append(mn);const r=btn.getBoundingClientRect(),w=mn.offsetWidth;mn.style.left=Math.max(16,Math.min(r.left,innerWidth-w-16))+'px';mn.style[up?'bottom':'top']=(up?innerHeight-r.top+12:r.bottom+12)+'px'};
$('gb').onclick=e=>{e.stopPropagation();menu($('gb'),[3,5,7,9,13].map(n=>`<button data-gen="${n}" aria-checked="${n==lim}">${n==13?'All 13':n} generations</button>`).join(''),1)};
const sw=(h,m)=>`<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="color-mix(in oklab,var(--sand) ${m}%,var(--bg))"/>${h?'<rect width="30" height="20" fill="url(#hatch)"/>':''}</svg>`;
$('hb').onclick=e=>{e.stopPropagation();menu($('hb'),`<div class="key"><b style="font-weight:500">How each wedge is shaded</b><div>${sw(0,85)}<span>Proven, or known in the family</span></div><div>${sw(0,42)}<span>Probable</span></div><div>${sw(1,60)}<span>Doubtful, no record yet</span></div><div><i style="--c:var(--un);margin-top:5px"></i><span>Grey: country not known yet</span></div></div><button data-how="${how=='c'?'l':'c'}">Colour by ${how=='c'?'family line':'country'}</button><button data-list="1">List of everyone</button><button data-tab="summary">How sure are we?</button>`)};
$('zi').onclick=()=>cur().by(1.5);$('zo').onclick=()=>cur().by(1/1.5);$('fit').onclick=()=>{shut();tab=='tree'?T.box(box()):lives()?V.box(LB,0,LP()):view(2)};
const cur=()=>tab=='places'?M:lives()?V:T;
const leg=()=>$('leg').innerHTML=grp?`<button data-gx="1" aria-label="Clear group">${E(grp[0])}, ${grp[2].length} <span style="font-size:17px">×</span></button>`:Object.keys(COUNTRY).filter(k=>k!='un').map(k=>`<button data-cty="${k}" aria-pressed="${cty==k}"><i style="--c:var(--${k})"></i>${COUNTRY[k]}</button>`).join('');leg();
function find(q){q=q.trim().toLowerCase();const hit=i=>{const p=P[i],hay=(COUNTRY[cn(i)]+' '+p.n+' '+p.y+' '+rel(i)+' '+(p.live?'':(p.ev||[]).map(e=>e[0]+' '+(e[2]?PLACES[e[2]][0]:'')).join(' '))).toLowerCase();return q.split(/\s+/).every(w=>hay.includes(w))};const a=ids.filter(hit);$('sr').innerHTML=a.map(i=>per(i)).join('')||'<p style="padding:14px 6px">No one matches that.</p>'}
const ask=()=>{$('sq').hidden=0;$('si').value='';find('');$('si').focus()};$('fb').onclick=ask;$('si').oninput=e=>find(e.target.value);$('sq').onclick=e=>{if(e.target==$('sq'))$('sq').hidden=1};
$('grb').onclick=e=>{e.stopPropagation();menu($('grb'),'<div class="gl">'+GP.map(([t,g],x)=>`<b>${t}</b>`+g.map((k,y)=>`<button data-gp="${x}.${y}" aria-checked="${grp==k}"><span>${E(k[0])}${k[1]?`<small>${E(k[1])}</small>`:''}</span><i>${k[2].length}</i></button>`).join('')).join('')+'</div>')};
const setG=g=>{grp=g;shut();leg();sub();mark();if(g){if(tab=='records'||tab=='summary')open('tree');if(tab=='timeline'&&!lives())setSub(1);if(tab=='tree')T.box(box())}if(lives())V.box(LB,0,LP());M.go()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-gp],[data-gx],[data-go],[data-fly],[data-seg],[data-tab],[data-sub],[data-gen],[data-list],[data-rec],[data-rf],[data-step],[data-cty],[data-how],[data-tell]');if(mn&&!mn.contains(e.target)){mn.remove();mn=null}if(!b)return;const d=b.dataset;
  if(mn&&mn.contains(b)){mn.remove();mn=null}
  if(d.gp){const[x,y]=d.gp.split('.');return setG(GP[x][1][y])}if(d.gx)return setG(null);
  if(d.tell)return tell(d.tell);
  if(d.go){$('sq').hidden=1;$('view').hidden=1;show(+d.go);if(tab=='tree')fly(+d.go)}else if(d.fly){const i=+d.fly;open('tree');show(i,1);fly(i)}else if(d.seg){seg=d.seg;show(sel,1)}else if(d.tab)open(d.tab);else if(d.sub)setSub(+d.sub);else if(d.gen){lim=+d.gen;gen();shut();fan();T.box(box())}else if(d.list)ask();else if(d.cty){grp=null;const k=cty==d.cty?'':d.cty;shut();cty=k;leg();mark();if(k)T.box(box())}else if(d.how){how=d.how;cty='';grp=null;leg();open('tree');fan()}else if(d.rec)rec(+d.rec);else if(d.rf){rf=d.rf;recs()}else if(d.step)d.step=='x'?$('view').hidden=1:rec((ri+ +d.step+FINDINGS.length)%FINDINGS.length)});
addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key=='k'){e.preventDefault();ask()}if(!$('tb').hidden){if(e.key=='Escape')$('tb').hidden=1;return}if(e.key=='Escape'){if(!$('view').hidden)$('view').hidden=1;else if(!$('sq').hidden)$('sq').hidden=1;else shut()}if(!$('view').hidden){if(e.key=='ArrowLeft')rec((ri+FINDINGS.length-1)%FINDINGS.length);if(e.key=='ArrowRight')rec((ri+1)%FINDINGS.length);return}if(e.target.matches('input')||tab!='tree'&&tab!='places'&&!lives())return;const c=cur(),m={ArrowLeft:[90,0],ArrowRight:[-90,0],ArrowUp:[0,90],ArrowDown:[0,-90]}[e.key];if(m){c.t.x+=m[0];c.t.y+=m[1];c.go()}if(e.key=='+'||e.key=='=')c.by(1.4);if(e.key=='-')c.by(1/1.4)});

/* ---- records ---- */
let rf='p',ri=0;const owner=FINDINGS.map((f,n)=>ids.filter(i=>(P[i].f||[]).includes(n)));
function recs(){const cnt=g=>FINDINGS.filter(f=>f.g==g).length;$('rf').innerHTML=[['p','Proven'],['b','Probable'],['d','Doubtful'],['a','All']].map(([k,v])=>`<button data-rf="${k}" aria-pressed="${rf==k}">${v} ${k=='a'?FINDINGS.length:cnt(k)}</button>`).join('');
  const a=FINDINGS.map((f,n)=>[f,n]).filter(([f])=>rf=='a'||f.g==rf).sort((x,y)=>!!y[0].im-!!x[0].im||/Trove/.test(y[0].src)-/Trove/.test(x[0].src));
  $('gal').innerHTML=a.map(([f,n])=>`<button class="slip ${n%3==1?'old':''}" style="--a:${((n*37%11)-5)*.13}deg" data-rec="${n}">${f.im?`<img src="${f.im}" alt="">`:''}${E(((f.q||f.c).length>190?(f.q||f.c).slice(0,190).replace(/\s\S*$/,'')+'…':f.q||f.c))}<small>${E(f.h)}<br>${lab(f.g)}</small></button>`).join('');
  $('idx').innerHTML=a.map(([f,n])=>`<button class="row" data-rec="${n}"><b>${E(f.h)}</b>${lab(f.g)}<span>${E(f.c)}</span></button>`).join('')}
function rec(n){ri=n;const f=FINDINGS[n],v=$('view');v.hidden=0;v.innerHTML=`<span class="no">${String(n+1).padStart(3,'0')} / ${FINDINGS.length}</span><div class="bt"><button data-step="-1" aria-label="Previous">‹</button><button data-step="1" aria-label="Next">›</button><button data-step="x" aria-label="Close">×</button></div><div><div class="pg">${f.im?`<img src="${f.im}" alt="${E(f.h)}">`:''}<blockquote>${f.q?E(f.q):E(f.c)}</blockquote></div><div class="in"><small>${E(f.b)}</small><h2>${E(f.h)}</h2><p>${lab(f.g,f.s)}</p><p>${E(f.c)}</p><p>${E(f.w)}</p>${f.r?`<p>Others it could be: ${E(f.r)}</p>`:''}<p>${f.u?`<a href="${E(f.u)}">${E(f.src||'Open the source')}</a>`:E(f.src)}</p><div class="who">${owner[n].map(i=>`<button data-go="${i}">${av(i)}${E(P[i].n)}</button>`).join('')}</div></div></div>`;v.scrollTop=0}
recs();
$('myq').innerHTML=`<p class="lead">A clipping, a letter or a name in a family Bible could answer one of these questions. Please keep living relatives’ details private.</p>`+MY.map(m=>`<div class="mq"><h2>${E(m[0])}</h2><p>${E(m[2])}</p><dl><dt>Checked</dt><dd>${E(m[3])}</dd><dt>Would settle it</dt><dd>${E(m[4])}</dd></dl><div class="who">${m[1].map(i=>`<button data-go="${i}">${av(i)}${E(P[i].n)}</button>`).join('')}</div><button class="tellb" data-tell="${E(m[0])}">I know something</button></div>`).join('');

/* ---- tell Bryce: nothing is stored or sent by this page ---- */
let about='';const tell=s=>{about=s;$('ta').textContent=s;$('tt').value='';$('tm').textContent='';$('tb').hidden=0;$('tt').focus()};
$('tb').onclick=e=>{if(e.target==$('tb')||e.target.id=='tx')$('tb').hidden=1};
$('ts').onclick=async()=>{const v=$('tt').value.trim();if(!v){$('tm').textContent='Write something first.';return}const text=`Noakes family tree\nAbout: ${about}\n\n${v}\n${$('tn').value.trim()?`\nFrom ${$('tn').value.trim()}`:''}`;try{if(navigator.share){await navigator.share({text});$('tm').textContent='Thank you!'}else{await navigator.clipboard.writeText(text);$('tm').textContent='Copied. Paste it into a message to Bryce.'}}catch(e){if(e.name!='AbortError'){$('tt').value=text;$('tt').select();$('tm').textContent='Copy this and send it to Bryce.'}}};

/* ---- timeline ---- */
const ST=[['1917','Three Lidcombe Braves','The Cumberland Argus printed photographs of the three Noakes brothers. Robert had been wounded at Pozières. Tom was in camp. Jack, 22, had been killed in France on 20 April. A year later their notices in the Herald named his brothers and sisters.',[8,16],'p','img/noakes-brothers-1917.jpg'],
['1698','A wedding at Walford','Richard Bradley and Elizabeth Hayes, both of Ruardean, married across the river at Walford on 10 May. A daughter Sarah was baptised that July. She probably grew up to marry Samuel Yearsley.',[770,771,385],'b'],
['1702','A baptism at Ruardean','On 14 June John and Sarah Yearsley had their son Samuel baptised at Ruardean, in the Forest of Dean. The register is badly damaged, and this is as far back as the Yearsley name can be followed with any confidence.',[768,769,384],'b'],
['1711','Thirty pounds for the Little House','Richard Noakes the elder and his wife Eleanor sold a house at Hanley Castle to John Jones. They were real people. Whether their son went to London and became our William is the oldest open question in the tree.',[1024,1025],'p'],
['1737','The blacksmith’s daughters','James Browne of Plumpton made his will on 28 November, naming four daughters: Elizabeth, Anne, Mary and Sarah. Mary married a London silversmith called James Noakes, and in 1761 the property came down to the sisters.',[514,257,256],'p'],
['1751','“Daughter of James Brown of Plumton in Sussex”','James Noakes was born in St Sepulchre’s parish on 20 November. His certificate, lodged with London’s dissenters, names his mother’s father and his village. It ties the London silversmith to the Sussex blacksmith in one line.',[128,256,257,514],'p'],
['1791','Born in Houndsditch','On 6 November the watchmaker’s wife Susannah had a son, George. His certificate names her father too: Stephen Newman, who wasn’t in the tree until now.',[128,129,258,64],'p'],
['1793','Alive after all','The tree has Mary Noakes dying in 1784. On 5 February 1793 she signed a deed as a widow of Hoxton Square, making property over to her son William, a watchmaker.',[257],'p'],
['1797','Both could sign','Stephen Yearsley married Mary Brace at Ruardean on 4 January, and both signed the register. Fifty years on he was buried in Dorchester, where his son James kept the Antelope Inn.',[96,97],'p'],
['1818','The watchmaker of Bishopsgate','James Noakes, aged 66, of Bishopsgate Street, was buried at St Helen’s on 2 August. A James Noakes made watches at 24 Bishopsgate Street Within until that same year.',[128],'p'],
['1834','An army child in India','John Goodall Stafford was born at Jaunpur in northern India on 9 August, by other people’s trees. His father was a quartermaster sergeant. John ended his days in Sydney.',[80,160,161],'d'],
['1841','The Mary Nixon','Francis and Margaret Gough, both 23, landed at Port Phillip on 30 November. The ship had left London in July and called at Cork. He was a labourer from Galway, she a housemaid from Clare.',[104,105],'p'],
['1847','Two hundred pounds for Lucretia','William Salway made his will on New Year’s Day at Eastington Farm, on the cliffs at Worth Matravers. He had eight children to provide for. Lucretia got £200, and later married the landlord of the Red Lion.',[98,49],'p'],
['1851','Susan, aged 94','In the cottage of a labouring widow at Stapehill, the census found her mother Susan Lockyer, 94, “formerly laundress”, born at East Orchard about 1757.',[101,203],'p'],
['1852','Landlord of the Red Lion','Cornelius Yearsley, a Forest of Dean farmer’s son, was running the Red Lion in Wareham, with a brewing and wine business alongside. He was still there nearly thirty years later.',[48,49],'p'],
['1856','Married at Ipswich','Henry Ford and Caroline Smith married at Ipswich, before Queensland was a colony of its own. They went south to Cowra, where Caroline died at about 40.',[36,37],'p'],
['1857','A goldfields family','William Caroghan married Elisabeth McDonald in Victoria. Their daughter Rachel was born at Fryers Creek the same year. Over fourteen years the clerks spelt their name four different ways, and never as Kerrigan.',[106,107,53],'p'],
['1871','While the mariner was away','Sarah Ann Noakes, 45, was at home in Everton with six children. The fourth was Thomas, aged 9, who would take the name to Australia.',[33,16,32],'p'],
['1877','The gamekeeper’s daughter','Mary Eliza Candy was baptised at Corfe Castle on 4 March. Her father George kept game on the Encombe estate, on the Purbeck coast.',[25,50,51],'p'],
['1881','The old sailor marries again','At 59, the widowed mariner Thomas Noakes married Ann Jane Morrison, 24. The register asked for his father, and he gave George Noakes, tallow chandler, deceased.',[32,64],'p'],
['1883','Walton-on-the-Hill','Thomas Noakes married Mary Seavor at St Mary’s. Within ten years they were in Ballina. When Mary died in Sydney in 1911, their house was called “Walton”.',[16,17],'p'],
['1897','Tiree meets Tasmania','Colin Campbell married Helen Liddell Somerville on Tasmania’s north coast. Their daughter Helen Ann was born the next year, and the family later moved to Sydney.',[22,23,11],'p'],
['1911','Bert at the Red Lion','The census found Herbert Yearsley, 4, living in the hotel with his parents, his brother, a governess and the staff. His father had married at 43, and died five years after this.',[12,24,25],'p'],['1922','Fifteen, and off to Australia','Six years after his father died, Bert Yearsley sailed from Tilbury on the Moreton Bay, a brand-new Commonwealth ship. He was listed as a farm worker. Six weeks later, on 22 May, he landed in Sydney. He was 15.',[12],'p'],
['1923','A breadcarter and an islander’s daughter','Leslie Stafford married Helen Campbell in Sydney. He was descended from an army family in India. Her father Colin came, by other trees, from the Isle of Tiree. By 1954 they were at 3 Francis Street, Lidcombe.',[10,11,22],'p'],

['1919','The bride at Auburn','The Auburn marriage index pairs Robert S. Noakes with Esther C. D. Ford. The Lidcombe electoral rolls later list her as Esther Caroline Dorotea Noakes. The family is still looking for the wedding notice that may call her Dorothy.',[8,9],'p']];
ST.sort((x,y)=>x[0]-y[0]);$('tl').innerHTML=ST.map(([y,h,p,w,g,im])=>`<div class="st"><time>${y}</time><div><h2>${E(h)}</h2>${im?`<img class="si" src="${im}" alt="Newspaper photographs of Robert, John and Thomas Noakes" loading="lazy">`:''}<p>${E(p)}</p><div class="who">${w.map(i=>`<button data-go="${i}">${av(i)}${E(P[i].n)}</button>`).join('')}</div><small>${lab(g)}</small></div></div>`).join('');
$('te').innerHTML=evs.map(e=>`<button class="ev" data-go="${e.i}"><time>${e.y}</time><div>${E(P[e.i].n)}: ${E(e.t[0].toLowerCase()+e.t.slice(1))}</div><span>${e.p?E(PLACES[e.p][0])+' · ':''}${lab(e.g)}</span></button>`).join('');

/* ---- lives: one line per person, laid out by year ---- */
const NOW=new Date().getFullYear(),SPN={},ROW={};
for(const i of [...ids].sort((a,b)=>a-b)){const p=P[i],y=(p.y||'').match(/\d{4}/g)||[],ev=(p.ev||[]).map(e=>e[0]),c=SPN[i>>1];if(p.live||p.unk||i==1){SPN[i]={b:0,live:1};continue}
  let b=/^died/.test(p.y)?0:+y[0]||0,d=/^died/.test(p.y)?+y[0]:+y[1]||0,est=0;const bv=(p.ev||[]).find(e=>/^(Born|Baptised)/.test(e[1]));if(!b&&bv)b=bv[0];if(!b){b=c&&c.b?c.b-30:ev[0]?ev[0]-30:1930-30*(G(i)-3);est=1}
  if(!d){const dv=(p.ev||[]).find(e=>/^(Died|Buried)/.test(e[1]));d=dv?dv[0]:0}SPN[i]={b,d:d||Math.max(b+45,...ev),est,open:!d}}
let rn=0;(function go(i){if(P[2*i])go(2*i);const gp=G(i)<3?3:0;rn+=gp;ROW[i]=rn++;rn+=gp;if(P[2*i+1])go(2*i+1)})(1);
const Y0=Math.floor(Math.min(...ids.map(i=>SPN[i].b||9999))/50)*50,LX=y=>(y-Y0)*(phone()?2.6:7),LY=i=>ROW[i]*6,LEND=LX(NOW),LB={x:-10,y:-14,w:LEND+14,h:rn*6+26},LP=()=>({l:phone()?14:40,r:phone()?92:150,t:(phone()?150:112)+(grp?50:0),b:phone()?150:100});
{let s='',ln='',tx='';for(let y=Y0;y<=NOW;y+=50)s+=`<line x1="${LX(y)}" x2="${LX(y)}" y1="-30" y2="${rn*6+20}" class="gr"/>`;
for(const i of ids){const o=SPN[i],y=LY(i),x=o.live?LEND:LX(o.b),g=P[i].g,k=kids(i);
  if(k.length){const xx=o.live?LEND-6:x;ln+=`<path class="lk" data-l="${i}" d="M${xx} ${Math.min(y,...k.map(LY))}V${Math.max(y,...k.map(LY))}${o.live?`M${xx} ${y}H${x}`:''}"/>`}
  const w=i==1?'var(--ink)':`var(--${side(i)=='grey'?'grey':side(i)})`,nm=E(P[i].n);
  tx+=(o.live?`<circle data-l="${i}" cx="${x}" cy="${y}" r="${G(i)<2?3.4:2.6}" fill="${w}"/>`:`<path class="lf2 ${g=='d'||o.est?'fa':''}" data-l="${i}" d="M${x} ${y}H${LX(o.d)}" stroke="${w}" ${o.est||o.open?'stroke-dasharray="5 1.6"':''}/>`)+`<path class="hit" data-i="${i}" d="M${x-4} ${y}H${(o.live?x:LX(o.d))+nm.length*2.4+8}"/><text class="ln" data-l="${i}" data-f="${G(i)<3?14:4.6}" font-size="${G(i)<3?14:4.6}" x="${(o.live?x:LX(o.d))+5}" y="${y+(G(i)<3?4.6:1.6)}">${G(i)<3?nm:nm+(P[i].y?` <tspan class="yy">${E(P[i].y)}</tspan>`:'')}</text>`}
$('lg').innerHTML=s+ln+tx;$('ly').innerHTML=Array.from({length:Math.floor((NOW-Y0)/50)+1},(_,n)=>`<span data-y="${Y0+n*50}">${Y0+n*50}</span>`).join('')}
const LT=[...$('lg').querySelectorAll('text')],LS=[...$('ly').children];
const V=pan($('lv'),v=>{$('lg').setAttribute('transform',`translate(${v.x.toFixed(2)} ${v.y.toFixed(2)})scale(${v.k.toFixed(4)})`);for(const l of LT){const big=l.dataset.f>9,o=big?1:Math.max(0,Math.min(1,(l.dataset.f*v.k-6)/.6)),q=o.toFixed(2);if(l._o!==q){l._o=q;l.style.opacity=q}if(big){const f=Math.max(4.8,Math.min(14,12.5/v.k)*(1));if(l._f!==f){l._f=f;l.setAttribute('font-size',Math.min(60,12.5/v.k).toFixed(1));l.setAttribute('x',LEND+7/v.k)}}}
  let last=-99;for(const e of LS){const x=LX(+e.dataset.y)*v.k+v.x,ok=x-last>44&&x>6&&x<innerWidth-30;e.style.transform=`translateX(${x.toFixed(1)}px)`;e.style.opacity=ok?1:0;if(ok)last=x}if(lives())pct(v.k)},.1,8);
V.tap=el=>{const i=+el?.dataset?.i;i?show(i):shut()};
$('lv').addEventListener('pointermove',e=>{if(e.pointerType!='mouse'||e.buttons)return $('tip').classList.remove('on');const i=+e.target.dataset?.i,t=$('tip');t.classList.toggle('on',i>0);if(i>0){t.textContent=P[i].n+(P[i].y?', '+P[i].y:'');t.style.left=e.clientX+'px';t.style.top=e.clientY+'px'}});$('lv').addEventListener('pointerleave',()=>$('tip').classList.remove('on'));
function lives(){return tab=='timeline'&&on.timeline==1}
function lset(){if(!V.set){V.set=1;V.box(LB,0,LP());V.jump()}else V.go()}
function lmark(){const g=$('lg');if(!g||!g.firstChild)return;const h=sel>1?new Set(path(sel).concat(1)):lit(),d=sel>1||!!cty||!!grp;g.classList.toggle('dm',d);g.querySelectorAll('[data-l]').forEach(e=>e.classList.toggle('hl',h.has(+e.dataset.l)))}

/* ---- map ---- */
document.querySelector('#land path').setAttribute('d',LAND);
const my=l=>Math.log(Math.tan(Math.PI/4+l*Math.PI/360))*180/Math.PI,XY=k=>[60*(PLACES[k][2]+25),60*(my(72)-my(PLACES[k][1]))],at={};
for(const e of evs)if(e.p)(at[e.p]??=[]).push(e);
const YMIN=1690,YMAX=2000,far=(a,b)=>Math.hypot(PLACES[a][1]-PLACES[b][1],PLACES[a][2]-PLACES[b][2])>9;let yr=0,cap='';
const MV=ids.flatMap(i=>{const e=P[i].live?[]:(P[i].ev||[]).filter(e=>e[2]),o=[];for(let n=1;n<e.length;n++)if(far(e[n-1][2],e[n][2]))o.push({i,a:e[n-1][2],b:e[n][2],y:e[n][0],g:e[n][3]=='d'||e[n-1][3]=='d'?'d':'p'});return o}).sort((a,b)=>a.y-b.y);
const now=()=>{const s=grp?new Set(grp[2]):null;if(!yr){if(!s)return at;const o={};for(const k in at){const v=at[k].filter(e=>s.has(e.i));if(v.length)o[k]=v}return o}
  const o={};for(const i of ids){if(P[i].live||s&&!s.has(i))continue;const e=(P[i].ev||[]).filter(e=>e[2]&&e[0]<=yr).pop(),d=SPN[i];if(!e||yr>d.d+1&&!d.open||yr-e[0]>45)continue;(o[e[2]]??=[]).push({i,y:e[0],t:e[1],p:e[2],g:e[3]})}return o};
let cl=[];const M=pan($('places'),v=>{$('land').setAttribute('transform',`translate(${v.x.toFixed(1)} ${v.y.toFixed(1)})scale(${v.k.toFixed(4)})`);
  const A2=now(),s2=grp?new Set(grp[2]):null;$('arcs').innerHTML=yr||grp?MV.filter(m=>(!yr||m.y<=yr)&&(!s2||s2.has(m.i))).map(m=>{const[p,q]=[XY(m.a),XY(m.b)].map(([x,y])=>[x*v.k+v.x,y*v.k+v.y]),dx=q[0]-p[0],dy=q[1]-p[1],t=yr?Math.min(1,(yr-m.y)/6):1;return`<path pathLength="1" d="M${p[0].toFixed(1)} ${p[1].toFixed(1)}Q${((p[0]+q[0])/2-dy*.42).toFixed(1)} ${((p[1]+q[1])/2+dx*.24).toFixed(1)} ${q[0].toFixed(1)} ${q[1].toFixed(1)}" style="stroke:var(--${side(m.i)});opacity:${m.g=='d'?.45:.95};stroke-dasharray:${t.toFixed(2)} 1"/>`}).join(''):'';M.at2=A2;const a=Object.keys(A2).map(k=>{const[x,y]=XY(k);return{x:x*v.k+v.x,y:y*v.k+v.y,ks:[k],n:A2[k].length}}).sort((p,q)=>q.n-p.n);cl=[];for(const p of a){const c=cl.find(c=>Math.hypot(c.x-p.x,c.y-p.y)<44);if(c){c.ks.push(...p.ks);c.n+=p.n}else cl.push(p)}
  $('pins').innerHTML=cl.map((c,n)=>{const r=9+Math.min(10,Math.sqrt(c.n)*2.1),l=PLACES[c.ks[0]][0].split(/,| \(| and /)[0]+(c.ks.length>1?' +'+(c.ks.length-1):''),ok=c.ks.some(k=>A2[k].some(e=>e.g!='d'));return`<g class="c ${ok?'':'weak'} ${M_sel==c.ks[0]?'sel':''}" data-c="${n}" transform="translate(${c.x.toFixed(1)} ${c.y.toFixed(1)})"><circle r="${r.toFixed(1)}"/><circle r="22" style="fill:transparent;stroke:none"/><text class="ct" y="4">${c.n}</text><text class="nm" y="${(r+15).toFixed(0)}">${E(l)}</text></g>`}).join('');if(tab=='places')pct(v.k)},.03,60);
let M_sel='';
const view=n=>{const f=(a,b,c,d)=>{const x=60*(a+25),y=60*(my(72)-my(d));return{x,y,w:60*(c-a),h:60*(my(72)-my(b))-y}};M.box([f(-10.6,50.1,1.8,56.3),f(142,-39.5,156,-25),f(-13,-46,180,60)][n],220,{l:16,r:16,t:phone()?130:76,b:phone()?226:158})};
M.tap=el=>{const c=cl[el?.closest?.('.c')?.dataset.c];if(!c){M_sel='';return shut()}if(c.ks.length>1&&M.v.k<9){const p=c.ks.map(XY),x=p.map(a=>a[0]),y=p.map(a=>a[1]),w=Math.max(...x)-Math.min(...x),h=Math.max(...y)-Math.min(...y);if(Math.max(w,h)>1.5)return M.box({x:Math.min(...x)-w*.3-1,y:Math.min(...y)-h*.3-1,w:w*1.6+2,h:h*1.6+2},200)}
  M_sel=c.ks[0];M.go();const es=c.ks.flatMap(k=>M.at2[k]||[]).sort((a,b)=>a.y-b.y),by={};es.forEach(e=>(by[e.i]??=[]).push(e));const n=Object.keys(by).length;
  $('pb').innerHTML=`<h2 style="font-size:29px">${c.ks.map(k=>E(PLACES[k][0])).join('; ')}</h2><p style="color:var(--m);margin-top:6px">${n} ${n>1?'people':'person'} · ${es.length} event${es.length>1?'s':''} · ${es[0].y}${es.length>1&&es.at(-1).y!=es[0].y?' to '+es.at(-1).y:''}</p>`+Object.entries(by).map(([i,v])=>`<h3 style="margin:14px 0 0">${per(+i)}</h3>${v.map(e=>`<div class="lf"><time>${e.y}</time><div>${E(e.t)}<small>${lab(e.g)}</small></div></div>`).join('')}`).join('');$('pb').scrollTop=0;$('panel').classList.add('on')};

/* ---- play the years ---- */
let pr=0;const yset=y=>{yr=y;$('yn').textContent=y?Math.round(y):'All years';$('ys').value=y||YMAX;const m=y&&MV.filter(m=>m.y<=y&&y-m.y<9).pop();$('yc').textContent=y?m?`${P[m.i].n}, first recorded at ${PLACES[m.b][0].split(',')[0].replace(/ \(.*/,'')}${m.g=='d'?', by the trees':''}`:'':'Press play to watch the family move';M.go()};
function stop(){cancelAnimationFrame(pr);pr=0;$('yp').textContent='▶';$('yp').setAttribute('aria-label','Play the years')}
$('yp').onclick=()=>{if(pr)return stop();shut();if(!yr||yr>=YMAX)yset(YMIN);view(2);on.places=2;sub();$('yp').textContent='❚❚';$('yp').setAttribute('aria-label','Pause');let l=performance.now(),fr=0;const f=n=>{const dt=Math.min(80,n-l);l=n;const y=yr+dt*(yr<1820?.02:.0075);if(y>=YMAX){yset(YMAX);return stop()}yset(y);pr=requestAnimationFrame(f)};pr=requestAnimationFrame(f)};
$('ys').oninput=e=>{stop();yset(+e.target.value)};$('ya').onclick=()=>{stop();yset(0)};yset(0);

/* ---- summary ---- */
const DNA=[['Central Scotland and Northern Ireland',21,'green'],['Southern Wales',20,'green'],['Connacht, Ireland',10,'green'],['Leinster, Ireland',5,'green'],['Munster, Ireland',3,'green'],['Hebrides and Isle of Man',2,'green'],['South-east England',14,'sand'],['West Midlands',8,'sand'],['Cornwall',7,'sand'],['East Midlands',4,'sand'],['North-west Germany',6,'blue']];
const cg=g=>ids.filter(i=>P[i].g==g).length;
{const yrs=[];for(const i of ids){const p=P[i];if(p.live)continue;for(const e of p.ev||[])if(e[3]=='p'&&e[0]>1000)yrs.push(e[0])}
const mix={};for(const [,v,c] of DNA)mix[c]=(mix[c]||0)+v;
const S=[[ids.length-1,'people'],[lim>12?13:lim,'generations'],[Math.min(...yrs),'earliest proven'],[Math.round((cg('p')+cg('f'))/(ids.length-1)*100)+'%','proven or known'],[FINDINGS.length,'records read'],[[mix.green,mix.sand,mix.blue].join('/'),'DNA mix']];
const html=S.map(([v,l])=>`<div><b>${v}</b><i>${l}</i></div>`).join('');
$('stats').innerHTML=html}
$('tally').textContent=`Of ${ids.length-1} parent links, ${cg('p')} are proven, ${cg('b')} probable, ${cg('d')} doubtful and ${cg('f')} known in the family.`;
$('dna').innerHTML=DNA.map(([n,v,c])=>`<div><span>${n}</span><i style="width:${v/21*100}%;background:var(--${c})"></i><b>${v}%</b></div>`).join('');
const hs=[...document.querySelectorAll('#sum h1,#sum h2')];$('tick').innerHTML=hs.map((h,n)=>`<a href="#summary" data-n="${n}" aria-label="${E(h.textContent)}"></a>`).join('');$('tick').onclick=e=>{const n=e.target.dataset.n;if(n){e.preventDefault();hs[n].scrollIntoView({behavior:calm?'auto':'smooth',block:'center'})}};
const spy=()=>{let c=0;hs.forEach((h,n)=>{if(h.getBoundingClientRect().top<innerHeight*.5)c=n});[...$('tick').children].forEach((a,n)=>a.classList.toggle('on',n==c))};$('summary').addEventListener('scroll',spy,{passive:true});spy();

function followHash(){
  const key=location.hash.slice(1);
  if(key==='questions'){open('records',1);setSub(2);return}
  open(key||'tree',1);
  if(key==='records'&&on.records===2)setSub(0);
}
fan();T.box(box());T.jump();followHash();
if(tab=='tree'&&innerWidth<700&&!calm)setTimeout(()=>{if(!T.moved()&&!sel&&tab=='tree'){T.at(0,-330,.44,innerWidth/2,innerHeight*.5);T.slow=420}},1100);
addEventListener('hashchange',followHash);let ww=innerWidth;addEventListener('resize',()=>{if(innerWidth!=ww){ww=innerWidth;if(tab=='tree'&&!sel)T.box(box());if(lives())V.box(LB,0,LP())}M.go()});
}
