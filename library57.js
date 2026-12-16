const refs57={"cl":"https://www.cdc.gov/niosh/ershdb/emergencyresponsecard_29750024.html","am":"https://wwwn.cdc.gov/TSp/MMG/MMGDetails.aspx?mmgid=7&toxid=2","hf":"https://wwwn.cdc.gov/TSP/MMG/MMGDetails.aspx?mmgid=1142&toxid=250","co":"https://www.cdc.gov/carbon-monoxide/hcp/clinical-guidance/","ph":"https://wwwn.cdc.gov/TSp/MMG/MMGDetails.aspx?mmgid=144&toxid=27","h2s":"https://wwwn.cdc.gov/TSP/MMG/MMGDetails.aspx?mmgid=385&toxid=67","meth":"https://www.cdc.gov/niosh/ershdb/emergencyresponsecard_29750029.html","eg":"https://wwwn.cdc.gov/TSP/MMG/MMGDetails.aspx?mmgid=82&toxid=21","ppe":"https://www.osha.gov/emergency-preparedness/hazardous-waste-operations/preparedness","turn841713581search18":"https://prod-edam.honeywell.com/content/dam/honeywell-edam/sps/his/en-au/products/gas-and-flame-detection/documents/sps-his-tn-106b-multirae-series.pdf","tn":"https://automation.honeywell.com/content/dam/his-sandbox/products/gas-and-flame-detection/documents/Technical-Note-106_A-Guideline-for-Pid-Instrument-Response.pdf","turn870540238search19":"https://automation.honeywell.com/content/dam/his-sandbox/products/gas-and-flame-detection/documents/MultiRAE_UsersGuide_Rev_J_EN.pdf"}

