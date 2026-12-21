function finish87(){
 if(view!==8)return
 if(drawing)return say('Acaba o cancel·la el perímetre abans de finalitzar.')
 const saved=store75(),id=active75,x=state75()
 if(!id&&saved)return say('Encara no hi ha dades per finalitzar.')
 const d=document.createElement('dialog')
 d.id='finish87';d.setAttribute('aria-labelledby','title87')
 d.innerHTML=`<div class="top87"><b>UIS · GESTIÓ DE L’INCIDENT</b><button type="button" id="back87">Torna</button></div>
 <section><h2 id="title87">Finalitza l’incident</h2>
 <p id="who87"></p>
 <div id="review87">
 <p>Compartir és opcional. Revisa el text i el destinatari. Utilitza només canals autoritzats i evita dades personals o de pacients.</p>
 <label for="text87">Resum per compartir</label>
 <textarea id="text87" rows="7" autocomplete="off" spellcheck="false"></textarea>
 <div class="row" id="extra87"></div>
 <small>Els canvis del text només afecten aquest missatge.</small>
 <div class="row" id="send87"><button id="wa87">WhatsApp</button><button id="mail87">Correu</button><button id="more87">Comparteix…</button><button id="copy87">Copia</button></div>
 <p id="status87" role="status">Compartir no esborra l’incident. Si l’app no s’obre, copia el resum.</p>
 <hr><button class="danger87" id="ask87">Finalitza i esborra…</button>
 </div>
 <div id="confirm87" hidden><p>Vols eliminar definitivament aquest incident del navegador? S’esborraran el focus, les zones, els recursos, la meteorologia desada, el producte, el METHANE i les notes.</p><p>Es conservaran els altres incidents i les còpies que hagis enviat, copiat o descarregat. Aquesta acció no es pot desfer.</p>
 <div class="row"><button id="cancel87">Cancel·la</button><button class="danger87" id="delete87">Esborra definitivament</button></div></div>
 <p id="error87" role="alert"></p></section>`
 document.body.append(d)
 const text=el('text87'),status=el('status87'),err=el('error87')
 const line=(k,v)=>v?k+' · '+v:''
 const forecast=met67||cases75.find(c=>c.id===id)?.forecast
 const m=same67(forecast?.point,x.point)?forecast?.current:null
 el('who87').textContent=name75(x)
 text.value=['UIS · Resum d’incident',date67(Date.now()),line('Producte',x.product?.name),line('ONU',x.product?.onu),
 m?'Model '+date67(m.time*1000)+' · '+fmt67(m.temperature_2m,'°C')+' · HR '+fmt67(m.relative_humidity_2m,'%')+' · Vent de '+windLabel67(m.wind_direction_10m)+' · '+fmt67(m.wind_speed_10m,'km/h'):'',
 x.zones.length+(x.zones.length===1?' zona':' zones')+' · '+x.markers.length+(x.markers.length===1?' recurs':' recursos')].filter(Boolean).join('\n')
 function extra(label,value){
  if(!value)return
  const b=document.createElement('button');b.textContent='+ '+label
  b.onclick=()=>{text.value+='\n'+value;b.disabled=true;text.scrollTop=text.scrollHeight}
  el('extra87').append(b)
 }
 extra('Nom',x.title)
 extra('Localització',x.point?[x.spot?.label||x.location?.label,x.point.map(v=>v.toFixed(5)).join(', ')].filter(Boolean).join(' · '):'')
 extra('Desplegament',[...x.zones.map(z=>z.name),...x.markers.map(r=>r.role)].filter(Boolean).join(' · '))
 extra('METHANE',fields75.map((t,i)=>line(t,x.methane[i])).filter(Boolean).join('\n'))
 extra('Notes',x.notes)
 async function send(mode){
  const msg=text.value.trim()
  if(!msg){status.textContent='Escriu un resum abans de compartir.';return}
  try{
   if(mode==='copy'){
    if(!navigator.clipboard)throw Error()
    await navigator.clipboard.writeText(msg);status.textContent='Resum copiat al porta-retalls.';return
   }
   status.textContent='Comprova l’enviament a l’aplicació de destinació. L’incident continua obert.'
   const uri=mode==='wa'?'whatsapp://send?text=':'mailto:?subject=UIS%20-%20Resum%20incident&body='
   const body=encodeURIComponent(msg)
   if(mode==='more'||body.length>1800){
    if(!navigator.share)throw Error()
    await navigator.share({text:msg});return
   }
   location.href=uri+body
  }catch(e){
   if(e.name==='AbortError'){status.textContent='Enviament cancel·lat. L’incident continua obert.';return}
   text.focus();text.select();status.textContent='Copia el text seleccionat i enganxa’l a l’aplicació de destinació.'
  }
 }
 for(const k of ['wa','mail','more','copy'])el(k+'87').onclick=()=>send(k)
 el('more87').hidden=!navigator.share
 el('back87').onclick=()=>d.close()
 d.onclose=()=>{text.value='';d.remove()}
 function confirmStep(yes){
  el('review87').hidden=yes;el('confirm87').hidden=!yes
  el(yes?'cancel87':'ask87').focus()
  d.scrollTop=0
 }
 el('ask87').onclick=()=>confirmStep(true)
 el('cancel87').onclick=()=>confirmStep(false)
 el('delete87').onclick=()=>{
  if(view!==8||!id||id!==active75||!cases75.some(c=>c.id===id)){err.textContent='Ha canviat l’incident. Torna a obrir el resum.';return}
  clearTimeout(timer75)
  if(!persist75(cases75.filter(c=>c.id!==id),'')){
   err.textContent='No s’ha esborrat. '+issue75;status75();return
  }
  d.close();seq67++;controller67?.abort()
  switching75=true
  try{go(3)}finally{switching75=false}
  apply75({});go(8);say('Incident esborrat. Nou incident en blanc.')
 }
 if(!id){el('ask87').disabled=true;err.textContent=issue75}
 d.showModal()
}
