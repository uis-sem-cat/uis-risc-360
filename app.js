const el=id=>document.getElementById(id),app=el('app'),modal=el('modal'),esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;"),norm=v=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim(),icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>',btn=(t,f,c='')=>'<button class="'+c+'" onclick="'+f+'">'+t+'</button>',link=(t,u)=>'<a class="btn" target="_blank" rel="noopener noreferrer" href="'+esc(u)+'">'+t+' ↗</a>',panel=s=>'<section class=panel>'+s+'</section>',title=(k,t,b='')=>'<div class=heading><div><div class=tag>'+k+'</div><h1>'+esc(t)+'</h1></div>'+b+'</div>',now=()=>new Date().toLocaleString('ca-ES',{timeZone:'Europe/Madrid'})
let view=2,tab=0,map,pin,timer,geo=0,lastView61
function say(s){clearTimeout(timer);el('toast').textContent=s;el('toast').hidden=false;timer=setTimeout(()=>el('toast').hidden=true,3600)}
function clock(){el('clock').textContent=new Date().toLocaleTimeString('ca-ES',{timeZone:'Europe/Madrid',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});el('network').textContent=navigator.onLine?'● En línia':'○ Sense xarxa'}clock();setInterval(clock,5000);ononline=onoffline=clock
const colors=[['#fff2d6','#93600a'],['#e1f1ff','#1763a0'],['#ffe8df','#b74419'],['#efe9ff','#6645aa'],['#daf4ef','#067468']]

function go(i=2,j=0){
 if(i===8&&view===8&&map){incidentHome70();return}
 if(drawing&&!confirm('Descartar el perímetre inacabat?'))return
 exit84();if(view===8&&!switching75)store75();
 close76();drawing=false;wxSeq++;geo++;cancelMarker72(false)
 if(map){if(view===8)incidentCamera69=[map.getCenter(),map.getZoom()];else lastView61=[map.getCenter(),map.getZoom()];map.remove();map=null;pin=null}
 if(view===8&&i!==8){leaveIncident69();if(modal.open)modal.close()}
 if(view!==8&&i===8)enterIncident69()
 view=i;tab=j
 el('nav').innerHTML=[[2,'map','Mapa'],[8,'shield','Gestió de l’incident'],[9,'cross','Risc biològic'],[0,'shield','Plans'],[1,'list','Zones'],[7,'wind','Meteo'],[3,'chem','Biblioteca'],[5,'cross','SVA'],[6,'wave','Detectors'],[4,'tools','Fonts']].map(([n,k,t])=>btn(icon(k)+t,'go('+n+')',((n===i||i===10&&n===0)?'on ':'')+((n===8||n===9)?'navIncident69':''))).join('')
 if(i===1||i===2||i===8){spatial();if(i===1)pane(3)}
 else if(i===3||i===4)library60(i===4?3:j)
 else if(i===10)drawPlan84(j)
 else if(i===9)bioHome81()
 else if(i===5)clinical(j)
 else if(i===6)detectors57(j)
 else if(i===7)weather57()
 else home()
 window.scrollTo(0,0)
}
function home(){app.innerHTML=title('Protecció Civil · Catalunya','Plans d’emergència','<input class=search id=q placeholder="Cerca un pla o un risc…" aria-label="Cerca un pla o un risc">')+'<div class=cards id=cards></div><p style="margin-top:20px" class=muted>Toca un pla per obrir el mapa. Consulta la fase a «Fitxa i estat».</p><div class=row>'+link('Catàleg oficial',root+'plans-proteccio-civil/plans-especials/')+link('Estat publicat · CECAT','https://analisi.transparenciacatalunya.cat/d/wj9c-j6vf')+'</div>'
el('q').oninput=()=>{el('cards').innerHTML=plans.map(([p,t,k,c],i)=>norm(p+' '+t).includes(norm(el('q').value))?btn('<span class=symbol style="--bg:'+colors[c][0]+';--ink:'+colors[c][1]+'">'+icon(k)+'</span><span><strong>'+p+'</strong><small>'+t+'</small></span>','start('+i+')','plan'):'').join('')||'Cap coincidència'};el('q').oninput();guardHome59()}

function planCard84(i){
 let [p,t]=plans[i]
 // Fitxa accessible des del mapa
 let live=navigator.onLine&&rows59&&Date.now()-stamp59<600000
 let r=live?rows59.filter(v=>norm(v.plaacronim)===norm(p)):[]
 modal.innerHTML=title('Protecció Civil',p,btn('Tancar','modal.close()'))+'<h2>'+esc(t)+'</h2>'+(r.length?r.map(v=>'<div class=item><span class="severity59 s'+severity59(v)+'">'+esc(v.plafase)+'</span><p>'+esc(v.fasedatahora)+' · '+esc(v.descripcio)+'</p></div>').join(''):'<p class=note>'+(live?'Sense fase publicada amb aquest nom. Pot haver-hi serveis locals.':'Estat desconegut. Comprova la font oficial.')+'</p>')+'<h3>Informació clau per contrastar</h3><ul>'+plans[i].slice(4).map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul><div class="row actions59">'+btn('Mapa operatiu · '+p,'modal.close();planMap61('+i+')','primary')+btn('Meteo','modal.close();go(7)')+btn('Zonificació','modal.close();go(1)')+link('Pla oficial',source(p))+link('Estat · CECAT',cecat59)+'</div>'
 modal.showModal()
}
function planMap61(i){
 go(2)
 if(i===3){preset59([]);return flood59(true)}
 if(i===4){preset59([]);openFire60();return}
 if(i===5)return choose55([2,3,4,5])
 if(i===2)return choose55([6,7])
 if(i<=1){if(i===1)map.fitBounds([[41.01,.99],[41.31,1.43]]);return choose55([0,1,8,9])}
 preset59([]);pane([9,10,11].includes(i)?2:1)
}
function methane61(){
 modal.innerHTML=title('Consulta ràpida','METHANE',btn('Tancar','modal.close()'))+Object.entries(prompts).map(([k,t])=>'<div class=item><b>'+k+'</b> · '+esc(t)+'</div>').join('')
 modal.showModal()
}
