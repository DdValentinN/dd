const $=i=>document.getElementById(i),E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),N=(x,d=0)=>(+x||0).toLocaleString('fr-FR',{maximumFractionDigits:d}).replace(/\u202f/g,'\u00a0'),num=v=>{const x=parseFloat(String(v).replace(',','.'));return isFinite(x)?x:null},cl=(x,a,b)=>Math.min(b,Math.max(a,x)),uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),D=s=>{const[a,b,c]=s.split('-');return new Date(a,b-1,c,12)},plus=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return iso(d)},today=()=>iso(new Date()),fd=(s,o)=>D(s).toLocaleDateString('fr-FR',o),gap=(a,b)=>Math.round((D(b)-D(a))/864e5),monday=s=>plus(s,-((D(s).getDay()+6)%7));
const norm=s=>String(s).toLowerCase().replace(/œ/g,'oe').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const MEALS=['Petit-déjeuner','Déjeuner','Collation','Dîner'],KG=7700;
const SPORT=[['Muscu',4.5],['Marche',3.5],['Course à pied',9.5],['Vélo',7],['HIIT / circuit',8],['Football',7],['Natation',6],['Rameur',7]];

/* ---------- stockage : local tout de suite, compte Claude ensuite ---------- */
let S={d:{},dirty:{}},col=null,sync='wait',sample=null,imgOK=false,webOK=false,dls=null,ready=false;
try{const x=JSON.parse(localStorage.getItem('seche1'));if(x?.d)S=x}catch{}
const keep=()=>{try{localStorage.setItem('seche1',JSON.stringify(S))}catch{}};
const busy={};
async function flush(k){if(!col||busy[k]||!S.dirty[k])return;busy[k]=1;const o=S.d[k],u=o.u;try{await col.doc(k).set(JSON.parse(JSON.stringify(o)));if(S.d[k].u===u)delete S.dirty[k];setSync('ok')}catch{setSync('err')}busy[k]=0;keep();if(S.dirty[k]&&sync==='ok')flush(k)}
async function flushAll(){for(const k of Object.keys(S.dirty))await flush(k)}
const tm={};function save(k,o){o.u=Date.now();S.d[k]=o;S.dirty[k]=1;keep();clearTimeout(tm[k]);tm[k]=setTimeout(()=>flush(k),500)}
function setSync(s){sync=s;const e=$('sync');if(e)e.textContent=syncTxt()}
const syncTxt=()=>({wait:'Connexion à ton compte…',ok:'Enregistré sur ton compte Claude.',err:'Enregistré sur ce téléphone, envoi vers ton compte en attente.',none:'Enregistré sur ce téléphone seulement.'})[sync];
const prof=()=>S.d.profile,day=d=>S.d['day-'+d]||{items:[],sport:[]},list=p=>Object.entries(S.d).filter(([k,v])=>k.startsWith(p)&&!v.del).map(([k,v])=>({key:k,...v}));
function edit(d,fn){const o=structuredClone(day(d));o.items??=[];o.sport??=[];fn(o);const t=targets();o.base=d===today()||o.base==null?t.base:o.base;o.tgt=d===today()||o.tgt==null?t.k:o.tgt;save('day-'+d,o)}

