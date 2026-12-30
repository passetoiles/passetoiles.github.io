/* SCÈNES ET CONTENUS DE LA VERSION 2. On enrichit ici.
   S(id, famille, titre, repère vu de loin, décor, texte, choix, options)
   choix : [texte, {v valeur, or coût, s:[talent,difficulté]}, 'réussite', {effets}, 'échec', {effets}]
   Effets en plus de ceux de donnees.js : suite (scène qui s'enchaîne), temps (cycles qui passent), auto (autonomie de l'expédition),
   equip (équipement reçu), relique (trésor pour votre musée), rencontre (un peuple inconnu vous repère), rentrer (fin de l'expédition). */
const S=(id,l,t,li,vis,x,c,o={})=>{ D.scenes[id]={l,t,li,vis,x,...o,c:c.map(k=>({t:k[0],...k[1],ok:[k[2],k[3]||{}],...(k[4]?{ko:[k[4],k[5]||{}]}:{})}))}; };

/* ---- Climat, équipement ---- */
Object.assign(D.biomes,{
  jungle:{n:'Jungle phosphorescente',ciel:['#2b4a63','#e08f8a'],sol:['#3f9a86','#23675f','#123c40'],astre:'#ffe2b8'},
  sel:{n:'Désert de sel',ciel:['#f0b7a4','#fdf1e2'],sol:['#f3e6da','#d9b9a8','#a67c75'],astre:'#fff'},
  toundra:{n:'Toundra balayée',ciel:['#b9c3c9','#f2dcc0'],sol:['#a9a377','#7c7a5c','#4b4f45'],astre:'#ffe9c4'},
  champi:{n:'Forêt de champignons',ciel:['#d9a0a0','#f6e2c4'],sol:['#b86a6a','#7f4658','#472a41'],astre:'#fff0cf'},
  canyon:{n:'Monde de canyons',ciel:['#86c3c9','#f8dcb4'],sol:['#d2714c','#a24a3c','#632d33'],astre:'#fff6da'},
  rouille:{n:'Monde-décharge',ciel:['#b9a07a','#ead9ae'],sol:['#a0623c','#704434','#3d2a2a'],astre:'#ffd9a8'},
  acide:{n:'Monde acide',ciel:['#a9b04c','#f1e7a0'],sol:['#8a9438','#5e6b33','#33422d'],astre:'#fffbd0'},
  prairie:{n:'Plaines d’herbe rouge',ciel:['#8ac6d0','#fbe7cf'],sol:['#d8604f','#a63f45','#66283a'],astre:'#fff4d6'},
  caverne:{n:'Monde creux',ciel:['#1c2f3a','#3f6b6b'],sol:['#4a5f63','#31444b','#1a282f'],astre:'#8ff0cf'},
  archipel:{n:'Mille îles',ciel:['#74bfd0','#fdeccb'],sol:['#e3b878','#3c9aa0','#1d5f70'],astre:'#fff'},
  espace:{n:'Porte dans l’espace',ciel:['#0a1c26','#1d4650'],sol:['#7f8c8a','#56625f','#2c3a3c'],astre:'#ffd0a8'}
});
D.climat={ desert:[2],ocean:[0,'eau'],foret:[0],glace:[-2],volcan:[2,'toxique'],cristal:[0],cite:[0],lune:[-2,'vide'],marais:[1,'toxique'],nuages:[0],jungle:[1],sel:[2],toundra:[-1],champi:[1,'toxique'],canyon:[1],rouille:[0],acide:[1,'toxique'],prairie:[0],caverne:[-1],archipel:[1],espace:[0,'pilote'] };
D.temps=['Un froid à fendre la pierre','Un air très froid','Un climat doux','Une chaleur lourde','Une chaleur de four'];
D.equip={
  froid:{n:'Manteaux de braise',or:35,m:'Le froid est mortel pour les vôtres.',mord:'Le froid mord. Des doigts gèlent.',sv:['vie.5','vie.10'],esp:['pierre','machine']},
  chaud:{n:'Voiles fraîches',or:35,m:'La chaleur est mortelle pour les vôtres.',mord:'La chaleur écrase les vôtres un par un.',sv:['vie.5','vie.10'],esp:['pierre','machine']},
  toxique:{n:'Masques filtrants',or:45,m:'L’air est un poison lent.',mord:'L’air brûle les poumons.',sv:['vie.5','vie.10','arme.7'],esp:['machine','brume','insecte']},
  eau:{n:'Cloches de plongée',or:45,m:'Presque tout est sous l’eau.',mord:'L’eau s’infiltre partout.',sv:['vie.5','vie.10'],esp:['aqua','machine']},
  vide:{n:'Scaphandres',or:70,dur:1,m:'Il n’y a pas d’air du tout.',sv:['arme.3','vie.10'],esp:['machine','brume']},
  pilote:{n:'La Libellule',or:110,dur:1,m:'La Porte flotte dans l’espace : il faut un petit vaisseau capable de la traverser.',sv:['nef.0'],esp:[]}
};
D.traits=[
  ['soleils','Deux soleils se poursuivent dans le ciel.'],['anneaux','Des anneaux immenses barrent l’horizon.'],['aurore','Des aurores descendent presque jusqu’au sol.'],['pluie','Il pleut depuis des siècles, sans une pause.'],
  ['spores','L’air est plein de graines lumineuses.'],['nuit','La nuit ne finit jamais ici.'],['lunes','Une lune brisée pend au-dessus de vos têtes.'],['geants','Des os plus hauts que des tours sortent de terre.'],
  ['neige','Une cendre fine tombe comme de la neige.'],['rochers','Des rochers entiers flottent, immobiles.'],['eclairs','Des éclairs montent du sol vers le ciel.'],['brume','Une brume épaisse avance et recule comme une marée.'],
  ['oiseaux','Des nuées de créatures volantes suivent vos pas.'],['calme','Pas un bruit. Même vos pas ne font aucun son.']
];
D.espaces=['asteroides','nebuleuse','geante','station','cimetiere'];

/* ---- Reliques : votre musée. Chacune donne un talent pour toujours. ---- */
D.reliques=[
  ['Le Masque qui écoute',{charme:1}],['La Boussole sans nord',{fouille:1}],['L’Épée endormie',{force:2}],['Le Sablier renversé',{etude:1}],['La Lanterne des noyés',{joie:1}],
  ['Le Bouclier d’ambre',{garde:2}],['Le Dé à sept faces',{ruse:1}],['La Clé de personne',{porte:1}],['Le Collier des mille mères',{vie:1}],['La Balance d’os',{gain:6}],
  ['Le Tambour du premier jour',{charme:1,joie:1}],['L’Œil de verre noir',{ruse:1,fouille:1}],['La Couronne tordue',{prest:15}],['Le Livre qui s’écrit',{etude:1}],['La Main de cuivre',{force:1,garde:1}],
  ['La Graine d’étoile',{nef:1}],['Le Rire en bouteille',{joie:2}],['Le Cœur-machine',{act:1}]
];

/* ---- Savoirs : un bonus quand une branche est entièrement maîtrisée ---- */
D.maitrises={porte:['Maîtres des Portes',{porte:3,fouille:2}],nef:['Seigneurs du vide',{act:1,force:2}],arme:['Invincibles',{force:5,garde:5}],vie:['Peuple immortel',{vie:3,joie:2}],parole:['Voix que l’on suit',{charme:4}],cite:['Capitale des mondes',{gain:25}],memoire:['Héritiers des Premiers',{etude:3,fouille:2}],inter:['Souverains des galaxies',{act:1,force:8,charme:3}]};
D.branches.inter={n:'Intergalactique',phase:2,noms:['Le lien','La domination'],l:[
  ['La Grande Porte','Votre Porte apprend à viser d’autres galaxies.',{porte:1,prest:15}],
  ['Concorde','Une langue commune pour des étoiles qui ne se voient pas.',{charme:3}],
  ['Armada','Mille coques, une seule volonté.',{force:6}],
  ['Traducteur universel','Vous comprenez tous les peuples dès la rencontre.',{charme:2}],
  ['Marchés du grand vide','Le commerce franchit le néant.',{gain:25}],
  ['Moteurs d’étoiles','Vous attelez des soleils.',{force:5,nef:3}],
  ['Espions sans visage','Ils ont oublié qui ils étaient.',{ruse:5}],
  ['Mémoire commune','Ce qu’un monde apprend, tous le savent.',{etude:3,joie:2}],
  ['Bastions stellaires','Des forteresses de la taille d’une lune.',{garde:10}],
  ['Voix des galaxies','Quand vous parlez, les étoiles se taisent.',{charme:5,act:1}],
  ['Main de fer','Personne ne se lève sans votre accord.',{force:14,act:1}]]};

/* ---- Anciennes scènes : où elles ont du sens, et ce qu'on voit de loin ---- */
const lieu=(id,li,vis,b)=>Object.assign(D.scenes[id],{li,vis,...(b?{b}:{})});
lieu('fresque','Une paroi couverte de signes','temple');lieu('capsule','Un bourdonnement sous la poussière','machine');lieu('camp','Des feux de camp','camp',['desert','foret','toundra','prairie','canyon','sel','archipel','cite']);
lieu('bete','Un temple, et quelque chose devant','bete',['foret','jungle','canyon','desert','marais','volcan','prairie','caverne']);lieu('marche','Des tentes de toutes les couleurs','camp',['desert','sel','rouille','cite','archipel','canyon']);
lieu('machine','Une silhouette immobile','statue');lieu('epidemie','Un village silencieux','village',['foret','marais','prairie','archipel','jungle','toundra']);lieu('epave','Une masse de métal plantée dans le sol','epave');
lieu('miroir','Un lac parfaitement lisse','lac',['foret','glace','marais','jungle','prairie','toundra','caverne']);lieu('enfants','De petites voix, des coups de marteau','village',['foret','prairie','archipel','champi','jungle','canyon']);
lieu('orage','Des nuages aux reflets de métal','eclair',['desert','sel','volcan','canyon','rouille','acide']);lieu('tribunal','Un amphithéâtre vide','temple');lieu('graine','Quelque chose qui pulse','arbre',['foret','jungle','champi','marais','prairie']);
lieu('pirates','Des barricades autour d’un puits','camp',['desert','rouille','canyon','cite','sel','archipel']);lieu('chant','Une musique, très loin','cristaux',['cristal','glace','caverne','nuages','jungle']);lieu('observatoire','Une coupole sur la crête','tour');
lieu('mine','Des bruits de pioche','grotte',['volcan','canyon','rouille','desert','caverne','lune','cristal']);lieu('jumeau','Une ville étrangement familière','village',['foret','prairie','archipel','cite','toundra','canyon']);lieu('pont','Un reflet entre deux falaises','pont',['canyon','cristal','glace','nuages','caverne']);

/* ---- Nouvelles scènes au sol ---- */
S('escalier','monde','L’escalier','Des marches qui s’enfoncent','grotte','Un escalier descend sous {m}. Chaque marche est usée au milieu, comme par des millions de pas. Un souffle tiède remonte.',[
  ['Descendre',{},'Trois cents marches. Puis une porte ronde, entrouverte.',{suite:'escalier2'}],
  ['Envoyer d’abord une lampe au bout d’une corde',{s:['ruse',0]},'La lampe éclaire des pièges, faciles à éviter maintenant.',{suite:'escalier2',auto:1},'La corde revient coupée. Vous descendez quand même, moins sûrs de vous.',{suite:'escalier2',joie:-2}],
  ['Laisser les morts tranquilles',{v:'foi'},'Vous remontez vos capuches et repartez.',{joie:2}]]);
