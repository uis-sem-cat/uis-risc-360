const mmg62=(a,b)=>'https://wwwn.cdc.gov/TSP/MMG/MMGDetails.aspx?mmgid='+a+'&toxid='+b
const npg62=n=>'https://www.cdc.gov/niosh/npg/npgd'+n+'.html'
const solvent62='Retira la roba impregnada amb protecció, renta la pell amb aigua i sabó suau i irriga els ulls exposats amb aigua. Allunya fonts d’ignició.'
const acid62='Retira la roba contaminada amb protecció. Irriga de seguida pell i ulls exposats amb aigua abundant. No neutralitzis sobre el pacient.'
const gas62='Rescat protegit a aire net. Si només hi ha inhalació, el rentat cutani no tracta l’exposició. Si hi ha lesió per fred, no freguis ni arrenquis teixit adherit.'
const extra62={
3:[npg62('0004'),'Dissolvent molt inflamable. Irritació, mareig i depressió del sistema nerviós central.',solvent62,'Vigila consciència, ventilació i risc d’aspiració. Suport segons clínica.'],
4:['https://www.cdc.gov/niosh/ershdb/emergencyresponsecard_29750032.html','Líquid inflamable i carcinogen. Els vapors poden causar depressió neurològica i arrítmies.',solvent62,'Suport respiratori, vigilància ECG i consulta toxicològica. Risc pulmonar per aspiració.'],
5:[mmg62(157,29),'Dissolvent inflamable. Somnolència, confusió, arrítmies i risc d’aspiració.',solvent62,'Vigila ventilació, estat mental i ECG. Sense antídot específic.'],
6:[mmg62(249,46),'Gas irritant. Pot desencadenar broncospasme greu, especialment en asmàtics.','Gas sol sense irritació de pell o ulls habitualment no requereix rentat. Irriga els ulls afectats i valora congelació si hi ha líquid liquat.','Vigila obstrucció i deteriorament respiratori. Suport i broncodilatadors segons protocol. Sense antídot específic.'],
9:[mmg62(758,147),'Solució corrosiva. Els vapors poden lesionar la via aèria. Busca disfonia, estridor i cremades oculars.',acid62,'Prioritza via aèria i valoració ocular urgent. Sense antídot específic.'],
10:[npg62('0577'),'Àcid concentrat corrosiu. Les boires lesionen les vies respiratòries. La dilució del producte genera calor.',acid62+' Diferencia la irrigació del pacient de la intervenció sobre el vessament.','Valoració urgent de les cremades, visió i via aèria. Consulta toxicologia en ingestió.'],
11:[mmg62(246,45),'Base sòlida corrosiva. Pot causar lesions profundes amb dolor inicial escàs.','Protegeix els ulls i retira primer el sòlid sec de pell, cabell i roba sense dispersar-lo. Retira roba i irriga pell almenys 15 min. Ulls exposats, irrigació immediata amb aigua o sèrum almenys 30 min.','Valoració ocular urgent i vigilància de via aèria. No neutralitzis ni indueixis el vòmit. Sense antídot específic.'],
21:[mmg62(927,192),'Solució de lleixiu. Amb àcids pot alliberar clor i amb amoníac, cloramines. La gravetat depèn de la concentració.',acid62,'Valora cremades i broncospasme. Si hi ha gas, vigila deteriorament respiratori retardat. Sense antídot específic.'],
22:[npg62('0679'),'Gas liquat inflamable. Risc d’explosió, desplaçament d’oxigen i congelació per líquid.',gas62,'Suport respiratori i valoració de lesions per fred. Comprova O₂ i inflamabilitat amb l’equip competent.'],
25:[npg62('0103'),'Gas asfixiant amb risc d’hipercàpnia i pèrdua de consciència. Una lectura d’O₂ sola no descarta CO₂ elevat.',gas62,'Prioritza ventilació i oxigenació segons protocol. Demana mesura específica de CO₂.'],
45:[mmg62(230,42),'Dissolvent volàtil. Pot produir depressió neurològica i generar CO per metabolisme.',solvent62,'Vigila ECG, ventilació i clínica retardada. Consulta cooximetria i oxigen segons protocol.'],
62:[mmg62(216,39),'Gas irritant o solució corrosiva. Identifica si és formol amb metanol. Risc de lesió ocular i edema de via aèria.',acid62+' Si només hi ha gas i no hi ha irritació cutània ni ocular, valora la necessitat de rentat.','Vigila l’evolució respiratòria. En ingestió de formol, comunica la composició a toxicologia.']}
extra62[23]=extra62[22]
for(const [i,[url,...data]] of Object.entries(extra62)){refs57['s'+i]=url;care57[i]=['s'+i,...data]}
const risk62={
 0:'Gas tòxic i oxidant · El PID de 10,6 eV no exclou clor. Demana detecció específica i vigila zones baixes.',
 1:'Gas corrosiu · Confirma NH₃ amb un canal adequat. Evita contacte amb el líquid i amb roba que desprengui vapor.',
 7:'Gas tòxic i inflamable · No et refiïs de l’olfacte. Confirma H₂S, O₂ i inflamabilitat.',
 8:'Corrosiu i tòxic sistèmic · Exposició urgent fins i tot sense dolor. Verifica compatibilitat específica amb HF.',
 24:'Gas asfixiant químic · Demana canal CO. Un pulsioxímetre convencional no descarta intoxicació.',
 75:'Pastilles de piscina · Sòlid oxidant. El fum pot contenir més d’un tòxic. No dedueixis la composició pel nom comercial.'}
