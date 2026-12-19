const types60=['General i comandament','Incendis forestals','Químic','Biològic','Radiològic','Inundacions','Assistència i IMA','IPAR i ordre públic','Logística i equips','Formació']
const refs60=[
 [1,'Bombers · incendis de vegetació','Mapa de les actuacions publicades a Catalunya',forest60.fires],
 [1,'Perill d’incendi forestal','Agricultura · mapes i consulta municipal',forest60.risk],
 [1,'Pla Alfa','Agents Rurals · nivells, mapes i restriccions',forest60.alfa],
 [1,'Qualitat de l’aire','Generalitat · estacions i dades ambientals',forest60.air],
 [2,'CAMEO Chemicals','NOAA · fitxes i consulta per substància','https://cameochemicals.noaa.gov/'],
 [2,'ALOHA','EPA · programa d’escriptori i documentació','https://www.epa.gov/cameo/aloha-software'],
 [2,'MARPLOT','EPA · cartografia per a emergències','https://www.epa.gov/cameo/marplot-software'],
 [2,'CAMEO Data Manager','EPA · gestió de dades de planificació','https://www.epa.gov/cameo/cameo-data-manager-software'],
 [2,'CAMEO · suite completa','EPA · descàrregues i formació','https://www.epa.gov/cameo'],
 [2,'CHEMM · Patient Care','HHS · consulta sanitària en exposicions químiques','https://chemm.hhs.gov/patient-care'],
 [2,'CHEMM · Descontaminació','HHS · recursos per a incidents químics','https://chemm.hhs.gov/incident-primer/decontamination'],
 [2,'Guia d’antídots · Catalunya','Salut · centres hospitalaris, edició 2025','https://scientiasalut.gencat.cat/bitstream/handle/11351/3380.3/guia-antidots-centres-hospitalaris-catalunya-2025-ca.pdf?isAllowed=y&sequence=17'],
 [2,'FISQ en castellà','INSST · seguretat química','https://www.insst.es/documentacion/colecciones-tecnicas/fisq'],
 [2,'GRE 2024','Guia de resposta inicial en transport · castellà','https://www.phmsa.dot.gov/sites/phmsa.dot.gov/files/2024-04/GRE2024-Spa-Web-a.pdf'],
 [1,'HYSPLIT','NOAA · dispersió atmosfèrica i documentació',noaa],
 [0,'Fases dels plans','Dades obertes de Protecció Civil',cecat59],
 [0,'Trànsit','Incidències i afectacions viàries',forest60.roads],
 [0,'Radar Meteocat','Precipitació observada',radarLink],
 [0,'Meteocat · previsió i avisos','Servei Meteorològic de Catalunya','https://www.meteo.cat/prediccio/general/'],
 [5,'ACA · aigua en temps real','Consulta hidrometeorològica','https://aca.gencat.cat/ca/laigua/consulta-de-dades/aplicacions-interactives/'],
 [0,'Mapa de Protecció Civil','DGPC · ICGC',viewer55],
 ...[0,1,2,3,4,5].map(i=>[[2,2,2,5,1,4][i],plans[i][0],plans[i][1]+' · Generalitat',source(plans[i][0])])
]

