const profiles84=[
 ['Establiments SEVESO i zones de planificació',[8,9]],
 ['Entorn químic de Tarragona',[8,9]],
 ['Perill per tram viari i ferroviari',[6,7]],
 ['Inundabilitat, cursos fluvials i punts prioritaris',[10,14,16]],
 ['Perill municipal d’incendi forestal'],
 ['Instal·lacions radiològiques',[4,5]],
 ['Planificació territorial multirisc'],
 ['Planificació municipal per risc aeronàutic'],
 ['Planificació municipal per contaminació marina'],
 ['Ratxes de vent · model horari'],
 ['Neu prevista · model horari'],
 ['Zones d’allaus · cartografia ICGC'],
 ['Planificació municipal per risc sísmic'],
 ['Planificació municipal davant de pandèmies']
]
let session84=null,any84=null
function exit84(){
 if(!session84)return
 session84.abort.abort();session84.m?.remove();session84=null
}
function start(i){if(plans[i])go(10,i)}
function hash84(){
 if(location.hash==='#plans'){go(0);return true}
 let i=plans.findIndex(p=>norm(p[0])===location.hash.slice(1).toLowerCase())
 if(i>=0){start(i);return true}
 return false
}
function drawPlan84(i,mode='map'){
 exit84()
 const [p,t]=plans[i],[label,ids]=profiles84[i],fire=i===4&&mode==='map',wx=[9,10].includes(i)&&mode==='map',pam=mode==='pam'||(!ids&&!wx&&!fire&&i!==11)
 let title=mode==='gust'?'VENTCAT · Dies/any amb ratxa de 20 m/s':pam?'Planificació municipal · '+t:label
 let s=session84={i,p,abort:new AbortController(),mode}
 app.innerHTML='<section class="atlas84"><div class="row spread">'+btn('‹ Plans','go(0)')+'<strong>'+p+'</strong>'+btn('Fitxa i estat','planCard84('+i+')','dark')+'</div><h1>'+title+'</h1><div id="legend84"></div><div id="status84" role="status"></div>'+(fire?'<div id="map60"></div>':'<div id="atlasMap84" aria-label="Mapa de '+p+'"></div>')+'<div id="note84"></div><div class="row ways84">'+btn('Actualitza','drawPlan84('+i+',&quot;'+mode+'&quot;)')+((i===9||i===1)?'':pam?(ids||[4,9,10,11].includes(i)?btn('Mapa de risc','drawPlan84('+i+')','primary'):''):btn('Planificació municipal','drawPlan84('+i+',&quot;pam&quot;)'))+(pam&&i===1?'':btn('Mapa operatiu','planMap61('+i+')','primary'))+(i===4?link('Incendis · Bombers',forest60.fires):'')+link('Protecció Civil',viewer55)+link('Pla oficial',source(p))+'</div></section>'
 const note=el('note84')
 if(i===9){
 let selector=document.createElement('div');selector.className='row tabs84'
 for(let [key,name] of [['map','Ratxes previstes'],['gust','Perill municipal'],['pam','Planificació']]){
 let b=document.createElement('button');b.textContent=name;b.setAttribute('aria-pressed',String(mode===key));b.onclick=()=>drawPlan84(i,key);selector.append(b)
 }
 el('legend84').before(selector)
 }
 window.scrollTo(0,0)
 if(fire){
 day60=0;mode60=0;maps60()
 el('legend84').textContent='Agricultura · Verifica la data del mapa i la llegenda.'
 return
 }
 const m=s.m=L.map('atlasMap84',{preferCanvas:true,minZoom:6,maxZoom:18})
 const bb=i===1?[[41.01,.99],[41.31,1.43]]:i===11?[[42.12,.54],[42.91,2.52]]:[[40.47,.15],[42.89,3.35]]
 const reset=()=>m.fitBounds(bb,{padding:[6,6],animate:false})
 reset()
 L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',{attribution:'Esri · HERE · Garmin · OpenStreetMap contributors',maxZoom:18}).on('tileerror',()=>{if(s===session84&&!el('base84'))note.insertAdjacentHTML('beforeend','<p id=base84>Mapa base incomplet. Comprova la connexió.</p>')}).addTo(m)
 L.control.scale({imperial:false}).addTo(m)
 const home=L.control({position:'topright'})
 home.onAdd=()=>{let b=L.DomUtil.create('button','reset84');b.textContent='Enquadra';b.onclick=reset;L.DomEvent.disableClickPropagation(b);return b};home.addTo(m)
 if(pam||mode==='gust')return municipal84(s)
 if(wx)return forecast84(s)
 const layers=i===11?[['Zones d’allaus','https://geoserveis.icgc.cat/geoserver/nivoallaus/wms','zonesallaus']]:ids.map(n=>[riskCatalog55[n][0],wms59(riskCatalog55[n][2]),riskCatalog55[n][3]])
 let state=layers.map(()=>1)
 let update=()=>{if(s!==session84)return
 el('status84').textContent=state.some(v=>v===-1)?'Capes incompletes · '+layers.filter((l,k)=>state[k]===-1).map(l=>l[0]).join(', '):state.some(v=>v===1)?'Carregant cartografia…':'Cartografia de planificació · Amplia per veure el detall.'}
 el('legend84').textContent=i===11?'ICGC · Zones cartografiades, sense predicció diària.':i<2?'SEVESO · Nivell superior i inferior. Toca una fàbrica per veure’n la fitxa.':'DGPC · '+layers.map(l=>l[0]).join(' · ')
 note.innerHTML='<p>La cartografia no indica l’afectació actual. Una zona en blanc pot correspondre a l’escala o a dades no disponibles.</p><details><summary>Llegenda i capes</summary><div id="keys84"></div></details>'
 layers.forEach(([name,url,key],k)=>{
  let wms=L.tileLayer.wms(url,{layers:key,version:'1.1.1',format:'image/png',transparent:true,opacity:.8,attribution:i===11?'ICGC':i===3?'DGPC · ICGC · IGN':'DGPC · ICGC'})
  wms.on('loading',()=>{state[k]=1;update()}).on('tileerror',()=>{state[k]=-1;update()}).on('load',()=>{if(state[k]===1)state[k]=0;update()}).addTo(m)
  let box=document.createElement('div')
  let u=url+(url.includes('?')?'&':'?')+'SERVICE=WMS&VERSION=1.1.1&REQUEST=GetLegendGraphic&FORMAT=image/png&LAYER='+encodeURIComponent(key)
  box.innerHTML='<label><input type=checkbox checked> '+esc(name)+'</label><img loading="lazy" src="'+esc(u)+'" alt="Llegenda de '+esc(name)+'">'
  box.querySelector('input').onchange=e=>{if(e.target.checked)wms.addTo(m);else{wms.remove();state[k]=0;update()}}
  el('keys84').append(box)
 })
 update()
 if(i<2)plants.forEach(([name,town,,level,a,b,url])=>{
 let pt=[a,b];if(i===1&&!L.latLngBounds(bb).contains(pt))return
 L.marker(pt,{title:name,icon:L.divIcon({className:'riskMarker55',html:small55(level==='SUPERIOR'?0:1),iconSize:[30,30]})}).bindPopup('<b>'+esc(name)+'</b><p>'+esc(town)+' · '+esc(level)+'</p>'+link('Fitxa oficial',url)).addTo(m)
 })
 if(i===1)note.insertAdjacentHTML('afterbegin','<small>Enquadrament geogràfic de Tarragona. Confirma la inclusió de cada establiment al pla.</small>')
}
const townKey84=s=>norm(s).replace(/[^a-z0-9]/g,'')
async function load84(url,s){
 let timeout=setTimeout(()=>s.abort.abort(),17500)
 try{let r=await fetch(url,{signal:s.abort.signal,cache:'no-store'});if(!r.ok)throw Error();let a=await r.json();if(!Array.isArray(a)||!a.length)throw Error();return a}
 finally{clearTimeout(timeout)}
}
async function municipal84(s){
 const m=s.m,host=el('status84'),note=el('note84')
 let gust=s.mode==='gust'
 let colors=gust?{'0–9 dies':'#187780','10–19 dies':'#3861b6','20–29 dies':'#8546bd','30 dies o més':'#9d2656','Sense xifra':'#89939d'}:{'Obligat':'#4e38a2','Recomanat':'#118296','No obligat ni recomanat':'#697984'}
 el('legend84').innerHTML=Object.entries(colors).map(([v,c])=>'<span><i style="background:'+c+'"></i>'+v+'</span>').join('')
 note.innerHTML='<p>Els punts indiquen obligacions de planificació al centre de referència municipal. No indiquen perill actual ni límits d’afectació. Toca un punt per veure el criteri.</p>'+link('Dades obertes · Generalitat','https://analisi.transparenciacatalunya.cat/d/eqag-gzjs')
 if(gust)note.querySelector('p').textContent='Criteri territorial publicat per la Generalitat. Intervals visuals de la UIS, sense equivalència amb avisos meteorològics. El gris indica que no consta la xifra.'
 host.textContent='Consultant la planificació municipal…'
 try{
 let rows=any84&&Date.now()-any84.time<900000?any84.rows:await load84('https://analisi.transparenciacatalunya.cat/resource/eqag-gzjs.json?$limit=50000',s)
 if(session84!==s)return
 if(rows.length<=1000||rows.length===50000)throw Error()
 if(rows!==any84?.rows)any84={time:Date.now(),rows}
 let towns=new Map(towns59.map(t=>[townKey84(t[0]),t]))
 for(let name of ['Floresta, la','Pla del Penedès, el','Poal, el','Pont de Bar, el','Ràpita, la']){
 let t=towns.get(townKey84(name));if(t)towns.set(townKey84(name.split(',')[0]),t)
 }
 let codes=[s.p]
 let data=rows.filter(r=>codes.includes(r.pla_generalitat))
 let shown=[],unmatched=[]
 for(let r of data){
 let t=towns.get(townKey84(r.municipi||'')),color=colors[r.obligaci]
 let days=(r.criteris_afectaci||'').match(/Dies\s*\/\s*any ratxa 20\s*m\/s:\s*(\d+(?:[.,]\d+)?)/i)
 let value=days?Number(days[1].replace(',','.')):null
 if(gust)color=Object.values(colors)[value===null?4:value<10?0:value<20?1:value<30?2:3]
 if(!t||!color){unmatched.push(r);continue}
 let pt=t.slice(1),inactive=gust?value===null:r.obligaci==='No obligat ni recomanat'
 let marker=L.circleMarker(pt,{radius:inactive?3:5,weight:1,color:'white',fillColor:color,fillOpacity:inactive?.55:.93})
 .bindPopup('<strong>'+esc(t[0])+'</strong><p>'+esc(r.pla_generalitat)+' · '+esc(r.obligaci)+'</p><b>Criteri</b><br>'+esc(r.criteris_afectaci||'Sense dada')+'<p>'+esc(r.pla_a_elaborar)+' · '+esc(r.vig_ncia_pla)+'</p>')
 shown.push({t,marker,pt,inactive})
 }
 let missing=unmatched.length
 if(missing)note.insertAdjacentHTML('afterbegin','<details><summary>Sense ubicació al mapa · '+missing+'</summary>'+unmatched.map(r=>'<p><b>'+esc(r.municipi)+'</b> · '+esc(r.obligaci)+' · '+esc(r.criteris_afectaci)+'</p>').join('')+'</details>')
 if(!shown.length||gust&&!shown.some(x=>!x.inactive))throw Error()
 shown.sort((a,b)=>Number(b.inactive)-Number(a.inactive)).forEach(x=>x.marker.addTo(m))
 host.textContent=shown.length+' punts · '+(missing?missing+(missing===1?' registre sense ubicar · ':' registres sense ubicar · '):'')+'Consulta '+new Date(any84.time).toLocaleTimeString('ca-ES')
 let search=document.createElement('div')
 search.innerHTML='<input aria-label="Cerca municipi del pla" type="search" placeholder="Cerca municipi del pla"><div></div>'
 note.prepend(search)
 search.firstChild.oninput=e=>{
 let q=townKey84(e.target.value),out=search.lastChild;out.replaceChildren()
 if(!q)return
 for(let {t,pt,marker} of shown.filter(x=>townKey84(x.t[0]).includes(q)).slice(0,6)){
 let b=document.createElement('button');b.textContent=t[0];b.onclick=()=>{m.setView(pt,12,{animate:false});marker.openPopup();m.getContainer().scrollIntoView({block:'nearest'})};out.append(b)
 }
 for(let r of unmatched.filter(x=>townKey84(x.municipi||'').includes(q)).slice(0,6)){
 let line=document.createElement('p');line.textContent=r.municipi+' · '+r.obligaci+' · '+r.criteris_afectaci+' · Sense ubicació al mapa';out.append(line)
 }
 if(!out.children.length)out.textContent='Sense coincidències al mapa.'
 }
 }catch{if(session84===s)host.textContent='Sense dades municipals verificables per a '+s.p+'. Consulta la font oficial. El mapa base no indica absència de risc.'}
}
async function forecast84(s){
 const wind=s.i===9,key=wind?'wind_gusts_10m':'snowfall',unit=wind?'km/h':'cm'
 let host=el('status84'),note=el('note84'),legend=el('legend84')
 let names=['Vielha e Mijaran','Sort','Puigcerdà','Ripoll','Olot','Figueres','Girona','Vic','Berga','Tremp','Solsona','Balaguer','Lleida','Tàrrega','Manresa','Igualada','Granollers','Mataró','Barcelona','Vilanova i la Geltrú','Tarragona','Falset','Gandesa','Tortosa','Amposta','Montblanc','Seu d’Urgell, la','Roses','Palamós','Reus']
 let towns=names.map(n=>towns59.find(t=>townKey84(n)===townKey84(t[0]))).filter(Boolean)
 let field=L.layerGroup().addTo(s.m)
 host.textContent='Consultant Open-Meteo…'
 legend.textContent=(wind?'Ratxa màxima en una hora':'Neu nova en una hora')+' · '+unit
 note.innerHTML='<p>Model horari als punts indicats. Les xifres no són avisos oficials ni mesures sobre el terreny. Toca un valor per identificar el municipi.</p>'+link('Avisos · Meteocat','https://www.meteo.cat/prediccio/general')+' '+link('Open-Meteo','https://open-meteo.com/')+(wind?' '+link('Pla VENTCAT · cartografia de 2017','https://interior.gencat.cat/web/.content/home/030_arees_dactuacio/proteccio_civil/plans_de_proteccio_civil/plans_de_proteccio_civil_a_catalunya/02-plans-especials/ventcat/Document_Pla_VENTCAT.pdf'):'')
 try{
 let coords=j=>towns.map(t=>t[j].toFixed(4)).join(',')
 let rows=await load84('https://api.open-meteo.com/v1/forecast?latitude='+coords(1)+'&longitude='+coords(2)+'&hourly='+key+'&forecast_hours=10&timeformat=unixtime&wind_speed_unit=kmh',s)
 if(s!==session84)return
 if(rows.length!==towns.length||rows.some((r,i)=>r.hourly_units?.[key]!==unit||!Array.isArray(r.hourly?.time)||!Number.isFinite(r.latitude)||!Number.isFinite(r.longitude)||s.m.distance(towns[i].slice(1),[r.latitude,r.longitude])>25000))throw Error()
 let now=Math.floor(Date.now()/3600000)*3600
 function paint(h){
 if(session84!==s)return
 field.clearLayers()
 let ts=now+3600*h,n=0
 rows.forEach((r,j)=>{
 let idx=r.hourly.time.indexOf(ts),v=r.hourly[key]?.[idx];if(!Number.isFinite(v)||v<0)return
 let t=towns[j],num=wind?Math.round(v):v.toFixed(1),bg=wind?'#174b7a':'#5b378d'
 L.marker(t.slice(1),{title:t[0]+' · '+num+' '+unit,icon:L.divIcon({className:'value84',html:'<span style="background:'+bg+'">'+num+'</span>',iconSize:[32,24]})}).bindPopup('<b>'+esc(t[0])+'</b><p>'+num+' '+unit+' · '+date53(ts*1000)+'</p>').addTo(field);n++
 })
 host.textContent=n?date53(ts*1000)+' · '+n+' de '+towns.length+' punts · '+unit:'Sense previsió per a aquesta hora.'
 document.querySelectorAll('#hours84 button').forEach(b=>b.setAttribute('aria-pressed',String(+b.value===h)))
 }
 let box=document.createElement('div');box.id='hours84';box.className='row'
 for(let h of [0,2,4,6,8]){let b=document.createElement('button');b.value=h;b.textContent=h?'+'+h+' h':'Hora actual';b.onclick=()=>paint(h);box.append(b)}
 host.before(box);paint(0)
 }catch{if(s===session84){if(wind){drawPlan84(9,'gust');el('legend84').insertAdjacentHTML('beforebegin','<p class=note>Previsió no disponible. Es mostra el criteri territorial.</p>')}else host.textContent='Model no disponible. Consulta Meteocat o la planificació municipal.'}}
}
