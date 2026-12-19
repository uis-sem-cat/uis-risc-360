let cam76=null,watch76=null,fix76=null,gpsLayer76=null,generation76=0,gpsError76='',expiry76
function controls76(search=false){
 const control=(key,label,fn)=>'<button type="button" class="ctl76" data-key="'+key+'" data-title="'+label+'" aria-pressed="false" onclick="'+fn+'">'+label+'</button>'
 return '<div class="row bar76">'+(search?control('find','Municipi / PK','search76()'):'')+control('gps','GPS','gps76()')+control('cat','Catalunya','cat76()')+'<button type="button" class="hToggle79" aria-pressed="false" onclick="hToggle79()">Hospitals</button><button type="button" class="hFind79" hidden onclick="hList79()">Cerca hospital</button></div><div class="state76" role="status" hidden></div>'+(search?'<div id="find76" hidden></div>':'')
}
function sync76(){
 let active={find:!!el('find76')&&!el('find76').hidden,cat:!!cam76,gps:watch76!==null}
 document.querySelectorAll('button.ctl76').forEach(b=>{
 let k=b.dataset.key;b.setAttribute('aria-pressed',String(active[k]))
 b.textContent=b.dataset.title+(active[k]?(k==='cat'?' · Torna':k==='gps'?' · Atura':' · Tanca'):'')
 })
 document.querySelectorAll('.state76').forEach(h=>{
 h.hidden=!active.gps&&!active.cat&&!gpsError76
 h.innerHTML=(active.cat?'<div>Vista de Catalunya · Torna a la vista anterior amb «Torna».</div>':'')+(gpsError76?'<div>'+esc(gpsError76)+'</div>':'')+(active.gps?(fix76?'<div>La meva posició · ±'+Math.ceil(fix76.accuracy)+' m · '+new Date(fix76.time).toLocaleTimeString('ca-ES')+'</div><div class=row>'+btn('Centra GPS','center76()')+btn(view===8?'Fixa com a focus':'Consulta aquí','use76()','primary')+'</div>':'Buscant posició…'):'')
 })
}
function search76(){
 let h=el('find76');if(!h)return
 h.hidden=!h.hidden;h.innerHTML=h.hidden?'':locate74();sync76()
 if(!h.hidden)h.querySelector('input').focus({preventScroll:true})
}
function endCat76(){if(cam76){cam76=null;sync76()}}
function cat76(){
 if(!map)return
 map.stop();map.invalidateSize({pan:false})
 if(cam76){let old=cam76;cam76=null;map.setView(...old,{animate:false})}
 else{
 cam76=[map.getCenter(),map.getZoom()]
 map.fitBounds([[40.47,.15],[42.89,3.35]],{padding:[8,8],animate:false})
 }
 sync76();showMap76()
}
function showMap76(){
 let m=map.getContainer(),r=m.getBoundingClientRect()
 if(r.top<0||r.bottom>innerHeight)m.scrollIntoView({block:'center'})
}
function init76(){
 hInit79()
 map.on('dragstart',endCat76)
 map.getContainer().addEventListener('wheel',endCat76,{passive:true})
 map.getContainer().addEventListener('click',e=>{if(e.target.closest('.leaflet-control-zoom'))endCat76()})
 sync76()
}
function stop76(msg=''){
 generation76++;clearTimeout(expiry76)
 if(watch76!==null)try{navigator.geolocation.clearWatch(watch76)}catch{}
 watch76=null;gpsLayer76?.remove();gpsLayer76=null;fix76=null;gpsError76=msg;sync76()
}
function close76(){cam76=null;stop76()}
function center76(){
 if(!fix76)return
 endCat76();map.stop();map.setView(fix76.p,fix76.accuracy>500?12:16,{animate:false});showMap76()
}
function use76(){
 if(!fix76||Date.now()-fix76.time>30000)return stop76('Posició caducada. Torna a activar el GPS.')
 if(drawing||markMode67)return say('Acaba el dibuix o la ubicació del recurs.')
 let f=fix76
 if((f.accuracy>100||view===8&&draft67.point)&&!confirm('Precisió GPS ±'+Math.ceil(f.accuracy)+' m. Vols fixar aquesta posició com a punt de consulta?'))return
 stop76();choose74(f.p,'GPS ±'+Math.ceil(f.accuracy)+' m · '+new Date(f.time).toLocaleTimeString('ca-ES'),f.accuracy>500?12:16)
}
function gps76(){
 if(watch76!==null)return stop76()
 if(!window.isSecureContext||!navigator.geolocation)return stop76('GPS no disponible. Obre la web amb HTTPS i comprova els permisos.')
 let id=++generation76;gpsError76=''
 const fail=e=>{if(id===generation76)stop76(({1:'GPS denegat. Permet la localització del navegador i del lloc web.',2:'Posició no disponible. Revisa la localització del dispositiu.',3:'GPS sense resposta. Torna-ho a provar o cerca un municipi.'})[e.code]||'GPS no disponible. Revisa els permisos.')}
 try{
 watch76=navigator.geolocation.watchPosition(r=>{
 if(id!==generation76)return
 let {latitude,longitude,accuracy}=r.coords,p=[latitude,longitude],time=r.timestamp
 if(!pointValid67(p)||!Number.isFinite(accuracy)||accuracy<0||!Number.isFinite(time)||Date.now()-time>30000)return fail({code:2})
 let first=!fix76;fix76={p,accuracy,time}
 if(!gpsLayer76)gpsLayer76=L.layerGroup().addTo(map)
 gpsLayer76.clearLayers()
 L.circle(p,{radius:accuracy,color:'#1666b7',weight:1,fillOpacity:.1,interactive:false}).addTo(gpsLayer76)
 L.circleMarker(p,{radius:7,color:'white',weight:3,fillColor:'#0866cf',fillOpacity:1,interactive:false}).addTo(gpsLayer76)
 clearTimeout(expiry76);expiry76=setTimeout(()=>{if(id===generation76)stop76('Posició caducada. Torna a activar el GPS.')},Math.max(1,time+30000-Date.now()))
 if(first)center76()
 sync76()
 },fail,{enableHighAccuracy:true,maximumAge:0,timeout:15000})
 sync76()
 }catch{fail({code:1})}
}
window.addEventListener('pagehide',close76)
document.addEventListener('visibilitychange',()=>{if(document.hidden&&watch76!==null)stop76()})
let prevMeasure76=6
function measure76(){
 if(mode53===5){pane(prevMeasure76);return}
 prevMeasure76=mode53;pane(5)
}