let docs60=[]
function local61(dbName,store,key){
 return new Promise((ok,fail)=>{
 let request=indexedDB.open(dbName)
 request.onupgradeneeded=()=>request.transaction.abort()
 request.onerror=request.onblocked=()=>fail()
 request.onsuccess=()=>{
 let db=request.result
 if(!db.objectStoreNames.contains(store)){db.close();return fail()}
 let tx=db.transaction(store,'readonly'),table=tx.objectStore(store),q=key===undefined?table.getAll():table.get(key)
 tx.oncomplete=()=>{db.close();ok(q.result)}
 tx.onabort=()=>{db.close();fail()}
 }
 })
}
let url61
function pdfUrl61(blob){if(url61)URL.revokeObjectURL(url61);return url61=URL.createObjectURL(blob)}
function library60(i=0){
 tab=i;section64=0
 if(i===5)app.innerHTML=title('Biblioteca · Formació UIS','Vestit i desvestit dels EPI',btn('Tornar','library60()'))+videos63()
 else if(i===1)library57()
 else app.innerHTML=title('Consulta · Unitat d’Intervenció i Suport','Biblioteca',btn('Detectors','go(6)'))+
 (i===0?'<div class=hub60>'+[['Vídeos EPI','Vestit i desvestit · 3 vídeos de la UIS','shield',5],['Procediments UIS','12 PDF · Biocàpsula, EPI, descontaminació i equips','list',2],['Productes químics','FISQ, ONU, CAS i FDS del fabricant','chem',1],['Fonts de consulta','CHEMM, CAMEO, ALOHA i recursos oficials','map',3],['Incendis forestals','INFOCAT, Pla Alfa i Bombers','fire',4]].map(([t,d,k,j])=>btn(icon(k)+'<span><b>'+t+'</b><small>'+d+'</small></span>›',j===4?'openFire60()':'library60('+j+')')).join('')+'</div>'+panel('<h2>Accés ràpid</h2><div class=row>'+btn('Suport vital avançat','go(5)')+btn('Meteo','go(7)')+btn('Plans i avisos','go(0)')+btn('METHANE','methane61()')+'</div>'):
 panel('<h2>'+(i===2?'Procediments UIS':'Fonts de consulta')+'</h2><div class=fields><label>Cerca<input type=search id=search60 oninput="list60()" placeholder="Títol, codi, tema o versió…"></label><label>Àmbit<select id=group60 onchange="list60()"><option value="">Tots els àmbits</option>'+options60()+'</select></label></div>'+
 (i===2?'<p>Documents interns · Cal accés a la plataforma privada.  Consulta la data i comprova la vigència amb la unitat.</p><div id=filters64>'+menu64()+'</div>':'<p>Recursos externs. Alguns són en anglès.</p>')+'<div id=results60></div>'))
 app.querySelector('.heading').insertAdjacentHTML('afterend','<div class="row sub60">'+['Inici','Química','Procediments','Fonts','Vídeos EPI'].map((t,n)=>{let j=n===4?5:n;return btn(t,'library60('+j+')',i===j?'dark':'')}).join('')+'</div>')
 if(i===2){document.querySelector('.sub60').insertAdjacentHTML('afterend',bioEntry80());el('results60').insertAdjacentHTML('beforebegin',btn('Vídeos EPI · Vestit i desvestit','library60(5)','primary wide'));list60();refresh60()}
 if(i===3)list60()
 window.scrollTo(0,0)
}
function options60(){return types60.map((t,i)=>'<option value="'+i+'">'+t+'</option>').join('')}
function filter60(i){el('group60').value=i;list60()}

