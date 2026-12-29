/* Programme Push / Pull / Legs : objectifs par exercice, repos adaptés, progression, rotation. */
/* [exercice, séries, reps min, reps max, repos en s, palier, consigne, poids du corps] */
const PPL=[['Push A',[
['Dips Pectoraux',4,6,10,150,'ajoute 2,5 kg de lest','Buste penché, descends en 3 s, 1 s en bas',1],
['Développé Couché Incliné (Haltère)',3,8,12,150,'prends 2 kg de plus par haltère','1 s d’étirement en bas'],
['Écarté (Machine)',2,12,15,90,'monte d’un cran','1 s bras ouverts'],
['Élévation Latérale Un Bras (Poulie)',3,12,15,60,'monte d’un cran','Séries par bras, main devant l’autre cuisse au départ'],
['Extension Triceps au-dessus de la Tête (Poulie)',3,10,15,75,'monte d’un cran','Coudes bien fléchis en bas, 1 s d’étirement']]],
['Pull A',[
['Tractions',4,5,8,150,'ajoute 2,5 kg de lest','Bras tendus en bas, élastique si tu passes sous 5',1],
['Rowing Poulie Assis - Prise en V',3,8,12,120,'monte d’un cran','Laisse les épaules partir vers l’avant'],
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
['Relevé de Jambe Barres Parallèles',3,10,15,60,'tends plus les jambes','Enroule le bassin en haut',1]]],
['Push B',[
['Pompes sur Poignées',4,8,20,120,'ajoute un disque de 5 kg sur le dos','Poitrine plus bas que les mains',1],
['Pompes Piquées',3,6,12,120,'surélève les pieds','Bassin haut, tête en avant des mains en bas',1],
['Écartés Poulie Basse',3,12,15,75,'monte d’un cran','Mains vers le haut, 1 s bras ouverts'],
['Élévation Latérale (Haltère)',4,12,20,60,'prends 1 à 2 kg de plus par haltère','Sans élan, freine la descente'],
['Extension Triceps Corde',3,12,15,60,'monte d’un cran','Coudes fixes, tends complètement']]],
['Pull B',[
['Tractions Prise Supination',3,5,8,150,'ajoute 2,5 kg de lest','Paumes vers toi, bras tendus en bas',1],
['Rowing Inversé',3,8,12,90,'surélève les pieds','Corps gainé, poitrine à la barre',1],
['Tirage bas iso-latéral',2,10,12,90,'monte d’un cran','Laisse l’épaule partir vers l’avant'],
['Curl Marteau (Haltère)',3,10,12,75,'prends 2 kg de plus par haltère','Coudes fixes, descends en 3 s'],
['Oiseau (Machine)',3,12,20,60,'monte d’un cran','Bras croisés devant au départ'],
['Roue Abdominale',3,6,12,75,'va plus loin','À genoux, ventre serré, arrête avant que le dos se creuse',1]]]];
const pplOf=n=>PPL.findIndex(p=>p[0]===n);
/* ajouté une seule fois ; supprimé par l'utilisateur, il ne revient pas */
function pplSeed(){if(!prof()||!shown||S.d['rout-ppl5'])return;PPL.forEach(([n,X],i)=>save('rout-ppl'+(i+1),{n,o:i-9,c:today(),x:X.map(([n,s,lo,hi,rs,up,tip,bw])=>({n,sets:Array.from({length:s},()=>({})),g:{lo,hi,rs,up,tip,...(bw?{bw}:{}),c:today()}}))}));if(tab==='seances')render()}
setInterval(pplSeed,1000);
pplNx=()=>{const R=routs().filter(r=>/^rout-ppl\d$/.test(r.key));if(!R.length)return null;const w=workouts().find(w=>w.d>=(R[0].c||'')&&R.some(r=>r.n===w.t));return w?R[(R.findIndex(r=>r.n===w.t)+1)%R.length]:R[0]};
/* deux semaines de reprise : une série de moins par exercice */
const easy=g=>g&&today()<plus(g.c,14);
{const s0=wStart;wStart=(t,xs)=>s0(t,(xs||[]).map(x=>{const g=x.g||routs().find(r=>r.n===t)?.x.find(q=>q.n===x.n)?.g;return easy(g)&&x.sets.length>2&&x.sets.length>=PPL.flatMap(p=>p[1]).find(q=>q[0]===x.n)?.[1]?{...x,sets:x.sets.slice(0,-1)}:x}))}
goalHtml=(x,p)=>{const g=x.g;if(!g)return'';const L=(p?.x.sets||[]).filter(s=>s.y!=='w'),old=!p||p.d<g.c,w=L[0]?.w,top=!old&&L.length>=x.sets.filter(s=>s.y!=='w').length&&L.every(s=>(s.r||0)>=g.hi);
 return`<div class="goal"><b>${x.sets.filter(s=>s.y!=='w').length} × ${g.lo}-${g.hi}</b><span>repos ${mmss(g.rs)}${easy(g)?' · semaines de reprise':''}</span><p>${E(g.tip)}.</p>${top?`<p class="up">${I('trending-up',17)}Palier atteint : ${E(g.up)}.</p>`:old&&(w||g.bw)?`<p class="up">${w?`Pour commencer : ${N(w,1)} kg.`:/Bulgare/.test(x.n)?'Pour commencer : 2 × 8 à 10 kg.':'Pour commencer : sans lest.'}</p>`:''}</div>`};
