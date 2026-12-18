const palette=['#bf2339','#e37610','#c69b00','#1574a6','#6741ae','#16834a']
function within(y,x,ring){let hit=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){let [a,b]=ring[i],[c,d]=ring[j];if((a>y)!=(c>y)&&x<(d-b)*(y-a)/(c-a)+b)hit=!hit}return hit}
function census(zones){
 const ids=new Set(),counts=zones.map(z=>{
 let y=Infinity,x=Infinity,Y=-Infinity,X=-Infinity
 for(let [a,b] of z.rings[0]){y=Math.min(y,a);Y=Math.max(Y,a);x=Math.min(x,b);X=Math.max(X,b)}
 let n=0,s=0
 for(let i=0;i<residents.length;i+=3){let a=residents[i]/1e6,b=residents[i+1]/1e6
 if(a<y||a>Y||b<x||b>X)continue
 if(within(a,b,z.rings[0])&&!z.rings.slice(1).some(r=>within(a,b,r))){ids.add(i);if(residents[i+2]<0)s++;else n+=residents[i+2]}}
 return {n,s}})
 let n=0,s=0;for(let i of ids){if(residents[i+2]<0)s++;else n+=residents[i+2]}
 return {n,s,counts}}
function validRing(r){
 if(r.length>1500||r.length<3||r.some(([a,b])=>!(a>=40.2&&a<=43.3&&b>=-0.4&&b<=4.2)))throw Error('Calen 3–1.500 vèrtexs vàlids per contorn dins l’àmbit català.')
 let cross=(a,b,c)=>(b[1]-a[1])*(c[0]-a[0])-(b[0]-a[0])*(c[1]-a[1]),area=0
 for(let i=0;i<r.length;i++){let a=r[i],b=r[(i+1)%r.length];area+=cross(r[0],a,b)
 for(let j=i+2;j<r.length;j++){let c=r[j],d=r[(j+1)%r.length];if(cross(a,b,c)*cross(a,b,d)<0&&cross(c,d,a)*cross(c,d,b)<0)throw Error('Contorn creuat. Revisa els vèrtexs.')}}
 if(Math.abs(area)<1e-10)throw Error('El contorn no delimita una superfície.')
 return r}
function parseKml(t,ref,temporal=false){
 if(/<!DOCTYPE|<!ENTITY/i.test(t))throw Error('Fitxer XML no admès.')
 let doc=new DOMParser().parseFromString(t,'application/xml'),all=(p,n)=>Array.from(p.getElementsByTagNameNS('*',n)),out=[],total=0
 if(all(doc,'parsererror').length)throw Error('KML no vàlid.')
 if(all(doc,'NetworkLink').length||all(doc,'GroundOverlay').length)throw Error('Cal un KML vectorial autònom sense capes remotes ni ràster.')
 for(let mark of all(doc,'Placemark')){
 let name=(all(mark,'name')[0]?.textContent.trim()||'Contorn KML').slice(0,120),style=all(mark,'styleUrl')[0]?.textContent||'',desc=(all(mark,'description')[0]?.textContent||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim().slice(0,550)
 let label=(name+' '+style).toLowerCase(),color=/red|vermell|roj[oa]/.test(label)?0:/orange|taronja|naranja/.test(label)?1:/yellow|groc|amarill/.test(label)?2:4
 for(let poly of all(mark,'Polygon')){
 let dates=kmlDates(mark);if(!temporal&&dates.begin)throw Error('Utilitza la importació de sèrie temporal.')
 if(out.length>=(temporal?500:20))throw Error('Màxim 20 polígons per fitxer.')
 let rings=['outerBoundaryIs','innerBoundaryIs'].flatMap(n=>all(poly,n)).map(b=>{
 let coords=all(b,'coordinates')[0]?.textContent.trim();if(!coords)throw Error('Falten coordenades.')
 let r=coords.split(/\s+/).map(v=>{let [x,y]=v.split(',');return [y?Number(y):NaN,x?Number(x):NaN]})
 if(r.length&&r[0].join()===r.at(-1).join())r.pop()
 total+=r.length;if(total>(temporal?65000:7000))throw Error('Massa vèrtexs. Simplifica la geometria a l’origen.')
 return validRing(r)})
 if(!rings.length||all(poly,'outerBoundaryIs').length!==1)throw Error('Manca el contorn exterior.')
 out.push({...dates,name,ref,color,desc,rings,kind:'KML extern',date:now()})}}
 if(!out.length)throw Error('No hi ha polígons. Exporta les zones com a KML amb Polygon, no KMZ ni línies.')
 return out}