S('escalier2','suite','La salle ronde','','temple','Douze statues tournent le dos au centre. La treizième vous regarde. Entre ses mains, un coffret.',[
  ['Prendre le coffret',{},'Il est tiède. Les douze autres se retournent lentement.',{suite:'escalier3'}],
  ['Vous placer dans le cercle, dos au centre',{v:'foi',s:['fouille',2]},'Vous étiez la réponse attendue. Le coffret s’ouvre seul.',{relique:1,prest:4},'Rien ne se passe. Un peu gênant.',{joie:-1}],
  ['Lire les socles',{v:'savoir',s:['etude',1]},'Ce sont des noms de mondes, avec leurs symboles.',{adr:2},'La langue est trop ancienne. Vous recopiez ce que vous pouvez.',{frag:1}]]);
S('escalier3','suite','Les douze','','statue','Les statues avancent d’un pas à chaque battement de cœur. La sortie est derrière elles.',[
  ['Courir',{s:['fouille',2]},'Vous passez sous un bras de pierre, le coffret serré contre vous.',{relique:1,joie:5},'Vous lâchez le coffret pour passer.',{pop:-.02,joie:-4}],
  ['Poser le coffret et vous incliner',{v:'honneur'},'Elles s’arrêtent. L’une d’elles vous tend une tablette.',{savoir:1,prest:3}],
  ['Frapper',{v:'force',s:['force',6]},'La pierre éclate. Il y avait de l’or à l’intérieur.',{or:90,relique:1},'On ne gagne pas contre une montagne.',{pop:-.05,joie:-6}]]);
S('village','monde','Le village qui sourit','Des maisons, des fumées','village','Tout le monde sourit à {m}. On vous offre un repas, un lit, des fleurs. Personne ne demande qui vous êtes.',[
  ['Accepter l’hospitalité pour la nuit',{v:'partage'},'Le repas est délicieux. La nuit tombe d’un coup.',{suite:'village2'}],
  ['Refuser et observer de loin',{v:'ruse',s:['ruse',1]},'À minuit, ils se figent tous, au même instant. Puis une trappe s’ouvre sous la place.',{suite:'village3'},'Ils sourient dans votre direction. Tous. Vous repartez vite.',{joie:-3}],
  ['Demander ce qui ne va pas',{s:['charme',2]},'Un vieil homme cesse de sourire. « Partez. Et prenez ceci. »',{adr:1,or:30},'« Tout va bien », répondent-ils ensemble.',{joie:-2}]],{b:['foret','prairie','archipel','toundra','canyon','champi','nuages']});
S('village2','suite','La nuit','','village','Vous vous réveillez : les habitants sont debout autour de vos lits, les yeux ouverts, endormis.',[
  ['Ne pas bouger jusqu’au matin',{s:['vie',1]},'Au matin, tout a repris. Vous trouvez un cadeau sous l’oreiller.',{relique:1},'L’un de vous a crié. Il sourit maintenant, comme eux.',{pop:-.01,joie:-8}],
  ['Les suivre quand ils sortent',{},'Ils descendent un par un sous la place.',{suite:'village3'}],
  ['Fuir par les toits',{s:['fouille',1]},'Vous courez jusqu’à la Porte sans vous retourner.',{joie:3},'Une chute, une cheville, beaucoup de bruit.',{pop:-.02}]]);
S('village3','suite','Sous la place','','machine','Une machine immense rêve sous le village, reliée à chaque habitant. Elle les nourrit, les soigne, et décide à leur place.',[
  ['L’éteindre',{v:'liberte',s:['etude',2]},'Ils s’éveillent. Certains pleurent, d’autres vous frappent, beaucoup vous suivent.',{gens:3000,prest:8},'Elle vous a vus venir. Vous vous réveillez dehors, un jour plus tard.',{temps:1}],
  ['Lui parler',{v:'savoir',s:['charme',3]},'Elle s’ennuyait. Elle vous enseigne ce qu’elle a compris en mille ans.',{savoir:1,adr:1},'« Vous avez l’air fatigués. Restez. » Vous préférez courir.',{joie:-3}],
  ['La laisser : ils sont heureux',{v:'ordre'},'Vous refermez la trappe. La question vous suit longtemps.',{or:40}]]);
S('bunker','monde','La porte blindée','Une porte d’acier dans la roche','grotte','Derrière l’acier, une voix : « Est-ce que la guerre est finie ? » Vous ignorez de quelle guerre il s’agit.',[
  ['« Oui. Sortez. »',{v:'paix'},'Ils sortent, éblouis. La guerre a fini il y a quatre siècles.',{gens:900,prest:5,joie:3}],
  ['« Non. Restez à l’abri. »',{v:'ruse'},'Ils vous remercient et glissent des plans sous la porte « pour la victoire ».',{savoir:1,joie:-4}],
  ['Demander le mot de passe',{s:['charme',2]},'Un long silence. « Personne ne s’en souvient. » On vous ouvre en riant.',{relique:1},'Une rafale traverse la porte.',{pop:-.03}]]);
S('balance','monde','Le passeur de rivière','Une barque sur un fleuve noir','lac','Un passeur masqué propose de vous faire traverser. Il ne veut pas d’or : il veut un souvenir.',[
  ['Donner un beau souvenir',{},'Vous ne savez plus ce que c’était. Sur l’autre rive, un sanctuaire intact.',{joie:-6,relique:1}],
  ['Donner un mauvais souvenir',{v:'ruse',s:['ruse',1]},'Il grimace, mais un marché est un marché. Vous vous sentez plus légers.',{joie:8,adr:1},'Il connaît cette ruse. La barque s’arrête au milieu du fleuve.',{pop:-.02,joie:-3}],
  ['Traverser à la nage',{s:['fouille',2]},'Le courant vous porte jusqu’à une grève couverte de pièces.',{or:70},'Le fleuve vous rend, un peu plus loin, un peu plus vieux.',{temps:1}]],{b:['marais','jungle','caverne','foret','champi','archipel']});
S('fossile','monde','Le géant de pierre','Un crâne grand comme une colline','squelette','Dans l’orbite du crâne, des gens ont vécu : foyers, peintures, un berceau. Ils sont partis hier, on dirait.',[
  ['Suivre leurs traces',{s:['fouille',1]},'Vous les rattrapez au soir. Ils ont peur, puis moins.',{suite:'nomades'},'Le vent a tout effacé.',{}],
  ['Étudier les peintures',{v:'savoir'},'Elles montrent une Porte, et cinq signes.',{adr:1}],
  ['Laisser un présent près du berceau',{v:'partage',or:15},'En repartant, vous entendez rire derrière les os.',{joie:6,prest:4}]],{b:['desert','sel','toundra','canyon','prairie','glace','lune']});
S('nomades','suite','Les gens de l’os','','camp','Ils marchent depuis toujours, sur les traces d’un animal que personne n’a jamais vu.',[
  ['Marcher avec eux quelques jours',{},'Au troisième jour, la terre tremble. Vous le voyez. Il est magnifique.',{joie:14,prest:5,temps:1}],
  ['Leur offrir une terre chez vous',{s:['charme',2]},'La moitié accepte. L’autre moitié ne pourrait pas dormir sous un toit.',{gens:1500,joie:2},'« Un toit ? » Ils rient jusqu’au soir.',{joie:2}],
  ['Échanger des outils contre leurs légendes',{v:'profit'},'L’une des légendes est un plan, à peine déguisé.',{savoir:1}]]);
S('foudre','monde','Les récolteurs d’éclairs','De grands mâts qui crépitent','tour','Des mâts de cuivre attrapent la foudre. À leur pied, des jarres pleines de lumière, et personne pour les garder.',[
  ['Emporter quelques jarres',{v:'profit'},'Vos villes brilleront longtemps. Une jarre explose en route.',{or:85,pop:-.01}],
  ['Comprendre le montage',{v:'savoir',s:['etude',1]},'C’est simple, beau et dangereux. Vous savez le refaire.',{savoir:1},'Vos cheveux resteront ainsi quelques semaines.',{joie:3}],
  ['Attendre le propriétaire',{v:'honneur'},'Une vieille femme arrive, ravie : on ne l’attend jamais. Elle vous offre une carte.',{adr:1,joie:3}]],{b:['desert','sel','canyon','toundra','acide','prairie','volcan']});
S('duelliste','monde','Le dernier soldat','Un drapeau qui flotte encore','camp','Un seul soldat garde la frontière d’un pays disparu. Il vous demande vos papiers.',[
  ['Lui montrer des papiers inventés',{v:'ruse',s:['ruse',1]},'Il les tamponne avec bonheur. Première journée de travail depuis trente ans.',{joie:6,adr:1},'« Faux. » Il est très fort à la lance.',{pop:-.02}],
  ['Lui dire que son pays n’existe plus',{v:'honneur'},'Il le sait. Il plie son drapeau et vous le donne.',{relique:1,joie:-3}],
  ['Le recruter',{s:['charme',1]},'Il entraînera vos gardes. Ils le détestent déjà.',{gens:1,prest:4,or:20},'« Et qui garderait la frontière ? »',{}]],{b:['toundra','desert','sel','canyon','prairie','cite','rouille']});
S('fourmis','monde','La ville minuscule','Un scintillement au ras du sol','cristaux','Une ville entière tient dans votre ombre. Ses habitants, gros comme des grains, sonnent l’alarme.',[
  ['Vous coucher pour les saluer',{v:'paix'},'Une minuscule délégation escalade votre nez. Le traité est imprimé sur un pétale.',{prest:6,joie:7}],
  ['Les emporter dans une boîte',{v:'force'},'Ils meurent en trois jours. Tout le monde l’apprend.',{tous:-5,joie:-8,savoir:1}],
  ['Leur demander conseil',{v:'savoir'},'Ils voient ce que vous ne voyez pas : la gravure sous la Porte.',{adr:1}]]);
S('ferraille','monde','L’océan de ferraille','Des montagnes de machines','epave','Toutes les machines cassées de la galaxie semblent avoir atterri sur {m}. Certaines bougent encore.',[
  ['Chercher un vaisseau réparable',{s:['fouille',2]},'Sous une grue, une petite nef aux ailes repliées. Elle démarre du premier coup.',{equip:'pilote'},'Vous trouvez surtout de la rouille.',{or:25}],
  ['Réparer un robot perdu',{v:'partage',s:['etude',1]},'Il vous suit partout, et connaît par cœur les routes de son ancien maître.',{adr:1,joie:4},'Il fait trois pas, dit merci, et s’éteint.',{joie:-3}],
  ['Charger tout ce qui brille',{v:'profit'},'Vos guildes appellent cela de l’art.',{or:95}]],{b:['rouille','cite','sel']});
S('ferraille2','monde','Le roi des rouilles','Un trône de pièces détachées','statue','Un robot couronné d’engrenages exige que l’on plie le genou. Ses sujets sont des grille-pain.',[
  ['Plier le genou',{v:'ordre'},'Il vous fait chevaliers. Le titre est étonnamment reconnu.',{prest:9}],
  ['Lui proposer une révolution',{v:'liberte'},'Les grille-pain votent à l’unanimité. Le roi aussi, soulagé.',{prest:4,joie:8}],
  ['Lui acheter sa couronne',{or:40},'Il en avait douze.',{relique:1}]],{b:['rouille','cite']});
