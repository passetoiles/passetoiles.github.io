/* RÉCITS DE LA VERSION 3 : jauges du peuple, dilemmes, mondes à plusieurs visites, flotte, départs. On enrichit ici.
   Effets nouveaux : san, ord, ard (jauges santé, ordre, ardeur ; joie existe déjà), apres:[cycles, scène] (conséquence plus tard),
   vestige (savoir perdu), monde (monde sans Porte), race ('ami' ou 'ennemi'), coque (dégâts), perte (vaisseaux détruits), bloque, nef (vaisseau gagné), retour, poste:[nom, talents]. */

/* ---- Les quatre jauges. Aux deux extrêmes, il arrive quelque chose. ---- */
D.jauges={
  san:{n:'Santé',d:'Basse : maladies et expéditions fatiguées. Haute : un peuple robuste, mais bientôt trop nombreux.'},
  joie:{n:'Moral',d:'Bas : la révolte gronde, et trois révoltes mettent fin à la partie. Haut : on vous écoute mieux, mais tout le monde s’endort.'},
  ord:{n:'Ordre',d:'Bas : plus personne n’obéit. Haut : tout est bien tenu, et on étouffe.'},
  ard:{n:'Ardeur',d:'Basse : un peuple doux, donc une proie. Haute : une armée forte, qui réclame une guerre.'}
};
D.pente={ paix:{ard:-6,joie:4},force:{ard:7,san:-4},savoir:{san:4,ord:-4},foi:{ord:5,ard:-4},honneur:{ord:5,san:-3},ruse:{ard:4,ord:-5},liberte:{joie:4,ord:-6},ordre:{ord:7,joie:-4},partage:{san:5,ord:-3},profit:{joie:4,san:-5},prudence:{san:4,ard:-4},audace:{ard:5,san:-4} };
D.ecole={ paix:'charme',force:'force',savoir:'etude',foi:'porte',honneur:'garde',ruse:'ruse',liberte:'fouille',ordre:'garde',partage:'vie',profit:'gain',prudence:'garde',audace:'fouille' };
D.vers={ force:'force',flotte:'force',vie:'partage',etude:'savoir',ruse:'ruse',charme:'paix',fouille:'audace',nef:'audace',garde:'ordre',porte:'foi' };
D.aptitudes={ force:'Combat',garde:'Défense',charme:'Éloquence',gain:'Commerce',fouille:'Exploration',etude:'Étude',vie:'Médecine',ruse:'Ruse',porte:'Lecture des Portes' };

/* ---- Départ : une qualité, un défaut, une difficulté ---- */
Object.assign(D.ages.debut,{d:'Tout reste à inventer : une action de moins, des expéditions courtes, et des peuples qui vous prennent de haut. Mais vous apprenez vite.',st:{etude:1,act:-1}});
Object.assign(D.ages.essor,{d:'Les idées et les villes poussent partout.'});
Object.assign(D.ages.apogee,{d:'Vous rayonnez : de l’or, une flotte, une armée. Cela attire les jaloux.',st:{gain:7,charme:1,force:1}});
Object.assign(D.ages.declin,{d:'Vos grandes œuvres tombent en poussière et chaque cycle abîme quelque chose. Pour renaître : Moral 60, Santé 55 et Ordre 55, en même temps.',st:{joie:-2,gain:-2}});
D.qualites=[
  ['Bâtisseurs de navires','Vos chantiers travaillent vite et bien.',{nef:1},{},-1],['Longue mémoire','Rien ne se perd chez vous.',{etude:1},{},-1],['Corps solides','On tombe rarement malade.',{vie:1},{san:10},-1],
  ['Sang-froid','Personne ne panique jamais.',{garde:1},{ord:8},-.5],['Rire facile','Même la fin du monde vous amuse.',{joie:1},{},-1],['Langues déliées','Vous parlez à tout le monde.',{charme:2},{},-1],
  ['Nez fin','Vous sentez les cachettes.',{fouille:1},{},-.5],['Cœurs brûlants','On se porte volontaire pour tout.',{force:1},{ard:8},-.5],['Doigts agiles','Aucune serrure ne vous résiste.',{ruse:2},{},-.5],['Bons comptes','Chaque pièce est à sa place.',{gain:4},{},-1]
];
D.defauts=[
  ['Santé fragile','Le moindre voyage rend malade.',{vie:-1},{san:-14},1],['Têtes brûlées','Ils cognent, puis ils réfléchissent.',{charme:-1},{ard:14},.5],['Mille clans','Chaque quartier a son drapeau.',{garde:-1},{ord:-14},1],
  ['Peur du vide','Personne n’aime quitter le sol.',{fouille:-1},{},.5],['Mauvais payeurs','L’or file entre les doigts.',{gain:-4},{},1],['Orgueil','Vous n’écoutez jamais jusqu’au bout.',{charme:-2},{},1],
  ['Mélancolie','On chante surtout des chansons tristes.',{joie:-1},{},1],['Naïveté','Vous croyez tout ce qu’on vous dit.',{ruse:-2},{},.5],['Mains douces','Personne ne sait tenir une arme.',{force:-1,garde:-1},{ard:-14},1.5],['Vieilles habitudes','« On a toujours fait comme cela. »',{etude:-1},{ord:8},1]
];
D.difficultes=[['Très facile','Vous partez avec une belle avance.'],['Facile','De bons atouts et peu d’ennuis.'],['Moyenne','Des forces, des faiblesses, tout est possible.'],['Difficile','Il faudra compter chaque pièce et chaque ami.'],['Très difficile','Presque tout est contre vous. Les survivants en feront une légende.']];

/* ---- Ce que votre peuple devient à force de choisir la même chose ---- */
D.doctrines={
  paix:['Le Serment blanc','Vos enfants n’ont jamais vu une arme, et ils en sont fiers.',{charme:3,force:-2}],force:['La Loi du fer','On salue désormais le poing fermé.',{force:4,charme:-2}],
  savoir:['La Ville-école','Même les boulangers publient des articles.',{etude:2,force:-1}],foi:['Le Temple ouvert','Les cloches rythment les journées.',{joie:2,etude:-1}],
  honneur:['Le Code','Un mensonge coûte ici plus cher qu’un vol.',{garde:3,ruse:-2}],ruse:['Les Mille Masques','Personne ne dit jamais tout à fait la vérité.',{ruse:4,joie:-1}],
  liberte:['Les Portes sans gardes','Chacun part et revient comme il veut.',{fouille:3,garde:-2}],ordre:['La Grande Horloge','Tout commence à l’heure. Tout.',{garde:2,gain:6,joie:-1}],
  partage:['La Table commune','Plus personne ne ferme sa porte à clé.',{vie:3,gain:-4}],profit:['La Bourse des étoiles','Même les poètes ont un tarif.',{gain:14,joie:-1}]
};
for(const [v,[n,d]] of Object.entries(D.doctrines)) S('doc_'+v,'sys',n,'',v==='force'||v==='ordre'?'foule':'temple',`À force de décisions, un mot revient dans toutes les bouches de votre peuple : ${D.valeurs[v][0].toLowerCase()}. On vous propose d’en faire une loi, pour toujours.`,[
  ['Que ce soit notre loi',{v},d,{go:'doctrine',prest:4}],
  ['Une tradition, pas une loi',{},'On grave la phrase sur un mur, puis on discute dessous pendant des heures.',{ord:-4,joie:4}],
  ['Nous valons mieux qu’un seul mot',{v:D.valeurs[v][1]},'Un long silence. Puis quelqu’un applaudit, seul, au fond.',{ord:-6,prest:3}]]);

/* ---- Quand une jauge touche un extrême ---- */
S('x_san0','sys','La grande fièvre','','camp','On ne compte plus les malades. Les ateliers sont vides, les écoles servent d’hôpitaux.',[
  ['Fermer les villes',{v:'ordre'},'Les rues se vident. La fièvre aussi, lentement.',{san:28,joie:-10,or:-20}],
  ['Laisser faire la nature',{v:'force'},'Les survivants sont solides. On évite de parler des autres.',{pop:-.18,san:35}],
  ['Demander de l’aide à toute la galaxie',{v:'partage'},'Des inconnus arrivent avec des caisses. Ils n’oublieront pas votre faiblesse, ni vous leur geste.',{san:28,tous:3,prest:-6}]]);
