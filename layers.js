const riskCatalog55=[
 ['SEVESO · superior','Fàbriques i establiments',null,'sup'],
 ['SEVESO · inferior','Fàbriques i establiments',null,'inf'],
 ['Centrals nuclears','Ascó i Vandellòs · dos emplaçaments',null,'nuc'],
 ['PENTA · planificació','Zones del pla nuclear','nuclear','zones_nuclear'],
 ['RADCAT · IRA','Instal·lacions radioactives autoritzades','radiologic','ira'],
 ['RADCAT · IVR','Instal·lacions de vigilància radiològica','radiologic','ivr'],
 ['TRANSCAT · carretera','Nivell de perill per tram viari','transport_MMPP','Transcat_carretera_perill_trams'],
 ['TRANSCAT · ferrocarril','Nivell de perill per tram ferroviari','transport_MMPP','Transcat_ferroc_perill_trams'],
 ['Recintes industrials','Perímetres publicats · amplia el mapa','quimic','perimetre_de_les_instalacions'],
 ['Zones químiques · ZI / ZA','Intervenció i alerta màximes de planificació','quimic','zi_za_maximes']]
const nuclear55=[['Ascó',41.202979,.568303],['Vandellòs',40.954828,.870563]]
const viewer55='https://pcivil.icgc.cat/pcivil/v2/index.html',mapService55='https://pcivil.icgc.cat/ogc/geoservei?map=/opt/idec/dades/pcivil/risc_'
const default55=[0,1,2],active55=new Set(default55),images55=new Map(),states55=new Map()
let alpha55=.8,nuclearGroup55,delay55,info55
const svg55='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="2"/><path d="M2 12a10 10 0 0 1 5-8.66l3.1 5.37A3.8 3.8 0 0 0 8.2 12zm20 0a10 10 0 0 0-5-8.66l-3.1 5.37A3.8 3.8 0 0 1 15.8 12zM7 20.66a10 10 0 0 0 10 0l-3.1-5.37a3.8 3.8 0 0 1-3.8 0z"/></svg>'
const small55=i=>'<span class="risk55 r'+i+'">'+(i===2?svg55:icon('factory'))+'</span>'
function factory55(){
 plantLayer.clearLayers()
 let clusters=[]
 plants.forEach(([n,m,c,t,a,b],i)=>{
 let k=t==='SUPERIOR'?0:1;if(!active55.has(k))return
 let p=map.latLngToLayerPoint([a,b]),g=clusters.find(o=>o.p.distanceTo(p)<36)
 if(!g){g={p,anchor:[a,b],list:[],k};clusters.push(g)}g.list.push(i)})
 clusters.forEach(({anchor,list,k})=>{
 let i=list[0],n=list.length,many=n>1,label=many?n+' establiments SEVESO':plants[i][0]+' · '+plants[i][3]
 let html=many?'<span class="risk55 cluster55">'+icon('factory')+'<b>'+n+'</b></span>':small55(k)
 let pin55=L.marker(anchor,{title:label,alt:label,icon:L.divIcon({className:'riskMarker55',html,iconSize:[32,32]})}).bindTooltip(esc(label)).on('click',()=>{
 if(drawing){say('Oculta les capes de punts per dibuixar a sota.');return}
 if(markMode67&&addMarker67(anchor))return
 if(!many)return facility(i)
 if(map.getZoom()<16)map.fitBounds(list.map(j=>plants[j].slice(4,6)),{padding:[50,50],maxZoom:17})
 pane(0);el('findPlant').value='';el('plantList').innerHTML=list.map(j=>btn('<span>'+esc(plants[j][0])+'<small>'+esc(plants[j][1])+' · '+plants[j][3]+'</small></span>›','facility('+j+')','plant')).join('');el('digits').textContent=n+' al grup';el('findPlant').placeholder='Torna a cercar a tot el catàleg'
 }).addTo(plantLayer);pin55.getElement()?.setAttribute('aria-label',label)
 })
}
function showNuclear55(i){
 if(drawing)return
 if(markMode67&&addMarker67(nuclear55[i].slice(1)))return
 if(view===8){let [name,a,b]=nuclear55[i];choosePoint67([a,b]);map.setView([a,b],11);showNuclear69(i);return}
 let [name,a,b]=nuclear55[i];center52([a,b]);map.setView([a,b],11);pane(6)
 el('side').innerHTML=btn('‹ Totes les capes','pane(6)')+'<h2 style="margin-top:15px">Central nuclear · '+name+'</h2><p>Emplaçament de referència del Mapa de Protecció Civil. El símbol agrupa el complex, sense distingir reactors o estat de servei.</p><div class=note>PENTA · Planificació exterior nuclear. La delimitació publicada no representa contaminació mesurada ni ordres de protecció vigents.</div><div class=stack>'+btn('Mostrar zones PENTA','toggle55(3,true);pane(6)','dark')+btn('Meteo · 8 h','pane(2);hours()')+btn('Consulta SVA radiològica','go(5);clinical(2)')+link('Protecció Civil',viewer55)+link('Estat de les centrals · CSN','https://www.csn.es/estados-operativos-de-centrales-nucleares')+'</div>'
}
function boot55(){
 clearTimeout(delay55);images55.clear();states55.clear()
 map.createPane('riskWms55');map.getPane('riskWms55').style.cssText='z-index:340;pointer-events:none'
 nuclearGroup55=L.layerGroup()
 nuclear55.forEach(([name,a,b],i)=>{
 let label='Central nuclear · '+name
 let mk=L.marker([a,b],{title:label,alt:label,zIndexOffset:300,icon:L.divIcon({html:small55(2),className:'riskMarker55',iconSize:[32,32]})}).bindTooltip(label).on('click',()=>showNuclear55(i)).addTo(nuclearGroup55)
 mk.on('add',()=>mk.getElement()?.setAttribute('aria-label',label))})
 if(active55.has(2))nuclearGroup55.addTo(map)
 info55=L.control({position:'topright'})
 info55.onAdd=()=>{let b=L.DomUtil.create('button','layersBtn55');b.id='btn55';b.type='button';b.onclick=()=>{pane(6);if(innerWidth<=900)el('dock').scrollIntoView({block:'nearest'})};L.DomEvent.disableClickPropagation(b);return b}
 info55.addTo(map)
 factory55();map.on('zoomend',factory55)
 map.on('moveend resize',refresh55)
 map.on('unload',()=>{clearTimeout(delay55);images55.clear()})
 refresh55()
}
function wmsUrl55(i){
 let [,,g,l]=riskCatalog55[i],s=map.getSize(),factor=Math.min(1.4,1800/Math.max(s.x,s.y)),bounds=map.getBounds()
 let a=L.CRS.EPSG3857.project(bounds.getSouthWest()),b=L.CRS.EPSG3857.project(bounds.getNorthEast())
 let url=wms59(g)+'&SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&LAYERS='+l+'&STYLES=&SRS=EPSG:3857&BBOX='+[a.x,a.y,b.x,b.y].map(Math.round).join(',')+'&WIDTH='+Math.round(s.x*factor)+'&HEIGHT='+Math.round(s.y*factor)+'&FORMAT=image/png&TRANSPARENT=TRUE'
 return {url,bounds}
}
function load55(i){
 if(view===8&&!incidentMapVisible70())return;
 if(!active55.has(i)||i<3||!map||!el('btn55'))return
 let {url,bounds}=wmsUrl55(i),old=images55.get(i)
 if(old?.url===url&&states55.get(i)!=='error')return
 old?.remove()
 let image=L.imageOverlay(url,bounds,{pane:'riskWms55',opacity:alpha55,zIndex:({3:1,9:2,8:3,6:4,7:5,4:6,5:7})[i]??(i+10),interactive:false})
 image.url=url;images55.set(i,image);states55.set(i,'loading');update55()
 function finish(s){if(images55.get(i)!==image)return;states55.set(i,s);update55()}
 image.on('load',()=>finish('ok')).on('error',()=>finish('error')).addTo(map)
 setTimeout(()=>{if(states55.get(i)==='loading')finish('error')},23000)
}
function refresh55(){
 clearTimeout(delay55);if(view===8&&!incidentMapVisible70())return
 active55.forEach(i=>{if(i>2&&images55.get(i)?.url!==wmsUrl55(i).url)states55.set(i,'loading')})
 update55();delay55=setTimeout(()=>active55.forEach(load55),270)
}
function update55(){
 if(!el('btn55'))return
 let errors=0,loads=0
 riskCatalog55.forEach((v,i)=>{
 let on=active55.has(i),s=states55.get(i)
 if(on&&s==='error')errors++;if(on&&s==='loading')loads++
 let label=el('state55_'+i);if(label){label.textContent=!on?'':i<3?'Local':s==='ok'?'Mapa rebut':s==='error'?'Error · reintenta':'Carregant…';label.classList.toggle('bad55',s==='error')}
 })
 el('btn55').innerHTML='<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" aria-hidden="true"><path d="M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/></svg>Capes · '+active55.size+(errors?' · ⚠ '+errors:loads?' …':'')
 el('btn55').classList.toggle('fault55',!!errors)
 el('plants').checked=active55.has(0)&&active55.has(1);el('plants').indeterminate=active55.has(0)!==active55.has(1)
 el('riskStatus55').textContent=errors?errors+' capes sense resposta':loads?'Actualitzant…':[...active55].some(i=>i>2)?'Cartografia WMS':''
 updateFloodButtons59();if(view===8)updateRiskStates69()
}
function toggle55(i,v){
 if(v)active55.add(i);else active55.delete(i)
 if(i<2)factory55()
 else if(i===2){if(v)nuclearGroup55.addTo(map);else nuclearGroup55.remove()}
 else if(v)load55(i)
 else{images55.get(i)?.remove();images55.delete(i);states55.delete(i)}
 if(el('layer55_'+i))el('layer55_'+i).checked=v
 if(el('lg55_'+i))el('lg55_'+i).hidden=!v
 update55()
}
function choose55(ids){riskCatalog55.forEach((_,i)=>toggle55(i,ids.includes(i)));pane(6)}
function riskPanel55(){
 let heads={0:'Indústria química',2:'Nuclear',4:'Radiològic',6:'Mercaderies perilloses',8:'Planificació química',10:'INUNCAT · DGPC / IGN / SNCZI'}
 el('side').innerHTML='<h2>Capes de risc</h2>'+btn('Meteo · Vent, temperatura, humitat i radar','pane(2)','dark wide')+'<div class="row switches55">'+floodButton59()+btn('Inicial','choose55([0,1,2])')+btn('Transport','choose55([6,7])')+btn('Radiològic','choose55([2,3,4,5])')+btn('Netejar','choose55([])')+'</div><small>Les capes del servei públic envien l’enquadrament del mapa als serveis DGPC, ICGC, IGN o SNCZI. Els símbols locals funcionen sense consultar el servei.</small>'+
 riskCatalog55.map(([title,desc,group,layer],i)=>{
 let v=active55.has(i),legend=i<3?'':'<div class=lg55 id=lg55_'+i+(v?'':' hidden')+'><img loading=lazy alt="Llegenda de '+title+'" src="'+wms59(group)+'&version=1.3.0&service=WMS&request=GetLegendGraphic&sld_version=1.1.0&layer='+layer+'&format=image/png&STYLE=default" onerror="this.replaceWith(document.createTextNode(\'Llegenda no disponible\'))"></div>'
 return (heads[i]?'<div class=tag>'+heads[i]+'</div>':'')+'<label class=line55><input type=checkbox id=layer55_'+i+' '+(v?'checked':'')+' onchange="toggle55('+i+',this.checked)">'+(i<3?small55(i):'')+'<span><b>'+title+'</b><small>'+desc+'</small><small class=status55 id=state55_'+i+'></small></span></label>'+legend+(i===2?'<div class=row>'+btn('Ascó','toggle55(2,true);showNuclear55(0)')+btn('Vandellòs','toggle55(2,true);showNuclear55(1)')+'</div>':'')
 }).join('')+'<label>Opacitat de les capes en línia<input type=range min=20 max=100 value="'+alpha55*100+'" oninput="alpha55=this.value/100;images55.forEach(x=>x.setOpacity(alpha55))"></label><div class=note>Cartografia de planificació. No indica càrregues en trànsit, lectures actuals ni perímetres de l’incident. Una capa buida o sense resposta no exclou el risc.</div><div class=stack>'+btn('Reintentar capes','refresh55()')+link('Visor oficial · DGPC / ICGC',viewer55)+link('Atributs i llegenda · PDF','https://pcivil.icgc.cat/pcivil/v2/resources/pdf/Riscos_tecnologics-atributs_i_descripcio.pdf')+link('Catàleg SEVESO',catalog)+'</div>'
 update55()
}