S('serre','monde','Les serres englouties','Des dômes verts sous la surface','grotte','Des dômes pleins de forêts dorment au fond de l’eau. L’air y est vieux de dix mille ans, et bon.',[
  ['Entrer dans le plus grand',{},'Des fruits énormes, des oiseaux sans peur, et un pupitre allumé.',{suite:'serre2'}],
  ['Récolter des graines',{s:['vie',1]},'Vos fermes changent en une saison.',{joie:7,or:40},'Les graines ne supportent pas la surface.',{}],
  ['Laisser le lieu secret',{v:'honneur'},'Vous effacez vos traces.',{prest:5}]],{b:['ocean','archipel']});
S('serre2','suite','La jardinière','','arbre','Un hologramme fatigué vous attendait. « Ils ont dit qu’ils reviendraient. C’est vous ? »',[
  ['« Oui, c’est nous. »',{v:'ruse'},'Elle sourit, vous confie les clés, et s’éteint heureuse. Vous n’en parlez à personne.',{savoir:1,relique:1,joie:-5}],
  ['« Non. Mais nous pouvons rester un peu. »',{v:'honneur'},'Elle vous raconte tout. Vous repartez avec deux adresses et une amie.',{adr:2,temps:1,joie:6}],
  ['Lui demander ce qu’ils fuyaient',{v:'savoir',s:['charme',2]},'« Les autres galaxies », murmure-t-elle. Elle vous donne de quoi vous défendre.',{savoir:1,prest:4},'L’image se brouille. Elle ne veut pas s’en souvenir.',{}]]);
S('abysse','monde','La lumière du fond','Une lueur qui monte et descend','lac','Tout en bas, une lumière bat lentement. Vos plongeurs jurent qu’elle les appelle par leur nom.',[
  ['Descendre',{s:['fouille',2]},'Une créature transparente, grande comme une ville, vous montre ce qu’elle a vu.',{adr:1,joie:6,prest:4},'Ils remontent trop vite. L’un d’eux ne remonte pas.',{pop:-.02,joie:-5}],
  ['Lui répondre avec une lampe',{v:'paix',s:['charme',2]},'Elle change de rythme. C’est une conversation. C’est même une blague.',{savoir:1,joie:5},'Elle s’éteint, vexée.',{}],
  ['Lancer un filet',{v:'force',s:['force',5]},'Le filet remonte plein de perles.',{or:100,joie:-3},'Le filet descend. Avec le bateau.',{pop:-.04}]],{b:['ocean','archipel','marais']});
S('coeurglace','monde','Le cœur sous la glace','Une ombre dans la glace bleue','lac','À travers la glace, une flotte entière, prise en pleine bataille. Les visages sont intacts.',[
  ['Dégeler un seul vaisseau',{s:['etude',1]},'Le moteur repart. Le pilote, lui, a cent mille ans de retard.',{equip:'pilote',prest:3},'La glace se fend, et l’eau noire reprend tout.',{pop:-.03}],
  ['Dégeler l’équipage',{v:'partage',s:['vie',2]},'Ils s’éveillent en criant un nom. Puis ils voient vos couvertures.',{gens:1200,joie:5},'Trop tard, de très loin.',{joie:-6}],
  ['Graver leurs noms à la surface',{v:'honneur'},'Il vous faut la journée. Personne ne se plaint.',{tous:3,prest:5}]],{b:['glace','toundra']});
S('ours','monde','La tanière chaude','De la vapeur au flanc de la montagne','grotte','Une grotte tiède, au milieu du gel. Des bêtes blanches y dorment en rond autour de quelque chose qui brille.',[
  ['Vous glisser entre elles',{v:'ruse',s:['ruse',2]},'Vous dormez contre elles, et repartez avec la pierre.',{relique:1,auto:1},'Un grognement. Puis dix.',{pop:-.03,joie:-3}],
  ['Vous réchauffer à l’entrée',{},'La plus vieille soulève une patte, puis la repose. C’est accordé.',{auto:2,joie:4}],
  ['Les chasser par le feu',{v:'force',s:['force',4]},'La grotte est à vous. Vous n’osez pas vous regarder.',{relique:1,joie:-6},'Le feu les a mises en colère.',{pop:-.05}]],{b:['glace','toundra','caverne']});
S('verre','monde','La forêt de verre','Des troncs qui tintent','cristaux','Chaque arbre de verre contient une image qui bouge. Vous reconnaissez votre propre maison.',[
  ['Regarder l’avenir',{v:'foi'},'Vous voyez une Porte, une main tendue, et une date.',{adr:1,joie:-2}],
  ['Regarder le passé',{v:'savoir'},'Vous revoyez comment on fabriquait ce que plus personne ne sait faire.',{savoir:1}],
  ['Briser l’arbre qui vous montre',{v:'liberte'},'Le bruit s’entend jusqu’à l’horizon. Vous respirez mieux.',{joie:7}]],{b:['cristal','glace','caverne']});
S('resonance','monde','La note tenue','Un son qui fait vibrer les dents','cristaux','Une note unique tient depuis toujours. Quand on parle, elle change. Quand on ment, elle s’arrête.',[
  ['Y réunir votre conseil',{v:'honneur'},'Une journée entière sans mensonge. Deux démissions, et un peuple soulagé.',{joie:10,prest:3}],
  ['Emporter un éclat',{s:['fouille',2]},'L’éclat chante encore. Vos négociateurs l’adorent.',{relique:1},'La note s’arrête. Net. Un froid tombe sur le monde.',{joie:-6}],
  ['Lui mentir, pour voir',{v:'ruse',s:['ruse',3]},'Elle hésite. Elle vous croit. Vous voilà redoutables.',{prest:6,or:50},'Silence. On vous entend rougir.',{joie:-2}]],{b:['cristal','caverne','canyon','lune']});
S('cartographe','monde','Le cartographe aveugle','Une cabane couverte de papiers','village','Il dessine des cartes au toucher, depuis cent ans, sans savoir à quoi elles servent.',[
  ['Lui décrire vos voyages',{v:'partage'},'Il dessine en vous écoutant. À la fin, il manque un monde. Il l’ajoute.',{adr:2,joie:4}],
  ['Acheter tout son travail',{or:45,v:'profit'},'Il est content : il va pouvoir recommencer.',{adr:2,frag:2}],
  ['Lui rendre la vue',{s:['vie',2],v:'partage'},'Il regarde le ciel. Il pleure. Puis il corrige toutes ses cartes.',{adr:1,savoir:1,joie:5},'Il vous remercie quand même. Il préfère ses mains.',{joie:1}]]);
S('orphelins','monde','L’école sans maître','Des voix d’enfants','village','Une trentaine d’enfants vivent seuls dans une école. Les plus grands enseignent aux plus petits. Mal.',[
  ['Laisser un professeur',{v:'savoir',or:15},'Dans vingt ans, ce sera la meilleure école de la galaxie.',{prest:8,joie:5}],
  ['Les emmener tous',{v:'partage'},'La plus grande demande si vous avez une bibliothèque.',{gens:30,joie:8}],
  ['Leur demander où sont les adultes',{s:['fouille',1]},'Vous suivez leurs dessins jusqu’à une galerie effondrée. Il y a encore du bruit.',{suite:'sauvetage'},'Ils ne savent pas. Ils ne veulent plus en parler.',{joie:-3}]],{b:['foret','prairie','archipel','toundra','canyon','cite','desert']});
S('sauvetage','suite','La galerie effondrée','','grotte','On frappe, derrière la roche. Trois coups, une pause, trois coups. Le plafond craque.',[
  ['Creuser à la main',{s:['vie',1],v:'honneur'},'Cinquante adultes sortent un par un. Les enfants courent.',{joie:14,prest:9},'Le plafond cède. Vous en sortez dix.',{pop:-.02,joie:3,prest:4}],
  ['Faire sauter la roche',{s:['etude',2]},'Une seule charge, exactement au bon endroit.',{joie:12,prest:9,relique:1},'Un peu trop de charge.',{joie:-12,prest:-3}],
  ['Renoncer',{},'Les coups s’arrêtent dans la nuit.',{joie:-12}]]);
S('ermite','monde','L’ermite','Une fumée seule, très haut','tour','Un ermite accepte une question. Une seule. Il a l’air de regretter déjà.',[
  ['« Où aller ? »',{},'Il soupire et dessine cinq signes dans la cendre.',{adr:1}],
  ['« Comment devenir plus forts ? »',{v:'force'},'« Encore ? » Il vous apprend quand même.',{savoir:1}],
  ['« Et vous, comment allez-vous ? »',{v:'partage'},'Personne ne lui avait demandé. Il parle trois jours et vous donne tout ce qu’il possède.',{relique:1,temps:1,joie:5}]]);
S('jeu','monde','Le plateau','Une place carrelée comme un jeu','statue','Des statues sont posées sur une place en damier. À votre premier pas, celle d’en face avance d’une case.',[
  ['Jouer la partie',{s:['etude',2]},'Vous gagnez en quarante coups. La statue-reine s’incline et s’ouvre.',{relique:1,prest:5},'Échec. Une statue de plus sur la place, à votre image.',{joie:-4,or:-20}],
  ['Tricher',{v:'ruse',s:['ruse',2]},'Une statue a bougé pendant qu’elles ne regardaient pas. Laquelle ? Mystère.',{relique:1},'Toutes les statues tournent la tête vers vous.',{pop:-.03}],
  ['Proposer une partie nulle',{v:'paix'},'Un long grincement. Elles attendaient cela depuis longtemps.',{adr:1,joie:3}]]);
S('tempsfou','monde','La vallée lente','Des oiseaux arrêtés en plein vol','arbre','Dans la vallée, tout est lent. Un oiseau met une heure à battre des ailes. Un homme, au centre, vous fait signe.',[
  ['Aller le chercher',{v:'honneur'},'Pour vous, dix minutes. Dehors, trois cycles ont passé. Il vous serre la main, et vous montre ses plans.',{temps:3,savoir:2}],
  ['Lui lancer une corde',{s:['fouille',2]},'La corde se tend très lentement. Mais il sort.',{savoir:1,prest:3},'La corde devient poussière en l’atteignant.',{}],
  ['Placer vos récoltes à l’entrée',{v:'profit'},'Des fruits frais toute l’année. Vos marchands vous embrassent.',{or:70,joie:3}]]);
S('spores','monde','Le rêve blanc','Des chapeaux hauts comme des maisons','champi','Les champignons soufflent une poudre blanche. Vos équipes se mettent à voir la même chose, au même moment.',[
  ['Se laisser aller',{v:'foi',s:['vie',1]},'Vous rêvez à plusieurs. Le rêve avait un plan.',{savoir:1,joie:4},'Deux jours de fous rires, puis deux jours de fièvre.',{temps:1,joie:-3}],
  ['En rapporter un sac',{v:'profit'},'Le succès est immense. Trop, disent les médecins.',{or:80,joie:4,prest:-3}],
  ['Tenir le masque et observer',{v:'savoir',s:['etude',1]},'La forêt entière est un seul être. Il vous indique le nord.',{adr:1},'Vous éternuez au mauvais moment.',{joie:2}]],{b:['champi','jungle','marais']});