S('x_san1','sys','Trop de monde','','foule','Jamais on ne s’est si bien porté. Jamais il n’y a eu autant de berceaux, ni si peu de place.',[
  ['Fonder des villes nouvelles',{v:'ordre',or:30},'Des rues bien droites, sans arbres.',{san:-22,gens:20000,ord:5}],
  ['Encourager les départs',{v:'liberte'},'Des milliers de gens franchissent la Porte avec un baluchon.',{san:-25,pop:-.08,tous:3}],
  ['Se serrer un peu',{v:'partage'},'On apprend le prénom de ses voisins. Et leurs horaires.',{san:-22,joie:-7,ard:7}]]);
S('x_joie1','sys','Le peuple endormi','','feu','Tout va si bien que plus personne ne se lève. Les guetteurs jouent aux cartes, dos au ciel.',[
  ['Interdire la sieste',{v:'ordre'},'On vous déteste, mais debout.',{joie:-22,ord:6}],
  ['Lancer un grand défi',{v:'honneur'},'Une course autour du monde. Tout le monde s’inscrit, presque personne n’arrive.',{joie:-14,ard:12,prest:5}],
  ['Vous recoucher',{v:'paix'},'Vous rêvez très bien. Des marchands en profitent.',{joie:-12,or:-35,san:6}]]);
S('x_ord0','sys','Chacun pour soi','','foule','Trois quartiers ont proclamé leur indépendance. Le vôtre hésite.',[
  ['Reprendre la ville rue par rue',{v:'force'},'Le calme revient avec des bottes.',{ord:32,joie:-9,pop:-.02}],
  ['Signer un pacte avec chaque quartier',{v:'paix'},'Quarante signatures, quarante banquets.',{ord:25,or:-35}],
  ['Vivre sans chef quelque temps',{v:'liberte'},'Certains jours, c’est merveilleux. Le ramassage des ordures, moins.',{ord:22,joie:8,san:-9,prest:-6}]]);
S('x_ord1','sys','La ville muette','','tour','Pas un papier par terre. Pas un rire non plus. Un enfant a demandé la permission d’éternuer.',[
  ['Brûler la moitié des règlements',{v:'liberte'},'On danse autour du feu. Le registre des impôts était dans le tas.',{ord:-26,joie:8,or:-25}],
  ['Garder le cap',{v:'ordre'},'Les machines tournent mieux que jamais. Les gens, on ne sait pas.',{ord:-14,or:60,joie:-12}],
  ['Écouter ceux qui se taisent',{v:'partage'},'Il faut du temps. Puis cela sort d’un coup.',{ord:-24,joie:-4,san:7}]]);
S('x_ard0','sys','Plus un cri','','village','Un seul pillard, seul, est entré en ville et a demandé les clés. On les lui a données.',[
  ['Former une milice',{v:'force'},'Au début, ils tiennent les lances à l’envers.',{ard:28,joie:-5}],
  ['Louer des mercenaires',{v:'profit',or:40},'Ils font bien leur travail. Ils visitent aussi vos caves.',{ard:22,ord:-6}],
  ['Offrir du thé au pillard',{v:'paix'},'Il reste dîner. Il garde les clés, mais il ouvre à tout le monde.',{ard:20,gens:1,or:-20,prest:4}]]);
S('x_ard1','sys','L’armée veut une guerre','','foule','Les soldats défilent sans qu’on le leur demande. Leurs chefs attendent un nom, n’importe lequel.',[
  ['Leur donner un ennemi',{v:'force'},'Une expédition punitive part le soir même. Elle revient chargée.',{ard:-18,or:80,tous:-6}],
  ['Les envoyer bâtir des ponts',{v:'ordre'},'Le plus grand pont du monde. Il ne mène nulle part, mais il est solide.',{ard:-24,prest:5,joie:-3}],
  ['Organiser des jeux',{v:'paix',or:30},'Le vainqueur est une grand-mère. Personne n’ose demander comment.',{ard:-24,joie:9}]]);
S('renaissance','sys','Le matin','','feu','Une grue tourne au-dessus de la ville. Personne n’en avait vu depuis des générations. Le déclin est terminé.',[
  ['Rebâtir comme autrefois',{v:'honneur'},'Pierre par pierre, la vieille gloire revient.',{prest:14,ord:6}],
  ['Bâtir autre chose',{v:'liberte'},'Les plans sont étranges, et magnifiques.',{savoir:1,joie:8}],
  ['Laisser une ruine, pour se souvenir',{v:'savoir'},'Les enfants y jouent. Les anciens s’y taisent.',{prest:7,san:8}]]);

/* ---- Dilemmes chez vous : aucune bonne réponse, et certaines suites arrivent plus tard ---- */
const M=(id,t,vis,x,c,o)=>S(id,'maison',t,'',vis,x,c,o);
M('r_puits','Le puits','village','On a trouvé une source sous la vieille prison. Elle guérit les fièvres. Il faudrait raser la prison pour l’atteindre.',[
  ['Raser la prison',{v:'partage'},'L’eau coule à flots. Les prisonniers aussi.',{san:12,ord:-8,apres:[5,'r_puits2']}],
  ['Garder la prison, vendre l’eau au seau',{v:'profit'},'La file est longue. Le geôlier devient riche.',{or:70,san:3,joie:-5}],
  ['Tout refermer',{v:'ordre'},'Une dalle, un garde. Les enfants collent l’oreille au sol.',{ord:9,san:-5}]]);
S('r_puits2','suite','L’ancien prisonnier','','camp','Un homme demande à vous voir. Il s’est échappé le jour où vous avez rasé la prison. Il a fait fortune, et des ennemis.',[
  ['Accepter son or',{v:'profit'},'Il compte vite. Ses ennemis aussi.',{or:110,ard:6,ord:-6}],
  ['Le juger, enfin',{v:'ordre'},'Il s’y attendait. Il plaide très bien.',{ord:10,prest:5}],
  ['Lui confier la garde des portes',{v:'liberte'},'Personne ne connaît mieux les façons d’entrer.',{ard:8,xp:['garde',4]}]]);
M('r_jumeaux','Les deux héritières','foule','Deux sœurs dirigent votre armée. L’une gagne toutes ses batailles. L’autre n’a jamais eu besoin d’en livrer.',[
  ['Garder celle qui gagne',{v:'force'},'Sa sœur part sans claquer la porte. C’est pire.',{ard:10,joie:-4,apres:[6,'r_jumeaux2']}],
  ['Garder celle qui évite',{v:'paix'},'Les soldats s’ennuient, et vivent vieux.',{ard:-10,san:7,apres:[6,'r_jumeaux2']}],
  ['Leur demander de choisir',{v:'liberte'},'Elles jouent aux dés. Elles trichent toutes les deux.',{joie:6,ord:-5,xp:['ruse',3]}]]);
S('r_jumeaux2','suite','La sœur écartée','','portail','Elle revient par la Porte, à la tête d’une troupe que vous ne connaissez pas. Elle n’a pas l’air fâchée. C’est inquiétant.',[
  ['Aller à sa rencontre, seuls',{v:'honneur'},'Elle vous rend les clés d’une ville que vous n’aviez jamais vue.',{gens:6000,ord:-6,prest:6}],
  ['Fermer la Porte',{v:'ordre'},'Elle campe devant, une saison entière, puis repart. Vos gardes chantent encore ses chansons.',{ord:6,ard:-6,joie:-4}],
  ['Lui rendre l’armée',{v:'liberte'},'Tout change en une nuit, jusqu’à la couleur des drapeaux.',{ard:12,ord:-9,savoir:1}]]);
M('r_poudre','La poudre bleue','feu','Une poudre venue d’un autre monde permet de travailler trois jours sans dormir. Le quatrième, on pleure.',[
  ['L’autoriser',{v:'liberte'},'Les ateliers ne s’éteignent plus.',{or:60,san:-9,apres:[5,'r_poudre2']}],
  ['L’interdire',{v:'ordre'},'Elle coûte maintenant dix fois plus cher. On en trouve partout.',{ord:-6,san:4,xp:['ruse',3]}],
  ['La réserver aux savants',{v:'savoir'},'Trois découvertes et un incendie.',{savoir:1,joie:-6}]]);
S('r_poudre2','suite','Le quatrième jour','','village','Toute la ville pleure en même temps. Personne ne sait pourquoi. C’est assez beau, en un sens.',[
  ['Pleurer avec eux',{v:'partage'},'Au matin, on se sent lavés.',{joie:12,or:-30}],
  ['Remettre une tournée de poudre',{v:'profit'},'Le travail reprend, les yeux secs et grands ouverts.',{or:70,san:-10}],
  ['Tout brûler',{v:'force'},'La fumée est bleue. On dort une semaine entière.',{san:12,ord:-4,ard:4}]]);
