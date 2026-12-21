const key75='uis:incidents:75', fields75=['M · Incident major','E · Localització exacta','T · Tipus','H · Riscos','A · Accés','N · Afectats','E · Recursos']
let switching75=false,cases75=[],active75='',last75='',issue75='',timer75,raw75=null,blocked75=false,small75=true
function read75(){
 try{
 raw75=localStorage.getItem(key75)
 let s=JSON.parse(raw75||'{"cases":[]}')
 if(!Array.isArray(s.cases)||!s.cases.every(c=>c.id&&Array.isArray(c.markers)&&Array.isArray(c.zones)&&c.methane))throw Error()
 cases75=s.cases
 let a=cases75.find(x=>x.id===s.active)
 if(a)apply75(a)
 small75=localStorage.getItem('uis:marques')!=='gran'
 }catch{blocked75=true;issue75='No es pot llegir la memòria local. Exporta abans de sortir.'}
}
function state75(){
 let p=draft67.point
 return {point:p,product:draft67.product,notes:draft67.notes,markers:draft67.markers,methane:draft67.methane,title:draft67.title||'',zones:incidentScene69.zones,spot:p&&same67(incSpot74?.p,p)?incSpot74:null,location:p?loc67:null,layers:[...(view===8?active55:incidentLayers69)],alpha:view===8?alpha55:incidentAlpha69,forest:forestOn67}
}
function apply75(x){
 x=JSON.parse(JSON.stringify(x))
 active75=x.id||''
 draft67={point:x.point||null,product:x.product||null,notes:x.notes||'',markers:x.markers||[],methane:x.methane||{},title:x.title||''}
 incidentScene69.zones=x.zones||[];incidentScene69.model=null
 incSpot74=x.spot||null;loc67=x.location||null;met67=null;metBusy67=false;metError69=''
 incidentLayers69=new Set(x.layers||[0,1,2]);incidentAlpha69=x.alpha??.8;forestOn67=!!x.forest
 incidentCamera69=null;zoneCount61=Math.max(zoneCount61,...incidentScene69.zones.map(z=>Number(z.name?.match(/\d+$/)?.[0])||0))
 last75=JSON.stringify(state75())
}
function persist75(cases,id){
 if(blocked75)return false
 try{
 if(localStorage.getItem(key75)!==raw75){blocked75=true;issue75='Hi ha canvis en una altra pestanya. Exporta i torna a obrir.';return false}
 let raw=JSON.stringify({active:id,cases})
 localStorage.setItem(key75,raw);raw75=raw;cases75=cases;active75=id;issue75='';status88();return true
 }catch{issue75='No s’ha desat. Revisa l’espai del dispositiu o exporta.';return false}
}
function status75(msg){
 let h=el('save75');if(!h)return
 let x=cases75.find(c=>c.id===active75)
 h.classList.toggle('bad75',!!issue75)
 h.textContent=issue75||msg||(x?'Desat al dispositiu · '+date67(x.date):'Desament automàtic · En aquest dispositiu')
}
function store75(force=false){
 clearTimeout(timer75)
 if(view!==8)return true
 let s=state75(),key=JSON.stringify(s)
 if(!active75&&!s.point&&!s.product&&!s.notes&&!s.title&&!s.zones.length&&!s.markers.length&&!Object.values(s.methane).some(Boolean)&&!s.forest&&s.layers.join()==='0,1,2'){status75();return true}
 if(!force&&key===last75&&!issue75){status75();return true}
 let id=active75||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,9)
 let x={...JSON.parse(key),id,date:Date.now(),forecast:met67&&same67(met67.point,s.point)?JSON.parse(JSON.stringify(met67)):cases75.find(c=>c.id===id&&same67(c.forecast?.point,s.point))?.forecast||null}
 let ok=persist75([x,...cases75.filter(c=>c.id!==id)],id)
 if(ok)last75=key
 status75();return ok
}
function schedule75(){
 if(view!==8)return
 clearTimeout(timer75);status75('Desant…');timer75=setTimeout(()=>store75(),300)
}
function save66(){if(store75(true))say(active75?'Incident desat':'Encara no hi ha dades')}
function show66(){openIncident70('summary')}
function switch75(index){
 if(drawing)return say('Acaba el perímetre abans de canviar')
 let target=index<0?null:cases75[index]
 if(!target&&!confirm('Obrir un incident en blanc? L’actual quedarà a l’historial del dispositiu.'))return
 if(!store75()||!persist75(target?[target,...cases75.filter(x=>x.id!==target.id)]:cases75,target?.id||'')){status75();return}
 seq67++;controller67?.abort();switching75=true;go(3);switching75=false;apply75(target||{});go(8)
 if(target)openIncident70('summary')
}
function reset67(){switch75(-1)}
function remove75(i){
 let x=cases75[i];if(!x||x.id===active75||!confirm('Eliminar definitivament aquesta còpia local? '+name75(x)))return
 if(persist75(cases75.filter(t=>t.id!==x.id),active75))summary75()
 status75()
}
function name75(x){return x.title||x.spot?.label||x.location?.label||x.product?.name||x.methane?.[2]||'Incident sense títol'}
function filter75(q){document.querySelectorAll('#saved75 article').forEach(e=>e.hidden=!norm(e.textContent).includes(norm(q)))}
function legacy75(){
 return history66.length?'<details><summary>Resums anteriors a la V75 · '+history66.length+'</summary>'+history66.map((r,i)=>'<div class=item><b>'+esc(r.date)+'</b><p>'+esc(r.product?.name||r.location?.label||'')+'</p><p>'+esc(r.notes)+'</p>'+btn('JSON','export66('+i+')')+'</div>').join('')+'</details>':''
}
function fit75(){
 openIncident70('zones')
 let ps=[draft67.point,...draft67.markers.map(m=>m.point),...incidentScene69.zones.flatMap(z=>z.rings[0])].filter(Boolean)
 if(ps.length){el('showzones').checked=true;paint();map.invalidateSize();map.fitBounds(ps,{maxZoom:17,padding:[50,55]})}
}
function summary75(){
 let h=el('summary75');if(!h)return
 let x=state75(),a=cases75.find(c=>c.id===active75),m=met67||a?.forecast
 if(!same67(m?.point,x.point))m=null
 let location=x.point?(x.spot?.label||x.location?.label||name74(x.point,true)):'Sense focus'
 let info=(title,text,action)=>'<div class=block75><div class="row spread"><h3>'+title+'</h3>'+btn('Obre ›','openIncident70(&quot;'+action+'&quot;)')+'</div>'+text+'</div>'
 let products=x.product?'<strong>'+esc(x.product.name)+'</strong><p>ONU '+esc(x.product.onu||'—')+' · CAS '+esc(x.product.cas||'—')+'</p>':'Sense producte'
 let zones=x.zones.map((z,i)=>btn(esc(z.name),'openIncident70(&quot;zones&quot;);zoomZone('+i+')')).join('')
 let res=x.markers.map((r,i)=>btn(esc(r.role),'openIncident70(&quot;zones&quot;);locateResource72('+i+')')).join('')
 let msgs=fields75.map((t,i)=>'<div class=msg75><b>'+t+'</b><span>'+esc(x.methane[i]||'—')+'</span></div>').join('')
 let weather=m?'<b>Model · '+date67(m.current.time*1000)+'</b><p>'+fmt67(m.current.temperature_2m,'°C')+' · HR '+fmt67(m.current.relative_humidity_2m,'%')+' · Vent de '+windLabel67(m.current.wind_direction_10m)+' · '+fmt67(m.current.wind_speed_10m,'km/h')+'</p>':'Consulta el model al punt seleccionat.'
 h.innerHTML='<section class=hero75><div class=tag>Incident actual · '+(issue75?'Revisa el desament':a?'Desat '+date67(a.date):'En curs')+'</div><h2>'+esc(name75(x))+'</h2><p>'+esc(location)+' · '+x.zones.length+(x.zones.length===1?' zona':' zones')+' · '+x.markers.length+(x.markers.length===1?' recurs':' recursos')+'</p><div class=row>'+btn('Comparteix o finalitza','finish87()','dark')+btn('Veure desplegament','fit75()','primary')+btn('Desa ara','save66();summary75()')+btn('Informe','report67()')+btn('Exporta JSON','download67(JSON.stringify(currentReport67(),null,2),&quot;incident.json&quot;,&quot;application/json&quot;)')+'</div></section><div class=grid75>'+
 info('Localització','<strong>'+esc(location)+'</strong><p>'+esc(x.location?.label||'')+'</p>'+(x.point?x.point.map(v=>v.toFixed(5)).join(', '):''),'location')+
 info('Producte',products,'chemical')+
 info('Meteorologia','<small>Instantània de consulta · Revisa les dades actuals</small><p>'+weather+'</p>','meteo')+
 info('Zones i recursos','<div class=row>'+(zones+res||'Sense elements')+'</div>'+(x.zones.length?'<p>'+esc(popText(census(x.zones)))+' · Estimació residencial</p>':''),'zones')+
 info('METHANE',msgs,'methane')+info('Notes','<div class=txt75>'+esc(x.notes||'Sense anotacions')+'</div>','report')+
 '</div><section class=block75><h2>Incidents desats · '+cases75.length+'</h2><input aria-label="Cerca incidents" type=search placeholder="Municipi, producte, data o nota…" oninput="filter75(this.value)"><div id=saved75>'+cases75.map((r,i)=>'<article><small>'+date67(r.date)+(r.id===active75?' · ACTUAL':'')+'</small><h3>'+esc(name75(r))+'</h3><p>'+esc([r.spot?.label||r.location?.label,r.product?.name,r.notes].filter(Boolean).join(' · '))+'</p><div class=row>'+(r.id===active75?'':btn('Reprèn','switch75('+i+')','dark'))+btn('JSON','download67(JSON.stringify(cases75['+i+'],null,2),&quot;incident.json&quot;,&quot;application/json&quot;)')+(r.id===active75?'':btn('Elimina','remove75('+i+')'))+'</div></article>').join('')+'</div>'+legacy75()+'</section>'
}
function timeNote75(){let n=el('notes66');n.value+=(n.value?'\n':'')+new Date().toLocaleTimeString('ca-ES',{timeZone:'Europe/Madrid',hour:'2-digit',minute:'2-digit'})+' · ';draft67.notes=n.value;n.focus();schedule75()}
function size75(){small75=!small75;try{localStorage.setItem('uis:marques',small75?'petit':'gran')}catch{}drawMarkers67();el('resize75').textContent=small75?'Amplia les icones':'Redueix les icones'}
document.addEventListener('input',e=>{if(e.target.matches('#notes66,#title75,[id^=methane69_]'))schedule75()})
document.addEventListener('change',()=>{if(view===8)store75()})
window.addEventListener('pagehide',()=>store75())
document.addEventListener('visibilitychange',()=>{if(document.hidden)store75()})
read75()

