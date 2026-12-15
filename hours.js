const compass=a=>['N','NE','E','SE','S','SO','O','NO'][Math.round(a/45)%8],time52=t=>new Date(t*1000).toLocaleTimeString('ca-ES',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Madrid',hour12:false})
let series=[],level=10,hourIndex=0,stamp=0
function hourBox(){return '<div class=note><b>Incendi industrial · 8 h</b><br>Confirma el producte i la FDS. Pastilles de piscina no equival a clor gasós. El fum calent pot ascendir i trobar vents diferents.</div>'+btn('Previsió del vent · 8 h','hours()','primary wide')+'<div id=timeline></div>'}
async function hours(){
 field53=null;if(!focusPoint)return;let n=++wxSeq;windLayer.clearLayers();series=[];hint();el('timeline').textContent='Consultant Open-Meteo…'
 try{let keys='wind_speed_10m,wind_direction_10m,wind_gusts_10m,temperature_2m,relative_humidity_2m,precipitation,wind_speed_80m,wind_direction_80m'
 let r=await fetch('https://api.open-meteo.com/v1/forecast?latitude='+focusPoint[0].toFixed(5)+'&longitude='+focusPoint[1].toFixed(5)+'&hourly='+keys+'&forecast_hours=10&timeformat=unixtime',{signal:AbortSignal.timeout(15000),cache:'no-store'})
 if(!r.ok)throw Error("HTTP "+r.status);let h=(await r.json()).hourly;if(n!==wxSeq)return
 let start=Math.floor(Date.now()/3600000)*3600
 series=h.time.map((t,i)=>[t,...keys.split(',').map(k=>h[k]?.[i])]).filter(v=>v[0]>=start&&v[0]<=start+28800)
 if(series.length!==9||series.some((a,i)=>a[0]!==start+i*3600||!a.slice(0,3).every(Number.isFinite)||a[1]<0||a[2]<0||a[2]>360))throw Error("Horari incompatible: "+series.length+" / 9")
 stamp=Date.now();level=10;hourIndex=0
 el('timeline').innerHTML='<p class=muted>Open-Meteo · hora de Barcelona · cel·la de model, no estació local<br>Consulta '+now()+'</p><div class=row>'+btn('10 m','switchLevel(10)','badge')+btn('80 m','switchLevel(80)','badge')+'</div>'+fieldButtons()+'<div id=hourread></div><div id=hours></div><div class=note>H és l’inici de l’hora actual. Les fletxes indiquen el vent local. No és una trajectòria acumulada ni una zona d’exposició. Contrasta amb mesures i observació del fum.</div>'+ (current()?btn('Registrar previsió','saveSeries()'):'')+link('Open-Meteo','https://open-meteo.com/en/docs')
 selectHour(0)
 }catch(e){if(n===wxSeq){series=[];el('timeline').textContent='No hi ha una sèrie vigent completa. Reintenta la consulta o introdueix una mesura de camp.'}}}
function switchLevel(v){level=v;selectHour(hourIndex)}
function readWind(row){let [s,d]=level===10?row.slice(1,3):row.slice(7,9);return Number.isFinite(s)&&s>=0&&Number.isFinite(d)&&d>=0&&d<=360?{speed:s,dir:d,to:(d+180)%360}:null}
function selectHour(i){
 if(!series.length||!el('hours'))return
 if(Math.floor(Date.now()/3600000)!==Math.floor(stamp/3600000)){wxSeq++;windLayer.clearLayers();hint();el('timeline').textContent='Canvi d’hora. Actualitza la previsió.';return}
 hourIndex=i;let a=series[i],w=readWind(a);windLayer.clearLayers();let count=field53?drawField(a[0]):0;if(!field53&&w)wind({...w,point:focusPoint})
 let text=time52(a[0])+' · '+level+' m · '+(!w?'Sense dada':!w.speed?'Calma':w.speed+' km/h cap a '+compass(w.to)+' ('+w.to+'°)')
 el('mapHint').innerHTML='<b>Vent '+text+'</b> · Sense abast calculat'+(field53?' · '+count+'/25 punts':'')
 el('hourread').innerHTML=summary53()+'<h3 style="margin-top:10px">'+text+'</h3><small>Ratxa 10 m '+(a[3]??'—')+' km/h · '+(a[4]??'—')+' °C · HR '+(a[5]??'—')+'% · '+(a[6]??'—')+' mm</small>'
 el('hours').innerHTML=series.map((r,j)=>{let b=readWind(r);return btn('<small>'+(j?'+'+j:'H')+'</small><b>'+time52(r[0])+'</b>'+(b?'<span class=vec style="transform:rotate('+b.to+'deg)">'+(b.speed?'↑':'·')+'</span><b>'+(b.speed?compass(b.to):'—')+'</b><span>'+b.speed+' km/h</span>':'Sense dada'),'selectHour('+j+')',i===j?'picked':'')}).join('')}
function saveSeries(){if(Math.floor(Date.now()/3600000)!==Math.floor(stamp/3600000))return say('Actualitza la previsió');record('Model Open-Meteo · '+focusPoint.join(', ')+' · vent a '+level+' m · hora local · sense dispersió calculada\n'+series.map(r=>{let b=readWind(r);return time52(r[0])+' '+(b?b.speed+' km/h'+(b.speed?' cap a '+b.to+'°':''):'sense dada')}).join(' / '));say('Previsió registrada')}
setInterval(()=>{if(el('hours')&&Math.floor(Date.now()/3600000)!==Math.floor(stamp/3600000))selectHour(0)},30000)
