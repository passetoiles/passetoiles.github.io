/* DONNÉES DU JEU : tout ce qu'on enrichit facilement est ici (savoirs, peuples, scènes, textes).
   Effets possibles (fx) : or, joie, pop (fraction), gens (nombre), prest, conf (peuple de la scène), conf2, tous,
   humeur, rel (entre les deux peuples), force (du peuple), adr, frag, savoir, guerre, go (fonction spéciale du moteur).
   Dans les textes : {m} monde, {c} « les Ovari », {C} « Les Ovari », {dc} « des Ovari », {ac} « aux Ovari », {c2}… , {n} votre peuple. */
const D = {};

D.valeurs = { paix:['Paix','force'], force:['Puissance','paix'], savoir:['Savoir','foi'], foi:['Foi','savoir'], honneur:['Honneur','ruse'], ruse:['Ruse','honneur'],
  liberte:['Liberté','ordre'], ordre:['Ordre','liberte'], partage:['Partage','profit'], profit:['Commerce','partage'] };

D.stats = { porte:'essai de Porte', nef:'portée des vaisseaux', force:'force', garde:'défense', charme:'éloquence', gain:'revenu', joie:'moral', fouille:'exploration', etude:'vitesse d’étude', vie:'natalité', ruse:'ruse', act:'action par cycle', prest:'prestige' };

D.biomes = {
  desert:{n:'Monde de dunes',ciel:['#f7b48a','#fbe3b4'],sol:['#d9793f','#b85630','#7f3527'],astre:'#fff3d2'},
  ocean:{n:'Monde-océan',ciel:['#7cc9c4','#e9f0cf'],sol:['#2c8f97','#1b6b78','#0f4757'],astre:'#fff7dc'},
  foret:{n:'Forêt sans fin',ciel:['#a9d6b0','#f4eec0'],sol:['#4f9a63','#2f7350','#174a3b'],astre:'#ffd9a0'},
  glace:{n:'Monde de glace',ciel:['#9cc7dd','#f3ece4'],sol:['#d5e8ee','#8fb9cc','#4f7f9a'],astre:'#ffd0bd'},
  volcan:{n:'Monde volcanique',ciel:['#5b2a35','#e2674a'],sol:['#8c3a33','#5a2430','#2f1622'],astre:'#ffcf87'},
  cristal:{n:'Monde de cristal',ciel:['#e6a7b8','#fbe6d6'],sol:['#c77aa0','#8b4f82','#553260'],astre:'#dff7ee'},
  cite:{n:'Cité morte',ciel:['#c9a487','#efe0c2'],sol:['#8d7a6b','#64574f','#3b3536'],astre:'#fff'},
  lune:{n:'Lune sans air',ciel:['#122c33','#2b5056'],sol:['#a9aea2','#7b8580','#4c5857'],astre:'#f6b89a'},
  marais:{n:'Marais brumeux',ciel:['#93ab8a','#dfe0b5'],sol:['#66805a','#465f49','#293f37'],astre:'#f8e7b0'},
  nuages:{n:'Îles dans les nuages',ciel:['#f2a48f','#ffe7cf'],sol:['#f7d3bf','#d98f86','#93586a'],astre:'#fffbe9'}
};

D.especes = [
  {id:'humain',n:'Humanoïdes'},{id:'aqua',n:'Êtres aquatiques'},{id:'pierre',n:'Êtres de pierre'},{id:'plante',n:'Peuple végétal'},
  {id:'insecte',n:'Insectoïdes'},{id:'brume',n:'Êtres de brume'},{id:'machine',n:'Machines éveillées'},{id:'aile',n:'Peuple ailé'}
];
D.teintes = ['#f08a6c','#7fc8b8','#e9c46a','#d98bb0','#8fb7e0','#a7c66d','#f2a65a','#b7a3dd','#66b7a8','#e27a7a','#c9b48a','#7d9fd6'];
D.syl = [['Ova','Tal','Kes','Mir','Zor','Ela','Bru','Ish','Nae','Vor','Lum','Qua','Sar','Dre','Yll','Hak','Ome','Fen','Ark','Usi'],['ri','mo','the','lan','ka','ne','du','ra','sho','vi','ga','lo'],['ri','ans','th','i','a','oï','en','ax','is','un']];
D.mondes = [['Cal','Ner','Oph','Tys','Bel','Vaï','Kor','Ael','Sind','Mor','Pel','Ixi','Rho','Dun','Hes','Lor','Zan','Eki','Ura','Tho'],['ado','ion','ara','eus','ima','oth','une','ège','iris','ax','ille','omé','ys','anti','ure'],['',' II',' III',' Prime','',' Majeure','','','']];

