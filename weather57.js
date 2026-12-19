
let forecast57=null
const wxKeys57=['wind_speed_10m','wind_direction_10m','wind_gusts_10m','wind_speed_80m','wind_direction_80m','temperature_2m','apparent_temperature','relative_humidity_2m','dew_point_2m','precipitation','precipitation_probability','pressure_msl','cloud_cover','visibility']
function weather57(){
 forecast57=null
 app.innerHTML=title('Catalunya · Hora local','Meteorologia',btn('Mapa i capes','go(2);pane(2)'))+
 '<div class=wx74><section><div id=wxmap74></div><div id=tiles74></div>'+radarTools()+'</section><section><h2>On vols consultar el temps?</h2>'+locate74()+
 '<div class="row extras74">'+btn('GPS','gps57()')+btn('Catalunya','map.fitBounds([[40.47,.15],[42.89,3.35]])')+link('Avisos Meteocat','https://www.meteo.cat/prediccio/general/')+'</div><label>Indústria<select id=site57 onchange="pick57(this.value)"><option value="">Selecciona un establiment</option>'+plants.map(([name,t],i)=>'<option value="'+i+'">'+esc(t+' · '+name)+'</option>').join('')+'</select></label><div class=context56 id=point57>Toca el mapa o tria una ubicació.</div><div id=brief74></div><small>La previsió envia el punt a Open-Meteo. Carreteres i adreces es consulten a l’ICGC. Confirma la ubicació sobre el mapa.</small></section></div><div id=out57 aria-live=polite></div>'
 map=L.map('wxmap74',{minZoom:6,maxZoom:17}).fitBounds([[40.47,.15],[42.89,3.35]])
 L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',{attribution:'Esri · HERE · Garmin · USGS · FAO · NOAA · OpenStreetMap contributors · GIS community'}).on('tileerror',()=>{if(el('tiles74'))el('tiles74').textContent='Esri · mapa incomplet'}).addTo(map)
 init56();toggleRadar(true)
 map.on('click',e=>{let p=[e.latlng.lat,e.latlng.lng];spot74=null;choose74(p,name74(p),map.getZoom())})
 if(focusPoint)set57(focusPoint,name74(focusPoint),10)
}
function set57(p,label,z=10){
 wxSeq++;geo++;forecast57=null;focusPoint=p;spot74={p,label};lastView61=[p,13]
 el('brief74').innerHTML='';el('point57').textContent=label;el('site57').value=''
 pin?.remove();pin=L.marker(p).addTo(map).bindPopup(esc(label));map.setView(p,z)
 load57()
}
function pick57(v){if(v==='')return;selectedPlant=+v;set57(plants[v].slice(4,6),plants[v][0]);el('site57').value=v}
function gps57(){
 if(!navigator.geolocation)return say('GPS no disponible')
 let n=++geo;say('Buscant posició…')
 navigator.geolocation.getCurrentPosition(r=>{if(geo===n&&view===7)choose74([r.coords.latitude,r.coords.longitude],'GPS ±'+Math.round(r.coords.accuracy)+' m',12)},()=>{if(geo===n)say('Sense GPS. Tria un municipi o un PK.')},{timeout:12000,enableHighAccuracy:true})
}
function point57(){return focusPoint}
function brief74(h,span,wind,fmt){
 const next=k=>h[k].slice(1,span+1),peak=next('wind_gusts_10m'),rain=next('precipitation'),risk=next('precipitation_probability')
 const at=(a,u)=>{if(!a.every(Number.isFinite))return '—';let m=Math.max(...a);return fmt(m,u)+(m?' · '+date53(h.time[a.indexOf(m)+1]*1000):'')}
 el('brief74').innerHTML='<div class=tag>Model · properes '+span+' h</div><div class=summary74><div>Vent 10 m<b>'+wind(0,0)+'</b></div><div>Temperatura · HR<b>'+fmt(h.temperature_2m[0],' °C')+' · '+fmt(h.relative_humidity_2m[0],' %')+'</b></div><div>Ratxa màxima<b>'+at(peak,' km/h')+'</b></div><div>Pluja prevista<b>'+(rain.every(Number.isFinite)?fmt(rain.reduce((a,b)=>a+b,0),' mm'):'—')+'</b></div></div><p>Probabilitat horària màxima de pluja · '+at(risk,' %')+'</p><div class=row>'+btn('Vent i capes','go(2);pane(2);hours()','dark')+btn('Vent i població','go(2);pane(7)')+'</div><small>La fletxa indica cap on bufa el vent. No equival a dispersió del fum.</small>'
}
setInterval(()=>{if(view===7&&!document.hidden&&radar56&&radPos===frames56.length-1)toggleRadar(true)},300000)