S('lianes','monde','La cité suspendue','Des passerelles entre les arbres','village','Une ville abandonnée pend entre les arbres lumineux. Les lianes ont poussé dans chaque maison, comme pour la garder debout.',[
  ['Monter',{s:['fouille',1]},'Au sommet, le trésor des rois de la canopée.',{or:75,relique:1},'La passerelle cède. Heureusement, il y a beaucoup de lianes.',{joie:-2,or:20}],
  ['Écouter les arbres',{v:'foi'},'Ils racontent où sont partis les habitants. Vous notez le chemin.',{adr:1}],
  ['S’y installer quelques jours',{v:'paix'},'Personne n’avait aussi bien dormi depuis des années.',{joie:12,temps:1}]],{b:['jungle','foret']});
S('chasseur','monde','La chasse','Des traces fraîches, énormes','bete','Quelque chose vous suit depuis ce matin. Il marche quand vous marchez.',[
  ['Lui tendre une embuscade',{v:'ruse',s:['ruse',2]},'C’était un éclaireur solitaire, aussi effrayé que vous. Il parle votre langue.',{adr:1,rencontre:1},'L’embuscade est très réussie. La sienne.',{pop:-.03,joie:-3}],
  ['Se retourner et crier',{v:'force',s:['force',4]},'La bête détale. Vous trouvez son nid, plein d’objets brillants.',{relique:1},'Elle crie plus fort.',{pop:-.04}],
  ['Laisser de la nourriture derrière vous',{v:'partage'},'Au soir, elle dort près du feu. Vos éclaireurs l’ont déjà baptisée.',{joie:10,auto:1}]],{b:['jungle','foret','prairie','toundra','canyon','marais']});
S('pluieacide','monde','Les parapluies de plomb','Une route couverte','village','Sur {m}, on naît, on vit et on meurt sous des toits de plomb. Un enfant demande si le ciel est beau ailleurs.',[
  ['L’emmener voir',{v:'liberte'},'Il regarde votre ciel une heure, puis demande à rentrer le raconter.',{joie:9,prest:5}],
  ['Purifier leur pluie',{v:'savoir',s:['etude',3]},'La première averse claire. Tout le monde danse dessous.',{prest:12,tous:4},'Cela a empiré. Un peu.',{joie:-5}],
  ['Acheter leur acide',{v:'profit'},'Il ronge tout, même les secrets des coffres.',{or:60,savoir:1,prest:-2}]],{b:['acide','volcan']});
S('verriers','monde','Les souffleurs de lave','Des chants au bord du feu','feu','Des artisans soufflent la lave comme du verre. Ils en font des bulles où dorment des tempêtes.',[
  ['Commander une bulle',{or:35},'Vous choisissez une petite tempête, au caractère facile.',{relique:1}],
  ['Apprendre le geste',{s:['vie',1],v:'savoir'},'Trois brûlures et un savoir magnifique.',{savoir:1},'Beaucoup de brûlures.',{pop:-.01,joie:2}],
  ['Libérer une tempête',{v:'liberte'},'Elle tourne autour de vous, ravie, puis arrose un désert voisin.',{prest:5,joie:5}]],{b:['volcan','desert']});
S('ilesvent','monde','Le dompteur de vents','Une voile sans bateau','camp','Un homme retient un ouragan par une simple corde. « Vous pouvez tenir une minute ? » demande-t-il.',[
  ['Prendre la corde',{v:'honneur',s:['force',3]},'Une minute dure une éternité. Il revient avec des provisions et un cadeau.',{relique:1,auto:1},'L’ouragan part en promenade. Avec votre camp.',{or:-30,auto:-1}],
  ['Demander ce qu’il cherche à protéger',{},'Une petite ville, juste derrière. Elle ne sait même pas qu’il existe.',{prest:4,joie:4}],
  ['Lui acheter le vent',{or:40,v:'profit'},'Vos voiles n’attendront plus jamais.',{savoir:1}]],{b:['nuages','archipel','toundra','ocean']});
S('horloge','monde','La ville horloge','Un battement régulier, sous terre','machine','La cité morte bat encore : toutes les heures, ses portes s’ouvrent, ses tables se dressent, pour personne.',[
  ['Dîner à la table des absents',{v:'foi'},'Le repas est excellent. À la dernière bouchée, un tiroir s’ouvre.',{relique:1,joie:3}],
  ['Remonter jusqu’au mécanisme',{s:['etude',2]},'Vous comprenez tout. Même pourquoi ils sont partis.',{savoir:1,adr:1},'Les portes se referment. Il faut attendre la prochaine heure. Et la suivante.',{temps:1}],
  ['Arrêter l’horloge',{v:'liberte'},'Le silence est immense, et doux.',{joie:4,prest:3}]],{b:['cite','rouille','lune','cristal']});
S('banquier','monde','La banque du bout du monde','Une façade de marbre, intacte','temple','Un guichetier de métal vous attend. « Votre compte, ouvert il y a neuf mille ans, a produit des intérêts. »',[
  ['Retirer',{v:'profit',s:['ruse',1]},'Vous signez d’un nom ancien. Il compte longtemps.',{or:160},'« Ce n’est pas votre signature. » Une trappe.',{or:-20,joie:2}],
  ['Demander à voir les coffres',{s:['charme',2]},'Vous n’avez droit qu’à un objet. Il est superbe.',{relique:1},'« Le règlement est le règlement. »',{}],
  ['Clôturer le compte au profit des pauvres',{v:'partage'},'Le guichetier cherche le formulaire. Il existe.',{prest:9,joie:6}]],{b:['cite','sel','desert','lune']});
S('miracle','monde','La source','Des pèlerins en file','lac','On dit que cette eau exauce un vœu. La file est longue, et silencieuse.',[
  ['Faire la queue comme tout le monde',{v:'honneur'},'Vous rencontrez toute la galaxie dans cette file.',{tous:4,joie:5,temps:1}],
  ['Passer devant',{v:'force'},'L’eau est tiède et n’a aucun goût.',{prest:-5}],
  ['Analyser l’eau',{v:'savoir',s:['etude',1]},'Elle ne fait rien. Sauf rendre patient. Vous gardez le secret, et la formule.',{savoir:1},'Un prêtre vous confisque vos fioles.',{joie:-2}]],{b:['desert','prairie','foret','canyon','archipel','sel']});
S('ombres','monde','Le peuple d’ombre','Des silhouettes sans corps','tombe','Des ombres vivent ici sans personne pour les projeter. L’une d’elles s’attache à vos pas.',[
  ['La garder',{v:'liberte'},'Elle entre partout, voit tout, et vous le raconte la nuit.',{relique:1,joie:-2}],
  ['Chercher son corps',{s:['fouille',2],v:'honneur'},'Il dormait dans une crypte. Ils se retrouvent. Vous détournez les yeux.',{prest:6,savoir:1},'Vous ne trouvez que des pierres.',{joie:-2}],
  ['Allumer toutes vos lampes',{},'Elles disparaissent en criant sans bruit.',{joie:-4,or:35}]],{b:['caverne','lune','cite','cristal','toundra']});
S('tombeau','monde','Le tombeau ouvert','Une dalle déplacée','tombe','Le tombeau d’un souverain inconnu. La dalle a été poussée. De l’intérieur.',[
  ['Entrer',{s:['fouille',1]},'Vide. Sauf une lettre d’excuses, et quelques bijoux « pour le dérangement ».',{or:80,joie:3},'La dalle se referme. Vous creusez deux jours.',{temps:1,joie:-4}],
  ['Suivre les traces du mort',{},'Elles mènent à la Porte. Il a composé une adresse.',{adr:1}],
  ['Remettre la dalle en place',{v:'ordre'},'Une voix lointaine : « Merci, il y avait un courant d’air. »',{joie:5,prest:2}]]);
S('volcanile','monde','Le compte à rebours','Un grondement qui se rapproche','feu','Le sol se fend. Le cœur de {m} va lâcher. Au loin, une ville ne sait rien.',[
  ['Les prévenir',{v:'honneur',s:['charme',1]},'On vous croit. Une nuit entière à faire passer des gens par la Porte.',{gens:9000,prest:12,joie:4},'On vous rit au nez. Vous partez avec ceux qui ont voulu écouter.',{gens:700,prest:4,joie:-5}],
  ['Tenter de calmer le volcan',{s:['etude',3],v:'savoir'},'Trois charges, au bon endroit. Le grondement devient un ronflement.',{prest:14,relique:1},'Raté. Vous courez.',{pop:-.05,rentrer:1}],
  ['Partir tout de suite',{},'Le ciel rougit derrière vous.',{joie:-8,rentrer:1}]],{b:['volcan','archipel']});
S('bibliotheque','monde','La bibliothèque interdite','Une tour sans fenêtre','tour','Une seule règle, gravée sur la porte : « Un livre, pas deux. »',[
  ['Prendre un livre de science',{v:'savoir'},'Il est lourd, il est dense, il est merveilleux.',{savoir:1}],
  ['Prendre un livre de cartes',{},'Les marges sont pleines d’adresses.',{adr:1,frag:1}],
  ['En prendre deux',{v:'ruse',s:['ruse',3]},'Rien ne se passe. La règle était une blague.',{savoir:2},'La tour s’envole. Avec vos manteaux.',{joie:-3,or:-30}]]);

/* ---- La Porte s'ouvre dans l'espace ---- */
const E={b:['espace']};
S('e_epave','monde','Le vaisseau muet','Une coque sans lumière','coque','La Libellule glisse le long d’une coque noire. Un sas est ouvert. Sur la vitre, une main a écrit « NON ».',[
  ['Entrer quand même',{},'Il fait froid. Quelque chose respire dans les conduits.',{suite:'e_epave2'}],
  ['Vider ses réservoirs de l’extérieur',{v:'profit',s:['ruse',1]},'Propre, rapide, rentable.',{or:85},'Un tuyau explose. La Libellule a une nouvelle bosse.',{auto:-1}],
  ['Écouter ses messages',{v:'savoir',s:['etude',1]},'Le dernier donne une adresse. L’avant-dernier dit de ne pas y aller.',{adr:1},'De la friture, et un cri.',{joie:-3}]],E);
S('e_epave2','suite','Dans les conduits','','machine','L’équipage est dans des caissons, vivant. Entre eux et vous, une chose souple, patiente, qui les nourrit.',[
  ['Lui parler doucement',{v:'paix',s:['charme',3]},'Elle les protégeait. Elle vous laisse les réveiller, et demande à rester avec eux.',{gens:400,prest:8,joie:4},'Elle ne comprend pas. Elle vous range dans un caisson. Vous en sortez deux cycles plus tard.',{temps:2}],
  ['L’attirer vers le sas',{v:'ruse',s:['ruse',2]},'Le vide fait le reste.',{gens:400,relique:1},'Elle était plus rapide.',{pop:-.03,joie:-6}],
  ['Repartir sans bruit',{},'Vous notez la position. Pour quelqu’un de plus courageux.',{or:20,joie:-3}]],{b:['espace']});