D.ages = {
  debut:{n:'Balbutiements',d:'Tout reste à inventer. Votre peuple apprend vite.',st:{etude:1}},
  essor:{n:'Plein essor',d:'Les idées et les villes poussent partout.',st:{gain:2}},
  apogee:{n:'Apogée',d:'Vous rayonnez, et cela attire les jaloux.',st:{gain:5,charme:1}},
  declin:{n:'Déclin',d:'Vos grandes œuvres tombent en poussière. Atteignez 65 de contentement pour renaître.',st:{joie:-3}}
};
D.richesses = [{n:'Ruinés',or:15,g:0},{n:'Modestes',or:40,g:3},{n:'À l’aise',or:80,g:6},{n:'Riches',or:140,g:10},{n:'Opulents',or:220,g:14}];
D.humeurs = [{n:'au bord de la révolte',v:22},{n:'amers',v:36},{n:'partagés',v:50},{n:'confiants',v:66},{n:'comblés',v:82}];
D.caracteres = [
  {n:'Curieux',d:'Aucune porte ne reste fermée longtemps.',st:{fouille:1}},{n:'Pacifiques',d:'La violence leur fait honte.',st:{charme:1,joie:1}},
  {n:'Fiers',d:'Ils ne plient pas.',st:{force:2}},{n:'Rusés',d:'Une vérité vaut bien deux mensonges.',st:{ruse:2}},
  {n:'Mystiques',d:'Ils entendent des voix dans la pierre.',st:{fouille:1,joie:1}},{n:'Marchands',d:'Tout se négocie.',st:{gain:5}},
  {n:'Endurants',d:'Ils ont survécu à pire.',st:{garde:2}},{n:'Savants',d:'Ils notent tout.',st:{etude:1}}
];
D.gouvernements = [
  {n:'Conseil des anciens',st:{charme:1}},{n:'Monarchie',st:{force:1}},{n:'Théocratie',st:{joie:1}},{n:'Guildes marchandes',st:{gain:4}},
  {n:'Assemblée populaire',st:{joie:1,charme:1}},{n:'Junte militaire',st:{force:2,joie:-1}},{n:'Esprit commun',st:{garde:1,ruse:1}},{n:'Tribus alliées',st:{garde:1}}
];
D.portes = [
  {id:'intacte',n:'Intacte',d:'La Porte se dresse au cœur de votre capitale.',p:4},{id:'enfouie',n:'Déterrée hier',d:'On vient de dégager la Porte du sable. Personne ne sait qui l’a bâtie.',p:4},
  {id:'sacree',n:'Sacrée',d:'Un temple entoure la Porte. L’ouvrir est un rite.',st:{joie:1},p:2},{id:'abimee',n:'Fissurée',d:'La Porte tremble quand on l’utilise : un essai de moins par cycle.',st:{porte:-1},p:3},
  {id:'absente',n:'Aucune Porte',d:'Pas de Porte chez vous, seulement un vieux vaisseau. Étudiez « L’éveil de la Porte » pour en bâtir une.',st:{nef:1},p:2}
];
D.heritages = [
  {id:'oublies',n:'Oubliés',d:'Plus personne ne se souvient de vous.'},{id:'legende',n:'Légende vivante',d:'On raconte encore vos exploits.'},
  {id:'redoutes',n:'Jadis redoutés',d:'Vos ancêtres ont brûlé des mondes. Les peuples s’en souviennent.',st:{force:2}},{id:'proteges',n:'Protégés',d:'Un peuple ami veille sur vous depuis toujours.'},
  {id:'ennemi',n:'Ennemi juré',d:'Un peuple a promis votre perte.',st:{garde:1}},{id:'gardiens',n:'Gardiens des cartes',d:'Vous avez conservé de vieilles adresses.'},
  {id:'dette',n:'Endettés',d:'Vous avez de l’or, mais il vient d’un peuple qui attend son dû.'}
];
D.rangs = [['Inconnus',0],['Voyageurs',20],['Émissaires',50],['Puissance reconnue',95],['Arbitres',160],['Guides de la galaxie',240]];
D.techs = ['Âge de pierre','Âge du fer','Âge de la vapeur','Âge de l’atome','Âge des étoiles','Au-delà de la matière'];

/* ARBRE DES SAVOIRS : tout peut être appris. Ordre dans chaque branche :
   0 racine · 1 voie A · 2 voie B (la seconde voie prise coûte plus cher) · 3,4 suite de A · 5,6 suite de B · 7 maîtrise A · 8 maîtrise B · 9 sommet A · 10 sommet B */
