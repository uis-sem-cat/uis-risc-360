function values(){let a=['lat','lon'].map(k=>el(k).value.trim().replace(',','.'));if(a.some(s=>!/^[-+]?\d+(\.\d+)?$/.test(s))||Math.abs(+a[0])>85||Math.abs(+a[1])>180){say('Coordenades no vàlides');return}return a.map(Number)}
mount59();if(location.hash==='#procediments')go(3,2);else if(location.hash==='#epi')go(3,5);else start66()
el('offline').textContent='Accés intern · Cal connexió.'