/* ---------- calculs ---------- */
const val=(it,i)=>(it.v?.[i]||0)*it.g/100;
const tot=items=>Array.from({length:8},(_,i)=>(items||[]).reduce((a,x)=>a+val(x,i),0));
const wdays=()=>Object.keys(S.d).filter(k=>k.startsWith('day-')).map(k=>k.slice(4)).sort();
const meas=f=>wdays().filter(d=>day(d)[f]).map(d=>[d,day(d)[f]]);
function trend(){let t=null,p=null;return meas('w').map(([d,w])=>{t=t==null?w:t+(w-t)*(1-Math.pow(.86,gap(p,d)));p=d;return[d,w,t]})}
const lastM=f=>meas(f).at(-1)?.[1]??null;
const curW=()=>{const t=trend();return t.length?t.at(-1)[2]:prof()?.w||75};
function targets(p=prof(),w=curW()){if(!p)return{k:2000,p:150,c:200,f:65,base:2300,m:2300,bmr:1700,def:0};
 const hm=p.h/100,bmi=w/hm/hm,bf=lastM('bf'),bmr=bf?370+21.6*w*(1-bf/100):10*w+6.25*p.h-5*p.age+(p.sex==='f'?-161:5);
 const base=bmr*p.act+(p.adj||0),sp=(p.ses||0)*(p.min||60)/60*3.5*w/7,m=base+sp;let rate=p.rate,note='';
 if(p.age<18&&rate){rate=0;note='Avant 18 ans, l’appli reste au maintien : un déficit se décide avec un médecin.'}
 if(bmi<18.5&&rate){rate=0;note='Ton IMC est sous 18,5 : l’appli reste au maintien. Parles-en à un médecin.'}
 const floor=Math.max(bmr,p.sex==='f'?1300:1600);let def=Math.min(rate/100*w*KG/7,m*.25);
 if(m-def<floor){def=Math.max(0,m-floor);if(rate)note='Déficit limité pour ne pas descendre sous ton métabolisme de base.'}
 const k=Math.round((m-def)/10)*10,wr=Math.min(w,30*hm*hm),pr=Math.round(p.pk*wr);let f=.8*wr;if((k-4*pr-9*f)/4<90)f=.65*wr;
 return{k,p:pr,f:Math.round(f),c:Math.max(0,Math.round((k-4*pr-9*f)/4)),base:Math.round(base),m:Math.round(m),bmr:Math.round(bmr),def:Math.round(m-k),bmi,note}}
const sportK=o=>(o.sport||[]).reduce((a,s)=>a+s.k,0);
function bil(d){const o=day(d),t=tot(o.items),out=(o.base??targets().base)+sportK(o)+autoK(d,o),ok=o.done===true||(d<today()&&o.done!==false&&t[0]>=1000);return{d,o,t,out,bal:out-t[0],ok,any:(o.items||[]).length>0}}
function week(m){const ds=Array.from({length:7},(_,i)=>bil(plus(m,i))),c=ds.filter(x=>x.ok),n=c.length;return{ds,c,n,sum:c.reduce((a,x)=>a+x.bal,0),avg:i=>n?c.reduce((a,x)=>a+x.t[i],0)/n:0,out:n?c.reduce((a,x)=>a+x.out,0)/n:0}}
function streak(){let d=today(),n=0;if(!bil(d).any)d=plus(d,-1);while(bil(d).any&&n<999){n++;d=plus(d,-1)}return n}
function slope(a){const n=a.length,x=a.map(q=>gap(a[0][0],q[0])),y=a.map(q=>q[1]),mx=x.reduce((s,v)=>s+v,0)/n,my=y.reduce((s,v)=>s+v,0)/n;const den=x.reduce((s,v)=>s+(v-mx)**2,0);return den?x.reduce((s,v,i)=>s+(v-mx)*(y[i]-my),0)/den:0}
function adapt(){const p=prof(),from=[plus(today(),-28),p.adjD||''].sort().at(-1),c=wdays().filter(d=>d>=from&&d<today()).map(bil).filter(x=>x.ok),w=meas('w').filter(x=>x[0]>=from);const span=w.length>1?gap(w[0][0],w.at(-1)[0]):0;
 if(c.length<14||w.length<5||span<14)return{need:`Il me faut 14 jours complets et 5 pesées sur 2 semaines. Pour l’instant : ${c.length} jour${c.length>1?'s':''}, ${w.length} pesée${w.length>1?'s':''}.`};
 const eat=c.reduce((a,x)=>a+x.t[0],0)/c.length,out=c.reduce((a,x)=>a+x.out,0)/c.length,s=slope(w),real=eat-s*KG;return{eat,out,real,s,diff:cl(Math.round((real-out)/10)*10,-400,400)}}
const navy=(p,o)=>{if(!o.wa||!o.ne)return null;let r;if(p.sex==='f'){if(!o.hi)return null;r=495/(1.29579-.35004*Math.log10(o.wa+o.hi-o.ne)+.221*Math.log10(p.h))-450}else r=o.wa>o.ne?495/(1.0324-.19077*Math.log10(o.wa-o.ne)+.15456*Math.log10(p.h))-450:NaN;return r>2&&r<60?r:null};

