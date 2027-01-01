/* Plan de sèche : aliments (valeurs pour 100 g crus, table Ciqual 2025 de l'Anses), recettes pour 1 portion, menus. */
/* id:[nom, kcal, prot, gluc, lip, fibres, rayon, €/kg estimé, {u:poids d'une unité, s:'singulier|pluriel', f:féculent, p:placard}] */
const FOOD={
poulet:['Filet de poulet',110,23.4,0,1.5,0,'Viande',9.5],
boeuf:['Bœuf haché 5 %',130,21.9,.3,4.6,0,'Viande',22],
porc:['Émincés de porc maigres',129,21.5,0,4.8,0,'Viande',10],
jambon:['Jambon blanc',113,21,.8,2.8,0,'Viande',11,{u:50,s:'tranche|tranches'}],
oeuf:['Œufs',140,12.8,.1,9.8,0,'Frais',4.6,{u:55,s:'œuf|œufs'}],
fb:['Fromage blanc 0 %',48,7.3,4.2,0,0,'Frais',2.2],
lait:['Lait demi-écrémé',48,3.5,5,1.6,0,'Frais',1.1],
creme:['Crème liquide légère 15 %',173,3,4.3,16,0,'Frais',3,{u:200,s:'brique de 20 cl|briques de 20 cl'}],
emmental:['Emmental râpé',368,27.6,.6,28.2,0,'Frais',7.5],
mozza:['Mozzarella',227,16.5,.7,17.7,0,'Frais',6.5,{u:125,s:'boule|boules'}],
riz:['Riz basmati',351,7.1,78.4,.6,1.1,'Épicerie',2.2,{f:1}],
pates:['Pâtes',364,12,72.7,1.6,2.9,'Épicerie',1.5,{f:1}],
nouilles:['Nouilles chinoises aux œufs',371,11.9,71,3,4,'Épicerie',3,{f:1}],
lentilles:['Lentilles vertes sèches',327,25.1,44.5,1.8,16.4,'Épicerie',2.6,{f:1}],
hrouge:['Haricots rouges en boîte, égouttés',108,8.3,13,1,7,'Épicerie',3],
ppois:['Petits pois en boîte, égouttés',92,4.9,13.7,.8,5.8,'Épicerie',3.5],
pousses:['Pousses de soja en boîte, égouttées',22,1.5,2.6,.1,1.8,'Épicerie',5],
pchiche:['Pois chiches en boîte, égouttés',122,6.7,15,2.7,5.5,'Épicerie',5],
ppc:['Petits pois-carottes en boîte, égouttés',54,2.5,8.6,.4,3.1,'Épicerie',2.6],
avoine:['Flocons d’avoine',369,10.6,57.7,7.8,11.2,'Épicerie',1.9,{f:1}],
tomate:['Tomates concassées en boîte',23,1.2,3.6,0,1.8,'Épicerie',1.8],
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
nuit:{k:'pd',n:'Avoine de nuit à la pomme',ic:'apple',t:5,eq:'Bocal',veille:1,i:{avoine:75,fb:300,lait:80,pomme:75},
 s:['La veille, mélange l’avoine, le fromage blanc et le lait dans un bocal.','Ajoute la demi-pomme râpée.','Ferme et laisse au frigo toute la nuit. C’est prêt à emporter.'],c:'Prépare deux bocaux d’un coup, ils tiennent 48 h au frigo. Un peu de cannelle donne du goût sans calories.'},
bol:{k:'pd',n:'Bol fromage blanc, avoine et banane',ic:'banana',t:3,eq:'Bol',i:{fb:250,avoine:55,whey:15,banane:120},
 s:['Mélange le fromage blanc et la whey dans un bol.','Ajoute les flocons d’avoine et la banane en rondelles.'],c:'Laisse reposer 5 min, l’avoine devient plus moelleuse.'},
sale:{k:'pd',n:'Œufs brouillés, pain complet, fromage blanc',ic:'egg-fried',t:8,eq:'Poêle',i:{oeuf:165,paincomplet:90,fb:150,clem:70,huile:3},
 s:['Fais griller le pain.','Bats les 3 œufs avec du sel et du poivre.','Cuis-les à feu doux 2 à 3 min avec l’huile, en remuant.','Termine par le fromage blanc et la clémentine.'],c:'Pressé ? Fais des œufs durs la veille.'},
shake:{k:'co',n:'Shaker whey au lait, banane',ic:'zap',t:2,eq:'Shaker',i:{whey:30,lait:250,banane:120},
 s:['Mélange la whey avec 250 ml de lait froid.','Mange la banane à côté, ou mixe-la dedans.'],c:'Idéal 45 à 60 min avant ta séance de fin de journée.'},
blanc:{k:'co',n:'Fromage blanc, pomme et miel',ic:'apple',t:3,eq:'Bol',i:{fb:300,pomme:150,miel:10,avoine:20},
 s:['Coupe la pomme en dés.','Mélange avec le fromage blanc, le miel et l’avoine.'],c:'Garde-le au frais jusqu’au moment de le manger.'},
bolo:{k:'pl',n:'Pâtes bolognaise',ic:'wheat',t:35,eq:'Sauteuse',i:{boeuf:100,pates:85,tomate:200,carotte:80,oignon:50,emmental:20,huile:7},
 s:['Râpe les carottes et émince les oignons.','Fais-les revenir 5 min avec l’huile.','Ajoute le bœuf et fais-le bien brunir, sans partie rosée.','Ajoute les tomates, de l’ail et de l’origan. Sale et laisse mijoter 15 min.','Cuis les pâtes 1 min de moins que l’indication, puis égoutte.','Mélange pâtes et sauce, mets en boîtes et ajoute l’emmental.'],c:'Réchauffe 2 min 30 au micro-ondes avec une cuillère d’eau.'},
bowl:{k:'pl',n:'Bol de riz, poulet soja, petits pois et carottes',ic:'soup',t:30,eq:'Wok + casserole',i:{poulet:150,riz:80,ppois:100,pousses:45,carotte:80,soja:18,miel:6,huile:12},
 s:['Lance la cuisson du riz.','Coupe le poulet en dés et râpe les carottes.','Saisis le poulet en deux fois avec l’huile, 6 à 8 min, jusqu’à ce qu’il soit blanc à cœur.','Ajoute la sauce soja, le miel et de l’ail. Laisse caraméliser 2 min, puis réserve.','Fais sauter les pousses de soja et les petits pois égouttés 3 min dans le même wok.','Monte les boîtes : riz, poulet, petits pois, pousses de soja et carottes côte à côte.'],c:'Au moment de manger, ajoute un filet de sauce soja ou de citron.'},
jampois:{k:'pl',n:'Pâtes au jambon, petits pois et crème',ic:'ham',t:20,eq:'Sauteuse',i:{pates:80,jambon:50,ppois:110,creme:200/3,emmental:20,oignon:40,fb:125,huile:2},
 s:['Émince les oignons et fais-les fondre 5 min avec l’huile.','Cuis les pâtes 1 min de moins que l’indication.','Ajoute aux oignons le jambon en lanières et les petits pois égouttés, 3 min.','Verse la brique de crème, poivre et laisse chauffer 2 min.','Mélange avec les pâtes, mets en boîtes et ajoute l’emmental.','Le fromage blanc se mange en dessert.'],c:'Ne sale pas : le jambon et le fromage suffisent.'},
dahl:{k:'pl',n:'Dahl de lentilles, riz, fromage blanc',ic:'bean',t:35,eq:'Cookeo ou casserole',i:{lentilles:100,riz:40,tomate:150,creme:200/3,oignon:50,carotte:60,fb:125,huile:3},
 s:['Émince les oignons et coupe les carottes en petits dés.','Fais-les revenir 5 min avec l’huile, 1 c. à soupe de curry et du cumin.','Ajoute les lentilles rincées, les tomates et 2,5 fois leur volume d’eau.','Cuis 12 min sous pression, ou 30 min à la casserole. Sale à la fin.','Ajoute la brique de crème. Cuis le riz à part.','Répartis dans les boîtes. Le fromage blanc se mange en dessert.'],c:'Le dahl épaissit au frigo : ajoute un peu d’eau avant de réchauffer.'},
penne:{k:'pl',n:'Penne poulet, tomate, mozzarella',ic:'drumstick',t:30,eq:'Sauteuse',i:{poulet:100,pates:90,tomate:180,poireau:100,mozza:62.5,huile:5},
 s:['Coupe le poulet en morceaux et émince les poireaux.','Saisis le poulet avec l’huile 6 à 8 min, jusqu’à ce qu’il soit blanc à cœur. Réserve-le.','Fais fondre les poireaux 8 min dans la même sauteuse, avec un fond d’eau.','Ajoute les tomates et de l’origan, sale et laisse mijoter 10 min.','Cuis les penne 1 min de moins que l’indication.','Mélange tout et ajoute la mozzarella en dés dans les boîtes.'],c:'La mozzarella fond toute seule au micro-ondes.'},
porc:{k:'pl',n:'Porc miel-soja, riz, chou et carottes',ic:'soup',t:30,eq:'Wok',i:{porc:160,riz:85,chou:150,carotte:80,soja:15,miel:8,huile:9},
 s:['Lance la cuisson du riz.','Émince finement le chou et coupe les carottes en bâtonnets.','Saisis le porc à feu vif avec la moitié de l’huile, 5 à 6 min, jusqu’à ce qu’il soit cuit à cœur. Réserve-le.','Fais sauter les légumes 8 à 10 min avec le reste d’huile.','Remets le porc, ajoute la sauce soja, le miel et de l’ail. Mélange 2 min.','Répartis avec le riz dans les boîtes.'],c:'Ne sale pas : la sauce soja suffit largement.'},
gratin:{k:'pl',n:'Gratin de pâtes, jambon et poireaux',ic:'cheese',t:40,eq:'Four',i:{pates:85,jambon:50,poireau:200,creme:200/3,emmental:25,fb:125},
 s:['Préchauffe le four à 200 °C.','Émince les poireaux et fais-les fondre 10 min avec un fond d’eau.','Cuis les pâtes 2 min de moins que l’indication.','Mélange pâtes, poireaux, jambon en lanières et la brique de crème. Poivre.','Verse dans un plat, parsème d’emmental et enfourne 15 min.','Laisse tiédir, coupe en parts égales et mets en boîtes. Le fromage blanc se mange en dessert.'],c:'Les pâtes un peu fermes ne ramollissent pas au réchauffage.'},
bowlc:{k:'pl',n:'Bol de riz, poulet curry, pois chiches et chou',ic:'soup',t:30,eq:'Wok + casserole',i:{poulet:150,riz:80,pchiche:66,chou:80,carotte:60,fb:60,miel:5,huile:9},
 s:['Lance la cuisson du riz.','Coupe le poulet en dés. Émince finement le chou et râpe les carottes.','Saisis le poulet avec l’huile, 1 c. à soupe de curry et du sel, 6 à 8 min, jusqu’à ce qu’il soit blanc à cœur. Réserve-le.','Fais dorer les pois chiches égouttés et le chou 6 min dans le même wok.','Sauce : fromage blanc, miel, curry, sel et un peu de citron ou de vinaigre. Garde-la à part, elle se mange froide.','Monte les boîtes : riz, poulet, pois chiches, chou et carottes côte à côte.'],c:'Ajoute la sauce après le micro-ondes, pas avant.'},
rizs:{k:'pl',n:'Riz sauté aux œufs, chou et petits pois',ic:'egg',t:25,eq:'Wok',i:{riz:85,oeuf:165,chou:120,carotte:60,ppc:130,soja:12,huile:3},
 s:['Cuis le riz, égoutte-le et étale-le pour qu’il sèche un peu.','Émince finement le chou et râpe les carottes.','Bats les œufs et cuis-les en omelette bien prise. Coupe-la en lanières.','Fais sauter le chou et les carottes 8 min avec l’huile.','Ajoute le riz, les petits pois-carottes égouttés et la sauce soja. Mélange 3 min à feu vif.','Ajoute l’omelette et répartis dans les boîtes.'],c:'Réchauffe jusqu’à ce que ce soit bien chaud partout.'},
chili:{k:'pl',n:'Chili de bœuf, riz',ic:'bean',t:35,eq:'Cookeo ou sauteuse',i:{boeuf:100,hrouge:150,tomate:200,carotte:60,oignon:50,riz:75,huile:5},
 s:['Émince les oignons et coupe les carottes en dés. Rince les haricots rouges.','Fais dorer oignons et carottes 5 min avec l’huile.','Ajoute le bœuf et fais-le bien brunir, sans partie rosée.','Ajoute les tomates, les haricots, du cumin, du paprika et du sel.','Cuis 10 min sous pression au Cookeo, ou 20 min à feu doux.','Cuis le riz à part et répartis dans les boîtes.'],c:'Encore meilleur le lendemain.'},
curry:{k:'pl',n:'Curry de poulet, riz, petits pois',ic:'drumstick',t:30,eq:'Cookeo ou sauteuse',i:{poulet:170,riz:70,ppc:150,tomate:120,creme:50,oignon:50,huile:6},
 s:['Coupe le poulet en cubes et émince les oignons.','Fais dorer les oignons 3 min avec l’huile, puis le poulet 5 min.','Ajoute 1 c. à soupe de curry et les tomates. Couvre et cuis 10 min, jusqu’à ce que le poulet soit cuit à cœur.','Ajoute les petits pois-carottes égouttés 3 min.','Coupe le feu et ajoute la crème.','Cuis le riz à part et répartis dans les boîtes.'],c:'La crème en fin de cuisson évite que la sauce tranche.'}};

/* Une semaine va du dimanche au samedi : m1 et d1 quatre jours, puis m2 et d2 trois jours. */
const MENUS=[
{n:'Semaine 1',m1:'bolo',d1:'bowl',m2:'jampois',d2:'dahl'},
{n:'Semaine 2',m1:'penne',d1:'bowlc',m2:'gratin',d2:'rizs'}];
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
