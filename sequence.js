const noaa='https://www.ready.noaa.gov/HYSPLIT_disp.php',limits='https://ready.arl.noaa.gov/hypub/limitations.html'
const date53=t=>new Date(t).toLocaleString('ca-ES',{timeZone:'Europe/Madrid',day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',timeZoneName:'short'})
let modelLayer,meterLayer,frame53=0,mode53=0,field53=null
function groups53(zones){
 const byTime=new Map()
 for(let z of zones){if(!z.begin||!z.end)throw Error('Cada polígon necessita un TimeSpan amb inici, fi i fus horari.')
 let k=z.begin+'/'+z.end
 if(!byTime.has(k))byTime.set(k,{begin:z.begin,end:z.end,zones:[]})
 byTime.get(k).zones.push(z)}
 let sorted=[...byTime.values()].sort((a,b)=>a.begin-b.begin)
 if(sorted.some((g,i)=>i&&sorted[i-1].end>g.begin))throw Error('Intervals superposats. Importa una única sèrie i altura.')
 if(sorted.length>48)throw Error('Màxim 48 intervals.')
 return sorted}
function kmlDates(mark){
 const child=(p,k)=>Array.from(p.children).find(e=>e.localName===k)
 for(let p=mark;p?.children;p=p.parentElement){
 if(child(p,'TimeStamp'))throw Error('Un instant no defineix una durada. Utilitza TimeSpan.')
 let span=child(p,'TimeSpan')
 if(!span)continue
 let t=['begin','end'].map(k=>child(span,k)?.textContent.trim()||'')
 if(t.some(x=>!/(Z|[+-]\d\d:\d\d)$/i.test(x)||!Number.isFinite(Date.parse(x))))throw Error('Falten dates amb fus horari.')
 let [begin,end]=t.map(Date.parse);if(begin>=end)throw Error('Interval incorrecte.')
 return {begin,end}}
 return {}}
async function unpack53(file){
 if(!file||file.size>6000000)throw Error('Selecciona un fitxer de fins a 6 MB.')
 if(!/\.kmz$/i.test(file.name))return file.text()
 let bytes=new Uint8Array(await file.arrayBuffer()),d=new DataView(bytes.buffer),u=i=>d.getUint16(i,true),v=i=>d.getUint32(i,true),p=bytes.length-22
 while(p>=0&&p>=bytes.length-65557&&v(p)!==0x06054b50)p--
 if(p<0||v(p)!==0x06054b50||u(p+10)>500)throw Error('KMZ no vàlid o massa gran.')
 let offset=v(p+16),files=[]
 for(let i=0;i<u(p+10);i++){
 if(v(offset)!==0x02014b50)throw Error('Directori KMZ incorrecte.')
 let len=u(offset+28),name=new TextDecoder().decode(bytes.slice(offset+46,offset+46+len))
 if(/\.kml$/i.test(name))files.push(offset)
 offset+=46+len+u(offset+30)+u(offset+32)}
 if(files.length!==1)throw Error('Cal un únic KML dins del KMZ.')
 let a=files[0],local=v(a+42),start=local+30+u(local+26)+u(local+28),end=start+v(a+20),type=u(a+10),size=v(a+24)
 if(v(local)!==0x04034b50||end>bytes.length||size>6000000||![0,8].includes(type)||u(a+8)&1)throw Error('Compressió no admesa. Exporta KML.')
 let stream=new Blob([bytes.slice(start,end)]).stream()
 if(type===8)stream=stream.pipeThrough(new DecompressionStream('deflate-raw'))
 let reader=stream.getReader(),out=new Uint8Array(size),pos=0,crc=-1
 while(true){let {done,value}=await reader.read();if(done)break
 if(pos+value.length>size){await reader.cancel();throw Error('Mida incorrecta.')}
 out.set(value,pos);pos+=value.length
 for(let b of value){crc^=b;for(let k=0;k<8;k++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}}
 if(pos!==size||((~crc)>>>0)!==v(a+16))throw Error('KMZ incomplet o malmès.')
 return new TextDecoder().decode(out)}
function renderModel(fit=false){
 modelLayer.clearLayers()
 let f=scene.model?.frames[frame53];if(!f||mode53!==3||!el('showzones').checked)return
 f.zones.forEach(z=>L.polygon(z.rings,{interactive:false,color:'#6542ad',weight:2,fillOpacity:.09,dashArray:'6 4'}).addTo(modelLayer))
 if(fit)map.fitBounds(f.zones.flatMap(z=>z.rings[0]),{padding:[28,28],maxZoom:16})}
function modelUI(){return '<div class=card53><h3>Dispersió · sèrie temporal</h3><div id=frames53></div><details '+(scene.model?'':'open')+'><summary>Veure model HYSPLIT / GIS</summary><p class=muted>Una sèrie per fitxer amb polígons, TimeSpan i fus horari. Selecciona un sol escenari, substància i altura. Sense imatges ni enllaços externs.</p><p>Verifica la font, la data, l’altura i els llindars al fitxer original.</p><label>Fitxer KML o KMZ<input type=file accept=".kml,.kmz" id=kml53 onchange="read53(this)"></label><div role=status id=import53></div></details><div class=row>'+link('NOAA READY',noaa)+link('Límits',limits)+'</div><small>La simulació es fa externament. Un contorn de model no confirma una zona d’intervenció. No s’aplica automàticament a gasos densos ni a fum calent.</small></div>'}
async function read53(input){
 let f=input.files[0];if(!f||drawing)return;input.value=''
 try{let ref=f.name
 let t=await unpack53(f);if(!input.isConnected||drawing)return
 let frames=groups53(parseKml(t,ref,true)),a=frames[0],b=frames.at(-1),center=L.latLngBounds(a.zones.flatMap(z=>z.rings[0])).getCenter()
 let delta=focusPoint?'\nDistància del punt triat al centre del primer enquadrament: '+(map.distance(focusPoint,center)/1000).toFixed(1)+' km.':''
 if(!confirm((scene.model?'Substituir la sèrie anterior?':'Mostrar aquesta simulació?')+'\n'+ref+'\n'+frames.length+' intervals · '+date53(a.begin)+' – '+date53(b.end)+delta+'\nComprova la ubicació i la vigència.'))return
 scene.model={focus59:focusPoint?.slice(),product59:chemical56||'',ref,frames,filename:f.name,imported:now()};record('Importació de model · '+ref+' · '+frames.length+' intervals');frame53=0;pane(3);pickFrame(0,true)
 }catch(e){if(input.isConnected)el('import53').textContent=e.message+' Si cal, exporta KML sense comprimir.'}}
function pickFrame(i,fit=false){if(drawing)return;
 let m=scene.model;if(!m||!el('frames53'))return
 frame53=i;let g=m.frames[i],c=census(g.zones),previous=m.frames[i-1],past=g.end<=Date.now(),future=g.begin>Date.now()
 let when=date53(g.begin)+' → '+date53(g.end)
 let html='<div class=tag>Model extern · '+(past?'Històric':future?'Futur':'Interval actual')+'</div><b>'+esc(when)+'</b><p class=muted>'+esc(m.ref)+'</p>'
 if(m.frames.length>1)html+='<input type=range aria-label="Interval" min=0 max='+(m.frames.length-1)+' value='+i+' onchange="pickFrame(+this.value)"><div class="row spread">'+btn('‹ Anterior','pickFrame('+Math.max(0,i-1)+')')+'<b>'+(i+1)+' / '+m.frames.length+'</b>'+btn('Següent ›','pickFrame('+Math.min(m.frames.length-1,i+1)+')')+'</div>'
 if(previous&&previous.end<g.begin)html+='<div class=note>Hi ha un buit temporal abans d’aquest interval.</div>'
 html+='<div class=note>Unió dels contorns d’aquest interval · '+popText(c)+'<br><small>Idescat 2025 · centres de cel·la. No és un recompte de persones exposades.</small></div><details><summary>Contorns i metadades</summary>'+esc(m.filename)+' · '+m.imported+g.zones.map((z,j)=>'<div class=item><b>'+esc(z.name)+'</b><br>'+popText(c.counts[j])+'<br>'+esc(z.desc)+'</div>').join('')+'</details><div class=row>'+btn('Enquadrar','pickFrame('+i+',true)')+btn('Retirar sèrie','drop53()')+'</div>'
 el('frames53').innerHTML=html;if(fit)el('showzones').checked=true;paint();renderModel(fit)
 el('mapHint').textContent=el('showzones').checked?'Model extern · '+when+' · traç violeta':'Capa de zones oculta'}
function drop53(){if(drawing)return;if(confirm('Retirar aquesta sèrie del mapa?')){delete scene.model;frame53=0;record('Sèrie externa retirada');pane(3)}}