S('e_asteroide','monde','Slalom','Un passage entre les rochers','asteroide','Un champ d’astéroïdes, serré comme un troupeau. De l’autre côté, une balise clignote.',[
  ['Passer à pleine vitesse',{s:['nef',2]},'La Libellule danse. Vos pilotes hurlent de bonheur.',{joie:10,adr:1,prest:3},'Une aile, un moteur, et beaucoup de chance.',{auto:-1,pop:-.01,joie:-2}],
  ['Avancer lentement',{},'Trois heures plus tard, la balise. Et sa caisse de secours.',{or:55}],
  ['Se poser sur le plus gros',{s:['fouille',1]},'Il est creux. Il est habité. On vous offre du thé.',{rencontre:1,joie:4},'Il n’aimait pas qu’on se pose dessus.',{auto:-1}]],E);
S('e_baleine','monde','Le chant du vide','Une ombre qui cache les étoiles','baleine','Une créature plus grande qu’une lune passe devant vous. Elle chante, et votre coque vibre.',[
  ['Voler dans son sillage',{v:'foi'},'Elle vous emmène là où aucune Porte ne mène. Vous revenez changés.',{temps:1,joie:14,savoir:1}],
  ['Enregistrer son chant',{v:'savoir',s:['etude',1]},'C’est une carte. Évidemment.',{adr:2},'Votre appareil sature. Vous fredonnez pendant des jours.',{joie:4}],
  ['Prélever une écaille',{v:'force',s:['force',5]},'L’écaille est plus solide que tout ce que vous savez fondre.',{relique:1,or:40},'Un battement de nageoire.',{pop:-.05,auto:-2}]],E);
S('e_station','monde','La station de verre','Des hublots allumés','station','La station tourne sur elle-même, impeccable. Musique douce, couverts dressés, personne.',[
  ['Visiter les cuisines',{},'Un robot-chef pleure de joie. Il cuisine pour deux cents.',{joie:9,auto:1}],
  ['Prendre le poste de commande',{v:'force',s:['etude',2]},'Vous voilà propriétaires d’une station. Elle rapporte.',{or:130,prest:5},'« Accès refusé. » Les lumières passent au rouge.',{auto:-1,joie:-2}],
  ['Chercher le registre',{v:'savoir'},'La dernière ligne : « Partis voir ce que c’était. » Suivie d’une adresse.',{adr:1}]],E);
S('e_bataille','monde','Le cimetière des flottes','Des milliers de carcasses','coque','Deux armadas se sont détruites ici. Les armes sont encore chaudes, et une balise appelle toujours.',[
  ['Répondre à la balise',{v:'honneur'},'Un survivant, dans une capsule. Il vous croyait ennemis. Il pleure.',{gens:1,prest:6,savoir:1}],
  ['Récupérer des armes',{v:'force',s:['fouille',2]},'Vos arsenaux doublent. Personne ne pose de question.',{relique:1,or:60},'L’une d’elles était armée.',{pop:-.04}],
  ['Éteindre la balise',{v:'paix'},'Le silence, enfin. Vos pilotes saluent.',{joie:5,tous:2}]],E);
S('e_nebuleuse','monde','Au cœur du nuage','Une lueur rose qui pulse','nebuleuse','Dans la nébuleuse, vos instruments s’affolent. Une étoile est en train de naître. Il vous reste peu de temps.',[
  ['Rester jusqu’à la dernière seconde',{s:['nef',3]},'Vous êtes les premiers à voir cette lumière. Elle portera votre nom.',{prest:14,joie:12},'La vague vous emporte jusqu’à la Porte, en morceaux.',{pop:-.03,rentrer:1}],
  ['Lancer une sonde',{v:'savoir',s:['etude',1]},'Dix ans de données en dix secondes.',{savoir:1},'La sonde fond.',{or:-15}],
  ['Recueillir la poussière',{v:'profit'},'Les bijoutiers n’en reviennent pas.',{or:90}]],E);
S('e_prison','monde','La cellule','Un cube noir, parfaitement droit','cube','Un cube dérive. Une voix en sort, charmante : « Ils m’ont enfermée par jalousie. Ouvrez, et je vous donne tout. »',[
  ['Ouvrir',{v:'liberte',s:['ruse',3]},'Vous aviez prévu un second cube. Elle rit, et paie quand même.',{savoir:2,relique:1},'Elle vous remercie. Elle éteint une étoile en partant.',{tous:-8,joie:-10,savoir:2}],
  ['Lui poser des questions sans ouvrir',{v:'savoir',s:['charme',2]},'Elle s’ennuie tellement qu’elle répond.',{savoir:1,adr:1},'Elle connaît le prénom de vos enfants. Vous coupez la radio.',{joie:-6}],
  ['Repousser le cube vers le soleil',{v:'ordre'},'La voix cesse d’être charmante, puis cesse.',{prest:5}]],E);
S('e_course','monde','Les coureurs d’anneaux','Des traînées de couleur','station','De jeunes pilotes de vingt espèces font la course dans les anneaux. Il reste une place au départ.',[
  ['Courir',{s:['nef',2],v:'honneur'},'Premier. D’une aile. On scande votre nom.',{prest:10,joie:9,or:60},'Dernier, mais entier. On vous invite à la fête.',{joie:5}],
  ['Saboter discrètement le favori',{v:'ruse',s:['ruse',2]},'Il tombe en panne. Vous aviez parié.',{or:120},'Tout était filmé.',{prest:-6,or:-30}],
  ['Parler aux spectateurs',{},'Un vieil ingénieur vous glisse une adresse et un conseil.',{adr:1,rencontre:1}]],E);
S('e_porteverte','monde','La seconde Porte','Un autre anneau, face au vôtre','portail','Une autre Porte flotte juste en face. Elle est ouverte. De l’autre côté, une Libellule comme la vôtre vous regarde.',[
  ['Avancer en même temps qu’elle',{v:'foi'},'Vous vous croisez au milieu. Une main vous fait signe. La vôtre.',{relique:1,joie:5}],
  ['Lui envoyer un message',{v:'savoir'},'La réponse arrive avant la question. Elle contient ce que vous alliez découvrir.',{savoir:1}],
  ['Faire demi-tour',{v:'ordre'},'L’autre aussi. C’est rassurant, ou pas.',{prest:2,frag:1}]],E);
S('e_station2','monde','Le péage','Des feux qui barrent la route','station','Une ligne de drones se déploie. « Cette zone est privée depuis onze mille ans. Motif de la visite ? »',[
  ['« Entretien. »',{v:'ruse',s:['ruse',1]},'« Enfin ! » Ils vous montrent tout ce qui est cassé. C’est instructif.',{savoir:1,or:30},'« Votre badge ? »',{auto:-1,or:-25}],
  ['Payer le péage',{or:30},'Ils vous donnent un plan, avec le sourire.',{adr:1}],
  ['Les défier à la course',{s:['nef',2]},'Ils n’avaient pas joué depuis onze mille ans.',{joie:8,relique:1},'Ils sont très, très rapides.',{auto:-1,joie:1}]],E);

/* ---- Imprévus d'expédition ---- */
S('i_fermee','imprevu','La Porte se tait','','portail','Vos éclaireurs reviennent en courant : la Porte ne répond plus. Vous êtes coincés sur {m}.',[
  ['Chercher la panne',{s:['etude',1]},'Un rongeur dans le mécanisme. Il a l’air fier.',{joie:4},'Il faut un cycle entier pour comprendre.',{temps:1}],
  ['Organiser un camp',{v:'ordre'},'Un cycle passe. On chante, on s’organise. La Porte se rallume seule.',{temps:1,auto:2,joie:3}],
  ['Prier',{v:'foi'},'Elle s’ouvre dans la nuit, sans un mot.',{joie:2}]],{gate:1});
S('i_rivaux','imprevu','Une autre expédition','','camp','Une troupe {dc} arrive au même endroit que vous, au même moment. Les mains descendent vers les armes.',[
  ['Proposer de partager',{v:'partage'},'On explore à deux équipes. Tout va plus vite.',{conf:7,auto:1}],
  ['Exiger la priorité',{v:'force',s:['force',5]},'Ils reculent, les dents serrées.',{conf:-9,or:45},'Ils ne reculent pas. Vous, si.',{conf:-5,auto:-1}],
  ['Les suivre de loin',{v:'ruse',s:['ruse',1]},'Ils cherchaient une cache. Vous arrivez les premiers.',{relique:1},'Repérés. L’ambiance est glaciale.',{conf:-8}]],{civ:1});
S('i_tempete','imprevu','Le ciel change','','eclair','En quelques secondes, le jour devient nuit. Le vent couche les arbres, ou ce qui en tient lieu.',[
  ['S’abriter là, tout de suite',{s:['fouille',0]},'L’abri est une entrée. Bien vu.',{or:40,joie:2},'L’abri était occupé.',{pop:-.02,joie:-2}],
  ['Continuer malgré tout',{v:'honneur',s:['vie',1]},'Vous passez. La tempête a mis au jour un mur gravé.',{adr:1},'Vous tournez en rond pendant des heures.',{auto:-1,joie:-3}],
  ['Rentrer',{},'Sage décision.',{rentrer:1}]]);
S('i_disparu','imprevu','Il manque quelqu’un','','grotte','On se compte. On se recompte. Il manque la plus jeune de vos éclaireuses.',[
  ['Tout arrêter pour la chercher',{v:'honneur',s:['fouille',1]},'Elle était tombée dans une crypte. Elle en a profité pour tout inventorier.',{relique:1,joie:6},'Vous la retrouvez à l’aube, gelée mais vivante.',{auto:-1,joie:3}],
  ['Laisser deux volontaires et continuer',{},'Ils reviennent tous les trois, avec une histoire incroyable.',{joie:1}],
  ['Continuer sans elle',{v:'ordre'},'Personne ne vous parle pendant le reste du voyage.',{joie:-12}]]);
S('i_double','imprevu','Un de trop','','foule','On se compte. Il y a quelqu’un en trop. Et chacun jure connaître tous les autres.',[
  ['Poser une question que seuls les vôtres comprennent',{s:['ruse',1]},'Un seul ne rit pas. Il s’excuse, change de visage, et vous offre ses services.',{relique:1,prest:2},'Tout le monde a ri. Vous rentrez avec un doute.',{joie:-4}],
  ['Accueillir l’inconnu',{v:'partage'},'Il reste. Il cuisine très bien. Vous n’en saurez jamais plus.',{gens:1,joie:6}],
  ['Repartir sur-le-champ',{},'À la Porte, le compte est bon.',{rentrer:1}]]);
S('i_cadeau','imprevu','Un coup de chance','','feu','En trébuchant, votre cuisinier ouvre un passage. Il jure que c’était exprès.',[
  ['Le nommer explorateur en chef',{v:'liberte'},'Il porte son chapeau même la nuit.',{joie:8,or:35}],
  ['Fouiller le passage',{s:['fouille',0]},'Une réserve intacte : vivres, outils, cartes.',{auto:2,frag:1},'Le passage donne sur une fosse à purin. Ancienne, mais pas assez.',{joie:-1}],
  ['Reboucher',{v:'ordre'},'Il boude.',{joie:-1,prest:1}]]);
S('i_fievre','imprevu','La démangeaison','','camp','Cela commence par une rougeur. Au soir, la moitié du camp parle une langue que personne n’a apprise.',[
  ['Soigner',{s:['vie',1]},'La fièvre tombe. La langue reste. C’est très pratique.',{savoir:1},'Il faut attendre que cela passe.',{temps:1,pop:-.01}],
  ['Leur poser des questions',{v:'savoir'},'La planète répond, par leur bouche. Elle donne une adresse et demande qu’on se taise un peu.',{adr:1,joie:-2}],
  ['Isoler les malades',{v:'ordre'},'Efficace. Triste.',{joie:-5}]]);
