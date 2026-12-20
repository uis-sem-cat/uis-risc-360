(()=>{
 let close85=null
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&close85)close85()})
 function quick(host){
  const bar=L.DomUtil.create('div','quick85',host)
  host.insertBefore(bar,host.querySelector('#mapHint'))
  function picker(name,items,action){
   const select=L.DomUtil.create('select','',bar)
   select.setAttribute('aria-label',name)
   select.add(new Option('+ '+name,''))
   items.forEach(([id,label])=>select.add(new Option(label,id)))
   select.onchange=()=>{
    const value=select.value
    select.selectedIndex=0
    if(!value)return
    if(drawing)return say('Acaba o cancel·la el dibuix')
    if(view===8&&el('incidentDetails70').dataset.section!=='zones')openIncident70('zones')
    if(view!==8&&mode53!==3)pane(3)
    action(value)
   }
  }
  picker('Zona',zoneLabels61.map((s,i)=>[i,s]),i=>beginZone(+i))
  picker('Recurs',resourceTypes72.map(t=>[t.id,markerRole72(t)]),id=>armMarker67(id))
  return bar
 }
 L.Map.addInitHook(function(){
  const m=this,node=m.getContainer()
  if(!['map','atlasMap84','wxmap74'].includes(node.id))return
  const host=node.id==='map'?node.closest('#canvas'):node
  let bar,scroll,frame
  const resize=()=>{
   cancelAnimationFrame(frame)
   frame=requestAnimationFrame(()=>{if(node.isConnected&&node.clientWidth&&node.clientHeight&&m._loaded)m.invalidateSize({animate:false,pan:true})})
  }
  const control=L.control({position:'topleft'})
  const button=L.DomUtil.create('button','zoom85')
  button.type='button'
  function label(active){
   button.textContent=active?'Torna':'Amplia'
   button.title=active?'Redueix el mapa':'Amplia el mapa'
   button.setAttribute('aria-label',button.title)
   button.setAttribute('aria-pressed',String(active))
  }
  function exit(){
   if(close85!==exit)return
   close85=null
   host.classList.remove('big85')
   document.documentElement.classList.remove('expand85')
   label(false)
   if(host.isConnected){window.scrollTo(...scroll);resize()}
  }
  label(false)
  L.DomEvent.disableClickPropagation(button)
  button.onclick=()=>{
   if(close85===exit)return exit()
   if(close85)close85()
   scroll=[scrollX,scrollY]
   close85=exit
   host.classList.add('big85')
   document.documentElement.classList.add('expand85')
   label(true);resize()
  }
  control.onAdd=()=>button
  control.addTo(m)
  if(node.id==='map')bar=quick(host)
  const obs=new ResizeObserver(resize)
  obs.observe(node)
  function layer(e){if(e.target.closest('.layersBtn55'))exit()}
  host.addEventListener('click',layer,true)
  m.on('unload',()=>{exit();obs.disconnect();cancelAnimationFrame(frame);bar?.remove();host.removeEventListener('click',layer,true)})
 })
 document.addEventListener('click',e=>{
  const img=e.target.closest('.preview60')?.querySelector('img')
  if(!img||!img.naturalWidth)return
  e.preventDefault()
  const d=document.createElement('dialog')
  d.className='photo85'
  d.setAttribute('aria-label',img.alt)
  d.innerHTML='<header><button type="button">Zoom ×2</button><button type="button">× Torna</button></header><div></div>'
  const area=d.querySelector('div'),[zoom,back]=d.querySelectorAll('button')
  area.append(img.cloneNode())
  zoom.onclick=()=>{zoom.textContent=area.classList.toggle('large85')?'Ajusta':'Zoom ×2'}
  back.onclick=()=>d.close()
  d.onclose=()=>d.remove()
  document.body.append(d);d.showModal()
 })
})()
