/* Installation et mises à jour. */
{let reg=null,t=0,due=0,back=performance.now();
const chk=()=>{if(reg&&Date.now()-t>3e4){t=Date.now();reg.update().catch(()=>{})}},free=()=>!dlg.open&&!/INPUT/.test(document.activeElement?.tagName);
window.PWA={v:'12',async maj(b){b.disabled=true;try{const s=await(await fetch('sw.js?n='+Date.now(),{cache:'no-store'})).text(),v=s.match(/seche-(\d+)/)?.[1];if(v===PWA.v){toast('Tu as déjà la dernière version');b.disabled=false;return}toast('Mise à jour en cours…');await reg?.update();setTimeout(()=>location.reload(),6000)}catch{toast('Pas de réseau, réessaie plus tard');b.disabled=false}}};
if(tab==='moi')render();
if('serviceWorker'in navigator){const had=!!navigator.serviceWorker.controller;navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{reg=r;t=Date.now()}).catch(()=>{});
navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had)return;due=1;if(free()&&performance.now()-back<25000)location.reload()})}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){back=performance.now();chk()}else if(due&&free())location.reload()});
navigator.storage?.persist?.();
const app=matchMedia('(display-mode:standalone)').matches||navigator.standalone;let skip=false;try{skip=!!sessionStorage.getItem('web')}catch{}
if(!app&&/iPhone|iPad|Android/.test(navigator.userAgent)&&!skip){const d=document.createElement('div');d.id='inst';d.innerHTML=`<img src="build-192.png" alt="" width="104" height="104" style="border-radius:25px"><h1>Installe Build</h1><p class="mut">L’appli s’ouvrira en plein écran et marchera hors ligne.</p><ul style="list-style:none;padding:0"><li>${I('share')}Touche Partager dans Safari</li><li>${I('plus')}Choisis « Sur l’écran d’accueil »</li><li>${I('check')}Ouvre Build depuis son icône</li></ul><button class="btn alt">Continuer dans le navigateur</button>`;document.body.append(d);d.lastChild.onclick=()=>{try{sessionStorage.setItem('web',1)}catch{}d.remove()}}}