async function refresh60(){
 let host=el('results60')
 try{docs60=await local61('uis-docs60','meta')}catch{docs60=[]}
 if(host===el('results60')&&tab===2)list60()
}
function list60(){
 let q=norm(el('search60').value),v=el('group60').value||'',match=(g,t)=>(''+g===v||!v)&&norm(types60[g]+' '+t).includes(q)
 let host=el('results60')
 if(tab===3){host.innerHTML=refs60.filter(([g,t,d])=>match(g,t+' '+d)).map(([g,t,d,u])=>'<div class="item row spread"><div><div class=tag>'+types60[g]+'</div><b>'+esc(t)+'</b><br><small>'+esc(d)+'</small></div>'+link('Obre',u)+'</div>').join('')||'Cap coincidència';return}

 let local=docs60.map((r,j)=>match(r.group,[r.title,r.version,r.code].join(' '))?'<div class="item row spread"><div><div class=tag>PDF local · '+esc(types60[r.group])+'</div><b>'+esc(r.title)+'</b><br><small>'+esc([r.code,r.version,r.owner,r.review?'Revisió prevista '+r.review:''].filter(Boolean).join(' · '))+'</small></div>'+btn('Consultar','read60('+j+')')+'</div>':'').join('')
 let guides61=[[0,'METHANE · Comunicació','methane61()'],[0,'Plans de protecció civil','go(0)'],[1,'INFOCAT · Incendis forestals','openFire60()'],[2,'Fitxes químiques i descontaminació','go(3,1)'],[2,'Assistència al pacient químic','go(5)'],[3,'Assistència al pacient biològic','go(5,1)'],[4,'Assistència al pacient radiològic','go(5,2)'],[5,'INUNCAT · Inundacions','go(2);flood59()'],[6,'Guies assistencials','go(5)'],[7,'Assistència en entorn policial','go(5,3)'],[8,'MultiRAE i MiniRAE · Factors PID','go(6)'],[9,'Fonts de consulta','go(3,3)']]
 let links=guides61.filter(([g,t])=>match(g,t)).map(([g,t,k])=>btn(esc(t)+' ›',k,'wide result57')).join('')
 host.innerHTML=papers64(q,v)+(section64?'':local+links)||'Cap coincidència'
}
async function read60(j){
 let r=docs60[j]
 try{let f=await local61('uis-docs60','pdf',r.id);if(!f)throw Error()
 let url=URL.createObjectURL(new Blob([f],{type:'application/pdf'}))
 modal.innerHTML='<h2>'+esc(r.title)+'</h2><p>'+esc(r.version)+' · '+esc(r.owner)+'</p><div class=row>'+link('Obre en una pestanya',url)+'<a class=btn download="'+esc(r.file)+'" href="'+url+'">Descarrega PDF</a>'+btn('Tanca','modal.close()')+'</div><iframe style="width:100%;height:55vh;border:0;margin-top:12px" title="PDF local" src="'+url+'"></iframe>'
 modal.addEventListener('close',()=>{setTimeout(()=>URL.revokeObjectURL(url),90000)},{once:true});modal.showModal()
 }catch{say('PDF no disponible en aquest navegador')}
}

function videos63(){return panel('<h2>Vídeos EPI · UIS</h2><p>Els tres vídeos de vestit i desvestit es consulten a la plataforma privada. Cal tenir-hi accés.</p>'+link('Obre la videoteca UIS ↗',base64UIS+'#epi'))}

