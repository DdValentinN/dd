/* Plan de sèche : aliments (valeurs pour 100 g crus, table Ciqual 2025 de l'Anses), recettes pour 1 portion, menus. */
/* id:[nom, kcal, prot, gluc, lip, fibres, rayon, €/kg estimé, {u:poids d'une unité, s:'singulier|pluriel', f:féculent, p:placard}] */
const FOOD={
poulet:['Filet de poulet',110,23.4,0,1.5,0,'Viande',9.5],
boeuf:['Bœuf haché 5 %',130,21.9,.3,4.6,0,'Viande',15],
porc:['Émincés de porc maigres',129,21.5,0,4.8,0,'Viande',9],
jambon:['Jambon blanc',113,21,.8,2.8,0,'Viande',9.5,{u:40,s:'tranche|tranches'}],
oeuf:['Œufs',140,12.8,.1,9.8,0,'Frais',4.6,{u:55,s:'œuf|œufs'}],
fb:['Fromage blanc 0 %',48,7.3,4.2,0,0,'Frais',2],
lait:['Lait demi-écrémé',48,3.5,5,1.6,0,'Frais',1.1],
creme:['Crème fraîche légère 15 %',163,2.8,4.5,15,0,'Frais',4],
emmental:['Emmental râpé',368,27.6,.6,28.2,0,'Frais',7.5],
mozza:['Mozzarella',227,16.5,.7,17.7,0,'Frais',6.5,{u:125,s:'boule|boules'}],
thon:['Thon au naturel, égoutté',127,24.8,3.7,1.5,0,'Épicerie',10.5,{u:112,s:'boîte|boîtes'}],
riz:['Riz basmati',351,7.1,78.4,.6,1.1,'Épicerie',2.2,{f:1}],
pates:['Pâtes',364,12,72.7,1.6,2.9,'Épicerie',1.5,{f:1}],
nouilles:['Nouilles chinoises aux œufs',371,11.9,71,3,4,'Épicerie',3,{f:1}],
lentilles:['Lentilles vertes sèches',327,25.1,44.5,1.8,16.4,'Épicerie',2.6,{f:1}],
hrouge:['Haricots rouges en boîte, égouttés',108,8.3,13,1,7,'Épicerie',3],
hvc:['Haricots verts en boîte, égouttés',23,1.3,2.1,.3,3.4,'Épicerie',2.6],
ppc:['Petits pois-carottes en boîte, égouttés',54,2.5,8.6,.4,3.1,'Épicerie',2.6],
avoine:['Flocons d’avoine',369,10.6,57.7,7.8,11.2,'Épicerie',2,{f:1}],
tomate:['Tomates concassées en boîte',23,1.2,3.6,0,1.8,'Épicerie',1.8],
amande:['Amandes',615,18.8,9.5,51.3,12.5,'Épicerie',11],
paincomplet:['Pain complet',234,8.7,41.2,1.7,7.3,'Boulangerie',3.2,{f:1}],
banane:['Banane',88,1.1,19.7,0,2.7,'Fruits et légumes',2,{u:120,s:'banane|bananes'}],
pomme:['Pomme',54,.2,11.6,.2,1.4,'Fruits et légumes',2.3,{u:150,s:'pomme|pommes'}],
clem:['Clémentines',46,.8,9.2,0,1.7,'Fruits et légumes',3,{u:70,s:'clémentine|clémentines'}],
poireau:['Poireaux',30,1.5,4.5,.3,1.8,'Fruits et légumes',2.3],
chou:['Chou blanc',26,1.1,3.9,.2,2.2,'Fruits et légumes',1.6],
carotte:['Carottes',30,.8,5.2,0,2.9,'Fruits et légumes',1.5],
oignon:['Oignon jaune',36,1.2,6.4,0,2.6,'Fruits et légumes',2],
whey:['Whey isolate',370,86,3,1.5,0,'Placard',0,{p:1,u:30,s:'dose|doses'}],
huile:['Huile d’olive',899,.2,0,99.9,0,'Placard',0,{p:1}],
soja:['Sauce soja',40,7.2,1.7,0,.9,'Placard',0,{p:1}],
miel:['Miel',331,.7,82.1,0,0,'Placard',0,{p:1}]};