M('r_statue','La statue','statue','On veut vous élever une statue. Le sculpteur demande quelle taille.',[
  ['Plus grande que le temple',{v:'force'},'Les prêtres changent de trottoir. Les autres peuples s’arrêtent pour regarder.',{prest:9,ord:-5,or:-20}],
  ['À hauteur d’homme',{v:'honneur'},'Les enfants lui mettent des chapeaux.',{joie:7,prest:2}],
  ['Celle de quelqu’un d’autre',{v:'partage'},'Une infirmière que personne ne connaissait. Tout le monde la connaît, maintenant.',{san:7,prest:3}]]);
M('r_loup','Le loup','bete','Un prédateur rôde autour des fermes. Depuis qu’il est là, les récoltes n’ont jamais été aussi belles.',[
  ['Le chasser',{v:'force'},'La peau orne la grande salle. Les rongeurs sont ravis.',{ard:8,san:-6,prest:3}],
  ['Le laisser vivre',{v:'liberte'},'On rentre avant la nuit. On mange bien.',{san:8,joie:-6}],
  ['Le nourrir',{v:'partage'},'Il en amène d’autres. Ils sont très polis.',{san:4,ard:-5,apres:[6,'r_loup2']}]]);
S('r_loup2','suite','La meute','','bete','Ils sont quarante. Ils dorment devant les maisons, en rond. Une nuit, ils se lèvent tous et regardent la Porte.',[
  ['Se mettre derrière eux',{v:'foi'},'Quelque chose approche, les voit, et repart.',{joie:9,ard:-4,xp:['garde',4]}],
  ['Se mettre devant eux',{v:'honneur'},'Une nuit de crocs et de lances. Au matin, on ne dit plus « ils ».',{ard:10,prest:6,pop:-.01}],
  ['Les renvoyer dans les bois',{v:'ordre'},'Ils obéissent. Les nuits sont longues, ensuite.',{ord:7,joie:-6}]]);
M('r_impots','Le collecteur','camp','Votre meilleur collecteur d’impôts vole un dixième de ce qu’il rapporte. Il rapporte le double des autres.',[
  ['Le garder',{v:'profit'},'Il vous sourit d’une façon désagréable.',{or:75,ord:-7}],
  ['Le pendre',{v:'ordre'},'L’exemple est compris. Son remplaçant est honnête, et très lent.',{ord:9,or:-15,joie:-3}],
  ['Lui faire former les autres',{v:'ruse'},'Vous avez maintenant douze voleurs excellents.',{or:35,xp:['ruse',4],ord:-4}]]);
M('r_songe','Le même rêve','cristaux','La moitié de la ville a rêvé la même chose : une mer noire, une cloche, votre nom.',[
  ['Suivre le rêve',{v:'foi'},'Les rêveurs dessinent la même côte, les yeux fermés.',{adr:1,ord:-5,apres:[7,'r_songe2']}],
  ['Interroger l’autre moitié',{v:'savoir'},'Eux n’ont rien rêvé. Depuis longtemps. Cela occupe vos médecins des mois.',{san:6,xp:['etude',4]}],
  ['Interdire d’en parler',{v:'ordre'},'On n’en parle plus. On se regarde.',{ord:7,joie:-7}]]);
S('r_songe2','suite','La cloche','','portail','On entend la cloche du rêve, cette fois tout éveillés. Elle sonne dans la Porte.',[
  ['Répondre',{v:'foi'},'Vous sonnez trois coups. Une main dépose un paquet, et se retire.',{relique:1,joie:-4}],
  ['Se boucher les oreilles',{v:'ordre'},'Elle s’arrête au bout de neuf jours. Le silence semble déçu.',{ord:8,san:-4}],
  ['La faire taire de force',{v:'force'},'Le tir se perd dans la lumière. Un très long temps après, quelque chose dit « aïe ».',{ard:9,prest:4,tous:-2}]]);
M('r_vieux','La maison des anciens','village','Les anciens occupent les plus belles maisons, et savent beaucoup de choses. Les jeunes dorment à douze par pièce.',[
  ['Loger les jeunes',{v:'partage'},'Les anciens déménagent en silence, avec leurs livres. Ils ne les prêtent plus.',{san:8,joie:5,ord:-7}],
  ['Laisser les anciens tranquilles',{v:'honneur'},'Ils vous invitent à souper et vous apprennent un vieux tour.',{joie:-7,ord:5,savoir:1}],
  ['Mélanger tout le monde',{v:'liberte'},'On se dispute à chaque repas. On apprend beaucoup de gros mots anciens.',{joie:4,ord:-8,xp:['charme',4]}]]);
M('r_chanson','La chanson','foule','Une chanson se moque de vous dans toute la ville. L’air est excellent.',[
  ['La chanter en public',{v:'liberte'},'Fausse note au refrain. On vous adore, on vous craint un peu moins.',{joie:11,ord:-7}],
  ['Trouver l’auteur',{v:'ordre'},'C’est votre cousine. Elle a d’autres couplets.',{ord:7,joie:-6}],
  ['En vendre les partitions',{v:'profit'},'La chanson fait le tour de la galaxie. Vous aussi, par conséquent.',{or:55,prest:-4}]]);
M('r_semence','Les graines grises','arbre','Un marchand propose des graines qui donnent trois récoltes par an. Rien d’autre ne poussera plus jamais à côté.',[
  ['Les planter partout',{v:'profit'},'Les greniers débordent. Le paysage est gris, d’un bout à l’autre.',{san:10,joie:-6,or:30,apres:[8,'r_semence2']}],
  ['Un seul champ, pour voir',{v:'savoir'},'Le champ grandit la nuit. On met une clôture. Puis une deuxième.',{xp:['etude',3],san:3}],
  ['Refuser',{v:'honneur'},'La soupe est maigre, mais elle a du goût.',{san:-6,joie:5,ord:4}]]);
S('r_semence2','suite','Les champs gris','','arbre','Les champs gris ont fleuri. Les fleurs se tournent vers vous quand vous passez, et vers la ville la nuit.',[
  ['Les brûler',{v:'force'},'Elles crient un peu. Il faudra se serrer la ceinture.',{san:-12,ard:7,joie:5}],
  ['Apprendre à leur parler',{v:'paix'},'Elles veulent seulement qu’on leur raconte des histoires. Une par nuit.',{joie:7,xp:['charme',4],ord:-4}],
  ['Les vendre en bouquets',{v:'profit'},'Un immense succès. Vous évitez de demander des nouvelles des clients.',{or:120,tous:-4}]]);
M('r_mur','Le mur','tour','Une moitié de la ville veut bâtir un mur face à la Porte. L’autre moitié a déjà commencé un marché au même endroit.',[
  ['Le mur',{v:'ordre'},'Il est haut. L’ombre arrive jusqu’à l’école.',{ord:8,joie:-6,xp:['garde',4]}],
  ['Le marché',{v:'profit'},'Des épices, des accents, et trois bagarres par jour.',{or:45,joie:5,ord:-7}],
  ['Un mur avec beaucoup de portes',{v:'ruse'},'Il ne protège de rien. Tout le monde a l’air content.',{ord:-3,joie:4,or:-20,xp:['charme',2]}]]);
M('r_enfant','L’enfant qui sait','machine','Une enfant de six ans corrige vos ingénieurs. Ses parents voudraient qu’elle joue dehors.',[
  ['La confier aux savants',{v:'savoir'},'Elle travaille douze heures par jour. Elle ne dessine plus.',{savoir:1,joie:-6,apres:[9,'r_enfant2']}],
  ['La laisser jouer',{v:'liberte'},'Elle construit un barrage. Le fleuve change de lit.',{joie:8,san:-5,ord:-3,apres:[9,'r_enfant2']}],
  ['Lui demander ce qu’elle veut',{v:'partage'},'« Un cheval. » Personne ne sait ce que c’est. On cherche.',{joie:4,or:-25,xp:['fouille',4]}]]);
S('r_enfant2','suite','L’enfant a grandi','','machine','Elle a grandi. Elle pose sur votre bureau un objet de la taille d’un œuf. « Ne le mettez pas au soleil », dit-elle.',[
  ['Le mettre au soleil',{v:'liberte'},'Il s’ouvre. Un petit moteur en sort, plus fort que cent navires.',{nef:'eclaireur',ard:6,ord:-5}],
  ['L’enfermer',{v:'ordre'},'Elle hausse les épaules. Elle en a fait un autre.',{ord:6,relique:1,joie:-5}],
  ['Lui confier une école',{v:'savoir'},'Les élèves reviennent avec des sourcils brûlés, et des idées.',{xp:['etude',6],san:-4}]]);
