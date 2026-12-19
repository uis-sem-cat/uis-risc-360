let radar56=null,radToken=0,frames56=[],radPos=-1,radOpacity=.67,radStatus='',radReady=false
const radarLink='https://www.meteo.cat/observacions/radar/'
function radarTools(){
 return '<section class="rad56"><div class="row spread"><b>Radar de precipitació</b><label class="row"><input type=checkbox id=radCheck onchange="toggleRadar(this.checked)" '+(radar56?'checked':'')+'> Capa</label></div><div id=radDetails></div><div class="row spread"><a target="_blank" rel="noopener" href="'+radarLink+'">Radar oficial · Meteocat ↗</a><a href="https://www.rainviewer.com/" target="_blank" rel="noopener">RainViewer ↗</a></div><small>Radar recent, no previsió. Ús formatiu. La manca d’ecos no garanteix absència de pluja.</small></section>'}
let radOff78=false,radFetch78=null
function radVisible78(){return !!(radar56||radStatus)}
function showRad(){
 let b=el('radar78'),on=radVisible78()
 if(b){
 b.classList.toggle('floodActive71',on)
 b.setAttribute('aria-pressed',String(on))
 b.textContent=!on?'Radar':radar56||radStatus==='Consultant…'?'Radar · Retira':'Radar · Tanca'
 }
 let f=frames56[radPos],label=f?'Radar · '+date53(f.time*1000):''
 if(el('radStamp')){el('radStamp').hidden=!radar56&&!radStatus;el('radStamp').textContent=[label,radStatus].filter(Boolean).join(' · ')}
 if(!el('radDetails'))return
 el('radCheck').checked=!!radar56||radStatus==='Consultant…'
 el('radDetails').innerHTML=(radStatus?'<div role=status class=muted>'+esc(radStatus)+'</div>':'')+(radar56&&f?'<b>'+label+'</b><div class="row spread">'+btn('‹','frameRadar('+Math.max(0,radPos-1)+')')+'<span>'+(radPos+1)+' / '+frames56.length+'</span>'+btn('›','frameRadar('+Math.min(frames56.length-1,radPos+1)+')')+btn('Actualitzar','toggleRadar(true)')+'</div><label>Opacitat<input type=range aria-label="Opacitat del radar" min=10 max=100 value="'+Math.round(radOpacity*100)+'" oninput="radOpacity=this.value/100;radar56?.setOpacity(radOpacity)"></label><small>Imatge regional ampliada a partir del zoom 7. Sense detall de parcel·la.</small>':'')}
function clearRadar(){radToken++;radFetch78?.abort();radFetch78=null;radar56?.remove();radar56=null;radReady=false;radStatus='';frames56=[];radPos=-1;showRad()}
async function toggleRadar(on){
 radOff78=!on;clearRadar();if(!on)return
 if(view!==7&&el('timeline')&&hourIndex>0&&series.length)selectHour(0)
 let controller=new AbortController();radFetch78=controller;let timeout=setTimeout(()=>controller.abort(),16000)
 let n=radToken;radStatus='Consultant…';showRad()
 try{let r=await fetch('https://api.rainviewer.com/public/weather-maps.json',{cache:'no-store',signal:controller.signal})
 if(!r.ok)throw Error()
 let data=await r.json();if(n!==radToken)return
 let nowSec=Date.now()/1000
 frames56=data.radar.past.filter(x=>/^\/v2\/radar\/[\w-]+$/.test(x.path)&&Number.isFinite(x.time)&&x.time<=nowSec+120&&x.time>=nowSec-8500).sort((a,b)=>a.time-b.time)
 if(!frames56.length||nowSec-frames56.at(-1).time>1800)throw Error()
 frameRadar(frames56.length-1)
 }catch{if(n===radToken){clearRadar();radStatus='Sense radar recent. Consulta Meteocat.';showRad()}}finally{clearTimeout(timeout);if(radFetch78===controller)radFetch78=null}}
function frameRadar(i){
 let frame=frames56[i];if(!frame||!map)return
 let n=++radToken;radar56?.remove();radPos=i;radReady=false;radStatus='Carregant imatge…'
 let failed=false
 radar56=L.tileLayer('https://tilecache.rainviewer.com'+frame.path+'/256/{z}/{x}/{y}/2/1_0.png',{maxNativeZoom:7,maxZoom:19,minZoom:0,opacity:radOpacity,pane:'rain56',attribution:'<a href="https://www.rainviewer.com/" target="_blank" rel="noopener">RainViewer</a>',updateWhenIdle:true})
 function state(s){if(n!==radToken)return;radStatus=s;showRad()}
 radar56.on('loading',()=>{failed=false;radReady=false;state('Carregant imatge…')}).on('tileerror',()=>{failed=true;radReady=false;state('Imatge incompleta · revisa Meteocat')}).on('load',()=>{if(n!==radToken)return;radReady=!failed;state(failed?'Imatge incompleta · revisa Meteocat':i===frames56.length-1?'Última imatge rebuda':'Històric')}).addTo(map)
 showRad()
 setTimeout(()=>{if(n===radToken&&!radReady&&!failed)state('Sense confirmació de càrrega')},20000)}
function init56(){
 map.createPane('rain56').style.cssText='z-index:360;pointer-events:none'
 map.on('unload',()=>{radToken++;radFetch78?.abort();radFetch78=null;radar56=null;radReady=false;frames56=[];radStatus='';radPos=-1;series=[];field53=null})
}
setInterval(()=>{if(radar56&&frames56.length&&Date.now()/1000-frames56.at(-1).time>1800){clearRadar();radStatus='Radar caducat. Actualitza a Meteo.';showRad()}},30000)