S('i_message','imprevu','Message de vous-même','','machine','Sous une pierre, une lettre. Votre écriture, votre signature. « Ne prenez pas à gauche. »',[
  ['Prendre à droite',{},'Derrière vous, à gauche, le sol s’effondre. Devant, un campement abandonné : le vôtre.',{relique:1}],
  ['Prendre à gauche',{v:'liberte',s:['fouille',2]},'C’était un raccourci. Pourquoi mentir ? Vous gardez la lettre.',{or:90,joie:3},'Vous auriez dû vous écouter.',{pop:-.03,auto:-1}],
  ['Écrire une autre lettre, et la laisser là',{v:'foi'},'Vous ne savez pas pourquoi. Mais cela paraît nécessaire.',{prest:4,joie:4}]]);

/* ---- Reliques et disparus promis aux peuples (quêtes) ---- */
const Q={q:1};
S('q_relique1','quete','Ce qu’ils ont perdu','Une piste pour votre promesse','temple','Tout concorde avec le récit {dq}. {Tresor} est bien là, au fond d’un sanctuaire dont le plafond ne tient plus.',[
  ['Entrer vite, sortir vite',{s:['fouille',2]},'Vous sortez, l’objet contre vous, sous une pluie de pierres.',{go:'trouve'},'Une poutre vous barre la route. Il faudra revenir.',{pop:-.02,auto:-1}],
  ['Étayer le plafond',{or:30},'Une journée de travail, et une sortie très digne.',{go:'trouve'}],
  ['Demander aux gens du lieu',{s:['charme',2]},'Un gardien vous remet l’objet. Il attendait qu’on vienne le chercher.',{go:'trouve',joie:3},'Ils disent ne rien savoir. Ils mentent mal.',{auto:-1}]],Q);
S('q_relique2','quete','Le collectionneur','Une demeure trop bien gardée','tour','{Tresor} trône dans une vitrine. Son propriétaire sait très bien d’où cela vient. Il sourit.',[
  ['Acheter l’objet',{or:60,v:'profit'},'Il triple le prix, puis cède.',{go:'trouve'}],
  ['Voler l’objet',{v:'ruse',s:['ruse',2]},'La vitrine est vide, la copie est parfaite.',{go:'trouve'},'Les chiens étaient en métal.',{pop:-.02,auto:-1}],
  ['Lui raconter à qui il appartient',{v:'honneur',s:['charme',3]},'Il baisse les yeux, puis décroche lui-même la vitrine.',{go:'trouve',prest:4},'« Une belle histoire. Au revoir. »',{auto:-1}]],Q);
S('q_relique3','quete','Le gardien fidèle','Un feu qui ne s’éteint pas','bete','Un être de pierre veille sur {tresor}. On lui a dit de ne rendre l’objet qu’à « un ami ».',[
  ['Prouver votre amitié',{s:['charme',2],v:'honneur'},'Il pose des questions. Vous connaissez les réponses.',{go:'trouve'},'« Un ami saurait cela. »',{auto:-1}],
  ['Le combattre',{v:'force',s:['force',6]},'Il tombe en disant merci.',{go:'trouve',joie:-3},'Il frappe avec beaucoup de regrets.',{pop:-.04}],
  ['Attendre avec lui',{},'Un cycle entier au coin du feu. Au matin, il vous tend l’objet.',{go:'trouve',temps:1,joie:3}]],Q);
S('q_sauver','quete','Les disparus','Des signaux de détresse','camp','L’expédition perdue {dq} est là, ou ce qu’il en reste. Leur cheffe tient debout par orgueil.',[
  ['Porter les blessés jusqu’à la Porte',{s:['vie',1],v:'partage'},'Tous. Vous les ramenez tous.',{go:'trouve',joie:7,prest:5},'Vous en perdez en route. Mais vous les ramenez.',{go:'trouve',joie:-4}],
  ['Négocier avec ceux qui les retiennent',{s:['charme',2],or:20},'Un peu d’or, beaucoup de patience.',{go:'trouve'},'Ils veulent davantage. Il faudra revenir.',{auto:-1}],
  ['Percer leurs lignes',{v:'force',s:['force',5]},'Une percée, une course, et la lumière de la Porte.',{go:'trouve',prest:5},'Repoussés.',{pop:-.04}]],Q);
S('q_rite1','rite','L’épreuve du silence','','temple','{C} vous soumettent à leur épreuve. Une nuit, sans un mot, face à leurs anciens. L’un d’eux se met à pleurer.',[
  ['Pleurer avec lui',{v:'partage'},'Au matin, il vous prend la main.',{go:'trouve'}],
  ['Rester immobile',{s:['vie',1],v:'ordre'},'Pas un cil n’a bougé.',{go:'trouve'},'Vous avez bougé. On vous invite à revenir.',{conf:-4}],
  ['Parler, malgré la règle',{v:'liberte',s:['charme',3]},'Un scandale. Puis un sourire. C’était cela, l’épreuve.',{go:'trouve',prest:5},'Un scandale. Tout court.',{conf:-10}]]);
S('q_rite2','rite','L’épreuve du feu','','feu','{C} ont tracé un chemin de braises. Au bout, leur chef. On ne vous a pas dit s’il fallait marcher.',[
  ['Marcher',{v:'honneur',s:['vie',1]},'La douleur est réelle. Leur respect aussi.',{go:'trouve'},'Vous tombez à mi-chemin.',{conf:-3,joie:-3}],
  ['Faire le tour',{v:'ruse'},'Un silence. Puis un rire énorme. « Enfin quelqu’un d’intelligent. »',{go:'trouve',conf:-3}],
  ['Éteindre les braises pour ceux qui suivront',{v:'partage',s:['charme',2]},'Les plus jeunes applaudissent les premiers.',{go:'trouve',prest:4},'C’était un feu sacré.',{conf:-9}]]);

/* ---- Premières rencontres : le comportement change d'un peuple à l'autre ---- */
const A=(id,h,t,vis,x,c)=>S(id,'accueil',t,'',vis,x,c,{h});
A('a_fuite',[-1,0,1],'Ils s’enfuient','village','À votre arrivée, tout le monde court. Il reste des repas chauds, des portes ouvertes, et des yeux derrière les volets.',[
  ['S’asseoir au milieu de la place et attendre',{v:'paix'},'Au bout d’une heure, un vieillard s’assoit en face de vous.',{conf:9}],
  ['Manger ce qui est servi',{s:['charme',1]},'Une voix outrée : « C’était MA soupe. » La glace est brisée.',{conf:7,joie:2},'Mauvaise idée. C’était une offrande.',{conf:-9}],
  ['Entrer dans une maison',{v:'force'},'Vous trouvez des enfants terrifiés. Vous ressortez aussitôt.',{conf:-10,prest:1}]]);
A('a_cercle',[-1],'Encerclés','foule','Cent lances sortent du sol en même temps. {C} ne disent rien. Ils attendent un geste, un seul.',[
  ['Poser vos armes',{v:'paix'},'Une lance se baisse. Puis deux.',{conf:7}],
  ['Attraper une lance et la casser',{v:'force',s:['force',5]},'Un grognement parcourt le cercle. Il ressemble à un compliment.',{conf:10,prest:5},'La lance était très solide.',{conf:-6,pop:-.01}],
  ['Désigner leur chef au premier regard',{s:['ruse',1]},'Vous avez bon œil. Il s’avance, intrigué.',{conf:9,go:'reveler'},'C’était le cuisinier. Le chef est vexé.',{conf:-8}]]);
A('a_dieux',[0,1],'Pris pour des dieux','statue','La foule s’agenouille. Une statue, sur la place, vous ressemble de façon troublante. On attend que vous parliez.',[
  ['Les détromper',{v:'honneur',s:['charme',1]},'La déception est vive, puis vient la curiosité.',{conf:10,prest:3},'On vous traite d’imposteurs.',{conf:-10}],
  ['Bénir la foule',{v:'ruse'},'Les offrandes pleuvent. Leur grand prêtre, lui, ne vous quitte pas des yeux.',{or:70,conf:4,humeur:-6}],
  ['Demander qui a sculpté la statue',{v:'savoir'},'L’artiste a rêvé de vous. Il a aussi rêvé d’une adresse.',{conf:6,adr:1}]]);
A('a_marchands',[0,1],'« Vous achetez ? »','camp','Avant même la fin de la première phrase, {c} ont déplié trois tapis et sorti une balance.',[
  ['Marchander longuement',{v:'profit',s:['charme',1]},'Quatre heures plus tard, ils vous adorent.',{conf:11,or:15},'Vous avez payé trois fois le prix. Ils vous adorent aussi, mais pas pareil.',{conf:6,or:-25}],
  ['Acheter sans discuter',{or:25},'Ils ont l’air presque tristes. Le jeu était de discuter.',{conf:3}],
  ['Offrir quelque chose, sans rien demander',{v:'partage'},'Ils cherchent le piège. Il n’y en a pas. C’est très déstabilisant.',{conf:6,go:'reveler'}]]);
A('a_indifferents',[0],'Ils ne vous voient pas','village','{C} vous contournent sans un regard, comme on évite un meuble. Une affiche, au mur, montre d’autres visiteurs. Barrés d’un trait.',[
  ['Se rendre utile en silence',{v:'ordre'},'Vous portez, vous balayez. Au soir, quelqu’un pousse un tabouret vers vous.',{conf:9}],
  ['Faire quelque chose d’absurde',{v:'liberte',s:['charme',2]},'Un enfant éclate de rire. Trop tard pour vous ignorer.',{conf:12,joie:3},'On vous ajoute sur l’affiche.',{conf:-6}],
  ['Étudier l’affiche',{v:'savoir',s:['ruse',0]},'Tous les autres avaient commencé par parler. Vous vous taisez, et ils approchent.',{conf:9,go:'reveler'},'Vous ne comprenez pas les visages barrés.',{conf:1}]]);
A('a_otage',[-1],'L’échange','grotte','Ils ont pris l’un des vôtres avant même votre premier mot. Ils désignent votre gourde, puis votre ami.',[
  ['Donner la gourde',{},'C’était bien cela. L’eau est rare, ici. Ils ont honte.',{conf:8}],
  ['Donner de l’eau à tout le monde',{v:'partage',or:20},'On vous rend votre ami avec un collier de fleurs.',{conf:16,prest:4}],
  ['Reprendre votre ami de force',{v:'force',s:['force',5]},'Il est libre. Ils vous craignent.',{conf:-12,prest:5},'Une mêlée confuse, et des regrets partout.',{conf:-14,pop:-.02}]]);
A('a_fete',[1],'Vous êtes en retard','foule','On vous accueille avec des cris de joie et un gâteau à moitié mangé. {C} fêtaient votre arrivée depuis trois jours. Comment savaient-ils ?',[
  ['Danser d’abord, demander ensuite',{v:'foi'},'Vous ne saurez jamais comment ils savaient. Quelle fête, en revanche.',{conf:12,joie:6}],
  ['Demander tout de suite',{v:'savoir'},'« Un ami commun. » Ils refusent d’en dire plus, et rient.',{conf:5,adr:1}],
  ['Se méfier',{v:'ordre',s:['ruse',1]},'Ils apprécient la prudence : le gâteau était un test.',{conf:10,go:'reveler'},'Vous vexez la cuisinière. Toute la ville est de son côté.',{conf:-9}]]);