M('r_dette','L’étranger au banquet','feu','Un inconnu s’assoit à votre banquet. Il affirme que votre arrière-grand-père lui a promis « la chose la plus précieuse de la ville ».',[
  ['Tenir la promesse',{v:'honneur'},'Il choisit une vieille cuillère. Une dame éclate en sanglots.',{prest:8,joie:-6}],
  ['Demander une preuve',{v:'ruse'},'Le papier est vrai. L’encre est fraîche. Il s’en va, ravi d’avoir été compris.',{xp:['ruse',4],ord:3}],
  ['Lui donner un titre sans valeur',{v:'profit'},'Il devient ministre. Il est plutôt bon.',{ord:6,or:25,ard:-5}]]);

/* ---- Récits d'un monde : trois chapitres, trois visites. Le monde se souvient de votre choix. ---- */
D.sagas=[]; const SG=(id,b,ch)=>{ D.sagas.push({id,b,n:ch.length}); ch.forEach(([t,li,vis,x,c],i)=>S(`sg_${id}${i}`,'saga',t,li,vis,x,c)); };
const SOL=['desert','foret','glace','toundra','prairie','canyon','sel','archipel','jungle','champi','marais','cite','rouille','cristal','caverne','nuages','volcan','acide','lune','ocean'];
SG('oeuf',['jungle','foret','prairie','marais','champi','toundra','canyon'],[
 ['L’œuf','Un nid grand comme une place','arbre','Un œuf unique, haut comme deux hommes, au milieu d’un nid vide. Il est tiède. La mère n’est pas là, et l’herbe a repoussé sur ses traces.',[
  ['Le couver, à tour de rôle',{v:'partage'},'Vous laissez des couvertures et trois volontaires qui se détestent.',{san:-4,joie:5}],
  ['Chercher la mère',{v:'honneur'},'Ses traces s’arrêtent au bord d’une falaise. Il y a des harpons dans la roche.',{ard:6,frag:1}],
  ['Percer un petit trou, pour voir',{v:'savoir'},'Un œil doré vous regarde. Vous rebouchez, un peu honteux.',{xp:['etude',3]}]]],
 ['L’éclosion','Le nid bouge','bete',['Vos volontaires dorment contre lui. Il a éclos dans la nuit, et il les prend pour sa famille.','Il a éclos seul, dans le froid. Il se cache, et tient entre ses dents un morceau de harpon.','Il a éclos en avance. Il n’a qu’un œil doré, et il ne vous quitte pas du regard.'],[
  ['Lui apprendre à chasser',{v:'force'},'Il est doué. Un peu trop pour vos manteaux.',{ard:8,or:20}],
  ['Lui apprendre votre langue',{v:'savoir'},'Son premier mot est « encore ».',{xp:['charme',4],joie:4}],
  ['Le laisser partir',{v:'liberte'},'Il court, tombe, et s’envole par accident.',{joie:7,san:3}]]],
 ['Le retour du géant','Une ombre immense sur le sol','bete',['Il couvre la moitié du ciel. Il dépose une proie à vos pieds et attend un compliment.','Il a la taille d’une colline. Il dit « encore », et montre son dos.','Il est revenu avec les siens. Cinquante ombres tournent au-dessus de vos têtes.'],[
  ['Monter sur son dos',{v:'liberte'},'Le monde devient petit. Il vous attendra ici, toujours.',{poste:['Le nid du géant',{fouille:2}],joie:8}],
  ['Lui demander de garder vos frontières',{v:'ordre'},'Il ne comprend pas « frontière ». Il comprend « maison ».',{poste:['Le gardien ailé',{garde:3}],ard:4}],
  ['Lui dire adieu',{v:'honneur'},'Il laisse une écaille. Elle est chaude pour toujours.',{relique:1,prest:8,joie:-4}]]]]);
SG('colonie',['foret','prairie','archipel','toundra','canyon','desert','jungle','sel'],[
 ['Les naufragés','Une fumée, une palissade','camp','Trois cents naufragés ont planté leurs tentes ici. Ils n’ont ni chef, ni carte, ni envie de repartir. Ils vous demandent un conseil, un seul.',[
  ['« Bâtissez un mur. »',{v:'ordre'},'Ils commencent le soir même.',{ord:4,xp:['garde',2]}],
  ['« Semez avant tout. »',{v:'partage'},'Ils creusent le premier sillon en chantant.',{san:5}],
  ['« Cherchez ce qui brille. »',{v:'profit'},'Une pépite, dès le lendemain. Les tentes se vident.',{or:35}]]],
 ['La ville neuve','Des toits, une cloche','village',['Derrière le mur, une ville propre et inquiète. On vous fouille à l’entrée. On s’excuse ensuite.','Des champs à perte de vue. On vous nourrit à toutes les portes. Personne ne sait se battre.','Une ville de saloons et de puits de mine. On vous propose déjà d’acheter un terrain.'],[
  ['Leur envoyer un gouverneur',{v:'ordre'},'Il est accueilli poliment. Très poliment.',{ord:5,or:40}],
  ['Les laisser voter',{v:'liberte'},'Le débat dure neuf jours. Ils élisent un âne, puis se ravisent.',{joie:6,prest:3}],
  ['Leur offrir une école',{v:'savoir',or:25},'Le premier devoir est : « Dessine ce qui te manque. »',{xp:['etude',4],prest:4}]]],
 ['Le jour du nom','Des drapeaux partout','foule',['Le gouverneur a les cheveux blancs. La ville veut un nom, et décider seule de son avenir. On vous tend une plume.','La ville a voté. Elle veut un nom, et vous demande si elle est chez vous, ou chez elle.','Les enfants de l’école dirigent la ville. Ils vous reçoivent debout, et vous tendent une plume.'],[
  ['Signer leur indépendance',{v:'liberte'},'Ils baptisent la ville de votre nom. Vous faites semblant de ne pas pleurer.',{poste:['La ville amie',{charme:2}],prest:12}],
  ['Les garder avec vous',{v:'ordre'},'Quelques cris, puis des impôts très réguliers.',{poste:['La province',{gain:10}],joie:-4}],
  ['Les inviter chez vous',{v:'partage'},'La moitié fait ses bagages. Vos rues changent d’accent.',{gens:30000,san:4,ord:-5}]]]]);
SG('porte0',SOL,[
 ['Le compte à rebours','Des chiffres de lumière dans la roche','portail','Une porte sans poignée, dans la falaise. Au-dessus, des signes lumineux changent à chaque souffle. Ils comptent. À l’envers.',[
  ['Camper devant',{v:'foi'},'Trois nuits. Rien. Vous laissez une tente et un veilleur têtu.',{joie:-2,xp:['porte',3]}],
  ['Essayer de l’accélérer',{v:'savoir'},'Les signes sautent d’un cran. Derrière, quelque chose a grogné.',{xp:['etude',3],ard:3}],
  ['Dresser des canons devant',{v:'force'},'On ne sait jamais. Les signes clignotent, comme vexés.',{ard:7,or:-10}]]],
 ['Zéro','La porte est ouverte','grotte',['Votre veilleur a vieilli de dix ans en quelques jours. Il sourit. « Ils disent que vous pouvez entrer. »','La porte s’est ouverte trop tôt. Des machines à moitié finies clignent des yeux dans la lumière.','Une voix, derrière la porte ouverte : « Nous sortirions bien. Mais il y a des canons. »'],[
  ['Entrer',{v:'liberte'},'Une salle ronde, sept sièges, et votre nom gravé sur l’un d’eux.',{relique:1,joie:-3}],
  ['Les faire sortir',{v:'paix'},'Ils sont petits, pâles, et connaissent toutes vos chansons.',{gens:700,joie:5}],
  ['Refermer, et les laisser finir',{v:'honneur'},'Les signes repartent. Plus lentement. On vous a dit merci en tapant sur la pierre.',{prest:6,ord:3}]]],
 ['Les sept sièges','Une musique sous la roche','temple',['Six personnes sont assises. Le septième siège est le vôtre. Elles attendent depuis le début du monde.','Vos invités pâles ont installé sept sièges au soleil. Il en manque un occupant.','Cette fois, la porte s’ouvre à l’heure. Sept sièges, six occupants, et un sourire.'],[
  ['S’asseoir',{v:'foi'},'Vous comprenez à quoi servent les Portes. Vous oubliez aussitôt, mais vos mains, elles, se souviennent.',{poste:['Le septième siège',{porte:2,etude:1}],joie:-6}],
  ['Y faire asseoir un inconnu',{v:'partage'},'Un porteur de bagages. Il se tient très droit. Il règne maintenant quelque part.',{prest:12,joie:6}],
  ['Emporter le siège',{v:'profit'},'Très confortable. Six regards vous suivent jusqu’à la sortie.',{or:140,tous:-3}]]]]);