async function load57(){
 let p=point57();if(!p)return
 el('brief74').innerHTML='';let n=++wxSeq,host=el('out57');forecast57=null;host.innerHTML=panel('Consultant Open-Meteo…')
 try{
 let r=await fetch('https://api.open-meteo.com/v1/forecast?latitude='+p[0]+'&longitude='+p[1]+'&hourly='+wxKeys57.join(',')+'&forecast_hours=73&timeformat=unixtime',{cache:'no-store',signal:AbortSignal.timeout(18000)})
 if(!r.ok)throw Error()
 let {hourly:h,latitude,longitude}=await r.json()
 if(n!==wxSeq)return
 let stamp=Date.now()
 if(h.time.length!==73||!h.time.every((t,i)=>Number.isFinite(t)&&t===h.time[0]+3600*i)||stamp<h.time[0]*1000||stamp>=h.time[1]*1000||!wxKeys57.every(k=>h[k]?.length===73))throw Error()
 forecast57={p,h,stamp,latitude,longitude}
 render57(8)
 }catch{if(n===wxSeq)host.innerHTML=panel('<h2>Previsió no disponible</h2><p>Connexió fallida, dades incompletes o hora no vigent. Comprova la xarxa i el rellotge.</p>'+btn('Reintenta','load57()')+link('Meteocat','https://www.meteo.cat/'))}
}
function render57(span){
 if(!forecast57||view!==7)return
 let {p,h,stamp,latitude,longitude}=forecast57
 if(Date.now()>=h.time[1]*1000){el('brief74').innerHTML='';el('out57').innerHTML=panel('Ha canviat l’hora del model. '+btn('Actualitza','load57()'));return}
 let val=(j,i)=>h[wxKeys57[j]][i],fmt=(x,u='')=>Number.isFinite(x)?Number(x.toFixed(1)).toLocaleString('ca-ES')+u:'—',f=(j,i,u)=>fmt(val(j,i),u)
 function wind(j,i){
 let d=val(j+1,i),s=val(j,i)
 if(!Number.isFinite(s))return '—'
 if(!s)return 'Calma'
 return fmt(s,' km/h')+(Number.isFinite(d)?' · de '+compass(d)+' '+fmt(d,'°')+' <b class=arrow57 style="transform:rotate('+(d+180)+'deg)">↑</b>':'')
 }
 let max=(j)=>{let a=h[wxKeys57[j]].slice(0,span+1);return a.every(Number.isFinite)?Math.max(...a):null}
 brief74(h,span,wind,fmt)
 let lines=Array.from({length:span+1},(_,i)=>'<tr><td>'+date53(h.time[i]*1000)+'</td><td>'+wind(0,i)+'</td><td>'+f(2,i)+'</td><td>'+wind(3,i)+'</td>'+[5,6,7,8,9,10,11,12].map(j=>'<td>'+f(j,i)+'</td>').join('')+'<td>'+fmt(Number.isFinite(val(13,i))?val(13,i)/1000:null)+'</td></tr>').join('')
 el('out57').innerHTML=panel('<div class=tag>Open-Meteo · Consultat '+date53(stamp)+'</div><h2>Hora base · '+date53(h.time[0]*1000)+'</h2><p>'+esc(name74(p))+'</p><div class=stats57>'+[['Vent a 10 m',wind(0,0)],['Ratxa',f(2,0,' km/h')],['Temperatura',f(5,0,' °C')],['Humitat',f(7,0,' %')],['Vent a 80 m',wind(3,0)],['Pluja',f(9,0,' mm')],['Pressió a nivell del mar',f(11,0,' hPa')],['Visibilitat',f(13,0,' m')]].map(([k,v])=>'<div>'+k+'<strong>'+v+'</strong></div>').join('')+'</div><div class=row>'+[8,24,48,72].map(t=>btn('+'+t+' h','render57('+t+')',span===t?'dark':'')).join('')+btn('Actualitza','load57()')+link('Variables','https://open-meteo.com/en/docs')+'</div><p>Fins a +'+span+' h · Ratxa màxima '+fmt(max(2),' km/h')+' · Vent màxim a 10 m '+fmt(max(0),' km/h')+'</p><div class="overflow57 wx57"><table class=t57><thead><tr>'+['Hora local','Vent 10 m','Ratxa km/h','Vent 80 m','°C','Sensació °C','HR %','Rosada °C','Pluja mm','Prob. %','hPa','Núvol %','Visib. km'].map(t=>'<th>'+t+'</th>').join('')+'</tr></thead><tbody>'+lines+'</tbody></table></div><small>Desplaça la taula per veure totes les variables. Precipitació acumulada l’hora anterior. — dada absent.</small>')
}
setInterval(()=>{if(view===7&&forecast57&&Date.now()>=forecast57.h.time[1]*1000){render57(8);forecast57=null}},30000)
