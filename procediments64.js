const base64UIS='https://uis-risc-360-v51.captivatingwalnut64.chatgpt.site/'
const originals64=[
 [3,'Transport de pacients infecciosos d’alt risc · Proposta UIS en revisió','risc-uis',50,'14/12/2026','N100.U00.0.D5.00128','risc biologic biológico trasllat infecciós alt risc desvestit vestit brífing avaria linia de vida'],
 [3,'Biocàpsula · Aïllament de transport de pressió negativa','biocapsula',14,'09/2022','N100.U00.0.D3.00150','capsula aislamiento presion negativa transport infecciosos'],
 [3,'Transport de pacients infecciosos d’alt risc','transport',7,'07/2021','v02','trasllat traslado enfermedades malalties infeccioses hcid'],
 [3,'Actuació davant de pacients amb sospita de malalties infeccioses','infeccioses',43,'12/2022','v01','sospita enfermedades infecciosas pacient biologic'],
 [8,'Dräger X-plore 8000 · Protecció respiratòria motoritzada','xplore',13,'05/2024','N100.U00.0.D5.00334','xplor x plore papr motor respirador proteccion respiratoria'],
 [8,'Equips de protecció individual de la UIS','epi',40,'12/2022','v01','epi vestit desvestit vestido desvestido traje equips'],
 [8,'Ús d’equips de protecció respiratòria filtrants','filtrants',31,'12/2022','v01','epi filtro mascara filtres mascarilla proteccion respiratoria'],
 [2,'Estació sanitària de descontaminació massiva','estacio',17,'06/2024','N104.U00.0.D3.00245','linea linia estacion descontaminacion masiva'],
 [2,'Descontaminació en incidents amb riscos tecnològics','descontaminacio',20,'05/2023','N100.U00.0.D5.00291','linea linia descontaminacion riesgos tecnologicos nrbq'],
 [2,'Dutxa de descontaminació ARZ 2×3 amb bassa prèvia','dutxa',17,'07/2022','N100.U00.0.D3.00142','ducha linia linea maquina maquinaria descontaminacion 2x3'],
 [8,'Bomba d’aspiració d’aigües brutes','bomba',9,'07/2022','N100.U00.0.D3.00140','aguas sucias aspiracion maquina maquinaria linia linea descontaminacio'],
 [8,'Grup electrogen BENZA YDS 5000','benza',7,'07/2022','N100.U00.0.D3.00143','generador grupo electrogeno maquina maquinaria yds5000'],
 [8,'OR50 · Components i material del camió NRBQ / IMV','or50',21,'01/2023','v01','orca 50 or 50 camion logistica maquinaria']
]
const groups64=['Tots','Biocàpsula i infeccioses','EPI i X-plore','Descontaminació','Maquinària i OR50']
let section64=0
function menu64(){
 return '<div class="row groups64">'+groups64.map((s,i)=>'<button aria-pressed="'+(i===section64)+'" onclick="select64('+i+')">'+s+'</button>').join('')+'</div>'
}
function select64(i){
 section64=i
 el('group60').value=''
 el('search60').value=''
 el('filters64').innerHTML=menu64()
 list60()
}
function papers64(q,v){
 const plain=t=>norm(t).replace(/[^a-z0-9]/g,'')
 const items=originals64.filter(([g,t,id,p,date,code,keys],i)=>{
 const tag=[1,1,1,1,2,2,2,3,3,3,4,4,4][i]
 return (!section64||tag===section64||(section64===3&&id==='bomba')||(section64===4&&id==='dutxa'))&&(!v||v===String(g))&&q.split(/\s+/).every(w=>plain([t,id,date,code,keys,types60[g],groups64[tag]].join(' ')).includes(plain(w)))
 })
 if(!items.length)return ''
 return '<h2>Documents UIS · '+items.length+'</h2><div class=docs64>'+items.map(([g,t,id,p,date,code])=>id==='risc-uis'?'<button type="button" class="wide" onclick="'+(inside83?'reader83()':'go(9)')+'"><span><small>'+esc(code)+' · '+date+'</small><strong>'+esc(t)+'</strong><small>'+(inside83?'Llegir · 50 pàgines':'Guia operativa')+'</small></span></button>':'<a href="'+base64UIS+'procediments/'+id+'.pdf" target="_blank" rel="noopener noreferrer"><span><small>'+esc(code)+' · '+date+'</small><strong>'+esc(t)+'</strong><small>'+p+' pàgines</small></span><b>PDF ↗</b></a>').join('')+'</div>'
}