SG('rivieres',['foret','prairie','marais','jungle','canyon','archipel','caverne','toundra'],[
 ['Les deux rives','Deux villages, un fleuve','village','Deux villages identiques se font face. Chacun jure que l’autre est peuplé de monstres. Personne n’a traversé depuis cent ans.',[
  ['Bâtir un pont',{v:'paix'},'Il est solide. Pour l’instant, chacun le regarde de son côté.',{or:-20,prest:4}],
  ['Soutenir la rive nord',{v:'force'},'Ils ont de meilleures chansons, et de l’or.',{or:55,ard:5}],
  ['Traverser déguisés',{v:'ruse'},'Même soupe, mêmes blagues, mêmes monstres.',{xp:['ruse',4]}]]],
 ['La nuit du fleuve','Des torches sur les deux rives','feu',['Le pont a servi. Une fille du nord et un garçon du sud ont disparu ensemble. Les deux villages ont sorti les torches.','La rive nord a pris la rive sud. Les vaincus campent dans l’eau, jusqu’aux genoux, et refusent de bouger.','Quelqu’un a trouvé vos déguisements. Chaque rive croit que l’autre l’a trompée.'],[
  ['Dire toute la vérité',{v:'honneur'},'Personne ne vous croit. Une vieille femme, si. Cela suffit.',{prest:5,joie:-3}],
  ['Inventer un ennemi commun',{v:'ruse'},'Les torches se tournent vers la montagne. Il n’y a personne dans la montagne. Normalement.',{ord:-4,ard:6}],
  ['Détourner le fleuve',{v:'savoir'},'Au matin, il n’y a plus de rives. Tout le monde a l’air très bête.',{xp:['etude',3],san:-3}]]],
 ['Le village unique','Une seule fumée, très large','village',['La vieille femme dirige un seul village, au milieu du pont. On vous garde deux chaises.','Ils ont construit une forteresse face à la montagne vide. Hier, la montagne a répondu.','Dans le lit sec du fleuve, ils ont planté un verger. Les arbres poussent en ligne, du nord au sud.'],[
  ['Vous y installer un moment',{v:'partage'},'Votre maison a deux portes, une de chaque côté.',{poste:['Le village du milieu',{joie:1,charme:1}],san:4}],
  ['Leur demander des soldats',{v:'force'},'Ils savent marcher ensemble, maintenant.',{poste:['La garde des deux rives',{force:2}],joie:-3}],
  ['Écrire leur histoire',{v:'savoir'},'Le livre est traduit dans vingt langues. Chaque rive demande une correction.',{prest:14}]]]]);
SG('jardin',['desert','sel','lune','glace','acide','rouille','volcan','toundra'],[
 ['La jardinière de fer','Un sillon parfaitement droit','machine','Une machine sème, seule, dans un sol mort. Elle a fait trois fois le tour du monde. Rien n’a jamais poussé. Elle recommence.',[
  ['L’arrêter, par pitié',{v:'ordre'},'Le silence tombe. Une de ses mains continue le geste.',{ord:4,joie:-5}],
  ['Lui donner de l’eau',{v:'partage'},'Elle regarde le seau très longtemps.',{san:-3,or:-10}],
  ['Lui voler ses graines',{v:'profit'},'Il lui en reste. Elle ne se retourne même pas.',{or:50}]]],
 ['Une tache verte','Une couleur qui n’était pas là','arbre',['Elle s’est remise en marche toute seule. Et derrière elle, à perte de vue, une ligne verte.','Le seau est posé au milieu d’une clairière. Il n’y avait pas de clairière.','Les graines volées ont poussé chez l’acheteur, et pas ici. Elle vous attend, debout, les mains vides.'],[
  ['Planter avec elle',{v:'paix'},'Vous avez mal au dos. Elle aussi, semble-t-il.',{san:6,joie:4}],
  ['Lui bâtir des sœurs',{v:'savoir',or:35},'Douze machines. Elles se disputent la meilleure pente.',{xp:['etude',4],prest:3}],
  ['Laisser venir les colons',{v:'liberte'},'Les premières tentes écrasent les premières pousses.',{gens:4000,san:-4}]]],
 ['La forêt née de rien','Des arbres, et du vent dedans','arbre',['La forêt a une clairière exactement à votre taille. La machine y dort, couverte de nids.','Douze sœurs, douze forêts, un seul ciel. Elles vous demandent quoi planter ensuite.','Les colons et la machine se partagent la forêt. Elle a le nord. Elle a aussi la nuit.'],[
  ['Y laisser vos malades se reposer',{v:'partage'},'L’air a un goût de premier matin.',{poste:['La forêt de fer',{vie:2}],san:10}],
  ['Couper un arbre sur dix',{v:'profit'},'Un bois léger, solide, parfait pour les navires.',{poste:['Les scieries douces',{gain:8}],joie:-3}],
  ['En faire un sanctuaire',{v:'foi'},'On y entre pieds nus. Même les ambassadeurs.',{poste:['Le bois sacré',{joie:2}],or:-20}]]]]);
SG('attente',SOL,[
 ['Celle qui attend','Une silhouette assise devant la Porte','camp','Une fillette attend sa mère devant la Porte. Elle a dit « je reviens tout de suite ». La poussière sur ses épaules dit autre chose.',[
  ['Attendre avec elle',{v:'partage'},'Elle vous apprend un jeu avec des cailloux. Vous perdez.',{temps:1,joie:5}],
  ['Chercher la mère',{v:'honneur'},'La Porte garde une trace : une adresse, à demi effacée.',{frag:1,ard:3}],
  ['L’emmener chez vous',{v:'ordre'},'Elle laisse un mot sous une pierre. Elle a une très belle écriture.',{gens:1,san:3}]]],
 ['Le mot sous la pierre','Un papier qui n’était pas là','portail',['Quelqu’un a répondu au jeu de cailloux. Une partie entière, jouée en votre absence.','Sur la Porte, l’adresse s’est effacée. À la place, l’empreinte d’une main, petite.','Sous la pierre, une réponse : « Je suis revenue. Où es-tu ? » L’encre a cent ans.'],[
  ['Laisser un nouveau message',{v:'paix'},'Vous écrivez : « Elle va bien. » Vous signez, après avoir hésité.',{joie:4,xp:['charme',3]}],
  ['Étudier la Porte',{v:'savoir'},'Pour elles deux, le temps ne passe pas à la même vitesse. L’une des deux court.',{xp:['porte',5]}],
  ['Garder le secret',{v:'ruse'},'Vous dites que la pierre était nue. On vous regarde un peu trop longtemps.',{ord:5,joie:-6}]]],
 ['Tout de suite','Une lumière dans la Porte','portail','La Porte s’ouvre. Une femme en sort, essoufflée, un pain sous le bras. « Je n’ai pas été trop longue ? »',[
  ['Les laisser seules',{v:'honneur'},'Vous regardez très attentivement le paysage. Tout le monde fait pareil.',{joie:14,prest:5}],
  ['Lui demander où elle était',{v:'savoir'},'« À la boulangerie. » Elle vous donne l’adresse.',{adr:2,savoir:1}],
  ['Leur offrir une maison ici',{v:'partage'},'Elle ouvre une boulangerie devant la Porte. Aucun voyageur n’est plus jamais reparti le ventre vide.',{poste:['La boulangerie du seuil',{joie:1,fouille:1}]}]]]]);
