(()=>{
const $=id=>document.getElementById(id);
const LBL={nl:['Ontwerpkader','Evaluatiekader'],en:['Design','Evaluation']};
const CV={nl:{sim:{lbl:'Simulatie van de tool',tabs:['Huidige installaties','Interventies','Vergelijken','Milieu-indicatie'],bi:[['Opwekking type','Cv-ketel','nog 12 jaar'],['Distributie','Waterleidingen','nog 20 jaar'],['Afgifte type','Radiatoren','nog 8 jaar'],['Ventilatie','Systeem C','nog 15 jaar']],mi:[['Geen ingreep','€ 384',100],['Concept A','€ 259',67],['Concept B','€ 212',55]]},h:'<span class="ckis"><b>CKI</b> <i>Studio</i><sup class="ckiv" data-fh="ver" tabindex="0">v1</sup></span>',p:'Ontdek circulaire interventies voor verwarming, koeling en ventilatie. Koppel ze daarna aan je huidige installaties, bouw er concepten mee en vergelijk die op circulariteit, comfort, kosten en milieu-impact.',b1:'Start',b2:'Wat doet deze tool?',c1t:'Interventies',fx:{sedum:'Sedumdak',shade:'Zonwering',trees:'Bomen en groen',pipeins:'Leidingisolatie'},c1s:'Interventies in het gebouw',c2t:'Vergelijken',c2s:'Concepten in een radardiagram',foot:'Deze interactieve tool wordt ontwikkeld door TU Delft, Dutch Green Building Council en LBP|SIGHT en is bedoeld om te leren en verkennen. Deze tool is nog in ontwikkeling. Aan de getoonde informatie kunnen geen rechten worden ontleend. TU Delft, LBP|SIGHT en DGBC aanvaarden geen aansprakelijkheid voor schade als gevolg van het gebruik van de applicatie.'},
 en:{sim:{lbl:'Simulation of the tool',tabs:['Current installations','Interventions','Compare','Environmental indication'],bi:[['Generation type','Gas boiler','12 years left'],['Distribution','Water pipes','20 years left'],['Terminal unit type','Radiators','8 years left'],['Ventilation','System C','15 years left']],mi:[['No intervention','€ 384',100],['Concept A','€ 259',67],['Concept B','€ 212',55]]},h:'<span class="ckis"><b>CKI</b> <i>Studio</i><sup class="ckiv" data-fh="ver" tabindex="0">v1</sup></span>',p:'Explore circular interventions for heating, cooling and ventilation. Then link them to your current installations, build concepts with them and compare those on circularity, comfort, cost and environmental impact.',b1:'Start',b2:'What does this tool do?',c1t:'Interventions',fx:{sedum:'Sedum roof',shade:'Sun shading',trees:'Trees and greenery',pipeins:'Pipe insulation'},c1s:'Interventions in the building',c2t:'Compare',c2s:'Concepts in a radar diagram',foot:'This interactive tool is being developed by TU Delft, Dutch Green Building Council and LBP|SIGHT and is intended for learning and exploration. This tool is still in development. No rights can be derived from the information shown. TU Delft, LBP|SIGHT and DGBC accept no liability for any damage resulting from the use of the application.'}};
function paintCover(){ const l=lang(), c=CV[l]||CV.nl;
  $('cv-h').innerHTML=c.h; $('cv-p').textContent=c.p; const AR='<svg viewBox="17 11 20 20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 27.6Q27 23.4 34 14.3M25.4 15.1C28.4 14.6 31.3 14.3 34.3 14.1C34.2 17.1 34 19.9 33.7 22.8"/></svg>'; $('cv-b1').innerHTML=c.b1+AR; $('cv-b2').textContent=c.b2; $('cv-foot').textContent=c.foot;
  if($('cv-info')&&c.info) $('cv-info').innerHTML=c.info.map(([h,p])=>`<div><b>${h}</b><span>${p}</span></div>`).join('');
  simBuild(c);
  const lb=$('cv-lang'); lb.textContent=l==='nl'?'en':'nl'; lb.title=l==='nl'?'English':'Nederlands'; lb.setAttribute('aria-label',lb.title); lb.style.display=window.TAALKEUZE===false?'none':''; }
// Startscherm: rechts een vlak met een simulatie van de tool. Een nagebootste tool loopt zelf door drie onderdelen,
// met echte beelden: bij Interventies komen de interventies een voor een in het 3D-huis. Bij 'minder beweging' blijft één beeld staan.
let simT=[];
const SIMD=[4600,7400,4600,4600];
// Volgorde in de simulatie: eerst Interventies (de kern), dan Vergelijken en Milieu-indicatie.
// Huidige installaties staat wel als tab in de balk, maar de simulatie slaat die stap over (09-12-2026, op verzoek van Stan).
const TABS=[1,0,2,3], SEQ=[1,2,3];
function simBuild(c){ const el=$('cv-sim'); if(!el) return; const S=c.sim, cv=window.OK&&OK.cover?OK.cover():null, st=window.OK&&OK.covers?OK.covers():[];
  el.setAttribute('aria-label',S.lbl);
  const pts=cv?Object.entries(cv.pts):[], n=st.length;
  const ok=n?`<div class="sim3">${st.map((u,i)=>`<img src="${u}" alt="" style="--d:${(i?.6+(i-1)*1.4:0).toFixed(1)}s"${i?'':' class="b"'}>`).join('')}${pts.map(([k,[x,y]],j)=>`<span class="cvm" style="left:${(x*100).toFixed(1)}%;top:${(y*100).toFixed(1)}%;--d:${(.75+j*1.4).toFixed(2)}s"><i>+</i><b>${c.fx[k]||k}</b></span>`).join('')}</div>`:(cv?`<div class="sim3"><img class="b" src="${cv.u}" alt=""></div>`:'');
  el.innerHTML=`<div class="sw"><div class="sbar">${TABS.map(i=>{ const t=S.tabs[i], k=['inv','ok','ev','mki'][i]; return `<span class="st k-${k}" data-i="${i}" title="${t}"></span>`; }).join('')}</div><div class="sstage">
    <div class="ss sok" data-i="1">${ok}</div>
    <div class="ss sev" data-i="2"><div class="srad">${window.EV?EV.radar():''}</div></div>
    <div class="ss smi" data-i="3">${S.mi.map(([nm,e,w],j)=>`<div class="sm" style="--d:${(.4+j*.35).toFixed(2)}s;--w:${w}%"><span>${nm}</span><i><u></u></i><b>${e}</b></div>`).join('')}</div>
  </div></div>`;
  simFit(); setTimeout(()=>{ simFit(); simIc(); },300); simGo(0); }
// Even hoog als de tekst links (van iets boven de titel tot en met de regel onder de knoppen).
function simFit(){ const el=$('cv-sim'), h=$('cv-h'), f=$('cv-foot'); if(!el||!h||!f||innerWidth<=900){ if(el) el.style.height=''; return; }
  const a=h.getBoundingClientRect().top-64, b=f.getBoundingClientRect().bottom; if(b>a) el.style.height=Math.round(b-a)+'px'; }
addEventListener('resize',()=>{ if(!$('cover').hidden) simFit(); });
function simIc(){ const el=$('cv-sim'); if(el&&window.CKI_ILL) el.querySelectorAll('.st:not(.ic)').forEach(b=>{ b.innerHTML=CKI_ILL(['inv','ok','ev','mki'][+b.dataset.i]); b.classList.add('ic'); }); }
function simGo(n){ simT.forEach(clearTimeout); simT=[]; const el=$('cv-sim'); if(!el||!el.firstChild) return; const i=SEQ[n];
  simIc();
  el.querySelectorAll('.st').forEach(b=>b.classList.toggle('on',+b.dataset.i===i)); el.querySelectorAll('.ss').forEach(b=>b.classList.toggle('on',+b.dataset.i===i));
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||$('cover').hidden) return;
  simT.push(setTimeout(()=>simGo((n+1)%SEQ.length),SIMD[i])); }
window.CKI_HOME=()=>home();   // voor de titel in de bovenbalk (06)
function home(){ $('cover').hidden=false; document.body.classList.add('cv-open'); paintCover(); $('cover').scrollTop=0; document.title='CKI Studio'; }
// Via UH.show (niet de lokale show), zodat de navigatie weet welk onderdeel open staat en de tabs daar komen.
function enter(t){ simT.forEach(clearTimeout); $('cover').hidden=true; document.body.classList.remove('cv-open'); window.UH.show(t); window.scrollTo(0,0); }
// evaluatiekader in drie standen (van Sasja): bi = bestaande installaties, ev = vergelijken, mi = milieu-indicatie
const EVT=['bi','ev','mi'];
let tool='ok', placed=false; try{ const k=localStorage.getItem('chvac-tool'); if(EVT.includes(k)) tool=k; }catch(e){}
// logos double as the way home
const src=document.querySelector('.head .logos');
$('ulogos').innerHTML=src?src.innerHTML:'';

function lang(){ return window.OK?OK.lang():'nl'; }
function paint(){
  const l=lang(), L=LBL[l]||LBL.nl;
  $('tsw-ok').textContent=L[0]; $('tsw-ev').textContent=L[1];
  const tk=EVT.includes(tool)?'ev':'ok';
  ['ok','ev'].forEach(k=>{ const b=$('tsw-'+k); b.classList.toggle('on',tk===k); b.setAttribute('aria-selected',String(tk===k)); });
  const ab=$('tsw-'+tk), ti=$('tind'); if(!placed) ti.classList.add('now'); ti.style.left=ab.offsetLeft+'px'; ti.style.width=ab.offsetWidth+'px'; if(!placed){ void ti.offsetWidth; ti.classList.remove('now'); placed=true; }
  $('uh1').innerHTML=tool==='ok'?(window.OK?OK.h1():''):(window.EV?(tool==='bi'?EV.biH1():tool==='mi'?EV.miH1():EV.h1()):'');
  document.title='CKI Studio';
  document.documentElement.lang=l;
}
function show(t){
  tool=t; try{ localStorage.setItem('chvac-tool',t); }catch(e){}
  const evT=EVT.includes(t);
  $('app').hidden=t!=='ok'; $('evwrap').hidden=!evT;
  if(evT&&window.EV&&EV.mode) EV.mode(t);
  paint();
  requestAnimationFrame(()=>{ if(t==='ok'&&window.OK) OK.refresh(); if(t==='ev'&&window.EV) EV.refresh(); });
}
window.UH={show:t=>{ if(!$('cover').hidden){ $('cover').hidden=true; document.body.classList.remove('cv-open'); } show(t); window.scrollTo(0,0); },sync(from){ const l=from==='ev'&&window.EV?EV.lang():lang(); if(window.EV&&EV.lang()!==l) EV.setLang(l); if(window.OK&&OK.lang()!==l) OK.setLang(l); paint(); if(!$('cover').hidden) paintCover(); }};
$('tsw').addEventListener('click',e=>{ const b=e.target.closest('[data-tool]'); if(!b) return; if(b.dataset.tool==='home'){ home(); return; } if(b.dataset.tool!==tool) show(b.dataset.tool); });

$('cv-logos').innerHTML=src?src.innerHTML:'';
$('cover').addEventListener('click',e=>{ const g=e.target.closest('[data-go]'); if(g){ enter(g.dataset.go); return; }
  if(e.target.closest('#cv-b2')){ if(window.CHVAC_UITLEG) CHVAC_UITLEG('gen'); return; }
  if(e.target.closest('#cv-lang')){ if(window.OK) OK.setLang(lang()==='nl'?'en':'nl'); UH.sync('ok'); paintCover(); } });
if(window.EV&&window.OK&&EV.lang()!==OK.lang()) EV.setLang(OK.lang());
if(window.EV&&window.OK){ if(EVT.includes(tool)) OK.setSide(EV.side()); else EV.setSide(OK.side()); }
show(tool);
home();
})();
