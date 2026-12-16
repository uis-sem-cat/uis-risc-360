function values(){let a=['lat','lon'].map(k=>el(k).value.trim().replace(',','.'));if(a.some(s=>!/^[-+]?\d+(\.\d+)?$/.test(s))||Math.abs(+a[0])>85||Math.abs(+a[1])>180){say('Coordenades no vàlides');return}return a.map(Number)}
mount59();go(2)
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>el('offline').textContent='Interfície en memòria cau. Mapes i dades externes requereixen xarxa.').catch(()=>el('offline').textContent='Sense garantia de memòria cau.')