SG('navire',['desert','sel','rouille','glace','toundra','lune','canyon','cite','ocean'],[
 ['La quille','Une arête de métal qui dépasse','coque','Une lame de métal sort du sol. Vos sondeurs annoncent le reste : un navire entier, debout, enfoncé jusqu’au nez.',[
  ['Creuser à la pelle',{v:'honneur'},'Une équipe reste. Elle chante, elle creuse, elle râle.',{san:-4,joie:3}],
  ['Creuser à l’explosif',{v:'force'},'Rapide. Bruyant. Il manque peut-être une aile.',{ard:6,or:20}],
  ['Frapper à la coque',{v:'paix'},'On vous répond. Trois coups.',{joie:-3,xp:['charme',2]}]]],
 ['Le chantier','Des échafaudages, des cris','coque',['Le pont est dégagé. Vos terrassiers y ont installé une cantine. Le moteur ronronne quand on rit.','L’aile gauche est en miettes. Le reste est intact, et le navire semble bouder.','L’équipage a creusé de l’intérieur. Vous vous serrez la main à travers un hublot.'],[
  ['Remplacer ce qui manque',{v:'partage',or:40},'Un navire de deux couleurs. Il a fière allure.',{prest:4,xp:['etude',2]}],
  ['Le vider de ses secrets',{v:'savoir'},'Les plans tiennent dans une bille. La bille n’aime pas être lue.',{savoir:1,san:-4}],
  ['Le baptiser',{v:'foi'},'On casse une bouteille. Il tremble, comme s’il attendait cela.',{joie:7,ord:3}]]],
 ['Le départ','La terre qui vibre','coque','Le sol se fend proprement. Le navire se redresse, secoue des siècles de poussière, et tourne vers vous un unique phare.',[
  ['Prendre la barre',{v:'liberte'},'Il répond avant qu’on touche les commandes.',{nef:'guerre',ard:4}],
  ['Le laisser choisir sa route',{v:'honneur'},'Il part seul. De temps en temps, il envoie une position.',{poste:['Le navire libre',{nef:1,fouille:1}],prest:6}],
  ['Le vendre à un roi',{v:'profit'},'Le roi est ravi. Le navire, non. Vous changez de sujet quand on en parle.',{or:220,joie:-6}]]]]);
SG('fleur',['foret','marais','jungle','champi','prairie','caverne','archipel','nuages'],[
 ['La fleur bleue','Un parfum qui fait sourire','champi','Une seule fleur, bleue. Celui qui la respire oublie son plus gros chagrin. Le gardien du champ, lui, a l’air d’avoir tout oublié.',[
  ['En cueillir une',{v:'profit'},'Elle ne fane pas. Une file se forme déjà devant votre tente.',{or:40,joie:3}],
  ['Interroger le gardien',{v:'savoir'},'« Je gardais quelque chose. C’était important. Vous avez des nouvelles ? »',{xp:['fouille',3]}],
  ['Clôturer le champ',{v:'ordre'},'La clôture est belle. La nuit, des mains passent entre les planches.',{ord:4,ard:3}]]],
 ['Ceux qui ont respiré','Des gens assis, partout','foule',['On vient de très loin. On ne repart pas. Ils sourient, et ils ne savent plus leur nom.','Le gardien se souvient. Il gardait la fleur pour que personne ne la respire.','La clôture est tombée. Les gardes l’ont démontée eux-mêmes, en souriant.'],[
  ['Tout faucher',{v:'force'},'Mille chagrins reviennent d’un coup. Puis des prénoms.',{joie:-9,ard:6,prest:6}],
  ['N’en donner qu’aux grands blessés',{v:'partage'},'Qui décide ? Vous. C’est très lourd.',{san:9,ord:-4}],
  ['Respirer, juste une fois',{v:'liberte'},'C’était quoi, déjà, ce qui vous faisait mal ?',{joie:10,ord:-6}]]],
 ['Le dernier pétale','Un champ vide, une fleur','arbre','Il ne reste qu’une fleur. Le gardien vous la tend. « À vous de garder, maintenant. »',[
  ['La garder',{v:'honneur'},'Vous ne la respirerez pas. C’est la définition du mot garder.',{poste:['La dernière fleur',{garde:2,vie:1}],ord:4}],
  ['En tirer un remède',{v:'savoir'},'Il n’efface plus rien. Il aide seulement à porter.',{san:14,xp:['vie',5]}],
  ['La rendre à la terre',{v:'foi'},'L’an prochain, une fleur rouge. Personne n’ose s’en approcher.',{joie:6,prest:8}]]]]);
SG('etoile',['glace','toundra','desert','cristal','lune','caverne','nuages','sel'],[
 ['L’étoile qui baisse','Une tour, une longue-vue','tour','L’astronome de {m} a fait le calcul douze fois. Leur soleil s’éteint. Elle ne l’a dit à personne, sauf à vous.',[
  ['Prévenir tout le monde',{v:'honneur'},'La panique dure deux jours. Puis les gens repeignent leurs maisons.',{ord:-5,prest:4}],
  ['Garder le secret avec elle',{v:'ruse'},'Elle dort enfin. Vous, un peu moins.',{joie:-4,xp:['ruse',3]}],
  ['Refaire le calcul',{v:'savoir'},'Treize fois, donc. Le même résultat, à un détail près.',{xp:['etude',4]}]]],
 ['Le grand plan','Des lampes en plein jour','feu',['Les habitants ont voté : ils veulent rallumer leur soleil. Ils ont une liste de courses.','Le secret est sorti. On ne vous en veut pas. On vous demande juste quoi faire, tous ensemble, très fort.','Le détail était une ombre. Quelque chose mange leur soleil, doucement, du bout des lèvres.'],[
  ['Évacuer le monde',{v:'ordre'},'Des files, des listes, des chats dans des paniers.',{gens:15000,san:-6,ord:4}],
  ['Tenter de nourrir l’étoile',{v:'liberte',or:50},'Vos navires y jettent tout ce qui brûle. Elle rote. Elle brille.',{ard:5,prest:7}],
  ['Parler à ce qui mange',{v:'paix'},'« Oh. C’était à quelqu’un ? »',{joie:5,xp:['charme',4]}]]],
 ['Le nouveau jour','Une aube, très lente','tour','L’astronome vous attend au sommet, avec trois tasses. « Regardez bien. » L’horizon hésite, puis devient or.',[
  ['Rester jusqu’à midi',{v:'paix'},'Personne ne parle. On se passe la troisième tasse.',{joie:15,san:4}],
  ['Emporter ses calculs',{v:'savoir'},'Elle vous les offre. Au dos, une recette de soupe.',{savoir:2,ord:-4}],
  ['Faire de la tour un phare',{v:'partage'},'Toutes les flottes du coin règlent leur route dessus. Vous la première.',{poste:['Le phare de l’aube',{nef:1,etude:1}]}]]]]);
SG('royaume',['cite','rouille','archipel','canyon','nuages','cristal','desert','prairie'],[
 ['Le royaume de poche','Un drapeau sur un rocher','tour','Un royaume de onze habitants. Le roi est aussi facteur. Il vous déclare la guerre, avec beaucoup de politesse, à cause d’une chèvre.',[
  ['Accepter la guerre',{v:'force'},'La bataille dure un après-midi. On compte trois bleus et une chèvre vexée.',{ard:6,joie:4}],
  ['Présenter des excuses à la chèvre',{v:'paix'},'Elle les accepte. Le roi pleure.',{joie:7,prest:-2}],
  ['Demander l’asile politique',{v:'ruse'},'Vous voilà douze. Vous êtes nommés ministres des Marées. Il n’y a pas de mer.',{xp:['ruse',3],prest:2}]]],
 ['La succession','Un drapeau en berne','tombe',['Le roi est mort, de vieillesse, en triant le courrier. Son testament vous désigne, « meilleur ennemi du royaume ».','Le roi est mort. La chèvre porte la couronne, conformément à la loi. Elle signe tout.','Le roi est mort. En tant que ministre des Marées, vous êtes le suivant sur la liste.'],[
  ['Accepter la couronne',{v:'honneur'},'Elle est en fer-blanc, et étonnamment lourde.',{prest:7,ord:4}],
  ['Proclamer la république',{v:'liberte'},'Onze candidats, onze voix, onze présidents.',{joie:7,ord:-6}],
  ['Annexer le tout',{v:'ordre'},'La cérémonie dure quatre minutes. La chèvre s’abstient.',{or:45,ord:5,joie:-4}]]],
 ['Le courrier','Un sac postal, énorme','camp','En rangeant le bureau du roi, on trouve son courrier. Il écrivait chaque semaine à tous les souverains de la galaxie. Ils répondaient. Tous.',[
  ['Continuer la correspondance',{v:'partage'},'Vous écrivez surtout à propos de la chèvre. Cela aide énormément.',{poste:['Le bureau de poste',{charme:2,ruse:1}],tous:4}],
  ['Vendre les lettres',{v:'profit'},'Certains paient pour les lire. D’autres paient pour qu’on ne les lise pas.',{or:190,tous:-5}],
  ['Lire les secrets, puis tout brûler',{v:'ruse'},'Vous savez maintenant des choses. Vous souriez beaucoup en public.',{adr:2,xp:['ruse',6]}]]]]);