D.branches = {
 porte:{n:'Portes',noms:['Lecture des étoiles','Résonance'],l:[
  ['L’éveil de la Porte','La Porte obéit enfin. Si vous n’en aviez pas, vous en bâtissez une.',{porte:1}],
  ['Lecture des étoiles','Comprendre les adresses avant de voyager.',{fouille:1}],
  ['Résonance','Écouter la Porte et composer à l’instinct.',{porte:2}],
  ['Cartes gravées','Chaque monde exploré livre toujours un indice d’adresse.',{}],
  ['Sonde éclaireuse','Un œil passe avant vous : meilleures chances dans toutes les épreuves d’exploration.',{}],
  ['Oreille des Portes','La Porte signale les symboles justes mais mal placés.',{}],
  ['Composition hasardeuse','Une adresse fausse accroche bien plus souvent un monde inconnu.',{}],
  ['Double ouverture','Retourner sur un monde déjà visité ne coûte plus d’action.',{fouille:1}],
  ['Porte portative','Vous pouvez poser une Porte sur les mondes qui n’en ont pas.',{porte:1,fouille:1}],
  ['Réseau souverain','Toutes les Portes passent par vous.',{act:1,prest:15}],
  ['Porte vivante','La Porte vous confie toutes les adresses de la galaxie.',{porte:2}]]},
 nef:{n:'Vaisseaux',noms:['Nefs rapides','Nefs-mondes'],l:[
  ['Voile solaire','Votre premier vaisseau atteint les mondes voisins, même sans Porte.',{nef:1}],
  ['Nefs rapides','Légères, discrètes, partout à la fois.',{nef:1}],
  ['Nefs-mondes','Lentes et immenses, on y naît et on y meurt.',{nef:1,vie:1}],
  ['Éclaireurs','Des équipages qui aiment se perdre.',{nef:1,fouille:1}],
  ['Nefs marchandes','Le commerce suit les étoiles.',{gain:6}],
  ['Cales immenses','De quoi accueillir des peuples entiers.',{vie:2,charme:1}],
  ['Coques blindées','Rien ne passe.',{garde:2}],
  ['Saut court','L’espace se plie un peu.',{nef:2,ruse:1}],
  ['Flotte de ligne','On vous voit arriver de loin.',{force:3,nef:1}],
  ['Saut profond','Toute la galaxie est à portée.',{nef:9,act:1}],
  ['Cité volante','Votre capitale quitte le sol. Aucun siège ne peut la prendre.',{garde:5,force:2}]]},
 arme:{n:'Défense',noms:['Le bouclier','La lance'],l:[
  ['Garde du seuil','Des sentinelles veillent.',{garde:1,force:1}],
  ['Voie du bouclier','Ne jamais frapper en premier.',{garde:2}],
  ['Voie de la lance','Frapper avant d’être frappé.',{force:2}],
  ['Champs protecteurs','Une lumière qui arrête les tirs.',{garde:2}],
  ['Milices citoyennes','Chacun défend sa rue.',{garde:1,joie:1}],
  ['Lances de plasma','Une étoile dans la main.',{force:2}],
  ['Troupes de l’ombre','Entrer, agir, disparaître.',{force:1,ruse:1}],
  ['Dôme planétaire','Un ciel de verre au-dessus de vos villes.',{garde:4}],
  ['Flotte noire','Elle n’existe pas officiellement.',{force:3}],
  ['Paix armée','Votre bouclier couvre aussi vos alliés : on n’ose plus les attaquer.',{garde:4,charme:2}],
  ['Briseur de mondes','L’arme ultime. Tous les peuples vous craignent : confiance en baisse partout.',{force:6}]]},
 vie:{n:'Vivant',noms:['Harmonie','Refonte'],l:[
  ['Médecine commune','On ne meurt plus d’une fièvre.',{vie:1,joie:1}],
  ['Harmonie','Vivre avec le monde.',{joie:2}],
  ['Refonte du corps','Corriger ce que la nature a raté.',{vie:2}],
  ['Jardins suspendus','Les villes fleurissent.',{joie:1,gain:3}],
  ['Longue vie','Deux siècles pour apprendre.',{etude:1}],
  ['Adaptation','Respirer partout.',{fouille:1,garde:1}],
  ['Berceaux de verre','Même un peuple réduit à presque rien peut renaître.',{vie:4}],
  ['Symbiose','Comprendre les autres de l’intérieur.',{charme:2,joie:1}],
  ['Soldats-nés','Ils n’ont jamais connu la peur.',{force:3}],
  ['Monde-mère','Votre planète pense, et vous protège.',{joie:3,garde:3}],
  ['Au-delà de la chair','Changer de corps comme d’habit.',{etude:1,vie:3,fouille:2}]]},
 parole:{n:'Parole',noms:['Droiture','Double langage'],l:[
  ['Langue des gestes','Se comprendre sans mots.',{charme:1}],
  ['Droiture','Une promesse est une promesse.',{charme:1,joie:1}],
  ['Double langage','Dire à chacun ce qu’il veut entendre.',{ruse:2}],
  ['Ambassades','Un toit chez chaque peuple : la confiance ne s’use plus avec le temps.',{charme:1}],
  ['Art de l’arbitrage','Vos médiations entre rivaux réussissent bien mieux.',{charme:1}],
  ['Réseau d’espions','Vous découvrez les valeurs de chaque peuple dès la rencontre.',{ruse:2}],
  ['Propagande','Tout va très bien.',{joie:2}],
  ['Traités communs','Alliances et accords demandent moins de confiance.',{charme:2}],
  ['Faveurs et dettes','Tout le monde vous doit quelque chose.',{gain:8,ruse:1}],
  ['Charte des peuples','Fédérer un peuple demande moins de confiance.',{prest:15,charme:1}],
  ['Maître des ombres','Vous tirez tous les fils.',{ruse:3,act:1}]]},
 cite:{n:'Cité',noms:['Le conseil','Le trône'],l:[
  ['Monnaie commune','Une pièce, un visage, une valeur.',{gain:4}],
  ['Conseil élu','Chaque voix compte.',{joie:2}],
  ['Hiérarchie stricte','Chacun à sa place.',{gain:3,force:1}],
  ['Écoles ouvertes','Apprendre est un droit.',{etude:1}],
  ['Table commune','Personne ne mange seul.',{joie:1,charme:1}],
  ['Grandes guildes','L’or appelle l’or.',{gain:7}],
  ['Grades et honneurs','Des titres reconnus dans toute la galaxie.',{prest:14}],
  ['Cité ouverte','Tous les peuples sont chez eux chez vous.',{vie:2,charme:1}],
  ['Administration impériale','Une machine parfaite.',{act:1}],
  ['République modèle','On vient étudier vos lois de très loin.',{prest:20,charme:2}],
  ['Trône des étoiles','Vos vassaux paient double tribut.',{prest:20,force:2}]]},
 memoire:{n:'Mémoire',noms:['La raison','La révélation'],l:[
  ['Fouilles','Gratter la terre, trouver des dieux.',{fouille:1}],
  ['Voie de la raison','Tout a une explication.',{etude:1}],
  ['Voie de la révélation','Tout a un sens.',{joie:1,fouille:1}],
  ['Grandes archives','Ne plus rien perdre.',{etude:1}],
  ['Machines pensantes','Elles posent de bonnes questions.',{etude:1,garde:1}],
  ['Songe partagé','Un peuple, une nuit, un rêve.',{joie:2}],
  ['Chasseurs de reliques','Ils sentent la poussière et la gloire.',{fouille:2}],
  ['Langue des Premiers','Lire les bâtisseurs des Portes.',{fouille:2,charme:1}],
  ['Don de l’esprit','Entendre ce qui n’est pas dit.',{ruse:2,charme:1}],
  ['Théorie du Tout','Il ne reste plus de mystère, seulement du travail.',{etude:1,act:1}],
  ['Transcendance','Quitter la matière. Ouvre une fin différente de la partie.',{joie:2,prest:10}]]}
};

