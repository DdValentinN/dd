/* ---------- démarrage ---------- */
foodsP.then(()=>{if($('q'))showRes($('q').value)});
const T0=performance.now(),busyUI=()=>$('dlg').open||$('story').open||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);
let shown=false;const show=()=>{if(shown)return;shown=true;setTimeout(()=>{hideSplash();render(1)},CALM?0:Math.max(0,1350-(performance.now()-T0)))};
const start=d=>{if(d?.tab){tab=d.tab;Object.assign(C,d.C)}if(prof())show()};
try{window.claude?.hot?.snapshot(()=>({tab,C}))}catch{}
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data);
const giveUp=setTimeout(show,10000);
(async()=>{const use=n=>window.claude?.use?window.claude.use(n).catch(()=>null):Promise.resolve(null),again=()=>{if(shown&&prof()&&!busyUI())render()};
 use('sample').then(async s=>{if(!s)return;sample=s;const l=await s.limits().catch(()=>null);imgOK=!!l?.images;webOK=!!l?.webSearch;again()});use('mcp').then(m=>{if(!m)return;mcp=m;if(tab==='seances')again();const go=()=>shown&&col?hvAuto():setTimeout(go,1500);go()});use('downloads').then(x=>{dls=x;if(tab==='corps')again()});
 const[db,user]=await Promise.all([use('db'),use('user')]),id=user&&await user.id();if(!db||!id){setSync('none');clearTimeout(giveUp);show();return}
 const c=db.collection('data/users/'+id);
 c.onSnapshot(s=>{const live=!s.metadata?.fromCache;let ch=0;for(const x of s.docs){const o=structuredClone(x.data()),l=S.d[x.id];if(l&&(S.dirty[x.id]?(l.u||0)>=(o.u||0):l.u===o.u))continue;S.d[x.id]=o;delete S.dirty[x.id];ch=1}
  if(live){if(!col){col=c;const on=new Set(s.docs.map(x=>x.id));for(const k in S.d)if(!on.has(k))S.dirty[k]=1}setSync('ok');flushAll();if(!LV&&S.d.live?.l&&Date.now()-S.d.live.u<432e5){LV=S.d.live.l;tick()}clearTimeout(giveUp)}keep();if(live&&!shown)show();else if(shown&&ch&&(!prof()||!busyUI()))render()},()=>{setSync('err');clearTimeout(giveUp);show()})})();
