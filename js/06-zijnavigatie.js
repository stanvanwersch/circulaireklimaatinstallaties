/* Zijnavigatie (proef): vaste kolom links met Uitleg en de vier stappen; onderaan taal en beta.
   Inklapbaar tot alleen iconen (knop bovenin, of klik op een icoon om uit te klappen).
   Ontwerpen = ontwerpkader (#app), Vergelijken = evaluatiekader (#evwrap).
   Huidige installaties (#sec-inv) en Milieu-indicatie (#sec-mki) zijn eigen pagina's.
   Uitleg opent als venster over de tool (#ul-dlg), op het tabblad van de stap waar je bent. */
(()=>{
const N=window.CHVAC_NAV; if(!N||!window.UH) return;
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const lang=()=>window.OK&&OK.lang?OK.lang():'nl';
const EVR=()=>{ const h=$('ev-host'); return h&&h.shadowRoot; };
const PAGES=[];   // Huidige installaties en Milieu-indicatie waren plaatshouders; sinds 07-12-2026 pagina's van het evaluatiekader (Sasja)
// tab in de bovenbalk  <->  stand van het evaluatiekader (04-script.js): bi = bestaande installaties, mi = milieu-indicatie
const T2EV={inv:'bi',mki:'mi'}, EV2T={bi:'inv',mi:'mki'}, EVTABS=['inv','ev','mki'];
let cur=$('evwrap')&&!$('evwrap').hidden?(EV2T[(()=>{ try{ return localStorage.getItem('chvac-tool'); }catch(e){ return null; } })()]||'ev'):'ok', utab='gen';
let mini=false; try{ mini=localStorage.getItem('chvac-rail-min')==='1'; }catch(e){}

const I={
 uitleg:'<path d="M9 17.5h6M10 20.5h4M12 3.2a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2v.5h5.2v-.5c0-.8.4-1.5 1-2A6 6 0 0 0 12 3.2z"/>',
 inv:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9zM9 11h6M9 15h4"/>',
 ok:'<path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 7l3 3"/>',
 ev:'<path d="M12 3l8.5 6.2-3.2 10H6.7L3.5 9.2z"/><path d="M12 8.5l3.6 2.6-1.4 4.2H9.8l-1.4-4.2z"/>',
 mki:'<path d="M5 19c0-8 5-13.5 14-14 0 9-5 14-13 14z"/><path d="M5 19l8-8"/>',
 fold:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
 verant:'<rect x="4" y="3" width="11" height="14" rx="2.5" fill="#fff"/><circle cx="16" cy="16" r="5" fill="#fff"/>',
 chat:'<path d="M5.5 3h8A2.5 2.5 0 0 1 16 5.5v4.5a2.5 2.5 0 0 1-2.5 2.5H9.2l-3.7 3v-3A2.5 2.5 0 0 1 3 10V5.5A2.5 2.5 0 0 1 5.5 3z" fill="#fff"/><path d="M16.5 11a5 5 0 1 0 2.6 9.3l2.4.9-.8-2.4A5 5 0 0 0 16.5 11z" fill="#fff"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9s1.3-6.4 3.8-9z"/>'
};
const ic=(k,s=20)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;

// hulpknoppen in de werkbalk van het evaluatiekader verbergen (taal en beta staan in de zijbalk, uitleg op de uitlegpagina)
(()=>{ const r=EVR(); if(!r) return; const st=document.createElement('style'); st.textContent='#infoB,#lang,.mhead .betaw{display:none!important}'; r.appendChild(st); })();

// eigen pagina's
PAGES.forEach(k=>{ if($('sec-'+k)) return; const s=document.createElement('section'); s.className='wrap npage'; s.id='sec-'+k; s.hidden=true; $('evwrap').after(s); });

const rail=document.createElement('aside'); rail.className='rail'; rail.id='rail'; document.body.prepend(rail);
// variant: bovenbalk met kaarten
mini=false; document.body.classList.add('has-rail','has-tb');
const TB=()=>document.body.classList.contains('has-tb');

var tbReady; // pas na het laden van de bovenbalk-module
function render(){ if(TB()){ if(tbReady) renderTB(); return; }
  const l=lang(), u=N.ui[l], logos=document.querySelector('.head .logos');
  const item=(k,n,d,soon)=>`<button type="button" class="rl-it${cur===k?' on':''}" data-r="${k}" aria-current="${cur===k?'page':'false'}" title="${esc(n)}"><span class="ic">${ic(k)}</span><span class="tx"><b>${esc(n)}</b><small>${esc(d)}</small>${soon?`<em>${esc(u.soon)}</em>`:''}</span></button>`;
  rail.innerHTML=`<div class="rl-top"><button type="button" class="rl-home" data-r="home" title="${esc(u.home)}">${logos?logos.innerHTML.replace(/<a /g,'<span ').replace(/<\/a>/g,'</span>'):''}</button>
      <button type="button" class="rl-fold" data-r="fold" title="${esc(mini?u.unfold:u.fold)}" aria-label="${esc(mini?u.unfold:u.fold)}" aria-expanded="${!mini}">${ic('fold',18)}</button></div>
    <nav class="rl-nav" aria-label="${esc(u.nav)}">
      ${item('uitleg',u.uitleg,u.uitlegS,false).replace(' on"','"')}
      <div class="rl-sep"></div>
      ${N.items.map(it=>{ const [n,d]=it[l]; return item(it.k,n,d,false); }).join('')}
    </nav>
    <div class="rl-sp"></div>
    <div class="rl-ut">
      <button type="button" class="rl-u" data-r="lang" title="${esc(u.lang)}">${ic('globe',17)}<span>${esc(u.lang)}</span></button>
      <button type="button" class="rl-u" data-r="verant" title="${esc(u.verant)}">${ic('verant',17)}<span>${esc(u.verant)}</span></button>
      <button type="button" class="rl-u tb-ul tb-fb" data-r="fb" title="${esc(u.beta)}">${ic('chat',17)}<span>${esc(u.beta)}</span></button>
    </div>`;
}
function setMini(v){ mini=v; document.body.classList.toggle('rail-min',mini); try{ localStorage.setItem('chvac-rail-min',mini?'1':'0'); }catch(e){} render();
  // 3D en paneel passen zich aan de nieuwe breedte aan
  setTimeout(()=>{ window.dispatchEvent(new Event('resize')); },260); }

// Uitleg: venster over de tool met links de tabbladen en rechts de uitleg
const dlg=document.createElement('dialog'); dlg.id='ul-dlg'; dlg.className='uld'; document.body.appendChild(dlg);
function openUitleg(t){ utab=typeof t==='string'?t:(N.items.some(it=>it.k===cur)?cur:'gen'); uitleg(); if(dlg.showModal) dlg.showModal(); else dlg.setAttribute('open',''); dlg.querySelector('.uld-c').scrollTop=0; }
window.CHVAC_UITLEG=openUitleg;
function uitleg(){
  const l=lang(), U=N.uitleg[l], u=N.ui[l];
  const tabs=[['gen',U.tabs.gen,'uitleg']].concat(N.items.map(it=>[it.k,it[l][0],it.k]),[['fb',U.tabs.fb,'chat'],['vw',u.verant,'verant']]);
  let body='';
  if(utab==='gen'){
    body=`<h3>${esc(U.gen.h)}</h3>${U.gen.p.map(x=>`<p>${esc(x).replace(/^([^?.]{3,40}\?) /,'<b>$1</b> ')}</p>`).join('')}
      <div class="ul-steps">${N.items.map(it=>`<button type="button" class="ul-step" data-utab="${it.k}"><span class="ic">${ic(it.k,22)}</span><b>${esc(it[l][0])}</b><small>${esc(it[l][1])}</small></button>`).join('')}</div>
      <p class="ul-note">${esc(U.gen.note)}</p>`;
  } else if(utab==='vw'){
    body=`<h3>${esc(u.verant)}</h3>${N.verant[l].map(([h,p])=>`<section class="vw-s"><h4>${esc(h)}</h4><p>${p}</p></section>`).join('')}`;
  } else if(utab==='fb'){
    body=`<h3>${esc(U.fb.h)}</h3>${U.fb.p.map(x=>`<p>${esc(x)}</p>`).join('')}
      <p><button type="button" class="ul-b pri" data-ufb="1">${esc(U.fb.btn)}</button></p>`;
  } else {
    const it=N.items.find(x=>x.k===utab), T=U[utab];
    body=`<h3>${esc(it[l][0])}</h3>${T.p.map(x=>`<p>${esc(x)}</p>`).join('')}
      ${T.ol?`<ol>${T.ol.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`:''}
      ${T.note?`<p class="ul-note">${esc(T.note)}</p>`:''}
      <div class="ul-act">${T.more?`<button type="button" class="ul-b" data-uinfo="1">${esc(T.more)}</button>`:''}${utab!==cur?`<button type="button" class="ul-b pri" data-ugo="${utab}">${esc(u.goto)}<svg viewBox="17 11 20 20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 27.6Q27 23.4 34 14.3M25.4 15.1C28.4 14.6 31.3 14.3 34.3 14.1C34.2 17.1 34 19.9 33.7 22.8"/></svg></button>`:''}</div>`;
  }
  dlg.setAttribute('aria-label',U.h);
  const st=dlg.querySelector('.uld-c')?dlg.querySelector('.uld-c').scrollTop:0;
  dlg.innerHTML=`<div class="uld-h"><h2>${esc(U.h)}</h2><button type="button" class="uld-x" data-uclose="1" aria-label="${esc(u.close)}" title="${esc(u.close)}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
    <div class="uld-b"><nav class="uld-nav" role="tablist">${tabs.map(([k,n,icn])=>`<button type="button" role="tab" class="uld-t${utab===k?' on':''}" data-utab="${k}" aria-selected="${utab===k}"><span class="ic">${ic(icn,18)}</span>${esc(n)}</button>`).join('')}</nav>
    <div class="uld-c">${body}</div></div>`;
}
// Feedback: venster met het feedbackformulier (Jotform); het formulier laadt pas als je het opent
const fdlg=document.createElement('dialog'); fdlg.id='fb-dlg'; fdlg.className='uld fbd'; document.body.appendChild(fdlg);
window.CKI_FB=()=>openFb();   // ook vanuit de beta-toelichting (10-12-2026)
function openFb(){ const u=N.ui[lang()];
  fdlg.setAttribute('aria-label',u.beta);
  if(!fdlg.querySelector('iframe')) fdlg.innerHTML=`<div class="uld-h"><h2>${esc(u.beta)}</h2><button type="button" class="uld-x" data-fclose="1" aria-label="${esc(u.close)}" title="${esc(u.close)}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><p class="fb-intro">${esc(u.fbIntro)}</p><iframe src="${N.fbForm}" title="${esc(u.beta)}" allow="fullscreen" loading="lazy"></iframe>`;
  else { fdlg.querySelector('h2').textContent=u.beta; fdlg.querySelector('.fb-intro').textContent=u.fbIntro; }
  if(fdlg.showModal) fdlg.showModal(); else fdlg.setAttribute('open',''); }
function page(k){
  const s=$('sec-'+k), l=lang(), p=N.pages[k][l], u=N.ui[l];
  s.innerHTML=`<div class="np"><span class="np-tag">${esc(u.soon)}</span><h1>${p.h}</h1><p>${esc(p.p)}</p><ul>${p.l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`;
}
let go=function(k){
  cur=k; window.scrollTo(0,0);
  const own=PAGES.includes(k);
  PAGES.forEach(x=>{ const s=$('sec-'+x); s.hidden=x!==k; if(x===k) page(x); });
  if(own){ $('app').hidden=true; $('evwrap').hidden=true; document.querySelector('.uhead').hidden=true; }
  else { document.querySelector('.uhead').hidden=false; UH.show(T2EV[k]||k); }
  render();
}
const refreshPages=()=>{ PAGES.forEach(x=>{ if(!$('sec-'+x).hidden) page(x); }); if(dlg.open) uitleg(); };

rail.addEventListener('click',e=>{
  const b=e.target.closest('[data-r]'); if(!b) return; const r=b.dataset.r;
  if(r==='fold'){ setMini(!mini); return; }
  if(r==='home'){ if(window.CKI_HOME) CKI_HOME(); return; }   // startscherm (home() in 05-script.js)
  if(r==='lang'){ $('lang').click(); render(); refreshPages(); return; }
  if(r==='uitleg'){ openUitleg(); return; }
  if(r==='verant'){ openUitleg('vw'); return; }   // 08-12-2026: Verantwoording opent het Uitleg-venster op die tab
  if(r==='fb'){ openFb(); return; }
  if(N.items.some(it=>it.k===r)){ if(mini) setMini(false); go(r); }
});
// uitlegpagina: tabbladen en knoppen
document.addEventListener('click',e=>{
  const t=e.target.closest('#ul-dlg [data-utab]'); if(t){ utab=t.dataset.utab; uitleg(); return; }
  const g=e.target.closest('#ul-dlg [data-ugo]'); if(g){ dlg.close(); if(mini) setMini(false); go(g.dataset.ugo); return; }
  if(e.target.closest('#ul-dlg [data-uclose]')){ dlg.close(); return; }
  if(e.target.closest('#ul-dlg [data-ufb]')){ dlg.close(); openFb(); return; }
  if(e.target.closest('#fb-dlg [data-fclose]')||e.target===fdlg){ fdlg.close(); return; }
  if(e.target.closest('#ul-dlg [data-uinfo]')){ dlg.close(); $('infoBtn').click(); return; }
  if(e.target===dlg){ dlg.close(); return; }
});
// taalwissel en wisselen vanuit het startscherm volgen
const sync=UH.sync; UH.sync=(...a)=>{ sync(...a); render(); refreshPages(); };
const show=UH.show; UH.show=t=>{ cur=EV2T[t]||t; PAGES.forEach(x=>$('sec-'+x).hidden=true); document.querySelector('.uhead').hidden=false; show(t); render(); };
new MutationObserver(()=>{ const k=!$('evwrap').hidden?(EVTABS.includes(cur)?cur:'ev'):!$('app').hidden?'ok':cur; if(k!==cur&&(k==='ok'||EVTABS.includes(k))){ cur=k; render(); } }).observe($('evwrap'),{attributes:true,attributeFilter:['hidden']});
render();

// onderkant van taal en beta gelijk met de onderkant van het vlak van de tool
function vlak(){ if(cur==='ok') return document.querySelector('#app .layout'); if(EVTABS.includes(cur)) return $('ev-host'); return null; } // pagina's in ontwikkeling: taal en beta gewoon onderaan
let alT=0; function align(){ if(TB()){ rail.style.paddingBottom=''; return; } cancelAnimationFrame(alT); alT=requestAnimationFrame(()=>{
  const v=vlak(); let pb=14;
  if(v&&innerWidth>900&&!document.body.classList.contains('cv-open')){ const b=v.getBoundingClientRect().bottom; if(b>0&&b<innerHeight) pb=Math.max(14,Math.round(innerHeight-b)); }
  rail.style.paddingBottom=pb+'px'; }); }
addEventListener('scroll',align,{passive:true}); addEventListener('resize',align);
const ro=new ResizeObserver(align); ['app','evwrap'].forEach(id=>$(id)&&ro.observe($(id))); PAGES.forEach(k=>ro.observe($('sec-'+k)));
new MutationObserver(align).observe(document.body,{attributes:true,attributeFilter:['class']});
const go0=go; go=k=>{ go0(k); align(); setTimeout(align,300); };
align(); setTimeout(align,800);

/* ===== Variant: bovenbalk met titel en kaarten voor de vier onderdelen (body.has-tb) =====
   - bovenbalk zonder kader: logo's, titel, Selectie, Uitleg, taal, Verantwoording, Feedback
   - ontwerpkader: 3D/Tabel en zoeken bovenin de filterkolom
   - evaluatiekader: projectnaam en Bestand bovenin Instellingen; Radar/Tabel weg
   - vier kaarten (onderdelen) boven het werkvlak */
// illustraties in de stijl van lijntekeningen met knooppunten (zwart op een gekleurd vlak)
const ILL={
 inv:`<path d="M12 23 L32 8 L52 23 V42 H12 Z" fill="#fff" fill-opacity=".35"/><path d="M12 23 L32 8 L52 23 V42 H12 Z"/><path d="M22 34 L29 26 L37 31"/><circle cx="22" cy="34" r="3" class="n"/><circle cx="29" cy="26" r="3" class="n"/><circle cx="37" cy="31" r="3" class="n"/><circle cx="47" cy="35" r="6.5" class="n"/><path d="M51.6 39.6 L58 46"/>`,
 ok:`<path d="M14 36 L9 24 M14 36 L22 16 M14 36 L27 33"/><circle cx="9" cy="24" r="3" class="n"/><circle cx="22" cy="16" r="3" class="n"/><circle cx="27" cy="33" r="3" class="n"/><circle cx="14" cy="36" r="4.2" class="d"/><path d="M41 8 L50 17 L31 36 L21 39 L24 29 Z" class="n"/><path d="M37 12 L46 21"/>`,
 ev:`<path d="M32 6 L53 21 L45 44 H19 L11 21 Z"/><path d="M32 6 V26 M53 21 L32 26 M45 44 L32 26 M19 44 L32 26 M11 21 L32 26" stroke-width="1.2" opacity=".55"/><path d="M32 13 L45 23 L39 37 H24 L20 23 Z" fill="#fff" fill-opacity=".55"/><circle cx="32" cy="13" r="2.8" class="n"/><circle cx="45" cy="23" r="2.8" class="n"/><circle cx="39" cy="37" r="2.8" class="n"/><circle cx="24" cy="37" r="2.8" class="n"/><circle cx="20" cy="23" r="2.8" class="n"/>`,
 ul:`<path d="M32 6 C23.5 6 17 12.5 17 20.5 C17 26 20 29.5 23 32.5 C24.6 34.1 25.5 36 25.5 38.5 V40 H38.5 V38.5 C38.5 36 39.4 34.1 41 32.5 C44 29.5 47 26 47 20.5 C47 12.5 40.5 6 32 6 Z" fill="#fff" fill-opacity=".4"/><path d="M32 6 C23.5 6 17 12.5 17 20.5 C17 26 20 29.5 23 32.5 C24.6 34.1 25.5 36 25.5 38.5 V40 H38.5 V38.5 C38.5 36 39.4 34.1 41 32.5 C44 29.5 47 26 47 20.5 C47 12.5 40.5 6 32 6 Z"/><path d="M27 44.5 H37"/><path d="M28 31 L32 24 L36 31"/><circle cx="32" cy="22" r="3" class="n"/>`,
 mki:`<path d="M12 44 C12 22 27 9 52 7 C52 31 38 44 12 44 Z" fill="#fff" fill-opacity=".4"/><path d="M12 44 C12 22 27 9 52 7 C52 31 38 44 12 44 Z"/><path d="M12 44 L42 17"/><path d="M24 33 L22 23 M31 26 L41 28 M36 22 L36 13"/><circle cx="22" cy="23" r="2.8" class="n"/><circle cx="41" cy="28" r="2.8" class="n"/><circle cx="36" cy="13" r="2.8" class="n"/>`
};
const ill=k=>`<svg width="64" height="50" viewBox="0 0 64 50" fill="none" stroke="#1f1d1a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ILL[k]}</svg>`;
window.CKI_ILL=ill; // ook voor de simulatie op het startscherm
const cmin=false; // tabs zijn niet meer in- of uitklapbaar
const CARDCSS=`.sc-row{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,3fr) minmax(0,.75fr);gap:14px;margin:0 0 16px;align-items:stretch;position:relative;z-index:20}
.sc-card{position:relative;display:flex;align-items:center;gap:10px;min-height:52px;border:0;border-radius:10px;padding:6px 14px 6px 10px;cursor:pointer;text-align:left;font-family:Poppins,sans-serif;color:#252422;transition:transform .15s ease,box-shadow .15s ease,opacity .15s ease}
.sc-grp{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;padding:4px;border-radius:12px;background:none}
.sc-grp .sc-card{min-height:44px;padding:4px 10px 4px 6px;gap:6px}
.sc-grp .sc-card svg{width:36px;height:28px}
.sc-grp .sc-card b{font-size:12px}
.sc-card.k-ok{min-height:60px}
.sc-card.k-ok b{font-size:15px}
.sc-row.ic .sc-grp .sc-card{justify-content:center;padding:4px}
.sc-card.k-inv{background:#fbe3d2}.sc-card.k-ok{background:#eb5e28;color:#fff}.sc-card.k-ev{background:#ef9a78}.sc-card.k-mki{background:#ec8566}.sc-card.k-ul{background:#f6f3ec}
.sc-card svg{flex:none;width:44px;height:34px}
.sc-card svg .n{fill:#fff}.sc-card svg .d{fill:#1f1d1a}
.sc-card b{font:600 13px/1.2 Poppins,sans-serif;min-width:0}
.sc-row.ic .sc-card{justify-content:center;padding:6px}.sc-row.ic .sc-card>b{display:none}
.sc-card:hover{transform:translateY(-1px);box-shadow:0 6px 16px rgba(28,26,23,.12)}
.sc-row .sc-card:not(.on){opacity:.62}.sc-row .sc-card.k-ok:not(.on){opacity:.7}
.sc-row .sc-card:not(.on):hover,.sc-row .sc-card:not(.on):focus-visible{opacity:1}
.sc-d{position:absolute;left:0;top:calc(100% + 8px);width:max(100%,240px);box-sizing:border-box;background:#fff;color:#4f4b45;border:1px solid #e4dfd6;border-radius:8px;box-shadow:0 8px 22px rgba(28,26,23,.14);padding:10px 12px;font:400 12.5px/1.45 Poppins,sans-serif;opacity:0;visibility:hidden;transform:translateY(-4px);transition:opacity .15s ease,transform .15s ease,visibility 0s .15s;pointer-events:none;z-index:30}
.sc-d b{display:block;font:600 13px/1.3 Poppins,sans-serif;color:#252422;margin-bottom:3px}
.sc-card:hover .sc-d,.sc-card:focus-visible .sc-d{opacity:1;visibility:visible;transform:none;transition-delay:.25s,.25s,0s}
.sc-card:last-child .sc-d{left:auto;right:0}
.layout.sc>.main{display:grid!important;grid-template-columns:300px minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);column-gap:28px;align-content:start}
.layout.sc>.main>.sc-row{grid-column:2;grid-row:1}
.layout.sc>.main>.mhead{grid-column:1;grid-row:1;align-self:stretch;min-width:0;display:flex!important;margin:0 0 16px!important;padding:0!important;align-items:center}
.layout.sc>.main>:not(.sc-row):not(.mhead){grid-column:1/-1}
.layout.sc>.main>.mhead .ftools{display:none!important}
.layout.sc>.main>.mhead>#sideB,.layout.sc>.main>.mhead>.oksb{flex:1 1 auto!important;width:auto!important;min-width:0!important;max-width:none!important;height:auto!important;min-height:52px;align-self:stretch;display:flex!important;align-items:center;justify-content:space-between!important;gap:10px;margin:0!important;padding:0 18px!important;border:0!important;border-radius:10px!important;background:#f6f3ec!important;box-shadow:none!important;color:#252422!important;font:600 15px/1.2 Poppins,sans-serif!important;cursor:pointer;transition:background .15s ease}
.layout.sc>.main>.mhead>#sideB:hover,.layout.sc>.main>.mhead>.oksb:hover{background:#efe9df!important}
.layout.sc>.main>.mhead>#sideB>svg,.layout.sc>.main>.mhead>.oksb>svg{display:none}
.layout.sc>.main>.mhead>#sideB::after,.layout.sc>.main>.mhead>.oksb::after{content:"";flex:none;width:30px;height:30px;box-sizing:border-box;border:1px solid #cfc8bc;border-radius:4px;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%234f4b45' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E") center/14px no-repeat;margin-right:-6px}
.layout.sc>.main>.mhead>#sideB>span,.layout.sc>.main>.mhead>.oksb>span{flex:1;text-align:left}
.layout.sc>.main>.mhead>#sideB:hover::after,.layout.sc>.main>.mhead>.oksb:hover::after{border-color:#eb5e28}
@media (max-width:760px){.layout.sc>.main{grid-template-columns:150px minmax(0,1fr)}.layout.sc>.main>.mhead{align-self:start!important}.layout.sc>.main>.mhead>#sideB,.layout.sc>.main>.mhead>.oksb{height:52px!important;align-self:auto}}
@media (max-width:900px){.sc-row{grid-template-columns:minmax(0,1fr) auto}.sc-grp{grid-column:1/-1;grid-row:2}.sc-d{display:none}}`;
function cardsHTML(){ const l=lang(), u=N.ui[l];
  // Interventies is de kern: een grote kaart in de accentkleur; de andere stappen kleiner als groep ernaast (08-12-2026).
  const card=it=>`<button type="button" class="sc-card k-${it.k}${cur===it.k?' on':''}" data-r="${it.k}" aria-current="${cur===it.k?'page':'false'}">${ill(it.k)}<b>${esc(it[l][0])}</b><span class="sc-d" role="tooltip"><b>${esc(it[l][0])}</b>${esc(it.kort?it.kort[l]:it[l][1])}</span></button>`;
  const core=N.items.filter(it=>it.k==='ok'), rest=N.items.filter(it=>it.k!=='ok');
  return `<div class="sc-row" role="navigation" aria-label="${esc(u.nav)}">${core.map(card).join('')}<div class="sc-grp">${rest.map(card).join('')}</div><button type="button" class="sc-card k-ul" data-ul="1">${ill('ul')}<b>${esc(u.uitleg)}</b><span class="sc-d" role="tooltip"><b>${esc(u.uitleg)}</b>${esc(u.uitlegS)}</span></button></div>`; }
function putCards(host){ if(!host) return; const sig=cur+'|'+lang()+'|'+cmin, old=host.querySelector(':scope > .sc-row'); if(old&&old.dataset.sig===sig) return; if(old) old.remove(); host.insertAdjacentHTML('afterbegin',cardsHTML()); const row=host.firstElementChild; row.dataset.sig=sig; fitCards(row); }
// past de tekst niet meer in een tab, dan alleen de iconen (gecentreerd); de naam staat nog in de uitleg bij aanwijzen
function fitAll(){ document.querySelectorAll('.sc-row').forEach(fitCards); const R=EVR(); if(R) R.querySelectorAll('.sc-row').forEach(fitCards); }
let fitT=0; window.addEventListener('resize',()=>{ cancelAnimationFrame(fitT); fitT=requestAnimationFrame(fitAll); }); if(document.fonts) document.fonts.ready.then(fitAll);
function fitCards(row){ if(!row.isConnected||!row.getClientRects().length) return; const was=row.classList.contains('ic'); row.classList.remove('ic'); const over=[...row.querySelectorAll('.sc-card>b')].some(b=>b.scrollWidth>b.clientWidth+1); if(over||was) row.classList.toggle('ic',over); }
function placeCards(){
  if(cur==='ok') putCards(document.querySelector('#app .main'));
  else if(cur==='ev'){ const R=EVR(); putCards(R&&R.querySelector('#evmain .main')); }
  else if(T2EV[cur]){ const R=EVR(), pg=R&&R.getElementById(T2EV[cur]+'page'); putCards(pg&&(pg.querySelector(':scope > .layout > .main')||pg)); }
  else putCards($('sec-'+cur));
}
// gereedschap in de linkerkolom (ontwerpkader: 3D/Tabel en zoeken)
const okTools=document.createElement('div'); okTools.className='ftools';
function placeOkTools(){
  const app=$('app'); if(!app) return;
  const vs=app.querySelector('.mhead .vseg'), sl=app.querySelector('.mhead #sslot');
  if(vs&&!okTools.contains(vs)){ okTools.querySelectorAll('.vseg').forEach(x=>x!==vs&&x.remove()); okTools.prepend(vs); }
  if(sl&&!okTools.contains(sl)){ okTools.querySelectorAll('#sslot').forEach(x=>x!==sl&&x.remove()); okTools.append(sl); }
  const sc=app.querySelector('.layout.sc'), side=app.querySelector('#side'), mh=app.querySelector('.mhead');
  if(sc){ if(mh&&mh.firstChild!==okTools) mh.prepend(okTools); return; }
  if(!side) return;
  // zoekbalk onder de kop Filter
  const sh=side.querySelector(':scope > .sideh');
  if(sh){ if(sh.nextSibling!==okTools) sh.after(okTools); }
  else if(side.firstChild!==okTools) side.prepend(okTools);
}
// gereedschap in Instellingen (evaluatiekader: projectnaam en Bestand)
const evTools=document.createElement('div'); evTools.className='ftools evt';
function placeEvTools(){
  const R=EVR(); if(!R) return;
  const pn=R.querySelector('.mhead .ss-box'), dd=R.querySelector('.mhead .dd');
  if(pn&&!evTools.contains(pn)) evTools.append(pn);
  // Bestand als icoon in het titelvak, rechts naast het potlood
  const box=evTools.querySelector('.ss-box'), d2=dd||evTools.querySelector('.dd'); if(box&&d2&&d2.parentNode!==box) box.appendChild(d2);
  const side=R.getElementById('side'), sc=side&&side.closest('.layout.sc'), mh=R.querySelector('.mhead');
  const target=sc?mh:side; if(!target) return;
  if(sc){ if(evTools.parentNode!==mh) mh.appendChild(evTools); }
  else if(side.querySelector('#evpt')){ const pt=side.querySelector('#evpt'); if(evTools.parentNode!==pt) pt.appendChild(evTools); }
  else { const after=side.querySelector('.sideh'); if(after){ if(after.nextSibling!==evTools) after.after(evTools); } else if(side.firstChild!==evTools) side.prepend(evTools); }
}
function renderTB(){
  const l=lang(), u=N.ui[l], logos=document.querySelector('.head .logos');
  // logo's linken naar de organisaties (nieuw tabblad); de titel CKI Studio brengt je naar het startscherm (09-12-2026)
  rail.innerHTML=`<div class="tb-home">${logos?logos.innerHTML:''}</div>
    <div class="tb-mid"><h1 class="tb-title" id="tb-title"></h1><span class="tb-prj" id="tb-prj"></span></div>
    <span class="rl-sp"></span>
    <div class="rl-ut">
      <button type="button" class="rl-u tb-ul tb-vw" data-r="verant" title="${esc(u.verant)}" aria-haspopup="dialog">${ic('verant',19)}<span>${esc(u.verant)}</span></button>
      <button type="button" class="rl-u tb-ul tb-fb" data-r="fb" title="${esc(u.beta)}" aria-haspopup="dialog">${ic('chat',19)}<span>${esc(u.beta)}</span></button>
      ${window.TAALKEUZE===false?'':`<span class="tb-sep" aria-hidden="true"></span>
      <span class="tb-lw"><button type="button" class="tb-lang" data-ltog aria-haspopup="true" aria-expanded="false" title="${esc(u.lang)}">${l==='en'?'English':'Nederlands'}<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>
        <span class="tb-lm" role="menu" hidden>${[['nl','Nederlands'],['en','English']].map(([k,n])=>`<button type="button" role="menuitemradio" aria-checked="${k===l}" ${k===l?'data-lclose':'data-r="lang"'}>${n}</button>`).join('')}</span></span>`}
    </div>`;
  setTitle(); renderPrj(); placeOkTools(); placeCards();
}
// Projectmenu naast de titel (09-12-2026): naam van het project en opslaan, openen, downloaden en nieuw project,
// voor alle tabs. De gegevens zitten in het Evaluatiekader (04, window.EV); Mijn selectie in het Ontwerpkader (02, window.OK).
let prjOpen=false, prjAsk=false;
const PCHEV='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
function prjName(){ const u=N.ui[lang()]; return (window.EV&&EV.pname&&EV.pname())||u.prjNoName; }
function renderPrj(){ const w=$('tb-prj'); if(!w) return; const u=N.ui[lang()], nm=(window.EV&&EV.pname&&EV.pname())||'', sel=window.OK&&OK.cart?OK.cart().length:0;
  const it=(k,a,b,x='')=>`<button type="button" role="menuitem" data-pa="${k}"${x}>${esc(a)}<small>${esc(b)}</small></button>`;
  w.innerHTML=`<span class="tb-sl" aria-hidden="true">/</span><span class="tb-pw"><button type="button" class="tb-pb" data-prj aria-haspopup="true" aria-expanded="${prjOpen}" title="${esc(nm||u.prjNoName)}"><span>${esc(u.prj)}</span>${PCHEV}</button>
    <div class="tb-pm" role="menu"${prjOpen?'':' hidden'}>
      <label class="tb-pn"><span>${esc(u.prj)}</span><input type="text" data-prjname maxlength="60" autocomplete="off" value="${esc(nm)}" placeholder="${esc(u.prjPh)}"></label>
      ${it('json',u.prjSave,u.prjSaveS)}${it('open',u.prjOpen,u.prjOpenS)}
      <div class="tb-ph">${esc(u.prjDl)}</div>
      ${it('csv',u.prjCsv,u.prjCsvS)}${it('mki',u.prjMki,u.prjMkiS)}${it('png',u.prjPng,u.prjPngS)}${it('pdf',u.prjPdf,sel?u.prjPdfS:u.prjPdfNo,sel?'':' disabled')}
      <hr>
      ${prjAsk?`<div class="tb-pask" role="alertdialog"><b>${esc(u.prjNewT)}</b><span>${esc(u.prjNewP)}</span><div><button type="button" class="cbtn" data-pa="no">${esc(u.prjNo)}</button><button type="button" class="cbtn pri warn" data-pa="go">${esc(u.prjNewGo)}</button></div></div>`:it('new',u.prjNew,u.prjNewS)}
    </div></span>`; }
function prjSet(o){ prjOpen=o; if(!o) prjAsk=false; renderPrj(); if(o) $('tb-prj')?.querySelector('[data-prjname]')?.focus(); }
rail.addEventListener('click',e=>{ const w=e.target.closest('#tb-prj'); if(!w) return;
  if(e.target.closest('[data-prj]')){ prjSet(!prjOpen); return; }
  const b=e.target.closest('[data-pa]'); if(!b||b.disabled) return; const k=b.dataset.pa;
  if(k==='new'){ prjAsk=true; renderPrj(); $('tb-prj')?.querySelector('[data-pa="no"]')?.focus(); return; }
  if(k==='no'){ prjAsk=false; renderPrj(); return; }
  if(k==='go'){ prjSet(false); if(window.EV&&EV.act) EV.act('new'); return; }
  if(k==='pdf'){ prjSet(false); if(window.OK&&OK.pdf) OK.pdf(); return; }
  prjSet(false); if(window.EV&&EV.act) EV.act(k); });
rail.addEventListener('input',e=>{ const i=e.target.closest('[data-prjname]'); if(!i) return; if(window.EV&&EV.setPname) EV.setPname(i.value); });
rail.addEventListener('keydown',e=>{ if(e.target.closest('[data-prjname]')&&e.key==='Enter'){ prjSet(false); $('tb-prj')?.querySelector('[data-prj]')?.focus(); } });
document.addEventListener('pointerdown',e=>{ if(prjOpen&&!e.composedPath().some(x=>x.id==='tb-prj')) prjSet(false); },true);
document.addEventListener('keydown',e=>{ if(prjOpen&&e.key==='Escape'){ prjSet(false); $('tb-prj')?.querySelector('[data-prj]')?.focus(); } });
// naam of selectie veranderd in een ander onderdeel: label bijwerken (niet tijdens typen in het menu)
document.addEventListener('cki-project',()=>{ const i=$('tb-prj')?.querySelector('[data-prjname]'); if(i&&document.activeElement===i) return; renderPrj(); });
// titel in de bovenbalk: altijd dezelfde, voor alle onderdelen
function setTitle(){ const t=$('tb-title'); if(!t) return; const h=`<button type="button" class="tb-tbtn" data-r="home" title="${esc(N.ui[lang()].home)}"><span class="ckis"><b>CKI</b> <i>Studio</i></span></button><sup class="ckiv" data-fh="ver" tabindex="0">v1</sup>`; if(t.innerHTML!==h) t.innerHTML=h; }
if(TB()){
  const st=document.createElement('style'); st.textContent=CARDCSS; document.head.appendChild(st);
  const R=EVR(); if(R){ const s2=document.createElement('style'); s2.textContent=CARDCSS+`#seg{display:none!important}
.ftools.evt{display:flex;flex-direction:column;gap:8px;padding:0 0 14px;margin:0 0 4px;border-bottom:1px solid #e4dfd6}
.ftools.evt .ss-box{width:100%;height:40px;flex:none;align-self:stretch}.layout:not(.sc) .mhead{display:none}.ss-box .dd{flex:none;display:flex}.ss-box #fileB{width:28px;height:28px;min-width:0!important;padding:0;border:1px solid #cfc8bc;border-radius:4px;justify-content:center;background:#fff}.ss-box #fileB span{display:none}.ss-box #fileB:hover{border-color:#eb5e28;color:#eb5e28}.ss-box .ddm{left:auto;right:0}
.mhead .ftools.evt{flex-direction:row;border:0;padding:0;margin:0}.mhead .ftools.evt .ss-box{width:300px}`; R.appendChild(s2);
    new MutationObserver(()=>{ placeEvTools(); if(EVTABS.includes(cur)) placeCards(); }).observe(R,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
    R.addEventListener('click',e=>{ const c=e.target.closest('.sc-card[data-r]'); if(c) go(c.dataset.r); if(e.target.closest('.sc-card[data-ul]')) openUitleg(); }); placeEvTools(); }
  new MutationObserver(()=>{ placeOkTools(); if(cur==='ok') placeCards(); }).observe($('app'),{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  new MutationObserver(setTitle).observe($('uh1'),{childList:true,subtree:true,characterData:true});
  document.addEventListener('click',e=>{ const c=e.target.closest('.sc-card[data-r]'); if(c&&!c.closest('#ev-host')) go(c.dataset.r); if(e.target.closest('.sc-card[data-ul]')) openUitleg(); });
  // taalkeuze als uitklapmenu in de bovenbalk
  document.addEventListener('click',e=>{
    const m=rail.querySelector('.tb-lm'), b=rail.querySelector('[data-ltog]'); if(!m||!b) return;
    const open=v=>{ m.hidden=!v; b.setAttribute('aria-expanded',v); };
    if(e.target.closest('[data-ltog]')) open(m.hidden);
    else if(!e.target.closest('.tb-lm')||e.target.closest('[data-lclose]')) open(false);
  });
  document.addEventListener('keydown',e=>{ const m=rail.querySelector('.tb-lm'); if(e.key==='Escape'&&m&&!m.hidden){ m.hidden=true; rail.querySelector('[data-ltog]').setAttribute('aria-expanded',false); } });
  { const g2=go; go=k=>{ g2(k); setTitle(); placeCards(); placeOkTools(); }; }
  // instructies in het 3D-vlak (vervangt de tekst onderin het filter) en de knop Toon tabel
  const BUB=(z=18)=>`<svg class="bub" width="${z}" height="${z}" viewBox="0 0 24 24" aria-hidden="true"><path class="bl" d="M12 3.2a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2v.5h5.2v-.5c0-.8.4-1.5 1-2A6 6 0 0 0 12 3.2z" fill="none"/><path d="M9 17.5h6M10 20.5h4M12 3.2a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2v.5h5.2v-.5c0-.8.4-1.5 1-2A6 6 0 0 0 12 3.2z" fill="none" stroke="#eb5e28" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  let insOff=false; try{ insOff=sessionStorage.getItem('chvac-ins-off')==='1'; }catch(e){}
  document.addEventListener('click',e=>{ if(e.target.closest('.tb-ins-x')){ insOff=true; try{ sessionStorage.setItem('chvac-ins-off','1'); }catch(x){} okExtras(); } });
  function okExtras(){
    const app=$('app'), st=app&&app.querySelector('.stage'), l=lang(), u=N.ui[l];
    if(st){
      const hasF=/\bf-(heating|cooling|ventilation)\b/.test(st.className), pop=st.querySelector('#pop'), open=pop&&!pop.hidden&&pop.dataset.mode!=='search';
      let ins=st.querySelector('.tb-ins'); if(!ins){ ins=document.createElement('div'); ins.className='tb-ins'; st.appendChild(ins); }
      const html=!hasF?'':open?`${BUB(18)}<span>${esc(u.insP)}</span>`:`${BUB(18)}<span>${esc(u.insH)}</span>`;
      const sig=(hasF?1:0)+'|'+(open?1:0)+'|'+l; if(ins.dataset.sig!==sig){ ins.dataset.sig=sig; ins.innerHTML=html+(html?`<button type="button" class="tb-ins-x" aria-label="${esc(u.close)}" title="${esc(u.close)}"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`:''); }
      const show=hasF&&!insOff; if(ins.hidden!==!show) ins.hidden=!show; const ih=show?(ins.offsetHeight+10)+'px':'0px'; if(st.style.getPropertyValue('--insh')!==ih) st.style.setProperty('--insh',ih);
      let act=st.querySelector('.tb-act'); if(!act){ act=document.createElement('div'); act.className='tb-act'; st.appendChild(act); }
      let tt=act.querySelector('.tb-tt'); if(!tt){ tt=document.createElement('button'); tt.type='button'; tt.className='tb-tt'; tt.dataset.view='table'; act.prepend(tt); }
      const cb=$('cartBtn'); if(cb&&cb.parentNode!==act){ act.appendChild(cb); } if(cb&&cb.hidden) cb.hidden=false;
      const tl=`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16M15 4v16"/></svg><span>${esc(u.toTable)}</span>`;
      if(tt.dataset.l!==l){ tt.dataset.l=l; tt.innerHTML=tl; }
      const right=pop&&!pop.hidden&&innerWidth>700?pop.offsetWidth+16:16; if(act.style.right!==right+'px') act.style.right=right+'px';
    }
    const tabs=app&&app.querySelector('#ptabs');
    if(tabs&&!tabs.querySelector('.tb-t3')){ const b=document.createElement('button'); b.type='button'; b.className='tb-t3'; b.dataset.view='3d'; b.innerHTML=`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 9.5V20h14V9.5"/></svg><span>${esc(u.to3d)}</span>`; tabs.appendChild(b); }
    if(tabs){ const cb=$('cartBtn'); if(cb&&cb.parentNode!==tabs) tabs.appendChild(cb); if(cb&&cb.hidden) cb.hidden=false; }
  }
  // lampjes bij de filtergroepen en bij Toon link met BREEAM-NL: uitleg verschijnt bij aanwijzen (zoals bij de tabs)
  const fiPop=document.createElement('div'); fiPop.className='fi-pop'; fiPop.hidden=true; fiPop.setAttribute('role','tooltip'); document.body.appendChild(fiPop);
  function filterInfo(){
    const side=document.querySelector('#app #side'); if(!side||!N.filterInfo) return; const tx=N.filterInfo[lang()];
    side.querySelectorAll('section').forEach(sec=>{
      const k=sec.querySelector('[data-u]')?'u':sec.querySelector('[data-b],[data-ta]')?'b':sec.querySelector('[data-f],[data-tf]')?'f':sec.querySelector('.ck[data-g="l"]')?'l':sec.querySelector('[data-brtog]')?'br':null;
      const h=sec.querySelector('.sh h3'); if(!k||!tx[k]||!h||h.querySelector('.fi-i')) return;
      h.insertAdjacentHTML('beforeend',`<span class="fi-i" data-fi="${k}" tabindex="0" role="img" aria-label="${esc(tx[k][0])}">${BUB(17)}</span>`);
    });
    // lampje bij de kolomkop R-strategie: herkomst van het model (Potting e.a., 2017)
    document.querySelectorAll('#app table.mx th[data-rs]').forEach(th=>{ if(!tx.rs||th.querySelector('.fi-i')) return;
      th.insertAdjacentHTML('beforeend',` <span class="fi-i" data-fi="rs" tabindex="0" role="img" aria-label="${esc(tx.rs[0])}">${BUB(15)}</span>`); });
    // lampje bij elke R-strategie in de tabel (uitleg uit 'Teksten webtool' van Sasja)
    document.querySelectorAll('#app table.mx th[data-st]').forEach(th=>{ const k='st_'+th.dataset.st; if(!tx[k]||th.querySelector('.fi-i')) return;
      th.insertAdjacentHTML('beforeend',` <span class="fi-i" data-fi="${k}" tabindex="0" role="img" aria-label="${esc(tx[k][0])}">${BUB(15)}</span>`); });
    const bc=document.querySelector('#app .brchk'); if(bc&&tx.br&&bc.dataset.fh!=='br') bc.dataset.fh='br';
  }
  let fiT=0;
  const fiShow=b=>{ clearTimeout(fiT); fiT=setTimeout(()=>{ const k=b.dataset.fi||b.dataset.fh, [h,p]=N.filterInfo[lang()][k];
    fiPop.dataset.k=k; fiPop.innerHTML=`<b>${esc(h)}</b><p>${esc(p)}</p>`; fiPop.hidden=false;
    const r=b.getBoundingClientRect(); fiPop.style.left=Math.max(8,Math.min(innerWidth-300,r.left-(b.dataset.fh?0:8)))+'px'; const hh=fiPop.offsetHeight; fiPop.style.top=((k==='br'||r.bottom+8+hh>innerHeight-8)?Math.max(8,r.top-8-hh):r.bottom+8)+'px'; },250); };
  const fiHide=()=>{ clearTimeout(fiT); fiPop.hidden=true; };
  document.addEventListener('mouseover',e=>{ const b=e.target.closest('[data-fi],[data-fh]'); if(b) fiShow(b); });
  document.addEventListener('mouseout',e=>{ const b=e.target.closest('[data-fi],[data-fh]'); if(b&&!b.contains(e.relatedTarget)) fiHide(); });
  document.addEventListener('focusin',e=>{ const b=e.target.closest('[data-fi],[data-fh]'); if(b) fiShow(b); });
  document.addEventListener('focusout',e=>{ if(e.target.closest('[data-fi],[data-fh]')) fiHide(); });
  // klikken op een lampje doet niets (ook het vinkje niet omzetten); op een aanraakscherm toont het wel de uitleg
  document.addEventListener('click',e=>{ const b=e.target.closest('[data-fi]'); if(b){ e.stopPropagation(); e.preventDefault(); fiShow(b); } },true);
  addEventListener('scroll',fiHide,{passive:true});
  // lampje onder het plusje bij elke interventie: opent Meer details
  function ivLamps(){
    const lb=lang()==='en'?'More details':'Meer details';
    document.querySelectorAll('#pop .ivrow').forEach(r=>{ if(r.querySelector('.ivl')) return; const iv=r.querySelector('.iv'), ap=r.querySelector('.apb'); if(!iv||!ap) return;
      ap.insertAdjacentHTML('afterend',`<button type="button" class="apb ivl" data-more="${iv.dataset.i}" aria-label="${lb}" title="${lb}">${BUB(16)}</button>`); });
  }
  new MutationObserver(()=>{ filterInfo(); ivLamps(); }).observe($('app'),{childList:true,subtree:true}); filterInfo(); ivLamps();
  new MutationObserver(okExtras).observe($('app'),{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden']});
  addEventListener('resize',okExtras); okExtras();
  tbReady=true; render();
}

// melding bij binnenkomst: wijst naar Uitleg, verdwijnt bij de eerste klik
let hintShown=false;
function showHint(){
  if(hintShown||document.body.classList.contains('cv-open')) return; hintShown=true;
  // de tabrij wordt opnieuw opgebouwd: zoek steeds de zichtbare kaart Uitleg (ook in het Evaluatiekader), anders staat de hint linksboven
  const find=()=>{ const R=EVR(), all=[rail.querySelector('.rl-it[data-r="uitleg"]'),...document.querySelectorAll('.sc-card[data-ul]'),...(R?R.querySelectorAll('.sc-card[data-ul]'):[])].filter(Boolean); return all.find(x=>x.getClientRects().length&&x.getBoundingClientRect().width>0); };
  let it=find(); if(!it) { hintShown=false; return; }
  const h=document.createElement('div'); h.className='rl-hint'; h.setAttribute('role','status');
  h.innerHTML=`<span class="ic">${ic('uitleg',18)}</span><span>${N.ui[lang()].hint}</span>`;
  document.body.appendChild(h);
  const place=()=>{ if(!it.isConnected||!it.getClientRects().length) it=find()||it; const r=it.getBoundingClientRect(), narrow=TB()||innerWidth<=900;
    if(narrow){ h.classList.add('dn'); const x=Math.max(8,Math.min(innerWidth-h.offsetWidth-12,r.left)); h.style.left=x+'px'; h.style.top=(r.bottom+12)+'px'; h.style.setProperty('--ax',Math.round(Math.max(14,Math.min(h.offsetWidth-26,r.left+r.width/2-x-6)))+'px'); }
    else { h.classList.remove('dn'); h.style.left=(r.right+14)+'px'; h.style.top=(r.top+r.height/2-h.offsetHeight/2)+'px'; } };
  place(); setTimeout(place,400); requestAnimationFrame(()=>h.classList.add('on'));
  const off=e=>{ document.removeEventListener('pointerdown',off,true); removeEventListener('resize',place);
    const onHint=e&&e.target&&e.target.closest&&e.target.closest('.rl-hint');
    h.classList.remove('on'); setTimeout(()=>h.remove(),200);
    if(onHint) setTimeout(openUitleg,0); };
  document.addEventListener('pointerdown',off,true); addEventListener('resize',place);
  // verdwijnt ook vanzelf na 6 seconden of bij scrollen, zodat hij niet over knoppen blijft liggen (09-12-2026)
  const tm=setTimeout(()=>{ if(h.isConnected) off(); },6000);
  addEventListener('scroll',()=>{ clearTimeout(tm); if(h.isConnected) off(); },{once:true,passive:true});
}
// tonen zodra het startscherm sluit (of meteen, als dat al dicht is)
new MutationObserver(()=>{ if(!document.body.classList.contains('cv-open')) setTimeout(showHint,350); }).observe(document.body,{attributes:true,attributeFilter:['class']});
if(!document.body.classList.contains('cv-open')) setTimeout(showHint,600);
})();
