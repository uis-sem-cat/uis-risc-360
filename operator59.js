let guideLayer59,draft59,pointMode59=false
function target59(){
 if(!focusPoint)return say('Situa primer el focus')
 pointMode59=!pointMode59
 el('mapHint').textContent=pointMode59?'Toca el punt de referència de la població. El focus no es mourà.':'Selecció cancel·lada'
 if(pointMode59)el('canvas').scrollIntoView({block:'nearest'})
}
function click59(p){
 if(drawing)return vertex(p)
 if(mode53===5)return tap61(p)
 if(mode53===7&&pointMode59){
 pointMode59=false;draft59.target=['Punt manual',...p];el('town59').value='';show59();hint();return
 }
 let mode=mode53
 center52(p);pane([2,7,8,9,10].includes(mode)?mode:1)
}

function operator59(){
 let p=focusPoint,d=(draft59??={})
 d.product=chemical56||''
 let near=p?towns59.map((t,i)=>[i,map.distance(p,t.slice(1))]).sort((a,b)=>a[1]-b[1]).slice(0,8):[]
 el('side').innerHTML='<h2>Vent i població</h2>'+context56()+'<div class="row actions59">'+btn('Química','go(3,1)')+btn('Indústries','pane(0)')+btn('GPS / Punt','pane(1)')+(chemical56?btn('Tancar producte','chemical56=null;pane(7)'):'')+'</div>'+
 (!p?'<p class=note>Toca el mapa o tria una indústria per consultar les properes 8 hores.</p>':'')+
 (p?'<label>Població de referència<select id=town59 onchange="chooseTown59(this.value)"><option value="">Selecciona un municipi</option><optgroup label="Punts propers">'+near.map(([i,m])=>'<option value="'+i+'">'+esc(towns59[i][0])+' · '+(m/1000).toFixed(1)+' km</option>').join('')+'</optgroup><optgroup label="Catalunya">'+towns59.map(([name],i)=>'<option value="'+i+'" '+(d.target?.[0]===name?'selected':'')+'>'+esc(name)+'</option>').join('')+'</optgroup></select></label><div class="row actions59">'+btn('Marcar població al mapa','target59()')+btn('Enquadrar','frame59()')+'</div><div id=ref59></div>':'')+
 '<div class="row actions59">'+btn('Sectors','sector59()')+btn('Model extern','pane(3)')+btn('Població','pane(4)')+'</div>'+
 (p?'<div class=stack>'+btn('Previsió de vent · 8 h','hours()','dark wide')+'<small>Open-Meteo rep el punt. Cada hora compara el vent al focus amb la direcció del punt municipal. La consulta del producte és independent del càlcul del vent.</small></div><div id=compare59></div><div id=timeline></div><div class="row actions59">'+btn('Meteo i radar','pane(2)')+'</div>':'')+radarTools()+'<p>La fletxa només indica direcció. L’altura del fum, el relleu i el vent al llarg del recorregut poden canviar la dispersió. No permet determinar arribada, exposició ni absència de risc.</p>'+link('Municipis · Generalitat','https://analisi.transparenciacatalunya.cat/d/9aju-tpwc')
 show59();showRad()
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
 }else html+='<small>Sense contorn coincident visible. Afectació desconeguda. A Zones pots visualitzar una sèrie externa per al punt i producte seleccionats.</small>'
 html+=series.map((row,i)=>{let w=readWind(row);return btn('<span>'+(i?'+'+i+' h':'H')+' · '+time52(row[0])+'</span><b>'+(w?.speed?'<span class=arrow57 style="transform:rotate('+w.to+'deg)">↑</span> '+compass(w.to):'—')+'</b><span>'+(t?relation59(w,b):fix56(w?.speed,'km/h'))+'</span>','selectHour('+i+')','wind59 '+(i===hourIndex?'dark':''))}).join('')
 dest.innerHTML=html+'<small>Comparació angular a cada hora, sense estimació de distància recorreguda. Cap al punt o contrari dins de ±22,5°. El punt municipal no representa tota la població.</small><div class="row actions59">'+btn('10 m','switchLevel(10)')+btn('80 m','switchLevel(80)')+'</div>'
}
