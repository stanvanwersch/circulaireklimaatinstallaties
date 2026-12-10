(()=>{
const RT=document.getElementById('ev-host').attachShadow({mode:'open'});
RT.appendChild(document.getElementById('ev-tpl').content.cloneNode(true));
const $=id=>RT.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const COLORS=['#5f5b55','#3f51b5','#eb5e28','#1f7a5c','#9b2c6f','#a87700'];
const MAXC=6;
const CAT={
  circ:{nl:'Circulaire aspecten',en:'Circular aspects',hex:'#cbe8bd',t:'#2f6b2f'},
  comf:{nl:'Comfortaspecten',en:'Comfort aspects',hex:'#f7c9ad',t:'#9a4615'},
  fin:{nl:'Financiële aspecten',en:'Financial aspects',hex:'#cfd4ec',t:'#3f4a96'},
  oth:{nl:'Overige aspecten',en:'Other aspects',hex:'#e9e8e6',t:'#5f5b55'}
};
const CATS=['circ','comf','fin','oth'];
const A=[
 ['circ','Verminderen|materiaalgebruik','Reduce|material use','Hoeveel materiaal vraagt het concept over het hele tijdsframe, inclusief vervangingen? Behouden van aanwezige onderdelen telt mee.','How much material does the concept need over the whole time frame, including replacements? Keeping existing parts counts.'],
 ['circ','Selectie van lage|impact materialen','Select low-|impact materials','Hebben de toegepaste materialen een lage milieu-impact, bijvoorbeeld hergebruikt, gerecycled of biobased?','Do the materials used have a low environmental impact, e.g. reused, recycled or bio-based?'],
 ['circ','Toepassen|herbruikbare materialen','Apply reusable|materials','Kunnen onderdelen na gebruik opnieuw worden ingezet?','Can parts be used again after their first use?'],
 ['circ','Verminderen|energiegebruik','Reduce|energy use','Hoe laag is het energiegebruik in de gebruiksfase?','How low is energy use during operation?'],
 ['circ','Verbeteren|robuustheid','Improve|robustness','Hoe goed is het systeem bestand tegen slijtage, storingen en veranderend gebruik?','How well does the system withstand wear, failures and changing use?'],
 ['circ','Optimaliseren|losmaakbaarheid','Optimise|demountability','Zijn onderdelen eenvoudig en zonder schade los te maken?','Can parts be taken apart easily and without damage?'],
 ['circ','Optimaliseren|modulariteit','Optimise|modularity','Is het systeem opgebouwd uit uitwisselbare of uitbreidbare modules?','Is the system made of interchangeable or extendable modules?'],
 ['circ','Verminderen|kritieke grondstoffen','Reduce critical|raw materials','Hoe weinig kritieke grondstoffen bevat het concept?','How few critical raw materials does the concept contain?'],
 ['circ','Verminderen|transportbehoefte','Reduce|transport needs','Hoe weinig transport vragen levering, onderhoud en vervanging?','How little transport do delivery, maintenance and replacement require?'],
 ['comf','Verbeteren|thermisch comfort','Improve|thermal comfort','Hoe goed is het thermisch comfort, in winter én zomer?','How good is thermal comfort, in winter and summer?'],
 ['comf','Verbeteren akoestisch|comfort','Improve|acoustic comfort','Hoe stil is het systeem voor gebruikers en omwonenden?','How quiet is the system for occupants and neighbours?'],
 ['comf','Verbeteren|luchtkwaliteit','Improve|air quality','Hoe goed is de binnenluchtkwaliteit (ventilatie, CO₂, vocht)?','How good is indoor air quality (ventilation, CO₂, humidity)?'],
 ['fin','Verminderen|investeringskosten','Reduce|investment costs','Hoe laag zijn de investeringskosten van de ingreep?','How low is the investment cost of the intervention?'],
 ['fin','Verminderen|energiekosten','Reduce|energy costs','Hoe laag zijn de energiekosten over het tijdsframe?','How low are energy costs over the time frame?'],
 ['fin','Verminderen|onderhoudskosten','Reduce|maintenance costs','Hoe laag zijn onderhouds- en vervangingskosten over het tijdsframe?','How low are maintenance and replacement costs over the time frame?'],
 ['oth','Verhogen|onderhoudsgemak','Improve ease|of maintenance','Hoe eenvoudig zijn inspectie, onderhoud en reparatie?','How easy are inspection, maintenance and repair?'],
 ['oth','Verhogen gebruiks-|vriendelijkheid','Improve user-|friendliness','Hoe eenvoudig is het systeem in gebruik voor bewoners?','How easy is the system to use for occupants?'],
 ['oth','Aangeboden|garantie','Offered|warranty','Welke garantie biedt de leverancier op product en prestatie?','What warranty does the supplier give on product and performance?']
].map(([c,nl,en,hnl,hen],i)=>({i,c,nl,en,hnl,hen}));
const N=A.length;

const T={
 nl:{langBtn:'en',langT:'English',pname:'Evaluatiekader circulaire klimaatinstallaties',
  h1:'Vergelijk installatieconcepten <em>op circulariteit, comfort en kosten</em>',
  vRadar:'Radar',vTable:'Tabel',pnPh:'Naam van het project',ex:'voorbeeld',file:'Bestand',
  fNew:'Leeg beginnen',fNewS:'Alle invoer wissen',fEx:'Voorbeeld laden',fExS:'Het voorbeeld uit het Excel-sjabloon',fOpen:'Openen…',fOpenS:'Een opgeslagen .json-bestand laden',
  fJson:'Evaluatie opslaan (.json)',fJsonS:'Later weer te openen met ‘Openen’',fPng:'Radardiagram als PNG',fPngS:'Afbeelding met legenda, voor rapportages',fSvg:'Radardiagram als SVG',fSvgS:'Schaalbaar, voor InDesign of Illustrator',fCsv:'Scores als CSV',fCsvS:'Opent in Excel, zelfde opbouw als het sjabloon',
  filter:'Instellingen',foldS:'Instellingen inklappen',hz:'Tijdsframe',years:'jaar',other:'Anders',concepts:'Concepten',addC:'+ Concept toevoegen',aspects:'Aspecten',clear:'Wissen',catsN:'categorieën',
  inv:'Bestaande installaties',invEdit:'Bewerken',invNone:'Nog geen onderdelen ingevuld.',
  shint:'Klik op een concept bovenin om het te openen; het bolletje ervoor zet het aan of uit in het diagram. Filter op aspecten met de categorieën onderin. Met een concept geopend sleep je een punt om te scoren.',
  all:'Toon tabel',ref:'Referentie',alt:'Alternatief',avgL:'gemiddeld',scored:n=>n+'/'+N+' gescoord',
  name:'Naam',desc:'Beschrijving',descPh:'Wat wordt geplaatst, behouden en hoe vaak vervangen?',keep:'Behouden aanwezige onderdelen',noInv:'Vul eerst de bestaande installaties in.',
  vsRef:'Ten opzichte van de referentie',better:'Grootste winst',worse:'Grootste verlies',noDiff:'Scoor de referentie en dit concept om de verschillen te zien.',
  rmC:'Concept verwijderen',close:'Sluiten',editC:'Naam en beschrijving bewerken',hideC:'Verbergen in diagram',showC:'Tonen in diagram',allA:'Alle aspecten',hideP:'Paneel naar rechts schuiven',showP:'Paneel tonen',
  toOK:'Bekijk interventies',fromOK:n=>'Gemaakt van '+n+' interventie'+(n===1?'':'s')+' uit Mijn selectie.',srcT:'Interventies in dit concept',addedC:'Concept gemaakt van je selectie',maxC:'Er kunnen maximaal 6 concepten zijn',
  aspScores:'Scores per concept',note:'Toelichting',notePh:'Waarom deze scores? Aannames, bronnen, twijfels…',
  invT:'Bestaande installaties',invS:'Wat is er aanwezig en hoelang kan het nog mee?',
  pas:'Passieve maatregelen',fnG:'Functie',other2:'Overige onderdelen',lifeT:'Levensduur invullen',
  fnL:{h:'Verwarmen',c:'Koelen',v:'Ventileren'},bv3d:'Toon 3D-gebouw',allF:'Alle onderdelen',selT:'Selecteer gebouwtype',selF:'Selecteer functie',allFn:'Alle functies',okH:'Circulaire interventies',okN:n=>n===1?'1 interventie':n+' interventies',okGoT:'Bekijk de circulaire interventies voor dit onderdeel',okBoxH:'Circulaire interventies',okBoxP:'Bekijk welke interventies bij dit onderdeel passen, met het oog op de resterende levensduur.',okC:'Interventies in dit concept',okCS:'Kies uit Mijn selectie welke circulaire interventies bij dit concept horen. Vul daarna hieronder de installaties in en beoordeel het concept in het radardiagram.',okAdd:'Uit Mijn selectie',okGo:'Interventies zoeken',okNone:'Mijn selectie is nog leeg. Zet bij Interventies met de + interventies in je selectie.',okRm:'Uit dit concept halen',okOpenT:'Meer over deze interventie',okInC:n=>n===1?'1 interventie':n+' interventies',miOk0:'Aan dit concept zijn nog geen interventies gekoppeld.',miOkGo:'Kies ze bij Vergelijken',addB:'Toevoegen',bvtab:'Toon overzicht',btI:'Kies het type gebouw. Het 3D-gebouw past zich daarop aan: een woning of een kantoor.',bfI:'Kies links in het filter het type gebouw. Standaard zie je alle functies: passieve maatregelen, verwarmen, koelen en ventileren. Wil je er minder zien, klik dan de functies uit die je niet invult. De naam van het project en Nieuw project vind je bovenin onder Project.',bview:'Weergave',partH:'Onderdeel',instH:'Installatie',missT:'nog niet ingevuld',
  slotL:{T:'Type systeem',O:'Opwekking type',D:'Distributie',A:'Afgifte type',R:'Regeling'},
  oth:'Overig…',othPh:'Eigen invulling',othAdd:'Toevoegen',ddDone:'Klaar',chipT:'Klik om de levensduur in te vullen',
  addT:'toevoegen',popS:'Vink een of meer opties aan, of vul zelf iets in bij ‘Overig’.',lifeQ:'levensduur',
  biName:'Bestaande installaties',biH1:'Breng de <em>bestaande installaties</em> in kaart',
  biS:'Breng in het geval van renovatie eerst in kaart wat er in het huidige gebouw aan installaties aanwezig is en hoelang onderdelen naar schatting nog mee kunnen. Klik op het plusje om onderdelen toe te voegen en klik op een onderdeel om de resterende levensduur in te vullen. Bij ‘Vergelijken’ wordt hiermee per concept berekend hoe vaak onderdelen geplaatst of vervangen moeten worden. Ga in het geval van nieuwbouw meteen door naar <button type="button" class="lnk inl" data-tool2="ok">Interventies</button>.',
  lifeL:'Levensduur',remL:'Resterende levensduur',remQ:'restlevensduur',remS:n=>'nog '+n+' jaar',chipR:'Klik om de resterende levensduur in te vullen',
  noInt:'Geen ingreep',projH:'Project',conH:'Concept',instsH:'Installaties',instN:n=>n?n+' ingevuld':'nog niets ingevuld',okH2:'Interventies',okNo2:'Nog geen interventies gekozen',icL:'Installaties per concept',icS:h=>'Vul per concept de installatie en de levensduur van onderdelen in. Aantallen gelden voor het tijdsframe van '+h+' jaar.',
  copyBI:'+ Bestaande installaties overnemen',biNone:'Nog geen bestaande installaties ingevuld.',toBI:'Bestaande installaties invullen',toOK2:'Verder naar Ontwerpen',toEV:'Naar Vergelijken',
  bxF:'Filter',bxFo:'Filter inklappen',bxV:'Weergave',bx3:'3D-gebouw',bxT:'Tabel',fnH:'Functie',bxFn:'Functies',
  // 10-12-2026: uitleg bij de filters (lampjes) en het doel van elke pagina (pop-up bij het eerste bezoek en onder Hoe werkt dit?)
  fiBt:'Kies het type gebouw: woning of kantoor. Daarmee kies je welke installaties in de keuzelijsten staan en welke circulaire interventies erbij passen.',
  fiBf:'Standaard zie je alle functies: passieve maatregelen, verwarmen, koelen en ventileren. Klik een functie uit als je die niet invult; zo blijft de tabel overzichtelijk.',
  fiMv:'Per jaar deelt de MKI door het tijdsframe, zodat je concepten met verschillende levensduren eerlijk vergelijkt. Totaal toont de MKI over het hele tijdsframe.',
  fiMc:'Zet een concept uit om het te verbergen in de tijdlijn en in de kolommen. De berekening verandert niet.',
  fiMh:'Het aantal jaren dat het gebouw na de ingreep nog gebruikt wordt. Hoe langer, hoe vaker onderdelen vervangen worden. Dit is hetzelfde tijdsframe als bij Vergelijken.',
  fiMp:'Hoeveel onderdelen per concept al een NMD-kaart hebben. Zonder kaart telt een onderdeel nog niet mee in de MKI.',
  inH:{bi:'Wat doe je bij Huidige installaties?',ev:'Wat doe je bij Vergelijken?',mi:'Wat doe je bij Milieu-indicatie?'},
  inP:{bi:'Hier leg je vast welke installaties er nu in het gebouw staan en hoe lang ze nog meegaan. Dat is het vertrekpunt voor de rest van de tool: bij Vergelijken en Milieu-indicatie wordt daarmee berekend wat je kunt behouden en wanneer onderdelen vervangen moeten worden.',
    ev:'Hier vergelijk je installatieconcepten met elkaar: Geen ingreep (het huidige concept behouden) tegenover een of meer alternatieven. Het radardiagram zet de concepten naast elkaar op circulaire aspecten, comfort, kosten en overige aspecten.',
    mi:'Hier zie je een indicatie van de milieu-impact (MKI) van je concepten. Je koppelt aan elk onderdeel een NMD-kaart uit de Nationale Milieudatabase; de tool rekent de MKI uit over het tijdsframe, inclusief vervangingen.'},
  inS:{bi:['Kies links het type gebouw.','Vul per onderdeel de installatie en de resterende levensduur in, of voeg een installatie toe onder de tabel.','Ga daarna naar Vergelijken. Bij nieuwbouw sla je deze stap over en begin je bij Interventies.'],
    ev:['Kies links een concept, of voeg er bovenaan een toe met de +.','Leg onder Installaties vast welke installaties dat concept heeft: wat blijft, wat vervangen wordt en wat nieuw komt.','Beoordeel de concepten en vergelijk ze in het radardiagram of de tabel.'],
    mi:['Klik bij een concept op een installatie.','Kies rechts een NMD-kaart en vul het aantal in.','Vergelijk de MKI van de concepten met Geen ingreep.']},
  inOk:'Begrepen',inStep:'Zo werkt het',
  cpH:'Welk concept vul je in?',cpP:'Geef per concept aan welke installaties blijven, vervangen worden of nieuw zijn. Het diagram rechts vergelijkt de concepten.',cpAdd:'Concept',instP:(a,n)=>a+' van '+n+' ingevuld',stg:{z:'blijft','':'vervangen',n:'nieuw'},cpEmpty:'Dit concept is nog leeg. Begin met de huidige installaties en pas daarna aan wat verandert.',
  nmdT:'NMD-kaart',nmdP:'Een productkaart uit de Nationale Milieudatabase (NMD) met de milieugegevens van een product: de MKI per stuk, meter of vierkante meter en de levensduur. In deze tool staan de installatietechnische kaarten.',
  bname:'Naam gebouw',bnamePh:'Bijv. Kantoor Stationsplein',btype:'Type gebouw',BT:{app:'Meergezinswoning',rij:'Eensgezinswoning',kan:'Kantoor'},bside:'Gebouw',bfold:'Gebouw inklappen',
  popSb:'Vink een of meer opties aan en vul direct de resterende levensduur in.',biHave:'In het gebouw',biNone:'Nog niets toegevoegd.',biAdd:'Installatie toevoegen',bnPick:'Kies een installatie',biAddP:'Maatregel toevoegen',biPickP:'Kies de maatregel.',biPick:'Kies het type. Zit er al een van hetzelfde type in het gebouw, dan komt er een bij.',biN:n=>n+' aanwezig',biRem:'Resterende levensduur',popSc:'Vink een of meer opties aan en vul direct de levensduur in.',
  mi:{name:'Milieu-indicatie',noCard:'Nog geen kaart',stays:'Blijft aanwezig',collapse:'Inklappen',card:'NMD-kaart',
   zRel:n=>'Passend: '+n,zHvac:'Klimaatinstallaties',zAll:'Alle installatiekaarten',zoomL:'Zoom in of uit',
   noRel:n=>'Er zijn geen NMD-kaarten specifiek voor ‘'+n+'’. Hieronder een bredere selectie; zoom verder uit voor meer kaarten.',
   pickH:'Kies een NMD-kaart',warnList:'Nog niet compleet:',fold:'Inklappen',unfold:'Uitklappen',
   noteEb:'Let op',noteT:'Kijk verder dan alleen de MKI',
   noteB:'<p>De MKI-indicatie laat de milieu-impact van de gekozen producten zien, maar zegt niet alles over hoe circulair een concept is.</p><p>Weeg bij het kiezen van een concept ook de andere aspecten uit het radardiagram mee, zoals losmaakbaarheid, modulariteit, robuustheid, kritieke grondstoffen, comfort en kosten.</p>',
   noteOk:'Begrepen',noteEv:'Weeg deze aspecten af in het radardiagram.',noteS:'Weeg ook de andere circulaire aspecten mee, zoals losmaakbaarheid, robuustheid en modulariteit.',
   enT:'Vergelijk ook energie en emissies',enS:'Vergelijk ook het energiegebruik en de resulterende emissies van de verschillende concepten.',
   manual:n=>'‘'+n+'’ is handmatig ingevoerd, daarom kunnen er geen passende kaarten worden getoond. Selecteer zelf een geschikte kaart in de bredere categorie hieronder, of zoom verder uit.',h1:'Een eerste <em>milieu-indicatie</em> per concept',
   mkiEx:'De milieukostenindicator (MKI) drukt de milieu-impact van een product over de hele levenscyclus uit in één getal, in euro’s. Alle milieueffecten, zoals klimaatverandering, uitputting van grondstoffen en verzuring, worden omgerekend naar de kosten die nodig zouden zijn om die schade te voorkomen. Hoe lager de MKI, hoe kleiner de milieu-impact.',
   disc:()=>'Let op: de MKI-waarden zijn indicatief. Ze zijn gebaseerd op de NMD-data van '+nmdDate()+'. Latere wijzigingen in de Nationale Milieudatabase zijn hier niet in verwerkt.',
   intro:(mki,nmd)=>'Maak een schatting van de '+mki('milieukostenindicator (MKI)')+' van je opgestelde concepten voor het tijdsframe waarvoor je ontworpen hebt. Koppel aan elk onderdeel van de concepten een passende milieuverklaring uit de '+nmd('NMD-database')+' en vul het aantal, het aantal plaatsingen en eventuele schaling in. Een suggestie voor het aantal plaatsingen van installaties wordt gegeven op basis van het gedefinieerde tijdsframe, eventuele restlevensduur van aanwezige installaties en de levensduur volgens de NMD-kaarten.',
   ph:{O:'Opwekking',D:'Distributie',A:'Afgifte',R:'Regeling',T:'Type systeem',p:'Passieve maatregelen'},other:'Overige onderdelen',
   pick:'Kaart kiezen',change:'Wijzigen',ready:'Gereed',none:'Geen kaart nodig',noneOn:'Geen kaart nodig',undoNone:'Toch een kaart kiezen',rmCard:'Kaart verwijderen',
   qty:'Aantal',qtyQ:'aantal?',rep:'Aantal plaatsingen',repQ:'plaatsingen?',own:'Zelf ingevuld.',sugBack:v=>'Terug naar de suggestie ('+v+')',
   sugT:s=>s.v==null?'Deze NMD-kaart heeft geen levensduur. Vul het aantal plaatsingen zelf in.':s.v===0?'Suggestie: 0, de bestaande installatie gaat het hele tijdsframe mee.'
     :'Suggestie: ('+s.hz+' jaar tijdsframe'+(s.rem?' − '+s.rem+' jaar restlevensduur bestaande installatie':'')+') / '+s.Lc+' jaar levensduur NMD-kaart = '+(+s.raw.toFixed(2)).toLocaleString('nl-NL')+', naar boven afgerond '+s.v+'. Je kunt dit aanpassen.',noNew:'Geen nieuwe plaatsing, geen kaart nodig',
   nUnk:'aantal plaatsingen onbekend, 1 keer gerekend',times:n=>n+' keer geplaatst',
   empty:'Dit concept heeft nog geen installatie. Vul die in bij ‘Vergelijken’.',toEV:'Naar Vergelijken',
   total:'MKI-indicatie',perYr:'per jaar',dragW:'(of sleep om breder te maken)',tlxS:'Hoe de MKI zich over de jaren opbouwt, en wat het scheelt als een onderdeel langer meegaat.',tlxO:'Toon tijdlijn',tlxC:'Verberg tijdlijn',popC:'Sluiten',vwH:'Weergave',vwY:'Per jaar',vwT:'Totaal',csH:'Concepten',fsH:'Functies',hzH:'Tijdsframe',prgH:'Voortgang',prg:(d,n)=>d+' van '+n+' onderdelen gekoppeld',prgGo:'Naar het eerste open onderdeel',totL:h=>'over '+h+' jaar',instClick:'Klik op een installatie om een NMD-kaart te kiezen en het aantal in te vullen.',mkiT:'Milieukostenindicator (MKI)',mkiP:'De milieukostenindicator (MKI) drukt de milieu-impact van een product over de hele levenscyclus uit in één getal, in euro’s. Alle milieueffecten, zoals klimaatverandering, uitputting van grondstoffen en verzuring, worden omgerekend naar de kosten die nodig zouden zijn om die schade te voorkomen. Hoe lager de MKI, hoe kleiner de milieu-impact.',mkiGo:'Naar uitleg',mcxS:'Het bedrag per jaar van elk concept, met de opbouw per onderdeel: welke installatie, en wat die per jaar bijdraagt.',mcxOpen:'Toon bedragen en opbouw',mcxClose:'Verberg',csvH:h=>['Concept','Functie','Onderdeel','Installatie','NMD-kaart','Levensduur kaart (jaar)','Hoeveelheid','Eenheid','MKI per eenheid (€)','Plaatsingen in '+h+' jaar','Momenten (jaar)','MKI over '+h+' jaar (€)','MKI per jaar (€)','Opmerking'],csvTot:'Totaal',csvSrc:'Bron: Nationale Milieudatabase (NMD), MKI-indicatie volgens CKI Studio',tlH:h=>'De komende '+h+' jaar',tlS:'De lijn telt de {MKI} op over de jaren. Elke trede is een moment waarop iets geplaatst of vervangen wordt; wijs een punt aan voor details.',tlY:'jaar',tlNow:'nu',tlPlace:'plaatsen',tlRepl:'vervangen',tlNone:'Kies NMD-kaarten om de tijdlijn te vullen.',wiH:'Wat als het langer meegaat?',wiP:'Door onderhoud, reparatie of hergebruik gaat een onderdeel langer mee. Schuif om te zien wat dat scheelt.',wiNo:'In dit concept wordt binnen het tijdsframe niets vervangen. Langer laten meegaan verandert hier dus niets.',wiYr:n=>n+' jaar',wiPlus:n=>'+'+n,wiRes:'Met deze levensduur',wiSave:v=>v+' per jaar minder',wiSame:'Nog geen verschil',wiReset:'Terug naar NMD-levensduur',wiCnt:n=>n===1?'1 keer':n+' keer',wiIn:h=>'in '+h+' jaar',wiNote:'Alleen om te verkennen: het verandert de kaarten en de berekening niet.',vsB:(v,more)=>v+(more?' meer':' minder')+' dan Geen ingreep',vsEq:'Gelijk aan Geen ingreep',cardH:'NMD-kaart',skipS:'Dit onderdeel is al aanwezig en gaat het hele tijdsframe mee. Het telt niet mee in de MKI-indicatie.',noneS:'Je hebt aangegeven dat voor dit onderdeel geen kaart nodig is. Het telt niet mee in de MKI-indicatie.',foldT:'MKI-indicatie inklappen',chartT:'MKI per concept',howT:'Hoe wordt dit berekend?',howT2:'Hoe werkt dit?',noteH:'Let op',noParts:'nog geen onderdelen',perYear:h=>'per jaar over '+h+' jaar',cmpH:h=>'MKI-indicatie per jaar, over '+h+' jaar',notYet:'nog niet berekend',openN:n=>n===1?'1 onderdeel nog zonder kaart':n+' onderdelen nog zonder kaart',sideH:'NMD-kaarten',sideP:'Kies per onderdeel een kaart uit de Nationale Milieudatabase. Klik op een onderdeel.',allEl:'Alle onderdelen',perU:'per',rep2:'Plaatsingen',resL:h=>'MKI over '+h+' jaar',other:'Andere kaart kiezen',rmShort:'Verwijderen',cancel:'Annuleren',noEl:'Nog geen installaties',excl:'indicatief',byFn:'Per functie',cmp:'Vergelijking concepten',
   linked:(a,b)=>a+' van '+b+' onderdelen gekoppeld',warnB:'Onvolledig',
   warnT:'Nog niet alle onderdelen hebben een NMD-kaart',warnS:'De MKI-indicatie is daardoor onvolledig en lager dan in werkelijkheid. Kies een kaart, of geef aan dat er geen kaart nodig is.',
   warnQ:'Kaart gekozen, maar nog zonder aantal:',warnOk:'Begrepen',
   popT:'NMD-kaart kiezen',popS:'Passende kaarten staan bovenaan. MKI in euro per functionele eenheid.',search:'Zoek op naam of omschrijving…',
   fit:'Passend bij dit onderdeel',all:'Alle klimaatkaarten',noRes:'Geen kaarten gevonden.',pub:'gepubliceerd',unpub:'niet gepubliceerd',yrs:'jaar',
   lifeSet:L=>'De levensduur van het onderdeel is ingevuld met die van de kaart ('+L+' jaar).',
   deact:'gedeactiveerd',deactN:'Deze milieuverklaring is gedeactiveerd in de NMD (historische kaart). Kies bij voorkeur een actuele kaart als die er is.',
   scTag:'schaalbaar',scSize:'Maat',scRef:'Standaardafmeting volgens de NMD. Pas de maat aan om de MKI met de schaalformule van de NMD te herberekenen.',
   scOk:(v,u)=>'Herberekend met de schaalformule van de NMD: '+v+' / '+u+'.',scOut:'Deze maat valt buiten het bereik van de NMD-kaart. De MKI van de standaardafmeting wordt gebruikt.',
   scErr:'Voor deze kaart is de schaalformule in de NMD onvolledig. De MKI van de standaardafmeting wordt gebruikt.',scBack:'Terug naar de standaardafmeting',
   scHs:'Deze milieuverklaring is schaalbaar, maar de NMD-schaalformule is niet beschikbaar. De MKI geldt voor de standaardafmeting uit de omschrijving.',
   method:h=>'Indicatie: MKI per eenheid, vermenigvuldigd met het aantal en het aantal plaatsingen binnen '+h+' jaar. Het aantal plaatsingen wordt voorgesteld als (tijdsframe − restlevensduur van de bestaande installatie) / levensduur van de NMD-kaart, naar boven afgerond, en is aan te passen. Onderdelen die aanwezig blijven tellen niet mee. MKI-waarden volgens de A2-set (of A1 als A2 ontbreekt), uit de NMD-clustervisualisatie. Bij schaalbare kaarten kun je de maat aanpassen; de MKI wordt dan herberekend met de schaalformule van de NMD.'},
  aanw:'aanwezig',instT:'Installatie',instNone:'Nog geen installatie ingevuld voor dit concept.',
  cs:{ru:'aanwezig, restlevensduur?',stay:'aanwezig, gaat mee',lu:'aanwezig, levensduur?',rep:n=>'aanwezig, '+n+' keer vervangen',nu:'levensduur?',place:n=>n+' keer plaatsen'},
  cl:{ru:'Aanwezig, maar de resterende levensduur is onbekend. Vul die in bij Bestaande installaties.',stay:(r)=>'Aanwezig (nog '+r+' jaar) en gaat het hele tijdsframe mee.',lu:r=>'Aanwezig (nog '+r+' jaar). Vul de levensduur in om de vervangingen te berekenen.',rep:(r,h,n)=>'Aanwezig (nog '+r+' jaar). In '+h+' jaar '+n+' keer vervangen.',nu:'Nieuw onderdeel. Vul de levensduur in om te berekenen hoe vaak het geplaatst moet worden.',place:(h,n)=>'Nieuw onderdeel. In '+h+' jaar '+n+' keer plaatsen'+(n>1?' (1 keer plaatsen, '+(n-1)+' keer vervangen).':'.')},
  elPh:'Bijv. CV-ketel',rem:'Resterende levensduur',life:'Levensduur vervanger',yr:'jaar',replIn:(h,n)=>'Vervangen in '+h+' jaar: '+n+' keer',replS:n=>n+' keer vervangen',staysS:'gaat mee',rmEl:'Onderdeel verwijderen',addEl:'+ Onderdeel toevoegen',
  stays:'gaat het hele tijdsframe mee',repl:n=>n+' keer vervangen',unk:'levensduur onbekend',
  tblT:'Alle concepten',tblS:'Scores van 0 (slecht of niet van toepassing) tot 5 (uitstekend). Klik op een score om hem te wijzigen.',back:'Terug naar radardiagram',avg:'Gemiddelde score',
  infoT:'Over het evaluatiekader',infoE:'',
  ejT:'Beoordeel zelf de concepten',
  ejB:'Het radardiagram berekent geen scores: jij geeft ze, op basis van je eigen kennis en ervaring. Kijk per aspect hoe goed een concept presteert, van 0 (slecht of niet van toepassing) tot 5 (uitstekend). Neem daarbij mee wat je weet over het gebouw, de gekozen producten en de situatie.',
  infoB:'<p>Met het radardiagram worden de prestaties van een klimaatinstallatie op een intuïtieve en snelle manier geëvalueerd. Het helpt installatiespecialisten en ontwerpers bij het maken van weloverwogen (circulaire) keuzes en geeft inzicht in dilemma’s bij het ontwerp.</p><p>Het radardiagram redeneert vanuit het installatiesysteem: het beoordeelt de circulariteit van het installatieconcept en niet van de ingreep. Gebruikt een concept al aanwezig materiaal of aanwezige installatieproducten, dan scoort het beter op ‘verminderen materiaalgebruik’ en ‘selectie van lage impact materialen’. Hergebruik bij de ingreep wordt zo wel beloond.</p><p>Gebruik het evaluatiekader door de volgende stappen te doorlopen:</p><ol><li>Stel op het tabblad ‘Bestaande installaties’ vast wat zich aan installaties in het gebouw bevindt en schat hoelang deze nog mee kunnen.</li><li>Stel een tijdsframe vast voor hoe lang het gebouw na de renovatie nog gebruikt wordt, bijvoorbeeld 30 of 50 jaar.</li><li>Vul onder ‘Installaties per concept’ voor ‘Geen ingreep’ de huidige installatie in, met de levensduur van de onderdelen. De tool berekent hoe vaak onderdelen binnen het tijdsframe vervangen moeten worden.</li><li>Bedenk alternatieve installatieconcepten, met hun vervangingen en behouden elementen.</li><li>Breng de alternatieve installatieconcepten in kaart met het radardiagram. De scores geef je zelf, op basis van je eigen kennis en ervaring.</li></ol><div class="note">Je invoer wordt automatisch in deze browser bewaard. Via ‘Bestand’ sla je een evaluatie op als bestand of exporteer je het radardiagram en de scores.</div>',
  src:'Gebaseerd op hoofdstuk 6.1 ‘Kwalitatieve evaluatie’ van het Circular HVAC-kader (TU Delft & DGBC). Invoer blijft in je eigen browser; sla een evaluatie op als bestand om hem te bewaren of te delen.',
  newP:'Gegevens verwijderen',newPT:'Weet je zeker dat je alle gegevens wilt verwijderen?',newPS:'Alle ingevulde gegevens bij Huidige installaties, Vergelijken en Milieu-indicatie worden verwijderd. Dit kan niet ongedaan worden gemaakt. Wil je het huidige project bewaren? Sla het dan eerst op via Bestand → Evaluatie opslaan (.json) op het tabblad Vergelijken.',newPGo:'Ja, gegevens verwijderen',
  cNew:'Alle invoer wissen?',cEx:'Het voorbeeld vervangt je huidige invoer.',yes:'Doorgaan',no:'Annuleren',
  tSaved:'Opgeslagen',tDeclined:'Opslaan geannuleerd',tNoDl:'Downloaden is in deze weergave niet beschikbaar',tOpened:'Evaluatie geopend',tBad:'Dit bestand is geen evaluatie uit deze tool',
  refName:'Huidig concept handhaven',altName:n=>'Concept '+n,csvH:['Nr','Categorie','Aspect'],horizonL:'Tijdsframe',project:'Project',filtered:'gefilterd'},
 en:{langBtn:'nl',langT:'Nederlands',pname:'Circular HVAC Evaluation Framework',
  h1:'Compare HVAC concepts <em>on circularity, comfort and cost</em>',
  vRadar:'Radar',vTable:'Table',pnPh:'Project name',ex:'example',file:'File',
  fNew:'Start empty',fNewS:'Clear all input',fEx:'Load example',fExS:'The example from the Excel template',fOpen:'Open…',fOpenS:'Load a saved .json file',
  fJson:'Save evaluation (.json)',fJsonS:'Open it again later with ‘Open’',fPng:'Radar diagram as PNG',fPngS:'Image with legend, for reports',fSvg:'Radar diagram as SVG',fSvgS:'Scalable, for InDesign or Illustrator',fCsv:'Scores as CSV',fCsvS:'Opens in Excel, same layout as the template',
  filter:'Settings',foldS:'Collapse settings',hz:'Time frame',years:'years',other:'Other',concepts:'Concepts',addC:'+ Add concept',aspects:'Aspects',clear:'Clear',catsN:'categories',
  inv:'Existing installations',invEdit:'Edit',invNone:'No elements entered yet.',
  shint:'Click a concept at the top to open it; the dot in front turns it on or off in the diagram. Filter aspects with the categories at the bottom. With a concept open, drag a point to score it.',
  all:'Show table',ref:'Reference',alt:'Alternative',avgL:'average',scored:n=>n+'/'+N+' scored',
  name:'Name',desc:'Description',descPh:'What is installed, kept and how often replaced?',keep:'Existing elements kept',noInv:'Enter the existing installations first.',
  vsRef:'Compared with the reference',better:'Largest gains',worse:'Largest losses',noDiff:'Score the reference and this concept to see the differences.',
  rmC:'Remove concept',close:'Close',editC:'Edit name and description',hideC:'Hide in diagram',showC:'Show in diagram',allA:'All aspects',hideP:'Slide panel to the right',showP:'Show panel',
  toOK:'View interventions',fromOK:n=>'Made from '+n+' intervention'+(n===1?'':'s')+' in My selection.',srcT:'Interventions in this concept',addedC:'Concept created from your selection',maxC:'There can be at most 6 concepts',
  aspScores:'Scores per concept',note:'Note',notePh:'Why these scores? Assumptions, sources, doubts…',
  invT:'Existing installations',invS:'What is in the building and how long can it last?',
  pas:'Passive measures',fnG:'Function',other2:'Other elements',lifeT:'Enter lifespan',
  fnL:{h:'Heating',c:'Cooling',v:'Ventilation'},bv3d:'Show 3D building',allF:'All elements',selT:'Select building type',selF:'Select function',allFn:'All functions',okH:'Circular interventions',okN:n=>n===1?'1 intervention':n+' interventions',okGoT:'See the circular interventions for this element',okBoxH:'Circular interventions',okBoxP:'See which interventions fit this element, with its remaining lifespan in mind.',okC:'Interventions in this concept',okCS:'Choose from My selection which circular interventions belong to this concept. Then fill in the installations below and assess the concept in the radar chart.',okAdd:'From My selection',okGo:'Find interventions',okNone:'My selection is still empty. Use the + under Interventions to add interventions.',okRm:'Remove from this concept',okOpenT:'More about this intervention',okInC:n=>n===1?'1 intervention':n+' interventions',miOk0:'No interventions are linked to this concept yet.',miOkGo:'Choose them under Compare',addB:'Add',bvtab:'Show overview',btI:'Choose the type of building. The 3D building adapts to it: a house or an office.',bfI:'Choose the type of building in the filter on the left. By default you see all functions: passive measures, heating, cooling and ventilation. To see fewer, click off the functions you do not fill in. The project name and New project are at the top under Project.',bview:'View',partH:'Element',instH:'Installation',missT:'not filled in yet',
  slotL:{T:'System type',O:'Generation type',D:'Distribution',A:'Terminal unit type',R:'Control'},
  oth:'Other…',othPh:'Your own entry',othAdd:'Add',ddDone:'Done',chipT:'Click to enter the lifespan',
  addT:'add',popS:'Tick one or more options, or enter your own under ‘Other’.',lifeQ:'lifespan',
  biName:'Existing installations',biH1:'Map the <em>existing installations</em>',
  biS:'In the case of renovation, first map which installations are present in the current building and how long elements are expected to last. Click the plus to add elements and click an element to enter its remaining lifespan. Under ‘Compare’ this is used to calculate per concept how often elements have to be installed or replaced. In the case of new construction, continue straight to <button type="button" class="lnk inl" data-tool2="ok">Interventions</button>.',
  lifeL:'Lifespan',remL:'Remaining lifespan',remQ:'remaining lifespan',remS:n=>n+' years left',chipR:'Click to enter the remaining lifespan',
  noInt:'No intervention',projH:'Project',conH:'Concept',instsH:'Installations',instN:n=>n?n+' filled in':'nothing filled in yet',okH2:'Interventions',okNo2:'No interventions chosen yet',icL:'Installations per concept',icS:h=>'Enter the installation of each concept and the lifespan of its elements. Counts apply to the time frame of '+h+' years.',
  copyBI:'+ Copy existing installations',biNone:'No existing installations entered yet.',toBI:'Enter existing installations',toOK2:'Continue to Design',toEV:'To Compare',
  bxF:'Filter',bxFo:'Collapse filter',bxV:'View',bx3:'3D building',bxT:'Table',fnH:'Function',bxFn:'Functions',
  fiBt:'Choose the building type: house or office. This sets which installations are in the lists and which circular interventions fit.',
  fiBf:'By default you see all functions: passive measures, heating, cooling and ventilation. Switch off a function you do not fill in, to keep the table clear.',
  fiMv:'Per year divides the MKI by the time frame, so concepts with different lifespans compare fairly. Total shows the MKI over the whole time frame.',
  fiMc:'Switch off a concept to hide it in the timeline and the columns. The calculation does not change.',
  fiMh:'The number of years the building is used after the intervention. The longer, the more often parts are replaced. This is the same time frame as under Compare.',
  fiMp:'How many parts per concept already have an NMD card. Without a card a part does not count in the MKI yet.',
  inH:{bi:'What do you do under Current installations?',ev:'What do you do under Compare?',mi:'What do you do under Environmental indication?'},
  inP:{bi:'Here you record which installations are in the building now and how long they will last. This is the starting point for the rest of the tool: Compare and Environmental indication use it to calculate what you can keep and when parts must be replaced.',
    ev:'Here you compare HVAC concepts: No intervention (keeping the current concept) against one or more alternatives. The radar chart sets the concepts side by side on circular aspects, comfort, costs and other aspects.',
    mi:'Here you see an indication of the environmental impact (MKI) of your concepts. You link an NMD card from the Dutch National Environmental Database to each part; the tool calculates the MKI over the time frame, including replacements.'},
  inS:{bi:['Choose the building type on the left.','Enter the installation and remaining lifespan per part, or add an installation below the table.','Then go to Compare. For new construction skip this step and start at Interventions.'],
    ev:['Choose a concept on the left, or add one at the top with the +.','Record under Installations which installations that concept has: what stays, what is replaced and what is new.','Assess the concepts and compare them in the radar chart or the table.'],
    mi:['Click an installation in a concept.','Choose an NMD card on the right and enter the quantity.','Compare the MKI of the concepts with No intervention.']},
  inOk:'Got it',inStep:'How it works',
  cpH:'Which concept are you filling in?',cpP:'For each concept, indicate which installations stay, are replaced or are new. The chart on the right compares the concepts.',cpAdd:'Concept',instP:(a,n)=>a+' of '+n+' filled in',stg:{z:'stays','':'replaced',n:'new'},cpEmpty:'This concept is still empty. Start from the current installations and then change what is different.',
  nmdT:'NMD card',nmdP:'A product card from the Dutch National Environmental Database (NMD) with the environmental data of a product: the MKI per piece, metre or square metre and the lifespan. This tool contains the HVAC cards.',
  bname:'Building name',bnamePh:'E.g. Station Square office',btype:'Building type',BT:{app:'Multi-family home',rij:'Single-family home',kan:'Office'},bside:'Building',bfold:'Collapse building',
  popSb:'Tick one or more options and enter the remaining lifespan right away.',biHave:'In the building',biNone:'Nothing added yet.',biAdd:'Add installation',bnPick:'Choose an installation',biAddP:'Add measure',biPickP:'Choose the measure.',biPick:'Choose the type. If the building already has one of the same type, another one is added.',biN:n=>n+' existing',biRem:'Remaining lifespan',popSc:'Tick one or more options and enter the lifespan right away.',
  mi:{name:'Environmental impact estimate',noCard:'No card yet',stays:'Stays in place',collapse:'Collapse',card:'NMD card',
   zRel:n=>'Matching: '+n,zHvac:'HVAC installations',zAll:'All installation cards',zoomL:'Zoom in or out',
   noRel:n=>'There are no NMD cards specific to ‘'+n+'’. Below is a broader selection; zoom out further for more cards.',
   pickH:'Choose an NMD card',warnList:'Not complete yet:',fold:'Collapse',unfold:'Expand',
   noteEb:'Note',noteT:'Look beyond the MKI alone',
   noteB:'<p>The MKI indication shows the environmental impact of the chosen products, but it does not tell the whole story of how circular a concept is.</p><p>When choosing a concept, also weigh the other aspects in the radar diagram, such as demountability, modularity, robustness, critical raw materials, comfort and costs.</p>',
   noteOk:'Understood',noteEv:'Weigh these aspects in the radar diagram.',noteS:'Also weigh the other circular aspects, such as demountability, robustness and modularity.',
   enT:'Also compare energy and emissions',enS:'Also compare the energy use and the resulting emissions of the different concepts.',
   manual:n=>'‘'+n+'’ was entered by hand, so no matching cards can be shown. Select a suitable card yourself in the broader category below, or zoom out further.',h1:'A first <em>environmental impact estimate</em> per concept',
   mkiEx:'The environmental cost indicator (MKI) expresses the environmental impact of a product over its whole life cycle in a single figure, in euros. All environmental effects, such as climate change, depletion of raw materials and acidification, are converted into the costs that would be needed to prevent that damage. The lower the MKI, the smaller the environmental impact.',
   disc:()=>'Please note: the MKI values are indicative. They are based on the NMD data of '+nmdDate()+'. Later changes in the Dutch national environmental database (NMD) are not included.',
   intro:(mki,nmd)=>'Estimate the '+mki('environmental cost indicator (MKI)')+' of your concepts for the time frame you have designed for. Link a matching environmental declaration from the '+nmd('NMD database')+' to each element of the concepts and enter the quantity, the number of placements and any scaling. A suggestion for the number of placements of installations is given based on the defined time frame, any remaining lifespan of existing installations and the lifespan according to the NMD cards.',
   ph:{O:'Generation',D:'Distribution',A:'Terminal units',R:'Control',T:'System type',p:'Passive measures'},other:'Other elements',
   pick:'Choose card',change:'Change',ready:'Done',none:'No card needed',noneOn:'No card needed',undoNone:'Choose a card after all',rmCard:'Remove card',
   qty:'Quantity',qtyQ:'quantity?',rep:'Number of placements',repQ:'placements?',own:'Entered by you.',sugBack:v=>'Back to the suggestion ('+v+')',
   sugT:s=>s.v==null?'This NMD card has no lifespan. Enter the number of placements yourself.':s.v===0?'Suggestion: 0, the existing installation lasts the whole time frame.'
     :'Suggestion: ('+s.hz+' years time frame'+(s.rem?' − '+s.rem+' years remaining lifespan of the existing installation':'')+') / '+s.Lc+' years lifespan of the NMD card = '+(+s.raw.toFixed(2)).toLocaleString('en-GB')+', rounded up '+s.v+'. You can change this.',noNew:'Not newly installed, no card needed',
   nUnk:'number of installations unknown, counted once',times:n=>'installed '+n+(n==1?' time':' times'),
   empty:'This concept has no installation yet. Enter it under ‘Compare’.',toEV:'To Compare',
   total:'MKI indication',perYr:'per year',dragW:'(or drag to widen)',tlxS:'How the MKI builds up over the years, and what it saves when a part lasts longer.',tlxO:'Show timeline',tlxC:'Hide timeline',popC:'Close',vwH:'View',vwY:'Per year',vwT:'Total',csH:'Concepts',fsH:'Functions',hzH:'Time frame',prgH:'Progress',prg:(d,n)=>d+' of '+n+' elements linked',prgGo:'To the first open element',totL:h=>'over '+h+' years',instClick:'Click an installation to choose an NMD card and enter the quantity.',mkiT:'Environmental cost indicator (MKI)',mkiP:'The environmental cost indicator (MKI) expresses the environmental impact of a product over its entire life cycle as a single figure, in euros. All environmental effects, such as climate change, depletion of raw materials and acidification, are converted into the costs needed to prevent that damage. The lower the MKI, the smaller the environmental impact.',mkiGo:'To explanation',mcxS:'The amount per year for each concept, with the breakdown per element: which installation, and what it adds per year.',mcxOpen:'Show amounts and breakdown',mcxClose:'Hide',csvH:h=>['Concept','Function','Element','Installation','NMD card','Card lifespan (years)','Quantity','Unit','MKI per unit (€)','Placements in '+h+' years','Moments (year)','MKI over '+h+' years (€)','MKI per year (€)','Note'],csvTot:'Total',csvSrc:'Source: Dutch National Environmental Database (NMD), MKI indication by CKI Studio',tlH:h=>'The next '+h+' years',tlS:'The line adds up the {MKI} over the years. Each step is a moment when something is installed or replaced; point at a dot for details.',tlY:'year',tlNow:'now',tlPlace:'install',tlRepl:'replace',tlNone:'Choose NMD cards to fill the timeline.',wiH:'What if it lasts longer?',wiP:'Maintenance, repair or reuse makes a part last longer. Slide to see the difference.',wiNo:'Nothing in this concept is replaced within the time frame, so a longer life changes nothing here.',wiYr:n=>n+' years',wiPlus:n=>'+'+n,wiRes:'With this lifespan',wiSave:v=>v+' less per year',wiSame:'No difference yet',wiReset:'Back to NMD lifespan',wiCnt:n=>n===1?'once':n+' times',wiIn:h=>'in '+h+' years',wiNote:'For exploring only: it does not change the cards or the calculation.',vsB:(v,more)=>v+(more?' more':' less')+' than No intervention',vsEq:'Same as No intervention',cardH:'NMD card',skipS:'This part is already present and lasts the whole time frame. It does not count towards the MKI indication.',noneS:'You indicated that this part needs no card. It does not count towards the MKI indication.',foldT:'Collapse MKI indication',chartT:'MKI per concept',howT:'How is this calculated?',howT2:'How does this work?',noteH:'Note',noParts:'no parts yet',perYear:h=>'per year over '+h+' years',cmpH:h=>'MKI indication per year, over '+h+' years',notYet:'not calculated yet',openN:n=>n===1?'1 element without a card':n+' elements without a card',sideH:'NMD cards',sideP:'Choose a card from the Dutch environmental database for each element. Click an element.',allEl:'All elements',perU:'per',rep2:'Placements',resL:h=>'MKI over '+h+' years',other:'Choose another card',rmShort:'Remove',cancel:'Cancel',noEl:'No installations yet',excl:'indicative',byFn:'By function',cmp:'Concepts compared',
   linked:(a,b)=>a+' of '+b+' elements linked',warnB:'Incomplete',
   warnT:'Not every element has an NMD card yet',warnS:'The MKI indication is therefore incomplete and lower than in reality. Choose a card, or mark that no card is needed.',
   warnQ:'Card chosen, but no quantity yet:',warnOk:'Understood',
   popT:'Choose NMD card',popS:'Matching cards are listed first. MKI in euros per functional unit.',search:'Search by name or description…',
   fit:'Matching this element',all:'All HVAC cards',noRes:'No cards found.',pub:'published',unpub:'not published',yrs:'years',
   lifeSet:L=>'The element’s lifespan has been set to that of the card ('+L+' years).',
   deact:'deactivated',deactN:'This environmental declaration has been deactivated in the NMD (historical card). Preferably choose a current card if there is one.',
   scTag:'scalable',scSize:'Size',scRef:'Standard size according to the NMD. Change the size to recalculate the MKI with the NMD scaling formula.',
   scOk:(v,u)=>'Recalculated with the NMD scaling formula: '+v+' / '+u+'.',scOut:'This size is outside the range of the NMD card. The MKI of the standard size is used.',
   scErr:'The NMD scaling formula for this card is incomplete. The MKI of the standard size is used.',scBack:'Back to the standard size',
   scHs:'This environmental declaration is scalable, but the NMD scaling formula is not available. The MKI applies to the standard size in the description.',
   method:h=>'Indication: MKI per unit, multiplied by the quantity and the number of placements within '+h+' years. The number of placements is suggested as (time frame − remaining lifespan of the existing installation) / lifespan of the NMD card, rounded up, and can be changed. Elements that stay in place are not counted. MKI values from the A2 set (A1 if A2 is missing), from the NMD cluster visualisation. For scalable cards you can change the size; the MKI is then recalculated with the NMD scaling formula.'},
  aanw:'existing',instT:'Installation',instNone:'No installation entered for this concept yet.',
  cs:{ru:'existing, remaining lifespan?',stay:'existing, lasts',lu:'existing, lifespan?',rep:n=>'existing, replaced '+n+(n==1?' time':' times'),nu:'lifespan?',place:n=>'installed '+n+(n==1?' time':' times')},
  cl:{ru:'Existing, but its remaining lifespan is unknown. Enter it under Existing installations.',stay:(r)=>'Existing ('+r+' years left) and lasts the whole time frame.',lu:r=>'Existing ('+r+' years left). Enter the lifespan to calculate replacements.',rep:(r,h,n)=>'Existing ('+r+' years left). Replaced '+n+(n==1?' time':' times')+' in '+h+' years.',nu:'New element. Enter the lifespan to calculate how often it has to be installed.',place:(h,n)=>'New element. Installed '+n+(n==1?' time':' times')+' in '+h+' years'+(n>1?' (installed once, replaced '+(n-1)+(n-1==1?' time':' times')+').':'.')},
  elPh:'E.g. gas boiler',rem:'Remaining lifespan',life:'Replacement lifespan',yr:'years',replIn:(h,n)=>'Replaced in '+h+' years: '+n+(n==1?' time':' times'),replS:n=>'replaced '+n+(n==1?' time':' times'),staysS:'lasts',rmEl:'Remove element',addEl:'+ Add element',
  stays:'lasts the whole time frame',repl:n=>'replaced '+n+(n==1?' time':' times'),unk:'lifespan unknown',
  tblT:'All concepts',tblS:'Scores from 0 (poor or not applicable) to 5 (excellent). Click a score to change it.',back:'Back to radar diagram',avg:'Average score',
  infoT:'About the evaluation framework',infoE:'',
  ejT:'Assess the concepts yourself',
  ejB:'The radar diagram does not calculate scores: you give them, based on your own knowledge and experience. For each aspect, consider how well a concept performs, from 0 (poor or not applicable) to 5 (excellent). Take into account what you know about the building, the chosen products and the situation.',
  infoB:'<p>The radar diagram gives HVAC specialists and designers a quick, intuitive way to evaluate the performance of an HVAC system. It supports well-considered (circular) choices and shows the trade-offs in the design.</p><p>The diagram reasons from the installation system: it assesses the circularity of the HVAC concept, not of the intervention. A concept that uses materials or products already present scores better on ‘reduce material use’ and ‘select low-impact materials’, so reuse in the intervention is rewarded.</p><p>Use the evaluation framework by following these steps:</p><ol><li>On the ‘Existing installations’ tab, establish which installations are in the building and estimate how long they can still last.</li><li>Set a time frame for how long the building will be used after renovation, e.g. 30 or 50 years.</li><li>Under ‘Installations per concept’, enter the current installation for ‘No intervention’, with the lifespan of its elements. The tool calculates how often elements have to be replaced within the time frame.</li><li>Devise alternative concepts, with their replacements and retained elements.</li><li>Map the alternative concepts with the radar diagram. You give the scores yourself, based on your own knowledge and experience.</li></ol><div class="note">Your input is saved automatically in this browser. Use ‘File’ to save an evaluation as a file or to export the radar diagram and scores.</div>',
  src:'Based on section 6.1 ‘Qualitative evaluation’ of the Circular HVAC framework (TU Delft & DGBC). Input stays in your own browser; save an evaluation as a file to keep or share it.',
  newP:'Delete data',newPT:'Are you sure you want to delete all data?',newPS:'All data entered under Existing installations, Compare and Environmental impact estimate will be deleted. This cannot be undone. To keep the current project, first save it via File → Save evaluation (.json) on the Compare tab.',newPGo:'Yes, delete data',
  cNew:'Clear all input?',cEx:'The example replaces your current input.',yes:'Continue',no:'Cancel',
  tSaved:'Saved',tDeclined:'Save cancelled',tNoDl:'Downloads are not available in this view',tOpened:'Evaluation opened',tBad:'This file is not an evaluation from this tool',
  refName:'Keep current concept',altName:n=>'Concept '+n,csvH:['No','Category','Aspect'],horizonL:'Time frame',project:'Project',filtered:'filtered'}
};

/* ---------- state ---------- */
let uid=0; const nid=()=>'x'+Date.now().toString(36)+(uid++);
/* Existing installations: passive measures ('p') + per function (h/c/v) the parts T(ype), O, D, A, R (FODAR).
   The choices per part come from data/installatie-opties.js (generated from 'installatieoverzicht opties.xlsx').
   Every chosen option or own entry is a separate inv element {id, slot, el, rem, life}, so lifespans and
   'kept elements' work per element. Elements without a slot are older free entries ('Overige onderdelen'). */
const FN=['h','c','v'], PARTS=['T','O','D','A','R'];
const OPTS=window.INV_OPTS||null;
const slotsFor=f=>PARTS.map(k=>f+'-'+k).filter(id=>OPTS?id in OPTS:!id.endsWith('-T'));
const SLOTS=['p',...FN.flatMap(slotsFor)];
// Always a list, also when the data file holds a single option as plain text.
const optsOf=id=>{ const v=OPTS&&OPTS[id]; return Array.isArray(v)?v:(v?[v]:[]); };
const same=(a,b)=>String(a).trim().toLowerCase()===String(b).trim().toLowerCase();
const OPT_EN={'isolatie':'Insulation','zonwering':'Solar shading','ventilatoren':'Fans','zonnepanelen':'Solar panels',
 'warmtepomp':'Heat pump','cv-ketel':'Gas boiler','airco':'Air conditioner','warmtenet':'District heating','wko':'ATES (aquifer thermal storage)','koelmachine':'Chiller',
 'mechanische ventilatie wtw':'Mechanical ventilation with heat recovery','box':'Ventilation box','luchtbehandelingskast':'Air handling unit',
 'waterleidingen':'Water pipes','luchtkanalen':'Air ducts','radiatoren':'Radiators','convectoren':'Convectors','vloerverwarming':'Underfloor heating','roosters':'Air vents','vloerkoeling':'Floor cooling',
 'centrale thermostaat':'Central thermostat','lokale thermostaat':'Local thermostat','handmatig':'Manual','co2-gestuurd':'CO₂-controlled','vocht-gestuurd':'Humidity-controlled',
 'systeem c':'System C (mechanical exhaust)','systeem d':'System D (balanced)'};
const optLbl=s=>(S.lang==='en'&&OPT_EN[String(s).toLowerCase()])||s;
/* Two kinds of lists share the same structure and UI ('ctx'):
   - 'bi'  : P().inv, the existing installations (tab 'Bestaande installaties'); elements carry a remaining lifespan 'rem'.
   - i (0…): P().concepts[i].inst, the installation of concept i (Evaluatiekader); elements carry a lifespan 'life'.
   A concept element that matches an existing element (same part, same name) counts as already present. */
const listOf=ctx=>ctx==='bi'?P().inv:(P().concepts[+ctx]?.inst||[]);
function setList(ctx,arr){ arr=sortList(arr); if(ctx==='bi') P().inv=arr; else P().concepts[+ctx].inst=arr; }
const findIn=(arr,slot,o)=>arr.find(e=>e.slot===slot&&same(e.el,o));
const findOpt=(p,slot,o)=>findIn(p.inv,slot,o);
function sortList(arr){
  const rank=e=>{const si=SLOTS.indexOf(e.slot), oi=optsOf(e.slot).findIndex(o=>same(o,e.el)); return (si<0?999:si)*1000+(oi<0?999:oi);};
  return arr.map((e,i)=>[e,i]).sort((a,b)=>rank(a[0])-rank(b[0])||a[1]-b[1]).map(x=>x[0]);
}
// Options in a popup: the Excel options plus own entries already used in the existing installations or in this list.
function optionsFor(slot,ctx){ const o=optsOf(slot).slice(); [...P().inv,...listOf(ctx)].forEach(e=>{ if(e.slot===slot&&!o.some(x=>same(x,e.el))) o.push(e.el); }); return o; }
// Raadt bij een oude vrije regel het vaste onderdeel (alleen als de naam duidelijk is).
const GUESS=[[/airco/i,'c-O'],[/luchtkana|ventilatiekana/i,'v-D'],[/ventilat|systeem [a-e]|wtw|balansventil/i,'v-T'],[/ketel|warmtepomp|wko|warmtenet|stadsverw/i,'h-O'],[/leiding/i,'h-D'],[/radiator|convector|vloerverw|wandverw/i,'h-A'],[/thermostaat|regel/i,'h-R'],[/isolatie|zonwering|zonnepane|glas|beglazing/i,'p']];
function guessSlot(el){ const v=String(el||''); if(/^\s*(geen|no|none)\b/i.test(v)) return null; for(const [re,sl] of GUESS){ if(re.test(v)&&(sl==='p'||!OPTS||sl in OPTS)) return sl; } return null; }
// Converts older data: one box per part ('p-iso', 'h-O', …) and the 'keep' ticks per concept become concept installations.
const OLD_P={'p-iso':'Isolatie','p-zon':'Zonwering','p-pv':'Zonnepanelen'};
function norm(p){
  const ren={};
  p.inv=p.inv.filter(e=>{
    if(e.slot||!/^(p-(iso|zon|pv)|[hcv]-[ODAR])$/.test(e.id)) return true;
    const old=e.id; if(!e.el){ ren[old]=null; return false; }
    e.slot=OLD_P[old]?'p':old; if(OLD_P[old]) e.el=OLD_P[old]+': '+e.el; e.id=e.slot+'|'+nid(); ren[old]=e.id; return true;
  });
  // Nog oudere vrije regels (zonder vast onderdeel): lege weg, de rest zo goed mogelijk bij een vast onderdeel zetten.
  p.inv=p.inv.filter(e=>e.slot||String(e.el||'').trim()); p.inv.forEach(e=>{ if(e.slot) return; const g=guessSlot(e.el); if(g){ e.slot=g; e.id=g+'|'+nid(); } });
  (p.concepts||[]).forEach(c=>{
    if(!Array.isArray(c.inst)){ const keep=(c.keep||[]).map(k=>k in ren?ren[k]:k);
      c.inst=p.inv.filter(e=>e.slot&&keep.includes(e.id)).map(e=>({id:e.slot+'|'+nid(),slot:e.slot,el:e.el,life:e.life??''})); }
    delete c.keep; c.inst=sortList(c.inst);
  });
  p.inv=sortList(p.inv); return p;
}
function example(){
  const it=(slot,el,v,k)=>({id:slot+'|'+nid(),slot,el,[k]:v});
  const bi=(slot,el,rem)=>it(slot,el,rem,'rem'), ci=(slot,el,life)=>it(slot,el,life,'life');
  const inv=[bi('h-O','Cv-ketel',5),bi('h-D','Waterleidingen',20),bi('v-T','Systeem C','')];
  return {example:true,name:'Voorbeeld: grondgebonden woning',btype:'rij',horizon:20,inv,notes:{},concepts:[
    {id:nid(),name:'Geen ingreep (BAU)',desc:'CV-ketel 1 keer vervangen, leidingwerk en ventilatiesysteem C behouden.',inst:[ci('h-O','Cv-ketel',15),ci('h-D','Waterleidingen',''),ci('v-T','Systeem C','')],vis:true,s:[4,1,2,1,2,3,3,3,3,1,2,3,4,1,3,3,3,3]},
    {id:nid(),name:'Concept A',desc:'Spouwmuurisolatie toepassen, hybride warmtepompsysteem plaatsen, nieuw ventilatiesysteem D plaatsen, airco plaatsen.',inst:[ci('p','Isolatie',''),ci('h-O','Warmtepomp',''),ci('h-D','Waterleidingen',''),ci('c-O','Airco',''),ci('v-T','Systeem D','')],vis:true,s:[1,2,2,2,4,3,4,1,3,5,3,4,1,2,2,2,3,4]},
    {id:nid(),name:'Concept B',desc:'Biobased spouwmuurisolatie toepassen, CV-ketel hergebruiken in hybride warmtepompsysteem, ventilatiesysteem uitbreiden naar systeem D, zonwering plaatsen.',inst:[ci('p','Isolatie',''),ci('p','Zonwering',''),ci('h-O','Warmtepomp',''),ci('h-O','Cv-ketel',15),ci('h-D','Waterleidingen',''),ci('v-T','Systeem D','')],vis:true,s:[3,4,2,4,4,3,5,2,3,5,4,5,2,4,2,2,3,3]}]};
}
function blank(){ const t=L(); return {example:false,name:'',horizon:30,inv:[],notes:{},concepts:[
  {id:nid(),name:t.refName,desc:'',inst:[],vis:true,s:Array(N).fill(null)},{id:nid(),name:t.altName(1),desc:'',inst:[],vis:true,s:Array(N).fill(null)}]}; }
const newConcept=(name,desc,extra)=>Object.assign({id:nid(),name,desc,inst:[],vis:true,s:Array(N).fill(null)},extra||{});
const S={icfs:new Set(['h']),projOpen:false,okx:false,mic:0,pick:null,miq:'',zoom:null,mode:'ev',ic:0,ddc:null,fn:'h',dd:null,oth:null,editC:false,invOpen:new Set(),aspOpen:false,sideMin:false,lang:'nl',min:false,view:'radar',cats:new Set(),sel:null,hl:null,P:example()};
const KEY='chvac-eval-v1';
const valid=p=>p&&Array.isArray(p.concepts)&&p.concepts.length&&p.concepts.every(c=>Array.isArray(c.s)&&c.s.length===N)&&Array.isArray(p.inv);
try{const r=JSON.parse(localStorage.getItem(KEY)||'null'); if(r){ if(valid(r.P)) S.P=r.P; if(r.lang==='en'&&window.TAALKEUZE!==false)S.lang='en'; if(Array.isArray(r.cats)) r.cats.filter(k=>CATS.includes(k)).forEach(k=>S.cats.add(k)); if(r.view==='table')S.view='table'; if(r.sideMin)S.sideMin=true; if(r.miMin)S.miMin=true; if(r.biMin)S.biMin=true; if(r.miTot)S.miTot=true; if(r.miPW)S.miPW=+r.miPW; if(r.miTL)S.miTL=true; if(Array.isArray(r.miFs)) S.miFs=r.miFs; if(r.ejMin)S.ejMin=true; if(FN.includes(r.fn))S.fn=r.fn; }}catch(e){}
norm(S.P);
let saveT=0; const save=()=>{clearTimeout(saveT); saveT=setTimeout(()=>{try{localStorage.setItem(KEY,JSON.stringify({fn:S.fn,ejMin:!!S.ejMin,sideMin:S.sideMin,miMin:!!S.miMin,biMin:!!S.biMin,miTot:!!S.miTot,miPW:S.miPW||0,miTL:!!S.miTL,biFs:bifs(),lang:S.lang,view:S.view,cats:[...S.cats],P:S.P}));}catch(e){}},250);};
const L=()=>T[S.lang], P=()=>S.P;
const C=i=>COLORS[i%COLORS.length];
const lbl=a=>(S.lang==='nl'?a.nl:a.en).replace('-|','-').replace('|',' ');
const cname=(c,i)=>c.name||(i===0?L().refName:L().altName(i));
const AX=()=>A.filter(a=>!S.cats.size||S.cats.has(a.c));
const avgOf=arr=>{const v=arr.filter(x=>x!==null&&x!==undefined); return v.length?v.reduce((a,b)=>a+b,0)/v.length:null;};
const avgC=c=>avgOf(AX().map(a=>c.s[a.i]));
const catAvg=(c,k)=>avgOf(A.filter(a=>a.c===k).map(a=>c.s[a.i]));
const fmt=v=>v===null?'–':v.toLocaleString(S.lang==='nl'?'nl-NL':'en-GB',{minimumFractionDigits:1,maximumFractionDigits:1});
const sgn=v=>(v>0?'+':v<0?'−':'±')+fmt(Math.abs(v));
function reps(el){const hz=+P().horizon||0, r=parseFloat(el.rem), l=parseFloat(el.life); if(!(r>=0)) return null; if(r>=hz) return 0; if(!(l>0)) return null; return Math.ceil((hz-r)/l);}
function shortRep(el){const n=reps(el), t=L(); if(n===null) return {t:'–',k:'u'}; if(n===0) return {t:t.staysS,k:'z'}; return {t:t.replS(n),k:''};}
function sideRep(el){const n=reps(el), t=L(); if(n===null) return {t:t.unk,k:'u'}; if(n===0) return {t:t.stays,k:'z'}; return {t:t.replIn(+P().horizon,n),k:''};}
function repTxt(el){const n=reps(el), t=L(); if(n===null) return {t:t.unk,k:'u'}; if(n===0) return {t:t.stays,k:'z'}; return {t:t.repl(n),k:''};}
function touch(){ if(P().example){P().example=false;} save(); prjNote(); }
// meldt de bovenbalk (06) dat het project veranderde, zodat de projectnaam daar klopt
function prjNote(){ document.dispatchEvent(new CustomEvent('cki-project')); }
// Context of a structured element, e.g. 'Verwarmen – Opwekking type'; '' for free (older) elements.
function slotCtx(e){ if(!e.slot) return ''; const t=L(); if(e.slot==='p') return t.pas; const [g,k]=e.slot.split('-'); return t.fnL[g]+' – '+t.slotL[k]; }
const elName=e=>{const c=slotCtx(e); return c?c+': '+optLbl(e.el):e.el;};
const num=v=>v===''||v==null?NaN:parseFloat(v);   // NaN (not null): null>=0 would be true
// Concept element: how often it has to be installed or replaced within the time frame. An element that is already
// present (same part + name in the existing installations) only needs replacing after its remaining lifespan.
function cStat(e){ const t=L(), hz=+P().horizon||0, life=num(e.life), x=e.slot?findIn(P().inv,e.slot,e.el):null;
  if(x){ const r=num(x.rem);
    if(!(r>=0)) return {s:t.cs.ru,l:t.cl.ru,k:'u'};
    if(r>=hz) return {s:t.cs.stay,l:t.cl.stay(r),k:'z'};
    if(!(life>0)) return {s:t.cs.lu,l:t.cl.lu(r),k:'u'};
    const n=Math.ceil((hz-r)/life); return {s:t.cs.rep(n),l:t.cl.rep(r,hz,n),k:''}; }
  if(!(life>0)) return {s:t.cs.nu,l:t.cl.nu,k:'u'};
  const n=Math.max(1,Math.ceil(hz/life)); return {s:t.cs.place(n),l:t.cl.place(hz,n),k:'n'};
}
// Existing element: remaining lifespan only.
function bStat(e){ const t=L(), r=num(e.rem); return r>=0?{s:t.remS(r),k:''}:{s:t.remQ,k:'u'}; }
const statOf=(e,ctx)=>ctx==='bi'?bStat(e):cStat(e);

/* ---------- icons ---------- */
const I={
 house3:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 9.5V20h14V9.5"/></svg>',
 table:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16M15 4v16"/></svg>',
 x:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 poly:'<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l8.5 6.2-3.2 10H6.7L3.5 8.2z"/></svg>',
 grid:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16M15 4v16"/></svg>',
 radar:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 2.5l9 6.5-3.4 10.5H6.4L3 9z" opacity=".45"/><path d="M12 7l4.5 3.5-2 5.5h-4.5L8 10.5z" fill="currentColor" fill-opacity=".25"/><path d="M12 2.5V12M21 9l-9 3M17.6 19.5L12 12M6.4 19.5L12 12M3 9l9 3" opacity=".45"/></svg>',
 arrow:'<svg class="ar" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
 chev:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
 pen:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/></svg>',
 house:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 9.5V20h14V9.5"/></svg>',
 warn:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l9.5 16.5h-19z"/><path d="M12 10v4.5M12 17.4v.1"/></svg>',
 chevd:'<svg class="cv" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
 clock:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
 bulb:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 17.5h6M10 20.5h4M12 3.2a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2v.5h5.2v-.5c0-.8.4-1.5 1-2A6 6 0 0 0 12 3.2z"/></svg>',
 plus:'<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>'
};

/* ---------- radar ---------- */
const G={w:760,h:640,cx:380,cy:318,R:198};
function geo(){ const ax=AX(), n=ax.length, step=360/n; return {ax,n,step,ang:k=>(-90+k*step)*Math.PI/180}; }
function radarSVG(o={}){
  const {mode='full',font='Poppins, Arial, sans-serif',forExport=false}=o;
  const p=P(), g=geo(), sel=!forExport&&S.sel&&S.sel.t==='c'?S.sel.i:null, ahl=forExport?null:(S.sel&&S.sel.t==='a'?S.sel.i:S.hl);
  const pt=(k,r)=>[G.cx+r*Math.cos(g.ang(k)),G.cy+r*Math.sin(g.ang(k))];
  let s='';
  // category sectors
  CATS.forEach(k=>{ const ks=g.ax.map((a,j)=>a.c===k?j:-1).filter(j=>j>=0); if(!ks.length) return;
    const r=G.R+14, st=-90+ks[0]*g.step-g.step/2, en=-90+ks[ks.length-1]*g.step+g.step/2, rad=d=>d*Math.PI/180;
    if(en-st>=359.9){ s+=`<circle cx="${G.cx}" cy="${G.cy}" r="${r}" fill="${CAT[k].hex}"/>`; return; }
    s+=`<path d="M${G.cx},${G.cy}L${(G.cx+r*Math.cos(rad(st))).toFixed(1)},${(G.cy+r*Math.sin(rad(st))).toFixed(1)}A${r},${r} 0 ${en-st>180?1:0} 1 ${(G.cx+r*Math.cos(rad(en))).toFixed(1)},${(G.cy+r*Math.sin(rad(en))).toFixed(1)}Z" fill="${CAT[k].hex}" stroke="#fff" stroke-width="3"/>`; });
  for(let r=1;r<=5;r++) s+=`<circle cx="${G.cx}" cy="${G.cy}" r="${G.R*r/5}" fill="none" stroke="#b4ada3" stroke-width="${r===5?1:.7}"/>`;
  g.ax.forEach((a,k)=>{const [x,y]=pt(k,G.R+14), on=ahl===a.i; s+=`<line x1="${G.cx}" y1="${G.cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${on?'#252422':'#b4ada3'}" stroke-width="${on?1.5:.7}"/>`;});
  for(let r=1;r<=5;r++) s+=`<text x="${G.cx+4}" y="${G.cy-G.R*r/5+11}" font-size="10" fill="#7d776d" font-family="${font}">${r}</text>`;
  // polygons
  let order=p.concepts.map((c,i)=>i).filter(i=>p.concepts[i].vis||i===sel);
  if(sel!==null) order=order.filter(i=>i!==sel).concat(sel);
  order.forEach(ci=>{
    const c=p.concepts[ci], col=C(ci), act=ci===sel, dim=sel!==null&&!act;
    const pts=g.ax.map((a,k)=>pt(k,G.R*(c.s[a.i]||0)/5).map(n=>n.toFixed(1)).join(',')).join(' ');
    s+=`<polygon data-ci="${ci}" points="${pts}" fill="${col}" fill-opacity="${dim?.08:(ci===0?.28:.24)}" stroke="${col}" stroke-opacity="${dim?.45:1}" stroke-width="${act?2.4:1.6}" ${ci&&!act?'stroke-dasharray="3 3"':''} stroke-linejoin="round"/>`;
    if(act) g.ax.forEach((a,k)=>{const v=c.s[a.i]; const [x,y]=pt(k,G.R*(v||0)/5); s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${v===null?4:6}" fill="${v===null?'#fff':col}" stroke="${v===null?col:'#fff'}" stroke-width="${v===null?1.6:2}"/>`;});
  });
  // labels
  g.ax.forEach((a,k)=>{
    const an=g.ang(k), cs=Math.cos(an), sn=Math.sin(an), on=ahl===a.i;
    if(mode==='num'){ const [x,y]=pt(k,G.R+40); s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${CAT[a.c].hex}" ${on?'stroke="#252422" stroke-width="1.5"':''}/><text x="${x.toFixed(1)}" y="${(y+6).toFixed(1)}" text-anchor="middle" font-size="16" font-weight="700" fill="${CAT[a.c].t}" font-family="${font}">${a.i+1}</text>`; return; }
    const [x,y]=pt(k,G.R+26), lines=(S.lang==='nl'?a.nl:a.en).split('|'), lh=15;
    const anc=cs>.2?'start':cs<-.2?'end':'middle';
    const y0=sn<-.6?y-(lines.length-1)*lh:sn>.6?y+10:y-((lines.length-1)*lh)/2+4;
    s+=`<text text-anchor="${anc}" font-size="12.5" font-weight="${on?700:600}" fill="${on?'#252422':'#4f4b45'}" font-family="${font}">`+lines.map((t,j)=>`<tspan x="${x.toFixed(1)}" y="${(y0+j*lh).toFixed(1)}">${esc(t)}</tspan>`).join('')+`</text>`;
  });
  return s;
}
let lblMode='full';
function drawRadar(){
  $('rwrap').innerHTML=`<svg id="rsvg" viewBox="0 0 ${G.w} ${G.h}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${esc(L().vRadar)}">${radarSVG({mode:lblMode})}</svg>`;
  $('rwrap').classList.toggle('drag',!!(S.sel&&S.sel.t==='c'));
}
new ResizeObserver(es=>{const r=es[0].contentRect; const sc=Math.min(r.width/G.w,r.height/G.h||9); const m=sc<.62?'num':'full'; if(m!==lblMode){lblMode=m; drawRadar();}}).observe($('rwrap'));

/* pointer on radar */
let drag=null, down=null;
function svgPt(e){const sv=$('rsvg'); const q=sv.createSVGPoint(); q.x=e.clientX;q.y=e.clientY; return q.matrixTransform(sv.getScreenCTM().inverse());}
function hit(e){const q=svgPt(e), g=geo(), dx=q.x-G.cx, dy=q.y-G.cy, d=Math.hypot(dx,dy); let a=Math.atan2(dy,dx)*180/Math.PI+90; if(a<0)a+=360; const k=Math.round(a/g.step)%g.n; return {k,a:g.ax[k],d,q,g};}
function inPoly(q,ci){ const c=P().concepts[ci], g=geo(); const pts=g.ax.map((a,k)=>[G.cx+G.R*(c.s[a.i]||0)/5*Math.cos(g.ang(k)),G.cy+G.R*(c.s[a.i]||0)/5*Math.sin(g.ang(k))]); let ins=false; for(let i=0,j=pts.length-1;i<pts.length;j=i++){const [xi,yi]=pts[i],[xj,yj]=pts[j]; if(((yi>q.y)!==(yj>q.y))&&(q.x<(xj-xi)*(q.y-yi)/(yj-yi)+xi)) ins=!ins;} return ins; }
const RW=$('rwrap');
RW.addEventListener('pointerdown',e=>{
  if(e.button>0||!$('rsvg')) return; const h=hit(e);
  if(S.sel&&S.sel.t==='c'&&h.d<=G.R+24){ e.preventDefault(); drag={k:h.k,id:e.pointerId}; RW.setPointerCapture(e.pointerId); setDrag(e); return; }
  down={x:e.clientX,y:e.clientY};
});
RW.addEventListener('pointermove',e=>{
  if(drag&&e.pointerId===drag.id){setDrag(e);return;}
  if(e.pointerType==='touch'||!$('rsvg')) return;
  const h=hit(e), ni=h.d<=G.R+80?h.a.i:null;
  if(ni!==S.hl){S.hl=ni; drawRadar(); markRows();}
  showTip(e,ni);
});
RW.addEventListener('pointerleave',()=>{ if(drag) return; S.hl=null; drawRadar(); markRows(); $('tip').hidden=true; });
RW.addEventListener('pointerup',e=>{
  if(drag){ drag=null; renderChips(); renderSide(); if(S.sel) renderPop(); return; }
  if(!down) return; const moved=Math.hypot(e.clientX-down.x,e.clientY-down.y)>6; down=null; if(moved) return;
  const h=hit(e); if(h.d>G.R+90){ closePop(); return; }
  if(h.d<=G.R){ const p=P(); const cand=p.concepts.map((c,i)=>i).filter(i=>p.concepts[i].vis).reverse().find(i=>inPoly(h.q,i)); if(cand!==undefined&&h.d<G.R*0.85){ openSel({t:'c',i:cand}); return; } }
  openSel({t:'a',i:h.a.i});
});
RW.addEventListener('pointercancel',()=>{drag=null;down=null;});
function setDrag(e){
  const q=svgPt(e), g=geo(), k=drag.k, an=g.ang(k); const proj=(q.x-G.cx)*Math.cos(an)+(q.y-G.cy)*Math.sin(an);
  const v=Math.max(0,Math.min(5,Math.round(proj/G.R*5))), ci=S.sel.i, c=P().concepts[ci], ai=g.ax[k].i;
  if(c.s[ai]!==v){ c.s[ai]=v; touch(); drawRadar(); updPips(ci,ai); updHead(); }
  S.hl=ai; showTip(e,ai);
}
function showTip(e,ai){
  const tip=$('tip'); if(ai===null||ai===undefined||S.view==='table'){tip.hidden=true;return;}
  const p=P(), a=A[ai];
  tip.innerHTML=`<b>${ai+1}. ${esc(lbl(a))}</b>`+p.concepts.map((c,ci)=>`<div><i style="background:${C(ci)}"></i><span>${esc(cname(c,ci))}</span><em>${c.s[ai]===null?'–':c.s[ai]}</em></div>`).join('');
  tip.hidden=false;
  const box=$('stage').getBoundingClientRect(); let x=e.clientX-box.left+16, y=e.clientY-box.top+16;
  const lim=box.width-(S.sel&&!S.min&&innerWidth>700?PW:0); if(x+tip.offsetWidth>lim) x=e.clientX-box.left-tip.offsetWidth-12; if(y+tip.offsetHeight>box.height) y=box.height-tip.offsetHeight-8;
  tip.style.left=Math.max(4,x)+'px'; tip.style.top=Math.max(4,y)+'px';
}

/* ---------- render: header, side, chips ---------- */
function renderStatic(){
  const t=L();
  $('seg').innerHTML=`<button type="button" data-view="radar" class="${S.view==='radar'?'on':''}">${t.vRadar}</button><button type="button" data-view="table" class="${S.view==='table'?'on':''}">${t.vTable}</button>`;
  $('pn').placeholder=t.pnPh; $('pn').setAttribute('aria-label',t.project); $('pn').value=P().name||'';
  
  $('fileL').textContent=t.file;
  const it=(k,a,b)=>`<button type="button" data-f="${k}">${a}<small>${b}</small></button>`;
  $('fileM').innerHTML=it('new',t.fNew,t.fNewS)+it('ex',t.fEx,t.fExS)+it('open',t.fOpen,t.fOpenS)+'<hr>'+it('json',t.fJson,t.fJsonS)+it('png',t.fPng,t.fPngS)+it('svg',t.fSvg,t.fSvgS)+it('csv',t.fCsv,t.fCsvS);
  $('lang').textContent=t.langBtn; $('lang').title=t.langT; $('lang').setAttribute('aria-label',t.langT);
  $('cats').innerHTML=catBtns();
}
function catBtns(){ const t=L(); return CATS.map(k=>`<button type="button" class="cf ${S.cats.size&&!S.cats.has(k)?'off':''} ${S.cats.has(k)?'on':''}" data-cat="${k}" aria-pressed="${S.cats.has(k)}"><i style="background:${CAT[k].hex}"></i>${CAT[k][S.lang]} <small>(${A.filter(a=>a.c===k).length})</small></button>`).join('')+(S.cats.size?`<button type="button" class="cf clr" data-catclr="1">${t.allA}</button>`:''); }
function applySide(){ $('side').closest('.layout').classList.toggle('sc',S.sideMin); if(!S.sideMin) setPW(340); $('stage').classList.toggle('rz',S.sideMin); $('sideBL').textContent=L().filter; }
// One part of an installation list (ctx: 'bi' or concept index): title with a + button (opens the options popup,
// see renderDD) and below it the list of what was added. Click a row for its (remaining) lifespan; × removes it.
function fieldHTML(slot,label,sub,ctx){
  const t=L(), bi=ctx==='bi', items=listOf(ctx).filter(e=>e.slot===slot), f=bi?'rem':'life';
  const rows=items.map(e=>{const st=statOf(e,ctx), op=S.invOpen.has(e.id);
    return `<li class="irow ${op?'open':''}"><div class="ir1"><button type="button" class="inm" data-invx="${e.id}" aria-expanded="${op}" title="${esc(bi?t.chipR:t.chipT)}"><span class="nm">${esc(optLbl(e.el))}</span>${!bi&&t.stg&&t.stg[st.k]?`<i class="stg s${st.k||'r'}">${esc(t.stg[st.k])}</i>`:''}<span class="rs ${st.k}" data-rs="${e.id}">${I.clock}<span>${esc(st.s)}</span></span></button><button type="button" class="cx" data-rm="${e.id}" data-ctx="${ctx}" aria-label="${esc(t.rmEl+': '+optLbl(e.el))}" title="${esc(t.rmEl)}">${I.x}</button></div>`+
      (op?`<div class="inv lted" data-id="${e.id}" data-ctx="${ctx}"><div class="r2"><label for="${f}-${e.id}">${bi?t.remL:t.lifeL}</label><input id="${f}-${e.id}" data-f="${f}" type="number" min="${bi?0:1}" value="${esc(e[f]??'')}"><span>${t.yr}</span></div>${bi?'':`<div class="rep ${st.k}">${esc(st.l)}</div>`}</div>`:'')+`</li>`;}).join('');
  return `<div class="ms" data-ms="${slot}"><div class="msh ${sub?'sub':''}"><span class="msl">${label}</span><button type="button" class="addb" data-dd="${slot}" data-ctx="${ctx}" aria-haspopup="dialog" title="${esc(label+' '+t.addT)}" aria-label="${esc(label+' '+t.addT)}">${I.plus}</button></div>${rows?`<ul class="ilist">${rows}</ul>`:''}</div>`;
}
const fnCount=(f,ctx)=>listOf(ctx).filter(e=>e.slot&&e.slot.startsWith(f+'-')).length;
const BIF=['p','h','c','v'];
// Gekozen onderdelen bij Huidige installaties: een of meer van passieve maatregelen, verwarmen, koelen, ventileren.
function bifs(){ if(!Array.isArray(S.biFs)||!S.biFs.length) S.biFs=['p','h','c','v']; return BIF.filter(f=>S.biFs.includes(f)); }
const bifSlots=()=>bifs().flatMap(f=>f==='p'?['p']:slotsFor(f));
const slotLab=(slot,many)=>{ const t=L(); if(slot==='p') return t.pas; const [g,k]=slot.split('-'); return many?t.fnL[g]+': '+t.slotL[k].toLowerCase():t.slotL[k]; };
function bifToggle(f){ const a=bifs(); S.biFs=a.includes(f)?(a.length>1?a.filter(x=>x!==f):a):[...a,f]; const fn=bifs().find(x=>x!=='p'); if(fn) S.fn=fn; S.dd=null; S.oth=null; save(); renderBI(); }
const BUB='<svg class="bub" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 17.5h6M10 20.5h4M12 3.2a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2v.5h5.2v-.5c0-.8.4-1.5 1-2A6 6 0 0 0 12 3.2z" fill="none" stroke="#eb5e28" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
// Lampje bij een kopje: uitleg verschijnt bij aanwijzen (zoals bij het filter van Interventies).
const fiLamp=(h,p)=>`<span class="fil" tabindex="0" role="img" aria-label="${esc(h)}">${BUB}<span class="hpop"><b>${esc(h)}</b>${esc(p)}</span></span>`;
// Type gebouw en functies zijn sinds 09-12-2026 tags in de filterkolom (renderBI), zoals Functie bij Interventies.
// Proef: tabelweergave van Huidige installaties. Een overzicht van wat er is (functie, onderdeel, installatie, resterende
// levensduur); onderdelen zonder installatie staan er licht bij als 'nog niet ingevuld'. Klik op een regel en het paneel schuift uit.
function biTable(){ const t=L(), list=listOf('bi');
  const fs=bifs(), grp=fs.map(f=>[f,f==='p'?t.pas:t.fnL[f],f==='p'?['p']:slotsFor(f)]);
  // Sinds 09-12-2026 (feedback Sasja): vier losse tabellen, één per functie, in de opmaak van de tabel bij Interventies.
  // 09-12-2026 (Stan): alles in de tabel zelf: levensduur invullen, kruisje om te verwijderen en onderaan een regel
  // om een installatie toe te voegen (alles invullen, dan Toevoegen). Geen uitklapmenu meer in de tabel.
  const cols='<colgroup><col class="bk1"><col class="bk2"><col class="bk3"><col class="bk4"><col class="bk5"><col class="bk6"></colgroup>';
  const N=S.biNew, xI=`<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`;
  const remIn=(e,al)=>`<label class="byr"><input type="number" min="0" inputmode="numeric" data-birem="${e.id}" value="${esc(e.rem??'')}" placeholder="–" aria-label="${esc(t.biRem+': '+al)}"><span>${t.yr}</span></label>`;
  let h='<div class="bfgs">';
  grp.forEach(([f,g,slots])=>{ const rows=[], pas=f==='p';
    slots.forEach(slot=>{ const lab=slot==='p'?'':t.slotL[slot.split('-')[1]], it=list.filter(e=>e.slot===slot);
      if(it.length) it.forEach((e,j)=>{ const nm=optLbl(e.el)+biNth(e); rows.push(`<tr class="bo"><td>${j?'':esc(lab)}</td><td class="in">${esc(nm)}</td><td class="rs">${remIn(e,nm)}</td><td class="okc">${j?'':okLink(slot)}</td><td class="ac"><button type="button" class="bxr" data-rm="${e.id}" data-ctx="bi" aria-label="${esc(t.rmEl+': '+nm)}" title="${esc(t.rmEl)}">${xI}</button></td></tr>`); });
      else if(!pas) rows.push(`<tr class="bo miss"><td>${esc(lab)}</td><td class="in" colspan="2"><button type="button" class="lnk bmis" data-binew="${f}" data-slot="${slot}">${t.missT}</button></td><td class="okc">${okLink(slot)}</td><td class="ac"><button type="button" class="apb" data-binew="${f}" data-slot="${slot}" aria-label="${esc(lab+' '+t.addT)}" title="${esc(pas?t.biAddP:t.biAdd)}">${I.plus}</button></td></tr>`); });
    // regel om toe te voegen
    if(N&&N.f===f){ const opts=optionsFor(N.slot,'bi'), oth=N.oth;
      rows.push(`<tr class="bnew"><td>${pas?'':`<select data-bns="1" aria-label="${esc(t.partH)}">${slots.map(sl=>`<option value="${sl}"${sl===N.slot?' selected':''}>${esc(t.slotL[sl.split('-')[1]])}</option>`).join('')}</select>`}</td>
        <td><select data-bne="1" aria-label="${esc(t.instH)}"><option value="">${esc(t.bnPick)}</option>${opts.map(o=>`<option value="${esc(o)}"${!oth&&same(o,N.el)?' selected':''}>${esc(optLbl(o))}</option>`).join('')}<option value="__oth"${oth?' selected':''}>${esc(t.oth)}</option></select>${oth?`<input type="text" data-bnt="1" maxlength="40" value="${esc(N.el||'')}" placeholder="${esc(t.othPh)}" aria-label="${esc(t.othPh)}">`:''}</td>
        <td class="rs"><label class="byr"><input type="number" min="0" inputmode="numeric" data-bnr="1" value="${esc(N.rem??'')}" placeholder="–" aria-label="${esc(t.biRem)}"><span>${t.yr}</span></label></td>
        <td><button type="button" class="cbtn pri bnadd" data-bnadd="1">${t.othAdd}</button></td>
        <td class="ac"><button type="button" class="bxr" data-bnx="1" aria-label="${esc(t.close)}" title="${esc(t.close)}">${xI}</button></td></tr>`); }
    else rows.push(`<tr class="baddr"><td colspan="5"><button type="button" class="lnk badd" data-binew="${f}">${I.plus}<span>${esc(pas?t.biAddP:t.biAdd)}</span></button></td></tr>`);
    rows[0]=rows[0].replace(/(<tr[^>]*>)/,`$1<th class="fgl" rowspan="${rows.length}" scope="rowgroup">${g}</th>`);
    h+=`<div class="tw bfgw"><table class="mx biov bft"><caption class="fcap">${g}</caption>${cols}<thead><tr><th class="fgh">${t.fnH||''}</th><th>${t.partH}</th><th>${t.instH}</th><th>${t.rem}</th><th class="okh">${t.okH}</th><th class="ac"></th></tr></thead><tbody>${rows.join('')}</tbody></table></div>`; });
  return h+'</div>'; }
function biAddNew(){ const N=S.biNew; if(!N) return; const v=String(N.el||'').trim();
  if(!v){ RT.querySelector(N.oth?'[data-bnt]':'[data-bne]')?.focus(); return; }
  const n=newEl('bi',N.slot,v); if(N.rem!==''&&N.rem!=null) n.rem=+N.rem; setList('bi',[...listOf('bi'),n]); S.biNew=null; touch(); renderBI();
  RT.querySelector(`[data-binew="${N.f}"].badd`)?.focus(); }
// Proef: het 3D-gebouw van Interventies (woning of kantoor) bij Huidige installaties. Per onderdeel van de gekozen
// functie een punt op het ankerpunt uit de 3D-scène; klik erop en het paneel schuift uit.
const B3F={h:'heating',c:'cooling',v:'ventilation'}, B3K={O:'gen',D:'dist',A:'term',R:'ctrl'};
// Interventies als rode draad (08-12-2026): per onderdeel het aantal passende circulaire interventies, met een link
// naar Interventies waar dat onderdeel in het 3D-gebouw al openstaat. Type systeem (ventilatie) telt als opwekking.
function okOf(slot){ if(!slot||slot==='p'||!window.OK||!OK.slotCount) return null; const [g,k]=slot.split('-'), f=B3F[g], c=B3K[k]||(k==='T'?'gen':null); if(!f||!c) return null;
  const b=P().btype==='kan'?'c':'r'; return {b,f,c,n:OK.slotCount(b,f,c)}; }
function okLink(slot,big){ const o=okOf(slot), t=L(); if(!o||!o.n) return ''; return `<button type="button" class="okl${big?' big':''}" data-okgo="${slot}" title="${esc(t.okGoT)}">${I.chev}<span>${esc(t.okN(o.n))}</span></button>`; }
let B3M=[], B3FX=new Set(), B3B=null;
const B3P=[['insul',/isola|insul/i],['shade',/zonwer|shad/i],['fans',/ventilator|fan/i],['pv',/zonnepa|solar|pv/i]];
const b3fx=list=>new Set(list.filter(e=>e.slot==='p').map(e=>(B3P.find(([k,re])=>re.test(e.el))||[])[0]).filter(Boolean));
function bi3d(){
  const el=$('b3d'), mk=$('b3m'); if(!el||!mk||typeof S3==='undefined'||!window.THREE) return;
  const t=L(), p=P(), b=p.btype==='kan'?'c':'r', fs=bifs(), fns=fs.filter(x=>x!=='p'), f=fns.length===1?B3F[fns[0]]:null, list=listOf('bi'), many=fs.length>1;
  try{
    const was=S3.hostEl&&S3.hostEl(); if(!(S3.curB()===b&&was&&was.id==='b3d'&&S3.rehost(el,b3frame))) S3.mount(el,b,b3frame);
    S3.setQuiet(true); S3.setValid([]); S3.setFn(b,f,null);
    // Passieve maatregelen zichtbaar in het gebouw; nieuw gekozen maatregelen groeien op en lichten even op.
    const fx=b3fx(list), nw=[...fx].filter(k=>!B3FX.has(k)||B3B!==b); S3.setEffects(b,fx,true); nw.forEach(k=>S3.flashFx(b,k)); B3FX=fx; B3B=b;
  }catch(e){ return; }
  const AN=S3.anchors(b);
  B3M=bifSlots().map(slot=>{ const k=slot==='p'?null:slot.split('-')[1], an=AN[slot==='p'?'heating':B3F[slot[0]]]||{}, at=q=>{ const a=an[q]; return a&&a.isVector3?a:null; };
    let v=slot==='p'?at('bld'):k==='T'?(at('gen')&&at('dist')?at('gen').clone().lerp(at('dist'),.5):null):at(B3K[k]);
    return v?{slot,v}:null; }).filter(Boolean);
  const lab=slot=>slotLab(slot,many);
  mk.innerHTML=B3M.map(({slot})=>{ const it=list.filter(e=>e.slot===slot), op=S.dd===slot&&S.ddc==='bi';
    return `<button type="button" class="bhp${it.length?' on':''}${op?' cur':''}" data-b3="${slot}" data-dd="${slot}" data-ctx="bi" aria-label="${esc(lab(slot))}"><i>${it.length?it.length:I.plus}</i><span><small>${esc(lab(slot))}</small>${it.length?esc(it.map(e=>optLbl(e.el)).join(', ')):esc(t.addT)}</span></button>`; }).join('');
  b3frame();
}
function b3frame(){ const el=$('b3d'), mk=$('b3m'); if(!el||!mk) return; const w=el.clientWidth;
  // Punten op hun plek. Liggen twee punten dicht bij elkaar, dan wijzen hun labels van elkaar af; raken labels elkaar
  // dan nog, dan toont het lege (of latere) onderdeel zijn label alleen bij aanwijzen.
  const P3=B3M.map(({slot,v})=>{ const b=mk.querySelector(`[data-b3="${slot}"]`); if(!b) return null; const [x,y,vis]=S3.project(v);
    return {b,x,y,vis,rt:x>w*.62,on:b.classList.contains('on')}; }).filter(Boolean);
  const near=(m,n)=>Math.abs(m.y-n.y)<40&&Math.abs(m.x-n.x)<200;
  P3.forEach((m,i)=>P3.slice(i+1).forEach(n=>{ if(!near(m,n)) return; const [l,r]=m.x<=n.x?[m,n]:[n,m];
    if(l.x>210) l.rt=true; if(r.x<w-210) r.rt=false; }));
  const x0=m=>m.rt?m.x-200:m.x-14, box=(m,n)=>Math.abs(m.y-n.y)<38&&x0(m)<x0(n)+214&&x0(n)<x0(m)+214, lo=new Set();
  P3.forEach((m,i)=>P3.slice(i+1).forEach(n=>{ if(lo.has(m)||lo.has(n)||!box(m,n)) return; lo.add(m.on&&!n.on?n:!m.on&&n.on?m:n); }));
  P3.forEach(m=>{ const b=m.b; b.classList.toggle('rt',m.rt); b.classList.toggle('lo',lo.has(m)); b.style.visibility=m.vis?'visible':'hidden';
    b.style.transform=`translate(${m.x}px,${m.y}px) translate(${m.rt?'calc(-100% + 14px)':'-14px'},-50%)`; }); }
// Interventies als rode draad (08-12-2026): een concept bestaat uit circulaire interventies uit Mijn selectie
// (c.src = sleutels van interventies, de Engelse titel; ook gevuld door 'Maak concept van selectie' in Mijn selectie). Het radardiagram blijft de eigen beoordeling van de gebruiker.
const okName=k=>window.OK&&OK.itemName?OK.itemName(k):k;
function okConceptHTML(c){ const t=L(), have=Array.isArray(c.src)?c.src:[], cart=window.OK&&OK.cart?OK.cart():[];
  const chips=have.map(k=>`<div class="okit"><button type="button" class="okn" data-okit="${esc(k)}" title="${esc(t.okOpenT)}">${esc(okName(k))}</button><button type="button" class="px" data-okrm="${esc(k)}" aria-label="${esc(t.okRm)}" title="${esc(t.okRm)}">${I.x}</button></div>`).join('');
  const pick=S.okOpen?`<div class="olist okpick">${cart.length?cart.map(k=>`<button type="button" class="opt" data-okc="${esc(k)}" aria-pressed="${have.includes(k)}"><span class="bx"></span><span class="ol">${esc(okName(k))}</span></button>`).join(''):`<p class="ihint">${esc(t.okNone)}</p>`}</div>`:'';
  return `<div class="okcon">
    ${have.length?`<div class="okits">${chips}</div>`:`<p class="ihint">${esc(t.okCS)}</p>`}
    <div class="iacts"><button type="button" class="lnk" data-okadd="1" aria-expanded="${!!S.okOpen}">${I.plus||''}${t.okAdd}${cart.length?` (${cart.length})`:''}</button><button type="button" class="lnk" data-okto="1">${t.okGo}${I.arrow}</button></div>${pick}</div>`; }
// Installaties uit Huidige installaties die nog niet in het concept zitten; telt per type, zodat twee cv-ketels er ook twee worden.
function biMissing(c){ const out=[], inst=c.inst||[];
  P().inv.filter(e=>e.slot).forEach(e=>{ const nB=P().inv.filter(x=>x.slot===e.slot&&same(x.el,e.el)), nC=inst.filter(x=>x.slot===e.slot&&same(x.el,e.el)).length;
    if(nB.indexOf(e)>=nC) out.push(e); }); return out; }
// Instellingen bij Vergelijken (08-12-2026): Project ingeklapt in een regel; daaronder het concept met zijn interventies en
// installaties, per functie uit te klappen. De uitleg staat achter het lampje.
function renderSide(){
  const t=L(), p=P();
  const hz=[20,30,35,50].map(y=>`<button type="button" class="pill ${+p.horizon===y?'on':''}" data-hz="${y}">${y}</button>`).join('');
  S.ic=Math.max(0,Math.min(S.ic,p.concepts.length-1)); const ic=S.ic, c=p.concepts[ic], inst=c.inst||[];
  const icOpts=p.concepts.map((x,i)=>`<option value="${i}" ${i===ic?'selected':''}>${esc(i===0?t.noInt:cname(x,i))}</option>`).join('');
  const hasBI=p.inv.some(e=>e.slot), miss=inst.length?[]:biMissing(c);
  const po=!!S.projOpen, sd=$('side'), st=sd.scrollTop, keep=sd.querySelector('.ftools.evt'); if(keep) keep.remove();
  const row=(k,v,lab,n,sub,open)=>`<button type="button" class="acr" data-${k}="${v}" aria-expanded="${open}"><span class="acl"><span>${lab}</span>${sub?`<small>${esc(sub)}</small>`:''}</span>${n?`<b>${n}</b>`:''}${I.chevd}</button>`;
  const src=Array.isArray(c.src)?c.src:[];
  const okRow=ic>0?`<div class="acc${S.okx?' open':''}">${row('okx',1,t.okH2,src.length,src.length?src.map(k=>okName(k)).join(', '):t.okNo2,!!S.okx)}${S.okx?`<div class="acb">${okConceptHTML(c)}</div>`:''}</div>`:'';
  const FS=['p',...FN], nF=f=>f==='p'?inst.filter(e=>e.slot==='p').length:fnCount(f,ic);
  const fnRows=FS.map(f=>{ const open=S.icfs.has(f), lab=f==='p'?t.pas:t.fnL[f];
    const body=open?`<div class="acb"><div class="slots">${f==='p'?fieldHTML('p',t.pas,true,ic):slotsFor(f).map(id=>fieldHTML(id,t.slotL[id.split('-')[1]],false,ic)).join('')}</div></div>`:'';
    return `<div class="acc${open?' open':''}">${row('icf',f,lab,nF(f),'',open)}${body}</div>`; }).join('');
  sd.innerHTML=`<div class="sideh"><h2>${t.filter}</h2><button type="button" class="sfold" data-fold="1" title="${esc(t.foldS)}" aria-label="${esc(t.foldS)}" aria-expanded="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg></button></div>
    <section class="eps${po?' open':''}">${row('projx',1,t.hz,'',p.horizon+' '+t.years,po)}
      <div class="epsb"${po?'':' hidden'}><div id="evpt" hidden></div><div class="pills sm">${hz}</div>
      <label class="hzo">${t.other}: <input id="hz" type="number" min="1" max="200" step="1" value="${esc(p.horizon)}" aria-label="${esc(t.hz)}"> ${t.years}</label></div></section>
    <section class="invs">
      <div class="sh"><h3>${t.cpH}</h3>${fiLamp(t.conH,t.icS(p.horizon))}</div>
      <p class="cpp">${esc(t.cpP)}</p>
      <div class="icps" role="group" aria-label="${esc(t.icL)}">${p.concepts.map((x,i)=>`<button type="button" class="icp${i===ic?' on':''}" style="--cc:${C(i)}" data-icp="${i}" aria-pressed="${i===ic}"><i aria-hidden="true"></i><span>${esc(i===0?t.noInt:cname(x,i))}</span></button>`).join('')}${p.concepts.length<MAXC?`<button type="button" class="icp add" data-add="1">${I.plus}<span>${esc(t.cpAdd)}</span></button>`:''}</div>
      ${!inst.length?`<div class="cpe"><p>${esc(t.cpEmpty)}</p>${miss.length?`<button type="button" class="cbtn pri sm" data-copybi="1">${t.copyBI}</button>`:''}${hasBI?'':`<button type="button" class="lnk" data-tool2="bi">${t.toBI}${I.arrow}</button>`}</div>`:''}
      ${okRow}
      <div class="ach"><h3>${t.instsH}</h3><span>${(()=>{ const sl=['p',...FN.flatMap(slotsFor)]; return t.instP(sl.filter(s=>inst.some(e=>e.slot===s)).length,sl.length); })()}</span></div>
      ${fnRows}</section>`;
  if(keep) $('evpt').appendChild(keep);
  sd.scrollTop=st;
}
// Tab 'Bestaande installaties': the same structure for what is in the building now, with remaining lifespans.
// Uitleg bij Hoe werkt dit? als pop-upvenster.
function howPop(title,body){ const t=L(); $('modal').innerHTML=`<div class="mbox howp" role="dialog" aria-modal="true" aria-labelledby="mT"><div class="ph"><div><div class="eb">${t.mi.howT2}</div><h2 id="mT">${title}</h2></div><button type="button" class="px" data-mclose="1" aria-label="${t.close}">${I.x}</button></div><div class="mb">${body}</div></div>`; $('modal').hidden=false; $('modal').querySelector('.px')?.focus(); }
function renderBI(){
  if(S.mode!=='bi') return;
  const t=L(), p=P(), pg=$('bipage');
  const rest=p.inv.filter(e=>!e.slot);   // older free entries
  const invEd=rest.map(el=>{const r=sideRep(el), op=S.invOpen.has(el.id), sh=shortRep(el);
    return `<div class="inv si ${op?'open':''}" data-id="${el.id}"><button type="button" class="ivh" data-invx="${el.id}" aria-expanded="${op}"><span class="nm">${esc(el.el)||'<i>'+esc(t.elPh)+'</i>'}</span><span class="rs ${sh.k}">${esc(sh.t)}</span>${I.chevd}</button>`+
    (op?`<div class="ivb"><div class="r1"><input data-f="el" value="${esc(el.el)}" placeholder="${esc(t.elPh)}" aria-label="${esc(t.inv)}"><button type="button" class="px" data-rm="${el.id}" data-ctx="bi" aria-label="${esc(t.rmEl)}" title="${esc(t.rmEl)}">${I.x}</button></div><div class="r2"><label for="rem-${el.id}">${t.rem}</label><input id="rem-${el.id}" data-f="rem" type="number" min="0" value="${esc(el.rem)}"><span>${t.yr}</span></div></div>`:'')+`</div>`;}).join('');
  const tab=S.biView!=='3d';
  const sc=pg.querySelector('.bistage'), y=scrollY, biDD=!!(S.dd&&S.ddc==='bi'), pst=pg.querySelector('#bipop')?.scrollTop||0;
  // Sinds 08-12-2026 (Sasja) geen linkerbalk meer: naam gebouw, type, functies en Nieuw project staan bovenaan het werkvlak.
  // Sinds 09-12-2026 (Stan) weer een filterkolom links: weergave, type gebouw en functies (naam en Gegevens verwijderen: projectmenu in de bovenbalk).
  const FOLD='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>';
  const aside=`<aside class="side biside2"><div class="sideh"><h2>${t.bxF}</h2><button type="button" class="sfold" data-bisd="1" title="${esc(t.bxFo)}" aria-label="${esc(t.bxFo)}" aria-expanded="true">${FOLD}</button></div>
    <div class="bvw" role="group" aria-label="${esc(t.bxV)}"><button type="button" data-bview="3d" aria-pressed="${!tab}" class="${tab?'':'on'}">${I.house3}<span>${t.bx3}</span></button><button type="button" data-bview="tab" aria-pressed="${tab}" class="${tab?'on':''}">${I.table}<span>${t.bxT}</span></button></div>
    <div class="bsg"><h3>${t.btype}${fiLamp(t.btype,t.fiBt)}</h3><div class="pills bfp">${Object.keys(t.BT).map(k=>`<button type="button" class="pill${p.btype===k?' on':''}" data-btp="${k}" aria-pressed="${p.btype===k}">${esc(t.BT[k])}</button>`).join('')}</div></div>
    <div class="bsg"><h3>${t.bxFn}${fiLamp(t.bxFn,t.fiBf)}</h3><div class="pills bfp">${BIF.map(f=>{ const on=bifs().includes(f); return `<button type="button" class="pill${on?' on':''}" data-bif="${f}" aria-pressed="${on}">${esc(f==='p'?t.pas:t.fnL[f])}</button>`; }).join('')}</div></div></aside>`;
  pg.innerHTML=`<div class="layout milay bilay${S.biMin?' sc':''}">${aside}<div class="main"><div class="mhead"><button type="button" class="cartb oksb" data-bisd="0" aria-expanded="false"><span>${t.bxF}</span></button></div>
    <div class="mistage bistage${tab?'':' b3on'}${biDD&&!tab?' po':''}${biDD&&!tab&&S.ddMin?' pc':''}">
      <div class="mtop"><button type="button" class="tbb" data-binote="1" aria-haspopup="dialog">${I.bulb}<span>${esc(L().mi.howT2)}</span></button></div>
      ${tab?biTable():`<div class="b3d" id="b3d"><div class="b3m" id="b3m"></div></div>`}
      ${tab&&rest.length?`<div class="birest"><h4>${t.other2}</h4><div class="sinv">${invEd}</div></div>`:''}
      ${biDD&&!tab?`<button type="button" class="pgrip" data-ddmin="1" title="${esc(S.ddMin?t.showP:t.hideP)}" aria-label="${esc(S.ddMin?t.showP:t.hideP)}">${I.chev}</button><aside class="pop" id="bipop"></aside>`:''}
    </div>
  </div></div>`;
  if(sc) scrollTo(0,y);
  if(biDD){ renderDD(); const h=pg.querySelector('#bipop'); if(h) h.scrollTop=pst; }
  bi3d();
}
// Re-render whatever shows installation lists after a change.
function reInv(){ if(S.mode==='bi') renderBI(); else if(S.mode==='mi') renderMI(); else { renderSide(); renderPop(); } if(S.dd) renderDD(); }
// Which view of this script is shown: 'bi' existing installations, 'ev' compare, 'mi' environmental indication.
// Doel van de pagina (10-12-2026): als pop-up bij het eerste bezoek (wegklikbaar) en bovenaan onder Hoe werkt dit?
// Uitleg bij een lampje (.fil) vast op het scherm plaatsen, zodat een vak met overflow hem niet afsnijdt (10-12-2026).
function filPlace(f){ const h=f.querySelector('.hpop'); if(!h) return; const r=f.getBoundingClientRect(), w=h.offsetWidth||240;
  h.style.position='fixed'; h.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left-8))+'px'; h.style.right='auto';
  const below=r.bottom+8, hh=h.offsetHeight||80; h.style.top=(below+hh>innerHeight-8?Math.max(8,r.top-8-hh):below)+'px'; }
RT.addEventListener('mouseover',e=>{ const f=e.target.closest&&e.target.closest('.fil'); if(f) filPlace(f); });
RT.addEventListener('focusin',e=>{ const f=e.target.closest&&e.target.closest('.fil'); if(f) filPlace(f); });
addEventListener('scroll',()=>RT.querySelectorAll('.fil .hpop[style]').forEach(h=>h.removeAttribute('style')),{passive:true});
function introBody(k){ const t=L(); return `<p class="inp">${t.inP[k]}</p><h3>${t.inStep}</h3><ol class="ins">${t.inS[k].map(x=>`<li>${x}</li>`).join('')}</ol>`; }
function introPop(k){ const key='cki-intro-'+k; try{ if(localStorage.getItem(key)) return; localStorage.setItem(key,'1'); }catch(e){ return; }
  const t=L(); $('modal').innerHTML=`<div class="mbox howp inpop" role="dialog" aria-modal="true" aria-labelledby="mT"><div class="ph"><div><h2 id="mT">${t.inH[k]}</h2></div><button type="button" class="px" data-mclose="1" aria-label="${t.close}">${I.x}</button></div><div class="mb">${introBody(k)}<div class="inok"><button type="button" class="cbtn pri" data-inok="1">${t.inOk}</button></div></div></div>`;
  $('modal').hidden=false; $('modal').querySelector('[data-inok]')?.focus(); }
function setMode(m){ const prev=S.mode; S.mode=['bi','mi'].includes(m)?m:'ev'; S.dd=null; S.oth=null; $('modal').hidden=true; if(S.mode==='bi'&&prev!=='bi') S.biView='tab';
  $('evmain').hidden=S.mode!=='ev'; $('bipage').hidden=S.mode!=='bi'; $('mipage').hidden=S.mode!=='mi';
  if(S.mode==='bi') renderBI(); else if(S.mode==='mi') renderMI(); else renderAll();
  setTimeout(()=>{ if(!document.body.classList.contains('cv-open')&&document.getElementById('ev-host')?.offsetParent!==null) introPop(S.mode); },60); }

/* ---------- Milieu-indicatie: NMD cards per concept element ----------
   Cards come from data/nmd-kaarten.js (generated by nmd-bijwerken.ps1 from the NMD cluster visualisation):
   NL-SfB 55 Koeling, 56 Verwarming, 57 Luchtbehandeling, 58 Regeling, each with an ODAR phase.
   A concept element stores its card as e.nmd = {k: card key, q: quantity} or {none: true} (no card needed). */
const NMD=window.NMD||{meta:{},comps:{},parts:{},cards:[]};
const CARD=new Map(NMD.cards.map(c=>[c.k,c]));
// Date of the NMD export the cards come from (from the source file name, e.g. 'environmental-declarations-2026-11-25 ...').
const nmdDate=()=>{ const d=String(NMD.meta&&NMD.meta.source||'').match(/(\d{4})-(\d{2})-(\d{2})/);
  return d?new Date(+d[1],+d[2]-1,+d[3]).toLocaleDateString(S.lang==='nl'?'nl-NL':'en-GB',{day:'numeric',month:'long',year:'numeric'}):'–'; };
const mkiOf=c=>c.a2??c.a1??null;            // € per functional unit (A2 set, A1 as fallback)
const FN_EL={h:'56',c:'55',v:'57'};
const partOf=e=>e.slot==='p'?{f:'',k:'p'}:{f:e.slot.split('-')[0],k:e.slot.split('-')[1]};
// Times an element is installed within the time frame (null = unknown); same reasoning as cStat().
function placeN(e){ const hz=+P().horizon||0, life=num(e.life), x=e.slot?findIn(P().inv,e.slot,e.el):null;
  if(x){ const r=num(x.rem); if(!(r>=0)) return null; if(r>=hz) return 0; if(!(life>0)) return null; return Math.ceil((hz-r)/life); }
  if(!(life>0)) return null; return Math.max(1,Math.ceil(hz/life)); }
// Does a card belong to this element's part (function element + ODAR phase)?
function fits(c,e){ const {f,k}=partOf(e); if(k==='p') return false; if(k==='R') return c.el==='58'||c.ph==='R'; if(k==='T') return c.el==='57'&&c.ph==='O'; return c.el===FN_EL[f]&&c.ph===k; }
// Suggested number of placements of a card within the time frame:
// (time frame − remaining lifespan of the same existing installation, if any) / lifespan of the NMD card, rounded up.
function sugInfo(e,card){ const hz=+P().horizon||0, x=e.slot?findIn(P().inv,e.slot,e.el):null, r0=x?num(x.rem):NaN, rem=r0>0?r0:0, Lc=num(card&&card.L);
  if(rem>=hz) return {hz,rem,Lc,v:0}; if(!(Lc>0)) return {hz,rem,Lc,v:null};
  return {hz,rem,Lc,raw:(hz-rem)/Lc,v:Math.ceil((hz-rem)/Lc-1e-9)}; }
// Number of placements used: the user's own value (e.nmd.r) if filled in, otherwise the suggestion.
const ownRep=e=>!!(e.nmd&&e.nmd.r!==''&&e.nmd.r!=null&&num(e.nmd.r)>=0);
const repOf=(e,card)=>ownRep(e)?num(e.nmd.r):sugInfo(e,card).v;
/* MKI A2 scaling, as in the product calculator of the NMD cluster visualisation. A card with scaling profiles
   (NMD.scale[card.s]) can be recalculated for another size (volume, power, diameter ...) within the NMD range.
   Per profile: profile A2 × formula(size entered) / formula(reference size); profiles that do not scale form a fixed
   part (product sum − scalable profiles). The result is applied as a factor on the card's own MKI value, so that at
   the reference size the value is exactly that of the card. */
const rulesOf=c=>c&&c.s&&NMD.scale?(NMD.scale[c.s]||[]):[];
const dimKey=(d,j)=>j+'|'+(d.unit||'')+'|'+(d.min??'')+'|'+(d.max??'')+'|'+(d.ref??'');
function dimGroups(ps){ const m=new Map();
  ps.forEach(p=>{ if(p.sc) (p.dims||[]).forEach((d,j)=>{ const k=dimKey(d,j);
    if(!m.has(k)) m.set(k,{key:k,i:m.size,unit:d.unit||'',min:d.min,max:d.max,def:+(d.input??d.ref),names:[]});
    if(d.name&&!m.get(k).names.includes(d.name)) m.get(k).names.push(d.name); }); });
  return [...m.values()]; }
function graphF(pts,x){ const P0=pts.map(p=>[+p[0],+p[1]]), l=P0.length-1; if(x<=P0[0][0]) return P0[0][1]; if(x>=P0[l][0]) return P0[l][1];
  let i=0; while(i<l-1&&P0[i+1][0]<=x) i++; const [x0,y0]=P0[i],[x1,y1]=P0[i+1]; return y0+(x-x0)*(y1-y0)/(x1-x0); }
function scaleSum(ps,gs,vals){ const decl=ps.find(p=>p.declarationA2!=null)?.declarationA2; if(decl==null) return null;
  let tot=decl-ps.filter(p=>p.sc&&p.profileA2!=null).reduce((s,p)=>s+p.profileA2,0);
  for(const p of ps){ if(!p.sc) continue; if(/^BRONINCONSISTENTIE/.test(p.note||'')||/^Broninconsistentie/.test(p.st||'')||p.profileA2==null) return null;
    const ds=p.dims||[], xr=ds.reduce((v,d)=>v*(d.ref??1),1); let xt=1;
    for(let j=0;j<ds.length;j++){ const g=gs.find(q=>q.key===dimKey(ds[j],j)); if(!g) return null; xt*=vals[g.i]; }
    let yr,yt;
    if(Array.isArray(p.gp)&&p.gp.length>=2){ yr=1; yt=graphF(p.gp,xt); }
    else if(p.f==='Linear'&&p.a!=null&&p.b!=null){ yr=p.a*xr+p.b; yt=p.a*xt+p.b; }
    else if(p.f==='Power'&&p.a!=null&&p.b!=null&&p.n!=null){ yr=p.a*Math.pow(xr,p.n)+p.b; yt=p.a*Math.pow(xt,p.n)+p.b; }
    else if(p.f==='Non-linear'&&[p.a,p.b,p.c,p.d].every(v=>v!=null)){ const f=x=>p.a*x*x*x+p.b*x*x+p.c*x+p.d; yr=f(xr); yt=f(xt); }
    else return null;
    if(!isFinite(yr)||!isFinite(yt)||yr===0) return null;
    tot+=p.profileA2*yt/yr; }
  return tot; }
// Scaling state of an element's card: null (card does not scale) or {gs, vals, custom, ok, why}.
function scaleOf(card,dm){ const ps=rulesOf(card), gs=dimGroups(ps); if(!gs.length) return null;
  const vals=gs.map(g=>{ const v=dm?dm[g.i]:undefined; return v!==''&&v!=null&&isFinite(+v)?+v:g.def; });
  const custom=gs.some((g,i)=>vals[i]!==g.def), r={gs,vals,custom,ok:true,f:1};
  if(!custom) return r;
  if(gs.some((g,i)=>(g.min!=null&&vals[i]<g.min)||(g.max!=null&&vals[i]>g.max))) return {...r,ok:false,why:'out'};
  const vt=scaleSum(ps,gs,vals), v0=scaleSum(ps,gs,gs.map(g=>g.def));
  if(vt==null||!v0) return {...r,ok:false,why:'err'};
  return {...r,f:vt/v0}; }
// MKI per functional unit for this element: the card's value, scaled to the size entered when possible.
const unitMKI=(e,card)=>{ const b=mkiOf(card); if(b==null) return null; const sc=scaleOf(card,e.nmd&&e.nmd.dm); return sc&&sc.ok?b*sc.f:b; };
function miOf(e){ const n=placeN(e), card=e.nmd&&e.nmd.k?CARD.get(e.nmd.k):null, q=e.nmd?num(e.nmd.q):NaN;
  if(n===0) return {st:'skip',n};
  if(e.nmd&&e.nmd.none) return {st:'none',n};
  if(!card) return {st:'missing',n};
  const rN=repOf(e,card), uv=unitMKI(e,card);
  if(!(q>=0)||rN==null) return {st:'noqty',n,card,rN,uv};
  return {st:'ok',n,card,q,rN,uv,v:(uv||0)*q*rN}; }
// Tijdlijn (09-12-2026): wanneer een onderdeel geplaatst of vervangen wordt en wat dat kost aan MKI.
// Eerste moment na de resterende levensduur van een bestaande installatie (anders jaar 0), daarna elke levensduur
// van de NMD-kaart; bij een eigen aantal plaatsingen gelijk verdeeld over het tijdsframe. Samen precies miOf().v.
// lo = levensduur uit 'Wat als het langer meegaat?' (alleen verkennen, S.miLife, niet opgeslagen).
function remOf(e){ const x=e.slot?findIn(P().inv,e.slot,e.el):null, r=x?num(x.rem):NaN; return r>0?r:0; }
function baseLife(e,m){ const hz=+P().horizon||0, rem=remOf(e); if(!(m.rN>0)) return null; return ownRep(e)?(hz-rem)/m.rN:(num(m.card.L)>0?num(m.card.L):(hz-rem)/m.rN); }
function evtsOf(e,lo){ const m=miOf(e); if(m.st!=='ok'||!(m.rN>0)) return []; const hz=+P().horizon||0, rem=remOf(e), per=(m.uv||0)*m.q, b=baseLife(e,m);
  let n=m.rN, st=b; if(lo>0&&Math.abs(lo-b)>1e-9){ st=lo; n=Math.max(1,Math.ceil((hz-rem)/lo-1e-9)); }
  return Array.from({length:n},(_,k)=>({y:Math.min(hz,rem+k*st),v:per,e,k})); }
const wiKey=(ci,e)=>ci+'|'+e.id;
// Filter Milieu-indicatie (09-12-2026): welke functies en concepten je ziet. Alleen weergave, de berekening blijft gelijk.
const MIF=['p','h','c','v'];
function miFs(){ return MIF; }   // 09-12-2026 (Stan): geen functiefilter meer, alles uit de concepten telt mee
const miFOK=e=>miFs().includes(partOf(e).k==='p'?'p':partOf(e).f);
const miVis=i=>!(S.miHide&&S.miHide.has(i));
function cEvts(c,ci,wi){ return (c.inst||[]).filter(miFOK).flatMap(e=>evtsOf(e,wi&&S.miLife?S.miLife[wiKey(ci,e)]:0)).sort((a,b)=>a.y-b.y); }
function conceptMI(c){ const r={tot:0,need:0,done:0,miss:[],noq:[],byF:{h:0,c:0,v:0,'':0}};
  (c.inst||[]).forEach(e=>{ const m=miOf(e); if(m.st==='skip') return; r.need++;
    if(m.st==='missing') r.miss.push(e); else r.done++;
    if(m.st==='noqty') r.noq.push(e);
    if(m.st==='ok'){ r.tot+=m.v; r.byF[partOf(e).f]+=m.v; } });
  return r; }
const eur=v=>'€ '+(+v||0).toLocaleString(S.lang==='nl'?'nl-NL':'en-GB',{minimumFractionDigits:Math.abs(v)<100?2:0,maximumFractionDigits:Math.abs(v)<100?2:0});
const cTitle=i=>i===0?L().noInt:cname(P().concepts[i],i);
/* Relevant cards per element, via the NMD product parts (level 4) and title keywords.
   Key = option name in lower case; own entries ('Overig') fall back to the words of their name. */
const REL={
 'warmtepomp':{p:['Warmtepomp','Warmtebron','Warmtepompomkasting en dakunit']},
 'cv-ketel':{k:['ketel']},
 'airco':{k:['airconditioning']},
 'warmtenet':{p:['Afleverset','Warmte-koudelevering (infrastructuur)']},
 'wko':{p:['Warmte-koudelevering (infrastructuur)','Warmtebron'],k:['wko']},
 'koelmachine':{p:['Koelmachine en koelunit']},
 'mechanische ventilatie wtw':{k:['wtw']},
 'box':{p:['Mechanische ventilatievoorziening'],k:['ventilator']},
 'luchtbehandelingskast':{p:['Luchtbehandelingsunit']},
 'waterleidingen':{p:['Distributieleiding','Leidingisolatie']},
 'luchtkanalen':{p:['Luchtkanaal']},
 'radiatoren':{k:['radiator']},'convectoren':{k:['convector']},
 'vloerverwarming':{p:['Vloerverwarming en vloerkoeling','Vloerverwarmingsbuis']},
 'vloerkoeling':{p:['Vloerverwarming en vloerkoeling','Vloerverwarmingsbuis']},
 'roosters':{p:['Luchtrooster en eindstuk']},
 'systeem c':{k:['mechanische afvoer']},
 'systeem d':{k:['aan- en afvoer','wtw-unit']},
 'centrale thermostaat':{k:['thermostaat']},'lokale thermostaat':{k:['thermostaat']},
 'co2-gestuurd':{k:['co2','co₂']},'vocht-gestuurd':{k:['vochtgestuurd','vocht-gestuurd']},'handmatig':{k:[]},
 'isolatie':{k:[]},'zonwering':{k:['zonwering']},'ventilatoren':{k:['ventilator']},'zonnepanelen':{k:['zonnepane','fotovolta']}
};
function relCards(e){
  const key=String(e.el).trim().toLowerCase(), r=REL[key]||{k:key.split(/[^a-z0-9à-ÿ-]+/).filter(w=>w.length>3)};
  const ps=(r.p||[]).map(x=>x.toLowerCase()), ks=(r.k||[]).map(x=>x.toLowerCase());
  if(!ps.length&&!ks.length) return [];
  const hit=NMD.cards.filter(c=>ps.includes((NMD.parts[c.pt]||'').toLowerCase())||ks.some(k=>c.t.toLowerCase().includes(k)));
  const hv=hit.filter(c=>HVAC.includes(c.el));   // climate installations first (e.g. not the tap-water heat pump from 53 Water)
  return hv.length?hv:hit;
}
const HVAC=['55','56','57','58'];
// Zoom levels for the picker, from narrow to wide: matching → same ODAR category → HVAC installations → all NMD cards.
// Entered by hand via 'Overig…' (not one of the options from the Excel overview): no matching cards are suggested.
const isManual=e=>!optsOf(e.slot).some(o=>same(o,e.el));
function zoomLevels(e){
  const t=L(), m=t.mi, {f,k}=partOf(e), els=NMD.els||{};
  if(k==='p') return [{id:'all',lb:m.zAll,cards:NMD.cards}];   // passive measures: always all NMD cards
  const lv=[{id:'rel',lb:m.zRel(optLbl(e.el)),cards:isManual(e)?[]:relCards(e)}];
  if(k!=='p'){ const lb=k==='R'?'58 '+(els['58']||m.ph.R):k==='T'?'57 '+(els['57']||'')+', '+m.ph.O:FN_EL[f]+' '+(els[FN_EL[f]]||t.fnL[f])+', '+m.ph[k];
    lv.push({id:'cat',lb,cards:NMD.cards.filter(c=>fits(c,e))}); }
  lv.push({id:'hvac',lb:m.zHvac,cards:NMD.cards.filter(c=>HVAC.includes(c.el))});  lv.push({id:'all',lb:m.zAll,cards:NMD.cards});
  return lv;
}
const pickEl=()=>S.pick?P().concepts[S.pick.ci]?.inst.find(x=>x.id===S.pick.id):null;
function curZoom(e){ const lv=zoomLevels(e); let z=lv.find(x=>x.id===S.zoom&&x.cards.length); if(!z){ z=lv.find(x=>x.cards.length)||lv[lv.length-1]; S.zoom=z.id; } return {lv,z}; }
// Card list as a tree like the NMD cluster visualisation: element › component (fold-out) › product part › cards.
function pickList(){
  const e=pickEl(); if(!e) return ''; const m=L().mi, {z}=curZoom(e), q=(S.miq||'').trim().toLowerCase(), cur=e.nmd&&e.nmd.k;
  let cs=z.cards; if(q) cs=cs.filter(x=>(x.t+' '+(x.d||'')+' '+x.id+' '+(x.et||'')+' '+(NMD.comps[x.c]||'')+' '+(NMD.parts[x.pt]||'')).toLowerCase().includes(q));
  if(!cs.length) return `<p class="muted">${m.noRes}</p>`;
  const groups=new Map(); cs.forEach(x=>{ if(!groups.has(x.c)) groups.set(x.c,[]); groups.get(x.c).push(x); });
  const keys=[...groups.keys()].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true})), many=cs.length>40&&!q;
  return keys.map(ck=>{ const list=groups.get(ck), parts=new Map(); list.forEach(x=>{ if(!parts.has(x.pt)) parts.set(x.pt,[]); parts.get(x.pt).push(x); });
    const el=list[0].el, open=!many||list.some(x=>x.k===cur)||keys.length===1;
    return `<details class="ng" ${open?'open':''}><summary><span class="ngc">${esc(ck.replace(/^c:/,''))}</span>${esc((NMD.els&&NMD.els[el]?NMD.els[el]+' › ':'')+(NMD.comps[ck]||''))}<small>${list.length}</small></summary>`+
      [...parts.entries()].map(([pk,arr])=>`<div class="npt">${esc(NMD.parts[pk]||'')}</div>`+arr.sort((a,b)=>(a.x||0)-(b.x||0)||a.t.localeCompare(b.t)).map(x=>`<button type="button" class="nc ${x.k===cur?'on':''} ${x.x?'dx':''}" data-mipc="${esc(x.k)}" aria-pressed="${x.k===cur}"><span class="nt">${esc(x.t)}<small>${esc(m.ph[x.ph]||m.ph[x.ph]||'')}${x.ph&&m.ph[x.ph]?', ':''}${x.L?x.L+' '+m.yrs+', ':''}${x.x?m.deact:x.pub?m.pub:m.unpub}${x.s?', '+m.scTag:''}</small></span><b>${mkiOf(x)!=null?eur(mkiOf(x)):'–'}<small>/ ${esc(x.u)}</small></b></button>`).join('')).join('')+`</details>`; }).join('');
}
function pickerHTML(e){
  const m=L().mi, {lv,z}=curZoom(e);
  return `<div class="npick">
    <label class="nzsel"><select data-mizoomsel="1" aria-label="${esc(m.zoomL)}">${lv.map(x=>`<option value="${x.id}"${x.id===z.id?' selected':''}${x.cards.length?'':' disabled'}>${esc(x.lb)} (${x.cards.length})</option>`).join('')}</select>${I.chevd}</label>
    ${partOf(e).k==='p'?'':isManual(e)?`<p class="nnote">${I.warn} ${esc(m.manual(e.el))}</p>`:!lv[0].cards.length?`<p class="nnote">${I.warn} ${esc(m.noRel(optLbl(e.el)))}</p>`:''}
    <input type="search" id="miq" class="nq" value="${esc(S.miq||'')}" placeholder="${esc(m.search)}" aria-label="${esc(m.search)}" autocomplete="off">
    <div class="ncl" id="ncl">${pickList()}</div></div>`;
}
// Size inputs for a scalable card (NMD scaling formula), or a remark when the card scales without a published formula.
const nfmt=v=>(+v).toLocaleString(S.lang==='nl'?'nl-NL':'en-GB',{maximumFractionDigits:3});
function scaleHTML(e,card,r){ const m=L().mi, sc=scaleOf(card,e.nmd&&e.nmd.dm);
  if(!sc) return card.hs?`<div class="msug">${m.scHs}</div>`:'';
  const own=i=>e.nmd.dm&&e.nmd.dm[i]!==''&&e.nmd.dm[i]!=null;
  const ins=sc.gs.map((g,i)=>`<label>${esc(g.names[0]||m.scSize)} <input type="number" step="any" min="${g.min??''}" max="${g.max??''}" class="${own(g.i)?'':'sug'}" data-mid="${e.id}" data-gi="${g.i}" value="${esc(sc.vals[i])}" aria-label="${esc((g.names[0]||m.scSize)+' ('+g.unit+'): '+optLbl(e.el))}"> ${esc(g.unit)} <small>(${nfmt(g.min)}–${nfmt(g.max)})</small></label>`).join('');
  const st=!sc.custom?m.scRef:!sc.ok?(sc.why==='out'?m.scOut:m.scErr):m.scOk(eur(r.uv),card.u);
  return `<div class="mcm msc"><span>${m.scSize}</span>${ins}</div><div class="msug">${st}${sc.custom?` <button type="button" class="lnk" data-mids="${e.id}">${m.scBack}</button>`:''}</div>`; }
