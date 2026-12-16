let chemical56=null,owner56=null
function context56(){
 let a=(owner56===scene?chemical56:null)||scene.chem,linked=scene.point&&focusPoint&&scene.point.join()===focusPoint.join(),n=plants[selectedPlant]
 return '<div class="context56"><div class=tag>'+'Consulta del mapa'+'</div>'+(n&&focusPoint&&n.slice(4,6).join()===focusPoint.join()?'<b>'+esc(n[0])+'</b><br>':'')+(a?'<b>Producte consultat · '+esc(a)+'</b><br>':'')+(focusPoint?'<small>'+focusPoint.map(v=>v.toFixed(5)).join(' , ')+' · WGS84</small>':'')+'</div>'}
function route56(){return context56()+(owner56===scene&&chemical56?btn('Tancar consulta química','chemical56=null;pane(2)'):'')+(!focusPoint?'<p>Toca el mapa o selecciona una indústria per situar la consulta.</p><div class=row>'+btn('Indústries','pane(0)')+btn('Coordenades / GPS','pane(1)')+'</div>':'')}
function hoursPanel56(){
 return '<div id=timeline></div><div class=stack>'+btn('Previsió · 8 h','hours()','primary wide')+'<small>Open-Meteo rep les coordenades del punt i, en activar la capa, les de la malla de 44 × 44 km. Dades de model. No determina exposició ni dispersió.</small></div>'}
function render56(){
 el('timeline').innerHTML='<div id=hourread></div><div id=hours></div><div class="row switches56">'+btn('Vent 10 m','switchLevel(10)')+btn('Vent 80 m','switchLevel(80)')+'</div>'+fieldButtons()+'<div id=trends56></div>'+'<p class=muted>H és l’inici de l’hora actual. La precipitació és l’acumulada de l’hora anterior. '+link('Open-Meteo','https://open-meteo.com/en/docs')+'</p>'
 controls56();selectHour(0)}
function fix56(v,unit){return Number.isFinite(v)?v+' '+unit:'—'}
function windText56(w){return !w?'Sense dada':!w.speed?'Calma':w.speed+' km/h · de '+w.dir+'° cap a '+compass(w.to)+' ('+w.to+'°)'}
function selectHour(i){
 if(!el('hours')||!series[i])return
 if(Math.floor(Date.now()/3600000)!==Math.floor(stamp/3600000)){wxSeq++;gridRequest++;windLayer.clearLayers();series=[];field53=null;hint();if(mode53===7)show59();el('timeline').textContent='Canvi d’hora. Actualitza la previsió.';return}
 if(i>0&&(radar56||radStatus)){clearRadar();say('Radar ocult durant la previsió futura.')}
 hourIndex=i;let a=series[i],w=readWind(a);windLayer.clearLayers();let count=field53?drawField(a[0]):0;if(!field53&&w)wind({...w,point:focusPoint})
 let name=metric56==='vent'?'Vent '+level+' m · km/h':metric56==='hr'?'Humitat · %':metric56==='pluja'?'Pluja prevista · mm hora anterior':'Temperatura · °C'
 el('mapHint').innerHTML='<b>Model '+time52(a[0])+(i?' · +'+i+' h':' · H')+' · '+name+'</b>'+(field53?' · '+count+'/25 punts':' · '+windText56(w))
 el('hourread').innerHTML='<div class="read56"><small>Model · '+date53(a[0]*1000)+'</small><div class=stats56>'+[['Temperatura',fix56(a[4],'°C')],['Humitat',fix56(a[5],'%')],['Ratxa 10 m',fix56(a[3],'km/h')],['Precipitació',fix56(a[6],'mm')]].map(v=>'<div><small>'+v[0]+'</small><strong>'+v[1]+'</strong></div>').join('')+'<b>Vent '+level+' m · '+windText56(w)+'</b></div>'
 el('hours').innerHTML=series.map((r,j)=>'<button aria-pressed="'+(j===i)+'" class="'+(j===i?'picked':'')+'" onclick="selectHour('+j+')"><b>'+(j?'+'+j:'H')+'</b><small>'+time52(r[0])+'</small></button>').join('')
 el('trends56').innerHTML=summary53();if(mode53===7)show59()
 document.querySelectorAll('#timeline > .switches56 button').forEach((b,j)=>b.classList.toggle('dark',j===(level===10?0:1)))
}