/* ---------- conseils calculés ---------- */
function advice(w){const p=prof(),W=curW(),t=targets(),a=[];if(!w.n)return a;const P=w.avg(1),F=w.avg(4),sat=w.avg(6)*9/(w.avg(0)||1)*100,def=w.sum/w.n;
 const add=(ok,h,x)=>a.push([ok,h,x]);
 if(p.rate&&t.def){if(def>W*.01*KG/7)add(0,'Déficit trop fort',`Tu es à ${N(def)} kcal par jour, soit plus de 1 % de ton poids par semaine. C’est là que le muscle part avec le gras : remonte d’environ ${N(def-t.def)} kcal par jour.`);
 else if(def<0)add(0,'Semaine en surplus',`${N(-def)} kcal de trop par jour en moyenne. Regarde d’abord les huiles, sauces, fromages et boissons : c’est là que ça se joue le plus vite.`);
 else if(def<t.def*.6)add(0,'Déficit un peu court',`${N(def)} kcal par jour pour ${N(t.def)} visées. Retire ${N(t.def-def)} kcal par jour, par exemple une cuillère d’huile et une portion de féculents.`);
 else add(1,'Rythme de sèche tenu',`${N(def)} kcal de déficit par jour, pour ${N(t.def)} visées.`)}
 const pk=P/W;add(pk>=1.8,pk>=1.8?'Assez de protéines':'Protéines trop basses',pk>=1.8?`${N(P)} g par jour, soit ${N(pk,1)} g/kg. Ça protège ton muscle.`:`${N(P)} g par jour, soit ${N(pk,1)} g/kg. Vise ${t.p} g : ajoute par exemple 150 g de poulet, 2 pots de skyr ou une dose de whey.`);
 add(F>=25,F>=25?'Fibres au rendez-vous':'Pas assez de fibres',`${N(F)} g par jour, repère Anses : 30 g.${F<25?' Ajoute 200 g de légumes au dîner et des légumineuses deux fois par semaine : tu auras aussi moins faim.':''}`);
 if(sat>12)add(0,'Beaucoup de graisses saturées',`${N(sat)} % de tes calories, repère Anses : 12 % au plus. Passe à la crème 15 % et au steak haché 5 %.`);
 if(w.avg(7)>6)add(0,'Trop de sel',`${N(w.avg(7),1)} g par jour (l’OMS conseille moins de 5 g). Le sel retient l’eau et peut masquer ta perte sur la balance.`);
 const we=w.c.filter(x=>[0,6].includes(D(x.d).getDay())),wd=w.c.filter(x=>!we.includes(x));if(we.length&&wd.length>1){const m=q=>q.reduce((s,x)=>s+x.t[0],0)/q.length,g=m(we)-m(wd);if(g>400)add(0,'Le week-end fait la différence',`Tu manges ${N(g)} kcal de plus par jour le week-end. Garde un repas plaisir, mais assure les protéines aux autres repas.`)}
 if(w.n<5&&w.ds[6].d<today())add(0,'Semaine incomplète',`Seulement ${w.n} jours complets : le bilan est à prendre avec prudence.`);
 return a.sort((x,y)=>x[0]-y[0])}

/* ---------- aliments ---------- */
let FD=[];const VK=[2,3,4,5,6,7,8,9];
const foodsP=fetch('aliments.json').then(r=>r.json()).then(a=>{FD=a.map(r=>({id:r[0],n:r[1],v:VK.map(i=>r[i]||0),al:r[10],po:r[11],q:norm(r[1]+' '+(r[10]||''))}))}).catch(()=>{});
function recents(){const m=new Map;for(const d of wdays().reverse().slice(0,40))for(const x of day(d).items||[]){const k=norm(x.n);m.has(k)?m.get(k).c++:m.set(k,{n:x.n,v:x.v,g:x.g,po:[['Comme la dernière fois',x.g],...(x.po||[]).filter(q=>q[0]!=='Comme la dernière fois')],c:1})}return[...m.values()]}
function find(q){const T=norm(q).split(/\s+/).filter(Boolean),own=[...list('food-').map(x=>({...x,own:1})),...list('meal-').map(mealFood)],R=recents();if(!T.length)return[...R.sort((a,b)=>b.c-a.c).slice(0,25)];const seen=new Set,o=[];
 const go=(a,b)=>{for(const x of a){const s=x.q||norm(x.n);const z=' '+s.replace(/[,'’()\/-]+/g,' ');if(!T.every(t=>z.includes(' '+t)))continue;const ws=s.split(/[\s,'’()]+/),sc=b+(x.al?40:0)+(T.every(t=>ws.includes(t))?25:0)+(s.startsWith(T[0])?15:0)+(x.al&&norm(x.al).startsWith(T[0])?18:0)-s.length/8-(/preemball|surgele/.test(s)?14:0)-(/\bcrue?s?\b/.test(s)&&!/tomate|carotte|chair|fraise|concombre|salade/.test(s)?9:0);o.push([sc,x])}};go(own,120);go(R,70);go(FD,0);
 return o.sort((a,b)=>b[0]-a[0]).map(x=>x[1]).filter(x=>{const k=norm(x.n);return seen.has(k)?0:seen.add(k)}).slice(0,40)}