// The concept is the starting point: one card per concept element, grouped by function and ODAR.
// Tijdlijn over het tijdsframe (opgetelde MKI per concept, een trede per plaatsing) met ernaast
// 'Wat als het langer meegaat?' voor het gekozen concept (09-12-2026).
// Begrip MKI met uitleg bij aanwijzen of focus, en een link naar de Uitleg (09-12-2026)
function nmdTerm(w){ const t=L(), m=t.mi; return `<span class="term" tabindex="0">${esc(w||t.nmdT)}<span class="tpop" role="tooltip"><b>${esc(t.nmdT)}</b><span>${esc(t.nmdP)}</span><button type="button" class="tgo" data-mkiul="1">${esc(m.mkiGo)}<svg width="14" height="14" viewBox="17 11 20 20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 27.6Q27 23.4 34 14.3M25.4 15.1C28.4 14.6 31.3 14.3 34.3 14.1C34.2 17.1 34 19.9 33.7 22.8"/></svg></button></span></span>`; }
function mkiTerm(w){ const m=L().mi; return `<span class="term" tabindex="0">${esc(w||'MKI')}<span class="tpop" role="tooltip"><b>${esc(m.mkiT)}</b><span>${esc(m.mkiP)}</span><button type="button" class="tgo" data-mkiul="1">${esc(m.mkiGo)}<svg width="14" height="14" viewBox="17 11 20 20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 27.6Q27 23.4 34 14.3M25.4 15.1C28.4 14.6 31.3 14.3 34.3 14.1C34.2 17.1 34 19.9 33.7 22.8"/></svg></button></span></span>`; }
function miTL(){ const t=L(), m=t.mi, p=P(), ci=S.mic, c=p.concepts[ci], inst=c.inst||[], H=+p.horizon||20, W=640, Ht=230, L0=64, R0=14, T0=14, B0=30, iw=W-L0-R0, ih=Ht-T0-B0;
  const base=p.concepts.map((x,i)=>cEvts(x,i,false)), wi=cEvts(c,ci,true), sum=ev=>ev.reduce((a,b)=>a+b.v,0), wiTot=sum(wi), bTot=sum(base[ci]);
  if(!base.some(ev=>ev.length)) return {html:`<section class="mtl2"><h3>${esc(m.tlH(H))}</h3><p class="tls">${m.tlNone}</p></section>`,chart:'',res:''};
  const mx=Math.max(1e-9,...base.filter((_,i)=>miVis(i)||i===ci).map(sum),wiTot), X=y=>L0+y/H*iw, Y=v=>T0+ih-v/mx*ih;
  const path=ev=>{ let cum=0, d=`M${X(0)},${Y(0)}`; ev.forEach(o=>{ d+=`H${X(o.y).toFixed(1)}V${Y(cum+=o.v).toFixed(1)}`; }); return d+`H${X(H)}`; };
  const step=H<=10?2:H<=30?5:10, ticks=[]; for(let y=0;y<=H;y+=step) ticks.push(y);
  const grid=[0,.5,1].map(f=>`<line x1="${L0}" x2="${W-R0}" y1="${Y(mx*f)}" y2="${Y(mx*f)}"/><text x="${L0-8}" y="${Y(mx*f)+4}" text-anchor="end">${esc(eur(mx*f))}</text>`).join('')
    +ticks.map(y=>`<text x="${X(y)}" y="${Ht-8}" text-anchor="middle">${y===0?esc(m.tlNow):y}</text>`).join('');
  const diff=Math.abs(wiTot-bTot)>0.005, what=o=>o.k===0&&!remOf(o.e)?m.tlPlace:m.tlRepl;
  const lines=p.concepts.map((x,i)=>i===ci||!miVis(i)?'':`<path d="${path(base[i])}" class="ln" style="--cc:${C(i)}"/>`).join('')
    +(diff?`<path d="${path(base[ci])}" class="ln was" style="--cc:${C(ci)}"/>`:'')+`<path d="${path(wi)}" class="ln on" style="--cc:${C(ci)}"/>`;
  let cum=0; const dots=wi.map(o=>{ cum+=o.v; return `<circle cx="${X(o.y).toFixed(1)}" cy="${Y(cum).toFixed(1)}" r="5" style="--cc:${C(ci)}"><title>${esc(m.tlY+' '+Math.round(o.y)+': '+optLbl(o.e.el)+' '+what(o)+', '+eur(o.v))}</title></circle>`; }).join('');
  const svg=`<svg class="tlsvg" viewBox="0 0 ${W} ${Ht}" role="img" aria-label="${esc(m.tlH(H))}"><g class="tlg0">${grid}</g>${lines}${dots}</svg>`;
  // momenten per jaar en handeling samengevoegd: 'nu: isolatie, warmtepomp en airco plaatsen'
  const grp=[]; wi.forEach(o=>{ const y=Math.round(o.y), w=what(o), g=grp.find(x=>x.y===y&&x.w===w); if(g){ if(!g.n.includes(optLbl(o.e.el))) g.n.push(optLbl(o.e.el)); } else grp.push({y,w,n:[optLbl(o.e.el)]}); });
  const lst=a=>a.length<2?a[0]:a.slice(0,-1).join(', ')+(S.lang==='nl'?' en ':' and ')+a[a.length-1];
  const mom=grp.map(g=>`<span class="tlm"><b>${g.y===0?esc(m.tlNow):esc(m.tlY)+' '+g.y}</b>${esc(lst(g.n))} ${esc(g.w)}</span>`).join('');
  const chart=`<h3>${esc(m.tlH(H))}</h3><p class="tls">${m.tlS.replace('{MKI}',mkiTerm())}</p>${svg}${mom?`<div class="tlms"><span class="tlmh" style="--cc:${C(ci)}"><i></i>${esc(cTitle(ci))}</span>${mom}</div>`:''}`;
  // wat als: alleen onderdelen die binnen het tijdsframe vervangen worden
  const cand=inst.filter(miFOK).map(e=>{ const q=miOf(e); if(q.st!=='ok'||!(q.rN>1)) return null; const b=Math.round(baseLife(e,q)), mxL=Math.ceil(H-remOf(e)); return mxL>b?{e,b,mxL}:null; }).filter(Boolean);
  const sliders=cand.map(({e,b,mxL})=>{ const v=Math.round(S.miLife&&S.miLife[wiKey(ci,e)]||b), n=evtsOf(e,v).length;
    return `<div class="wis"><div class="wil"><span>${esc(optLbl(e.el))}</span><b>${esc(m.wiYr(v))}${v>b?` <em>${esc(m.wiPlus(v-b))}</em>`:''}</b></div>
      <input type="range" min="${b}" max="${mxL}" step="1" value="${v}" data-wil="${e.id}" aria-label="${esc(optLbl(e.el))}" style="--pv:${((v-b)/(mxL-b)*100).toFixed(1)}%">
      <small>${esc(m.wiCnt(n))} ${esc(m.wiIn(H))}</small></div>`; }).join('');
  const res=cand.length?`<div class="wir"><span>${m.wiRes}</span><b>${eur(wiTot/H)}<small> ${m.perYr}</small></b><em class="${diff?'down':''}">${diff?esc(m.wiSave(eur((bTot-wiTot)/H))):m.wiSame}</em>${diff?`<button type="button" class="lnk mut" data-wireset="1">${m.wiReset}</button>`:''}</div>`:'';
  return {chart,res,html:`<section class="mtl2"><div class="tlg"><div class="tlc">${chart}</div>
    <aside class="wi" style="--cc:${C(ci)}"><h3>${m.wiH}</h3><p class="tls">${cand.length?m.wiP:m.wiNo}</p>${sliders}<div class="wirw">${res}</div>${cand.length?`<p class="win">${m.wiNote}</p>`:''}</aside></div></section>`}; }