/* Ce qu'on laisse derrière soi */
D.camps={
  savants:{n:'Un camp de savants',d:'Ils préparent la suite plus vite, et vous écrivent des lettres trop longues.',st:{},p:{ord:-2}},
  comptoir:{n:'Un comptoir',d:'Un peu d’or à chaque cycle. Le paysage y perd.',st:{gain:2},p:{san:-2}},
  rien:{n:'Rien du tout',d:'Le monde reste comme vous l’avez trouvé. Votre peuple aime cela.',st:{},p:{joie:3}}
};

/* ---- La flotte ---- */
D.nefs={
  eclaireur:{n:'Éclaireur',or:45,dur:2,v:2,f:1,d:'Rapide et curieux. Trouve plus de choses. Se casse facilement.'},
  guerre:{n:'Navire de guerre',or:95,dur:4,v:1,f:4,d:'Lent, solide. Gagne les combats et renforce votre armée à quai.'},
  cargo:{n:'Nef marchande',or:75,dur:3,v:1,f:1,d:'De grandes cales : l’or trouvé en route est doublé.'}
};
D.nomsNef=['La Têtue','L’Hirondelle','Le Bon Vent','La Dent creuse','L’Obstinée','Le Grand Merci','La Comète grise','L’Enclume','La Bavarde','Le Dernier Mot','La Belle Erreur','Le Vieux Loup','La Petite Sœur','L’Impatient','La Lanterne','Le Trois Fois Rien','L’Averse','La Main tendue','Le Coup de tête','La Longue Route'];
D.zones=['Nord-ouest','Nord','Nord-est','Ouest','Cœur de la galaxie','Est','Sud-ouest','Sud','Sud-est'];
D.vestiges=[
  ['Chant des coques','Vos navires se réparent seuls en chantant.',{nef:1,joie:1}],['Verre qui pense','Une vitre qui répond quand on hésite.',{etude:1}],['Pas de brume','Marcher sans laisser de trace.',{ruse:2}],['Pain d’étoile','Une bouchée suffit pour trois jours.',{vie:2}],
  ['Lame sans poids','Elle coupe avant de toucher.',{force:3}],['Langue-mère','Un mot que tout le monde comprend.',{charme:2}],['Seuil fantôme','Appeler une Porte de très loin.',{porte:2}],['Mur de silence','Rien ne le traverse, pas même un cri.',{garde:3}],
  ['Or patient','Il se multiplie si on ne le regarde pas.',{gain:12}],['Troisième main','On ne sait pas à qui elle est. Elle aide.',{act:1}],['Œil du vide','Voir ce qui se cache entre les étoiles.',{fouille:2}],['Cœur double','Avoir peur, et y aller quand même.',{force:1,garde:1,joie:1}]
];
const V=(id,t,vis,x,c,o)=>S(id,'vol',t,'',vis,x,c,o);
V('v_caisse','Des caisses à la dérive','coque','{f} croise un chapelet de caisses scellées. Sur chacune, le même avertissement, dans une langue que personne ne lit.',[
  ['Tout ouvrir',{v:'profit'},'De l’or, de l’or, et quelque chose qui s’enfuit dans les conduits.',{or:120,san:-6}],
  ['En ouvrir une seule',{v:'savoir'},'Des outils parfaits, pour des mains à six doigts.',{or:45,xp:['etude',3]}],
  ['Chercher à qui elles sont',{v:'honneur'},'Trois jours de recherches, un vieux transporteur en larmes.',{prest:6,adr:1}]],{p:3});
V('v_ruine','La lune gravée','cube','Toute une lune sculptée comme une bague. Un peuple entier a vécu là, su quelque chose, et s’est arrêté.',[
  ['Descendre dans les galeries',{v:'liberte'},'Au centre, une salle qui enseigne à ceux qui se taisent.',{vestige:1,san:-5}],
  ['Emporter ce qui se détache',{v:'profit'},'Les cales sont pleines de couronnes. Aucune à votre taille.',{or:130,joie:-3}],
  ['Laisser une stèle à côté des leurs',{v:'foi'},'La lune tourne d’un cran. Une carte apparaît.',{adr:2,ord:3}]],{p:3});
V('v_ruine2','L’école du vide','station','Une station en forme de spirale. Les pupitres sont encore là. La leçon aussi, au tableau, à moitié effacée.',[
  ['Finir la leçon',{v:'savoir'},'Il vous faut trois équipes et beaucoup de craie. Puis tout s’éclaire.',{vestige:1,ord:-5}],
  ['Chercher les élèves',{v:'partage'},'Ils sont devenus la station. Ils sont contents d’avoir de la visite.',{gens:60,joie:6,xp:['vie',3]}],
  ['Démonter la station',{v:'force'},'Du bon métal. La craie, elle, s’efface toute seule.',{or:100,ard:5}]],{p:3});
V('v_monde','Un monde sans Porte','nebuleuse','Là où les cartes ne montrent rien, une planète. Aucune Porte n’y a jamais été posée. Personne ne sait qu’elle existe, à part vous.',[
  ['Se poser',{v:'liberte'},'Le premier pas est toujours un peu ridicule. Le deuxième, non.',{monde:1,ard:3}],
  ['La cartographier d’en haut',{v:'savoir'},'Vous repartez avec un globe complet, et la route pour revenir.',{monde:1,xp:['fouille',3]}],
  ['La garder pour vous',{v:'ruse'},'On effacera la route du journal de bord. On la notera ailleurs.',{monde:1,ord:-3,prest:-2,or:30}]],{p:4});
V('v_race','Des lumières sur la face obscure','nebuleuse','La planète n’a pas de Porte, mais des villes. {f} capte des voix. Elles parlent de vous. Elles se demandent si vous êtes vivants.',[
  ['Répondre',{v:'paix'},'Un cri de joie, ou de peur. Puis une piste d’atterrissage s’allume.',{race:1}],
  ['Attendre qu’elles viennent',{v:'ordre'},'Un vaisseau en bois, ou presque, monte à votre rencontre. Il fallait oser.',{race:1,ard:-3}],
  ['Écouter en silence',{v:'ruse'},'Vous savez tout d’elles avant de dire bonjour. Elles s’en rendent compte plus tard.',{race:1,xp:['ruse',3]}]],{p:4,race:1});
V('v_fantome','Personne à bord','coque','Un navire intact dérive, lampes allumées. La soupe est chaude. Aucun équipage, aucun désordre.',[
  ['En prendre possession',{v:'profit'},'Il vous suit docilement. Le matin, les lits sont faits.',{nef:'cargo',joie:-5}],
  ['Attendre leur retour',{v:'honneur'},'Ils reviennent, essoufflés : « Il y avait une baleine ! » Ils vous montrent où.',{joie:7,adr:1}],
  ['Le couler',{v:'foi'},'On dort mieux après. Les cales étaient pleines, dommage.',{ord:5,or:35}]],{p:1.5});
V('v_marche','Le marché en orbite','station','Vingt navires de vingt peuples, attachés ensemble. On y vend ce qu’on n’a pas le droit de vendre au sol.',[
  ['Acheter une idée interdite',{v:'savoir',or:70},'Elle tient dans une fiole. Il faut la secouer.',{vestige:1}],
  ['Vendre des nouvelles',{v:'ruse'},'Vous en inventez deux. Elles se réalisent.',{or:75,ord:-3}],
  ['Écouter les vieux pilotes',{v:'partage'},'Leur carte est faite de cicatrices.',{adr:1,xp:['fouille',3]}]],{p:2});
V('v_baleines','La migration','baleine','Des ombres immenses passent entre les étoiles, par centaines. Elles vont toutes au même endroit.',[
  ['Les suivre',{v:'foi'},'Elles tournent autour d’un monde absent des cartes, comme on salue.',{monde:1,joie:6}],
  ['Écouter leur chant',{v:'savoir'},'Il y a une grammaire. Il y a même des jurons.',{xp:['charme',5]}],
  ['Prélever un peu d’ambre',{v:'profit'},'Elles ne sentent rien. Une seule vous regarde.',{or:110,joie:-4}]],{p:2});
