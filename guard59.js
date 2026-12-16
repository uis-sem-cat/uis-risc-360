const cecat59='https://analisi.transparenciacatalunya.cat/d/wj9c-j6vf'
let req59=0,rows59=null,stamp59=0
function severity59(r){
 let t=norm(r.plafase||'')
 return t.includes('emergencia')?3:t.includes('prealerta')?1:t.includes('alerta')?2:0
}
function draw59(){
 let box=el('guard59'),list=el('phases59')
 if(!box)return
 let valid=rows59&&Date.now()-stamp59<600000&&navigator.onLine,summary=valid?rows59.map(r=>r.plaacronim+' · '+r.plafase).join('   /   ')||'Sense fases publicades':'Estat no disponible'
 box.textContent=summary;box.className='severity59 s'+(valid&&rows59.length?severity59(rows59[0]):0)
 el('when59').textContent=valid?'Consulta '+time52(stamp59/1000):'Comprova la font'
 if(list)list.innerHTML=(valid?rows59.map(r=>{
 let pdf=r.comunicatpdf?.url,i=plans.findIndex(p=>p[0]===r.plaacronim)
 return '<article class=item><span class="severity59 s'+severity59(r)+'">'+esc(r.plaacronim+' · '+r.plafase)+'</span><p>'+esc(r.fasedatahora||'Hora no publicada')+' · Activació segons la font · '+esc(r.plaactivat||'—')+'</p><p>'+esc(r.descripcio)+'</p><div class=row>'+(i>=0?btn('Obrir '+esc(r.plaacronim),'start('+i+')'):'')+(/^https:\/\/documents\.dadesobertes\.gencat\.cat\/cecat\//i.test(pdf)?link('Comunicat CECAT',pdf):'')+'</div></article>'
 }).join('')||'<p>La consulta no ha retornat cap fase publicada. Poden existir riscos locals.</p>':'<p>Sense dades vigents. No es pot determinar si hi ha plans activats.</p>')+'<small>La prealerta no activa el pla. La fase publicada no modifica la comunicada al registre local. Actualització cada 5 minuts amb la pàgina visible.</small>'
}
async function check59(){
 let n=++req59
 if(!stamp59)el('guard59').textContent='Consultant Protecció Civil…'
 try{
 let r=await fetch('https://analisi.transparenciacatalunya.cat/resource/wj9c-j6vf.json?$limit=1000',{cache:'no-store',signal:AbortSignal.timeout(14000)})
 if(!r.ok)throw Error()
 let rows=await r.json()
 if(!Array.isArray(rows)||rows.length>=1000||rows.some(r=>typeof r.plaacronim!=='string'||typeof r.plafase!=='string'))throw Error()
 if(n!==req59)return
 rows59=rows.sort((a,b)=>severity59(b)-severity59(a));stamp59=Date.now()
 }catch{if(n!==req59)return;rows59=null}
 draw59()
}
function mount59(){
 app.insertAdjacentHTML('beforebegin','<div class=guardBar59><button onclick="go(0)" aria-label="Situació de guàrdia"><b>CECAT</b><span id=guard59></span><small id=when59></small></button>'+btn('Actualitza','check59()')+'</div>')
 check59()
 setInterval(()=>{if(!document.hidden)check59()},300000)
 setInterval(()=>{if(rows59&&Date.now()-stamp59>=600000)draw59()},30000)
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){draw59();check59()}})
 window.addEventListener('online',check59);window.addEventListener('offline',draw59)
}
function guardHome59(){
 app.insertAdjacentHTML('afterbegin',panel('<div class="row spread"><h2>Situació de guàrdia</h2>'+link('Dades obertes · DGPC',cecat59)+'</div><div id=phases59></div><div class="row actions59">'+btn('Operador · Mapa','go(2);pane(7)','primary')+btn('INUNCAT · Aigua','go(2);flood59()')+btn('INFOCAT · Incendi','start(4)')+link('Previsió i avisos','https://www.meteo.cat/prediccio/general/')+'</div>'))
 if(rows59||stamp59)draw59();else el('phases59').textContent='Consultant les fases publicades…'
 check59()
}
const water59=[
 ['Zones potencialment inundables','Planificació · DGPC','inundacions','Zones_potencialment_inundables'],
 ['Inundabilitat fluvial T10','Retorn de 10 anys · SNCZI','snczi','NZ.Flood.FluvialT10'],
 ['Inundabilitat fluvial T100','Retorn de 100 anys · SNCZI','snczi','NZ.Flood.FluvialT100'],
 ['Inundabilitat fluvial T500','Retorn de 500 anys · SNCZI','snczi','NZ.Flood.FluvialT500'],
 ['Xarxa hidrogràfica','Rius i rieres · IGN','ign','HY.Network'],
 ['Masses d’aigua','Cursos i superfícies cartografiats · IGN','ign','HY.PhysicalWaters.Waterbodies'],
 ['Punts d’actuació prioritària','Planificació INUNCAT · DGPC','inundacions','Punts_actuacio_prioritaria'],
 ['Cons de dejecció','Planificació · DGPC','inundacions','cons_dejeccio'],
 ['Inundabilitat marina T100','Retorn de 100 anys · SNCZI','snczi','NZ.Flood.MarinaT100'],
 ['Inundabilitat marina T500','Retorn de 500 anys · SNCZI','snczi','NZ.Flood.MarinaT500']
]
riskCatalog55.push(...water59)
function wms59(g){return g==='ign'?'https://servicios.idee.es/wms-inspire/hidrografia?':g==='snczi'?'https://servicios.idee.es/wms-inspire/riesgos-naturales/inundaciones?':mapService55+g+'.map'}
function preset59(ids){
 if(drawing)return
 riskCatalog55.forEach((v,i)=>toggle55(i,ids.includes(i)))
}
function flood59(){
 if(drawing)return say('Acaba el dibuix')
 preset59([10,14,16]);pane(8)
}
function hydro59(){
 el('side').innerHTML='<div class=tag>INUNCAT · Planificació</div><h2>Aigua i desplegament</h2>'+context56()+radarTools()+'<div class="row actions59">'+btn('Previsió i capes meteo','weatherMap59()','primary')+btn('Sectoritzar','sector59()')+btn('Proposar punt UIS','post59()')+btn('Població','pane(4)')+'</div><div id=posts59></div><p>Tria un punt al mapa per consultar-hi la previsió. Revisa cabals, accessos i rutes alternatives amb comandament.</p><div class=row>'+link('Cabals · ACA','https://aca.gencat.cat/ca/laigua/consulta-de-dades/aplicacions-interactives/')+link('Trànsit','https://mct.gencat.cat/')+link('Visor DGPC',viewer55)+'</div><h3>Capes d’aigua</h3><div class="row actions59">'+btn('Rius i punts','flood59()')+[10,100,500].map((t,j)=>btn('T'+t,'preset59(['+(11+j)+',14,16]);pane(8)')).join('')+btn('Retirar aigua','water59.forEach((_,j)=>toggle55(j+10,false))')+'</div><small>Els períodes de retorn són estadístics. No indiquen la inundació actual. Sense cobertura o amb error, el risc és desconegut.</small>'+water59.map(([title,desc,g,l],j)=>{
 let i=j+10,on=active55.has(i)
 return '<label class=line55><input type=checkbox id=layer55_'+i+' '+(on?'checked':'')+' onchange="toggle55('+i+',this.checked)"><span><b>'+title+'</b><small>'+desc+'</small><small id=state55_'+i+'></small></span></label><div id=lg55_'+i+(on?'':' hidden')+'>'+link('Llegenda',wms59(g)+'&SERVICE=WMS&VERSION=1.1.1&REQUEST=GetLegendGraphic&LAYER='+l+'&FORMAT=image/png')+'</div>'
 }).join('')+'<label>Opacitat<input type=range min=15 max=100 value="'+alpha55*100+'" oninput="alpha55=this.value/100;images55.forEach(x=>x.setOpacity(alpha55))"></label>'+btn('Reintentar capes','refresh55()')+'<p>Cartografia DGPC / ICGC, IGN i SNCZI. Els serveis reben l’enquadrament del mapa. El recompte de residents s’aplica als polígons dibuixats o importats, no als píxels WMS.</p>'
 showRad();update55();paintPosts59()
}
function weatherMap59(){pane(2);if(focusPoint)hours();else say('Selecciona el punt al mapa i prem Meteo')}
function sector59(){pane(3);el('sector59').scrollIntoView({block:'nearest'});el('sector59').focus()}