// schuifje 'Wat als': grafiek, uitkomst en label bijwerken zonder het schuifje zelf te vervangen (anders stopt het slepen)
function wiInput(el){ const id=el.dataset.wil, c=P().concepts[S.mic], e=(c.inst||[]).find(x=>x.id===id); if(!e) return;
  S.miLife=S.miLife||{}; S.miLife[wiKey(S.mic,e)]=+el.value; const x=miTL(), tc=RT.querySelector('.tlc'), rw=RT.querySelector('.wirw'); if(tc) tc.innerHTML=x.chart; if(rw) rw.innerHTML=x.res;
  const tmp=document.createElement('div'); tmp.innerHTML=x.html; const nw=tmp.querySelector(`[data-wil="${CSS.escape(id)}"]`)?.closest('.wis'), ow=el.closest('.wis');
  if(nw&&ow){ ow.querySelector('.wil').innerHTML=nw.querySelector('.wil').innerHTML; ow.querySelector('small').innerHTML=nw.querySelector('small').innerHTML; el.style.setProperty('--pv',nw.querySelector('input').style.getPropertyValue('--pv')); } }
function renderMI(){
  if(S.mode!=='mi') return;
  const t=L(), m=t.mi, p=P(), pg=$('mipage');
  S.mic=Math.max(0,Math.min(S.mic,p.concepts.length-1)); const ci=S.mic, c=p.concepts[ci], inst=c.inst||[];
  if(S.pick&&(S.pick.ci!==ci||!pickEl())) S.pick=null;
  const all=p.concepts.map(conceptMI), cur=all[ci];
  // Een onderdeel is één regel. Klik je erop, dan schuift de kaart van rechts uit, zoals bij het radardiagram.
  if(S.miOpen&&!inst.some(e=>e.id===S.miOpen)) S.miOpen=null;
  // Inhoud van het uitschuifpaneel: de gekozen kaart met aantallen, of de kaartkiezer.
  // 08-12-2026: het linkerpaneel van een onderdeel: een kop, de gekozen kaart in een kader met aantal, plaatsingen en
  // uitkomst, of de kaartkiezer. Terug gaat via 'Alle onderdelen'.
  const panel=e=>{ const r=miOf(e), card=r.card, {f,k}=partOf(e), open=!!(S.pick&&S.pick.id===e.id), hz=+p.horizon||0;
    const sub=k==='p'?t.pas:t.fnL[f]+', '+String(m.ph[k]||'').toLowerCase();
    let body='', pick=false;
    if(r.st==='skip') body=`<p class="msug">${m.skipS}</p>`;
    else if(r.st==='none') body=`<p class="msug">${m.noneS}</p><div class="mka"><button type="button" class="lnk" data-minone="${e.id}">${m.undoNone}</button></div>`;
    else if(card&&!open){ const sg=sugInfo(e,card), meta=[NMD.els&&NMD.els[card.el]?card.el+' '+NMD.els[card.el]:'',card.L?card.L+' '+m.yrs:'',r.uv!=null?eur(r.uv)+' '+m.perU+' '+card.u:''].filter(Boolean).join(', ');
      body=`<div class="mkc"><div class="mkt">${esc(card.t)}</div><div class="mks">${esc(meta)}</div>
        <div class="mkf"><label for="mq-${e.id}">${m.qty}</label><input id="mq-${e.id}" type="number" min="0" step="any" data-miq="${e.id}" value="${esc(e.nmd.q??'')}" placeholder="–"><span>${esc(card.u)}</span>
          <label for="mr-${e.id}">${m.rep2} ${fiLamp(m.rep,m.sugT(sg).replace(/<[^>]+>/g,''))}</label><input id="mr-${e.id}" type="number" min="0" step="1" class="${ownRep(e)?'':'sug'}" data-mir="${e.id}" value="${esc(ownRep(e)?e.nmd.r:(sg.v??''))}" placeholder="–"><span></span></div>
        ${ownRep(e)&&sg.v!=null?`<div class="msug">${m.own} <button type="button" class="lnk" data-mirs="${e.id}">${m.sugBack(sg.v)}</button></div>`:''}
        ${scaleHTML(e,card,r)}${card.x?`<div class="msug mdeact">${I.warn} ${m.deactN}</div>`:''}
        <div class="mkr"><span>${m.resL(hz)}</span><b class="${r.st==='ok'?'':'q'}">${r.st==='ok'?eur(r.v):(r.rN==null?m.repQ:m.qtyQ)}</b></div></div>
        <div class="mka"><button type="button" class="cbtn" data-mipick="${e.id}">${m.other}</button><button type="button" class="lnk mut" data-mirm="${e.id}">${m.rmShort}</button></div>`; }
    else { pick=true; body=`${pickerHTML(e)}<div class="mka">${card?`<button type="button" class="lnk mut" data-mipick="${e.id}">${m.cancel}</button>`:`<button type="button" class="lnk mut" data-minone="${e.id}">${m.none}</button>`}</div>`; }
    // in de kaartkiezer staat onder de naam 'Kies een NMD-kaart' in plaats van functie en onderdeel (09-12-2026)
    return `<div class="mph"><h3>${esc(optLbl(e.el))}</h3><p>${pick?esc(m.pickH).replace(/NMD-kaart|NMD card/,x=>nmdTerm(x)):esc(sub)}</p></div><div class="mec mpan">${body}</div>`; };
  // 09-12-2026 (feedback Sasja): links een filterkolom zoals bij de andere tabs; de concepten naast elkaar, met per
  // installatie een uitklapmenu (NMD-kaart, aantal, plaatsingen). Filters veranderen alleen wat je ziet.
  const hz=+p.horizon||1, TOT=!!S.miTot, dv=v=>TOT?v:v/hz, vis=p.concepts.map((x,i)=>i).filter(miVis);
  const fAll=p.concepts.map(x=>conceptMI({...x,inst:(x.inst||[]).filter(miFOK)}));
  const mxy=Math.max(0,...vis.map(i=>fAll[i].tot)), FK=['h','c','v',''], fcol=f=>f?'var(--f'+f+')':'var(--fp)', flab=f=>f?t.fnL[f]:m.ph.p;
  const used=FK.filter(f=>vis.some(i=>fAll[i].byF[f]>0));
  const y0=fAll[0]&&fAll[0].done?fAll[0].tot:null;
  const instRows=(x,i)=>{ const r=fAll[i], ins=(x.inst||[]).filter(miFOK);
    const grp=FN.filter(f=>miFs().includes(f)).map(f=>[t.fnL[f],ins.filter(e=>partOf(e).f===f)]).concat(miFs().includes('p')?[[m.ph.p,ins.filter(e=>partOf(e).k==='p')]]:[]).filter(z=>z[1].length);
    return grp.map(([h,its])=>`<div class="mog"><h4>${h}</h4>${its.map(e=>{ const q=miOf(e), k=partOf(e).k, open=S.miOpen===e.id;
      const val=q.st==='ok'?`<span class="mob"><i style="width:${r.tot>0?Math.max(3,q.v/r.tot*100):0}%;background:${fcol(k==='p'?'':partOf(e).f)}"></i></span><b>${eur(dv(q.v))}</b>`:`<em class="${q.st==='skip'||q.st==='none'?'':'q'}">${esc(q.st==='skip'?m.stays:q.st==='none'?m.noneOn:!q.card?m.pick:m.qtyQ)}</em>`;
      return `<button type="button" class="mor mib${open?' open':''}" data-miopen="${e.id}" aria-expanded="${open}"><span>${k==='p'?'':`<small>${esc(m.ph[k]||'')}</small>`}${esc(optLbl(e.el))}</span>${val}${I.chev}</button>`; }).join('')}</div>`).join('')||`<p class="muted">${m.empty}</p>`; };
  const cards=`<div class="mcards">`+vis.map(i=>{ const x=p.concepts[i], r=fAll[i], open=r.need-r.done;
    const segs=used.map(f=>r.byF[f]>0&&mxy>0?`<i style="width:${r.byF[f]/mxy*100}%;background:${fcol(f)}" title="${esc(flab(f)+': '+eur(dv(r.byF[f])))}"></i>`:'').join('');
    const d=i>0&&r.done&&y0!=null?dv(r.tot)-dv(y0):null;
    const vs=d==null?'':Math.abs(d)<0.005?m.vsEq:m.vsB(eur(Math.abs(d)),d>0);
    return `<article class="mcard${i===ci?' on':''}" style="--cc:${C(i)}">
      <button type="button" class="mcsel" data-mic="${i}" aria-pressed="${i===ci}"><span class="mcl1"><i></i>${esc(cTitle(i))}</span>
        ${r.done?`<span class="mbig">${eur(dv(r.tot))}<small>${TOT?esc(m.totL(hz)):m.perYr}</small></span>`:`<span class="mbig none">${m.notYet}</span>`}
        <span class="mcb">${segs}</span>
        ${vs?`<span class="mvs${d>0.005?' up':d<-0.005?' down':''}">${esc(vs)}</span>`:''}
        ${open>0?`<small class="q">${m.openN(open)}</small>`:''}</button>
      <div class="mcx">${x.desc?`<p class="mcd">${esc(x.desc)}</p>`:''}${instRows(x,i)}</div></article>`; }).join('')+'</div>'
;
  const leg=used.length?`<div class="mleg">${used.map(f=>`<span><i style="background:${fcol(f)}"></i>${esc(flab(f).toLowerCase())}</span>`).join('')}</div>`:'';
  const tlBox=S.miTL?`<section class="mtlw open"><p class="tls">${esc(m.tlxS)}</p>${miTL().html}</section>`:'';
  const oe=S.miOpen&&(p.concepts[ci].inst||[]).find(e=>e.id===S.miOpen);
  // 09-12-2026 (Stan): het paneel zoals bij Interventies: rechts in het werkvlak, met een greep om het in te klappen
  const drawer=oe?`<button type="button" class="pgrip mgrip" data-migrip="1" title="${esc(S.miPc?t.showP:t.hideP+' '+m.dragW)}" aria-label="${esc(S.miPc?t.showP:t.hideP)}"><svg class="gl" width="10" height="18" viewBox="0 0 10 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 2v14M7 2v14"/></svg>${I.chev}</button><aside class="pop mipop" id="mipop" aria-label="${esc(optLbl(oe.el))}" style="--cc:${C(ci)}"><div class="mipin"><div class="mipoph"><span><i></i>${esc(cTitle(ci))}</span><button type="button" class="mipx" data-miclose="1" aria-label="${esc(m.popC)}" title="${esc(m.popC)}"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>${panel(oe)}</div></aside>`:'';
  const y=scrollY, pillB=(attr,k,lab,on,st='')=>`<button type="button" class="pill${on?' on':''}" data-${attr}="${k}" aria-pressed="${on}"${st}>${lab}</button>`;
  const prg=vis.map(i=>{ const r=all[i], miss=(p.concepts[i].inst||[]).find(e=>miOf(e).st==='missing'); return r.need?`<div class="mprg" style="--cc:${C(i)}"><span><i></i>${esc(cTitle(i))}</span><small>${esc(m.prg(r.done,r.need))}</small>${miss?`<button type="button" class="lnk" data-miopen="${miss.id}">${m.prgGo}</button>`:''}</div>`:''; }).join('');
  const aside=`<aside class="side biside2 miside3"><div class="sideh"><h2>${t.bxF}</h2><button type="button" class="sfold" data-misd="1" title="${esc(t.foldS)}" aria-label="${esc(t.foldS)}" aria-expanded="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg></button></div>
    <div class="bsg"><h3>${m.vwH}${fiLamp(m.vwH,t.fiMv)}</h3><div class="bvw" role="group" aria-label="${esc(m.vwH)}"><button type="button" data-mitot="0" aria-pressed="${!TOT}" class="${TOT?'':'on'}"><span>${m.vwY}</span></button><button type="button" data-mitot="1" aria-pressed="${TOT}" class="${TOT?'on':''}"><span>${m.vwT}</span></button></div></div>
    <div class="bsg"><h3>${m.csH}${fiLamp(m.csH,t.fiMc)}</h3><div class="pills bfp">${p.concepts.map((x,i)=>pillB('mihide',i,`<i></i>${esc(cTitle(i))}`,miVis(i),` style="--cc:${C(i)}"`)).join('')}</div></div>
    <div class="bsg"><h3>${m.hzH}${fiLamp(m.hzH,t.fiMh)}</h3><div class="pills bfp">${[20,30,35,50].map(v=>pillB('hz',v,v+' '+t.years,+p.horizon===v)).join('')}</div></div>
    ${prg?`<div class="bsg mprgs"><h3>${m.prgH}${fiLamp(m.prgH,t.fiMp)}</h3>${prg}</div>`:''}</aside>`;
  pg.innerHTML=`<div class="layout milay mi3${S.miMin?' sc':''}">${aside}<div class="main"><div class="mhead"><button type="button" class="cartb oksb" data-misd="0" aria-expanded="false"><span>${t.bxF}</span></button></div>
    <div class="mistage${oe?' po':''}${oe&&S.miPc?' pc':''}"${oe&&S.miPW?` style="--pw:${S.miPW}px"`:''}>
      <div class="mtop"><span></span><span class="mtbs">${p.concepts.some(x=>(x.inst||[]).length)?`<button type="button" class="tbb mtlb" data-mitl="1" aria-expanded="${!!S.miTL}"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 20h18"/><path d="M4 16h5v-5h5V7h6"/></svg><span>${S.miTL?m.tlxC:m.tlxO}</span></button>`:''}<button type="button" class="tbb" data-minote="1" aria-haspopup="dialog">${I.bulb}<span>${m.howT2}</span></button></span></div>
      ${p.concepts.some(x=>(x.inst||[]).length)?tlBox+`<div class="mchw"><div><h3 class="mch"><span>${esc(TOT?m.cmpH(p.horizon).replace(/ per jaar| per year/,''):m.cmpH(p.horizon)).replace(/MKI-indicatie|MKI indication/,x=>mkiTerm(x))}</span></h3><p class="tls">${esc(m.instClick).replace(/NMD-kaart|NMD card/,x=>nmdTerm(x))}</p></div>${leg}</div>`+cards+drawer:`<p class="muted">${m.empty}</p><button type="button" class="cbtn" data-tool2="ev">${m.toEV}${I.arrow}</button>`}
    </div>
  </div></div>`;
  scrollTo(0,y);
}
// Options popup for one part (S.dd), shown in the shared modal.
// Huidige installaties (08-12-2026): bovenaan wat er in het gebouw zit, met de resterende levensduur per installatie;
// daaronder een aparte knop om toe te voegen. Zo kan hetzelfde type vaker voorkomen (bijvoorbeeld twee cv-ketels).
// Volgnummer als hetzelfde type vaker in een onderdeel zit (Cv-ketel 1, Cv-ketel 2).
function biNth(e){ const sm=listOf('bi').filter(x=>x.slot===e.slot&&same(x.el,e.el)); return sm.length>1?' '+(sm.indexOf(e)+1):''; }
function biListHTML(slot){ const t=L(), pas=slot==='p', addL=pas?t.biAddP:t.biAdd, pickL=pas?t.biPickP:t.biPick, cur=listOf('bi').filter(e=>e.slot===slot), open=S.biAdd||!cur.length;
  const nth=biNth;
  const rows=cur.map((e,i)=>`<li class="birow"><span class="nm">${esc(optLbl(e.el))}${nth(e,i)}</span><label class="oyr"><input type="number" min="0" data-ddf="rem" data-id="${e.id}" value="${esc(e.rem??'')}" placeholder="–" aria-label="${esc(t.biRem+': '+optLbl(e.el)+nth(e,i))}"><span>${t.yr}</span></label><button type="button" class="cx" data-rm="${e.id}" data-ctx="bi" aria-label="${esc(t.rmEl)}" title="${esc(t.rmEl)}">${I.x}</button></li>`).join('');
  const opts=optionsFor(slot,'bi').map(o=>{ const n=cur.filter(e=>same(e.el,o)).length;
    return `<button type="button" class="opt" data-biopt="${esc(o)}" data-slot="${slot}"><span class="bx">${I.plus}</span><span class="ol">${esc(optLbl(o))}</span>${n?`<span class="otag">${esc(t.biN(n))}</span>`:''}</button>`; }).join('');
  return `<div class="bihave"><div class="bihh"><h3>${t.biHave}</h3>${cur.length?`<span>${t.biRem}</span>`:''}</div>${cur.length?`<ul class="bil">${rows}</ul>`:`<p class="ihint">${t.biNone}</p>`}</div>
    ${cur.length?`<button type="button" class="cbtn biadd" data-biadd="1" aria-expanded="${open}">${I.plus}${addL}</button>`:''}
    ${open?`<div class="bipick">${cur.length?'':`<div class="bihh"><h3>${addL}</h3></div>`}<p class="ihint">${pickL}</p><div class="olist">${opts}
      <button type="button" class="opt oth" data-othx="${slot}" aria-expanded="${S.oth===slot}"><span class="bx">${I.plus}</span>${t.oth}</button>
      ${S.oth===slot?`<div class="othin"><input id="oth-in" data-oth="${slot}" maxlength="40" autocomplete="off" placeholder="${esc(t.othPh)}" aria-label="${esc(t.othPh)}"><button type="button" class="cbtn" data-othadd="${slot}">${t.othAdd}</button></div>`:''}</div></div>`:''}`; }
function renderDD(){
  const m=$('modal'), slot=S.dd; if(!slot){ return; }
  const t=L(), p=P(), ctx=S.ddc, bi=ctx==='bi', list=listOf(ctx), [g,k]=slot.split('-'), title=slot==='p'?t.pas:t.slotL[k];
  const eb=(bi?t.biName:(+ctx===0?t.noInt:cname(p.concepts[+ctx],+ctx)))+(slot==='p'?'':', '+t.fnL[g]);
  // For a concept, options that are already in the building are tagged 'aanwezig'. A ticked option gets a number box
  // to enter its remaining lifespan (existing installations) or lifespan (concept) right away.
  const f=bi?'rem':'life', fl=bi?t.remL:t.lifeL;
  const opts=optionsFor(slot,ctx).map(o=>{const it=findIn(list,slot,o);
    return `<div class="orow"><button type="button" class="opt" data-opt="${esc(o)}" data-slot="${slot}" aria-pressed="${!!it}"><span class="bx"></span><span class="ol">${esc(optLbl(o))}</span>${!bi&&findOpt(p,slot,o)?`<span class="otag">${t.aanw}</span>`:''}</button>`+
      (it?`<label class="oyr"><input type="number" min="${bi?0:1}" data-ddf="${f}" data-id="${it.id}" value="${esc(it[f]??'')}" placeholder="–" aria-label="${esc(fl+': '+optLbl(o))}"><span>${t.yr}</span></label>`:'')+`</div>`;}).join('');
  const lst=`<div class="ohead"><span>${fl}</span></div><div class="olist">${opts}
      <button type="button" class="opt oth" data-othx="${slot}" aria-expanded="${S.oth===slot}"><span class="bx">${I.plus}</span>${t.oth}</button>
      ${S.oth===slot?`<div class="othin"><input id="oth-in" data-oth="${slot}" maxlength="40" autocomplete="off" placeholder="${esc(t.othPh)}" aria-label="${esc(t.othPh)}"><button type="button" class="cbtn" data-othadd="${slot}">${t.othAdd}</button></div>`:''}</div>`;
  // Bestaande installaties: schuift van rechts uit, met dezelfde opbouw als de kaart bij Milieu-indicatie.
  if(bi){ const host=RT.getElementById('bipop'); if(!host){ renderBI(); return; }
    const st=host.scrollTop;
    host.innerHTML=`<div class="ph"><div><div class="eb">${esc(slot==='p'?t.biName:t.fnL[g])}</div><h2 class="hh" tabindex="0">${esc(title)}<span class="hpop" role="tooltip">${t.popSb}</span></h2></div><button type="button" class="px" data-mclose="1" aria-label="${t.close}">${I.x}</button></div>
      <div class="pb">${okLink(slot)?`<div class="okbox"><b>${esc(t.okBoxH)}</b><span>${esc(t.okBoxP)}</span>${okLink(slot,true)}</div>`:''}${biListHTML(slot)}<div class="mdone"><button type="button" class="cbtn pri" data-mclose="1">${t.ddDone}</button></div></div>`;
    host.scrollTop=st; return; }
  m.innerHTML=`<div class="mbox ipop" role="dialog" aria-modal="true" aria-labelledby="mT"><div class="ph"><div><div class="eb">${esc(eb)}</div><h2 id="mT">${esc(title)}</h2><p>${bi?t.popSb:t.popSc}</p></div><button type="button" class="px" data-mclose="1" aria-label="${t.close}">${I.x}</button></div>
    <div class="mb"><div class="ohead"><span>${fl}</span></div><div class="olist">${opts}
      <button type="button" class="opt oth" data-othx="${slot}" aria-expanded="${S.oth===slot}"><span class="bx">${I.plus}</span>${t.oth}</button>
      ${S.oth===slot?`<div class="othin"><input id="oth-in" data-oth="${slot}" maxlength="40" autocomplete="off" placeholder="${esc(t.othPh)}" aria-label="${esc(t.othPh)}"><button type="button" class="cbtn" data-othadd="${slot}">${t.othAdd}</button></div>`:''}</div></div>
    <div class="pact ipact"><button type="button" class="cbtn pri" data-mclose="1">${t.ddDone}</button></div></div>`;
  m.hidden=false;
}
function closeDD(){ const s=S.dd, c=S.ddc; S.dd=null; S.oth=null; $('modal').hidden=true; if(c==='bi'&&S.mode==='bi') renderBI(); if(s) RT.querySelector(`.addb[data-dd="${CSS.escape(s)}"][data-ctx="${c}"]`)?.focus(); }
function renderChips(){
  const t=L(), p=P(), sel=S.sel&&S.sel.t==='c'?S.sel.i:null;
  $('chips').innerHTML=p.concepts.map((c,i)=>`<span class="gnl gc ${sel===i?'on':''} ${c.vis?'':'off'}" style="--cc:${C(i)}"><button type="button" class="vt" data-vis="${i}" aria-pressed="${c.vis}" title="${esc(c.vis?t.hideC:t.showC)}" aria-label="${esc((c.vis?t.hideC:t.showC)+': '+cname(c,i))}"><span class="c">${I.poly}</span></button><button type="button" class="op" data-c="${i}"><span class="t">${esc(cname(c,i))}</span><b>${fmt(avgC(c))}</b></button></span>`).join('')
    +(p.concepts.length<MAXC?`<button type="button" class="gnl add" data-add="1" title="${esc(t.addC)}">${I.plus}</button>`:'')
    +`<button type="button" class="gnl all" data-view="table"><span class="c" style="background:var(--accent)">${I.grid}</span><span class="t">${t.all}</span></button>`
    // uitleg bij het radardiagram achter 'Hoe werkt dit?' in plaats van een melding over het diagram (09-12-2026)
    +`<button type="button" class="tbb ejhow" data-ejhow="1" aria-haspopup="dialog">${I.bulb}<span>${esc(t.mi.howT2)}</span></button>`;
}

/* ---------- panel ---------- */
function pipsHTML(ci,ai){
  const v=P().concepts[ci].s[ai]; let h=`<div class="pips" style="--pc:${C(ci)}" data-pc="${ci}" data-pa="${ai}">`;
  for(let k=0;k<=5;k++) h+=`<button type="button" class="pip ${v===k?'on':(v!==null&&k<v?'below':'')}" data-v="${k}" aria-label="${k}" aria-pressed="${v===k}">${k}</button>`;
  return h+'</div>';
}
function updPips(ci,ai){ RT.querySelectorAll(`.pips[data-pc="${ci}"][data-pa="${ai}"]`).forEach(el=>{el.outerHTML=pipsHTML(ci,ai);}); }
function updHead(){
  // refresh averages shown in panel header, table header and chips without re-rendering inputs
  const p=P(); renderChips();
  RT.querySelectorAll('[data-avg]').forEach(el=>{const c=p.concepts[+el.dataset.avg]; if(c) el.textContent=fmt(avgC(c));});
  RT.querySelectorAll('[data-cavg]').forEach(el=>{const [ci,k]=el.dataset.cavg.split(':'); const c=p.concepts[+ci]; if(c) el.textContent=fmt(catAvg(c,k));});
  RT.querySelectorAll('[data-prog]').forEach(el=>{const c=p.concepts[+el.dataset.prog]; if(c) el.textContent=L().scored(c.s.filter(v=>v!==null).length);});
  if(S.sel&&S.sel.t==='c'&&S.sel.i>0){ const d=$('dil'); if(d) d.innerHTML=dilHTML(S.sel.i); }
  RT.querySelectorAll('.side .ck[data-vis] .n').forEach((el,i)=>{ if(p.concepts[i]) el.textContent=fmt(avgC(p.concepts[i])); });
}
function dilHTML(ci){
  const t=L(), p=P(), c=p.concepts[ci], ref=p.concepts[0];
  if(!ref.s.some(v=>v!==null)||!c.s.some(v=>v!==null)) return `<p class="muted">${t.noDiff}</p>`;
  const chips=CATS.filter(k=>!S.cats.size||S.cats.has(k)).map(k=>{const a=catAvg(c,k),b=catAvg(ref,k); if(a===null||b===null) return ''; const d=Math.round((a-b)*10)/10; return `<span class="dchip ${d>0?'p':d<0?'n':'z'}">${CAT[k][S.lang].replace(/ ?aspecten| aspects/,'')} ${sgn(d)}</span>`;}).join('');
  const diffs=AX().map(a=>({a,d:(c.s[a.i]!==null&&ref.s[a.i]!==null)?c.s[a.i]-ref.s[a.i]:null})).filter(x=>x.d);
  const up=diffs.filter(x=>x.d>0).sort((x,y)=>y.d-x.d).slice(0,3), dn=diffs.filter(x=>x.d<0).sort((x,y)=>x.d-y.d).slice(0,3);
  const li=(arr,cls)=>arr.map(x=>`<b class="${cls}">${x.d>0?'+':'−'}${Math.abs(x.d)}</b><span>${esc(lbl(x.a))}</span>`).join('');
  return `<div class="dchips">${chips}</div>`+(up.length?`<div class="grp-t">${t.better}</div><div class="dl">${li(up,'p')}</div>`:'')+(dn.length?`<div class="grp-t">${t.worse}</div><div class="dl">${li(dn,'n')}</div>`:'');
}
function renderPop(){
  const pop=$('pop'), t=L(), p=P();
  const gr=$('pgrip');
  if(!S.sel){ pop.hidden=true; gr.hidden=true; S.min=false; $('stage').classList.remove('po','pc'); return; }
  pop.hidden=false; $('stage').classList.add('po'); $('stage').classList.toggle('pc',S.min);
  gr.hidden=false; const gc=S.sel.t==='c'?C(S.sel.i):'transparent'; gr.innerHTML='<svg class="gl" width="10" height="18" viewBox="0 0 10 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 2v14M7 2v14"/></svg>'+I.chev+`<i style="background:${gc}"></i>`; gr.title=(S.min?t.showP:t.hideP)+(S.sideMin&&!S.min&&innerWidth>760?(S.lang==='nl'?'. Sleep om breder te maken':'. Drag to widen'):''); gr.setAttribute('aria-label',gr.title); gr.setAttribute('aria-expanded',String(!S.min));
  const x=`<button type="button" class="px" data-close="1" aria-label="${t.close}">${I.x}</button>`;
  let h='';
  if(S.sel.t==='c'){
    const i=S.sel.i, c=p.concepts[i], col=C(i);
    const groups=CATS.filter(k=>!S.cats.size||S.cats.has(k)).map(k=>`<div class="grp-t"><span><i class="sq" style="background:${CAT[k].hex}"></i>${CAT[k][S.lang]}</span><b data-cavg="${i}:${k}">${fmt(catAvg(c,k))}</b></div>`+
      A.filter(a=>a.c===k).map(a=>`<div class="arow ${S.hl===a.i?'hl':''}" data-row="${a.i}"><button type="button" class="an" data-asp="${a.i}">${esc(lbl(a))}</button>${pipsHTML(i,a.i)}</div>`).join('')).join('');
    const inst=c.inst||[];
    const keeps=inst.length?`<ul class="isum">${inst.map(e=>{const st=cStat(e); return `<li><span><small>${esc(slotCtx(e))}</small>${esc(optLbl(e.el))}</span><b class="${st.k}">${esc(st.s)}</b></li>`;}).join('')}</ul>`:`<p class="muted">${t.instNone}</p>`;
    h=`<div class="ph"><div><h2 class="cnh"><span id="popT">${esc(cname(c,i))}</span><button type="button" class="pen ${S.editC?'on':''}" data-cedit="1" title="${esc(t.editC)}" aria-label="${esc(t.editC)}" aria-pressed="${!!S.editC}">${I.pen}</button></h2><p class="pm"><span><span data-avg="${i}">${fmt(avgC(c))}</span> ${t.avgL}${S.cats.size?' ('+t.filtered+')':''}</span><span data-prog="${i}">${t.scored(c.s.filter(v=>v!==null).length)}</span></p></div>${x}</div>
      <div class="pb">${S.editC?`<div class="fx"><label for="cName">${t.name}</label><input id="cName" data-cf="name" value="${esc(c.name)}"><label for="cDesc">${t.desc}</label><textarea id="cDesc" data-cf="desc" placeholder="${esc(t.descPh)}">${esc(c.desc)}</textarea></div>${i>0?`<div class="pact" style="padding-top:8px"><button type="button" class="cbtn del" data-rmc="${i}">${t.rmC}</button></div>`:''}`:(c.desc?`<p class="cdesc">${esc(c.desc)}</p>`:'')}
      ${c.src&&c.src.length?`<div class="grp-t">${t.srcT}</div>`+c.src.map(k=>`<button type="button" class="kp srci" data-okitem="${esc(k)}"><span class="dot"></span><span>${esc(window.OK&&OK.itemName?OK.itemName(k):k)}</span></button>`).join(''):''}
      ${groups}
      <div class="grp-t">${t.instT}</div>${keeps}
      ${(()=>{ const r=conceptMI(c); return r.need?`<p class="mkil"><span>${t.mi.total}: <b>${r.done?eur(r.tot):'–'}</b>, ${t.mi.linked(r.done,r.need)}</span><button type="button" class="lnk" data-tool2="mi">${t.mi.name}${I.arrow}</button></p>`:''; })()}
      ${i>0?`<div class="grp-t">${t.vsRef}</div><div id="dil">${dilHTML(i)}</div>`:''}</div>`;
  }
  if(S.sel.t==='a'){
    const a=A[S.sel.i];
    h=`<div class="ph"><div><div class="eb" style="color:${CAT[a.c].t}">${CAT[a.c][S.lang]}</div><h2>${esc(lbl(a))}</h2><p>${esc(S.lang==='nl'?a.hnl:a.hen)}</p></div>${x}</div>
      <div class="pb">${window.OK&&OK.openFor?`<div class="pact" style="padding-top:2px"><button type="button" class="cbtn pri" data-okfor="${a.i}">${I.house} ${t.toOK}</button></div>`:''}<div class="grp-t">${t.aspScores}</div>`+p.concepts.map((c,ci)=>`<div class="arow"><span class="cn"><i style="background:${C(ci)}"></i><span>${esc(cname(c,ci))}</span></span>${pipsHTML(ci,a.i)}</div>`).join('')+
      `<div class="fx" style="padding-top:14px"><label for="aNote">${t.note}</label><textarea id="aNote" data-nt="${a.i}" placeholder="${esc(t.notePh)}">${esc(p.notes[a.i]||'')}</textarea></div></div>`;
  }
  if(S.sel.t==='inv'){
    const rows=p.inv.map(el=>{const r=repTxt(el); return `<div class="inv" data-id="${el.id}"><div class="r1"><input data-f="el" value="${esc(el.el)}" placeholder="${esc(t.elPh)}" aria-label="${esc(t.elPh)}"><button type="button" class="px" data-rm="${el.id}" aria-label="×">${I.x}</button></div>
      <div class="r2">${t.rem} <input data-f="rem" type="number" min="0" value="${esc(el.rem)}" aria-label="${t.rem}"> ${t.yr}&ensp;${t.life} <input data-f="life" type="number" min="1" value="${esc(el.life)}" aria-label="${t.life}"> ${t.yr}<span class="rep ${r.k}">${esc(r.t)}</span></div></div>`;}).join('');
    h=`<div class="ph"><div><div class="eb">${t.hz}: ${p.horizon} ${t.years}</div><h2>${t.invT}</h2><p>${t.invS}</p></div>${x}</div>
      <div class="pb">${rows}<div class="pact" style="padding-top:12px"><button type="button" class="cbtn" id="addEl">${t.addEl}</button></div></div>`;
  }
  const st=pop.scrollTop; pop.innerHTML=h; pop.scrollTop=st;
}
function markRows(){ RT.querySelectorAll('.arow[data-row]').forEach(r=>r.classList.toggle('hl',+r.dataset.row===S.hl)); }
const KW=[
 ['material','reuse','overdimension','second life','repurpose'],
 ['biobased','low-impact','recycled','renewable','natural refrigerant'],
 ['reuse','disassembl','detachable','dismantl','take-back','standardi'],
 ['energy','insulat','heat recovery','efficien','airtight'],
 ['robust','wear','failure','lifespan','premature'],
 ['disassembl','detachable','dismantl','compression connection','dry underfloor','dry-built underfloor'],
 ['modul','standardi','cascade','adaptive','adaptable'],
 ['critical raw','permanent magnet','three-phase','local control'],
 ['transport','take-back'],
 ['comfort','shad','cooling load','insulat','airtight','thermal bridge'],
 ['noise','acoustic'],
 ['air quality','ventilation','co2','filter'],
 ['as a service','rented','overdimension','second-hand','cost'],
 ['energy','heat recovery','insulat','smart control','weather'],
 ['maintenance','predictive','repair','cost'],
 ['maintenance','repair','clean','dismantling','instructions','product passport'],
 ['user','controllab','thermostat','interaction'],
 ['warranty','software support']];
function addConcept(pl){
  const t=L(), p=P(), n=p.concepts.length; if(n>=MAXC){ toast(t.maxC); return false; }
  const names=pl.items.map(k=>window.OK&&OK.itemName?OK.itemName(k):k);
  p.concepts.push(newConcept(t.altName(n),t.fromOK(names.length),{src:pl.items.slice()}));
  touch(); S.sel={t:'c',i:n}; S.min=false; S.view='radar'; save(); renderAll(); toast(t.addedC); return true;
}
function openSel(sel){ S.editC=false; if(sel&&sel.t==='c') S.ic=sel.i; const same=S.sel&&sel&&S.sel.t===sel.t&&S.sel.i===sel.i; S.sel=same&&!S.min?null:sel; S.min=false; if(S.sel&&S.sel.t==='c') P().concepts[S.sel.i].vis=true; $('pop').scrollTop=0; renderChips(); renderSide(); renderPop(); drawRadar(); }
function closePop(){ if(!S.sel) return; S.sel=null; renderChips(); renderPop(); drawRadar(); }

/* ---------- table view ---------- */
function aspDrop(){
  const t=L(), sel=CATS.filter(k=>S.cats.has(k));
  const lab=!sel.length?t.allA:sel.length===1?CAT[sel[0]][S.lang]:sel.length+' '+t.catsN;
  const items=CATS.map(k=>`<button type="button" class="fi" data-cat="${k}" aria-pressed="${S.cats.has(k)}"><span class="bx"></span><i style="background:${CAT[k].hex}"></i><span class="fl">${CAT[k][S.lang]}</span><span class="fn">${A.filter(a=>a.c===k).length}</span></button>`).join('');
  return `<div class="adrop"><span class="al">${t.aspects}</span><button type="button" class="ddb ${sel.length?'act':''}" id="aspB" data-aspdd="1" aria-expanded="${S.aspOpen}"><span>${esc(lab)}</span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button><div class="ddm am" ${S.aspOpen?'':'hidden'}>${items}${sel.length?`<hr><button type="button" class="fi clr" data-catclr="1">${t.allA}</button>`:''}</div></div>`;
}
function renderTable(){
  const tb=$('tbl'), t=L(), p=P();
  $('stage').classList.toggle('tv',S.view==='table');
  if(S.view!=='table'){ tb.hidden=true; return; }
  tb.hidden=false;
  const cats=CATS.filter(k=>!S.cats.size||S.cats.has(k));
  const VC=p.concepts.map((c,i)=>[c,i]).filter(([c])=>c.vis);
  const W=250+VC.length*200, colg=`<colgroup><col style="width:250px">${VC.map(()=>'<col style="width:200px">').join('')}</colgroup>`;
  let h=`<div class="tbh"><div><h2>${t.tblT}</h2><p>${t.tblS}</p></div><button type="button" class="cbtn" data-view="radar">${I.radar} ${t.back}</button></div>
   <div class="thd" id="thd"><table class="cmp" style="width:${W}px">${colg}<thead><tr><th class="a ah">${aspDrop()}</th>`+VC.map(([c,i])=>`<th class="ch"><button type="button" class="nm" data-c="${i}"><i style="background:${C(i)}"></i>${esc(cname(c,i))}</button><div class="ds">${esc(c.desc)}</div><div class="av" style="color:${C(i)}"><span data-avg="${i}">${fmt(avgC(c))}</span><small>${t.avgL}</small></div></th>`).join('')+`</tr></thead></table></div>
   <div class="tsc" id="tsc"><table class="cmp" style="width:${W}px">${colg}<tbody>`;
  cats.forEach(k=>{
    h+=`<tr class="cat"><td class="a"><span style="background:${CAT[k].hex};color:${CAT[k].t}">${CAT[k][S.lang]}</span></td>`+VC.map(([c,i])=>`<td><span class="cv" data-cavg="${i}:${k}">${fmt(catAvg(c,k))}</span></td>`).join('')+`</tr>`;
    A.filter(a=>a.c===k).forEach(a=>{ h+=`<tr class="r"><td class="a"><button type="button" class="an" data-asp="${a.i}"><span class="nb" style="background:${CAT[k].hex};color:${CAT[k].t}">${a.i+1}</span>${esc(lbl(a))}</button></td>`+VC.map(([c,i])=>`<td>${pipsHTML(i,a.i)}</td>`).join('')+`</tr>`; });
  });
  h+=`</tbody><tfoot><tr><td class="a">${t.avg}</td>`+VC.map(([c,i])=>`<td style="color:${C(i)}" data-avg="${i}">${fmt(avgC(c))}</td>`).join('')+`</tr></tfoot></table></div>`;
  const o=$('tsc'), sl=o?o.scrollLeft:0, st=o?o.scrollTop:0; tb.innerHTML=h;
  const n=$('tsc'), hd=$('thd'); n.scrollLeft=sl; n.scrollTop=st; hd.scrollLeft=sl;
  n.addEventListener('scroll',()=>{ hd.scrollLeft=n.scrollLeft; placeAsp(); },{passive:true});
  // the aspect menu lives on the table layer so the header's clipping does not cut it off
  const m=tb.querySelector('.adrop .ddm'); if(m){ tb.appendChild(m); m.classList.add('am2'); placeAsp(); }
}
function placeAsp(){ const m=RT.querySelector('#tbl .am2'), b=$('aspB'); if(!m||!b) return; const tr=$('tbl').getBoundingClientRect(), r=b.getBoundingClientRect(); m.style.left=(r.left-tr.left)+'px'; m.style.top=(r.bottom-tr.top+6)+'px'; }

// Notice over the radar diagram: the user scores the concepts on expert judgement.
// Shown until it is closed with the cross; after that it stays away (remembered in this browser).
function renderEvNote(){ const el=$('evnote'); if(!el) return;
  el.hidden=true; el.innerHTML=''; return;   // sinds 09-12-2026 via de knop 'Hoe werkt dit?' (data-ejhow)
}
function renderAll(){ if(S.sel&&S.sel.t==='c'&&S.sel.i>=P().concepts.length) S.sel=null; renderStatic(); renderEvNote(); applySide(); renderSide(); renderChips(); drawRadar(); renderPop(); renderTable(); }

/* ---------- events ---------- */
let pending=null;
function ask(msg,fn){ pending=fn; const t=L(); $('confirm').innerHTML=`<div class="confirm" role="alert"><span>${esc(msg)}</span><button class="cbtn pri" type="button" data-ok="1">${t.yes}</button><button class="cbtn" type="button" data-ok="0">${t.no}</button></div>`; }
function closeFile(){ const m=$('fileM'), b=$('fileB'); if(m) m.hidden=true; if(b) b.setAttribute('aria-expanded','false'); }
/* panel width: drag the grip to widen the panel, only while Instellingen is folded */
let PW=340, gDrag=null, gMoved=false;
function setPW(w){ PW=w; $('stage').style.setProperty('--pw',w+'px'); }
function pwMax(){ return Math.max(340,Math.min(760,Math.round($('stage').getBoundingClientRect().width*0.62))); }
const GRP=$('pgrip');
GRP.addEventListener('pointerdown',e=>{ gMoved=false; if(!(S.sideMin&&S.sel&&!S.min&&innerWidth>760)) return; gDrag={x:e.clientX,w:PW}; GRP.setPointerCapture(e.pointerId); });
GRP.addEventListener('pointermove',e=>{ if(!gDrag) return; const dx=gDrag.x-e.clientX; if(!gMoved&&Math.abs(dx)<4) return; if(!gMoved){ gMoved=true; $('stage').classList.add('rzing'); } setPW(Math.max(340,Math.min(pwMax(),gDrag.w+dx))); });
const gEnd=()=>{ if(gDrag&&gMoved) $('stage').classList.remove('rzing'); gDrag=null; };
GRP.addEventListener('pointerup',gEnd); GRP.addEventListener('pointercancel',gEnd);
RT.addEventListener('click',e=>{
  const b=e.target.closest('button,tr[data-dd]'); if(!e.target.closest('.dd')) closeFile();
  if(S.bifOpen&&!e.target.closest('.bdrop')){ S.bifOpen=false; if(S.mode==='bi') renderBI(); }
  if(S.aspOpen&&!e.target.closest('.adrop')&&!e.target.closest('.am2')){ S.aspOpen=false; const m=RT.querySelector('#tbl .am2'); if(m) m.hidden=true; $('aspB')?.setAttribute('aria-expanded','false'); }
  if(e.target.id==='modal'){ if(S.dd) closeDD(); else $('modal').hidden=true; return; }
  if(!b) return; const p=P(), t=L(), d=b.dataset;
  if(d.okgo){ e.stopPropagation(); const o=okOf(d.okgo); if(o&&window.OK){ closeDD(); if(window.UH) UH.show('ok'); OK.openSlot(o.b,o.f,o.c); } return; }
  if(d.aspdd){ S.aspOpen=!S.aspOpen; renderTable(); return; }
  if(d.ej){ S.ejMin=true; save(); renderEvNote(); return; }
  if(d.ejhow){ const t=L(); howPop(t.inH.ev.replace(/^Wat doe je bij |^What do you do under |\?$/g,''),introBody('ev')+`<h3>${t.ejT}</h3><p>${t.ejB}</p>`); return; }
  if(b.id==='lang'){S.lang=S.lang==='nl'?'en':'nl'; save(); renderAll(); if(window.OK) OK.setLang(S.lang); if(window.UH) UH.sync('ev'); return;}
  if(b.id==='infoB'){ $('modal').innerHTML=`<div class="mbox" role="dialog" aria-modal="true" aria-labelledby="mT"><div class="ph"><div>${t.infoE?`<div class="eb">${t.infoE}</div>`:''}<h2 id="mT">${t.infoT}</h2></div><button type="button" class="px" data-mclose="1" aria-label="${t.close}">${I.x}</button></div><div class="mb">${t.infoB}</div></div>`; $('modal').hidden=false; return; }
  if(d.mclose){ if(S.dd) closeDD(); else $('modal').hidden=true; return; }
  if(b.id==='fileB'){ const m=$('fileM'); m.hidden=!m.hidden; b.setAttribute('aria-expanded',!m.hidden); return; }
  if(d.f){ closeFile(); const f=d.f;
    if(f==='new') return ask(t.cNew,()=>{S.P=blank(); S.sel=null; save(); renderAll();});
    if(f==='ex') return ask(t.cEx,()=>{S.P=example(); S.sel=null; save(); renderAll(); applyBType();});
    if(f==='open') return $('file').click();
    return doExport(f); }
  if(d.ok!==undefined){ const fn=pending; pending=null; $('confirm').innerHTML=''; if(d.ok==='1'&&fn) fn(); return; }
  if(d.view){ S.view=d.view; save(); renderStatic(); renderTable(); if(S.view==='radar') drawRadar(); return; }
  if(b.id==='pgrip'){ if(gMoved){ gMoved=false; return; } S.min=!S.min; renderPop(); return; }
  if(d.close){ closePop(); return; }
  if(d.c!==undefined){ if(S.view==='table'){S.view='radar'; save(); renderStatic(); renderTable();} openSel({t:'c',i:+d.c}); return; }
  if(d.asp!==undefined){ if(S.view==='table'){S.view='radar'; save(); renderStatic(); renderTable();} openSel({t:'a',i:+d.asp}); return; }
  if(d.binote){ howPop(t.biName,introBody('bi')+`<p>${t.bfI}</p>`); return; }
  if(d.bisd!==undefined){ S.biMin=d.bisd==='1'; save(); renderBI(); return; }
  if(d.minote){ const m=t.mi, p=P(); howPop(m.name,introBody('mi')+`<p>${m.intro(x=>`<b>${x}</b>`,x=>`<a class="tlnk" href="https://milieudatabase.nl/nl/" target="_blank" rel="noopener">${x}</a>`)}</p><p>${m.mkiEx}</p>
    <h3>${m.howT}</h3><p>${m.method(p.horizon)}</p><p>${esc(m.disc())} ${m.noteS}</p><p><b>${m.enT}</b> ${m.enS}</p>`); return; }
  if(d.misd!==undefined){ S.miMin=d.misd==='1'; save(); renderMI(); return; }
  if(d.fold){ S.sideMin=true; applySide(); save(); if(window.OK&&OK.setSide) OK.setSide(true); return; }
  if(d.unfold){ S.sideMin=false; applySide(); save(); if(window.OK&&OK.setSide) OK.setSide(false); return; }
  if(d.okfor!==undefined){ if(window.OK&&OK.openFor){ const i=+d.okfor; OK.openFor(lbl(A[i]),KW[i]); if(window.UH&&UH.show) UH.show('ok'); } return; }
  if(d.okitem){ if(window.OK&&OK.openItem) OK.openItem(d.okitem); return; }
  if(d.cedit){ S.editC=!S.editC; renderPop(); if(S.editC) setTimeout(()=>$('cName')?.focus(),20); return; }
  if(d.inv){ openSel({t:'inv',i:0}); return; }
  if(d.hz){ p.horizon=+d.hz; touch(); if(S.mode==='mi'){ renderMI(); RT.querySelector(`[data-hz="${d.hz}"]`)?.focus(); } else { renderSide(); renderPop(); } return; }
  if(d.vis!==undefined){ const c=p.concepts[+d.vis]; c.vis=!c.vis; if(!c.vis&&S.sel&&S.sel.t==='c'&&S.sel.i===+d.vis) S.sel=null; save(); renderSide(); renderChips(); drawRadar(); renderPop(); renderTable(); return; }
  if(d.cat){ S.cats.has(d.cat)?S.cats.delete(d.cat):S.cats.add(d.cat); if(S.cats.size===CATS.length) S.cats.clear(); if(S.sel&&S.sel.t==='a'&&S.cats.size&&!S.cats.has(A[S.sel.i].c)) S.sel=null; save(); renderAll(); return; }
  if(d.catclr){ S.cats.clear(); save(); renderAll(); return; }
  if(d.add){ const n=p.concepts.length; p.concepts.push(newConcept(t.altName(n),'')); touch(); S.sel={t:'c',i:n}; S.ic=n; S.view='radar'; renderAll(); setTimeout(()=>$('cName')?.select(),30); return; }
  if(d.rmc){ const i=+d.rmc; ask(t.rmC+': '+cname(p.concepts[i],i)+'?',()=>{ p.concepts.splice(i,1); S.sel=null; touch(); renderAll(); }); return; }
  if(b.classList.contains('pip')){ const w=b.closest('.pips'), ci=+w.dataset.pc, ai=+w.dataset.pa, v=+b.dataset.v, c=p.concepts[ci]; c.s[ai]=c.s[ai]===v?null:v; touch(); updPips(ci,ai); RT.querySelector(`.pips[data-pc="${ci}"][data-pa="${ai}"] [data-v="${v}"]`)?.focus(); updHead(); drawRadar(); return; }
  if(d.langb){ S.lang=S.lang==='nl'?'en':'nl'; save(); renderAll(); renderBI(); renderMI(); if(window.OK) OK.setLang(S.lang); if(window.UH) UH.sync('ev'); return; }
  if(d.tool2){ $('modal').hidden=true; if(window.UH&&UH.show) UH.show(d.tool2); return; }
  // 'Nieuw project': ask first in a banner, then clear all tabs
  if(d.btype){ p.btype=p.btype===d.btype?'':d.btype; touch(); renderBI(); applyBType(); return; }
  // Milieu-indicatie
  if(d.inok){ $('modal').hidden=true; return; }
  if(d.icp!==undefined){ S.ic=+d.icp; renderSide(); RT.querySelector(`[data-icp="${S.ic}"]`)?.focus(); return; }
  if(d.mkiul){ if(window.CHVAC_UITLEG) CHVAC_UITLEG('mki'); return; }
  if(d.migrip){ if(MIDRAG){ MIDRAG=false; return; } S.miPc=!S.miPc; renderMI(); return; }
  if(d.mitl){ S.miTL=!S.miTL; save(); renderMI(); RT.querySelector('[data-mitl]')?.focus(); return; }
  if(d.mitot!==undefined){ S.miTot=d.mitot==='1'; save(); renderMI(); RT.querySelector(`[data-mitot="${d.mitot}"]`)?.focus(); return; }
  if(d.mihide!==undefined){ const i=+d.mihide; S.miHide=S.miHide||new Set(); if(S.miHide.has(i)) S.miHide.delete(i); else if(P().concepts.length-S.miHide.size>1) S.miHide.add(i); if(!miVis(S.mic)) S.mic=P().concepts.findIndex((_,j)=>miVis(j)); renderMI(); RT.querySelector(`[data-mihide="${i}"]`)?.focus(); return; }
  if(d.mif){ const a=miFs(); S.miFs=a.includes(d.mif)?(a.length>1?a.filter(x=>x!==d.mif):a):[...a,d.mif]; save(); renderMI(); RT.querySelector(`[data-mif="${d.mif}"]`)?.focus(); return; }
  if(d.wireset){ Object.keys(S.miLife||{}).forEach(k=>{ if(k.startsWith(S.mic+'|')) delete S.miLife[k]; }); renderMI(); return; }
  if(d.mic!==undefined){ S.mic=+d.mic; renderMI(); RT.querySelector(`[data-mic="${S.mic}"]`)?.focus(); return; }
  if(d.miopen){ const id=d.miopen, ci2=p.concepts.findIndex(c=>(c.inst||[]).some(x=>x.id===id)); if(ci2>=0&&ci2!==S.mic){ S.mic=ci2; S.pick=null; } const ex=(p.concepts[S.mic].inst||[]).find(x=>x.id===id);
    if(S.miOpen===id){ S.miOpen=null; S.pick=null; } else { S.miOpen=id; S.pick=ex&&!(ex.nmd&&(ex.nmd.k||ex.nmd.none))?{ci:S.mic,id}:null; S.miq=''; S.zoom=null; }
    renderMI(); if(S.miOpen) RT.querySelector('#mipop .npick [data-mizoomsel], #mipop input, #mipop button:not(.mipx)')?.focus(); else RT.querySelector(`.mib[data-miopen="${CSS.escape(id)}"]`)?.focus(); return; }
  if(d.miclose){ const id=S.miOpen; S.miOpen=null; S.pick=null; renderMI(); RT.querySelector(`[data-miopen="${CSS.escape(id||'')}"]`)?.focus(); return; }
  if(d.mipick){ S.miOpen=d.mipick; const same=S.pick&&S.pick.id===d.mipick; S.pick=same?null:{ci:S.mic,id:d.mipick}; S.miq=''; S.zoom=null; renderMI();
    if(!same){ RT.getElementById('mec-'+d.mipick)?.scrollIntoView({block:'nearest',behavior:'smooth'}); RT.querySelector('.npick [data-mizoomsel]')?.focus(); } else RT.querySelector(`[data-mipick="${CSS.escape(d.mipick)}"]`)?.focus(); return; }
  if(d.mizoom){ S.zoom=d.mizoom; renderMI(); RT.querySelector(`[data-mizoom="${d.mizoom}"]`)?.focus(); return; }
  if(d.mipc){ const e=pickEl(), card=CARD.get(d.mipc); if(!e||!card) return;
    const keepQ=e.nmd&&e.nmd.k&&CARD.get(e.nmd.k)?.u===card.u?e.nmd.q:'';
    e.nmd={k:card.k,q:keepQ!==''&&keepQ!=null?keepQ:(card.u==='stuk'?1:'')};
    let msg=''; if(!(num(e.life)>0)&&card.L>0){ e.life=card.L; msg=L().mi.lifeSet(card.L); }
    const id=e.id; S.pick=null; touch(); renderMI(); if(msg) toast(msg);
    (RT.querySelector(`[data-miq="${CSS.escape(id)}"]`)||RT.querySelector(`[data-mipick="${CSS.escape(id)}"]`))?.focus(); return; }
  if(d.mkiinfo){ S.mkiOpen=!S.mkiOpen; renderMI(); RT.querySelector('[data-mkiinfo]')?.focus(); return; }
  if(d.mids){ const ex=(p.concepts[S.mic].inst||[]).find(x=>x.id===d.mids); if(ex&&ex.nmd){ delete ex.nmd.dm; touch(); renderMI(); RT.querySelector(`[data-mid="${CSS.escape(d.mids)}"]`)?.focus(); } return; }
  if(d.mirs){ const ex=(p.concepts[S.mic].inst||[]).find(x=>x.id===d.mirs); if(ex&&ex.nmd){ delete ex.nmd.r; touch(); renderMI(); RT.querySelector(`[data-mir="${CSS.escape(d.mirs)}"]`)?.focus(); } return; }
  if(d.mifold){ const e=(p.concepts[S.mic].inst||[]).find(x=>x.id===d.mifold); if(e&&e.nmd){ e.nmd.fold=!e.nmd.fold; touch(); renderMI(); RT.querySelector(`[data-mifold="${CSS.escape(d.mifold)}"]`)?.focus(); } return; }
  if(d.mirm){ const e=(p.concepts[S.mic].inst||[]).find(x=>x.id===d.mirm); if(e){ delete e.nmd; touch(); renderMI(); } return; }
  if(d.minone){ const e=(p.concepts[S.mic].inst||[]).find(x=>x.id===d.minone); if(e){ if(e.nmd&&e.nmd.none) delete e.nmd; else e.nmd={none:true}; touch(); renderMI(); } return; }
  if(d.bview){ S.biView=d.bview==='tab'?'tab':'3d'; renderBI(); return; }
  if(d.bif){ bifToggle(d.bif); RT.querySelector(`[data-bif="${d.bif}"]`)?.focus(); return; }
  if(d.btp){ const p=P(); if(p.btype!==d.btp){ p.btype=d.btp; touch(); renderBI(); applyBType(); } RT.querySelector(`[data-btp="${d.btp}"]`)?.focus(); return; }
  if(d.bifo){ S.bifOpen=S.bifOpen===d.bifo?false:d.bifo; renderBI(); return; }
  if(d.fn){ S.fn=d.fn; S.dd=null; S.oth=null; save(); reInv(); return; }
  if(d.dd){ const same=S.dd===d.dd&&S.ddc===d.ctx&&d.ctx==='bi'&&!S.ddMin; S.dd=d.dd; S.ddc=d.ctx; S.oth=null; S.biAdd=false; S.ddMin=false; if(same){ closeDD(); return; } if(d.ctx==='bi'){ renderBI(); RT.getElementById('bipop')?.scrollTo(0,0); RT.querySelector('#bipop .bil input, #bipop .opt')?.focus(); } else { renderDD(); RT.querySelector('#modal .opt')?.focus(); } return; }
  if(d.binew){ const f=d.binew, sl=f==='p'?['p']:slotsFor(f); S.biNew={f,slot:d.slot||sl[0],el:'',rem:'',oth:false}; renderBI(); RT.querySelector(f==='p'||d.slot?'[data-bne]':'[data-bns]')?.focus(); return; }
  if(d.bnadd){ biAddNew(); return; }
  if(d.bnx){ const f=S.biNew&&S.biNew.f; S.biNew=null; renderBI(); RT.querySelector(`[data-binew="${f}"].badd`)?.focus(); return; }
  if(d.biadd){ S.biAdd=!S.biAdd; S.oth=null; renderDD(); RT.querySelector(S.biAdd?'#bipop .bipick .opt':'#bipop .biadd')?.focus(); return; }
  if(d.biopt!==undefined){ const n=newEl('bi',d.slot,d.biopt); setList('bi',[...listOf('bi'),n]); S.biAdd=false; S.oth=null; touch(); reInv(); RT.querySelector(`#bipop input[data-id="${CSS.escape(n.id)}"]`)?.focus(); return; }
  if(d.ddmin){ S.ddMin=!S.ddMin; renderBI(); return; }
  if(d.opt!==undefined){ const ctx=S.ddc, list=listOf(ctx), ex=findIn(list,d.slot,d.opt);
    if(ex){ setList(ctx,list.filter(x=>x!==ex)); S.invOpen.delete(ex.id); }
    else setList(ctx,[...list,newEl(ctx,d.slot,d.opt)]);
    touch(); reInv(); RT.querySelector(`#modal .opt[data-opt="${CSS.escape(d.opt)}"]`)?.focus(); return; }
  if(d.othx){ S.oth=S.oth===d.othx?null:d.othx; renderDD(); (S.oth?$('oth-in'):RT.querySelector('#modal .oth, #bipop .oth'))?.focus(); return; }
  if(d.othadd){ addOther(d.othadd); return; }
  if(d.okadd){ S.okOpen=!S.okOpen; renderSide(); return; }
  if(d.okto){ if(window.UH) UH.show('ok'); return; }
  if(d.okit!==undefined){ if(window.OK&&OK.openItem) OK.openItem(d.okit); return; }
  if(d.okc!==undefined||d.okrm!==undefined){ const c=p.concepts[S.ic], k=d.okc!==undefined?d.okc:d.okrm, a=Array.isArray(c.src)?c.src:[];
    c.src=a.includes(k)?a.filter(x=>x!==k):[...a,k]; touch(); renderAll(); return; }
  if(d.copybi){ const c=p.concepts[S.ic]; setList(S.ic,[...c.inst,...biMissing(c).map(e=>newEl(S.ic,e.slot,e.el))]); touch(); reInv(); return; }
  if(d.projx){ S.projOpen=!S.projOpen; renderSide(); return; }
  if(d.okx){ S.okx=!S.okx; renderSide(); return; }
  if(d.icf){ const o=S.icfs.has(d.icf); if(o) S.icfs.delete(d.icf); else S.icfs.add(d.icf); if(!o&&d.icf!=='p') S.fn=d.icf; S.dd=null; S.oth=null; renderSide(); return; }
  if(d.invx){ S.invOpen.has(d.invx)?S.invOpen.delete(d.invx):S.invOpen.add(d.invx); reInv(); RT.querySelector(`.lted[data-id="${CSS.escape(d.invx)}"] input`)?.focus(); return; }
  if(d.rm){ const ctx=d.ctx??'bi'; setList(ctx,listOf(ctx).filter(x=>x.id!==d.rm)); S.invOpen.delete(d.rm); touch(); reInv(); if(S.dd) RT.querySelector('#modal .oth')?.focus(); return; }
});
// The building type decides which building the design tab ('Ontwerpen') shows first: office, or the house for the rest.
function applyBType(){ const b=P().btype; if(b&&window.OK&&OK.setBuilding) OK.setBuilding(b==='kan'?'c':'r'); }
// A new element in a list: existing installations get a remaining lifespan, concept elements a lifespan.
const newEl=(ctx,slot,el)=>ctx==='bi'?{id:slot+'|'+nid(),slot,el,rem:''}:{id:slot+'|'+nid(),slot,el,life:''};
// Own entry via 'Overig…': added as a separate element; the box stays open for a next entry.
function addOther(slot){ const ctx=S.ddc, list=listOf(ctx), inp=$('oth-in'), v=(inp?.value||'').trim(); if(!v){ inp?.focus(); return; }
  if(ctx==='bi'){ const n=newEl(ctx,slot,v); setList(ctx,[...list,n]); touch(); S.dd=slot; S.oth=null; S.biAdd=false; reInv(); RT.querySelector(`#bipop input[data-id="${CSS.escape(n.id)}"]`)?.focus(); return; }
  if(!findIn(list,slot,v)){ setList(ctx,[...list,newEl(ctx,slot,v)]); touch(); }
  S.dd=slot; S.oth=slot; reInv(); $('oth-in')?.focus(); }
