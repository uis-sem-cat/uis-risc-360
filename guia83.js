const inside83=typeof source83!=='undefined'
const labels83=['','Control del document','Índex','Autoria i abast','Responsabilitats','Definicions','Avís i activació','Brífing i mobilització','Funcions de l’equip','Preparació del personal','Vestit i integritat','Informació prèvia','Verificació dels vehicles','Arribada','Trasllat','Traspàs','Incidències','Avaria i relleu','Situacions especials','Retorn','Línia de vida i desvestit','Residus i suport','Material reutilitzable','Vestits i equips','Dotació individual','Biocàpsula','Document original','Atenció domiciliària','Fitxa A','Fitxa B','Fitxa C','Fitxa D','Responsabilitats','Referències','Vestit i desvestit','Biocàpsules','Circuit','Perfils','Responsable de guàrdia','Domicili','Observació','Coordinació','Atenció domiciliària','Protecció química','Documentació EPI','Delegació','Funcions i registres','Estat de cada vehicle','Relleu','Versions consultades','Índex general']
const pages83=[[6,28],[8,37,45,46],[12,47],[13,29],[14,15,29],[19,31],[47,19],[48,32],[16,18,30],[7,8,11,45],[9,8,24],[12,29,47],[10,23,34,44],[20,21,22,31],[20,34,18],[17,30,47,48]]
const title83='Transport de pacients infecciosos d’alt risc'
function bioEntry80(){
 return '<section class="book83"><div><small>RISC BIOLÒGIC · 14/12/2026</small><h2>'+title83+'</h2><p>Proposta UIS en revisió · 50 pàgines</p></div><div class=row>'+btn('Guia operativa','go(9)','primary')+original83()+'</div></section>'
}
function original83(page=1){
 return inside83?btn('Procediment complet','reader83('+page+')'):'<a class=btn href="'+base64UIS+'#document-uis" target="_blank" rel="noopener">Document privat ↗</a>'
}
function sheet83(p){
 return '<div class="paper83"><img loading="lazy" src="lectura83/p-'+String(p).padStart(2,'0')+'.jpg" alt="Pàgina '+p+' · '+esc(labels83[p])+'" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><p hidden>No s’ha pogut carregar la pàgina. Revisa la connexió i torna-ho a provar.</p></div>'
}
function reader83(p=1){
 if(!inside83||!Number.isInteger(p)||p<1||p>50)return
 let d=el('reader83')
 if(!d){
 d=document.createElement('dialog');d.id='reader83';d.setAttribute('aria-label',title83);document.body.appendChild(d);d.onclose=()=>d.remove()
 d.innerHTML='<header><b>Procediment · Proposta UIS en revisió</b>'+btn('Tanca','this.closest(&quot;dialog&quot;).close()','dark')+'</header><div class="row nav83">'+btn('‹','reader83(+el(&quot;page83&quot;).value-1)')+'<select id="page83" aria-label="Pàgina del procediment" onchange="reader83(+this.value)">'+labels83.map((s,i)=>i?'<option value="'+i+'">'+i+' / 50 · '+esc(s)+'</option>':'').join('')+'</select>'+btn('›','reader83(+el(&quot;page83&quot;).value+1)')+btn('Zoom','el(&quot;body83&quot;).classList.toggle(&quot;zoom83&quot;)')+'</div><div id="body83"></div>'
 d.showModal()
 }
 el('page83').value=p;let buttons=d.querySelectorAll('.nav83 button');buttons[0].disabled=p===1;buttons[1].disabled=p===50
 buttons[0].setAttribute('aria-label','Pàgina anterior');buttons[1].setAttribute('aria-label','Pàgina següent')
 let h=el('body83');h.innerHTML=sheet83(p);h.scrollTop=h.scrollLeft=0
}
function pageText83(p){
 const parts=source83[p]
 if(!parts)return sheet83(p)+btn('Amplia la pàgina '+p,'reader83('+p+')')
 return parts.map((x,j)=>{
 if(Array.isArray(x))return '<div class="table83" tabindex="0"><table>'+x.map((row,k)=>'<tr>'+row.map(cell=>k?'<td>'+esc(cell)+'</td>':'<th>'+esc(cell)+'</th>').join('')+'</tr>').join('')+'</table></div>'
 if(!j||x.length<64&&!/[.!?]$/.test(x))return '<h4>'+esc(x)+'</h4>'
 let lead=x.match(/^(.{5,62}?[.])\s+(?=[A-ZÀ-Ü])/)
 return '<p>'+(lead?'<strong>'+esc(lead[1])+'</strong> '+esc(x.slice(lead[0].length)):esc(x))+'</p>'
 }).join('')+btn('Veure pàgina original · '+p,'reader83('+p+')')
}
function expand83(d,i){
 if(!d.open)return
 const h=d.querySelector('.content83')
 if(!h.childElementCount){
 const lines=bio81[i][4],pages=pages83[i]
 h.innerHTML='<ol>'+lines.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol>'+(inside83?
 '<div class="ref83">Procediment · pàg. '+pages[0]+'</div>'+pageText83(pages[0])+pages.slice(1).map(p=>'<details class="more83"><summary>'+esc(labels83[p])+' · '+p+'</summary>'+pageText83(p)+'</details>').join(''):
 '<small>Resum de coordinació · Document complet disponible a la biblioteca privada.</small>')+btn('Plega la fitxa','fold83('+i+')','wide')
 }
}
function fold83(i){let d=el('bioStep'+i);d.open=false;d.firstElementChild.focus({preventScroll:true});d.scrollIntoView({block:'nearest'})}
function filter83(value){
 let q=norm(value).trim();let count=0
 document.querySelectorAll('.group83').forEach(g=>{
 let any=false
 g.querySelectorAll('.step83').forEach(d=>{
 let i=Number(d.dataset.i);d.hidden=!norm(bio81[i].slice(1).flat().join(' ')+' '+pages83[i].map(p=>labels83[p]).join(' ')).includes(q)
 if(!d.hidden){any=true;count++}
 })
 g.hidden=!any
 })
 el('none83').hidden=!!count
}
function bioHome81(){
 app.innerHTML='<section lang="ca" class="guide83"><div class="row spread">'+btn('‹ Biblioteca','go(3,2)')+btn('Accidents biològics','ops86(1)')+original83()+'</div><div class="lead83"><small>RISC BIOLÒGIC · GUIA OPERATIVA</small><h1>'+title83+'</h1><p>Proposta UIS en revisió · 14/12/2026</p></div><input type="search" aria-label="Cerca una fitxa" placeholder="Cerca una fitxa · brífing, avaria, vestit…" oninput="filter83(this.value)"><p id="none83" hidden>Cap coincidència. Prova un altre terme.</p>'+groups82.map(([title,ids],g)=>'<section class="group83" style="--ink:'+['#096453','#1c567a','#67459d','#a82031'][g]+'"><h2>'+esc(title)+'</h2>'+ids.map(i=>'<details class="step83" data-i="'+i+'" id="bioStep'+i+'" ontoggle="expand83(this,'+i+')"><summary><span>'+esc(bio81[i][1])+'<small>'+esc(bio81[i][2])+'</small></span></summary><div class="content83"></div></details>').join('')+'</section>').join('')+'</section>'
 window.scrollTo(0,0)
}