const mealFood=m=>{const t=tot(m.items),g=m.items.reduce((a,x)=>a+x.g,0)||1;return{key:m.key,n:m.n,meal:1,v:t.map(x=>x/g*100),po:[['1 portion',g/(m.parts||1)],['1/2 portion',g/(m.parts||1)/2]]}};

/* ---------- IA ---------- */
let ctl=null,ai=null;const errT=e=>({rate_limited:'Limite d’utilisation atteinte, réessaie plus tard.',not_granted:'Tu n’as pas autorisé l’accès à Claude. Recharge la page pour changer d’avis.',image_rejected:'Photo illisible, essaie en JPEG ou PNG.',refused:'Claude n’a pas pu répondre à cette demande.',cancelled:''})[e?.code]??'Ça n’a pas marché. Réessaie.';
const RULE='Tu parles français, tu tutoies, tu es un expert en nutrition du sport et en sèche. Sois concret, chiffré, sans culpabiliser et sans flatterie. Tu n’es pas un professionnel de santé. Ne propose jamais de manger sous l’objectif calorique donné, ni jeûne prolongé, ni brûleurs de graisse, ni diurétiques. Si tu repères des signes de trouble alimentaire ou un problème de santé, arrête les conseils chiffrés et oriente vers un médecin. Pas de Markdown, pas de tableau.';
function ctx(){const p=prof(),t=targets(),b=bil(today()),w=[6,5,4,3,2,1].map(i=>bil(plus(today(),-i))).filter(x=>x.any);return`Profil : ${p.sex==='f'?'femme':'homme'}, ${p.age} ans, ${p.h} cm, ${N(curW(),1)} kg, ${lastM('bf')?'masse grasse '+N(lastM('bf'),1)+' %, ':''}vise ${p.goal} kg. ${p.ses} séances par semaine. Goûts et contraintes : ${p.like||'aucun'}.
Objectif du jour : ${t.k} kcal, P ${t.p} g, G ${t.c} g, L ${t.f} g. Dépense estimée ${t.m} kcal.
Aujourd’hui déjà mangé : ${N(b.t[0])} kcal, P ${N(b.t[1])}, G ${N(b.t[2])}, L ${N(b.t[3])} (${(b.o.items||[]).map(x=>x.n+' '+N(x.g)+' g').join(' ; ').slice(0,1500)||'rien'}).
Séances de muscu sur 14 jours : ${workouts().filter(x=>x.d>=plus(today(),-14)).map(x=>`${x.d} ${x.t} (${x.min} min, ${x.sets} séries, ${N(x.vol)} kg soulevés)`).join(' ; ')||'aucune importée'}.
Jours récents : ${w.map(x=>`${x.d}${x.ok?'':' (incomplet)'} ${N(x.t[0])} kcal mangées, ${N(x.out)} dépensées, P ${N(x.t[1])}, fibres ${N(x.t[4])}`).join(' | ')||'aucun'}.`}
const SHAPE='{"nom":"nom court du plat","aliments":[{"nom":"Poulet grillé","g":150,"kcal":212,"p":45,"gl":0,"l":3,"fib":0,"suc":0,"sat":0.9,"sel":0.2}],"remarque":"une phrase sur la principale incertitude"}';
function clean(a){return(Array.isArray(a)?a:[]).slice(0,20).map(x=>{const g=cl(num(x?.g)||0,0,3000);if(!g||!x.nom)return null;let v=['kcal','p','gl','l','fib','suc','sat','sel'].map(k=>Math.max(0,num(x[k])||0)/g*100);const at=4*v[1]+4*v[2]+9*v[3];if(v[0]<at*.75)v[0]=at;if(v[0]>902||v[1]+v[2]+v[3]>104)return null;return{n:String(x.nom).slice(0,90),g,v,on:true}}).filter(Boolean)}