RT.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&e.target.dataset&&e.target.dataset.oth){ e.preventDefault(); addOther(e.target.dataset.oth); return; }
  if(e.key==='Escape'&&S.dd){ closeDD(); return; }
  if(e.key==='Escape'&&S.mode==='mi'&&(S.pick||S.miOpen)&&$('modal').hidden){ const id=S.miOpen||S.pick.id; S.pick=null; S.miOpen=null; renderMI(); RT.querySelector(`[data-miopen="${CSS.escape(id)}"]`)?.focus(); return; }
  if(e.key==='Enter'&&S.biNew&&e.target.closest&&e.target.closest('tr.bnew')&&e.target.tagName==='INPUT'){ e.preventDefault(); biAddNew(); return; }
  if(e.key==='Enter'&&e.target.dataset&&e.target.dataset.birem){ e.target.blur(); return; }
  if(e.key==='Escape'&&S.mode==='mi'&&S.miOpen){ const id=S.miOpen; S.miOpen=null; S.pick=null; renderMI(); RT.querySelector(`.mib[data-miopen="${CSS.escape(id)}"]`)?.focus(); return; }
  if(e.key==='Escape'){ if(!$('modal').hidden){$('modal').hidden=true;return;} closeFile(); if(S.view==='table'){S.view='radar'; save(); renderStatic(); renderTable(); drawRadar(); return;} closePop(); } });