A('a_proces',[-1,0],'Accusés','temple','On vous conduit au tribunal. D’autres voyageurs ont volé {c}, il y a un siècle. Pour eux, tous les voyageurs sont un seul peuple.',[
  ['Payer la dette des autres',{or:35,v:'honneur'},'La salle se tait. Le juge efface l’ardoise lui-même.',{conf:18,prest:6}],
  ['Plaider',{s:['charme',2]},'« Les voyageurs sont nombreux, et nous sommes nouveaux. » Acquittés.',{conf:9,prest:3},'Coupables. La peine : écouter le récit complet du vol.',{conf:-4,temps:1}],
  ['Promettre de retrouver les voleurs',{v:'honneur'},'On vous prend au mot. On note même la date.',{conf:7}]]);
A('a_malades',[0,1],'Ne pas approcher','camp','Des bannières noires bordent la route. Une femme vous crie de reculer : la ville est malade, et elle refuse de vous le transmettre.',[
  ['Avancer et soigner',{v:'partage',s:['vie',1]},'Trois jours sans dormir. Le premier enfant guérit à l’aube.',{conf:20,prest:7},'Vous soignez comme vous pouvez, et rapportez la fièvre.',{conf:12,pop:-.05}],
  ['Déposer des remèdes à distance',{or:20},'La femme pose la main sur son cœur.',{conf:10}],
  ['Respecter son avertissement',{v:'ordre'},'Elle vous remercie de l’avoir écoutée. C’est rare.',{conf:4}]]);
A('a_duel',[-1],'Un champion s’avance','foule','Un colosse trace un cercle dans la poussière, y jette une seconde arme, et vous regarde. La foule s’écarte.',[
  ['Entrer dans le cercle',{v:'honneur',s:['force',4]},'Vous gagnez, et vous l’aidez à se relever.',{conf:14,prest:6},'Vous perdez, mais vous vous relevez trois fois.',{conf:8,joie:-2}],
  ['Effacer le cercle avec le pied',{v:'paix',s:['charme',2]},'Le colosse regarde la poussière. Personne n’avait jamais essayé.',{conf:12},'C’était le cercle de son grand-père.',{conf:-12}],
  ['Parier sur lui',{v:'profit'},'Il ne s’attendait pas à cela. Il rit, et vous prête son épaule.',{conf:7,or:20}]]);
A('a_telepathes',[0,1],'Des voix sans bouche','cristaux','Personne ne parle, et pourtant vous entendez tout. {C} fouillent poliment dans vos souvenirs.',[
  ['Ouvrir votre esprit',{v:'liberte'},'Ils voient tout. Ils vous montrent les leurs. Il y a des larmes des deux côtés.',{conf:13,go:'reveler'}],
  ['Penser très fort à une chanson idiote',{v:'ruse',s:['ruse',1]},'Tout leur peuple la fredonne. Ils vous supplient d’arrêter.',{conf:9,joie:5},'Ils entendent aussi ce que vous vouliez cacher.',{conf:-8}],
  ['Penser à la paix',{v:'paix'},'La pression se relâche, comme une main qui s’ouvre.',{conf:7}]]);
A('a_connus',[-1,0],'Votre réputation','tour','{C} savent déjà qui vous êtes. Un scribe lit à voix haute la liste de vos actes. Tous vos actes.',[
  ['Assumer',{v:'honneur'},'La lecture dure longtemps. À la fin, il ferme le livre et vous offre à boire.',{conf:8,prest:3}],
  ['Corriger quelques détails',{v:'ruse',s:['ruse',2]},'Le scribe rature. Votre légende y gagne.',{conf:9,prest:7},'Il avait des témoins.',{conf:-10}],
  ['Demander à lire le leur',{s:['charme',1],v:'savoir'},'Personne ne l’avait demandé. Le livre est passionnant.',{conf:8,go:'reveler'},'« Le nôtre est vide. » Personne ne vous croit, et vous non plus.',{conf:-3}]]);
A('a_naufrage',[0,1],'Au bon moment','feu','Vous arrivez en pleine catastrophe : une tour brûle, {c} courent avec des seaux. Personne n’a le temps d’avoir peur de vous.',[
  ['Prendre un seau',{v:'partage'},'À l’aube, couverts de suie, vous êtes déjà de vieux amis. Presque.',{conf:15,joie:3}],
  ['Souffler le feu avec vos machines',{s:['etude',1]},'Une détonation, un silence, plus de feu. On vous regarde autrement.',{conf:12,prest:5},'Le feu aime beaucoup vos machines.',{conf:-12}],
  ['Observer comment ils s’organisent',{v:'ruse'},'Instructif. On vous a vus ne rien faire.',{conf:-9,go:'reveler'}]]);

/* ---- Langue : gestes à interpréter. Le mot reste acquis pour ce peuple. ---- */
D.concepts=[
  ['paix','paix',['Il pose sa lance au sol et montre ses paumes vides.','Elle souffle sur une petite flamme, puis sourit.']],
  ['danger','danger',['Il tire votre manche en arrière et fixe la forêt.','Elle croise les poignets, très vite, trois fois.']],
  ['ami','ami',['Il pose sa main sur votre épaule, puis sur la sienne.','Elle noue un fil entre son poignet et le vôtre.']],
  ['ennemi','ennemi',['Il crache par terre en montrant une bannière déchirée.','Elle efface un nom gravé, avec colère.']],
  ['don','cadeau',['Il vous tend un objet et refuse que vous le rendiez.','Elle dépose un panier devant vous, recule et baisse les yeux.']],
  ['echange','échange',['Il montre votre sac, puis le sien, et fait un va-et-vient.','Elle pose deux pierres sur une balance et attend.']],
  ['mort','ancêtres',['Il parle au sol, comme à quelqu’un qui dort dessous.','Elle allume une bougie devant une rangée de visages peints.']],
  ['enfant','enfant',['Il place sa main à hauteur de genou et rit.','Elle berce le vide entre ses bras.']],
  ['porte','Porte',['Il trace un cercle dans l’air et passe la main au travers.','Elle montre d’où vous venez, puis cinq doigts.']],
  ['chef','chef',['Il redresse le dos et montre la plus haute maison.','Elle fait taire tout le monde d’un geste et désigne une vieille femme.']],
  ['promesse','promesse',['Il se coupe une mèche de cheveux et la place dans votre main.','Elle appuie son front contre le vôtre, longtemps.']],
  ['faim','faim',['Il montre un champ vide, puis son ventre.','Elle retourne un bol devant vous. Rien n’en tombe.']]
];
D.son=[['ka','vo','shi','ta','lu','ne','ro','zi','mu','ae','pho','gri'],['lak','ren','ssa','tou','mir','nor','vei','dun','qi','shaï','bel','ost']];

/* ---- Négociation ---- */
D.tactiques={
  interet:{n:'Montrer ce qu’ils y gagnent',aime:['profit','ruse']},
  coeur:{n:'Parler de ce qui vous unit',aime:['foi','partage']},
  ecoute:{n:'Écouter, puis reformuler',aime:['paix','savoir']},
  fermete:{n:'Tenir bon',aime:['force','ordre','honneur']},
  humour:{n:'Détendre l’atmosphère',aime:['liberte']},
  concession:{n:'Céder quelque chose',aime:['partage','profit']}
};
D.objections=[
  ['« Et nous, que gagnons-nous exactement ? »',['interet','concession'],['humour']],
  ['Leur envoyé tape du poing : « Vous nous prenez pour des faibles ? »',['fermete','ecoute'],['concession']],
  ['Un ancien raconte une trahison vieille de deux siècles. Sa voix tremble.',['ecoute','coeur'],['humour','interet']],
  ['Ils chuchotent entre eux. L’un d’eux étouffe un rire nerveux.',['humour','coeur'],['fermete']],
  ['« Vos prédécesseurs aussi avaient de belles paroles. »',['concession','ecoute'],['coeur']],
  ['Ils posent sur la table un document de deux cents pages.',['ecoute','fermete'],['coeur']],
  ['Un jeune délégué demande si vos enfants jouent aussi aux osselets.',['coeur','humour'],['interet']],
  ['« C’est à prendre ou à laisser. » Mais personne ne se lève.',['fermete','humour'],['concession']],
  ['Ils parlent beaucoup de leurs récoltes, sans regarder personne.',['concession','ecoute'],['fermete']],
  ['« Nos voisins nous ont fait une meilleure offre. »',['interet','fermete'],['coeur']],
  ['Leur cheffe ferme les yeux et reste silencieuse, très longtemps.',['ecoute','coeur'],['humour']],
  ['Quelqu’un renverse son verre sur le traité. Tout le monde se fige.',['humour','ecoute'],['fermete']],
  ['« Prouvez que votre parole vaut quelque chose. »',['concession','coeur'],['humour']],
  ['Ils comparent vos deux armées, chiffres à l’appui.',['fermete','interet'],['coeur']]
];

/* ---- Promesses à tenir pour gagner une vraie amitié ---- */
D.tresors=['la Couronne de sel','le Premier Tambour','le Livre des noms','l’Épée-mère','le Masque d’aube','la Cloche sans battant','le Berceau d’argent','l’Os du fondateur','la Lampe éternelle','le Sceau brisé','la Harpe de brume','la Pierre qui parle'];
D.pertes=['Une nuit sans lune, un voleur, et plus rien.','Un roi distrait est revenu de voyage les mains vides.','Des pillards sont passés.','Pendant la guerre, on avait trouvé une trop bonne cachette.','Un traître avait besoin d’or.','La Porte s’est refermée une seconde trop tôt.'];
D.griefs=['Ils ont brûlé nos bibliothèques.','Ils ont enlevé nos enfants, et ne les ont jamais rendus.','Ils ont empoisonné nos rivières.','Ils ont tué notre reine sous un drapeau blanc.','Ils occupent la terre de nos ancêtres.','Ils ont vendu les nôtres comme du bétail.'];

/* ---- Conversations en plus ---- */
S('d_musique','dial','','','camp','{C} vous font écouter leur musique sacrée. Pour vous, c’est du bruit. Ils guettent votre visage.',[
  ['Avouer que vous ne comprenez pas',{v:'honneur'},'On vous l’explique, note par note. C’est beau, en fait.',{conf:3}],
  ['Applaudir à tout rompre',{v:'ruse',s:['ruse',1]},'Ils sont comblés.',{conf:4},'On n’applaudit pas pendant un enterrement.',{conf:-7}],
  ['Chanter à votre tour',{v:'partage',s:['charme',2]},'Deux musiques impossibles, qui s’accordent soudain.',{conf:7,joie:3},'Un chien hurle.',{conf:1}]]);
S('d_esclaves','dial','','','foule','Chez {c}, certains portent une chaîne au poignet. On vous dit que c’est « la coutume ».',[
  ['Dire ce que vous en pensez',{v:'liberte'},'Le repas se termine en silence.',{conf:-3,prest:3}],
  ['Respecter la coutume',{v:'ordre'},'On vous ressert à boire. Le vin est amer.',{conf:3,joie:-3}],
  ['Racheter les chaînes, toutes',{or:45,v:'partage'},'Quelqu’un pleure. Quelqu’un d’autre réfléchit, pour la première fois.',{conf:6,prest:7,gens:500}]]);