const bioGroups80=[["Servei", [["Avís i activació", 6], ["Mobilització de la UIS", 7], ["Verificació dels vehicles", 12], ["Arribada i coordinació", 13], ["Trasllat i traspàs", 14], ["Retorn a la base", 19], ["Estat de cada vehicle", 47], ["Relleu i tancament", 48]]], ["Incidències · En qualsevol fase", [["Incidències i exposició", 16], ["Avaria o relleu", 17], ["Emergència vital", 18], ["Desvestit extraordinari", 18], ["Registre d’incidències", 30]]], ["Apartats de consulta", [["Línia de vida · R01", 20], ["Maquinària de suport", 22], ["Vestits de tipus 3", 23], ["Vestit encapsulat", 23], ["Dotació individual", 24], ["Adquisicions previstes", 24], ["Biocàpsula", 25], ["Algoritme de decisió", 26]]], ["Funcions i fitxes", [["Responsable de guàrdia del GIS", 38], ["Delegació i Zulú 0", 45], ["Funcions per perfil", 46], ["Circuit del servei", 36], ["A · Activació", 28], ["B · Trasllat", 29], ["D · Retorn", 31], ["Documents del SEM", 49]]], ["Circuit domiciliari", [["Atenció al domicili", 27], ["Annexos de domicili", 39]]]];
let bioFile80="";
function bioEntry80(){return '<button type="button" onclick="go(9)" style="display:flex;align-items:center;text-align:left;width:100%;margin:12px 0;padding:16px;background:#ffdd43;color:#132b38;border:0;border-radius:12px"><span style="flex:1"><strong style="font-size:19px">Risc biològic</strong><br>Guia ràpida del trasllat</span><span style="font-size:26px">›</span></button>'}
function bioOpen80(page82=0){
 const d=document.createElement('dialog');d.id='bio80'
 d.innerHTML=`<style>#bio80{box-sizing:border-box;width:min(670px,96vw);height:91vh;height:91dvh;max-height:94dvh;padding:0;border:0;border-radius:17px;background:#f4f7f9;color:#112c37;text-align:left;overscroll-behavior:contain}#bio80::backdrop{background:#0b1c2bb0}#bio80 .bh{background:#ffdf49;display:flex;align-items:center;justify-content:space-between;padding:15px;position:sticky;top:0;z-index:1}#bio80 h2{color:#112c37;margin:0;font-size:21px}#bio80 .bh button{background:#142e39;color:white;padding:10px 14px;border:0;border-radius:9px}#bio80 .bc{padding:0 14px 22px}#bio80 h3{margin:18px 0 8px;font-size:16px;color:#112c37}#bio80 .bg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}#bio80 .bg a{display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;gap:7px;line-height:1.24;border-radius:11px;padding:12px;background:white;color:#112c37;text-decoration:none;font-size:15px;font-weight:700;box-shadow:0 1px 3px #102e421c;border-top:4px solid var(--tone);overflow-wrap:anywhere}#bio80 .bg small{font-size:12px;color:#435969}#bio80 a:focus-visible,#bio80 a:hover{outline:2px solid #186f87}#bio80 .bc p{font-size:14px;color:#324858;line-height:1.4}#bio80 .pick{display:block;color:white;background:#193e51;border-radius:8px;padding:12px;font-weight:bold;cursor:pointer}#bio80 .pick:focus-within{outline:3px solid orange}</style>
 <div class="bh"><div><h2 id="bt80">Risc biològic</h2>Guia ràpida del trasllat</div><button type="button" onclick="this.closest('dialog').close()">Tancar</button></div><div class="bc"><p id="msg80" role="status"></p><label class="pick">Selecciona el PDF intern de la UIS<input style="width:1px;height:1px;opacity:0" type="file" accept=".pdf,application/pdf"></label><div class="groups80"></div></div>`
 d.setAttribute('aria-labelledby','bt80');document.body.appendChild(d);d.onclose=()=>d.remove()
 const input=d.querySelector('input'),msg=d.querySelector('#msg80')
 function render(){
 d.querySelector('.pick').style.display=bioFile80.startsWith('procediments/')?'none':'block'
 msg.textContent=bioFile80?'Cada casella obre el PDF. Si el visor comença a la portada, ves a la pàgina indicada o prem «Risc biològic» a la capçalera.':'Tria el PDF de 49 pàgines amb l’annex T o la còpia amb el menú de consulta. El fitxer queda al dispositiu.'
 d.querySelector('.groups80').innerHTML=bioGroups80.map(([t,items],k)=>`<h3>${t}</h3><div class="bg" style="--tone:${['#ffce17','#ed8858','#71a6be','#52a08c','#afa6d0'][k]}">${items.map(([s,n],j)=>`<a target="_blank" rel="noopener" href="${bioFile80}#page=${n}"><span>${k===0?'0'+(j+1)+' · ':''}${s}</span><small>Pàg. ${n} ↗</small></a>`).join('')}</div>`).join('')
 }
 input.onchange=async()=>{const f=input.files[0];if(!f)return;const s=new TextDecoder('latin1').decode(await f.arrayBuffer());if(!s.startsWith('%PDF-')||!(/\/Count\s+(49|50)\b/.test(s))||!s.includes('P45_camp')){msg.textContent='Aquest document no coincideix amb la guia. Selecciona Risc_biologic_UIS.pdf.';input.value='';return}if(bioFile80.startsWith('blob:'))URL.revokeObjectURL(bioFile80);bioFile80=URL.createObjectURL(f);render();if(page82){const jump=document.createElement('a');jump.href=bioFile80+'#page='+page82;jump.target='_blank';jump.rel='noopener';jump.textContent='Obre la pàgina '+page82+' ↗';jump.className='pick';msg.after(jump);jump.focus();}msg.textContent=f.name+' · Document local seleccionat.'}
 if(page82 && !bioFile80)msg.textContent="Selecciona el PDF intern per consultar la pàgina "+page82+".";d.onclick=e=>{if(e.target.closest('a')&&!bioFile80){e.preventDefault();input.click()}}
 render();d.showModal()
}

