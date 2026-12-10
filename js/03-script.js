(function(){if(window.betaToggle)return;
/* 10-12-2026: geen e-mailadressen meer, maar een link naar het feedbackformulier */
var T={nl:['Deze tool is nog in ontwikkeling.','Heb je feedback of ideeën? Laat het ons weten via het feedbackformulier.','Feedbackformulier openen'],en:['This tool is still in development.','Have feedback or ideas? Let us know through the feedback form.','Open feedback form']},open=null;
function close(){if(!open)return;var p=open.querySelector('.betapop');if(p)p.remove();var b=open.querySelector('button');if(b)b.setAttribute('aria-expanded','false');open=null;}
window.betaToggle=function(b){var w=b.parentNode;if(!w.classList.contains('betaw')){w=document.createElement('span');w.className='betaw';b.parentNode.insertBefore(w,b);w.appendChild(b);}if(open===w){close();return;}close();
var lb=w.parentNode.querySelector('.lang,#lang,#cv-lang'),l=lb&&lb.textContent.trim().toLowerCase()==='nl'?'en':'nl',t=T[l];
var p=document.createElement('div');p.className='betapop';p.setAttribute('role','dialog');
var fu=(window.CHVAC_NAV&&CHVAC_NAV.fbForm)||'https://form.jotform.com/263362044415047';
p.innerHTML='<p>'+t[0]+'</p><p>'+t[1]+'</p><p class="betac"><a class="betafb" href="'+fu+'" target="_blank" rel="noopener">'+t[2]+'</a></p>';
var fa=p.querySelector('.betafb');if(fa)fa.addEventListener('click',function(e){if(window.CKI_FB){e.preventDefault();close();window.CKI_FB();}});
w.appendChild(p);var r=p.getBoundingClientRect();if(r.left<12){p.style.right='auto';p.style.left=(12-w.getBoundingClientRect().left)+'px';}b.setAttribute('aria-expanded','true');open=w;};
document.addEventListener('pointerdown',function(e){if(open&&e.composedPath().indexOf(open)<0)close();},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});})();