/* k: petit-déj (pd), plat (pl), collation (co) ; lot: se prépare d'avance ; pl: dernière place dans le minutage */
/* k: petit-déj (pd), plat (pl), collation (co) */
const RECIPES={
nuit:{k:'pd',n:'Avoine de nuit à la pomme',ic:'apple',t:5,eq:'Bocal',veille:1,i:{avoine:65,fb:300,lait:60,pomme:75,amande:10},
 s:['La veille, mélange l’avoine, le fromage blanc et le lait dans un bocal.','Ajoute la demi-pomme râpée et les amandes.','Ferme et laisse au frigo toute la nuit. C’est prêt à emporter.'],c:'Prépare deux bocaux d’un coup, ils tiennent 48 h au frigo. Un peu de cannelle donne du goût sans calories.'},
bol:{k:'pd',n:'Bol fromage blanc, avoine et banane',ic:'banana',t:3,eq:'Bol',i:{fb:250,avoine:55,whey:15,banane:120,amande:8},
 s:['Mélange le fromage blanc et la whey dans un bol.','Ajoute les flocons d’avoine et la banane en rondelles.','Concasse les amandes par-dessus.'],c:'Laisse reposer 5 min, l’avoine devient plus moelleuse.'},
sale:{k:'pd',n:'Œufs brouillés, pain complet, fromage blanc',ic:'egg-fried',t:8,eq:'Poêle',i:{oeuf:165,paincomplet:90,fb:150,clem:70,huile:3},
 s:['Fais griller le pain.','Bats les 3 œufs avec du sel et du poivre.','Cuis-les à feu doux 2 à 3 min avec l’huile, en remuant.','Termine par le fromage blanc et la clémentine.'],c:'Pressé ? Fais des œufs durs la veille.'},
shake:{k:'co',n:'Shaker whey, banane, amandes',ic:'zap',t:2,eq:'Shaker',i:{whey:30,banane:120,amande:15},
 s:['Mélange la whey avec 250 ml d’eau froide.','Mange la banane et les amandes à côté.'],c:'Idéal 45 à 60 min avant ta séance de fin de journée.'},
blanc:{k:'co',n:'Fromage blanc, pomme et amandes',ic:'apple',t:3,eq:'Bol',i:{fb:300,pomme:150,miel:5,amande:12},
 s:['Coupe la pomme en dés.','Mélange avec le fromage blanc et le miel.','Ajoute les amandes.'],c:'Garde-le au frais jusqu’au moment de le manger.'},
bolo:{k:'pl',n:'Pâtes bolognaise',ic:'wheat',t:35,eq:'Sauteuse',i:{boeuf:100,pates:90,tomate:200,carotte:80,oignon:50,emmental:20,huile:5},
 s:['Râpe les carottes et émince les oignons.','Fais-les revenir 5 min avec l’huile.','Ajoute le bœuf et fais-le bien brunir, sans partie rosée.','Ajoute les tomates, de l’ail et de l’origan. Sale et laisse mijoter 15 min.','Cuis les pâtes 1 min de moins que l’indication, puis égoutte.','Mélange pâtes et sauce, mets en boîtes et ajoute l’emmental.'],c:'Réchauffe 2 min 30 au micro-ondes avec une cuillère d’eau.'},
paprika:{k:'pl',n:'Poulet crémeux au paprika, riz, haricots verts',ic:'drumstick',t:30,eq:'Poêle + casserole',i:{poulet:170,riz:80,hvc:200,creme:55,tomate:50,oignon:40,huile:5},
 s:['Lance la cuisson du riz.','Coupe le poulet en morceaux. Émince les oignons.','Saisis le poulet en deux fois avec l’huile, 6 à 8 min, jusqu’à ce qu’il soit blanc à cœur. Réserve-le.','Fais fondre les oignons 4 min, puis ajoute les tomates et 1 c. à soupe de paprika. Cuis 5 min.','Baisse le feu, ajoute la crème, sale et remets le poulet 2 min.','Réchauffe les haricots verts égouttés et répartis tout dans les boîtes.'],c:'Ajoute une cuillère d’eau avant de réchauffer, la sauce redevient crémeuse.'},
thon:{k:'pl',n:'Pâtes au thon, tomate et crème',ic:'fish',t:25,eq:'Sauteuse',i:{thon:112,pates:95,tomate:200,oignon:50,carotte:60,creme:50,huile:6},
 s:['Émince les oignons et râpe les carottes.','Fais-les revenir 6 min avec l’huile.','Ajoute les tomates et de l’origan, laisse mijoter 10 min.','Cuis les pâtes et égoutte-les.','Coupe le feu, ajoute la crème et le thon égoutté.','Mélange avec les pâtes et répartis dans les boîtes.'],c:'Goûte avant de saler, le thon l’est déjà.'},
dahl:{k:'pl',n:'Dahl de lentilles, riz, fromage blanc',ic:'bean',t:35,eq:'Cookeo ou casserole',i:{lentilles:110,riz:45,tomate:150,creme:45,oignon:50,carotte:60,fb:125,huile:6},
 s:['Émince les oignons et coupe les carottes en petits dés.','Fais-les revenir 5 min avec l’huile, 1 c. à soupe de curry et du cumin.','Ajoute les lentilles rincées, les tomates et 2,5 fois leur volume d’eau.','Cuis 12 min sous pression, ou 30 min à la casserole. Sale à la fin.','Ajoute la crème. Cuis le riz à part.','Répartis dans les boîtes. Le fromage blanc se mange en dessert.'],c:'Le dahl épaissit au frigo : ajoute un peu d’eau avant de réchauffer.'},
penne:{k:'pl',n:'Penne poulet, tomate, mozzarella',ic:'drumstick',t:30,eq:'Sauteuse',i:{poulet:150,pates:85,tomate:180,poireau:100,mozza:62.5,huile:3},
 s:['Coupe le poulet en morceaux et émince les poireaux.','Saisis le poulet avec l’huile 6 à 8 min, jusqu’à ce qu’il soit blanc à cœur. Réserve-le.','Fais fondre les poireaux 8 min dans la même sauteuse, avec un fond d’eau.','Ajoute les tomates et de l’origan, sale et laisse mijoter 10 min.','Cuis les penne 1 min de moins que l’indication.','Mélange tout et ajoute la mozzarella en dés dans les boîtes.'],c:'La mozzarella fond toute seule au micro-ondes.'},
porc:{k:'pl',n:'Porc miel-soja, riz, chou et carottes',ic:'soup',t:30,eq:'Wok',i:{porc:160,riz:85,chou:150,carotte:80,soja:15,miel:8,huile:9},
 s:['Lance la cuisson du riz.','Émince finement le chou et coupe les carottes en bâtonnets.','Saisis le porc à feu vif avec la moitié de l’huile, 5 à 6 min, jusqu’à ce qu’il soit cuit à cœur. Réserve-le.','Fais sauter les légumes 8 à 10 min avec le reste d’huile.','Remets le porc, ajoute la sauce soja, le miel et de l’ail. Mélange 2 min.','Répartis avec le riz dans les boîtes.'],c:'Ne sale pas : la sauce soja suffit largement.'},
gratin:{k:'pl',n:'Gratin de pâtes, thon et poireaux',ic:'fish',t:40,eq:'Four',i:{pates:80,thon:112,poireau:200,creme:60,tomate:50,emmental:25},
 s:['Préchauffe le four à 200 °C.','Émince les poireaux et fais-les fondre 10 min avec un fond d’eau.','Cuis les pâtes 2 min de moins que l’indication.','Mélange pâtes, poireaux, thon égoutté, crème et tomates. Poivre.','Verse dans un plat, parsème d’emmental et enfourne 15 min.','Laisse tiédir, coupe en parts égales et mets en boîtes.'],c:'Les pâtes un peu fermes ne ramollissent pas au réchauffage.'},
rizs:{k:'pl',n:'Riz sauté aux œufs, chou et petits pois',ic:'egg',t:25,eq:'Wok',i:{riz:85,oeuf:165,chou:120,carotte:60,ppc:130,soja:12,huile:3},
 s:['Cuis le riz, égoutte-le et étale-le pour qu’il sèche un peu.','Émince finement le chou et râpe les carottes.','Bats les œufs et cuis-les en omelette bien prise. Coupe-la en lanières.','Fais sauter le chou et les carottes 8 min avec l’huile.','Ajoute le riz, les petits pois-carottes égouttés et la sauce soja. Mélange 3 min à feu vif.','Ajoute l’omelette et répartis dans les boîtes.'],c:'Réchauffe jusqu’à ce que ce soit bien chaud partout.'},
chili:{k:'pl',n:'Chili de bœuf, riz',ic:'bean',t:35,eq:'Cookeo ou sauteuse',i:{boeuf:100,hrouge:150,tomate:200,carotte:60,oignon:50,riz:75,huile:5},
 s:['Émince les oignons et coupe les carottes en dés. Rince les haricots rouges.','Fais dorer oignons et carottes 5 min avec l’huile.','Ajoute le bœuf et fais-le bien brunir, sans partie rosée.','Ajoute les tomates, les haricots, du cumin, du paprika et du sel.','Cuis 10 min sous pression au Cookeo, ou 20 min à feu doux.','Cuis le riz à part et répartis dans les boîtes.'],c:'Encore meilleur le lendemain.'},
curry:{k:'pl',n:'Curry de poulet, riz, petits pois',ic:'drumstick',t:30,eq:'Cookeo ou sauteuse',i:{poulet:170,riz:70,ppc:150,tomate:120,creme:50,oignon:50,huile:6},
 s:['Coupe le poulet en cubes et émince les oignons.','Fais dorer les oignons 3 min avec l’huile, puis le poulet 5 min.','Ajoute 1 c. à soupe de curry et les tomates. Couvre et cuis 10 min, jusqu’à ce que le poulet soit cuit à cœur.','Ajoute les petits pois-carottes égouttés 3 min.','Coupe le feu et ajoute la crème.','Cuis le riz à part et répartis dans les boîtes.'],c:'La crème en fin de cuisson évite que la sauce tranche.'}};