risk62[76]=risk62[75]
function epi62(i){
 const hazard=([0,1,6,7,8,9,21,62,75,76].includes(i)?'Preveu vapors irritants o corrosius. Protegeix també ulls i mucoses. Si hi ha risc per vapor cutani, cal valorar vestit estanc als gasos compatible.':[22,23,24,25,26,28,29,30,31].includes(i)?'Possible atmosfera asfixiant. Cap filtre aporta oxigen. Comprova risc d’incendi i de fred abans del contacte.':[2,3,4,5,12,13,14,15,16,17,36,37,38,39,40,44,45,46,47,48,49].includes(i)?'Confirma permeació del dissolvent en guants i vestit. El material genèric no garanteix protecció. Comprova inflamabilitat i absorció cutània.':[10,11,18,19,20,32,33,55,56].includes(i)?'Risc de cremada química. Protegeix contra esquitxades i projeccions. Valora també pols, boires i vapors.':'Verifica el risc per inhalació i contacte segons la forma, la mescla i la concentració a la FDS.')
 return '<div class=item><b>Risc a comprovar</b><p>'+hazard+'</p></div><p><b>Recepció de contaminats</b> · Vestit, guants i botes químics compatibles, protecció ocular estanca i facial segons risc, i protecció respiratòria definida per PRL i comandament. Comprova unions, integritat, permeació i temps de pas amb fabricant i FDS §8. El tipus 3 és estanc a líquids, no a gasos.</p><p><b>Abans del contacte</b> · Confirma circuit brut/net, company de control, retirada segura de l’EPI i material de descontaminació. Si et falta la protecció requerida, mantén la distància i demana suport especialitzat.</p>'
}
function jump62(id){el(String(id))?.scrollIntoView({block:'start'})}
function tools62(){
 return '<div class=fast62><div class=tag>Dotació UIS · Descontaminació en sec</div><h3>FAST-ACT®</h3><p>Comprova la referència, l’agent i la superfície admesa a les instruccions. Reserva les presentacions per a material per als usos indicats. Només considera ús cutani si el format concret i el protocol sanitari ho autoritzen. Evita ulls, mucoses, ferides i inhalació de pols. No retardis la irrigació indicada.</p>'+link('Formats i instruccions · FAST-ACT','https://fast-act.com/product/emergency-dry-chemical-decontamination/')+'</div><p><b>Mantes tèrmiques químiques</b> · Per prevenir hipotèrmia, asseca i abriga amb material net després de descontaminar. No encapsulis contaminació. Si genera calor, segueix la barrera i les precaucions del fabricant i vigila la pell.</p>'+link('CHEMM · Descontaminació del pacient','https://www.chemm.hhs.gov/incident-primer/decontamination')
}
refs57.no262=mmg62(394,69)
for(const [i,o] of entries57.entries()){
 if(o.k==='0930')care57[i]=['no262','Gas irritant. Pot aparèixer edema pulmonar hores després d’una clínica inicial lleu.','Només gas i sense irritació cutània ni ocular, habitualment no cal rentat. Si hi ha líquid o roba contaminada, retira la roba amb protecció i irriga pell i ulls exposats amb aigua.','Valoració mèdica urgent i vigilància respiratòria pel risc retardat. Consulta toxicologia si hi ha sospita de metahemoglobinèmia.']
 if(o.k==='1119')care57[i]=care57[21]
 if(o.k==='1785')care57[i]=[null,'Sòlid dihidratat. La pols irrita els ulls i les vies respiratòries. En incendi, risc de fums tòxics.', 'Retira roba contaminada sense dispersar pols. Esbandeix la pell i irriga els ulls exposats amb aigua segons FISQ 1785.','Valora respiració i lesió ocular. Confirma la formulació i el fum amb toxicologia.']
 if(o.k==='0283')care57[i]=['hf','Fluorur d’hidrogen. Risc respiratori i sistèmic greu fins i tot amb poc dolor.','Rescat protegit i atenció urgent. Irriga de seguida pell i ulls exposats amb aigua. El rentat extern no tracta la inhalació.',care57[8][3]]
}