// opnieuw opbouwen na een invoer, en de focus terugzetten op het veld waar je naartoe ging (Tab) of was (Enter)
function miKeep(){ setTimeout(()=>{ const a=RT.activeElement, ds=a&&a.dataset||{}, k=['miq','mir','mid'].find(x=>ds[x]); const sel=k?`[data-${k}="${CSS.escape(ds[k])}"]`+(k==='mid'?`[data-gi="${ds.gi}"]`:''):null; renderMI(); if(sel) RT.querySelector(sel)?.focus(); },0); }
// NMD-paneel breder of smaller slepen met de greep (09-12-2026); klikken zonder slepen klapt het in of uit
let MIDRAG=false;
RT.addEventListener('pointerdown',e=>{ const g=e.target.closest&&e.target.closest('.mgrip'); if(!g||S.miPc||e.button) return;
  const st=g.closest('.mistage'), x0=e.clientX, w0=RT.getElementById('mipop').getBoundingClientRect().width, max=()=>st.getBoundingClientRect().width-280; let moved=false;
  const mv=ev=>{ const dx=x0-ev.clientX; if(!moved&&Math.abs(dx)<4) return; moved=true; st.classList.add('rzing'); const w=Math.round(Math.max(320,Math.min(max(),w0+dx))); st.style.setProperty('--pw',w+'px'); S.miPW=w; };
  const up=()=>{ removeEventListener('pointermove',mv); removeEventListener('pointerup',up); st.classList.remove('rzing'); if(moved){ MIDRAG=true; save(); setTimeout(()=>{ MIDRAG=false; },300); } };
  addEventListener('pointermove',mv); addEventListener('pointerup',up); });
