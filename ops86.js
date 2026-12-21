const ops86=(()=>{
 const records=[
 ['17/12/2026','Accidents biològics · Contenció 3 i 4','Consell Nacional de Protecció Civil','Anunci oficial · Publicació al BOE i vigència sense confirmar','Criteris de planificació per a accidents en instal·lacions o processos d’alta i màxima contenció.','Revisar la coordinació amb la instal·lació i Salut Pública. Mantenir separat el circuit de trasllat.','https://www.proteccioncivil.es/es/sala-de-prensa/notas-prensa/detalle-nota-prensa?p_l_back_url=%2Fes%2Fbuscador%3Fdelta%3D60%26start%3D58%26tag%3Den%2Bportada%26tag%3Dinicio%26tag%3Dmovimiento%2Bterreno&p_l_back_url_title=Buscador',1],
 ['26/11/2026','Amenaces greus per a la salut','RD 1072/2026','Entrada en vigor · 27/11/2026','Pla estatal de preparació i resposta davant d’amenaces greus per a la salut.','Revisar els canals d’avís i la coordinació sanitària amb Salut Pública.','https://www.boe.es/eli/es/rd/2026/11/25/1072',1],
 ['10/10/2026','Accidents greus amb substàncies perilloses','Ordre INT/1070/2026','Efectes de l’acord · 11/10/2026','Directriu bàsica de planificació de protecció civil per risc químic industrial.','Contrastar la instal·lació i les zones de planificació amb el pla aplicable i les indicacions del comandament.','https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-21146',4],
 ['21/06/2023','Norma bàsica de protecció civil','RD 524/2023','Entrada en vigor · 11/07/2023','Marc comú dels plans de protecció civil i la coordinació entre administracions.','Identificar el pla de referència i confirmar la fase pels canals oficials.','https://www.boe.es/eli/es/rd/2023/06/20/524/con',4],
 ['24/05/1997','Exposició laboral a agents biològics','RD 664/1997','Entrada en vigor · 24/07/1997','Prevenció dels riscos laborals derivats de l’exposició a agents biològics.','Localitzar el procediment d’exposició accidental i el circuit de salut laboral.','https://www.boe.es/buscar/act.php?id=BOE-A-1997-11144',1]]
 const names=['Capacitats operatives UIS','Accidents biològics','Normativa i plans d’emergència','Historial normatiu','Plans','Transport infecciós','Procediments UIS','Detectors']
 const d=document.createElement('dialog')
 d.id='ops86';d.setAttribute('aria-labelledby','title86');document.body.append(d)
 const nav=i=>btn(names[i],'ops86('+i+')')
 const box=(head,body,open=false)=>'<details '+(open?'open':'')+'><summary>'+head+'</summary><div>'+body+'</div></details>'
 const cap=()=>'<p class="notice86">Dotació de referència · Sense dades en directe. Confirma personal, equipament i disponibilitat amb CECOS i el comandament.</p>'+
 (typeof vehicles86==='undefined'?'<p>La distribució per vehicle es consulta a la versió interna.</p>':vehicles86.map(([a,b])=>box(a,b)).join(''))+
 box('Protecció individual','Vestits de tipus 1, 2 i 3B, equips filtrants motoritzats i ERA. Confirma la compatibilitat, la talla, l’autonomia i el procediment vigent amb el responsable de seguretat.'+row(6))+
 box('Detecció','MultiRAE Pro i Lite i MiniRAE 3000. Comprova els sensors instal·lats a cada equip, l’estat de verificació i els límits de lectura.'+row(7))+
 box('Descontaminació','Línies per a intervinents, dutxa mòbil i recollida d’aigües. Comprova el muntatge disponible, els subministraments i la gestió dels residus.'+row(6))+
 box('Biocàpsules i transport','Confirma el model disponible, la compatibilitat amb la llitera, l’autonomia i la coordinació amb el centre receptor.'+row(5))+row(1,2)
 const bio=()=>'<p class="notice86">Suport a la coordinació · Aplica els procediments vigents i les instruccions del comandament. Per a un trasllat programat, obre la guia de transport.</p>'+row(5)+
 box('01 · Avís i punt de trobada','Confirma amb CECOS el centre, el contacte de la instal·lació, el punt de trobada autoritzat i el nombre comunicat de persones afectades. Diferencia els fets confirmats de les sospites.',true)+
 box('02 · Coordinació a l’escena','Identifica el comandament i el responsable de bioseguretat. Confirma amb Bombers els límits i accessos autoritzats i amb CECOS la coordinació amb CECAT i Salut Pública. El nivell de contenció del centre no determina per si sol la zona segura.')+
 box('03 · Protecció dels intervinents','Abans de la intervenció, confirma la valoració del risc, l’EPI i la protecció respiratòria autoritzats, la supervisió i el circuit de sortida. Si falta informació, comunica-ho al comandament i mantén-te fora de l’àrea restringida.')+
 box('04 · Descontaminació i assistència','Confirma amb els responsables tècnics i sanitaris si cal descontaminació, quin procediment correspon i on es farà el traspàs. Coordina amb CECOS la destinació i l’avís al receptor.')+
 box('05 · Exposició i retorn','Comunica qualsevol exposició pel circuit establert i activa el procediment de salut laboral. Confirma la gestió del material, els residus i el retorn operatiu. No introdueixis dades personals aquí.')+row(0,6,2)
 function row(...ids){return '<div class="row">'+ids.map(nav).join('')+'</div>'}
 function law(history){
  const cards=records.map(([day,name,code,state,desc,impact,url,i],j)=>box('<small>'+day+' · '+code+'</small>'+name,'<strong>'+state+'</strong><p>'+desc+'</p><p><b>Aplicació UIS</b> · '+impact+'</p><div class="row">'+link(j?'Consulta el BOE':'Nota oficial',url)+nav(i)+'</div>',!history&&j===0))
  return '<p>Revisió manual · 21/12/2026 · Selecció de referències. Verifica el text actual a la font oficial.</p>'+row(history?2:3,4)+
  (history?'<div class="timeline86">'+cards.join('')+'</div>':'<input type="search" aria-label="Cerca normativa" placeholder="Cerca per risc, norma o data…" id="filter86">'+cards.join('')+'<p hidden id="empty86">Cap coincidència. Prova un altre terme.</p>'+link('Plans especials · Generalitat','https://interior.gencat.cat/ca/arees_dactuacio/proteccio_civil/plans-proteccio-civil/plans-especials'))
 }
 let stack=[]
 function show(i,back=false){
  if(i>=4){d.close();go(...[[0],[9],[3,2],[6]][i-4]);return}
  if(!d.open)stack=[]
  if(!back)stack.push(i)
  d.innerHTML='<div class="bar86">'+(stack.length>1?btn('‹ Enrere','ops86(-1)'):'')+'<b>UIS · CONSULTA</b>'+btn('Tanca','this.closest(&quot;dialog&quot;).close()')+'</div><div class="body86"><h2 id="title86">'+names[i]+'</h2>'+(i===0?cap():i===1?bio():law(i===3))+'</div>'
  if(!d.open)d.showModal()
  d.scrollTop=0;d.querySelector('button').focus({preventScroll:true})
  const q=el('filter86')
  if(q)q.oninput=()=>{let n=0;d.querySelectorAll('details').forEach(x=>{x.hidden=!norm(x.textContent).includes(norm(q.value));if(!x.hidden)n++});el('empty86').hidden=!!n}
 }
 return i=>{if(i===-1){stack.pop();show(stack.at(-1),true)}else show(i)}
})()