/* SCÈNES. choix : t texte, v valeur affirmée, or coût, need savoir requis, s [talent, difficulté], ok/ko [texte, effets] */
D.scenes = {
 /* --- Mondes sauvages --- */
 fresque:{l:'monde',t:'La fresque',x:'Sur {m}, une paroi haute comme une tour est couverte de symboles. Certains bougent quand on ne les regarde pas.',c:[
  {t:'Recopier les symboles un à un',v:'savoir',s:['fouille',1],ok:['Au dernier trait, cinq symboles s’allument : une adresse complète.',{adr:1,prest:2}],ko:['La lumière tombe avant la fin. Vous n’avez qu’un morceau d’adresse.',{frag:1}]},
  {t:'Poser la main sur la paroi',v:'foi',s:['ruse',1],ok:['La paroi vous reconnaît. Une idée étrange et claire vous vient.',{savoir:1}],ko:['Une décharge. Trois éclaireurs ne se réveillent pas.',{pop:-.03,joie:-6}]},
  {t:'Découper la fresque et la vendre',v:'profit',ok:['Des collectionneurs paient cher. D’autres peuples apprennent ce que vous avez fait.',{or:60,prest:-3}]}]},
 capsule:{l:'monde',t:'Le dormeur',x:'Une capsule bourdonne sous la poussière de {m}. À l’intérieur, un être inconnu respire encore.',c:[
  {t:'Le réveiller',v:'partage',s:['vie',1],ok:['L’être vous remercie en traçant une adresse dans le sable, puis s’en va.',{adr:1,joie:4}],ko:['Il s’éteint en quelques minutes. Vos équipes rentrent en silence.',{joie:-6}]},
  {t:'Étudier la capsule sans l’ouvrir',v:'savoir',s:['etude',1],ok:['La machine vous apprend plus que dix ans d’école.',{savoir:1}],ko:['Le mécanisme se verrouille pour toujours.',{}]},
  {t:'Refermer et partir',v:'paix',ok:['Vous laissez une balise. Certains peuples apprécient votre retenue.',{prest:2}]}]},
 camp:{l:'monde',t:'Des réfugiés',x:'Quelques centaines de personnes campent autour de la Porte de {m}. Leur monde a brûlé, disent-elles.',c:[
  {t:'Les accueillir chez vous',v:'partage',ok:['Ils arrivent avec des chansons et des bras solides.',{gens:4000,or:-15,joie:2,prest:4}]},
  {t:'Leur acheter ce qu’ils savent',v:'profit',or:20,ok:['Contre des vivres, une vieille dame vous donne l’adresse de son monde perdu.',{adr:1}]},
  {t:'Passer votre chemin',ok:['Personne ne dit rien pendant le retour.',{joie:-5}]}]},
 bete:{l:'monde',t:'Le gardien',x:'Quelque chose d’énorme dort devant l’entrée d’un temple. Ses écailles portent des symboles de Porte.',c:[
  {t:'L’affronter',v:'force',s:['force',4],ok:['La bête s’enfuit. Le temple est à vous, et son trésor aussi.',{or:70,adr:1,prest:3}],ko:['Mauvaise idée.',{pop:-.05,joie:-7}]},
  {t:'Lire les écailles pendant qu’elle dort',v:'ruse',s:['ruse',1],ok:['Vous retenez votre souffle, et cinq symboles.',{adr:1}],ko:['Elle ouvre un œil. Vous n’avez vu que deux symboles, en courant.',{frag:1,joie:-2}]},
  {t:'Lui offrir à manger',v:'paix',s:['charme',2],ok:['Elle se pousse, l’air presque aimable. Vos conteurs en parleront longtemps.',{or:40,joie:8,prest:3}],ko:['Elle mange les vivres. Puis les sacs.',{or:-15}]}]},
 marche:{l:'monde',t:'Le marché sans nom',x:'Sur {m}, des marchands de vingt mondes ont dressé leurs tentes. On y vend de tout, même des adresses.',c:[
  {t:'Acheter une adresse',or:35,v:'profit',ok:['Le marchand jure qu’elle est bonne. Elle l’est.',{adr:1}]},
  {t:'Acheter un savoir interdit',or:80,v:'savoir',ok:['Un rouleau, un sourire, et une nouvelle science.',{savoir:1}]},
  {t:'Tenter sa chance au jeu',v:'ruse',s:['ruse',2],ok:['Vous repartez avec la bourse du champion.',{or:75}],ko:['Le jeu était truqué. Pas en votre faveur.',{or:-30}]}]},
 machine:{l:'monde',t:'La machine patiente',x:'Un automate attend depuis dix mille ans qu’on réponde à sa question : « Faut-il ouvrir une porte dont on ignore la destination ? »',c:[
  {t:'« Oui, toujours. »',v:'liberte',ok:['« Alors allez-y. » Il vous dicte une adresse.',{adr:1}]},
  {t:'« Non, jamais sans préparation. »',v:'ordre',ok:['« Sage. » Il vous enseigne ce qu’il sait des dangers.',{prest:3,joie:4,frag:1}]},
  {t:'Le démonter',v:'force',s:['etude',1],ok:['Ses entrailles sont un cours complet.',{savoir:1}],ko:['Il s’efface lui-même, l’air déçu.',{prest:-2}]}]},
 epidemie:{l:'monde',t:'La fièvre bleue',x:'Le village de {m} est malade. Les habitants tendent les mains vers vous.',c:[
  {t:'Rester et soigner',v:'partage',s:['vie',2],ok:['La fièvre tombe. La nouvelle fait le tour de la galaxie.',{prest:8,joie:5,tous:3}],ko:['Vous sauvez quelques vies, et ramenez la fièvre avec vous.',{pop:-.08,prest:3}]},
  {t:'Envoyer de l’or et des vivres',or:30,ok:['Cela aidera. Un guérisseur vous confie une adresse incomplète.',{prest:3,frag:1}]},
  {t:'Fermer la Porte derrière vous',v:'ordre',ok:['Votre peuple est à l’abri. Personne n’en est fier.',{joie:-7}]}]},
 epave:{l:'monde',t:'L’épave',x:'Un vaisseau grand comme une ville est planté dans le sol de {m}. Sa salle des cartes clignote encore.',c:[
  {t:'Descendre jusqu’à la salle des cartes',s:['fouille',2],v:'savoir',ok:['Toute une région du ciel s’affiche : deux adresses.',{adr:2}],ko:['Le plancher cède. Vous sauvez un bout de carte.',{frag:1,pop:-.02}]},
  {t:'Récupérer le métal',v:'profit',ok:['Vos forgerons dansent de joie.',{or:55}]},
  {t:'Rendre hommage à l’équipage',v:'honneur',ok:['Vous gravez leurs noms. Ceux qui l’apprennent vous estiment davantage.',{tous:3,prest:3}]}]},
 miroir:{l:'monde',t:'Le lac miroir',x:'Dans le lac de {m}, votre reflet n’a pas les mêmes gestes que vous. Il montre du doigt une étoile.',c:[
  {t:'Suivre son regard',v:'foi',ok:['Vous notez la position. C’est bien une adresse, presque entière.',{frag:1,joie:2}]},
  {t:'Plonger',s:['fouille',2],ok:['Au fond, une cité engloutie, et des coffres.',{or:65,prest:2}],ko:['L’eau n’aime pas les visiteurs.',{pop:-.02,joie:-4}]},
  {t:'Interdire l’accès au lac',v:'ordre',ok:['On appelle cela de la prudence.',{prest:1,joie:-1}]}]},
 enfants:{l:'monde',t:'Les bâtisseurs',x:'De petits êtres reconstruisent une Porte en bois, avec beaucoup de sérieux. Ils pensent que vous êtes des dieux.',c:[
  {t:'Leur dire la vérité',v:'honneur',s:['charme',2],ok:['Ils réfléchissent, puis vous montrent les vraies pierres gravées.',{adr:1,prest:3}],ko:['Ils sont très déçus. Vous aussi, un peu.',{joie:-3}]},
  {t:'Jouer les dieux',v:'ruse',ok:['On vous couvre d’or. Vous évitez de croiser votre propre regard.',{or:60,prest:-3}]},
  {t:'Les aider à construire',v:'partage',or:20,ok:['Dans cent ans, ils voyageront. Votre peuple adore cette histoire.',{joie:9,prest:3}]}]},
 orage:{l:'monde',t:'L’orage de fer',x:'À peine sortis sur {m}, vos éclaireurs voient le ciel se remplir de lames.',c:[
  {t:'Courir vers les ruines',s:['fouille',1],ok:['À l’abri, vous trouvez des tablettes intactes.',{adr:1}],ko:['Tout le monde n’a pas couru assez vite.',{pop:-.04,joie:-5}]},
  {t:'Rentrer immédiatement',ok:['Plus de peur que de mal.',{joie:1}]},
  {t:'Déployer les protections',s:['garde',2],ok:['L’orage passe. Le sol est couvert d’un métal rare.',{or:80}],ko:['Le bouclier tient dix secondes. Il en fallait onze.',{pop:-.04}]}]},
 tribunal:{l:'monde',t:'Le tribunal vide',x:'Une voix sans corps vous juge. « Qu’avez-vous fait de votre pouvoir ? »',c:[
  {t:'Avouer vos fautes',v:'honneur',ok:['« Bien. » Vous ressortez plus légers.',{joie:8,prest:4}]},
  {t:'Plaider brillamment',v:'ruse',s:['charme',2],ok:['La voix rit, pour la première fois depuis des siècles. Elle vous confie un savoir.',{savoir:1}],ko:['« Mensonge. » Vos coffres sont étrangement plus légers au retour.',{or:-40}]},
  {t:'Refuser d’être jugés',v:'liberte',ok:['Un long silence. Puis une adresse s’affiche, comme un défi.',{adr:1}]}]},
 graine:{l:'monde',t:'La graine',x:'Une graine de la taille d’une maison pulse au milieu de {m}. Elle semble chercher un sol.',c:[
  {t:'La planter chez vous',v:'foi',s:['vie',1],ok:['Un arbre immense pousse en une nuit. Les gens se marient dessous.',{joie:12}],ko:['Elle dévore un quartier avant de faner.',{pop:-.05,joie:-5}]},
  {t:'L’étudier sur place',v:'savoir',s:['etude',1],ok:['Le vivant n’a presque plus de secret.',{savoir:1}],ko:['Rien. Elle se tait.',{}]},
  {t:'La vendre au plus offrant',v:'profit',ok:['Vous ne saurez jamais ce qu’elle est devenue.',{or:65}]}]},
 pirates:{l:'monde',t:'Embuscade',x:'Des pilleurs tiennent la Porte de {m}. Leur cheffe sourit : « Le passage est payant. »',c:[
  {t:'Payer',or:30,ok:['Elle compte, hoche la tête, et ajoute une adresse « pour la prochaine fois ».',{frag:1}]},
  {t:'Forcer le passage',v:'force',s:['force',4],ok:['Ils filent en laissant leur butin.',{or:60,prest:4}],ko:['Ils étaient plus nombreux que prévu.',{pop:-.04,or:-25}]},
  {t:'Leur proposer un travail honnête',v:'partage',s:['charme',2],ok:['Personne ne le leur avait jamais proposé. Ils vous suivent.',{gens:600,prest:4}],ko:['Ils rient beaucoup. Puis ils prennent votre bourse.',{or:-35}]}]},
 chant:{l:'monde',t:'Le chant',x:'La nuit, tout {m} chante. Vos éclaireurs ne veulent plus rentrer.',c:[
  {t:'Rester écouter jusqu’à l’aube',v:'foi',ok:['Le chant était une carte. Il manque un couplet.',{frag:2,joie:4}]},
  {t:'Ramener tout le monde de force',v:'ordre',ok:['Ils vous en veulent, mais ils sont vivants.',{joie:-4,prest:1}]},
  {t:'Répondre au chant',s:['charme',2],v:'paix',ok:['La planète se tait, puis reprend votre air. Vous ne serez plus jamais seuls.',{joie:10,prest:4}],ko:['Fausse note. La planète boude.',{}]}]},
 observatoire:{l:'monde',t:'L’observatoire',x:'Un télescope des Premiers fonctionne encore. Il ne peut plus servir qu’une fois.',c:[
  {t:'Le pointer vers les mondes proches',v:'savoir',ok:['Deux mondes se dessinent. Il manque quelques symboles.',{frag:2}]},
  {t:'Le pointer au centre de la galaxie',s:['etude',2],ok:['Vous comprenez soudain comment tout tient ensemble.',{savoir:1}],ko:['La lentille éclate.',{joie:-3}]},
  {t:'Le laisser à ceux qui viendront après',v:'partage',ok:['Le geste se saura.',{prest:6}]}]},
 mine:{l:'monde',t:'La mine',x:'Des êtres enchaînés creusent le sol de {m}. Leurs gardes, peu nombreux, ne vous ont pas vus.',c:[
  {t:'Libérer les prisonniers',v:'liberte',s:['force',3],ok:['Ils pleurent, chantent, et demandent à vous suivre.',{gens:2500,prest:7,joie:4}],ko:['L’alarme sonne. Vous fuyez, avec quelques-uns d’entre eux.',{gens:200,pop:-.03}]},
  {t:'Racheter leur liberté',or:50,v:'paix',ok:['Le contremaître n’en revient pas. Eux non plus.',{gens:2500,prest:6}]},
  {t:'Acheter le minerai',v:'profit',ok:['C’est une très bonne affaire. C’est bien le problème.',{or:70,joie:-6}]}]},
 jumeau:{l:'monde',t:'L’autre vous',x:'Le peuple de {m} vous ressemble trait pour trait. Il a simplement fait d’autres choix.',c:[
  {t:'Comparer vos histoires',v:'savoir',ok:['Ils connaissent une science que vous aviez abandonnée.',{savoir:1}]},
  {t:'Leur proposer de vous rejoindre',s:['charme',3],ok:['Deux moitiés se retrouvent.',{gens:20000,joie:6}],ko:['« Nous avons mieux choisi. » La porte claque.',{joie:-4}]},
  {t:'Ne rien dire à personne',v:'ruse',ok:['Certains secrets valent de l’or. Celui-ci en rapporte.',{or:45}]}]},
 pont:{l:'monde',t:'Le pont de verre',x:'Au bout d’un pont transparent, une salle de Porte intacte. Le verre chante sous chaque pas.',c:[
  {t:'Envoyer une seule personne, la plus légère',v:'honneur',s:['fouille',1],ok:['Elle revient avec une adresse et des cheveux blancs.',{adr:1}],ko:['Le verre a cédé. Son nom est sur toutes les lèvres.',{joie:-7}]},
  {t:'Construire un vrai pont',or:35,ok:['C’est long, c’est cher, et c’est sans danger.',{adr:1,prest:1}]},
  {t:'Faire demi-tour',ok:['Demain, peut-être.',{}]}]},

 /* --- Première rencontre --- */
 contact:{l:'sys',t:'Premier contact',x:'{C} vous attendent de l’autre côté. Des regards, des armes baissées ou non, et un long silence. C’est à vous.',c:[
  {t:'Avancer les mains ouvertes',v:'paix',ok:['Un geste universel, ou presque.',{conf:6,prest:4}]},
  {t:'Offrir un présent de valeur',or:25,v:'partage',ok:['L’objet passe de main en main. On murmure.',{conf:12,prest:4}]},
  {t:'Montrer votre force',v:'force',s:['force',5],ok:['On vous regarde autrement. Pas forcément mieux.',{conf:-2,prest:8,humeur:-4}],ko:['Personne n’est impressionné. C’est gênant.',{conf:-10,prest:1}]},
  {t:'Rester cachés et observer',v:'ruse',s:['ruse',1],ok:['Vous savez maintenant ce qui compte pour eux.',{go:'reveler',prest:3}],ko:['Un enfant vous montre du doigt.',{conf:-9,prest:2}]}]},

 /* --- Conversations avec un peuple --- */
 d_exil:{l:'dial',x:'{C} jugent une femme qui a désobéi pour sauver son village. Ils vous demandent votre avis.',c:[
  {t:'« Elle a bien fait. »',v:'liberte',ok:['On note votre réponse.',{conf:3}]},{t:'« La loi vaut pour tous. »',v:'ordre',ok:['On note votre réponse.',{conf:3}]},{t:'« Ce n’est pas à nous de juger. »',ok:['Prudent. Un peu trop, peut-être.',{conf:1}]}]},
 d_temple:{l:'dial',x:'Un savant {dc} veut ouvrir un tombeau sacré. Les prêtres refusent. On se tourne vers vous.',c:[
  {t:'Soutenir le savant',v:'savoir',ok:['Le tombeau s’ouvre.',{conf:3}]},{t:'Soutenir les prêtres',v:'foi',ok:['Le tombeau reste clos.',{conf:3}]},{t:'Proposer d’entrer à deux, un de chaque camp',s:['charme',2],ok:['Une idée simple. Ils se demandent pourquoi ils n’y ont pas pensé.',{conf:12,prest:3}],ko:['Les deux camps sont maintenant fâchés contre vous.',{conf:-7}]}]},
 d_duel:{l:'dial',x:'Un champion {dc} vous défie devant la foule. Refuser serait un message. Accepter aussi.',c:[
  {t:'Accepter le duel',v:'honneur',s:['force',4],ok:['Vous gagnez, et vous lui tendez la main.',{conf:12,prest:4}],ko:['Vous perdez debout. On respecte cela.',{conf:5,joie:-2}]},{t:'Tricher discrètement',v:'ruse',s:['ruse',2],ok:['Victoire éclatante. Personne n’a rien vu.',{conf:9,prest:4}],ko:['Tout le monde a vu.',{conf:-18}]},{t:'Refuser la violence',v:'paix',ok:['Un murmure parcourt la foule.',{conf:2}]}]},
 d_recolte:{l:'dial',x:'La récolte {dc} a été mauvaise. Ils ne demandent rien, mais tout se voit.',c:[
  {t:'Donner sans rien attendre',or:30,v:'partage',ok:['Ils n’oublieront pas.',{conf:15}]},{t:'Vendre à prix juste',v:'profit',ok:['Un marché est un marché.',{or:25,conf:2}]},{t:'Faire semblant de ne rien voir',ok:['Vous avez vu qu’ils ont vu que vous aviez vu.',{conf:-6}]}]},
 d_secret:{l:'dial',x:'Un officier {dc} vous glisse un message : il veut trahir les siens et vous vendre leurs plans.',c:[
  {t:'Le dénoncer à ses chefs',v:'honneur',ok:['Vos hôtes sont bouleversés, et reconnaissants.',{conf:13}]},{t:'Accepter les plans',v:'ruse',s:['ruse',2],ok:['Leur défense n’a plus de secret pour vous.',{force:-2,go:'reveler'}],ko:['C’était un test. Vous avez échoué.',{conf:-22}]},{t:'L’ignorer',ok:['L’affaire s’éteint d’elle-même.',{conf:0}]}]},
 d_enfant:{l:'dial',x:'Une enfant {dc} vous demande : « Chez vous, qui commande ? »',c:[
  {t:'« Les plus capables. »',v:'ordre',ok:['Ses parents échangent un regard.',{conf:3}]},{t:'« Tout le monde, un peu. »',v:'liberte',ok:['Elle réfléchit longtemps.',{conf:3}]},{t:'« Celui qui a le plus d’or. »',v:'profit',ok:['Au moins, c’est franc.',{conf:2}]}]},
 d_fete:{l:'dial',x:'C’est la grande fête {dc}. On vous tend une coupe fumante dont personne ne veut dire le contenu.',c:[
  {t:'Boire d’un trait',v:'honneur',s:['vie',1],ok:['La foule hurle de joie. Vous voyez des couleurs nouvelles.',{conf:12,joie:2}],ko:['Vous tombez. On rit, mais gentiment.',{conf:5}]},{t:'Faire un discours',s:['charme',2],ok:['On pleure au troisième mot.',{conf:11}],ko:['La traduction était mauvaise. Très mauvaise.',{conf:-8}]},{t:'Prier avec eux',v:'foi',ok:['Vous ne connaissez pas les mots, mais cela ne fait rien.',{conf:4}]}]},
 d_arme:{l:'dial',x:'{C} veulent des armes. « Pour nous défendre », disent-ils en évitant votre regard.',c:[
  {t:'Leur en vendre',v:'force',ok:['Ils paient bien. Vous espérez ne pas le regretter.',{or:55,conf:8,force:2,humeur:-6}]},{t:'Proposer votre protection à la place',v:'paix',s:['garde',2],ok:['L’idée leur plaît plus qu’ils ne l’avouent.',{conf:12}],ko:['« Avec cela ? » Ils regardent vos gardes.',{conf:-4}]},{t:'Refuser net',ok:['Le ton se refroidit.',{conf:-6,prest:1}]}]},
 d_carte:{l:'dial',x:'{C} vous montrent une carte ancienne et demandent d’où vient votre Porte.',c:[
  {t:'Tout partager',v:'savoir',ok:['Vos deux cartes se complètent.',{conf:8,frag:1}]},{t:'« C’est un don du ciel. »',v:'foi',ok:['Vous n’en savez pas beaucoup plus, à vrai dire.',{conf:3}]},{t:'Vendre l’information',v:'profit',ok:['Ils paient, un peu vexés.',{or:30,conf:-2}]}]},
 d_voisin:{l:'dial',duo:1,x:'{C} vous parlent {dc2}. Beaucoup de mal, surtout. Ils attendent que vous choisissiez un camp.',c:[
  {t:'Leur donner raison',ok:['Ils sont ravis. Les murs ont des oreilles.',{conf:13,conf2:-12,rel:-10}]},{t:'Défendre les absents',v:'honneur',ok:['Un silence lourd. Mais l’histoire voyage.',{conf:-6,conf2:14}]},{t:'Chercher ce qui les rapproche',v:'paix',s:['charme',3],ok:['Ils n’avaient jamais vu les choses ainsi.',{conf:7,conf2:7,rel:30,prest:5}],ko:['Vous agacez tout le monde.',{conf:-6}]}]},

 /* --- Chez vous --- */
 m_prophete:{l:'maison',t:'Le prophète',x:'Une voix parcourt vos rues : la Porte serait un piège. Les foules écoutent.',c:[
  {t:'Débattre en public',v:'savoir',s:['charme',2],ok:['La foule rentre chez elle en discutant.',{joie:7}],ko:['Le prophète a de meilleures blagues que vous.',{joie:-7}]},{t:'L’arrêter',v:'ordre',ok:['Le calme revient, avec un goût amer.',{joie:-5,prest:1}]},{t:'Prier avec lui',v:'foi',ok:['Il adoucit son discours.',{joie:4}]}]},
 m_inventeur:{l:'maison',t:'L’inventrice',x:'Une jeune inventrice demande des fonds. Son projet est illisible, ses yeux brillent.',c:[
  {t:'Financer',or:40,v:'savoir',s:['etude',0],ok:['Elle avait raison sur tout.',{savoir:1}],ko:['Le hangar a disparu. Elle va bien.',{joie:3}]},{t:'La faire travailler pour les guildes',v:'profit',ok:['Ses jouets se vendent dans tout le quartier.',{or:35}]},{t:'Refuser poliment',ok:['Elle reviendra.',{}]}]},
 m_greve:{l:'maison',t:'Les outils posés',x:'Les ateliers s’arrêtent. « Vous regardez les étoiles, et nous ? »',c:[
  {t:'Partager les richesses',or:35,v:'partage',ok:['On trinque sur les marches du palais.',{joie:12}]},{t:'Promettre',v:'ruse',s:['ruse',1],ok:['Ils y croient. Pour l’instant.',{joie:6}],ko:['Ils ont déjà entendu cela.',{joie:-9}]},{t:'Envoyer la garde',v:'force',ok:['Le travail reprend. Les sourires, non.',{joie:-10,or:20}]}]},
 m_porteseule:{l:'maison',t:'La Porte s’ouvre seule',porte:1,x:'En pleine nuit, la Porte s’allume sans que personne n’ait rien composé. Quelque chose attend de l’autre côté.',c:[
  {t:'Noter les symboles avant qu’elle se ferme',v:'savoir',ok:['Vos scribes ont été rapides.',{adr:1}]},{t:'Barrer le passage',v:'force',s:['garde',2],ok:['Des ombres se heurtent à vos gardes et repartent. Elles ont perdu un coffre.',{or:50,prest:2}],ko:['Au matin, des maisons sont vides.',{pop:-.05,joie:-6}]},{t:'Souhaiter la bienvenue',v:'paix',s:['charme',2],ok:['Des voyageurs perdus. Ils restent.',{gens:800,joie:4}],ko:['Ce n’étaient pas des voyageurs.',{or:-40}]}]},
 m_fete:{l:'maison',t:'La nuit des lanternes',x:'Votre peuple veut une fête, une vraie, comme autrefois.',c:[
  {t:'Voir grand',or:30,ok:['On dansera encore dans dix ans.',{joie:13}]},{t:'Une fête simple',ok:['Des lampions, du pain, des étoiles.',{joie:4}]},{t:'Inviter les peuples amis',or:45,v:'partage',ok:['Des danses de cinq mondes sur la même place.',{joie:9,tous:5,prest:3}]}]},
 m_successeur:{l:'maison',t:'La relève',x:'Deux générations se disputent la direction du peuple.',c:[
  {t:'Laisser place aux jeunes',v:'liberte',ok:['Ils changent tout. Une partie fonctionne.',{joie:5,savoir:1,prest:-3}]},{t:'Garder l’expérience',v:'ordre',ok:['Les vieux traités sont honorés.',{prest:5,joie:-3}]},{t:'Les faire travailler ensemble',s:['charme',2],ok:['Contre toute attente, ils s’entendent.',{joie:8,prest:4}],ko:['Une réunion de neuf heures. Rien n’est décidé.',{joie:-3}]}]},
 m_signal:{l:'maison',t:'Un signal',x:'Vos antennes, ou vos rêveurs, captent un appel répété venu d’un monde inconnu.',c:[
  {t:'Le décoder',s:['etude',1],v:'savoir',ok:['C’était une adresse, envoyée à qui voudrait venir.',{adr:1}],ko:['Presque. Il manque des symboles.',{frag:1}]},{t:'Répondre',v:'partage',ok:['Quelque part, quelqu’un sait que vous existez.',{prest:5}]},{t:'Garder le silence',v:'ruse',ok:['On ne sait jamais qui écoute.',{joie:1}]}]},
 s_seul:{l:'solo',t:'La voix dans le mur',x:'Vous parlez tout haut, comme chaque soir. Cette fois, la Porte répond.',c:[
  {t:'Lui raconter votre peuple',v:'honneur',ok:['Quand vous vous taisez, une adresse brille.',{adr:1,joie:8}]},{t:'Demander de l’aide',ok:['Une poignée d’errants franchit le seuil. Vous n’êtes plus seul au monde.',{gens:40,joie:12}]},{t:'Demander comment elle fonctionne',v:'savoir',ok:['Elle explique. Longuement.',{savoir:1}]}]},

 /* --- Crises et relations --- */
 raid:{l:'sys',t:'Attaque !',x:'{C} attaquent. Leurs troupes sont déjà à vos portes.',c:[
  {t:'Tenir la ligne',v:'honneur',def:1,ok:['La ligne tient. Ils se replient en laissant armes et étendards.',{force:-1,prest:6,joie:4}],ko:['Des quartiers brûlent avant qu’ils ne repartent.',{pop:-.12,joie:-12,or:-25}]},
  {t:'Payer pour qu’ils partent',or:45,ok:['Ils comptent l’or en riant.',{prest:-4,conf:6}]},
  {t:'Les attirer dans un piège',v:'ruse',s:['ruse',3],ok:['Ils tournent en rond, puis tombent dans vos filets.',{force:-2,prest:6}],ko:['Le piège se referme du mauvais côté.',{pop:-.15,joie:-10}]},
  {t:'Demander à leur parler, sans arme',v:'paix',s:['charme',4],ok:['Personne n’avait jamais osé. Leur chef vous écoute.',{conf:28,humeur:12,prest:8,go:'treve'}],ko:['Il vous écoute. Puis il attaque.',{pop:-.1,joie:-8}]}]},
 secours:{l:'sys',t:'Un appel au secours',duo:1,x:'{C2} attaquent {c}, qui vous sont liés. Le message est court : « Venez. »',c:[
  {t:'Envoyer vos forces',v:'honneur',aide:1,ok:['Vous arrivez à temps. Ce jour-là devient une chanson.',{conf:25,conf2:-20,prest:10}],ko:['Vous arrivez trop tard, mais vous êtes venus. {C} passent sous le joug.',{conf:15,conf2:-20,pop:-.06,go:'chute'}]},
  {t:'Négocier avec les attaquants',v:'paix',s:['charme',3],ok:['L’armée fait demi-tour. Tout le monde respire.',{conf:15,conf2:5,rel:20,prest:9}],ko:['On vous raccroche au nez. {C} tombent.',{conf:-10,go:'chute'}]},
  {t:'Ne pas répondre',ok:['{C} tombent. Tous les peuples ont vu votre silence.',{conf:-45,tous:-6,prest:-8,go:'chute'}]}]},
 offre:{l:'sys',t:'Une proposition',x:'Une délégation {dc} arrive chez vous : ils aimeraient ouvrir des échanges.',c:[
  {t:'Signer l’accord',v:'profit',ok:['Les premières caravanes partent le soir même.',{conf:5,prest:4,go:'commerce'}]},
  {t:'Demander d’abord une adresse',s:['charme',2],ok:['Ils sourient : vous êtes durs en affaires.',{adr:1,go:'commerce'}],ko:['Ils trouvent cela déplacé.',{conf:-6}]},
  {t:'Décliner',ok:['Ils repartent sans insister.',{conf:-5}]}]},
 ultimatum:{l:'sys',t:'Ultimatum',x:'{C} exigent un tribut. « Une fois », disent-ils. On dit toujours cela.',c:[
  {t:'Payer',or:35,ok:['L’affaire est réglée. Pour ce cycle.',{conf:7,prest:-4,joie:-3}]},
  {t:'Refuser',v:'liberte',ok:['Votre peuple est fier. {C} ne le sont pas.',{conf:-14,joie:6,prest:3}]},
  {t:'Bluffer sur votre puissance',v:'ruse',s:['ruse',2],ok:['Leur envoyé pâlit et s’excuse.',{prest:7,conf:3}],ko:['Il éclate de rire. C’est la guerre.',{guerre:1,conf:-15}]}]},
 vaincu:{l:'sys',t:'Ils déposent les armes',x:'{C} sont vaincus. Leur sort est entre vos mains, et toute la galaxie regarde.',c:[
  {t:'Les laisser libres et les aider à reconstruire',or:30,v:'honneur',ok:['Ils n’y croient pas. Puis ils y croient.',{humeur:25,tous:8,prest:14,go:'liberes'}]},
  {t:'En faire vos vassaux',v:'ordre',ok:['Un tribut, un serment, un drapeau.',{conf:15,tous:-5,prest:10,go:'vassal'}]},
  {t:'Piller et partir',v:'force',ok:['Vos coffres débordent. Vos ennemis aussi.',{or:120,conf:-30,tous:-10,go:'treve'}]}]},
 crise:{l:'sys',t:'La colère',x:'Les rues sont pleines, les vitres volent. Votre peuple n’en peut plus.',c:[
  {t:'Céder le pouvoir et changer de régime',v:'liberte',ok:['Un nouveau gouvernement s’installe, avec beaucoup d’espoir.',{joie:35,prest:-6,go:'regime'}]},
  {t:'Vider les coffres pour le peuple',or:60,v:'partage',ok:['L’or ne fait pas tout, mais il aide.',{joie:30}]},
  {t:'Réprimer',v:'force',ok:['Le silence revient. Beaucoup sont partis.',{joie:20,pop:-.3,prest:-10,tous:-6}]}]}
};
