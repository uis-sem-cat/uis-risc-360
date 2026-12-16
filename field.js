let metric56='vent',gridRequest=0
const keys56='wind_speed_10m,wind_direction_10m,wind_gusts_10m,temperature_2m,relative_humidity_2m,precipitation,wind_speed_80m,wind_direction_80m'
function fieldButtons(){return '<div id=area53></div>'}
function controls56(){
 if(!el('area53'))return
 el('area53').innerHTML='<div class="row switches56">'+[['vent','Vent'],['temp','Temperatura'],['hr','Humitat'],['pluja','Pluja']].map(([key,title])=>btn(title,"metricChange56(&quot;"+key+"&quot;)",metric56===key?'dark':'')).join('')+'</div><div class="row spread">'+(field53?btn('Enquadrar','fit53()')+btn('Només punt','resetField()'):btn('Capa de 25 punts','loadField()','wide'))+'</div><small>Model a 2 m per a temperatura i humitat. Les fletxes indiquen cap on bufa el vent. Les cel·les poden coincidir.</small>'}
function metricChange56(v){metric56=v;if(!field53&&v!=='vent'){loadField();return}controls56();selectHour(hourIndex)}
async function loadField(){
 let box=el('area53'),n=++gridRequest,pts=[]
 if(!box||!series.length)return
 box.innerHTML='<small>Consultant els 25 punts…</small>'
 for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++)pts.push([focusPoint[0]+y*.1,focusPoint[1]+x*.1/Math.cos(focusPoint[0]*Math.PI/180)])
 try{let values=i=>pts.map(p=>p[i].toFixed(4)).join(',')
 let r=await fetch('https://api.open-meteo.com/v1/forecast?latitude='+values(0)+'&longitude='+values(1)+'&hourly='+keys56+'&forecast_hours=10&timeformat=unixtime',{signal:AbortSignal.timeout(20000),cache:'no-store'})
 if(!r.ok)throw Error()
 let rows=await r.json();if(!box.isConnected||n!==gridRequest)return
 if(!Array.isArray(rows)||rows.length!==25||rows.some((a,i)=>!a.hourly||a.hourly_units?.wind_speed_10m!=='km/h'||a.hourly_units?.temperature_2m!=='°C'||a.hourly_units?.relative_humidity_2m!=='%'||!Number.isFinite(a.latitude)||!Number.isFinite(a.longitude)||map.distance([a.latitude,a.longitude],pts[i])>30000))throw Error()
 field53=rows.map((r,i)=>({point:pts[i],h:r.hourly}));controls56();fit53();selectHour(hourIndex)
 }catch{if(box.isConnected&&n===gridRequest){metric56='vent';controls56();box.insertAdjacentHTML('beforeend','<p>Sense dades de l’entorn. Es manté la consulta del punt.</p>');selectHour(hourIndex)}}}
function resetField(){field53=null;metric56='vent';controls56();map.setView(focusPoint,13);selectHour(hourIndex)}
function fit53(){if(field53)map.fitBounds(field53.map(o=>o.point),{padding:[28,28]})}
function drawField(t){
 let count=0
 for(let {h,point} of field53){
 let i=h.time.indexOf(t),s=h['wind_speed_'+level+'m']?.[i],d=h['wind_direction_'+level+'m']?.[i],a=h.temperature_2m?.[i],b=h.relative_humidity_2m?.[i]
 if(i<0)continue
 let html,css='wind53'
 if(metric56==='vent'){
 if(!Number.isFinite(s)||s<0||!Number.isFinite(d)||d<0||d>360)continue
 html='<strong style="transform:rotate('+((d+180)%360)+'deg)">'+(s?'↑':'·')+'</strong><span>'+s.toFixed(1)+'</span>'
 }else{
 let temp=metric56==='temp',rain=metric56==='pluja',value=temp?a:rain?h.precipitation?.[i]:b
 if(!Number.isFinite(value)||(!temp&&(value<0||(!rain&&value>100))))continue
 css+=' dot56 '+(temp?'temp56':rain?'rain59':'rh56')
 html='<b>'+value.toFixed(temp||rain?1:0)+(temp?'°C':rain?' mm':'%')+'</b>'}
 count++
 L.marker(point,{interactive:false,keyboard:false,zIndexOffset:2000,icon:L.divIcon({className:css,iconSize:metric56==='vent'?[42,42]:[48,30],html})}).addTo(windLayer)}
 return count}
function summary53(){
 let prev,changes=[]
 for(let r of series){let w=readWind(r);if(!w||!w.speed){prev=null;continue}let c=compass(w.to);if(c!==prev)changes.push(time52(r[0])+' → '+c);prev=c}
 return '<div class=trend53><b>Canvis de direcció · '+level+' m</b><br>'+(changes.join(' &nbsp;·&nbsp; ')||'Sense direcció disponible')+'</div>'}