RT.addEventListener('change',e=>{ const ds=e.target.dataset||{};
  if(ds.bns&&S.biNew){ S.biNew.slot=e.target.value; S.biNew.el=''; S.biNew.oth=false; renderBI(); RT.querySelector('[data-bne]')?.focus(); return; }
  if(ds.bne!==undefined&&S.biNew){ const v=e.target.value; S.biNew.oth=v==='__oth'; S.biNew.el=v==='__oth'?'':v; renderBI(); RT.querySelector(S.biNew.oth?'[data-bnt]':'[data-bnr]')?.focus(); return; }
  if(e.target.dataset&&e.target.dataset.miq){ miKeep(); return; }
  if(e.target.dataset&&e.target.dataset.mizoomsel){ S.zoom=e.target.value; renderMI(); RT.querySelector('[data-mizoomsel]')?.focus(); return; }
  if(e.target.id==='icSel'){ S.ic=+e.target.value; renderSide(); RT.getElementById('icSel')?.focus(); }
  // Number of placements (Milieu-indicatie): saved when the field is left or Enter is pressed. Empty, or equal to
  // the suggestion, means: follow the suggestion (so it keeps updating when the time frame or lifespans change).
  const id=e.target.dataset&&e.target.dataset.mir; if(id){ const ex=(P().concepts[S.mic].inst||[]).find(x=>x.id===id); if(!ex||!ex.nmd) return;
    const v=e.target.value, card=CARD.get(ex.nmd.k), sg=card?sugInfo(ex,card).v:null;
    if(v===''||(sg!=null&&+v===sg)) delete ex.nmd.r; else ex.nmd.r=Math.max(0,Math.round(+v));
    touch(); miKeep(); return; }
  // Size of a scalable card: saved per size group in e.nmd.dm; empty or the NMD reference size removes it.
  const mid=e.target.dataset&&e.target.dataset.mid; if(mid){ const ex=(P().concepts[S.mic].inst||[]).find(x=>x.id===mid); if(!ex||!ex.nmd) return;
    const gi=e.target.dataset.gi, sc=scaleOf(CARD.get(ex.nmd.k),null), g=sc&&sc.gs[+gi], v=e.target.value;
    const dm={...(ex.nmd.dm||{})}; if(v===''||!isFinite(+v)||(g&&+v===g.def)) delete dm[gi]; else dm[gi]=+v;
    if(Object.keys(dm).length) ex.nmd.dm=dm; else delete ex.nmd.dm;
    touch(); renderMI(); RT.querySelector(`[data-mid="${CSS.escape(mid)}"][data-gi="${gi}"]`)?.focus(); } });
