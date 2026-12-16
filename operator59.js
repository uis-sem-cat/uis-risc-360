let guideLayer59,draft59,pointMode59=false
const kinds59=['Incendi industrial','Incendi forestal','Fuita química','Incendi urbà','Inundació','Altres']
function main59(){
 go(2)
 if(scene.plan==='INUNCAT')flood59()
 else{if([...active55].some(i=>i>=10))preset59(default55);pane(7)}
}
function target59(){
 if(!focusPoint)return say('Situa primer el focus')
 pointMode59=!pointMode59
 el('mapHint').textContent=pointMode59?'Toca el punt de referència de la població. El focus no es mourà.':'Selecció cancel·lada'
 if(pointMode59)el('canvas').scrollIntoView({block:'nearest'})
}
function click59(p){
 if(drawing)return vertex(p)
 if(mode53===7&&pointMode59){
 pointMode59=false;draft59.target=['Punt manual',...p];el('town59').value='';show59();hint();return
 }
 let mode=mode53
 center52(p);pane([5,7,8].includes(mode)?mode:1)
}
function sync59(){
 if(!el('type59'))return
 Object.assign(draft59,{kind:el('type59').value,product:el('prod59').value.trim(),place:el('loc59').value.trim()})
}
function operator59(){
 if(!draft59||draft59.owner!==scene)draft59={owner:scene,kind:scene.kind59||(scene.plan==='INFOCAT'?kinds59[1]:scene.plan==='INUNCAT'?kinds59[4]:kinds59[0]),product:scene.chem||'',place:scene.E||'',target:scene.target59}
 let d=draft59,p=focusPoint,near=p?towns59.map((t,i)=>[i,map.distance(p,t.slice(1))]).sort((a,b)=>a[1]-b[1]).slice(0,8):[]
 let site=plants[selectedPlant]
 if(site&&p?.join()===site.slice(4,6).join()&&!d.place)d.place=site[0]+' · '+site[1]
 if(owner56===scene&&chemical56&&d.fromLibrary!==chemical56){d.product=chemical56;d.fromLibrary=chemical56}
 el('side').innerHTML='<div class=tag>'+esc(scene.plan||'Consulta temporal')+' · Operador</div><h2>Escenari de treball</h2><div class=stack><label>Tipus<select id=type59 onchange="sync59()">'+kinds59.map(t=>'<option '+(d.kind===t?'selected':'')+'>'+t+'</option>').join('')+'</select></label><label>Lloc o referència<input id=loc59 maxlength=220 value="'+esc(d.place)+'" oninput="sync59()"></label><label>Producte o material comunicat<input type=search id=prod59 value="'+esc(d.product)+'" list=options59 placeholder="Nom, ONU o CAS" maxlength=280 oninput="sync59();products59();if(series.length)show59()"></label><datalist id=options59></datalist><div class=row>'+btn('Biblioteca','go(3)')+btn('Indústria','pane(0)')+btn('GPS / Punt','pane(1)')+'</div><div class=context56>'+(p?'Focus · '+p.map(v=>v.toFixed(5)).join(', '):'Toca el mapa per situar el focus.')+'</div></div>'+
 (p?'<label>Població de referència<select id=town59 onchange="chooseTown59(this.value)"><option value="">Selecciona un municipi</option><optgroup label="Punts propers">'+near.map(([i,m])=>'<option value="'+i+'">'+esc(towns59[i][0])+' · '+(m/1000).toFixed(1)+' km</option>').join('')+'</optgroup><optgroup label="Catalunya">'+towns59.map(([name],i)=>'<option value="'+i+'" '+(d.target?.[0]===name?'selected':'')+'>'+esc(name)+'</option>').join('')+'</optgroup></select></label><div class="row actions59">'+btn('Marcar població al mapa','target59()')+btn('Enquadrar','frame59()')+'</div><div id=ref59></div>':'')+
 '<div class="row actions59">'+btn(current()?'Desar escenari':'Crear incident aquí','saveScene59()','primary')+btn('Sectors','sector59()')+btn('Model extern','pane(3)')+btn('Població','pane(4)')+'</div>'+
 (p?'<div class=stack>'+btn('Previsió de vent · 8 h','hours()','dark wide')+'<small>Open-Meteo rep el punt. Cada hora compara el vent al focus amb la direcció del punt municipal. El producte queda registrat i no determina la trajectòria.</small></div><div id=compare59></div><div id=timeline></div><div class="row actions59">'+btn('Meteo i mesura de camp','pane(2)')+'</div>':'')+radarTools()+'<p>La fletxa només indica direcció. L’altura del fum, el relleu i el vent al llarg del recorregut poden canviar la dispersió. No permet determinar arribada, exposició ni absència de risc.</p>'+link('Municipis · Generalitat','https://analisi.transparenciacatalunya.cat/d/9aju-tpwc')
 products59();show59();showRad()
}
function products59(){
 let q=norm(el('prod59').value).replace(/^(onu|cas)\s*/,'')
 el('options59').innerHTML=entries57.filter(x=>x.q.includes(q)).slice(0,40).map(x=>'<option value="'+esc(x.i!=null?chemicals[x.i].join(' · '):x.name+' · FISQ '+x.k)+'"></option>').join('')
}
function chooseTown59(v){draft59.target=v===''?null:towns59[+v];show59()}
function frame59(){
 let t=draft59.target
 if(t)map.fitBounds([focusPoint,t.slice(1)],{padding:[36,36],maxZoom:15})
 else map.setView(focusPoint,13)
}
function angle59([a,b],[y,x]){
 let r=Math.PI/180
 return (Math.atan2(Math.sin((x-b)*r)*Math.cos(y*r),Math.cos(a*r)*Math.sin(y*r)-Math.sin(a*r)*Math.cos(y*r)*Math.cos((x-b)*r))/r+360)%360
}
function relation59(w,b){
 if(!w||!w.speed||b==null)return 'Indeterminat'
 let delta=Math.abs((w.to-b+540)%360-180)
 return delta<=22.5?'Cap al punt':delta>=157.5?'En sentit contrari':'Oblic o lateral'
}
function show59(){
 guideLayer59.clearLayers()
 if(!focusPoint||!el('ref59'))return
 let t=draft59.target,b=null,label=''
 if(t){
 let point=t.slice(1),m=map.distance(focusPoint,point)
 if(m>1)b=angle59(focusPoint,point)
 label=esc(t[0])+' · '+(m/1000).toFixed(2)+' km'+(b==null?' · Mateix punt':' · '+Math.round(b)+'° '+compass(b))
 L.polyline([focusPoint,point],{color:'#653a91',dashArray:'3 7',weight:2,interactive:false}).addTo(guideLayer59)
 L.circleMarker(point,{radius:6,color:'#613792',fillColor:'#fff',fillOpacity:1,interactive:false}).bindTooltip(esc(t[0]),{permanent:true}).addTo(guideLayer59)
 }
 el('ref59').innerHTML='<small>'+(label?label+'<br>Traç discontinu · referència geogràfica, sense valor de trajectòria.':'Tria un punt per comparar el vent.')+'</small>'
 let dest=el('compare59')
 if(!series.length){dest.innerHTML='';return}
 let t0=series[hourIndex][0]*1000,f=scene.model?.focus59?.join()===focusPoint.join()&&scene.model?.product59===draft59.product&&scene.model?.frames.find(z=>z.begin<=t0&&t0<z.end)
 let html='<div class=tag>Vent a '+level+' m · '+time52(t0/1000)+'</div><h3>'+windText56(readWind(series[hourIndex]))+'</h3>'
 if(f&&el('showzones').checked){
 f.zones.forEach(z=>L.polygon(z.rings,{interactive:false,color:'#6542ad',fillOpacity:.12}).addTo(guideLayer59))
 let inside=t&&f.zones.some(z=>within(t[1],t[2],z.rings[0])&&!z.rings.slice(1).some(r=>within(t[1],t[2],r)))
 html+='<div class=note>'+(t?esc(t[0])+(inside?' · Dins del contorn modelitzat':' · Fora del contorn modelitzat')+'<br>':'')+'Model extern · '+esc(scene.model.ref)+'<br>'+date53(f.begin)+' – '+date53(f.end)+'<br>'+popText(census(f.zones))+' dins els contorns. No indica persones exposades. Comprova la correspondència amb l’escenari.</div>'
 }else html+='<small>Sense contorn coincident visible. Afectació desconeguda. A Ploma pots importar una sèrie per al focus i producte desats.</small>'
 html+=series.map((row,i)=>{let w=readWind(row);return btn('<span>'+(i?'+'+i+' h':'H')+' · '+time52(row[0])+'</span><b>'+(w?.speed?'<span class=arrow57 style="transform:rotate('+w.to+'deg)">↑</span> '+compass(w.to):'—')+'</b><span>'+(t?relation59(w,b):fix56(w?.speed,'km/h'))+'</span>','selectHour('+i+')','wind59 '+(i===hourIndex?'dark':''))}).join('')
 dest.innerHTML=html+'<small>Comparació angular a cada hora, sense estimació de distància recorreguda. Cap al punt o contrari dins de ±22,5°. El punt municipal no representa tota la població.</small><div class="row actions59">'+btn('10 m','switchLevel(10)')+btn('80 m','switchLevel(80)')+btn(current()?'Assignar previsió':'Crear i assignar','saveScene59(true)','primary')+'</div>'
}
function saveScene59(withWx=false){
 sync59()
 if(!focusPoint)return say('Situa primer el focus al mapa')
 let d=draft59
 if(withWx&&(!series.length||Math.floor(stamp/3600000)!==Math.floor(Date.now()/3600000)))return say('Actualitza la previsió')
 if(!current()){
 modal.innerHTML='<h2>Pla de referència</h2><label>Registre local<select id=plan59>'+plans.map(([p],i)=>'<option value="'+i+'" '+(i===(d.kind===kinds59[1]?4:d.kind===kinds59[4]?3:0)?'selected':'')+'>'+p+'</option>').join('')+'</select></label><p>Es desaran el punt, l’escenari i la població seleccionada. Les zones i models temporals no es traslladen.</p><div class=row>'+btn('Cancel·lar','modal.close()')+btn('Crear registre','create59('+withWx+')','primary')+'</div>';modal.showModal();return
 }
 let moved=scene.point&&scene.point.join()!==focusPoint.join()
 if(moved&&!confirm('Canviar el focus? Es desvincularan les dades meteorològiques anteriors. Els perímetres i models es mantenen a la seva posició original.'))return
 assign59(scene,withWx)
}
function create59(wx){
 if(wx&&Math.floor(stamp/3600000)!==Math.floor(Date.now()/3600000))return say('Actualitza la previsió')
 let x={plan:plans[+el('plan59').value][0],id:'UIS-'+Date.now().toString(36).toUpperCase(),created:now(),log:[],done:[]}
 modal.close();data.items.unshift(x);data.id=x.id;assign59(x,wx);draft59=null;main59()
}
function assign59(x,wx){
 let d=draft59,p=focusPoint.slice(),site=plants[selectedPlant]
 if(x.point?.join()!==p.join()){delete x.weather;delete x.wx59;delete x.facility}
 if(site?.slice(4,6).join()===p.join())x.facility=selectedPlant
 Object.assign(x,{E:d.place||p.map(v=>v.toFixed(5)).join(', '),kind59:d.kind,T:d.kind,chem:d.product,point:p,target59:d.target||null})
 if(wx){
 x.wx59={rows:series,point:p,stamp,level}
 x.weather={point:p,source:'Open-Meteo · 10 m · '+date53(series[0][0]*1000),at:now(),speed:series[0][1],dir:series[0][2]}
 }
 chemical56=null
 log([x.plan,x.kind59,x.E,p.join(', '),x.chem||'Producte sense identificar',d.target?.join(' · ')||'Sense referència municipal',wx?'Previsió Open-Meteo 8 h · '+date53(stamp):''].join(' | '))
 if(el('scene59'))el('scene59').textContent=x.plan+' · '+x.E
 hint();say('Escenari desat al registre local')
}
function history59(x){
 let w=x.wx59
 if(!w||w.point.join()!==x.point?.join())return ''
 return '\n\nPREVISIÓ ARXIVADA · Open-Meteo · '+date53(w.stamp)+' · '+w.point.join(', ')+'\n'+w.rows.map(a=>date53(a[0]*1000)+' · 10 m '+a[1]+' km/h de '+a[2]+'° · 80 m '+fix56(a[7],'km/h')+' de '+fix56(a[8],'°')+' · '+fix56(a[4],'°C')+' · '+fix56(a[5],'%')+' · '+fix56(a[6],'mm')).join('\n')
}
function clearOld59(p){
 if(scene.point?.join()!==p.join()){delete scene.wx59;delete scene.weather;delete scene.facility}
}
