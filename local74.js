let spot74=null,incSpot74=null
function locate74(){
 return '<div class="loc74"><div class="modes74">'+['Municipi','Via + PK','Adreça'].map((t,i)=>'<button aria-pressed="'+(i===0)+'" onclick="mode74(this,'+i+')">'+t+'</button>').join('')+'</div><div class="search74">'+input74(0)+'</div><div class="results74" aria-live="polite"></div></div>'
}
function input74(n){
 let main=n===1?'<input aria-label="Carretera" placeholder="C-25" maxlength="24"><input aria-label="Punt quilomètric" placeholder="PK 143" maxlength="14">':'<input type="search" aria-label="'+(n?'Adreça':'Municipi')+'" placeholder="'+(n?'Carrer i municipi':'Ex. Olesa de Montserrat')+'" maxlength="150">'
 return '<div class="line74" data-mode="'+n+'" oninput="typing74(this)" onkeydown="if(event.key===&quot;Enter&quot;){event.preventDefault();seek74(this)}">'+main+btn('Cerca','seek74(this.parentNode)','primary')+'</div>'
}
function mode74(b,i){
 let box=b.closest('.loc74')
 box.querySelectorAll('.modes74 button').forEach(x=>x.setAttribute('aria-pressed',x===b))
 box.querySelector('.search74').innerHTML=input74(i)
 box.querySelector('.results74').replaceChildren()
 box.querySelector('input').focus()
}
const clean74=s=>norm(s).replace(/[^a-z0-9]/g,'')
function towns74(s){
 let key=clean74(s)
 if(!key)return []
 return towns59.filter(t=>clean74(t[0]).includes(key)).sort((a,b)=>{
 const rank=t=>clean74(t[0])===key?0:clean74(t[0]).startsWith(key)?1:2
 return rank(a)-rank(b)
 }).slice(0,12)
}
function road74(v,k){
 if(!k?.trim()){
 let m=v.trim().match(/^(.+?)\s+(?:(?:P\.?K\.?|KM)\s*)?(\d+(?:[.,+]\d+)?)$/i)
 if(!m)return null
 v=m[1];k=m[2]
 }
 let road=v.trim().toUpperCase().replace(/[\s–—]+/g,'-').replace(/-+/g,'-').replace(/^([A-Z]+)(\d)/,'$1-$2')
 let pk=k.toUpperCase().replace(/\s/g,'').replace(/^(?:P\.?K\.?|KM)/,'').trim().replace(',','.')
 if(!/^[A-Z]{1,5}-(?:\d{1,5}[A-Z]?|[IVX]+)(?:-[A-Z0-9]+)*$/.test(road)||!/^\d{1,4}(?:\.\d{1,3}|\+\d{3})?$/.test(pk))return null
 return road+' '+String(+pk.replace('+','.'))
}
function typing74(row){
 row.req=(row.req||0)+1
 row.closest('.loc74').querySelector('.results74').replaceChildren()
 if(row.dataset.mode==='0'&&row.querySelector('input').value.trim())seek74(row)
}
async function seek74(row){
 let box=row.closest('.loc74'),host=box.querySelector('.results74'),n=+row.dataset.mode,[a,b]=Array.from(row.querySelectorAll('input'),x=>x.value.trim())
 let req=row.req=(row.req||0)+1
 host.replaceChildren()
 function add(label,p,zoom){
 let button=document.createElement('button');button.textContent=label
 button.onclick=()=>{if(req!==row.req||!row.isConnected)return;if(drawing||markMode67)return say('Acaba el dibuix o la ubicació del recurs.');host.replaceChildren();choose74(p,label,zoom);if(box.closest('#find76'))search76();showMap76();row.querySelectorAll('input').forEach(x=>x.value='')}
 host.append(button)
 }
 if(!n){
 let towns=towns74(a)
 for(let [t,x,y] of towns)add(t+' · centre de referència',[x,y],12)
 if(!towns.length)host.textContent='Escriu el nom del municipi o afina la cerca.'
 return
 }
 let text=n===1?road74(a,b):a
 if(n===1&&text&&/\.\d{2,}$/.test(text)){host.textContent='L’ICGC indica dècimes de km. Tria una referència de 100 m i confirma el punt al mapa. No s’ha mogut el focus.';return}
 if(!text){host.textContent=n===1?'Indica la via i el PK, per exemple C-25 i 143.':'Indica el carrer i el municipi.';return}
 host.textContent='Consulta a l’ICGC…'
 try{
 let ok=false
 for(let op of ['autocompletar','cerca']){
 if(!row.isConnected||row.req!==req)return
 let query=n===1&&op==='autocompletar'?text.split(' ')[0]+' '+Number(text.split(' ')[1]).toFixed(1):text
 let params=new URLSearchParams({text:query,layers:n===1?'pk':'address,topo1,topo2',size:'8'})
 try{
 let r=await fetch('https://eines.icgc.cat/geocodificador/'+op+'?'+params,{signal:typeof AbortSignal.timeout==='function'?AbortSignal.timeout(8000):undefined,cache:'no-store'})
 if(!r.ok)throw Error()
 let data=await r.json();if(!Array.isArray(data.features))throw Error();ok=true
 if(!row.isConnected||row.req!==req)return
 host.replaceChildren()
 for(let f of data.features||[]){
 let props=f.properties||{},xy=f.geometry?.coordinates
 if(!Array.isArray(xy)||xy.length<2||!xy.slice(0,2).every(Number.isFinite)||xy[1]<40.45||xy[1]>42.95||xy[0]<0.1||xy[0]>3.4)continue
 let label=String(props.etiqueta||props.label||props.name||'').trim()
 if(!label&&n!==1)continue
 if(n===1){
 if(props.layer&&props.layer!=='pk')continue
 let [via,km]=text.split(' ')
 let code=props.via||props.codi_via
 let actual=code&&props.km!=null?road74(String(code),String(props.km)):road74(label,'')
 if(actual!==text)continue
 label=via+' · PK '+km.replace('.',',')
 }
 add(label+' · ICGC',[xy[1],xy[0]],15)
 }
 if(host.children.length)return
 }catch{}
 }
 if(!ok)throw Error()
 if(!host.children.length)host.textContent=n===1?'Cap PK coincident verificable. Confirma la via i el quilòmetre o marca el punt al mapa.':'Cap resultat. Revisa l’adreça o toca el mapa.'
 }catch{if(row.isConnected&&row.req===req)host.textContent='ICGC no disponible. Cerca un municipi o marca el punt al mapa.'}
}
function name74(p,incident=false){
 let s=incident?incSpot74:spot74
 if(!p)return ''
 if(s&&s.p.join()===p.join())return s.label
 let near=towns59.reduce((a,t)=>{let d=(t[1]-p[0])**2+0.56*(t[2]-p[1])**2;return d<a.d?{d,t}:a},{d:Infinity})
 return near.d<0.03?'Punt del mapa · prop de '+near.t[0]:'Punt del mapa'
}
function choose74(p,label,z){
 if(drawing||markMode67)return say('Acaba o cancel·la el dibuix o la ubicació del recurs.')
 if(gpsError76)stop76();endCat76();map.stop();if(view===8){
 incSpot74={p,label};choosePoint67(p);map.setView(p,z);updatePoint67()
 let t=el('metPlace74');if(t)t.textContent=label
 return
 }
 selectedPlant=null;spot74={p,label}
 if(view===7){set57(p,label,z);return}
 let met=mode53===2
 center52(p);map.setView(p,z);pane(met?2:1);if(met)hours()
}
function radarAuto74(){
 if(!radOff78&&!radar56&&radStatus!=='Consultant…')toggleRadar(true)
}