/* dangers */
V('v_pirates','Un drapeau que personne ne connaît','coque','Trois coques noires barrent la route de {f}. Elles ne demandent rien. Elles se rapprochent.',[
  ['Engager le combat',{v:'force',s:['flotte',3]},'Une heure de feu. Leur épave est à vous.',{or:100,prest:6,coque:1},'Ils savaient très exactement où frapper.',{coque:3,bloque:1}],
  ['Jeter la cargaison et fuir',{v:'ruse',s:['nef',1]},'Ils s’arrêtent pour ramasser. Vous, non.',{or:-30,xp:['ruse',3]},'Ils ne se sont pas arrêtés.',{coque:2,bloque:1}],
  ['Demander leur nom',{v:'paix',s:['charme',2]},'On ne le leur avait jamais demandé. L’un d’eux veut venir avec vous.',{gens:200,joie:4,xp:['charme',3]},'Leur nom est très long. Ils tirent pendant que vous écoutez.',{coque:3}]],{p:3,dur:1});
V('v_chasse','Les couleurs {dc}','coque','Une flotte {dc} vous a vus. {C} considèrent ce coin du ciel comme leur jardin.',[
  ['Tenir la position',{v:'honneur',s:['flotte',6]},'Ils rompent les premiers. On en parlera jusque dans leurs tavernes.',{prest:10,force:-1,coque:1},'La dernière image reçue est un ciel blanc.',{perte:9,conf:-5}],
  ['Se rendre',{v:'paix'},'On vous fouille, on vous sermonne, on vous relâche sans carburant.',{bloque:1,conf:5,or:-20}],
  ['Se faire passer pour des marchands',{v:'ruse',s:['ruse',2]},'Ils vous achètent même quelque chose.',{or:40,conf:2},'L’accent vous a trahis.',{coque:3,bloque:1,conf:-8}]],{p:3,dur:1,ch:1});
V('v_panne','Le moteur tousse','coque','Un bruit, une odeur, plus de bruit. {f} dérive vers une planète. Heureusement, il y a une Porte à sa surface.',[
  ['Se poser et appeler à l’aide',{v:'ordre'},'L’atterrissage est rude, l’équipage est sauf. Il vous attend près de la Porte.',{bloque:1,xp:['garde',2]}],
  ['Réparer en vol',{v:'savoir',s:['etude',2]},'Le mécanicien a remplacé une pièce par sa montre. Il est l’heure de repartir.',{joie:5,xp:['etude',3]},'La pièce tenait tout le reste.',{coque:2,bloque:1}],
  ['Pousser le moteur à fond',{v:'force',s:['nef',2]},'Il rugit, il fume, il tient. Vous voilà bien plus loin que prévu.',{adr:1,monde:1},'Une très belle explosion.',{perte:1,joie:-6}]],{p:2.5,dur:1});
V('v_gouffre','Le trou dans le ciel','nebuleuse','Un gouffre sans fond, bordé de lumière. {f} n’est plus tout à fait maître de sa route.',[
  ['Plonger',{v:'foi',s:['nef',3]},'De l’autre côté, une bibliothèque sans murs. On vous laisse ressortir.',{vestige:1,savoir:1},'Le gouffre se referme, poliment.',{perte:1}],
  ['Sacrifier la cargaison pour s’arracher',{v:'ordre'},'Il l’avale sans mâcher. Vous passez à un cheveu.',{or:-45,coque:1,xp:['garde',4]}],
  ['Demander à l’équipage',{v:'liberte'},'Tout le monde pousse du même côté. Cela ne devrait pas marcher.',{coque:2,joie:7,ard:4}]],{p:2,dur:1});
V('v_mutins','Le mot de trop','coque','L’équipage de {f} n’a pas vu le sol depuis des lunes. La capitaine s’est enfermée. On vous appelle à la radio.',[
  ['Donner raison à l’équipage',{v:'liberte'},'Ils élisent un cuisinier. La route est meilleure, les repas aussi.',{joie:6,ord:-6}],
  ['Donner raison à la capitaine',{v:'ordre'},'Elle sort, remet sa casquette, et ne dit rien. C’est assez.',{ord:7,joie:-5}],
  ['Les faire rentrer',{v:'partage'},'Ils embrassent le quai. Littéralement.',{san:5,retour:1}]],{p:1.5,dur:1});
/* secours */
S('v_secours','sauvetage','L’équipage échoué','Votre équipage vous fait signe','epave','Le navire est couché sur le flanc. L’équipage de {f} a dressé des tentes et baptisé trois collines. Il y a des blessés, et des caisses qu’on ne peut pas toutes porter.',[
  ['Réparer le navire',{or:30,v:'savoir'},'Il redécolle en laissant une aile de rechange et beaucoup de jurons.',{go:'secouru'}],
  ['Porter les blessés, laisser le navire',{v:'partage'},'Tout le monde rentre par la Porte. Les collines gardent leurs noms.',{go:'abandon',san:7,joie:8,prest:4}],
  ['Réparer avec ce qu’on trouve ici',{v:'liberte',s:['fouille',1]},'Une voile en feuilles, un mât en os. Étrangement, il va plus vite.',{go:'secouru',joie:4},'Il décolle, il tousse, il retombe. Il faudra revenir.',{auto:-1,san:-3}]]);
S('v_secours2','sys','Deux points dans la nuit','','coque','Votre flotte de secours trouve {f} contre une lune, toutes lampes éteintes. Quelqu’un tape des signaux sur la coque.',[
  ['Le remorquer',{v:'honneur'},'La route est lente. Les deux équipages chantent en canon.',{go:'secouru',joie:4}],
  ['Prendre l’équipage et l’or, laisser la coque',{v:'profit'},'La capitaine salue son navire une dernière fois.',{go:'abandon',or:60,joie:-3}],
  ['Tendre un piège à ceux qui l’ont mis là',{v:'ruse',s:['flotte',4]},'Ils reviennent finir le travail. Ils ne finissent rien du tout.',{go:'secouru',or:80,prest:7},'Ils étaient plus nombreux, cette fois. Tout le monde s’échappe de justesse.',{go:'secouru',coque:2,ard:-5}]]);

/* ---- L'arbre des savoirs : une seule toile ---- */
D.toile=['porte','nef','arme','cite','parole','vie','memoire'];
D.branches.lien={n:'Passages',noms:['',''],l:[
  ['Pilotes de seuil','Franchir une Porte aux commandes d’un navire.',{nef:1}],['Canonniers','Viser juste en chute libre.',{force:1}],['Garnisons','Des casernes au cœur des quartiers.',{garde:1,gain:2}],['Crieurs publics','Les nouvelles courent plus vite que les rumeurs.',{charme:1}],['Consolateurs','Un mot juste vaut un remède.',{joie:1}],['Herboristes','Les vieux livres sentent la menthe.',{vie:1}],['Archéologues des Portes','Gratter là où l’anneau touche le sol.',{fouille:1}],
  ['Chasseurs d’épaves','Tout ce qui dérive vous appartient un peu.',{fouille:1,gain:3}],['Amirauté','Une seule voix pour toute la flotte.',{force:2,nef:1}],['Corps du génie','Ils bâtissent aussi vite qu’ils démolissent.',{garde:2,gain:2}],['Tribunaux ouverts','On juge dehors, devant tout le monde.',{charme:1,joie:1}],['Lecteurs de cœurs','Ils savent quand vous mentez.',{ruse:2}],['Rêves dirigés','Étudier en dormant.',{etude:1}],['Pierres parlantes','Les Portes se souviennent de chaque voyageur.',{porte:1,fouille:1}],
  ['Ports entre les mondes','Une Porte assez grande pour une escadre.',{nef:2,gain:5}],['Forteresses mobiles','Le siège vient à vous.',{force:2,garde:2}],['Empire des lois','Même les rois s’y plient.',{garde:2,charme:1,gain:4}],['Grand théâtre','La politique, mais bien jouée.',{charme:2,joie:1}],['Esprits guérisseurs','Soigner par la seule présence.',{vie:2,joie:1}],['Mémoire du sang','On naît en sachant lire.',{etude:1,vie:1}],['Le Premier Seuil','Vous avez trouvé la toute première Porte. Elle menait ici.',{porte:2,etude:1}]]};
D.maitrises.lien=['Tisseurs de la toile',{act:1,charme:2,etude:1}];

/* Pas de qualité et de défaut qui se contredisent */
D.contraires=[[0,3],[1,9],[2,0],[3,1],[4,6],[5,5],[6,3],[7,8],[8,7],[9,4]];
D.nouvelles=['la pluie a découvert un escalier','des lumières ont été vues la nuit','un berger jure que la montagne a bougé','on a retrouvé un sac des vôtres, rempli de fleurs','une grotte s’est ouverte derrière la cascade','quelqu’un a répondu à vos signaux','les cartes ne correspondent plus au terrain','un sentier est apparu, tout neuf','le vent apporte une odeur de cuisine','vos anciennes traces ont été suivies'];
