/* Version installée : tout reste sur le téléphone, sans compte et sans service payant. */
{
const downloads={async save({filename,data}){const f=new File([data],filename,{type:filename.endsWith('.csv')?'text/csv':'application/json'});if(navigator.canShare?.({files:[f]}))return navigator.share({files:[f]});const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}};
window.claude={use:async n=>n==='downloads'?downloads:null};
window.PWA={card:()=>''};
document.addEventListener('DOMContentLoaded',()=>{
 if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});navigator.storage?.persist?.();
 const app=matchMedia('(display-mode:standalone)').matches||navigator.standalone,phone=/iPhone|iPad|Android/.test(navigator.userAgent);let skip=false;try{skip=!!sessionStorage.getItem('web')}catch{}
 if(!app&&phone&&!skip){const d=document.createElement('div');d.id='inst';d.innerHTML=`<img src="build-192.png" alt="" width="104" height="104" style="border-radius:25px;box-shadow:0 18px 44px -12px #0006"><h1 style="font-size:32px">Installe Build</h1><p class="mut">Elle aura son icône, s’ouvrira en plein écran et marchera hors ligne.</p><ol><li>${ti('share')}Touche Partager dans Safari</li><li>${ti('plus')}Choisis « Sur l’écran d’accueil »</li><li>${ti('check','--L')}Ouvre Build depuis son icône</li></ol><button class="mut" id="skip">Continuer dans le navigateur</button>`;document.body.append(d);$('skip').onclick=()=>{try{sessionStorage.setItem('web',1)}catch{}d.remove()}}});
}
