let scratch={},scene,station,zoneLayer,sketch,points=[],drawing=false,windLayer,plantLayer,focusPoint,selectedPlant,wxSeq=0
const catalog='https://analisi.transparenciacatalunya.cat/d/aqri-5sbe',aloha='https://response.restoration.noaa.gov/oil-and-chemical-spills/chemical-spills/response-tools/aloha-faqs.html',idescat='https://www.idescat.cat/serveis/biblioteca/publicacions/b1701178'
function spatial(){
 frame53=0;mode53=0;scene=view===8?incidentScene69:scratch;scene.zones??=[];drawing=false;points=[];wxSeq++;cancelMarker72(false)
 app.innerHTML=view===8?incidentMarkup69():'<div class="row spread top51"><div class=row>'+btn('Vent · 8 h','pane(7)','dark')+floodButton59()+btn('INFOCAT','openFire60()')+btn('Radar','radar61()')+'</div><div class=row>'+btn('GPS','gps52()')+btn('Catalunya','map.fitBounds([[40.47,.15],[42.89,3.35]])')+'</div></div><div id=desk><div id=canvas><div id=map></div><div id=tools52 class=row><label class=row><input type=checkbox id=plants checked onchange="togglePlants()"> SEVESO</label><label class=row><input type=checkbox id=showzones checked onchange="paint();renderModel();if(mode53===7)show59();if(mode53===3&&!drawing)pickFrame(frame53)"> Zones</label><small id=riskStatus55></small><span id=tiles class=muted>Esri · carregant…</span></div><div id=radStamp hidden></div><div id=mapHint></div></div><div id=dock><div class=tabs id=sections>'+['Indústria','Punt','Meteo','Zones','Població','Distància','Capes','Vent · 8 h','INUNCAT'].map((s,i)=>i===8?floodButton59():btn(s,'pane('+i+')')).join('')+'</div><div id=side></div></div></div><small>Els punts i contorns són temporals. Es perden en recarregar la pàgina.</small>'
 map=L.map('map',{preferCanvas:true,minZoom:6}).fitBounds([[40.47,.15],[42.89,3.35]])
 let base=L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',{maxZoom:18,attribution:'Esri · HERE · Garmin · USGS · FAO · NOAA · OpenStreetMap contributors · GIS community'}),failed=false
 base.on('tileerror',()=>{failed=true;if(el('tiles'))el('tiles').textContent='Esri · mapa incomplet'}).on('load',()=>{if(!failed&&el('tiles'))el('tiles').textContent='Esri · topogràfic'}).addTo(map)
 L.control.scale({imperial:false}).addTo(map)
 zoneLayer=L.layerGroup().addTo(map);sketch=L.layerGroup().addTo(map);windLayer=L.layerGroup().addTo(map);plantLayer=L.layerGroup().addTo(map)
 modelLayer=L.layerGroup().addTo(map);guideLayer59=L.layerGroup().addTo(map);boot55();init56()
 map.on('click',e=>{let p=[e.latlng.lat,e.latlng.lng];if(drawing)return vertex(p);if(addMarker67(p))return;if(view===8){choosePoint67(p);return}click59(p)})
 paint();drawMarkers67();if(focusPoint){center52(focusPoint);map.setZoom(13)}else if(scene.zones.length)fitZones()
 if(view===8){if(incidentCamera69)map.setView(...incidentCamera69);mode53=10;panel66();if(focusPoint)select67(focusPoint,false);incidentHome70()}else{if(lastView61)map.setView(...lastView61);pane(6)};setTimeout(()=>{if(map&&(view!==8||incidentMapVisible70()))map.invalidateSize()},100)}