/* Consulta local de coordinació i registres. No recull dades del servei. */
const bio81=[
 ['list','Avís i activació','Confirma l’encàrrec amb CECOS.','Fitxa A · pàg. 28',[
 'Identifica el servei, l’hora de l’avís i la prioritat comunicada.',
 'Confirma l’origen, la destinació prevista i els contactes de referència.',
 'Anota la decisió d’activació i les dades que queden per confirmar.']],
 ['shield','Equip i funcions','Identifica qui coordina i qui registra.','Annexos P i Q · pàg. 45–46',[
 'Identifica el responsable de guàrdia del GIS i la funció que tens assignada.',
 'Si delega la coordinació, registra el nom del Zulú 0, l’hora i les funcions delegades.',
 'Confirma qui assumeix les comunicacions i qui emplena cada fitxa.']],
 ['tools','Confirmació de disponibilitat','Recull el resultat de cada unitat.','Fitxa B · pàg. 29',[
 'Identifica per separat la unitat principal, la reserva i el vehicle de comandament.',
 'Confirma amb els referents de cada unitat el resultat de les comprovacions.',
 'Comunica al responsable de guàrdia del GIS qualsevol mancança i deixa constància de la resposta.']],
 ['map','Arribada al lloc','Confirma el contacte i el punt de trobada.','Apartat 6.3 · pàg. 13',[
 'Registra l’hora d’arribada i identifica l’interlocutor del centre o del lloc d’assistència.',
 'Confirma el punt de trobada acordat i qui manté el contacte amb CECOS.',
 'Si canvia la destinació, comunica el canvi i registra qui l’ha confirmat.']],
 ['cross','Trasllat i traspàs','Diferencia l’arribada del lliurament.','Apartat 6.4 · pàg. 14–15',[
 'Confirma el centre receptor, el punt de recepció i el contacte.',
 'Anota per separat les hores d’arribada i de traspàs.',
 'Identifica qui lliura i qui rep el pacient. Comunica la finalització a CECOS i completa el registre assistencial corporatiu.']],
 ['map','Retorn','Confirma el retorn de cada recurs.','Fitxa D · pàg. 31',[
 'Confirma amb el responsable de guàrdia del GIS el punt de retorn acordat.',
 'Registra el lliurament de cada vehicle amb l’indicatiu, la data i l’hora.',
 'Traspassa a l’equip de guàrdia les incidències i el material pendent de recuperar.']],
 ['tools','Disponibilitat','Comprova l’estat de cada vehicle.','Annex R · pàg. 47',[
 'Registra l’estat de cada vehicle per separat, encara que el trasllat ja hagi finalitzat.',
 'L’equip de guàrdia documenta la reposició i el resultat de la comprovació.',
 'Anota quan el responsable de guàrdia del GIS comunica la disponibilitat als equips de guàrdia.']],
 ['list','Relleu i tancament','Deixa cada pendent amb un responsable.','Annex S · pàg. 48',[
 'Comprova que constin el final de l’assistència, la comunicació a CECOS i l’estat de cada recurs.',
 'Per a cada gestió oberta, identifica qui la rep i quan es revisarà.',
 'Anota l’hora del relleu o del tancament i la persona que l’assumeix.']],
 ['shield','Incidències','En qualsevol fase del servei.','Fitxa C · pàg. 30',[
 'Comunica la incidència al responsable de guàrdia del GIS i a CECOS.',
 'Anota el moment, el recurs afectat, els avisos i la decisió presa.',
 'Vincula la fitxa C amb la fase corresponent. Si queda oberta, registra qui en farà el seguiment.']]
]
bio81.push(
 ['list','Brífing previ','Encàrrec, funcions i comunicacions.','Reunió a la base · pàg. 7–8',[
 'El responsable de guàrdia del GIS comparteix el motiu de l’avís, l’origen i la destinació prevista.',
 'Cada professional confirma la funció assignada. Si hi ha delegació en el Zulú 0, l’annex P en recull l’abast.',
 'Acordeu qui manté el contacte amb CECOS. Anoteu les dades pendents i qui les confirmarà.']],
 ['shield','Preparació del personal','Dotació, rols i disponibilitat.','Apartat 6.2 · pàg. 8–9',[
 'Comprova la relació de professionals per unitat i identifica el TES de suport.',
 'Confirma amb el responsable de guàrdia del GIS qui assumeix cada funció i qui en farà el relleu si cal.',
 'Comunica qualsevol problema de disponibilitat i deixa constància dels canvis a la fitxa de servei.']],
 ['tools','Preparació de les unitats','Principal, reserva i vehicle de comandament.','Apartat 6.2.1 · pàg. 12',[
 'Identifica els tres vehicles pel seu indicatiu i el referent de cadascun.',
 'Recull per separat el resultat de la verificació de cada vehicle. La fitxa B resumeix les comprovacions.',
 'Si queda una incidència oberta, registra la unitat afectada, la persona avisada i qui en farà el seguiment.']],
 ['shield','Vestit','Supervisió i registre de comprovacions.','Apartat 6.2 · pàg. 10',[
 'Identifica qui supervisa el vestit i on quedarà registrada la comprovació.',
 'La pàgina 10 recull el control d’integritat. L’annex O identifica la documentació dels equips.',
 'Si es comunica una incidència, anota la referència de l’equip i la decisió adoptada a la fitxa C.']],
 ['list','Línia de vida','Coordinació, supervisió i retorn.','Fitxa R01 · pàg. 20–21',[
 'El responsable de guàrdia del GIS manté la coordinació general. L’annex P recull les funcions delegades.',
 'El TES de suport és el referent de supervisió de la línia. Comunica el resultat de les comprovacions al responsable de guàrdia del GIS.',
 'La fitxa D recull el retorn. Les incidències i el seguiment queden a la fitxa C.']],
 ['cross','Desvestit','Registre ordinari i incidències.','Fitxa R01 i annex G',[
 'Identifica qui supervisa el desvestit i qui presta ajuda si escau. Registra les dues funcions per separat.',
 'La fitxa D correspon al retorn ordinari. La pàgina 18 recull els supòsits extraordinaris i d’emergència.',
 'Si hi ha una incidència, vincula la fitxa C al servei i identifica qui en manté el seguiment.']],
 ['tools','Ambulància avariada','Avís, grua i seguiment del vehicle.','Apartat 6.5.1 · pàg. 17',[
 'Comunica al responsable de guàrdia del GIS i a CECOS l’indicatiu, la ubicació i l’hora de l’avaria.',
 'El responsable de guàrdia del GIS coordina la grua amb CECOS i Logística. Anota qui queda a càrrec del vehicle.',
 'Registra l’avaria a la fitxa C i actualitza l’estat del vehicle a l’annex R. Si canvia el torn, traspassa la gestió oberta a l’annex S.']])
