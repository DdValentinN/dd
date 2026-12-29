/* Programme Push / Pull / Legs : objectifs par exercice, repos adaptés, progression, rotation. */
/* [exercice, séries, reps min, reps max, repos en s, palier, consigne, poids du corps] */
const PPL=[['Push',[
['Dips Pectoraux',4,6,10,150,'ajoute 2,5 kg de lest','Buste penché, descends en 3 s, 1 s en bas',1],
['Développé Couché Incliné (Haltère)',3,8,12,150,'prends 2 kg de plus par haltère','1 s d’étirement en bas'],
['Pompes sur Poignées',3,10,20,90,'ajoute un disque de 5 kg sur le dos','Poitrine plus bas que les mains',1],
['Écarté (Machine)',2,12,15,90,'monte d’un cran','1 s bras ouverts'],
['Élévation Latérale Un Bras (Poulie)',3,12,15,60,'monte d’un cran','Séries par bras, main devant l’autre cuisse au départ'],
['Extension Triceps au-dessus de la Tête (Poulie)',3,10,15,75,'monte d’un cran','Léger pour commencer, coudes bien fléchis en bas']]],
['Pull',[
['Tractions',4,5,8,150,'ajoute 2,5 kg de lest','Bras tendus en bas, élastique si tu passes sous 5',1],
['Rowing Poulie Assis - Prise en V',3,8,12,120,'monte d’un cran','Laisse les épaules partir vers l’avant'],
['Rowing Inversé',3,8,12,90,'surélève les pieds','Corps gainé, poitrine à la barre',1],
['Tirage Poitrine Bras Tendus (Poulie)',2,12,15,75,'monte d’un cran','Étire en haut, bras presque tendus'],
['Curl Incliné Assis (Haltère)',3,8,12,75,'prends 2 kg de plus par haltère','Bras tendus derrière le buste en bas'],
['Tirage vers le Visage',2,12,15,60,'monte d’un cran','Coudes hauts, sans élan'],
['Relevé de Jambes Suspendu',3,10,15,60,'tends plus les jambes','Enroule le bassin, sans balancer',1]]],
['Legs',[
['Squat Bulgare (Haltère)',3,8,12,120,'prends 2 kg de plus par haltère','Séries par jambe, genou arrière près du sol',1],
['Soulevé de Terre Roumain (Barre)',3,8,12,150,'ajoute 5 kg','Hanches en arrière, dos plat, descends en 3 s'],
['Presse à Cuisses',3,10,15,120,'ajoute 10 kg','Descends tant que le bas du dos reste collé'],
['Leg Curl Assis (Machine)',3,10,15,90,'monte d’un cran','Buste penché en avant, remonte en 3 s'],
['Extension Mollets Debout',3,12,20,60,'tiens un haltère','Une jambe sur une marche, 2 s talon en bas',1],
['Relevé de Jambe Barres Parallèles',3,10,15,60,'tends plus les jambes','Enroule le bassin en haut',1]]]];
const pplOf=n=>PPL.findIndex(p=>p[0]===n);
/* ajouté une seule fois ; supprimé par l'utilisateur, il ne revient pas */
function pplSeed(){if(!prof()||!shown||S.d['rout-ppl1'])return;PPL.forEach(([n,X],i)=>save('rout-ppl'+(i+1),{n,o:i-3,c:today(),x:X.map(([n,s,lo,hi,rs,up,tip,bw])=>({n,sets:Array.from({length:s},()=>({})),g:{lo,hi,rs,up,tip,...(bw?{bw}:{}),c:today()}}))}));if(tab==='seances')render()}
setInterval(pplSeed,1000);
pplNx=()=>{const R=routs().filter(r=>/^rout-ppl\d$/.test(r.key));if(!R.length)return null;const w=workouts().find(w=>w.d>=(R[0].c||'')&&R.some(r=>r.n===w.t));return w?R[(R.findIndex(r=>r.n===w.t)+1)%R.length]:R[0]};
goalHtml=(x,p)=>{const g=x.g;if(!g)return'';const L=(p?.x.sets||[]).filter(s=>s.y!=='w'),old=!p||p.d<g.c,w=L[0]?.w,top=!old&&L.length>=x.sets.filter(s=>s.y!=='w').length&&L.every(s=>(s.r||0)>=g.hi);
 return`<div class="goal"><b>${x.sets.filter(s=>s.y!=='w').length} × ${g.lo}-${g.hi}</b><span>repos ${mmss(g.rs)}</span><p>${E(g.tip)}.</p>${top?`<p class="up">${I('trending-up',17)}Palier atteint : ${E(g.up)}.</p>`:old&&(w||g.bw)?`<p class="up">${w?`Pour commencer : ${N(w,1)} kg.`:/Bulgare/.test(x.n)?'Pour commencer : 2 × 8 à 10 kg.':'Pour commencer : sans lest.'}</p>`:''}</div>`};