function togglePlants(){let v=el('plants').checked;toggle55(0,v);toggle55(1,v)}
function center52(p){focusPoint=p;wxSeq++;pin?.remove();pin=L.marker(p,{interactive:false}).addTo(map);map.panTo(p);windLayer.clearLayers();hint()}
function hint(){if(!drawing&&markMode67){let t=resourceType72(markMode67);el('mapHint').innerHTML='<b>'+esc((markMove72===null?'Toca el mapa per situar ':'Toca el mapa per moure ')+(t?markerRole72(t):''))+'</b> '+btn('Cancel·la','cancelMarker72()');return}el('mapHint').innerHTML=drawing?'<b>'+points.length+' vèrtexs · Toca el mapa</b> '+btn('Desfer','points.pop();redraw()')+btn('Tancar','finishZone()','primary')+btn('Cancel·lar','cancelZone()'):focusPoint?'<b>'+focusPoint.map(v=>v.toFixed(5)).join(' , ')+'</b> · '+'Punt de consulta':view===8?'Toca el mapa per situar el focus de l’incident.':'Toca una fàbrica per veure’n la fitxa. El número indica un grup.'}
function pane(i){if(drawing)return say('Acaba o cancel·la el dibuix');if(view===8)return incidentTool69(i);cancelMarker72(false);guideLayer59.clearLayers();pointMode59=false;mode53=i;wxSeq++;gridRequest++;series=[];hourIndex=0;field53=null;modelLayer.clearLayers();windLayer.clearLayers();[...el('sections').children].forEach((b,j)=>b.classList.toggle('on',i===j));el('side').scrollTop=0;[industry,locationPane,meteo,plume,population,distance61,riskPanel55,operator59,hydro59,fire60][i]();hint();if(i===3)pickFrame(frame53)}
function industry(){el('side').innerHTML='<h2>Establiments SEVESO</h2><input id=findPlant type=search placeholder="Empresa, municipi, comarca…" aria-label="Cercar indústria" oninput="listPlants()"><div class="row legend"><span>● Superior</span><span>● Inferior</span><small id=digits></small></div><div id=plantList></div><small>Generalitat · 26/08/2026 · RD 840/2015. No inclou totes les indústries químiques.</small><div class=row>'+link('Catàleg',catalog)+link('Protecció Civil',root+'mapa_de_proteccio_civil/index.html')+'</div>';listPlants()}
function listPlants(){let q=norm(el('findPlant').value),n=0;el('plantList').innerHTML=plants.map((p,i)=>{if(!norm(p.slice(0,4).join(' ')).includes(q))return '';n++;return btn('<span>'+esc(p[0])+'<small>'+esc(p[1])+' · '+p[3]+'</small></span>›','facility('+i+')','plant')}).join('')||'Cap coincidència';el('digits').textContent=n+' / '+plants.length}
function facility(i){if(drawing)return;const p=plants[i].slice(4,6);if(addMarker67(p))return;if(view===8){choosePoint67(p);map.setView(p,15);showIndustry69(i);return;}pane(0);selectedPlant=i;let [n,m,c,t,a,b,url,prov,dem,mun,x,y]=plants[i];center52([a,b]);map.setView([a,b],15);el('side').innerHTML=btn('‹ Indústries','pane(0)')+'<h2 style="margin-top:12px">'+esc(n)+'</h2><span class=pill>SEVESO · '+t+'</span><p>'+esc(m+' · '+c)+'</p><div class=stack>'+link('Fitxa oficial completa · PDF',url)+'<div class=row>'+btn('Meteo · 8 h','pane(2);hours()','primary')+btn('Vent i població','pane(7)')+btn('Ploma / zones','pane(3)')+'</div>'+'</div><div class=item>Municipi · '+esc(mun)+'<br>Província · '+esc(prov)+'<br>Demarcació · '+esc(dem)+'<br>WGS84 · '+a+', '+b+'<br>X / Y · '+x+' / '+y+'</div><small>Generalitat · 26/08/2026. Meteo · 8 h envia les coordenades a Open-Meteo. El punt del catàleg no identifica el focus ni l’accés. El nivell normatiu no és la gravetat de l’incident. Consulta el PDF per a la informació pública específica.</small>';if(innerWidth<900)el('dock').scrollIntoView({block:'nearest'})}
function gps52(){let n=++wxSeq;if(!navigator.geolocation)return say('GPS no disponible');navigator.geolocation.getCurrentPosition(r=>{if(n!==wxSeq)return;let p=[r.coords.latitude,r.coords.longitude];if(view===8){choosePoint67(p);map.setZoom(14);if(el('gpsPrecision69'))el('gpsPrecision69').textContent='GPS ±'+Math.round(r.coords.accuracy)+' m'}else{center52(p);map.setZoom(14);pane(1);el('precision').textContent='GPS ±'+Math.round(r.coords.accuracy)+' m'}},()=>say('GPS no disponible'),{timeout:10000,enableHighAccuracy:true})}
function wind(w){windLayer.clearLayers();if(!w.speed)return;L.marker(w.point,{interactive:false,icon:L.divIcon({className:'arrowBox',iconSize:[100,100],iconAnchor:[50,50],html:'<div style="transform:rotate('+((w.dir+180)%360)+'deg)">↑</div>'})}).addTo(windLayer)}

function locationPane(){
 el('side').innerHTML='<h2>Punt de consulta</h2>'+context56()+'<div class=grid60>'+btn('GPS','gps52()')+btn('Indústries','pane(0)')+btn('Vent i població','pane(7)','dark')+btn('Meteo i radar','weatherMap59()')+btn('Zones','pane(3)')+btn('Distància','pane(5)')+'</div><p id=precision></p><p>Toca el mapa, tria un municipi o utilitza el GPS del dispositiu.</p><label>Municipi<select onchange="if(this.value)loc61(towns59[+this.value].slice(1))"><option value="">Cerca al mapa</option>'+towns59.map(([n],i)=>'<option value="'+i+'">'+esc(n)+'</option>').join('')+'</select></label><details><summary>Cerca per coordenades</summary><div class=fields><label>Latitud<input id=lat inputmode=decimal></label><label>Longitud<input id=lon inputmode=decimal></label></div>'+btn('Situar','let p=values();if(p)loc61(p)')+'</details>'
}
function loc61(p){center52(p);map.setZoom(13);pane(1)}
function meteo(){
 el('side').innerHTML='<h2>Meteo i radar</h2>'+route56()+radarTools()+(focusPoint?hoursPanel56():'')
 showRad()
}
function radar61(){if(drawing)return;pane(2);if(!radar56)toggleRadar(true)}
function record(t){say(t)}
function distance61(){
 el('side').innerHTML='<h2>Distància en línia recta</h2><p>Toca dos punts al mapa. El primer toc fixa l’origen i el segon mostra la distància. No modifica el focus meteorològic.</p><div id=dist61 class=note>Tria el primer punt.</div>'+btn('Tornar a mesurar','pane(5)')+'<p>La distància no indica un itinerari ni un límit de seguretat.</p>'
 measure61=[]
}
let measure61=[]
function tap61(p){
 if(measure61.length===2)distance61()
 if(!measure61.length)guideLayer59.clearLayers()
 measure61.push(p);L.circleMarker(p,{radius:6,color:'#14344f',fillColor:'#ffe91a',fillOpacity:1,interactive:false}).addTo(guideLayer59)
 let m=map.distance(measure61[0],p)
 el('dist61').textContent=measure61.length===1?'Tria el segon punt':(m>=1000?(m/1000).toFixed(2)+' km':Math.round(m)+' m')+' · '+Math.round(angle59(measure61[0],p))+'°'
 if(measure61.length===2)L.polyline(measure61,{color:'#14344f',interactive:false,dashArray:'6 4'}).addTo(guideLayer59)
}
