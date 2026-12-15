function fieldButtons(){return '<div id=area53>'+btn('Vent de l’entorn · 25 punts','loadField()','dark wide')+'<small>Envia a Open-Meteo una malla d’uns 44 × 44 km centrada al punt. No determina l’abast d’un núvol.</small></div>'}
async function loadField(){
 let box=el('area53'),n=++wxSeq,pts=[]
 if(!box||!series.length)return
 box.innerHTML='<small>Consultant el vent de l’entorn…</small>'
 for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++)pts.push([focusPoint[0]+y*.1,focusPoint[1]+x*.1/Math.cos(focusPoint[0]*Math.PI/180)])
 try{let values=i=>pts.map(p=>p[i].toFixed(4)).join(',')
 let r=await fetch('https://api.open-meteo.com/v1/forecast?latitude='+values(0)+'&longitude='+values(1)+'&hourly=wind_speed_10m,wind_direction_10m,wind_speed_80m,wind_direction_80m&forecast_hours=10&timeformat=unixtime',{signal:AbortSignal.timeout(20000),cache:'no-store'})
 if(!r.ok)throw Error()
 let rows=await r.json();if(!box.isConnected||n!==wxSeq)return
 if(!Array.isArray(rows)||rows.length!==25||rows.some((a,i)=>!a.hourly||a.hourly_units?.wind_speed_10m!=='km/h'||a.hourly_units?.wind_speed_80m!=='km/h'||!Number.isFinite(a.latitude)||!Number.isFinite(a.longitude)||map.distance([a.latitude,a.longitude],pts[i])>30000))throw Error()
 field53=rows.map((r,i)=>({point:pts[i],h:r.hourly}))
 box.innerHTML='<div class=row>'+btn('Enquadrar','fit53()')+btn('Només focus','resetField()')+'</div><small>Fletxes cap on bufa · km/h. Punts de consulta d’un model, no estacions. Una cel·la pot cobrir més d’un punt.</small>'
 fit53();selectHour(hourIndex)
 }catch{if(box.isConnected&&n===wxSeq){box.innerHTML='<p>Sense dades de l’entorn. Es manté la consulta del focus.</p>'+btn('Reintentar','loadField()')}}}
function resetField(){field53=null;el('area53').outerHTML=fieldButtons();map.setView(focusPoint,13);selectHour(hourIndex)}
function fit53(){if(field53)map.fitBounds(field53.map(o=>o.point),{padding:[36,36]})}
function drawField(t){
 let count=0
 for(let {h,point} of field53){
 let i=h.time.indexOf(t),s=h['wind_speed_'+level+'m']?.[i],d=h['wind_direction_'+level+'m']?.[i]
 if(i<0||!Number.isFinite(s)||s<0||!Number.isFinite(d)||d<0||d>360)continue
 count++
 let b=(d+180)%360
 L.marker(point,{interactive:false,zIndexOffset:2000,icon:L.divIcon({className:'wind53',iconSize:[46,42],iconAnchor:[23,21],html:'<strong style="transform:rotate('+b+'deg)">'+(s?'↑':'·')+'</strong><span>'+s.toFixed(1)+'</span>'})}).addTo(windLayer)}
 return count}
function summary53(){
 let prev,changes=[],available=0
 for(let r of series){let w=readWind(r);if(!w||!w.speed){prev=null;continue}available++
 let c=compass(w.to);if(c!==prev)changes.push(time52(r[0])+' → '+c);prev=c}
 return '<div class=trend53><b>Direcció al focus · '+level+' m</b><br>'+(changes.join(' &nbsp;·&nbsp; ')||'Sense direcció disponible')+'<br><small>'+available+' de 9 hores amb direcció · canvis de sector</small></div>'}