chemicals.push(['Àcid tricloroisocianúric','2468','87-90-1'],['Dicloroisocianurat de sodi','2465','2893-78-9'])
idx57.push('1675','0437')
const care57={
0:['cl',special[1017][1],special[1017][2],'Sense antídot específic. Suport respiratori i vigilància per empitjorament retardat.'],
1:['am',special[1005][1],special[1005][2],'Sense antídot específic. Prioritza via aèria i valoració ocular urgent.'],
8:['hf',special[1790][1],special[1790][2],'Gluconat de calci segons via i protocol mèdic. Monitoratge ECG i control de calci, potassi i magnesi.'],
24:['co','Gas incolor i inodor. Cefalea, confusió, síncope o diversos afectats. La SpO₂ convencional pot ser enganyosa. Demana COHb per cooximetria.','Si només hi ha exposició al gas, trasllat a aire net per rescat protegit. Investiga altres contaminants del fum.','Oxigen al 100% segons protocol. Consulta urgent sobre oxigen hiperbàric en casos greus o embaràs.'],
7:['h2s','Gas tòxic. L’olor deixa de ser fiable. Pot causar col·lapse sobtat, apnea i edema pulmonar. Prioritza ventilació i oxigenació.','Gas sol sense irritació cutània ni ocular habitualment no requereix rentat. Líquid liquat pot causar congelació. No freguis.','Cap antídot d’eficàcia demostrada. Suport vital immediat.'],
17:['ph','Càustic amb absorció cutània ràpida. Pot haver-hi lesió greu amb poc dolor. Vigila consciència, ritme i perfusió.','Amb protecció compatible, retira roba i descontamina pell de seguida amb PEG 300/400 si el protocol ho preveu. Si no està disponible, dutxa abundant d’alt cabal. Ulls amb aigua o sèrum.','Sense antídot específic. Suport cardiovascular i respiratori.'],
2:['meth','Alcohol tòxic. L’absència inicial de símptomes no exclou acidosi i lesió visual retardades. Trasllat urgent.','Retira roba contaminada. Renta pell amb aigua i sabó i irriga ulls exposats amb aigua.','Fomepizol o etanol sota direcció mèdica i toxicològica. Valorar hemodiàlisi hospitalària.'],
34:['eg','Possible ingestió d’anticongelant. Depressió neurològica inicial, acidosi i lesió renal tardana. Derivació urgent.','Retira roba impregnada i renta pell amb aigua i sabó. Irriga ulls exposats amb aigua.','Fomepizol o etanol sota direcció mèdica i toxicològica. Valorar hemodiàlisi hospitalària.']
}
for(let i of [75,76])care57[i]=[null,'Sòlid oxidant. Un incendi pot generar una barreja de fums tòxics i irritants. Confirma la formulació de les pastilles. Vigila tos, irritació i dispnea.','Evita dispersar pols. Retira roba amb protecció i esbandeix pell i ulls exposats amb aigua abundant segons la FISQ. Diferencia el rentat del pacient del tractament del vessament.','Identifica els productes d’exposició amb toxicologia. No dedueixis un antídot pel nom comercial.']
const fisq57=k=>link('FISQ '+k+' · '+esc(cards57[k][0]),'https://chemicalsafety.ilo.org/dyn/icsc/showcard.display?p_lang=es&p_card_id='+k+'&p_version=2')
const entries57=chemicals.map(([name,u,c],i)=>({name,u,c,k:idx57[i],i})).concat(Object.keys(cards57).filter(k=>!idx57.includes(k)).map(k=>({name:cards57[k][0],k})))
entries57.forEach(o=>o.q=norm([o.name,o.u,o.c,...(cards57[o.k]||[]),[75,76].includes(o.i)||o.k==='1785'?'pastillas de cloro pastilles de clor piscina':'' ].join(' ')))
function guide57(u){
 let pages=gre57[u],pdf='https://www.phmsa.dot.gov/sites/phmsa.dot.gov/files/2024-04/GRE2024-Spa-Web-a.pdf#page='
 if(!pages)return ''
 return '<div class=item><b>ONU '+u+' · GRE 2024</b><p>Transport, fase inicial. Comprova denominació i forma a l’índex groc. Si està ressaltada consulta també les taules verdes segons fuita, dia o nit i condicions. Diferencia incendi de vessament.</p><div class=row>'+link('Índex · p. '+Object.values(pages)[0],pdf+Object.values(pages)[0])+Object.keys(pages).map(g=>link('Guia '+g+' · p. '+(parseInt(g)*2-64),pdf+(parseInt(g)*2-64))).join('')+'</div></div>'
}
function library57(){
 app.innerHTML=title('Risc químic · OIT / OMS','Biblioteca',btn('Detectors','go(6)'))+'<div class="lib57"><div>'+panel('<label>Nom, sinònim, ONU, CAS o FISQ<input type=search id=q57 oninput="find57()" placeholder="Cloro, pastilles, 1017…"></label><div class=row>'+['Clor','Amoníac','HF','Pastilles'].map((n,j)=>btn(n,'card57('+[0,1,8,75][j]+')')).join('')+'</div><p id=count57 class=muted></p><div id=list57></div>')+'</div><div id=card57>'+panel('<h2>Consulta ràpida</h2><p>1.699 fitxes internacionals en castellà. Cerca per nom o sinònim. Els 77 registres locals també inclouen CAS i, quan consta, ONU.</p><p>Per consultar una guia de transport escriu ONU i quatre xifres. Per cercar una fitxa concreta escriu FISQ i el número.</p><p>Les fitxes externes necessiten connexió. Dins de cada registre pots desar el PDF de la FDS del proveïdor.</p>'+link('INSST · FISQ','https://www.insst.es/documentacion/colecciones-tecnicas/fisq'))+'</div></div>'
 find57()
}
function find57(limit=30){
 let q=norm(el('q57').value),id=q.replace(/^(onu|un|fisq|icsc|cas)\s*/,''),only=/^(fisq|icsc)/.test(q),un=/^(onu|un)/.test(q)
 let rows=entries57.map((o,i)=>i).filter(i=>{let o=entries57[i];return only?o.k===id:un?o.u?.startsWith(id):o.q.includes(id)||o.k===id})
 if(id)rows.sort((a,b)=>{let rank=o=>o.u===id||o.c===id||norm(o.name)===id||norm(cards57[o.k]?.[0]||'')===id?0:norm(o.name).startsWith(id)?1:2;return rank(entries57[a])-rank(entries57[b])})
 el('count57').textContent=rows.length+' resultats · '+Object.keys(gre57).length+' codis ONU indexats'
 el('list57').innerHTML=(!only&&/^\d{4}$/.test(id)?guide57(id):'')+rows.slice(0,limit).map(i=>{let o=entries57[i];return btn('<span>'+esc(o.name)+'<small>'+[o.u&&o.u!=='—'?'ONU '+o.u:'',o.k!=='-'?'FISQ '+o.k:'',care57[i]?'Assistència ampliada':''].filter(Boolean).join(' · ')+'</small></span>›','card57('+i+')','result57')}).join('')+(rows.length>limit?btn('Mostra’n més','find57('+(limit+50)+')','wide'):'')
 if(id)el('card57').innerHTML=panel('<h2>Selecciona una fitxa</h2><p>Comprova la forma i la concentració. Si no hi ha coincidències, prova el nom en castellà o el número FISQ.</p>')
}
function use57(i,record){
 let o=entries57[i],name=chemicals[i]?.join(' · ')||o.name+' · FISQ '+o.k
 if(record&&current()){chemical56=null;current().chem=name;log('Consulta química · identitat per confirmar · '+name);say('Consulta registrada');return}
 owner56=current()||scratch;chemical56=name;let p=scene===owner56&&focusPoint?.slice();go(2);if(!focusPoint&&p)center52(p);pane(2)
}
function card57(i){
 let {name,u,c,k}=entries57[i],a=care57[i],keys=[k,...({8:['0283'],21:['1119'],36:['0084','0085','0086'],62:['0695']}[i]||[])].filter(x=>cards57[x])
 let host=el('card57')
 host.innerHTML=panel('<div class=tag>'+esc([u&&u!=='—'?'ONU '+u:'',c?'CAS '+c:'',k!=='-'?'FISQ '+k:''].filter(Boolean).join(' · '))+'</div><h2>'+esc(name)+'</h2><p>'+esc(a?.[1]||cards57[k]?.[1]||'Consulta la descripció física i els perills a la fitxa de la substància o a la FDS.')+'</p><div class=row>'+btn('Mapa i meteo','use57('+i+',false)','primary')+(current()?btn('Anotar consulta','use57('+i+',true)'):'')+btn('PID','go(6);filterPID57('+i+')')+'</div><h3>Identificació i perills</h3><p>Confirma estat físic i concentració. Les FISQ relacionades poden correspondre a altres formulacions.'+(i===9?' El clorur d’hidrogen gasós és diferent de la solució aquosa.':'')+'</p><div class=stack>'+keys.map(fisq57).join('')+(c?link('PubChem · CAS','https://pubchem.ncbi.nlm.nih.gov/#query='+c):'')+'</div><details><summary>FDS del fabricant · PDF local</summary><div id=pdf57></div></details><h3>Zonificació</h3>'+guide57(u)+'<p><b>Calenta</b> · Exclusió i rescat especialitzat. <b>Tèbia</b> · Control d’accés i descontaminació. <b>Freda</b> · Recepció neta i evacuació. Confirma límits i accessos amb comandament segons mesures, vent, relleu i evolució. Cap radi fix garanteix seguretat.</p><h3>EPI i respiració</h3><p>Atmosfera desconeguda, deficient en oxigen o amb perill immediat per a la vida · no hi entris. Només equips habilitats amb ERA de pressió positiva i vestit compatible amb el risc cutani i els vapors. Una FFP3 no protegeix de gasos ni vapors.</p><p>Per rebre contaminats comprova amb PRL i comandament la barrera del vestit, guants, botes, ulleres i protecció facial. Revisa permeació i temps de pas per al producte i tasca a la FDS §8 i al fabricant. No triïs filtre només pel nom.</p><h3>Descontaminació del pacient</h3><p>Evita contaminació secundària, aïlla la roba i prevén hipotèrmia. '+(a?.[2]||'Comprova primers auxilis i reactivitat amb aigua a la FISQ i FDS §4 i §10. No neutralitzis sobre la pell ni extrapolïs la neteja del vessament al pacient.')+'</p><details><summary>Diphoterine® i Hexafluorine®</summary>'+wash54(c||'')+'</details><h3>Assistència i antídots</h3><p>En condicions segures, ABCDE i suport vital sense demora. Comunica a CECOS via, hora, durada, símptomes i descontaminació. No provoquis el vòmit. Prealerta el receptor.</p><div class=note>'+ (a?.[3]||'Sense indicació específica recollida aquí. Consulta toxicologia i direcció mèdica ara si hi ha exposició. Això no exclou que existeixi tractament específic.')+'</div><div class=row>'+(a?.[0]?link('CDC · clínica',refs57[a[0]]):'')+link('OSHA · protecció',refs57.ppe)+btn('Tornar a la cerca',"el('q57').focus()")+'</div>')
 pdf57(i);if(innerWidth<941)host.scrollIntoView()
}
function store57(key,op='get',value){
 return new Promise((ok,fail)=>{
 let request=indexedDB.open('uis-fds57',1)
 request.onupgradeneeded=()=>request.result.createObjectStore('pdf')
 request.onerror=()=>fail()
 request.onsuccess=()=>{let db=request.result,t=db.transaction('pdf',op==='get'?'readonly':'readwrite'),s=t.objectStore('pdf'),r=op==='put'?s.put(value,key):s[op](key)
 t.oncomplete=()=>{db.close();ok(r.result)};t.onabort=()=>{db.close();fail()}}
 })
}
async function pdf57(i,op='get'){
 let host=el('pdf57'),key=entries57[i].c||'icsc'+entries57[i].k
 try{
 if(op==='put'){
 let f=el('file57').files[0],label=el('label57').value.trim()
 if(!label||!f||!(await f.slice(0,5).text()).startsWith('%PDF-'))return say('Indica producte, proveïdor i adjunta un PDF vàlid')
 if(await store57(key)&&!confirm('Substituir la FDS local?'))return
 await store57(key,op,{label,f})
 }
 if(op==='delete'&&confirm('Eliminar la FDS local?'))await store57(key,op)
 let doc=await store57(key)
 if(host!==el('pdf57'))return
 if(host.url)URL.revokeObjectURL(host.url)
 host.innerHTML='<p>La FISQ és general. Comprova que la FDS coincideixi amb el producte, la concentració i la revisió vigent. Un PDF per registre en aquest navegador. Es perd si esborres les dades locals.</p>'+(doc?'<b>'+esc(doc.label)+'</b><div class=row>'+link('Obre PDF',host.url=URL.createObjectURL(doc.f))+btn('Elimina',"pdf57("+i+",'delete')")+'</div>':'')+'<input id=label57 aria-label="Producte i proveïdor" placeholder="Marca, concentració, proveïdor i revisió"><input type=file id=file57 accept="application/pdf">'+btn('Desa PDF',"pdf57("+i+",'put')")
 }catch{host.textContent='Emmagatzematge de PDF no disponible. Comprova permisos i espai.'}
}

