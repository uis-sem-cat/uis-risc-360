
let forecast57=null
const wxKeys57=['wind_speed_10m','wind_direction_10m','wind_gusts_10m','wind_speed_80m','wind_direction_80m','temperature_2m','apparent_temperature','relative_humidity_2m','dew_point_2m','precipitation','precipitation_probability','pressure_msl','cloud_cover','visibility']
function weather57(){
 let p=(scene===(current()||scratch)&&focusPoint)||current()?.point
 app.innerHTML=title('Catalunya · Hora local','Meteorologia',btn('Mapa i capes','go(2);pane(2)'))+panel('<div class="fields"><div><label>Punt de consulta<select id=site57 onchange="pick57(this.value)"><option value="">Coordenades o GPS</option>'+plants.map(([name,t],i)=>'<option value="'+i+'">'+esc(t+' · '+name)+'</option>').join('')+'</select></label><div class=fields>'+['Latitud','Longitud'].map((l,i)=>'<label>'+l+'<input id=wcoord'+i+' inputmode=decimal oninput="clear57()" placeholder="'+['41.15','1.10'][i]+'"></label>').join('')+'</div><div class=row>'+btn('GPS','gps57()')+(current()?.point?btn('Punt de l’incident','set57(current().point)'):'')+btn('Consultar 72 h','load57()','primary')+'</div><small id=point57></small><p>En consultar envies només les coordenades a Open-Meteo. Model horari, sense mesures locals de l’equip.</p></div><div><h2>Radar i avisos</h2><div class=row>'+btn('Radar al punt','map57(true)','dark')+btn('Vent, temperatura i humitat','map57(false)')+link('Radar Meteocat',radarLink)+link('Previsió i avisos Meteocat','https://www.meteo.cat/prediccio/general/')+'</div><p>El radar mostra precipitació recent. Les capes del model i la previsió horària tenen hores de validesa pròpies. Contrasta-les amb l’estació de camp.</p><div class=note>El vent s’indica per la seva procedència. Les fletxes apunten cap on bufa. El vent per si sol no determina el recorregut d’un núvol tòxic.</div></div></div>')+'<div id=out57 aria-live=polite></div>'
 if(p)set57(p,'Punt del mapa')
}
function clear57(){wxSeq++;geo++;forecast57=null;el('out57').innerHTML='';el('site57').value='';el('point57').textContent=''}
function set57(p,label='Coordenades seleccionades'){
 clear57();p.forEach((v,i)=>el('wcoord'+i).value=v.toFixed(5));el('point57').textContent=label
}
function pick57(v){if(v===''){clear57();return}set57(plants[v].slice(4,6),plants[v][0]);el('site57').value=v}
function gps57(){
 if(!navigator.geolocation)return say('GPS no disponible')
 clear57();let n=geo;el('point57').textContent='Buscant posició…'
 navigator.geolocation.getCurrentPosition(r=>{if(geo===n)set57([r.coords.latitude,r.coords.longitude],'GPS ±'+Math.round(r.coords.accuracy)+' m')},()=>{if(geo===n)el('point57').textContent='Sense GPS. Introdueix coordenades.'},{timeout:12000,enableHighAccuracy:true})
}
function point57(){
 let a=[0,1].map(i=>el('wcoord'+i).value.trim().replace(',','.'))
 if(a.some(x=>!/^[-+]?\d+(\.\d+)?$/.test(x))||Math.abs(+a[0])>85||Math.abs(+a[1])>180){say('Indica coordenades vàlides');return}
 return a.map(Number)
}
function map57(radar){
 let p=point57();if(!p)return
 go(2);center52(p);map.setZoom(11);pane(2)
 if(radar){el('radCheck').checked=true;toggleRadar(true)}else hours()
}
async function load57(){
 let p=point57();if(!p)return
 let n=++wxSeq,host=el('out57');forecast57=null;host.innerHTML=panel('Consultant Open-Meteo…')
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
 if(Date.now()>=h.time[1]*1000){el('out57').innerHTML=panel('Ha canviat l’hora del model. '+btn('Actualitza','load57()'));return}
 let val=(j,i)=>h[wxKeys57[j]][i],fmt=(x,u='')=>Number.isFinite(x)?Number(x.toFixed(1)).toLocaleString('ca-ES')+u:'—',f=(j,i,u)=>fmt(val(j,i),u)
 function wind(j,i){
 let d=val(j+1,i),s=val(j,i)
 if(!Number.isFinite(s))return '—'
 if(!s)return 'Calma'
 return fmt(s,' km/h')+(Number.isFinite(d)?' · de '+compass(d)+' '+fmt(d,'°')+' <b class=arrow57 style="transform:rotate('+(d+180)+'deg)">↑</b>':'')
 }
 let max=(j)=>{let a=h[wxKeys57[j]].slice(0,span+1);return a.every(Number.isFinite)?Math.max(...a):null}
 let lines=Array.from({length:span+1},(_,i)=>'<tr><td>'+date53(h.time[i]*1000)+'</td><td>'+wind(0,i)+'</td><td>'+f(2,i)+'</td><td>'+wind(3,i)+'</td>'+[5,6,7,8,9,10,11,12].map(j=>'<td>'+f(j,i)+'</td>').join('')+'<td>'+fmt(Number.isFinite(val(13,i))?val(13,i)/1000:null)+'</td></tr>').join('')
 el('out57').innerHTML=panel('<div class=tag>Open-Meteo · Consultat '+date53(stamp)+'</div><h2>Hora base · '+date53(h.time[0]*1000)+'</h2><p>Punt '+p.join(', ')+' · Cel·la del model '+latitude.toFixed(3)+', '+longitude.toFixed(3)+'</p><div class=stats57>'+[['Vent a 10 m',wind(0,0)],['Ratxa',f(2,0,' km/h')],['Temperatura',f(5,0,' °C')],['Humitat',f(7,0,' %')],['Vent a 80 m',wind(3,0)],['Pluja',f(9,0,' mm')],['Pressió a nivell del mar',f(11,0,' hPa')],['Visibilitat',f(13,0,' m')]].map(([k,v])=>'<div>'+k+'<strong>'+v+'</strong></div>').join('')+'</div><div class=row>'+[8,24,48,72].map(t=>btn('+'+t+' h','render57('+t+')',span===t?'dark':'')).join('')+btn('Actualitza','load57()')+link('Variables','https://open-meteo.com/en/docs')+'</div><p>Fins a +'+span+' h · Ratxa màxima '+fmt(max(2),' km/h')+' · Vent màxim a 10 m '+fmt(max(0),' km/h')+'</p><div class="overflow57 wx57"><table class=t57><thead><tr>'+['Hora local','Vent 10 m','Ratxa km/h','Vent 80 m','°C','Sensació °C','HR %','Rosada °C','Pluja mm','Prob. %','hPa','Núvol %','Visib. km'].map(t=>'<th>'+t+'</th>').join('')+'</tr></thead><tbody>'+lines+'</tbody></table></div><small>Desplaça la taula per veure totes les variables. Precipitació acumulada l’hora anterior. — dada absent.</small>')
}
setInterval(()=>{if(view===7&&forecast57&&Date.now()>=forecast57.h.time[1]*1000){render57(8);forecast57=null}},30000)