/* Une semaine va du dimanche au samedi : m1 et d1 quatre jours, puis m2 et d2 trois jours. */
const MENUS=[
{n:'Semaine 1',m1:'bolo',d1:'paprika',m2:'thon',d2:'dahl'},
{n:'Semaine 2',m1:'penne',d1:'porc',m2:'gratin',d2:'rizs'}];
const PDJ=Array(7).fill('nuit'),/* le même tous les jours */
COL=Array(7).fill('shake'),
ANCHOR='2027-01-03';
/* Programme : [jour, nom, muscles, [exercice, séries, reps, repos, consigne]] ; les charges se notent dans Hevy. */
const SPORT=[
[1,'Push A','Pecs, épaules, triceps',[['Dips pectoraux','4','6-10','2:30','Arrête la descente quand le bras est parallèle au sol. En cas de douleur à l’épaule, fais des pompes sur poignées.'],['Développé incliné, haltères','3','8-12','2:30','1 s d’étirement en bas'],['Écarté à la machine','2','12-15','1:30','1 s bras ouverts'],['Élévation latérale à la poulie, un bras','3','12-15','1:00','Séries par bras'],['Extension triceps au-dessus de la tête','3','10-15','1:15','Coudes bien fléchis en bas']]],
[2,'Pull A','Dos, biceps, abdos',[['Tractions','4','5-8','2:30','Bras tendus en bas, élastique si tu passes sous 5'],['Rowing poulie, prise en V','3','8-12','2:00','Laisse les épaules partir vers l’avant'],['Tirage bras tendus, poulie','2','12-15','1:15','Étire bien en haut'],['Curl incliné, haltères','3','8-12','1:15','Bras tendus derrière le buste en bas'],['Tirage vers le visage','2','12-15','1:00','Coudes hauts, sans élan'],['Relevé de jambes suspendu','3','10-15','1:00','Enroule le bassin, sans balancer']]],
[4,'Legs','Cuisses, fessiers, mollets, abdos',[['Fentes bulgares, haltères','3','8-12','2:00','Séries par jambe'],['Soulevé de terre roumain','3','8-12','2:30','Hanches en arrière, dos plat'],['Presse à cuisses','3','10-15','2:00','Le bas du dos reste collé'],['Leg curl assis','3','10-15','1:30','Remonte en 3 s'],['Mollets, une jambe sur une marche','3','12-20','1:00','2 s talon en bas'],['Relevé de jambes, barres parallèles','3','10-15','1:00','Enroule le bassin en haut']]],
[5,'Push B','Pecs, épaules, triceps',[['Pompes sur poignées','4','8-20','2:00','Coudes à 45° du corps'],['Pompes piquées','3','6-12','2:00','Bassin haut, tête en avant des mains'],['Écarté à la poulie basse','3','12-15','1:15','1 s bras ouverts'],['Élévation latérale, haltères','4','12-20','1:00','Freine la descente'],['Extension triceps à la corde','3','12-15','1:00','Coudes fixes']]],
[6,'Pull B','Dos, biceps, arrière d’épaule, abdos',[['Tractions en supination','3','5-8','2:30','Paumes vers toi'],['Rowing inversé','3','8-12','1:30','Corps gainé, poitrine à la barre'],['Tirage bas, un bras à la fois','2','10-12','1:30','Laisse l’épaule partir vers l’avant'],['Curl marteau, haltères','3','10-12','1:15','Coudes fixes'],['Oiseau à la machine','3','12-20','1:00','Bras croisés devant au départ'],['Roue abdominale','3','6-12','1:15','Arrête avant que le dos se creuse']]]];