RT.addEventListener('input',e=>{ if(e.target.dataset&&e.target.dataset.wil){ wiInput(e.target); return; }
  const el=e.target, p=P(), d=el.dataset;
  if(d.bifk){ bifToggle(d.bifk); S.bifOpen='fn'; renderBI(); return; }
  if(d.btsel){ const p=P(); p.btype=el.value; S.bifOpen=false; touch(); renderBI(); applyBType(); return; }
  if(el.id==='pn'){ p.name=el.value; touch(); return; }
  if(d.pf==='name'){ p.name=el.value; touch(); return; }
  if(el.id==='miq'){ S.miq=el.value; $('ncl').innerHTML=pickList(); return; }
  // aantal: tijdens het typen alleen opslaan; de uitkomst volgt bij verlaten of Enter (anders sprong de cursor na elk cijfer naar het begin)
  if(d.miq){ const e=(p.concepts[S.mic].inst||[]).find(x=>x.id===d.miq); if(!e||!e.nmd) return; e.nmd.q=el.value===''?'':+el.value; touch(); return; }   // building name = project name (shown in Vergelijken)
  // (remaining) lifespan typed directly in the options popup; the lists behind it follow, the popup itself is not re-rendered
  if(d.birem){ const it=listOf('bi').find(x=>x.id===d.birem); if(!it) return; it.rem=el.value===''?'':+el.value; touch(); return; }
  if(d.bnt!==undefined&&S.biNew){ S.biNew.el=el.value; return; }
  if(d.bnr!==undefined&&S.biNew){ S.biNew.rem=el.value; return; }
  if(d.ddf){ const it=listOf(S.ddc).find(x=>x.id===d.id); if(!it) return; it[d.ddf]=el.value===''?'':+el.value; touch(); if(S.mode==='bi') renderBI(); else { renderSide(); renderPop(); } return; }
  if(el.id==='hz'){ const v=parseInt(el.value,10); if(v>0&&v<=200){ p.horizon=v; touch(); RT.querySelectorAll('.pill[data-hz]').forEach(x=>x.classList.toggle('on',+x.dataset.hz===v)); refreshInvText(); } return; }
  if(d.f){ const row=el.closest('.inv'), id=row.dataset.id, ctx=row.dataset.ctx||'bi', it=listOf(ctx).find(x=>x.id===id); if(!it) return;
    it[d.f]=el.type==='number'?(el.value===''?'':+el.value):el.value; touch();
    if(row.classList.contains('si')){ const q=shortRep(it), rs=row.querySelector('.rs'), nm=row.querySelector('.ivh .nm'); if(rs){ rs.textContent=q.t; rs.className='rs '+q.k; } if(nm&&d.f==='el') nm.innerHTML=esc(it.el)||'<i>'+esc(L().elPh)+'</i>'; return; }
    const st=statOf(it,ctx); RT.querySelectorAll(`[data-rs="${CSS.escape(id)}"]`).forEach(s=>{ s.lastElementChild.textContent=st.s; s.className='rs '+st.k; });
    const sp=row.querySelector('.rep'); if(sp){ sp.textContent=st.l; sp.className='rep '+st.k; }
    if(S.sel&&S.sel.t==='c') renderPop(); return; }
  if(d.cf){ const i=S.sel.i, c=p.concepts[i]; c[d.cf]=el.value; touch(); if(d.cf==='name'){ $('popT').textContent=cname(c,i); renderChips(); refreshInvSide(true); } return; }
  if(d.nt!==undefined){ const i=+d.nt; if(el.value) p.notes[i]=el.value; else delete p.notes[i]; touch(); return; }
});
function refreshInvText(){ const h=$('hz'); const st=h&&RT.activeElement===h; const pos=st?h.selectionStart:null; renderSide(); if(st){const n=$('hz'); n.focus(); try{n.setSelectionRange(pos,pos);}catch(e){}} renderPop(); }
function refreshInvSide(){ const a=RT.activeElement, id=a&&a.id; if(id==='hz') return; renderSide(); }
// Nieuw project: alles leeg, ook Mijn selectie (sinds 09-12-2026 vanuit het projectmenu in de bovenbalk)
function newProject(){ S.newAsk=false; S.P=blank(); Object.assign(S,{sel:null,hl:null,ic:0,mic:0,pick:null,miq:'',zoom:null,dd:null,ddc:null,oth:null,editC:false}); S.invOpen.clear(); pending=null; $('confirm').innerHTML='';
  save(); renderAll(); renderBI(); renderMI(); if(window.OK&&OK.clearCart) OK.clearCart(); prjNote(); }
