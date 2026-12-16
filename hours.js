const compass=a=>['N','NE','E','SE','S','SO','O','NO'][Math.round(a/45)%8],time52=t=>new Date(t*1000).toLocaleTimeString('ca-ES',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Madrid',hour12:false})
let series=[],level=10,hourIndex=0,stamp=0
async function hours(){
 gridRequest++;metric56='vent';field53=null;if(!focusPoint)return;let n=++wxSeq;windLayer.clearLayers();series=[];hint();if(mode53===7)show59();el('timeline').textContent='Consultant Open-Meteo…'
 try{let keys='wind_speed_10m,wind_direction_10m,wind_gusts_10m,temperature_2m,relative_humidity_2m,precipitation,wind_speed_80m,wind_direction_80m'
 let r=await fetch('https://api.open-meteo.com/v1/forecast?latitude='+focusPoint[0].toFixed(5)+'&longitude='+focusPoint[1].toFixed(5)+'&hourly='+keys+'&forecast_hours=10&timeformat=unixtime',{signal:AbortSignal.timeout(15000),cache:'no-store'})
 if(!r.ok)throw Error("HTTP "+r.status);let result=await r.json(),u=result.hourly_units,h=result.hourly;if(u.temperature_2m!=='°C'||u.relative_humidity_2m!=='%'||u.wind_speed_10m!=='km/h'||u.wind_speed_80m!=='km/h')throw Error();if(n!==wxSeq)return
 let start=Math.floor(Date.now()/3600000)*3600
 series=h.time.map((t,i)=>[t,...keys.split(',').map(k=>h[k]?.[i])]).filter(v=>v[0]>=start&&v[0]<=start+28800)
 if(series.length!==9||series.some((a,i)=>a[0]!==start+i*3600||!a.slice(0,3).every(Number.isFinite)||a[1]<0||a[2]<0||a[2]>360))throw Error("Horari incompatible: "+series.length+" / 9")
 stamp=Date.now();level=10;hourIndex=0
 render56()
 }catch(e){if(n===wxSeq){series=[];el('timeline').textContent='No hi ha una sèrie vigent completa. Reintenta la consulta o introdueix una mesura de camp.'}}}
function switchLevel(v){level=v;selectHour(hourIndex)}
function readWind(row){let [s,d]=level===10?row.slice(1,3):row.slice(7,9);return Number.isFinite(s)&&s>=0&&Number.isFinite(d)&&d>=0&&d<=360?{speed:s,dir:d,to:(d+180)%360}:null}
setInterval(()=>{if(el('hours')&&Math.floor(Date.now()/3600000)!==Math.floor(stamp/3600000))selectHour(0)},30000)