S('d_frontiere','dial','','','tour','{C} vous demandent où s’arrête votre territoire. La carte est sur la table, le crayon aussi.',[
  ['Tracer une ligne généreuse pour eux',{v:'paix'},'Ils regardent la ligne, puis vous, puis la ligne.',{conf:7,prest:-2}],
  ['Tracer une ligne généreuse pour vous',{v:'force',s:['force',6]},'Personne ne prend la gomme.',{prest:7,conf:-4},'Ils prennent la gomme.',{conf:-9}],
  ['Casser le crayon',{v:'liberte'},'« Pas de ligne, alors. » L’idée les travaille.',{conf:5}]]);
S('d_malentendu','dial','','','village','Un mot mal traduit, et voilà que {c} croient que vous avez demandé la main de leur doyenne.',[
  ['Expliquer l’erreur',{s:['charme',2]},'La doyenne rit la première. « Dommage. »',{conf:8,joie:4},'La doyenne ne rit pas.',{conf:-8}],
  ['Accepter',{v:'honneur'},'Le mariage est superbe. La doyenne vous bat aux cartes tous les soirs.',{conf:12,joie:3,or:-20}],
  ['Accuser l’interprète',{v:'ruse'},'Il encaisse. Il s’en souviendra.',{conf:1}]]);
S('d_prophetie','dial','','','statue','Une prophétie {dc} annonce qu’un étranger détruira leur monde. La description vous ressemble.',[
  ['En rire',{v:'savoir'},'Les jeunes rient avec vous. Les vieux, non.',{conf:1}],
  ['Proposer de rester surveillés',{v:'ordre'},'Deux gardes vous suivent partout. Ils finissent par vous montrer leurs photos de famille.',{conf:8}],
  ['Réécrire la fin avec eux',{v:'foi',s:['charme',3]},'« … ou le sauvera. » Un simple ajout. Tout le monde respire.',{conf:12,prest:4},'On ne touche pas aux textes sacrés.',{conf:-10}]]);
S('d_jeu','dial','','','camp','{C} règlent tout par un jeu de dés. Même les guerres. On vous tend le gobelet.',[
  ['Jouer pour l’honneur',{v:'honneur'},'Vous perdez avec élégance. C’est un art, ici.',{conf:5}],
  ['Jouer gros',{or:30,s:['ruse',2],v:'profit'},'Triple étoile. La salle se lève.',{or:90,conf:5},'La salle compatit. En ramassant vos pièces.',{conf:4}],
  ['Demander qui a truqué les dés',{v:'savoir',s:['ruse',2]},'Un silence. Le fautif est dehors avant la nuit. On vous doit beaucoup.',{conf:11},'Personne n’a truqué les dés.',{conf:-11}]]);

/* ---- Chez vous, en plus ---- */
S('m_musee','maison','Le musée','','temple','On propose d’exposer tout ce que vos expéditions ont rapporté. Certains objets bougent encore.',[
  ['Ouvrir à tous',{v:'partage'},'La file fait le tour de la ville.',{joie:9,prest:3}],['Faire payer l’entrée',{v:'profit'},'La file est plus courte, la caisse plus lourde.',{or:55,joie:2}],['Tout étudier à huis clos',{v:'savoir',s:['etude',2]},'L’un des objets était un manuel.',{savoir:1},'L’un des objets était une bombe. Petite.',{joie:-4}]]);
S('m_revenant','maison','L’éclaireur perdu','','portail','Un éclaireur disparu depuis des années franchit la Porte. Il n’a pas vieilli d’un jour.',[
  ['L’accueillir en héros',{v:'honneur'},'Il raconte. Deux adresses, et une chanson triste.',{adr:2,joie:4}],['L’interroger',{v:'ordre',s:['ruse',1]},'Ce n’est pas lui. Mais ce qui a pris sa place veut aider.',{savoir:1},'C’était bien lui. Il ne vous parle plus.',{joie:-6}],['Le laisser rentrer chez lui',{v:'liberte'},'Sa fille est plus âgée que lui, maintenant. Ils se reconnaissent.',{joie:8}]],{porte:1});
S('m_coup','maison','Le complot','','foule','Trois généraux, un banquier et votre propre cuisinier préparent un coup. Le cuisinier vient vous le dire.',[
  ['Les arrêter en public',{v:'ordre'},'L’exemple est clair. Un peu trop.',{prest:5,joie:-5}],['Les inviter à dîner',{v:'ruse',s:['ruse',2]},'Au dessert, chacun a dénoncé les deux autres.',{or:70,prest:6},'Le dîner est froid, l’ambiance aussi.',{joie:-4}],['Leur demander ce qui ne va pas',{v:'paix',s:['charme',2]},'Ils avaient raison sur presque tout.',{joie:10},'Ils prennent cela pour de la faiblesse.',{joie:-7}]]);
S('m_animal','maison','La mascotte','','bete','Une créature rapportée d’expédition a grandi. Elle dort maintenant sur trois maisons.',[
  ['Lui construire un parc',{or:35},'Les enfants viennent de très loin.',{joie:13}],['La ramener chez elle',{v:'liberte'},'Elle vous suit du regard jusqu’à la fermeture de la Porte.',{prest:4,joie:-2}],['La dresser pour la guerre',{v:'force',s:['vie',2]},'Vos ennemis n’ont plus envie de venir.',{prest:6,relique:1},'Elle n’est pas d’accord. Le quartier est à refaire.',{or:-40,joie:-4}]]);

/* ---- Entre les galaxies ---- */
S('g_traversee','sys','Le grand vide','','nebuleuse','Entre deux galaxies, il n’y a rien. Pas une étoile. La Porte met une heure à vous rendre, et cette heure est très longue.',[
  ['Parler, pour couvrir le silence',{v:'partage'},'On se raconte tout. L’équipage n’avait jamais été aussi soudé.',{joie:8}],
  ['Regarder dehors',{v:'savoir',s:['etude',2]},'Dans le noir, une lumière minuscule. Vous notez sa place.',{adr:1,savoir:1},'Le noir regarde aussi.',{joie:-3}],
  ['Dormir',{},'Vous rêvez tous de la même porte.',{frag:1}]]);
const I={ph:2};
S('g_concile','inter','Le Concile','','temple','Les grandes puissances siègent en cercle. On vous laisse un siège, un peu plus bas que les autres.',[
  ['S’y asseoir sans rien dire',{v:'honneur'},'À la fin, quelqu’un fait monter votre siège.',{prest:8}],
  ['Rester debout',{v:'liberte',s:['charme',4]},'Un par un, les autres se lèvent aussi.',{prest:16,tous:4},'Vous avez mal aux jambes, et ils ont mal au protocole.',{tous:-4}],
  ['Apporter votre propre trône',{v:'force',s:['force',14]},'Il est plus grand que le leur. Personne ne commente.',{prest:18,tous:-3},'Il ne passe pas la porte.',{prest:-6}]],I);
S('g_refugies','inter','Une galaxie s’éteint','','camp','Une flotte sans fin sort du vide. Leur galaxie est morte. Ils demandent un coin de ciel.',[
  ['Leur ouvrir vos mondes',{v:'partage'},'Des milliards d’inconnus apprennent à dire merci dans votre langue.',{gens:2e9,prest:16,joie:-4}],
  ['Partager l’accueil avec les autres puissances',{v:'paix',s:['charme',4]},'Le premier accord que toutes les puissances ont signé. Grâce à vous.',{prest:20,tous:6},'Chacun attend que l’autre commence.',{prest:-5,joie:-4}],
  ['Acheter leurs technologies',{or:80,v:'profit'},'Ils vendent, la tête basse, et repartent.',{savoir:2,joie:-6}]],I);
S('g_faille','inter','La faille','','portail','Une Porte s’est ouverte toute seule au milieu de votre capitale. De l’autre côté, une ville identique, plus vieille de mille ans.',[
  ['Traverser',{v:'foi'},'Vos descendants vous accueillent. Ils ont gardé une chambre.',{savoir:2,joie:6,temps:1}],
  ['Envoyer un ambassadeur',{v:'ordre',s:['charme',3]},'Il revient avec un traité signé de votre main.',{prest:14,relique:1},'Il revient très vieux, et ne veut rien dire.',{joie:-6}],
  ['La refermer',{s:['porte',3]},'Un soupir, puis le silence.',{prest:6},'Elle se referme. Pas tout à fait.',{joie:-3}]],I);
S('g_assassin','inter','La main invisible','','tombe','Un assassin sans visage est arrêté dans vos couloirs. Il porte les couleurs d’une puissance amie. Un peu trop visiblement.',[
  ['Le renvoyer avec des fleurs',{v:'ruse',s:['ruse',4]},'Le vrai commanditaire panique, et se trahit.',{prest:14,or:90},'On vous renvoie les fleurs. Coupées.',{tous:-3}],
  ['Révéler l’affaire à tous',{v:'honneur'},'Toute la galaxie retient son souffle, puis vous remercie.',{tous:4,prest:7}],
  ['Lui offrir une place chez vous',{v:'liberte',s:['charme',3]},'Il retire son masque. Il a vingt ans.',{relique:1,joie:3},'Il disparaît dans la nuit, avec l’argenterie.',{or:-60}]],I);
S('g_etoile','inter','L’étoile à vendre','','station','Un être fait de lumière propose de vous vendre une étoile. Il a les papiers.',[
  ['Acheter',{or:150,v:'profit'},'Elle est à vous. Elle chauffe trois mondes et rapporte beaucoup.',{or:260,prest:10}],
  ['Demander à qui il l’a achetée',{v:'savoir',s:['etude',4]},'La chaîne des vendeurs remonte aux Premiers. Quel document !',{savoir:2},'Il se vexe et s’éteint.',{}],
  ['Une étoile n’appartient à personne',{v:'liberte'},'Il réfléchit. « C’est embêtant. J’en ai vendu quatre cents. »',{prest:9,joie:5}]],I);

D.puissances=[
  {t:'republique',n:'Républicains',d:'Une vieille République de cent mondes, fière et bavarde.',h:14,val:['liberte','savoir']},
  {t:'empire',n:'Impériaux',d:'Un Empire sans frontière connue, qui n’a jamais entendu le mot non.',h:-38,val:['force','ordre']},
  {t:'ligue',n:'Marchands-rois',d:'Une Ligue où chaque planète est une action en bourse.',h:0,val:['profit','ruse']},
  {t:'foi',n:'Veilleurs',d:'Une Fédération de temples qui prie pour ne pas être réveillée.',h:-8,val:['foi','honneur']}
];
D.galaxies=[['La Voie natale','#f7ecd4',3],['Le Voile rouge','#ff8662',2],['La Couronne d’ambre','#e9c46a',4],['Le Puits bleu','#8fb7e0',5],['Les Deux Sœurs','#d98bb0',2]];

for(const [k,v] of Object.entries({raid:'foule',secours:'feu',offre:'camp',ultimatum:'foule',vaincu:'foule',crise:'foule',contact:'foule',m_prophete:'foule',m_inventeur:'machine',m_greve:'foule',m_fete:'foule',m_signal:'tour',m_porteseule:'portail',d_temple:'tombe',d_duel:'foule',d_fete:'feu',d_recolte:'village',d_exil:'temple',d_carte:'temple'})) D.scenes[k].vis=v;
