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
 (i===2?'<p>Documents interns · Consulta la data i comprova la vigència amb la unitat.</p><div id=filters64>'+menu64()+'</div>':'<p>Recursos externs. Alguns són en anglès.</p>')+'<div id=results60></div>'))
 app.querySelector('.heading').insertAdjacentHTML('afterend','<div class="row sub60">'+['Inici','Química','Procediments','Fonts','Vídeos EPI'].map((t,n)=>{let j=n===4?5:n;return btn(t,'library60('+j+')',i===j?'dark':'')}).join('')+'</div>')
 if(i===2){el('results60').insertAdjacentHTML('beforebegin',btn('Vídeos EPI · Vestit i desvestit','library60(5)','primary wide'));list60();refresh60()}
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

const clips63=[['Vestit taronja','4:05',158],['Vestit verd','2:29',94],['Vestit gris','4:52',223]]
function videos63(){
 return '<p>Escull el vestit i toca el punt de la demostració que vols veure. Els temps són aproximats. Cal connexió.</p><div class="clips63">'+clips63.map(([name,total,sec],i)=>{
 const path=base64UIS+'epi/uis'+(i+1),time=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')
 return '<article><div class="row spread"><h2>'+name+'</h2><b>'+total+'</b></div><video controls playsinline preload="none" id="clip63-'+i+'" aria-label="'+name+' · Vestit i desvestit" poster="'+path+'.jpg" src="'+path+'.mp4" onplay="solo63(this)"></video><div class="parts63">'+btn('Vestit <small>0:00</small>','play63('+i+',0)','dark')+btn('Desvestit <small>'+time+'</small>','play63('+i+','+sec+')','primary')+'</div><a target="_blank" rel="noopener" href="'+path+'.mp4">Obrir el vídeo complet ↗</a></article>'
 }).join('')+'</div><p class=muted>Material de formació UIS · Comprova que el model i el procediment vigent coincideixen amb la demostració.</p>'
}
function solo63(v){app.querySelectorAll('video').forEach(other=>{if(other!==v)other.pause()})}
function play63(i,t){
 const v=el('clip63-'+i)
 solo63(v)
 v.currentTime=t
 v.play().catch(e=>{if(e.name!=='AbortError')say('Comprova la connexió o obre el vídeo complet')})
}