let posts59
function paintPosts59(){
 posts59.clearLayers()
 for(let p of scene.posts59||[]){
 L.circleMarker(p.xy,{color:'#152939',weight:3,fillColor:'#ffe91a',fillOpacity:1,radius:8,interactive:false}).bindTooltip(esc('UIS · '+p.name),{permanent:true,direction:'right'}).addTo(posts59)
 }
 if(!el('posts59'))return
 el('posts59').innerHTML=(scene.posts59||[]).map((p,i)=>'<div class=item><b>'+esc(p.name)+'</b><br>'+esc(p.note)+'<br><small>'+esc(p.at)+'</small><div class=row>'+btn('Veure','map.setView(scene.posts59['+i+'].xy,15)')+btn('Retirar','removePost59('+i+')')+'</div></div>').join('')
}
function post59(){
 if(!focusPoint)return say('Selecciona el punt al mapa')
 if(!current())return say('Crea un registre local per desar el punt')
 modal.innerHTML='<h2>Punt de desplegament proposat</h2><p>'+focusPoint.map(v=>v.toFixed(5)).join(', ')+' · No implica accés segur. Revisa cabals i possibles talls.</p><form><label>Indicatiu o sector<input id=pname59 required maxlength=50></label><label>Accessos, alternativa i font<input id=pnote59 required maxlength=180></label><div class=row><button class=primary>Desar proposta</button><button type=button onclick="modal.close()">Cancel·lar</button></div></form>'
 modal.querySelector('form').onsubmit=e=>{
 e.preventDefault();let p={name:el('pname59').value.trim(),note:el('pnote59').value.trim(),xy:focusPoint.slice(),at:now()}
 if(!p.name||!p.note)return
 ;(scene.posts59??=[]).push(p);record('Proposta UIS · '+p.name+' · '+p.xy.join(', ')+' · '+p.note);modal.close();paintPosts59()
 };modal.showModal()
}
function removePost59(i){
 if(confirm('Retirar aquesta proposta del mapa?')){
 let [p]=scene.posts59.splice(i,1);record('Retirada de proposta · '+p.name+' · '+p.xy.join(', '));paintPosts59()
 }
}