const groups82=[['Activació i coordinació',[0,9,1,10]],['Preparació i consulta',[11,12,2,3,4]],['Retorn i tancament',[5,13,14,6,7]],['Incidències · En qualsevol moment',[15,8]]]
const refs82=[ [6,28],[45,46],[12,47],[13],[14,29],[19,31],[47],[48],[16,30],[7,8,45],[9,46],[12,29],[10,44],[20,31],[20,18,34],[17,30,47,48] ]
const seq82=[0,9,1,10,11,12,2,3,4,5,13,14,6,7]
const tags82={6:'Avís',7:'Brífing',8:'Funcions',9:'Personal',10:'Vestit',12:'Vehicles',13:'Arribada',14:'Traspàs',16:'Incidències',17:'Avaria',18:'Casos especials',19:'Retorn',20:'Fitxa R01',28:'Fitxa A',29:'Fitxa B',30:'Fitxa C',31:'Fitxa D',34:'Annex G',44:'Annex O',45:'Delegació',46:'Perfils',47:'Vehicles',48:'Relleu'}
function bioTile82(i,group){
 const [k,t,d]=bio81[i], [ink,bg]=[['#096453','#d6f6eb'],['#31566f','#e9f2f8'],['#67459d','#f1eafa'],['#a82031','#fce9ec']][group]
 return `<button type="button" class="incidentTile70" id="bioStep${i}" style="--tileInk:${ink};--tileBg:${bg}" onclick="bioDetail81(${i})"><span class="tileIcon70">${icon(k)}</span><span class="tileText70"><strong>${t}</strong><small>${d}</small></span><span class="tileArrow70" aria-hidden="true">›</span></button>`
}
function bioHome81(focus=-1){
 app.innerHTML='<div lang="ca" class="incident69 incident70 bio81"><div class="incidentMenuHead70"><div><h1>Risc biològic</h1><p>Trasllat infecciós · Coordinació i registres</p></div>'+btn('Índex PDF','bioOpen80()','new70')+'</div>'+groups82.map(([title,ids],n)=>'<h2 class="group82">'+title+'</h2><div class="incidentTiles70 grid82 '+(ids.length===4?'four82':'')+'">'+ids.map(i=>bioTile82(i,n)).join('')+'</div>').join('')+'</div>'
 if(focus>=0)el('bioStep'+focus).focus()
}
function bioDetail81(i,back=-1){
 const [,t,d,ref,lines]=bio81[i],n=seq82.indexOf(i)
 const links=refs82[i].map(page=>{const text=tags82[page]+' · '+page+' ↗';return bioFile80?'<a target="_blank" rel="noopener" href="'+bioFile80+'#page='+page+'">'+text+'</a>':btn(text,'bioOpen80('+page+')')}).join('')
 const moves=(back>=0?btn('‹ '+bio81[back][1],'bioDetail81('+back+')'):(n>0?btn('‹ Anterior','bioDetail81('+seq82[n-1]+')'):''))+(n>=0&&n<seq82.length-1?btn('Següent ›','bioDetail81('+seq82[n+1]+')','primary'):btn('Tots els punts','bioHome81('+i+')','primary'))
 app.innerHTML='<div lang="ca" class="incident69 incident70 bio81"><div class="incidentMenuHead70">'+btn('‹ Tots els punts','bioHome81('+i+')','new70')+'<strong>'+(n<0?'Consulta directa':'Punt '+(n+1)+' de '+seq82.length)+'</strong></div><section class="panel bioDetail81"><div class="tag">Risc biològic · '+ref+'</div><h1 tabindex="-1" id="bioHeading81">'+t+'</h1><ul>'+lines.map(s=>'<li>'+s+'</li>').join('')+'</ul><h2>Procediment i fitxes</h2><div class="sources82">'+links+'</div><p class="bioHint81">Per a les instruccions tècniques, consulta el procediment vigent del SEM.</p></section><div class="bioMoves81">'+moves+'</div>'+([11,2,3,4].includes(i)?btn('Ambulància avariada','bioDetail81(15,'+i+')','bioAlert81'):'')+([9,5].includes(i)?btn('Línia de vida','bioDetail81(13,'+i+')','bioAlert81'):'')+(i===5?btn('Desvestit','bioDetail81(14,5)','bioAlert81'):'')+'</div>'
 el('bioHeading81').focus({preventScroll:true});window.scrollTo(0,0)
}
