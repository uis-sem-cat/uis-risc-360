const forest60={
 risk:'https://agricultura.gencat.cat/ca/ambits/medi-natural/incendis-forestals/perill-incendi-diari-informe-setmanal/mapa-perill-incendi/',
 alfa:'https://interior.gencat.cat/ca/arees_dactuacio/agents-rurals/pla-alfa/',
 alfaMap:'https://experience.arcgis.com/experience/2cf7ebbe492f401db826cb21eae9bfae',
 fires:'https://experience.arcgis.com/experience/f6172fd2d6974bc0a8c51e3a6bc2a735',
 bombers:'https://interior.gencat.cat/ca/serveis/informacio-geografica/visors-i-aplicacions/actuacions-de-bombers/',
 air:'https://mediambient.gencat.cat/ca/05_ambits_dactuacio/atmosfera/qualitat_de_laire/vols-saber-que-respires/visor-de-dades/',
 roads:'https://mct.gencat.cat/',maps:'https://gencat.cat/medinatural/incendis/mapes/'
}
let day60=0,mode60=1
function fireStatus60(){
 let dest=el('fireState60')
 if(!dest)return
 let valid=rows59&&navigator.onLine&&Date.now()-stamp59<600000
 let list=valid?rows59.filter(r=>norm(r.plaacronim)==='infocat'):[]
 dest.innerHTML=(list.length?list.map(r=>'<div class=item><span class="severity59 s'+severity59(r)+'">INFOCAT · '+esc(r.plafase)+'</span><p>'+esc(r.fasedatahora)+' · '+esc(r.descripcio)+'</p></div>').join(''):'<b>'+(valid?'INFOCAT · Sense fase publicada':'INFOCAT · Consulta no disponible')+'</b>')+'<br><small>CECAT · '+(valid?'Consulta '+time52(stamp59/1000):'Comprova la font')+' · Pot haver-hi serveis locals.</small>'
}
function openFire60(){
 if(drawing)return say('Acaba el dibuix')
 if(!map)go(2)
 pane(9)
 if(innerWidth<=900)el('dock').scrollIntoView({block:'nearest'})
}
function fire60(){
 el('side').innerHTML='<div class=tag>INFOCAT · Incendis forestals</div><h2>Situació forestal</h2><div id=fireState60 class=context56></div><div class="row actions59">'+btn('Actualitza','check59();maps60()')+link('Pla INFOCAT',source('INFOCAT'))+'</div><a class="btn primary wide" target="_blank" rel="noopener noreferrer" href="'+forest60.fires+'">Mapa d’incendis en curs · Bombers ↗</a><p class=muted>Serveis de vegetació forestal, agrícola i urbana. La mida indica recursos assignats, no superfície cremada. Confirma fase i perímetre amb comandament.</p><div id=map60></div><h3>Treball sobre el mapa</h3>'+context56()+
 '<div class="grid60">'+btn('Vent i fum · 8 h','pane(7)','dark')+btn('Meteo i capes','weatherMap59()')+btn('Dibuixar sector','sector59()')+btn('Residents','pane(4)')+btn('Municipi / PK','pane(1)')+'</div><p><small>El vent orienta la consulta. Per valorar la dispersió importa els contorns externs a Zones. Els residents estimats no indiquen exposició.</small></p>'+radarTools()+
 '<h3>Coordinació sanitària</h3><div class=stack>'+btn('Consulta forestal','go(3,3);filter60(1)')+btn('METHANE','methane61()')+link('Estat de la xarxa viària',forest60.roads)+link('Qualitat de l’aire · estacions',forest60.air)+link('Portal de Bombers',forest60.bombers)+'</div>'
 fireStatus60();maps60();showRad()
}
function maps60(){
 let root=el('map60');if(!root)return
 let alfa=mode60===1,day=day60?'demà':'avui',key=day60?'dema':'avui',url=alfa?'https://www.gencat.cat/medinatural/incendis/mapes/pla_alfa'+(day60?'2':'')+'.gif':forest60.maps+'mapweb'+(day60?'2':'')+'_muni.gif'
 let title=alfa?'Pla Alfa · Agents Rurals':'Perill municipal · Agricultura'
 let sourceURL=alfa?forest60.alfa:forest60.risk
 let h=root.closest('.atlas84')?.querySelector('h1');if(h)h.textContent=(alfa?'Pla Alfa':'Perill municipal d’incendi forestal')+' · '+day
 let date=new Intl.DateTimeFormat('ca-ES',{timeZone:'Europe/Madrid',dateStyle:'short'}).format(new Date())
 root.innerHTML='<div class=grid60>'+['Pla Alfa','Perill municipal'].map((s,i)=>btn(s,'mode60='+(1-i)+';maps60()',mode60===1-i?'dark':'')).join('')+['Avui','Demà'].map((s,i)=>btn(s,'day60='+i+';maps60()',day60===i?'primary':'')).join('')+'</div><h3>'+title+'</h3><small>Consulta del '+date+' · Selecció per '+day+'. Verifica la data impresa i la llegenda. Si encara no està publicat, el nivell és desconegut.</small><a class=preview60 target="_blank" rel="noopener noreferrer" href="'+url+'"><img alt="'+title+' · '+day+'" referrerpolicy=no-referrer onerror="this.replaceWith(document.createTextNode(&quot;Imatge no disponible. Obre la font oficial.&quot;))" src="'+url+'?uis='+Math.floor(Date.now()/300000)+'"></a><div class=row>'+link('Amplia',url)+link('Font oficial',sourceURL)+'</div><p>'+(alfa?'Agents Rurals · Nivells 0–4. Revisa els municipis de nivell 3 i 4 i els accessos restringits. El nivell no equival a la fase INFOCAT.':'El mapa municipal indica el perill previst. Consulta Bombers per localitzar serveis en curs.')+'</p><div class=row>'+(alfa?link('Visor Pla Alfa',forest60.alfaMap)+[3,4].map(n=>link('Nivell '+n+' · PDF',forest60.maps+'plaalfa'+n+(day60?'_dema':'')+'.pdf')).join(''):link('Mapa interactiu',forest60.maps+'mapa_interactiu_'+key+'.html')+link('Cerca municipi',forest60.maps+'taula_muni_perill_'+key+'.html'))+'</div>'
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&el('map60'))maps60()})
