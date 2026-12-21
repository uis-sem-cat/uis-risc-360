Object.assign(icons,{
 search88:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
 zone88:'M5 5l12-2 4 14-14 4z M11 11l4 4m0-4-4 4',
 book88:'M4 3h4v18H4z M10 3h4v18h-4z M16 5l4-1 3 16-4 1z',
 more88:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 pin88:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 msg88:'M3 4h18v13H9l-6 4z M7 9h10M7 13h6'
})
const navItems88=[[2,'map','Mapa'],[8,'shield','Incident'],[0,'list','Plans'],[7,'wind','Meteo'],[3,'book88','Biblioteca'],[1,'zone88','Zones'],[9,'cross','Risc biològic'],[6,'wave','Detectors'],[5,'cross','SVA'],[4,'tools','Fonts']]
function nav88(i){
 const current=i===10?0:i
 el('nav').innerHTML=navItems88.map(([n,k,t],j)=>'<button type="button" class="'+(j>=5?'secondary88 ':'')+(current===n?'on':'')+'" '+(current===n?'aria-current="page" ':'')+(n===8?'aria-label="Gestió de l’incident" ':'')+'onclick="go('+n+')">'+icon(k)+'<span>'+t+'</span></button>').join('')+
 btn(icon('more88')+'<span>Més</span>','find88(false)','more88 '+(navItems88.slice(5).some(a=>a[0]===current)?'on':''))
 status88()
}
function status88(){
 const b=el('current88')
 b.hidden=!active75
 b.innerHTML=icon('shield')+'<span>Incident en curs</span>'
}
function jump88(id){
 if(drawing){say('Acaba o cancel·la el perímetre abans de canviar.');return}
 if(view!==8)go(8)
 if(view===8)openIncident70(id)
}
function find88(focus=true){
 const d=el('finder88'),q=el('query88'),results=el('results88')
 const links=[
 ['Intervenció',[
 ['Localització i mapa','pin88',()=>jump88('location'),'gps municipi carrer km pk focus'],
 ['Zones i recursos','zone88',()=>jump88('zones'),'zonificació k3 desplegament'],
 ['METHANE','msg88',()=>jump88('methane'),'comunicació'],
 ['Resum i desats','list',()=>jump88('summary'),'compartir finalitzar correu whatsapp'],
 ['Producte químic','chem',()=>jump88('chemical'),'ONU CAS EPI'],
 ['Capacitats UIS','truck',()=>ops86(0),'vehicles material'],
 ['Accidents biològics','cross',()=>ops86(1),'protecció'],
 ['Notes i informe','book88',()=>jump88('report'),'informe']
 ]],
 ['Consulta',[
 ...navItems88.slice(5).map(([v,k,t])=>[t,k,()=>go(v),v===9?'infeccios transport biocapsula':v===6?'multiRAE miniRAE PID':'']),
 ['Procediments UIS','list',()=>go(3,2),'biblioteca guies'],
 ['Vídeos EPI','shield',()=>go(3,5),'vestit desvestit'],
 ['Normativa','book88',()=>ops86(2),'historial BOE'],
 ...navItems88.slice(0,5).map(([v,k,t])=>[t,k,()=>go(v),v===7?'radar pluja vent meteorologia':''])
 ]],
 ['Mapes de risc',plans.map(([p,t],i)=>[p,'map',()=>start(i),t+' '+profiles84[i][0]])]
 ]
 if(!focus)links.unshift(links.splice(1,1)[0])
 function draw(){
  results.replaceChildren()
  const tokens=norm(q.value).split(/\s+/)
  for(const [title,items] of links){
   const list=items.filter(([t,k,f,key])=>tokens.every(s=>norm(t+' '+key).includes(s)))
   if(!list.length)continue
   const h=document.createElement('h3');h.textContent=title;results.append(h)
   const grid=document.createElement('div')
   for(const [t,k,fn] of list){
    const b=document.createElement('button');b.innerHTML=icon(k)+'<span>'+esc(t)+'</span>'
    b.onclick=()=>{d.close();fn()};grid.append(b)
   }
   results.append(grid)
  }
  if(!results.children.length)results.textContent='Cap accés trobat. Prova el nom del pla o de l’eina.'
  results.scrollTop=0
 }
 q.value='';q.oninput=draw;q.onkeydown=e=>{if(e.key==='Enter'&&results.querySelectorAll('button').length===1)results.querySelector('button').click()}
 draw();d.showModal();if(focus)q.focus();else el('close88').focus()
}
el('open88').innerHTML=icon('search88')+'<span>Cerca</span>'
document.addEventListener('keydown',e=>{
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&!document.querySelector('dialog[open]')&&!document.documentElement.classList.contains('expand85')){e.preventDefault();find88()}
})