$('file').addEventListener('change',async e=>{
  const f=e.target.files[0]; e.target.value=''; if(!f) return;
  try{ const dta=JSON.parse(await f.text()); const p=dta.P||dta; if(!valid(p)) throw 0; p.concepts.forEach(c=>{c.vis=c.vis!==false;}); p.notes=p.notes||{}; p.example=false; S.P=norm(p); S.sel=null; save(); renderAll(); applyBType(); renderBI(); renderMI(); if(Array.isArray(dta.sel)&&window.OK&&OK.setCart) OK.setCart(dta.sel); prjNote(); toast(L().tOpened); }catch(err){ toast(L().tBad); }
});

/* ---------- export ---------- */
const slug=()=>(P().name||'evaluatie').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60)||'evaluatie';
function wrapText(s,max){const w=String(s||'').split(/\s+/), out=[]; let l=''; w.forEach(x=>{ if((l+' '+x).trim().length>max){ if(l) out.push(l); l=x; } else l=(l+' '+x).trim(); }); if(l) out.push(l); return out;}
function exportSVG(){
  const t=L(), p=P(), font="Poppins, 'Segoe UI', Arial, sans-serif", W=1400;
  const inner=radarSVG({mode:'full',font,forExport:true});
  let lg='', y=150; const lx=900;
  p.concepts.forEach((c,i)=>{ if(!c.vis) return; const col=C(i);
    lg+=`<rect x="${lx}" y="${y-13}" width="22" height="22" rx="3" fill="${col}" fill-opacity=".25" stroke="${col}" stroke-width="1.6" ${i?'stroke-dasharray="3 3"':''}/>`;
    lg+=`<text x="${lx+36}" y="${y+4}" font-size="16" font-weight="600" fill="#252422" font-family="${font}">${esc(cname(c,i))} <tspan dx="10" font-weight="400" fill="#7d776d">${fmt(avgC(c))}</tspan></text>`;
    y+=24; wrapText(c.desc,58).slice(0,5).forEach(l=>{ lg+=`<text x="${lx+36}" y="${y}" font-size="13" fill="#4f4b45" font-family="${font}">${esc(l)}</text>`; y+=19; }); y+=22; });
  const cs=CATS.filter(k=>!S.cats.size||S.cats.has(k));
  y+=6; cs.forEach((k,j)=>{ lg+=`<rect x="${lx}" y="${y+j*26-12}" width="16" height="16" rx="2" fill="${CAT[k].hex}"/><text x="${lx+26}" y="${y+j*26+1}" font-size="13" fill="#4f4b45" font-family="${font}">${CAT[k][S.lang]}</text>`; });
  const H=Math.max(880,y+cs.length*26+40);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#ffffff"/>
   <text x="48" y="62" font-size="26" font-weight="600" fill="#252422" font-family="${font}">${esc(p.name||t.vRadar)}</text>
   <text x="48" y="92" font-size="15" fill="#7d776d" font-family="${font}">${t.horizonL}: ${p.horizon} ${t.years}</text>
   <text x="${W-48}" y="62" text-anchor="end" font-size="14" fill="#7d776d" font-family="${font}">${t.pname}</text>
   <svg x="30" y="116" width="${G.w*1.12}" height="${G.h*1.12}" viewBox="0 0 ${G.w} ${G.h}">${inner}</svg>${lg}</svg>`;
}
function csv(){
  const t=L(), p=P(), q=v=>{const s=String(v??''); return /[";\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;};
  const rows=[[...t.csvH,...p.concepts.map((c,i)=>cname(c,i)),t.note]];
  A.forEach(a=>rows.push([a.i+1,CAT[a.c][S.lang],lbl(a),...p.concepts.map(c=>c.s[a.i]??''),p.notes[a.i]||'']));
  const f2=v=>v===null?'':(S.lang==='nl'?v.toFixed(2).replace('.',','):v.toFixed(2));
  rows.push(['','',t.avg,...p.concepts.map(c=>f2(avgOf(c.s))),'']);
  rows.push([]); rows.push([t.project,p.name||'']); rows.push([t.horizonL,p.horizon+' '+t.years]);
  rows.push([]); rows.push([t.biName,t.remL+' ('+t.years+')']); p.inv.filter(e=>e.el).forEach(e=>rows.push([elName(e),e.rem??'']));
  rows.push([]); rows.push([t.instT,t.lifeL+' ('+t.years+')',t.horizonL+' '+p.horizon+' '+t.years]);
  p.concepts.forEach((c,i)=>{ const r=conceptMI(c); rows.push([cname(c,i),c.desc,t.mi.total+': '+eur(r.tot)+' ('+t.mi.linked(r.done,r.need)+')']);
    (c.inst||[]).forEach(e=>{ const m=miOf(e); rows.push([elName(e),e.life??'',cStat(e).s,m.card?m.card.t+(e.nmd&&e.nmd.dm?' ('+(scaleOf(m.card,e.nmd.dm)?.gs||[]).map((g,j)=>scaleOf(m.card,e.nmd.dm).vals[j]+' '+g.unit).join(' × ')+')':''):'',m.card&&e.nmd?(e.nmd.q??'')+' '+m.card.u:'',m.card?(m.rN??'')+'× '+t.mi.rep.toLowerCase():'',m.st==='ok'?f2(m.v):'']); }); });
  return '﻿'+rows.map(r=>r.map(q).join(';')).join('\r\n');
}
// MKI als CSV (09-12-2026): per concept elk onderdeel met NMD-kaart, hoeveelheid, plaatsingen, momenten en MKI.
function mkiCsv(){
  const t=L(), m=t.mi, p=P(), hz=+p.horizon||1, q=v=>{const s=String(v??''); return /[";\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;};
  const f2=v=>v==null||!isFinite(v)?'':(S.lang==='nl'?(+v).toFixed(2).replace('.',','):(+v).toFixed(2));
  const rows=[[t.project,p.name||''],[t.horizonL,hz+' '+t.years],[],m.csvH(hz)];
  p.concepts.forEach((c,i)=>{ const nm=cTitle(i), r=conceptMI(c);
    (c.inst||[]).forEach(e=>{ const x=miOf(e), {f,k}=partOf(e), card=x.card, ev=evtsOf(e,0);
      const note=x.st==='skip'?m.stays:x.st==='none'?m.noneOn:x.st==='missing'?m.pick:x.st==='noqty'?m.qtyQ:'';
      rows.push([nm,k==='p'?m.ph.p:t.fnL[f],k==='p'?'':(m.ph[k]||''),optLbl(e.el),card?card.t:'',card&&card.L?card.L:'',e.nmd&&e.nmd.q!=null?e.nmd.q:'',card?card.u:'',f2(x.uv),x.rN??(x.st==='skip'?0:''),ev.map(o=>Math.round(o.y)).join(', '),x.st==='ok'?f2(x.v):'',x.st==='ok'?f2(x.v/hz):'',note]); });
    rows.push([nm,m.csvTot,'','','','','','','','','',f2(r.tot),f2(r.tot/hz),r.need>r.done?m.openN(r.need-r.done):'']); rows.push([]); });
  rows.push([m.csvSrc]);
  return '﻿'+rows.map(r=>r.map(q).join(';')).join('\r\n');
}
function svgToPng(svg){ return new Promise((res,rej)=>{const img=new Image(); img.onload=()=>{const c=document.createElement('canvas'); c.width=img.width*2; c.height=img.height*2; const x=c.getContext('2d'); x.scale(2,2); x.drawImage(img,0,0); c.toBlob(b=>b?res(b):rej(),'image/png');}; img.onerror=rej; img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);}); }
let DL; const dlP=(async()=>{ try{ DL=window.claude?.use?await window.claude.use('downloads'):null; }catch(e){DL=null;} return DL; })();
async function doExport(k){
  const t=L(), base=slug(); let filename, data;
  try{
    if(k==='png'){filename=base+'-radardiagram.png'; data=await svgToPng(exportSVG());}
    if(k==='svg'){filename=base+'-radardiagram.svg'; data=exportSVG();}
    if(k==='csv'){filename=base+'-scores.csv'; data=csv();}
    if(k==='mki'){filename=base+'-mki.csv'; data=mkiCsv();}
    if(k==='json'){filename=base+'.json'; data=JSON.stringify({tool:'circular-hvac-evaluatiekader',version:2,P:P(),sel:window.OK?OK.cart():[]},null,2);} /* sinds 09-12-2026 ook Mijn selectie */
  }catch(e){ toast(t.tNoDl); return; }
  const dl=DL!==undefined?DL:await Promise.race([dlP,new Promise(r=>setTimeout(()=>r(null),1500))]);
  if(dl&&dl.save){ try{ await dl.save({filename,data}); toast(t.tSaved+': '+filename); }catch(err){ toast(err&&err.code==='declined'?t.tDeclined:t.tNoDl); } return; }
  try{ const blob=data instanceof Blob?data:new Blob([data],{type:'application/octet-stream'}); const u=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=u; a.download=filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(u),2000); }catch(e){ toast(t.tNoDl); }
}
let toastT=0; function toast(m){const e=$('toast'); e.textContent=m; e.classList.add('on'); clearTimeout(toastT); toastT=setTimeout(()=>e.classList.remove('on'),2600);}

window.EV={addConcept:pl=>addConcept(pl),radar:()=>`<svg viewBox="0 0 ${G.w} ${G.h}" role="img" aria-hidden="true">${radarSVG({mode:'num',forExport:true})}</svg>`,side:()=>!!S.sideMin,setSide:v=>{ if(!!S.sideMin!==!!v){ S.sideMin=!!v; applySide(); save(); } },lang:()=>S.lang,setLang:l=>{ if(S.lang!==l){ S.lang=l; save(); renderAll(); renderBI(); renderMI(); } },h1:()=>L().h1,name:()=>L().pname,biH1:()=>L().biH1,biName:()=>L().biName,miH1:()=>L().mi.h1,miName:()=>L().mi.name,mode:m=>setMode(m),refresh:()=>{ drawRadar(); renderTable(); },
  // projectmenu in de bovenbalk (06): naam, opslaan, openen, downloaden en nieuw project
  pname:()=>P().name||'',setPname:v=>{ P().name=v; touch(); const pn=$('pn'); if(pn&&pn.value!==v) pn.value=v; },act:k=>{ if(k==='new') return newProject(); if(k==='open') return $('file').click(); return doExport(k); }};
renderAll();
applyBType();
})();
