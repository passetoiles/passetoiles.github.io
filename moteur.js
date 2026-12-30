/* MOTEUR : règles du jeu, sans aucun affichage. L'état complet de la partie est l'objet G (sauvegardable). */
let G = null;
const NB = 9, LONG = 5; // symboles différents, longueur d'une adresse
const clamp = (x,a,b)=>Math.max(a,Math.min(b,x));
function hasard(){ let t = G.graine = (G.graine + 0x6D2B79F5)|0; t = Math.imul(t^t>>>15,1|t); t ^= t+Math.imul(t^t>>>7,61|t); return ((t^t>>>14)>>>0)/4294967296; }
const de = n=>Math.floor(hasard()*n), entre=(a,b)=>a+de(b-a+1), tire=l=>l[de(l.length)];
const melange = l=>{ l=[...l]; for(let i=l.length-1;i>0;i--){const j=de(i+1);[l[i],l[j]]=[l[j],l[i]]} return l; };
const maj = s=>s[0].toUpperCase()+s.slice(1);

/* ---- Savoirs ---- */
const etage = (i,b)=>b==='lien'?1+Math.floor(i/7):[0,1,1,2,2,2,2,3,3,4,4][i];
const voie = (i,b)=>b==='lien'?null:[null,'A','B','A','A','B','B','A','B','A','B'][i];
const N = id=>{ const [b,i]=id.split('.'); const l=D.branches[b].l[+i]; return {id,b,i:+i,t:etage(+i,b),v:voie(+i,b),n:l[0],d:l[1],fx:l[2]}; };
const TOUS = Object.keys(D.branches).flatMap(b=>D.branches[b].l.map((_,i)=>b+'.'+i));
const a = id=>G.savoirs.includes(id);
const visible = b=>!D.branches[b].phase||G.phase===2;
const total = ()=>TOUS.filter(id=>visible(N(id).b)).length;
const complete = b=>D.branches[b].l.every((_,i)=>a(b+'.'+i));
/* Tous les savoirs forment une seule toile : on apprend ce qui touche ce que l'on sait déjà. Les racines sont toujours ouvertes. */
const VOISINS=(()=>{ const v={}, lie=(x,y)=>{ (v[x]=v[x]||[]).push(y); (v[y]=v[y]||[]).push(x); };
  for(const b in D.branches) if(b!=='lien'&&b!=='inter') for(const [x,y] of [[0,1],[0,2],[1,3],[1,4],[2,5],[2,6],[3,7],[4,7],[5,8],[6,8],[7,9],[8,10],[9,10]]) lie(b+'.'+x,b+'.'+y);
  const T=D.toile,n=T.length; for(let k=0;k<n;k++){ const s=T[(k+1)%n]; [[2,1],[6,3],[8,7]].forEach(([x,y],a)=>{ lie(T[k]+'.'+x,'lien.'+(a*n+k)); lie('lien.'+(a*n+k),s+'.'+y); }); }
  for(let k=0;k<11;k++){ lie('inter.'+k,'inter.'+(k+1)%11); const q=Math.floor(k*n/11); lie('inter.'+k,T[q]+'.'+(k%2?10:9)); }
  return v; })();
const racine = id=>/\.0$/.test(id)&&!id.startsWith('lien');
function etatSavoir(id){ // 'su' | 'loin' | 'libre'. Rien ne se ferme jamais.
  if(a(id)) return 'su'; if(!visible(N(id).b)) return 'loin'; return racine(id)||VOISINS[id].some(a)?'libre':'loin';
}
function chemin(id){ // le plus court trajet jusqu'à un savoir, dans l'ordre d'étude
  if(a(id)||!visible(N(id).b)) return []; const d={[id]:null}, f=[id];
  while(f.length){ const x=f.shift(); if(etatSavoir(x)==='libre'){ const c=[]; let y=x; while(y){ c.push(y); y=d[y]; } return c; } for(const y of VOISINS[x]) if(!(y in d)&&!a(y)&&visible(N(y).b)){ d[y]=x; f.push(y); } }
  return [];
}
function suivreCible(){ if(!G.cible) return; if(a(G.cible)){ note('But atteint : '+N(G.cible).n+'.'); G.cible=null; return; } const n=chemin(G.cible).find(x=>!G.projets.some(p=>p.id===x)); if(n&&etatSavoir(n)==='libre'&&etudier(n)) note('Étude lancée vers votre but : '+N(n).n+'.'); }
const libres = ()=>TOUS.filter(id=>etatSavoir(id)==='libre');
const nbEtudes = ()=>1+(G.savoirs.length>=24)+(G.savoirs.length>=48)+(G.savoirs.length>=72);
function coutSavoir(id){ const n=N(id); let d=1+n.t-Math.floor(stat('etude')/3); if(G.affinite===n.b)d--; if(G.tabou===n.b)d+=2; return {or:Math.round((14+n.t*30)*poids('etude')*(n.b==='inter'?2:1)), dur:Math.max(1,d)}; }
function apprendre(id, debut){
  if(a(id)) return; G.savoirs.push(id); const n=N(id);
  if(debut) return;
  if(n.fx.prest) prestige(n.fx.prest);
  if(id==='porte.0' && !G.porte){ G.porte=true; if(G.gal===0) G.mondes[0].porte=true; note('Vous avez votre propre Porte.'); if(!G.mondes.some(m=>m.adrOk&&!m.vu)) indice(1); }
  if(id==='porte.10') G.mondes.forEach(m=>{ if(m.porte) m.adrOk=true; });
  if(id==='arme.10') connus().forEach(c=>bouge(c,-15));
  if(id==='parole.5') connus().forEach(c=>c.su=2);
  if(id==='inter.3') connus().forEach(c=>comprendre(c));
  if(complete(n.b)){ note('Branche entièrement maîtrisée : '+D.branches[n.b].n+'. Vous voilà « '+D.maitrises[n.b][0]+' ».'); prestige(20); }
  const p=G.projets.find(x=>x.id===id); if(p){ G.projets=G.projets.filter(x=>x!==p); G.or+=p.or||0; }
}
function etudier(id){ if(G.projets.filter(p=>!p.don).length>=nbEtudes()||G.projets.some(p=>p.id===id)||etatSavoir(id)!=='libre')return false; const k=coutSavoir(id); if(G.or<k.or)return false; G.or-=k.or; G.projets.push({id,reste:k.dur,dur:k.dur,or:k.or}); return true; }

/* ---- Talents et niveaux ---- */
/* Ce que la difficulté de départ change pendant toute la partie, de très facile à très difficile */
const PESE={etude:[.85,.95,1,1.25,1.5],revenu:[1.2,1.1,1,.8,.65],confiance:[1.15,1.05,1,.8,.65],accord:[-4,-2,0,4,8],jauge:[4,2,0,-6,-11],force:[-1,0,0,2,4],peur:[.5,.8,1,1.5,2.2],bien:[1.1,1,.9,.65,.45]};
const poids = k=>PESE[k][G.diff==null?2:G.diff];
function stat(k){
  let s = {charme:1}[k]||0;
  const add=o=>{ if(o&&o[k]) s+=o[k]; };
  add(D.ages[G.age].st); add(D.caracteres[G.caractere].st); if(G.gouv>=0) add(D.gouvernements[G.gouv].st); add(D.portes[G.etatPorte].st); add(D.heritages[G.heritage].st);
  if(G.qual!=null) add(D.qualites[G.qual][2]); if(G.def!=null) add(D.defauts[G.def][2]);
  for(const v of G.doct) add(D.doctrines[v][2]); for(const p of G.postes) add(p.fx); for(const v of G.vestiges) add(D.vestiges[v][2]);
  s+=niveau(k)*(k==='gain'?3:1)+pointsJauge(k);
  for(const id of G.savoirs) add(D.branches[id.split('.')[0]].l[+id.split('.')[1]][2]);
  for(const i of G.reliques) add(D.reliques[i][1]);
  for(const b in D.maitrises) if(G.savoirs.length>10&&complete(b)) add(D.maitrises[b][1]);
  return s;
}
const aQuai = ()=>G.flotte.filter(n=>n.et==='port');
const forceNefs = l=>l.reduce((s,n)=>s+D.nefs[n.t].f*(n.coque+1)/4,0);
const maForce = ()=>Math.round((1+stat('force')+Math.min(3,Math.log10(G.pop)/3)+forceNefs(aQuai())*.45)*10)/10;
const SEUILS=[4,10,18,28,40,55], niveau = k=>SEUILS.filter(x=>(G.apt[k]||0)>=x).length;
const jauge = k=>k==='joie'?G.joie:G[k], cran = v=>v>=82?2:v>=65?1:v<=18?-2:v<=35?-1:0;
const pointsJauge = k=>({vie:()=>cran(G.san),fouille:()=>Math.min(0,cran(G.san)),charme:()=>cran(G.joie),garde:()=>cran(G.ord),force:()=>cran(G.ard)}[k]||(()=>0))();
const talent = k=>k==='force'?maForce():stat(k);
const rang = ()=>{ let r=0; D.rangs.forEach((x,i)=>{ if(G.prest>=x[1]) r=i; }); return r; };
const actionsMax = ()=>Math.max(2,3+stat('act')+(rang()>=3?1:0));
const essaisMax = ()=>Math.max(2,4+stat('porte'));
const portee = ()=>stat('nef')*40;
const prestige = n=>{ const r=rang(); G.prest=Math.max(0,G.prest+n); const r2=rang(); if(r2>r) note('Nouveau rang dans la galaxie : '+D.rangs[r2][0]+'.'); };
const note = t=>{ G.news.push(t); G.journal.unshift({c:G.cycle,t}); if(G.journal.length>60) G.journal.pop(); };

/* ---- Peuples ---- */
const connus = ()=>G.civs.filter(c=>c.vu);
const vivants = ()=>G.civs.filter(c=>c.maitre==null);
const lies = ()=>vivants().filter(c=>['commerce','alliance','vassal','federe'].includes(c.lien));
const rel = (x,y)=>G.rel[Math.min(x.i,y.i)+'-'+Math.max(x.i,y.i)]||0;
const setRel = (x,y,v)=>{ G.rel[Math.min(x.i,y.i)+'-'+Math.max(x.i,y.i)]=clamp(Math.round(v),-100,100); };
const attitude = c=>c.lien==='guerre'?'En guerre':c.conf<-50?'Ennemis':c.conf<-15?'Hostiles':c.conf<20?'Réticents':c.conf<50?'Cordiaux':c.conf<75?'Amis':'Frères';
const temperament = c=>c.humeur<-20?'agressif':c.humeur<8?'réticent':'amical';
const plafond = c=>(c.p?[20,45,72,100]:[32,64,100])[Math.min(c.faits||0,c.p?3:2)]; // sans promesse tenue, l'amitié s'arrête là
const bouge = (c,d)=>{ c.conf = d>0?Math.max(c.conf,Math.min(plafond(c),c.conf+Math.round(d))):Math.max(-100,c.conf+Math.round(d)); };
function confiance(c,d,echo=true){
  if(!d) return 0;
  if(d>0) d*= poids('confiance')*(1+stat('charme')*.04)*(c.humeur<-20?.75:c.humeur>8?1.15:1);
  const av=c.conf; bouge(c,d); d=c.conf-av;
  if(echo) for(const o of connus()) if(o!==c && o.maitre==null) bouge(o,d*rel(c,o)/100*.3);
  return d;
}
function affirmer(v,c){ // une décision affirme une valeur : ceux qui la partagent vous estiment, les autres non
  if(!v) return; const opp=D.valeurs[v][1]; G.actes[v]=(G.actes[v]||0)+1;
  for(const o of connus()){ const s=o.val.includes(v)?1:o.val.includes(opp)?-1:0; if(!s) continue;
    if(o===c){ confiance(o,s>0?10:-9); G.effets.push(s>0?`Ce geste plaît aux ${o.n} : ils y retrouvent leurs valeurs.`:`Les ${o.n} n’aiment pas ce geste : ce n’est pas leur façon de voir.`); if(o.su<2) o.su++; }
    else bouge(o,s*2);
  }
}

/* ---- Création de la partie ---- */
function nouvelle(graine){
  G={v:1,m:2,graine:graine|0,cycle:1,journal:[],news:[],effets:[],file:[],res:null,vus:[],actes:{},savoirs:[],projet:null,rel:{},prest:0,crises:0,fin:null,visites:0,parle:[]};
  G.nom=nom(); G.espece=de(D.especes.length); G.teinte=tire(D.teintes);
  G.age=tire(['debut','essor','apogee','declin']); G.caractere=de(D.caracteres.length); G.heritage=de(D.heritages.length);
  G.etatPorte=(()=>{ const s=D.portes.flatMap((p,i)=>Array(p.p).fill(i)); return tire(s); })(); G.porte=D.portes[G.etatPorte].id!=='absente';
  G.richesse= G.age==='apogee'?entre(2,4):de(5); G.or=D.richesses[G.richesse].or; const h=de(5); G.joie=D.humeurs[h].v+entre(-4,4);
  const p=hasard(); // population : d'un seul individu à des milliards
  G.pop = p<.1?1 : p<.22?entre(12,400) : p<.4?entre(800,60000) : p<.75?entre(1,90)*1e6 : entre(1,14)*1e9;
  if(G.age==='apogee'&&G.pop<1e5) G.pop=entre(1,90)*1e6;
  G.popDepart=G.pop; G.gouv=G.pop===1?-1:de(D.gouvernements.length);
  const bs=melange(Object.keys(D.branches).filter(b=>!D.branches[b].phase&&b!=='lien')); G.affinite=bs[0]; G.tabou=bs[1];
  G.phase=1; G.gal=0; G.gals=[{k:0}]; G.reliques=[]; G.equip=[]; G.compte={}; G.projets=[]; G.exp=null; G.nego=null; G.lang=null; G.gagne=null; versTrois(G);
  peupler({n:56,nc:entre(9,12)}); const ag=G.civs.filter(c=>c.humeur<-20);
  G.qual=de(D.qualites.length); do G.def=de(D.defauts.length); while(D.contraires.some(([q,d])=>q===G.qual&&d===G.def));
  if(G.age==='debut'){ G.richesse=Math.min(G.richesse,2); G.or=D.richesses[G.richesse].or; } if(G.age==='declin'){ G.joie=Math.min(G.joie,46); G.san=38; G.ord=36; G.ard=42; } if(G.age==='apogee'){ G.san=60; G.ord=60; }
  for(const o of [D.qualites[G.qual][3],D.defauts[G.def][3]]) for(const k in o) G[k]=clamp(G[k]+o[k],15,85);
  G.origine={n:G.mondes[0].n,b:G.mondes[0].b,g:G.mondes[0].g};
  // savoirs de départ : le passé a déjà fait des choix pour vous
  let k={debut:de(2),essor:entre(3,5),apogee:entre(9,12),declin:entre(8,11)}[G.age];
  while(k-->0){ const l=libres().filter(id=>N(id).t<4&&(G.porte||id!=='porte.0')&&N(id).b!==G.tabou); if(!l.length) break; const aff=l.filter(id=>N(id).b===G.affinite); apprendre(aff.length&&hasard()<.35?tire(aff):tire(l),true); }
  G.prest={debut:0,essor:6,apogee:28,declin:14}[G.age];
  // héritage
  const H=D.heritages[G.heritage].id, connaitre=(c,conf)=>{ c.vu=true; c.conf=conf; c.su=1; const m=G.mondes[c.m]; m.adrOk=m.porte; m.porte||(m.repere=true); return c; };
  const doux=G.civs.filter(c=>c.humeur>-20), dur=ag.length?ag:G.civs;
  if(H==='legende'){ G.prest+=15; connaitre(tire(doux),25); } if(H==='proteges') G.lieA=connaitre(tire(doux),48).i;
  if(H==='ennemi') G.lieA=connaitre(tire(dur),-55).i; if(H==='dette'){ G.or+=70; G.lieA=connaitre(tire(G.civs),-22).i; }
  if(H==='gardiens') indice(3);
  if(G.porte){ indice(1); indice(1,true); }
  if(G.lieA!=null) G.lieNom=G.civs[G.lieA].n;
  G.civs.forEach(c=>{ if(c.vu){ c.mots=[0,1,2,3]; } });
  premiereFlotte(); const df=difficulte(); G.diff=df.n; G.civs.forEach(c=>c.force=Math.max(1,c.force+poids('force'))); G.atouts=df.plus; G.poids=df.moins;
  G.act=actionsMax(); G.essais=essaisMax(); G.news=[]; G.journal=[]; G.effets=[];
  return G;
}
function nom(){ let n; const pris=x=>x===G.nom||(G.civs||[]).some(c=>c.n===x); do n=tire(D.syl[0])+tire(D.syl[1])+tire(D.syl[2]); while(pris(n)); return n; }
const particule = n=>/^[AEIOUYÉÈ]/.test(n)?'d’'+n:'de '+n;
function ajouterMondes(n,bras=3){ // place n mondes de plus dans la galaxie courante, sans toucher aux autres
  const adrs=new Set(G.mondes.map(m=>m.adr.join())), noms=new Set(G.mondes.map(m=>m.n));
  while(n-->0){ const i=G.mondes.length;
    let x,y,k=0,ec=20; do{ const r=24+146*Math.sqrt(hasard()), an=(i%bras)*(6.283/bras)+r/52+(hasard()-.5)*1.3; x=180+Math.cos(an)*r*.98; y=190+Math.sin(an)*r*1.02; if(++k%40===0) ec-=2; }while(ec>8&&G.mondes.some(m=>Math.hypot(m.x-x,m.y-y)<ec));
    let adr; do adr=Array.from({length:LONG},()=>de(NB)); while(adrs.has(adr.join())); adrs.add(adr.join());
    let nm; do nm=tire(D.mondes[0])+tire(D.mondes[1])+tire(D.mondes[2]); while(noms.has(nm)); noms.add(nm);
    const esp=i>0&&hasard()<.14; G.mondes.push({i,n:nm,x:Math.round(x),y:Math.round(y),b:esp?'espace':tire(Object.keys(D.biomes).filter(b=>b!=='espace')),...(esp?{esp:tire(D.espaces)}:{}),tr:hasard()<.72?tire(D.traits)[0]:null,adr,porte:esp||hasard()<.82,adrOk:false,frag:null,vu:false,reste:2,lieux:null,civ:null,g:de(1e6)}); }
}
function lexique(){ const l=new Set(); while(l.size<D.concepts.length) l.add(tire(D.son[0])+tire(D.son[1])); return [...l]; }
const complementCiv = c=>Object.assign(c,{faits:c.faits||0,mots:c.mots||[],lex:c.lex||lexique(),q:c.q||null});
function peupler(o){ // crée les mondes et les peuples de la galaxie courante
  G.mondes=[]; G.civs=[]; G.rel={}; ajouterMondes(o.n,o.bras); const niv=o.niv||0;
  const m0=G.mondes[0]; m0.vu=true; m0.adrOk=true; m0.porte=G.porte; m0.chez=true; m0.n=m0.n.replace(/ (II|III|Prime|Majeure)$/,''); G.chez=0;
  const places=melange(G.mondes.slice(1).filter(m=>m.b!=='espace')).slice(0,o.nc), tt=melange(D.teintes), hu=melange([-40,-35,-28,-10,-5,0,0,15,20,25,-12,10]), br=Object.keys(D.branches).filter(b=>visible(b)&&b!=='lien');
  places.forEach((m,i)=>{ const ax=melange([['paix','force'],['savoir','foi'],['honneur','ruse'],['liberte','ordre'],['partage','profit']]), tech=niv?entre(3,5):de(6), P=o.puis&&i===0?o.puis:null;
    let val=P?[...P.val]:[tire(ax[0]),tire(ax[1])]; const h=P?P.h:hu[i%hu.length]; if(!P&&h<-20&&val.includes('paix')) val=val.map(v=>v==='paix'?'force':v); if(!P&&h>8&&val.includes('force')) val=val.map(v=>v==='force'?'paix':v);
    const n0=nom(); const c=complementCiv({i,n:P?P.n+' '+particule(n0):n0,e:de(D.especes.length),k:tt[i%tt.length],m:m.i,tech:P?5:tech,force:Math.round(1+tech*1.2+hasard()*3+(h<-20?2:0)+niv*3),humeur:h,val,su:0,conf:clamp(Math.round(h*.6)+entre(-8,8),-60,30),vu:false,lien:null,maitre:null,dons:0,specialite:P?'inter':tire(br),aide:0});
    if(P){ c.p={t:P.t,d:P.d}; c.force=18+niv*6; c.conf=clamp(Math.round(h*.5),-30,5); }
    if(!niv&&D.heritages[G.heritage].id==='redoutes') c.conf-=12; if(!niv&&G.age==='apogee'&&h<-20) c.conf-=10; if(!niv&&G.age==='debut') c.conf-=8; m.civ=i; m.porte=m.porte||tech>1; G.civs.push(c); });
  const ag=G.civs.filter(c=>c.humeur<-20&&!c.p); if(!niv&&ag.length&&hasard()<.8){ const e=tire(ag); e.force+=4; e.hegemon=true; }
  for(const x of G.civs) for(const y of G.civs) if(x.i<y.i){ let r=entre(-45,45); for(const v of x.val){ if(y.val.includes(v)) r+=30; if(y.val.includes(D.valeurs[v][1])) r-=35; } if(x.humeur<-20||y.humeur<-20) r-=15; if(x.p&&y.i<=2+niv%2) { r=75; y.sous=x.i; } setRel(x,y,r); }
  donnerSagas();
}

/* ---- Anciennes sauvegardes : on complète sans rien effacer ---- */
function versTrois(g){ // jauges, flotte, mondes à plusieurs visites
  g.m=3; for(const k of ['san','ord','ard']) if(g[k]==null) g[k]=50;
  Object.assign(g,{apt:{},ext:{},plus:[],doct:[],propose:[],postes:[],vestiges:[],flotte:[],missions:[],zones:{},chantier:[],cible:null,nid:1,races:0,diff:2});
}
function migrer(g){
  if(!g.m) versDeux(g); if(g.m===2){ const avant=G; G=g; versTrois(g); premiereFlotte();
    for(const m of g.mondes) if(!m.chez){ if(m.vu&&m.reste<=0&&!(g.exp&&g.exp.m===m.i)){ m.cer=1; m.pret=g.cycle+2+de(12); m.lieux=[]; } else if(!m.vu){ m.reste=2; m.lieux=null; } }
    donnerSagas(); if(!g.exp&&!g.file.length) g.act=Math.max(g.act,1); G=avant; }
  return g;
}
function versDeux(g){
  const avant=G; G=g; versTrois(g); g.m=2;
  g.projets=g.projet?[{...g.projet,or:0}]:[]; delete g.projet;
  Object.assign(g,{phase:1,gal:0,gals:[{k:0}],reliques:[],equip:[],compte:{},exp:null,nego:null,lang:null,gagne:null});
  if(['republique','empire','transcendance'].includes(g.fin)&&g.libre){ g.gagne=g.fin; g.fin=null; } g.libre=false;
  if(g.lieA!=null) g.lieNom=g.civs[g.lieA].n; g.origine={n:g.mondes[0].n,b:g.mondes[0].b,g:g.mondes[0].g};
  for(const m of g.mondes){ m.tr=hasard()<.72?tire(D.traits)[0]:null; m.lieux=null; if(!m.chez) m.reste=m.vu?m.reste:2; }
  ajouterMondes(56-g.mondes.length);
  if(a('porte.10')) g.mondes.forEach(m=>{ if(m.porte) m.adrOk=true; });
  for(const c of g.civs){ c.faits=['alliance','federe','vassal'].includes(c.lien)||c.conf>64?2:c.conf>32?1:0; c.mots=c.vu?[0,1,2,3,4,5]:[]; complementCiv(c); }
  g.act=Math.max(g.act,0); G=avant;
}


/* ---- Adresses ---- */
function indice(n,frag){ // révèle n adresses, complètes ou incomplètes ; privilégie les mondes proches
  let r=[]; const o=G.mondes[G.chez];
  while(n-->0){
    const l=G.mondes.filter(m=>m.porte&&!m.adrOk&&!m.vu&&(!frag||!m.frag)).sort((x,y)=>Math.hypot(x.x-o.x,x.y-o.y)-Math.hypot(y.x-o.x,y.y-o.y)).slice(0,9);
    if(!l.length){ G.or+=20; G.effets.push('Rien de nouveau dans ces cartes. Vous les vendez : +20 or.'); break; }
    const m=tire(l);
    if(frag&&!m.frag){ m.frag=Array(LONG).fill(true); const t=melange([0,1,2,3,4]); m.frag[t[0]]=false; if(hasard()<.6) m.frag[t[1]]=false; r.push('Adresse incomplète : un monde noté « '+m.n+' ».'); }
    else { m.adrOk=true; r.push('Nouvelle adresse : '+m.n+'.'); }
  }
  G.effets.push(...r); return r;
}
/* Composer une adresse. Rend {etat:'ouvert'|'accroche'|'rate', monde, lit:[...], mal:[...]} */
function composer(sym,cible){
  if(!G.porte||G.essais<=0) return null;
  const connu=G.mondes.find(m=>m.porte&&!m.chez&&m.adrOk&&m.adr.join()===sym.join()); if(connu) return {etat:'ouvert',monde:connu.i,lit:sym.map(()=>true),mal:[]};
  G.essais--;
  const inc=G.mondes.filter(m=>m.porte&&!m.adrOk&&!m.chez); const sc=m=>m.adr.filter((s,i)=>s===sym[i]).length;
  const exact=inc.find(m=>sc(m)===LONG); if(exact){ exact.adrOk=true; G.essais++; note('Adresse trouvée à la Porte : '+exact.n+'.'); return {etat:'ouvert',monde:exact.i,lit:sym.map(()=>true),mal:[],neuf:true}; }
  if(!inc.length) return {etat:'rate',lit:sym.map(()=>false),mal:[]};
  if(hasard()<(a('porte.6')?.3:.07)){ const m=tire(inc); m.adrOk=true; note('La Porte a accroché un monde au hasard : '+m.n+'.'); return {etat:'accroche',monde:m.i,lit:m.adr.map((s,i)=>s===sym[i]),mal:[],neuf:true}; }
  const m = cible!=null&&inc.find(x=>x.i===cible) || inc.reduce((b,x)=>sc(x)>sc(b)?x:b);
  const lit=m.adr.map((s,i)=>s===sym[i]); const mal=a('porte.5')?sym.map((s,i)=>!lit[i]&&m.adr.some((t,j)=>t===s&&!lit[j])):[];
  return {etat:'rate',lit,mal};
}

/* ---- Voyages ---- */
const bases = ()=>[G.mondes[G.chez],...vivants().filter(c=>['alliance','vassal','federe'].includes(c.lien)).map(c=>G.mondes[c.m])];
const enPortee = m=>{ if(m.chez) return true; const p=portee(); if(!p) return false; const o=G.mondes[G.chez]; const proches=G.mondes.filter(x=>!x.chez).sort((x,y)=>Math.hypot(x.x-o.x,x.y-o.y)-Math.hypot(y.x-o.x,y.y-o.y)).slice(0,3); return proches.includes(m)||bases().some(b=>Math.hypot(b.x-m.x,b.y-m.y)<=p); };
const parPorte = m=>G.porte&&m.adrOk&&(m.porte||(m.vu&&a('porte.8')));
const enNavire = m=>!!m.route&&aQuai().length>0; // un monde sans Porte découvert par la flotte
const accessible = m=>!m.chez&&(parPorte(m)||enNavire(m)||enPortee(m));
const coutVoyage = m=>m.vu&&a('porte.7')?0:1;
/* Ce que ce monde exige des vôtres, selon le climat où ils sont nés */
function besoins(m){
  const [t,k]=D.climat[m.b], [t0,k0]=D.climat[G.origine.b]||[0], L=[]; if(t-t0>=2) L.push('chaud'); if(t0-t>=2) L.push('froid'); if(k&&k!==k0) L.push(k);
  return L.map(k=>({k,ok:equipe(k),dur:!!D.equip[k].dur}));
}
const equipe = k=>G.equip.includes(k)||D.equip[k].sv.some(a)||D.equip[k].esp.includes(D.especes[G.espece].id);
const prixEquip = k=>D.equip[k].or;
function acheter(k){ if(G.equip.includes(k)||G.or<prixEquip(k)) return false; G.or-=prixEquip(k); G.equip.push(k); if(G.exp) G.exp.auto=autonomie(G.mondes[G.exp.m]); return true; }
const autonomie = m=>Math.max(1,2+(stat('fouille')>=6?1:0)-(G.age==='debut'?1:0)-besoins(m).filter(b=>!b.ok&&!b.dur).length);
const bloque = m=>besoins(m).some(b=>!b.ok&&b.dur);
function voyager(i){
  const m=G.mondes[i]; if(G.exp||G.file.length||!accessible(m)||G.act<coutVoyage(m)||(m.vu&&m.reste<=0&&!appels(m))) return false;
  G.act-=coutVoyage(m); const premier=!m.vu; m.vu=true; if(m.porte) m.adrOk=true; G.effets=[];
  if(premier){ G.visites++; prestige(2); }
  if(!m.lieux) ouvrirCercle(m); m.reste=m.lieux.length; m.neuf=false;
  const c=m.civ!=null?G.civs[m.civ]:null;
  if((premier&&hasard()<.35+stat('fouille')*.08)||a('porte.3')) indice(1,hasard()<.55);
  G.exp={m:i,auto:autonomie(m),et:'arrivee',pris:G.effets.slice(),n:0}; G.effets=[];
  if(c&&!c.vu) rencontrer(c);
  return true;
}
function choisirLieux(m,n){ // les scènes les moins vues d'abord, et toujours en accord avec le monde
  const p=melange(Object.keys(D.scenes).filter(k=>{ const s=D.scenes[k]; return s.l==='monde'&&(s.b?s.b.includes(m.b):m.b!=='espace'); })).sort((x,y)=>(G.compte[x]||0)-(G.compte[y]||0)).slice(0,n);
  p.forEach(k=>G.compte[k]=(G.compte[k]||0)+1); return p;
}
const quetesIci = m=>G.civs.filter(c=>c.maitre==null&&c.q&&c.q.lieux&&c.q.lieux.includes(m.i));
const secoursIci = m=>G.missions.filter(x=>x.et==='bloque'&&x.m===m.i);
const appels = m=>quetesIci(m).length+secoursIci(m).length;
/* Un monde se découvre en plusieurs visites : trois cercles, et parfois un récit qui se souvient de vous */
const cercles = m=>m.b==='espace'?2:3;
function donnerSagas(){ const n={}; for(const m of melange(G.mondes)) if(!m.chez&&m.civ==null&&!m.saga&&!m.vu&&m.b!=='espace'&&hasard()<.6){ const l=melange(D.sagas.filter(x=>x.b.includes(m.b))).sort((x,y)=>(n[x.id]||0)-(n[y.id]||0))[0]; if(l&&(n[l.id]||0)<3){ n[l.id]=(n[l.id]||0)+1; m.saga={id:l.id,n:0,k:0}; } } }
function ouvrirCercle(m){ m.cer=m.cer||0; m.pret=null; m.lieux=choisirLieux(m,m.saga?1:2); if(m.saga&&m.saga.n<3) m.lieux.unshift('sg_'+m.saga.id+m.saga.n); m.reste=m.lieux.length; }
function finCercle(m){ m.cer=(m.cer||0)+1; if(m.cer<cercles(m)||m.saga&&m.saga.n<2) m.pret=G.cycle+3+de(3)-(m.camp==='savants'?1:0); else if(!m.connu){ m.connu=true; prestige(4); G.exp&&G.exp.pris.push(`${m.n} n’a plus de secret pour vous : +4 prestige. Le monde, lui, continue de changer.`); } }
function nouvellesDuMonde(){ // des nouvelles des mondes déjà visités
  for(const m of G.mondes) if(m.pret&&G.cycle>=m.pret){ ouvrirCercle(m); m.neuf=true; note(`Du nouveau sur ${m.n} : ${m.saga&&m.lieux[0].startsWith('sg_')?minus(D.scenes[m.lieux[0]].li):tire(D.nouvelles)}.`); }
  if(hasard()<.07){ const l=G.mondes.filter(m=>m.connu&&m.reste<=0); if(l.length){ const m=tire(l); m.lieux=choisirLieux(m,1); m.reste=m.lieux.length; m.neuf=true; note(`Quelque chose a changé sur ${m.n}. Il faudrait y retourner.`); } }
}
const minus = s=>s[0].toLowerCase()+s.slice(1);
const peutCamper = m=>!m.camp&&m.civ==null&&!m.chez&&m.b!=='espace';
function camper(k){ const m=G.mondes[G.exp.m]; if(!peutCamper(m)||!D.camps[k]) return; m.camp=k; for(const [j,v] of Object.entries(D.camps[k].p)) bougeJauge(j,v); if(k==='savants'&&m.pret) m.pret=Math.max(G.cycle+1,m.pret-1); }
function lieuxVisibles(){ const m=G.mondes[G.exp.m]; return [...secoursIci(m).map(x=>({f:x.id,id:'v_secours',t:D.scenes.v_secours.li,d:'Équipage de '+nomMission(x)})),...quetesIci(m).map(c=>({q:c.i,id:c.q.sc,t:'Votre promesse aux '+c.n,d:c.q.t==='sauver'?'Des signaux de détresse':'Une trace, enfin'})),...m.lieux.slice(0,3).map(id=>({id,sg:id.startsWith('sg_'),t:D.scenes[id].li||D.scenes[id].t}))]; }
function explorer(k){
  const e=G.exp; if(!e||G.file.length||e.auto<=0) return; const m=G.mondes[e.m]; if(bloque(m)) return; const l=lieuxVisibles()[k]; if(!l) return;
  e.auto--; e.n++; e.et='choix'; e.impr=false; G.effets=[];
  for(const b of besoins(m)) if(!b.ok){ G.effets.push(D.equip[b.k].mord); humeurPeuple(-2); if(G.pop>1) pertes(.01); }
  e.mal=G.effets; G.effets=[];
  if(l.f!=null) scene(l.id,{m:m.i,c:null,f:l.f}); else if(l.q!=null) scene(l.id,{m:m.i,c:null,q:l.q}); else { m.lieux=m.lieux.filter(x=>x!==l.id); m.reste=m.lieux.length; scene(l.id,{m:m.i,c:m.civ,...(l.sg?{sg:1,k:m.saga.k}:{})}); if(!m.lieux.length) finCercle(m); }
}
function finScene(){ // après chaque lieu : parfois un imprévu, sinon on choisit la suite
  const e=G.exp; if(!e||G.file.length) return; if(e.rentrer){ e.auto=0; }
  if(e.n&&!e.impr&&!e.rentrer&&hasard()<.24){ e.impr=true; const m=G.mondes[e.m], cv=vivants().filter(c=>c.vu&&c.lien!=='guerre'&&c.i!==m.civ);
    const p=Object.keys(D.scenes).filter(k=>{ const s=D.scenes[k]; return s.l==='imprevu'&&(!s.gate||m.porte)&&(!s.civ||cv.length)&&(m.b!=='espace'||['i_rivaux','i_double','i_fermee'].includes(k)); }).sort((x,y)=>(G.compte[x]||0)-(G.compte[y]||0)+(hasard()-.5));
    const k=p[0]; G.compte[k]=(G.compte[k]||0)+1; scene(k,{m:e.m,c:D.scenes[k].civ?tire(cv).i:null}); }
}
const rentrer = ()=>{ G.exp=null; };

/* ---- Première rencontre, observation, langue ---- */
function comprendre(c){ let n=(a('parole.0')?1:0)+(a('memoire.7')?3:0)+(a('memoire.8')?3:0); if(a('inter.3')) n=99; const l=melange(D.concepts.map((_,i)=>i).filter(i=>!c.mots.includes(i))).slice(0,Math.max(0,n-(n===99?0:c.mots.length))); c.mots.push(...l); }
function rencontrer(c){
  c.vu=true; if(a('parole.5')) c.su=2; comprendre(c); const t=c.humeur<-20?-1:c.humeur<8?0:1;
  const p=melange(Object.keys(D.scenes).filter(k=>D.scenes[k].l==='accueil'&&D.scenes[k].h.includes(t))).sort((x,y)=>(G.compte[x]||0)-(G.compte[y]||0)); G.compte[p[0]]=(G.compte[p[0]]||0)+1;
  G.obs={c:c.i,n:2+(stat('etude')>=3)+(a('memoire.4')?1:0),l:[],f:[]}; scene(p[0],{m:c.m,c:c.i}); prestige(3); if(c.mots.length<D.concepts.length) ouvrirLangue(c);
}
function observer(k){
  const o=G.obs; if(!o||o.n<=0||o.f.includes(k)) return; const c=G.civs[o.c]; o.n--; o.f.push(k);
  if(k==='parole'){ const i=D.concepts.findIndex((_,i)=>!c.mots.includes(i)); if(i>=0){ c.mots.push(i); o.l.push(`Un mot revient sans cesse : « ${c.lex[i]} ». Il veut dire « ${D.concepts[i][1]} ».`); } else o.l.push('Vous comprenez déjà tout ce qu’ils disent.'); }
  if(k==='armes'){ c.vuForce=true; o.l.push(`${D.techs[c.tech]}. Leur force : ${c.force}, contre ${maForce()} pour vous.`); }
  if(k==='visages') o.l.push({agressif:'Mâchoires serrées, mains sur les armes : ils cherchent une raison de se battre.','réticent':'Ils se tiennent à distance et attendent de voir.',amical:'Des sourires, à moitié cachés : ils espèrent que vous serez à la hauteur.'}[temperament(c)]);
  if(k==='symboles'){ c.su=Math.max(c.su,1); o.l.push(`Sur les murs, partout, la même idée : ${D.valeurs[c.val[0]][0].toLowerCase()}.`); }
}
function ouvrirLangue(c){ G.lang={c:c.i,tour:0,n:3,juste:0}; tourLangue(); }
function tourLangue(){
  const L=G.lang,c=G.civs[L.c], inc=D.concepts.map((_,i)=>i).filter(i=>!c.mots.includes(i)); if(L.tour>=L.n||!inc.length){ G.lang=null; return; }
  L.tour++; let p=inc.filter(i=>i!==L.k); if(!p.length) p=inc; L.k=tire(p); L.g=de(2); L.res=null; const au=melange(D.concepts.map((_,i)=>i).filter(i=>i!==L.k));
  const ph=[au[0],au[1]]; ph.splice(de(3),0,L.k); L.ph=ph; const faux=au.filter(i=>!c.mots.includes(i)); L.op=melange([L.k,...(faux.length>=2?faux:au).slice(0,a('parole.0')?2:3)]);
}
function repondre(i){ const L=G.lang; if(!L||L.res) return; const c=G.civs[L.c], j=L.op[i]===L.k; if(j){ c.mots.push(L.k); L.juste++; bouge(c,2); } else bouge(c,-2); L.res={j,op:L.op[i]}; }

/* ---- Négociation : cinq échanges pour convaincre ---- */
const BUT={commerce:62,alliance:78,federer:90,paix:74};
function ouvrirNego(c,ty){ const base=ty==='paix'?30+5*(maForce()+soutien(c)-c.force):18+c.conf*.35; G.nego={c:c.i,ty,int:Math.round(clamp(base+c.mots.length*1.2+Math.min(12,stat('charme')),5,BUT[ty]-20)),but:Math.min(96,BUT[ty]+(c.p?6:0)+poids('accord')),pat:4,u:{},vus:[],dit:null}; objection(); }
function objection(){ const g=G.nego; const l=D.objections.map((_,i)=>i).filter(i=>!g.vus.includes(i)); g.o=tire(l); g.vus.push(g.o); }
const prixConcession = ()=>20+G.civs[G.nego.c].tech*6;
function tactique(id){
  const g=G.nego; if(!g||g.fin) return; const c=G.civs[g.c], o=D.objections[g.o], T=D.tactiques[id]; if(id==='concession'){ if(G.or<prixConcession()) return; G.or-=prixConcession(); }
  let d=o[1].includes(id)?14+Math.min(6,stat('charme')/2):o[2].includes(id)?-11:4; if(T.aime.some(v=>c.val.includes(v))) d+=6; if(T.aime.some(v=>c.val.includes(D.valeurs[v][1]))) d-=4; d-=8*(g.u[id]||0); g.u[id]=(g.u[id]||0)+1;
  d=Math.round(d); g.int=clamp(g.int+d,0,100); g.pat--; g.dit=d>=12?'Ils se redressent. Vous avez touché juste.':d>=3?'Ils hochent la tête, sans plus.':d>=0?'Ils ont déjà entendu cela.':'Leurs visages se ferment.'; g.d=d;
  if(g.int>=g.but) g.fin='ok'; else if(g.pat<=0) g.fin='ko'; else objection();
  if(g.fin){ G.effets=[]; if(g.fin==='ok') conclureAccord(c,g.ty); else { c.attente=G.cycle+3; confiance(c,-4); G.effets.push('Vous pourrez réessayer dans 3 cycles.'); } g.l=G.effets; G.effets=[]; }
}
function conclureAccord(c,ty){ const E=G.effets, conf=d=>E.push('Confiance des '+c.n+' : '+sg(confiance(c,d)));
  if(ty==='commerce'){ c.lien='commerce'; conf(5); prestige(4); E.push('Des revenus à chaque cycle.'); }
  if(ty==='alliance'){ c.lien='alliance'; prestige(9); conf(8); vivants().filter(o=>o!==c&&o.vu&&rel(o,c)<-25).forEach(o=>{ confiance(o,-12,false); E.push('Les '+o.n+' voient cette alliance d’un mauvais œil.'); }); }
  if(ty==='federer'){ c.lien='federe'; prestige(12); conf(10); E.push('Un avenir commun commence.'); }
  if(ty==='paix'){ c.lien=null; c.conf=Math.max(c.conf,-25); prestige(4); E.push('La guerre est finie.'); }
}

/* ---- Promesses : ce qui compte vraiment pour un peuple ---- */
function creerQuete(c){
  const q={fin:G.cycle+40}, faits=c.qt||(c.qt=[]), dest=G.mondes.filter(m=>!m.chez&&m.civ==null&&m.porte), en=vivants().filter(o=>o!==c&&!o.p&&rel(o,c)<-15&&!['alliance','federe','vassal'].includes(o.lien)).sort((x,y)=>rel(x,c)-rel(y,c))[0];
  const rude=dest.filter(m=>D.climat[m.b][1]||Math.abs(D.climat[m.b][0])===2), sav=TOUS.filter(id=>visible(N(id).b)&&!a(id)&&N(id).t<=(c.p?4:2)&&['libre','loin'].includes(etatSavoir(id)));
  let p=['relique','relique','rite']; if(rude.length) p.push('sauver','sauver'); if(en) p.push('guerre',...(c.val.some(v=>['force','honneur'].includes(v))?['guerre','guerre']:[])); if(sav.length) p.push('savoir',...(c.val.includes('savoir')?['savoir','savoir']:[])); if(c.val.includes('foi')) p.push('rite');
  const neuf=p.filter(t=>!faits.includes(t)); q.t=tire(neuf.length?neuf:p); faits.push(q.t);
  const ouvre=m=>{ if(m.adrOk) return; if(hasard()<.55) m.adrOk=true; else if(!m.frag){ m.frag=[true,true,true,true,true]; m.frag[de(5)]=false; } };
  if(q.t==='relique'){ q.nom=tire(D.tresors); q.h=tire(D.pertes); q.lieux=melange(dest).slice(0,1+Math.min(1,c.faits)+(c.p?1:0)).map(m=>m.i); q.sc=tire(['q_relique1','q_relique2','q_relique3']); }
  if(q.t==='sauver'){ q.lieux=[tire(rude).i]; q.sc='q_sauver'; }
  if(q.lieux){ q.tot=q.lieux.length; q.lieux.forEach(i=>ouvre(G.mondes[i])); }
  if(q.t==='guerre'){ q.cible=en.i; q.n=2; q.h=tire(D.griefs); en.vu||(G.mondes[en.m].adrOk=G.mondes[en.m].porte); en.vu=true; }
  if(q.t==='savoir') q.id=tire(sav); if(q.t==='rite') q.sc=tire(['q_rite1','q_rite2']);
  c.q=q;
}
function texteQuete(c){ const q=c.q, L=q.lieux?q.lieux.map(i=>G.mondes[i].n).join(', '):''; return {
  relique:()=>`« Retrouvez ${q.nom}. ${q.h} » ${q.lieux.length>1?'Les morceaux seraient sur':q.tot>1?'Il reste un morceau, sur':'La piste mène à'} ${L}.`,
  sauver:()=>`« Notre expédition n’est jamais revenue ${particule(L)}. Ramenez-les. » Ce monde est rude : ${D.biomes[G.mondes[q.lieux[0]].b].n.toLowerCase()}.`,
  guerre:()=>`« ${q.h} Faites plier les ${G.civs[q.cible].n}. » Il faut ${q.n} victoire${q.n>1?'s':''}, ou réconcilier les deux peuples.`,
  savoir:()=>`« Apprenez-nous « ${N(q.id).n} » (${D.branches[N(q.id).b].n}). » ${a(q.id)?'Vous maîtrisez ce savoir.':'Vous ne le maîtrisez pas encore.'}`,
  rite:()=>'« Passez notre épreuve. Après, nous parlerons d’amitié. »' }[q.t](); }
function tenirPromesse(c){ c.q=null; c.faits++; G.effets.push('Promesse tenue. Les '+c.n+' vous regardent autrement.','Confiance des '+c.n+' : '+sg(confiance(c,24))); prestige(7); note('Promesse tenue envers les '+c.n+'.'); }

/* ---- Autres galaxies ---- */
const PUIS_OK=['commerce','alliance','federe','vassal'];
function bilan(){ return {g:revenuLocal(),s:soutienLocal(),p:(c=>c?{n:c.n,lien:c.lien,maitre:c.maitre,conf:c.conf,vu:c.vu}:null)(G.civs.find(c=>c.p))}; }
const puissances = ()=>G.gals.filter(x=>x.k).map(x=>x.k===G.gal?bilan().p:x.bilan&&x.bilan.p).filter(Boolean);
const galOuvertes = ()=>G.phase!==2?0:Math.min(4,1+(a('inter.0')?1:0)+puissances().filter(p=>PUIS_OK.includes(p.lien)).length);
function ouvrirPhase2(){ if(G.phase===2||!(G.gagne||G.fin)) return; G.gagne=G.gagne||G.fin; G.fin=null; G.phase=2; const P=melange(D.puissances); for(let k=1;k<=4;k++) G.gals.push({k,puis:P[k-1]}); prestige(20); note('Votre Porte peut désormais viser d’autres galaxies.'); }
function changerGalaxie(k){
  if(k===G.gal||k>galOuvertes()||G.act<1||G.file.length||G.exp||G.nego||G.lang) return false; G.act--;
  const e=G.gals[G.gal]; Object.assign(e,{mondes:G.mondes,civs:G.civs,rel:G.rel,bilan:bilan(),missions:G.missions,zones:G.zones}); G.missions=[]; G.zones={}; const n=G.gals[k]; G.gal=k; G.parle=[]; G.arrivee=G.cycle;
  if(n.mondes){ G.mondes=n.mondes; G.civs=n.civs; G.rel=n.rel; G.missions=n.missions||[]; G.zones=n.zones||{}; delete n.missions; delete n.zones; delete n.mondes; delete n.civs; delete n.rel; }
  else { peupler({n:30,nc:entre(6,8),niv:k,puis:n.puis,bras:D.galaxies[k][2]}); G.mondes[0].n='Avant-poste '+G.mondes[0].n; G.mondes[0].porte=true; G.porte=true; G.effets=[]; indice(2); indice(1,true); G.effets=[]; if(a('porte.10')) G.mondes.forEach(m=>{ if(m.porte) m.adrOk=true; }); note('Vous entrez dans une nouvelle galaxie : '+D.galaxies[k][0]+'.'); scene('g_traversee',{m:null}); }
  return true;
}
function piocher(l){ let p=Object.keys(D.scenes).filter(k=>D.scenes[k].l===l&&(!D.scenes[k].porte||G.porte)); let f=p.filter(k=>!G.vus.includes(k)); if(!f.length){ G.vus=G.vus.filter(k=>!p.includes(k)); f=p; } const k=tire(f); G.vus.push(k); return k; }
function scene(id,ctx={}){ G.file.push({id,...ctx}); }

/* ---- Scènes et choix ---- */
function texte(t,s){
  const c=s.c!=null&&G.civs[s.c], c2=s.c2!=null&&G.civs[s.c2];
  const qc=s.q!=null&&G.civs[s.q]; if(qc) t=t.replace(/\{dq\}/g,'des '+qc.n).replace(/\{tresor\}/g,qc.q&&qc.q.nom||s.nom||'').replace(/\{Tresor\}/g,maj(qc.q&&qc.q.nom||s.nom||'la relique'));
  if(s.f!=null) t=t.replace(/\{f\}/g,nomMission(G.missions.find(x=>x.id===s.f)));
  return t.replace(/\{m\}/g,s.m!=null?G.mondes[s.m].n:'').replace(/\{n\}/g,G.nom).replace(/\{(C|c|dc|ac)(2?)\}/g,(_,k,d)=>{ const x=d?c2:c; if(!x) return ''; return {C:'Les ',c:'les ',dc:'des ',ac:'aux '}[k]+x.n; });
}
const soutienLocal = cible=>vivants().filter(c=>c!==cible&&['alliance','federe','vassal'].includes(c.lien)).reduce((s,c)=>s+c.force*(c.lien==='federe'?.35:.22),0);
const soutien = cible=>soutienLocal(cible)+G.gals.reduce((s,x)=>s+(x.k!==G.gal&&x.bilan?x.bilan.s*.6:0),0);
function chance(ch,s){ // probabilité de réussite, de 5 à 95 %
  if(ch.def) return clamp(Math.round(52+7*(maForce()*.6+stat('garde')+soutien(G.civs[s.c])-G.civs[s.c].force)),5,95);
  if(ch.aide) return clamp(Math.round(45+7*(maForce()+soutien()+G.civs[s.c].force*.5-G.civs[s.c2].force)),5,95);
  if(!ch.s) return 100;
  if(ch.s[0]==='flotte'){ const x=G.missions.find(x=>x.id===s.f); return clamp(Math.round(48+9*(forceMission(x)-ch.s[1])),5,95); }
  const b=(s.m!=null&&a('porte.4')?1.5:0)-(G.exp&&s.m!=null&&G.exp.m===s.m&&besoins(G.mondes[s.m]).some(x=>!x.ok)?.7:0); return clamp(Math.round(52+(ch.s[0]==='force'?9:15)*(talent(ch.s[0])+b-ch.s[1])),8,95);
}
const possible = (ch)=>!(ch.or>G.or)&&!(ch.need&&!a(ch.need));
function choisir(k){
  const s=G.file[0]; if(!s||G.res) return; const sc=D.scenes[s.id], ch=sc.c[k]; if(!possible(ch)) return;
  G.effets=[]; const p=chance(ch,s), ok=p>=100||hasard()*100<p, [t,fx]=ok||!ch.ko?ch.ok:ch.ko;
  if(ch.or){ G.or-=ch.or; G.effets.push('−'+ch.or+' or'); }
  const jv={}; for(const j in D.jauges) jv[j]=jauge(j); if(s.sg){ const w=G.mondes[s.m]; w.saga.k=k; w.saga.n++; }
  const tx=texte(t,s); affirmer(ch.v,s.c!=null?G.civs[s.c]:null); appliquer(fx,s);
  const doux=['dial','accueil','rite'].includes(sc.l)?.5:1, pt=D.pente[penche(ch,sc)]; for(const j in pt) bougeJauge(j,Math.round(pt[j]*doux));
  const kx=ecole(ch,sc), nv=niveau(kx); G.apt[kx]=(G.apt[kx]||0)+(ch.xp||1)+(ok?0:1); const lv=niveau(kx);
  if(lv>nv) G.effets.push(`${D.aptitudes[kx]} : votre peuple passe au niveau ${lv}.`);
  G.effets=G.effets.filter(x=>!/ Moral$/.test(x)); const dj={}; for(const j in jv){ const d=Math.round(jauge(j)-jv[j]); if(d) dj[j]=d; }
  if(G.exp){ if(G.exp.mal&&G.exp.mal.length) G.effets.unshift(...G.exp.mal); G.exp.mal=null; G.exp.pris.push(...G.effets); }
  G.res={t:tx,ok:null,l:G.effets,j:dj,a:kx}; G.effets=[]; verifier();
}
/* Vers quoi penche un choix, et ce qu'il enseigne */
const penche = (ch,sc)=>ch.v||(ch.s?D.vers[ch.s[0]]:sc.c.indexOf(ch)===sc.c.length-1?'prudence':'audace');
const ecole = (ch,sc)=>ch.s&&D.aptitudes[ch.s[0]]?ch.s[0]:ch.s&&ch.s[0]==='flotte'?'force':D.ecole[penche(ch,sc)];
const touche = (ch,sc)=>{ const t=new Set(Object.keys(D.pente[penche(ch,sc)])); for(const x of [ch.ok,ch.ko]) if(x) for(const j in D.jauges) if(x[1][j]) t.add(j); return Object.keys(D.jauges).filter(j=>t.has(j)); };
function bougeJauge(j,d){ if(d>0&&j!=='ard') d=Math.ceil(d*poids('bien')); if(j==='joie') G.joie=clamp(G.joie+d,0,100); else G[j]=clamp(G[j]+d,0,100); }
/* Équilibre : ce qui rapporte moins enseigne davantage, pour qu'aucun choix ne soit évident */
(()=>{ const V=f=>!f?0:(f.or||0)/28+(f.joie||0)/6+(f.pop||0)*30+(f.gens?1:0)+(f.prest||0)/4+(f.conf||0)/5+(f.tous||0)/2+(f.adr||0)*1.5+(f.frag||0)*.8+(f.savoir||0)*2.6+(f.relique||0)*2.3+(f.equip?2:0)-(f.temps||0)*.8+(f.auto||0)*.6+(f.suite?1.5:0)+((f.san||0)+(f.ord||0)+(f.ard||0)*.5)/8+(f.poste?3:0)+(f.vestige?3:0)+(f.monde?1.5:0)+(f.xp?f.xp[1]*.4:0)+(f.nef?2.5:0)-(f.coque||0)*.8-(f.perte?3:0)-(f.bloque?1.5:0);
  for(const id in D.scenes){ const c=D.scenes[id].c, e=c.map(ch=>(ch.ko?.58*V(ch.ok[1])+.42*V(ch.ko[1]):V(ch.ok[1]))-(ch.or||0)/28), mx=Math.max(...e); c.forEach((ch,i)=>ch.xp=clamp(1+Math.round((mx-e[i])/1.1),1,4)); } })();
function suite(){ const s=G.file.shift(); G.res=null; if(s&&D.scenes[s.id].l==='accueil') G.obs=null; finScene(); }
const sg = n=>(n>0?'+':'−')+Math.abs(n);
function appliquer(f,s){
  const c=s.c!=null?G.civs[s.c]:null, c2=s.c2!=null?G.civs[s.c2]:null, E=G.effets;
  for(const j of ['san','ord','ard']) if(f[j]) bougeJauge(j,f[j]);
  if(f.xp){ const n=niveau(f.xp[0]); G.apt[f.xp[0]]=(G.apt[f.xp[0]]||0)+f.xp[1]; E.push(D.aptitudes[f.xp[0]]+(niveau(f.xp[0])>n?' : votre peuple passe au niveau '+niveau(f.xp[0])+'.':' : votre peuple apprend beaucoup.')); }
  if(f.apres) G.plus.push({c:G.cycle+f.apres[0]+de(3),id:f.apres[1]});
  if(f.poste&&s.m!=null){ G.postes.push({n:f.poste[0],m:G.mondes[s.m].n,fx:f.poste[1]}); E.push(`${f.poste[0]}, sur ${G.mondes[s.m].n}, vous servira pour toujours.`); }
  if(s.f!=null||f.nef||f.vestige) effetsVol(f,s);
  if(f.or){ if(f.or>0&&s.f!=null&&aCargo(s.f)) f={...f,or:f.or*2}; const d=Math.max(-G.or,f.or); G.or+=d; if(d) E.push(sg(d)+' or'); }
  if(f.joie) humeurPeuple(f.joie);
  if(f.pop) pertes(-f.pop);
  if(f.gens){ G.pop+=f.gens; E.push('+'+habitants(f.gens)); if(G.gouv<0) regime(); }
  if(f.prest){ prestige(f.prest); E.push(sg(f.prest)+' prestige'); }
  if(f.conf&&c){ const d=confiance(c,f.conf); E.push('Confiance des '+c.n+' : '+sg(d)); }
  if(f.conf2&&c2){ const d=confiance(c2,f.conf2); E.push('Confiance des '+c2.n+' : '+sg(d)); }
  if(f.tous&&connus().length){ connus().forEach(o=>bouge(o,f.tous)); E.push('Confiance de tous les peuples connus : '+sg(f.tous)); }
  if(f.humeur&&c) c.humeur=clamp(c.humeur+f.humeur,-50,50);
  if(f.rel&&c&&c2) setRel(c,c2,rel(c,c2)+f.rel);
  if(f.force&&c) c.force=Math.max(1,c.force+f.force);
  if(f.adr) indice(f.adr); if(f.frag) indice(f.frag,true);
  for(let z=0;z<(f.savoir||0);z++){ const l=libres().filter(x=>!G.projets.some(p=>p.id===x)); if(!l.length||G.projets.filter(p=>p.don).length>=2){ G.or+=60; E.push('Vos savants ont déjà trop à faire. Vous vendez la découverte : +60 or'); } else{ const m=Math.min(...l.map(x=>N(x).t)); const id=tire(l.filter(x=>N(x).t<=m+1)); if(N(id).t<2){ E.push('Nouveau savoir : '+N(id).n+'.'); apprendre(id); } else { const k=coutSavoir(id).dur+1; G.projets.push({id,reste:k,dur:k,or:0,don:1}); E.push('Découverte à déchiffrer : '+N(id).n+', acquise dans '+k+' cycles.'); } } }
  if(f.guerre&&c){ c.lien='guerre'; E.push('Vous êtes en guerre avec les '+c.n+'.'); }
  if(f.suite) G.file.splice(1,0,{...s,id:f.suite});
  if(f.temps){ const g=revenu()*f.temps; G.cycle+=f.temps; G.or+=g; G.projets.forEach(p=>p.reste=Math.max(1,p.reste-f.temps)); E.push(`${f.temps} cycle${f.temps>1?'s':''} ${f.temps>1?'ont':'a'} passé chez vous (+${g} or)`); }
  if(f.auto&&G.exp){ G.exp.auto=Math.max(0,G.exp.auto+f.auto); E.push(f.auto>0?'L’expédition peut rester plus longtemps.':'L’expédition devra rentrer plus tôt.'); }
  if(f.equip){ if(equipe(f.equip)){ G.or+=70; E.push('Vous en aviez déjà l’équivalent : revendu, +70 or'); } else { G.equip.push(f.equip); E.push('Équipement obtenu : '+D.equip[f.equip].n+'.'); } }
  if(f.relique){ const l=D.reliques.map((_,i)=>i).filter(i=>!G.reliques.includes(i)); if(l.length){ const i=tire(l); G.reliques.push(i); E.push(`Relique pour votre musée : ${D.reliques[i][0]}.`); if(D.reliques[i][1].prest) prestige(D.reliques[i][1].prest); } else { G.or+=90; E.push('Une copie d’une relique que vous possédez : +90 or'); } }
  if(f.rencontre){ const l=G.civs.filter(o=>!o.vu&&o.maitre==null&&G.mondes[o.m].porte&&!G.mondes[o.m].adrOk); if(l.length){ const o=tire(l); G.mondes[o.m].adrOk=true; bouge(o,10); E.push(`Il vient de chez les ${o.n}, et vous donne l’adresse de leur monde : ${G.mondes[o.m].n}.`); } else indice(1); }
  if(f.rentrer&&G.exp) G.exp.rentrer=true;
  if(f.go) SPECIAL[f.go](c,c2,s);
}
const SPECIAL={
  doctrine(c,c2,s){ const v=s.id.slice(4); G.doct.push(v); G.effets.push('Loi de votre peuple : '+D.doctrines[v][0]+'.'); },
  secouru(c,c2,s){ secourir(s.f,true); }, abandon(c,c2,s){ secourir(s.f,false); },
  trouve(c,c2,s){ const k=s.q!=null?G.civs[s.q]:c, q=k&&k.q; if(!q) return; s.nom=q.nom; if(q.lieux){ q.lieux=q.lieux.filter(i=>i!==s.m); if(q.lieux.length){ G.effets.push('Un morceau retrouvé. Il en reste '+q.lieux.length+'.'); return; } } tenirPromesse(k); },
  liberes(c){ c.lien=null; c.force=Math.max(2,c.force); c.faits++; G.effets.push('Confiance des '+c.n+' : '+sg(confiance(c,60)),'La guerre est finie.'); },
  reveler(c){ c.su=2; G.effets.push('Leurs valeurs : '+c.val.map(v=>D.valeurs[v][0]).join(' et ')+'.'); },
  treve(c){ if(c.lien==='guerre'||c.lien==='vassal'){ c.lien=null; G.effets.push('La guerre est finie.'); } c.force=Math.max(2,c.force); },
  vassal(c){ c.lien='vassal'; c.force=Math.max(2,c.force); G.effets.push('Les '+c.n+' sont vos vassaux.'); },
  chute(c,c2){ c.maitre=c2.i; c.lien=null; c2.force+=1; G.effets.push('Les '+c.n+' passent sous la domination des '+c2.n+'.'); },
  commerce(c){ if(!c.lien) c.lien='commerce'; G.effets.push('Accord commercial signé.'); },
  regime(){ regime(); G.effets.push('Nouveau régime : '+(G.gouv<0?'aucun':D.gouvernements[G.gouv].n)+'.'); }
};
function regime(){ if(G.pop<=1) return; let g; do g=de(D.gouvernements.length); while(g===G.gouv); G.gouv=g; }
function humeurPeuple(d){ if(d>0) d=Math.ceil(d*poids('bien')); G.joie=clamp(G.joie+d,0,100); G.effets.push(sg(d)+' Moral'); }
function pertes(f){ if(G.pop<=1){ G.effets.push('Vous êtes blessé.'); humeurPeuple(-10); return; } const p=Math.max(1,Math.round(G.pop*f*(a('vie.0')?.8:1))); G.pop=Math.max(1,G.pop-p); G.effets.push('−'+habitants(p)); }
const habitants = n=>fmt(n)+(n>=1e6?' d’habitants':n>1?' habitants':' habitant');
function fmt(n){ if(n<1e6) return Math.round(n).toLocaleString('fr-FR').replace(/\u202f/g,' '); if(n<1e9) return (n/1e6).toFixed(n<1e7?1:0).replace('.',',')+(n<2e6?' million':' millions'); return (n/1e9).toFixed(1).replace('.',',')+(n<2e9?' milliard':' milliards'); }

/* ---- Diplomatie ---- */
const moins = ()=>a('parole.7')?10:0;
function diplo(c){ // liste des actions possibles avec ce peuple
  const L=[], add=(id,t,d,ok,why,or=0)=>L.push({id,t,d,or,ok:ok&&G.act>0&&G.or>=or,why:!ok?why:G.act<=0?'Plus d’action ce cycle':G.or<or?'Pas assez d’or':''});
  if(c.maitre!=null){ const m=G.civs[c.maitre]; add('liberer','Les libérer',`Attaquer leurs maîtres, les ${m.n}, sur ce monde.`,m.lien!=='alliance'&&m.lien!=='federe','Leurs maîtres sont vos alliés'); return L; }
  if(c.lien==='guerre'){
    add('bataille','Livrer bataille',`Force estimée : ${forceVue(c)}. La vôtre, avec vos alliés : ${Math.round(maForce()+soutien(c))}.`,true);
    add('paix','Négocier la paix','Plus facile si vous dominez.',!(c.attente>G.cycle),'Ils ne veulent pas en reparler si tôt',20);
    add('voler','Voler un savoir',`Vos espions visent leur spécialité : ${D.branches[c.specialite].n}. Chances : ${chanceVol(c)} %.`,!(c.volC>G.cycle-3),'Ils sont sur leurs gardes');
    return L;
  }
  const s=c.lien, m=moins();
  const mt=c.mots.length, att=c.attente>G.cycle, F=c.faits;
  add('parler','Discuter','Une rencontre, une question, un choix. C’est ainsi qu’on les comprend.',!G.parle.includes(c.i),'Déjà fait ce cycle');
  if(mt<D.concepts.length) add('langue','Apprendre leur langue',`${mt} mots compris sur ${D.concepts.length}. Tout accord en dépend.`,c.lg!==G.cycle,'Déjà fait ce cycle');
  if(c.q){ if(c.q.t==='rite') add('rite','Passer leur épreuve','Vous l’avez promis.',c.ri!==G.cycle,'Pas deux fois le même cycle'); if(c.q.t==='savoir') add('transmettre','Transmettre « '+N(c.q.id).n+' »','Tenir votre promesse.',a(c.q.id),'Vous ne maîtrisez pas encore ce savoir'); }
  else if(F<(c.p?3:2)) add('promesse','Demander ce qui leur tient à cœur',F?'Une nouvelle promesse, pour aller plus loin.':'Sans promesse tenue, ils ne deviendront jamais de vrais amis.',c.conf>=8&&mt>=2,mt<2?'Il faut comprendre 2 mots de leur langue':'Confiance 8 nécessaire');
  add('don','Offrir un présent',c.dons>1?'Ils commencent à trouver vos cadeaux suspects.':'Un petit geste. Cela ne remplace pas une promesse tenue.',!(c.donC>G.cycle-3),'Un présent tous les 3 cycles, pas plus',18+c.tech*7);
  if(!s) add('commerce','Négocier un accord commercial','Des revenus à chaque cycle, si vous savez convaincre.',c.conf>=12-m&&mt>=2&&!att,att?'Ils ne veulent pas en reparler si tôt':mt<2?'Il faut comprendre 2 mots de leur langue':`Confiance ${Math.max(0,12-m)} nécessaire`);
  add('adresse','Demander une adresse','Ils connaissent d’autres mondes.',c.conf>=20&&c.aide!==G.cycle,c.aide===G.cycle?'Déjà fait ce cycle':'Confiance 20 nécessaire');
  add('savoir','Apprendre d’eux',`Leur spécialité : ${D.branches[c.specialite].n}. Leur confiance baisse un peu.`,c.conf>=30-m&&c.tech>=2&&!(c.appris>G.cycle-5),c.tech<2?'Ils n’ont rien à vous apprendre':c.appris>G.cycle-5?'Pas si tôt':`Confiance ${30-m} nécessaire`,25);
  if(s!=='alliance'&&s!=='federe'&&s!=='vassal'){ const r=c.val.includes('ordre')?2:1; add('alliance','Négocier une alliance','Se défendre ensemble. Leurs rivaux n’apprécieront pas.',F>=1&&c.conf>=48-m&&mt>=4&&rang()>=r&&!att,F<1?'Il faut d’abord tenir une promesse':mt<4?'Il faut comprendre 4 mots de leur langue':c.conf<48-m?`Confiance ${48-m} nécessaire`:att?'Ils ne veulent pas en reparler si tôt':`Rang « ${D.rangs[r][0]} » nécessaire`); }
  const riv=rival(c); if(riv) add('mediation',`Les réconcilier avec les ${riv.n}`,'Un ancien conflit les oppose.',c.conf>=20&&riv.conf>=10,c.conf<20?'Confiance 20 nécessaire':`Il faut aussi 10 de confiance des ${riv.n}`);
  if(s==='alliance'||s==='vassal'){ const q=a('parole.9')?52:68, h=G.civs.find(o=>o.lien==='federe'&&o.maitre==null&&rel(o,c)<-30), z=c.p?3:2; add('federer','Négocier leur entrée dans votre fédération','L’union la plus forte qui soit.',F>=z&&c.conf>=q&&rang()>=3&&!h&&!att,F<z?`Il faut avoir tenu ${z} promesses`:rang()<3?`Rang « ${D.rangs[3][0]} » nécessaire`:h?`Ils haïssent les ${h.n} : réconciliez-les`:att?'Ils ne veulent pas en reparler si tôt':`Confiance ${q} nécessaire`); }
  add('espionner','Espionner','Découvrir leurs valeurs et leurs plans. Risqué.',c.su<2||!c.vuForce,'Vous savez déjà tout');
  if(s!=='federe') add('voler','Voler un savoir',`Vos espions visent leur spécialité : ${D.branches[c.specialite].n}. Chances : ${chanceVol(c)} %.`,!(c.volC>G.cycle-3),'Ils sont sur leurs gardes');
  if(s!=='federe'&&s!=='vassal') add('menacer','Exiger un tribut','De l’or, contre leur confiance.',s!=='alliance','Ce sont vos alliés');
  if(s!=='federe') add('guerre',s?'Trahir et déclarer la guerre':'Déclarer la guerre',s?'Personne ne l’oubliera.':'Aucun retour en arrière facile.',true);
  return L;
}
const chanceVol = c=>clamp(34+stat('ruse')*9-c.tech*3-(c.p?10:0)+(c.vuForce?8:0),6,95);
function butin(c){ let l=TOUS.filter(id=>visible(N(id).b)&&!a(id)&&N(id).t<=Math.max(1,c.tech)); const s=l.filter(id=>N(id).b===c.specialite); if(s.length) l=s; if(!l.length) return null; const m=Math.min(...l.map(x=>N(x).t)); const id=tire(l.filter(x=>N(x).t<=m+1)); apprendre(id); return id; }
const forceVue = c=>c.vuForce?c.force:c.force<4?'faible':c.force<8?'solide':c.force<12?'redoutable':'écrasante';
const rival = c=>vivants().filter(o=>o!==c&&o.vu&&o.lien!=='guerre'&&rel(o,c)<-25).sort((x,y)=>rel(x,c)-rel(y,c))[0];
function agir(i,id){ // rend {t,l} : texte et effets, ou null si une scène s'ouvre
  const c=G.civs[i], A=diplo(c).find(x=>x.id===id); if(!A||!A.ok) return {t:'Impossible pour le moment.',l:[]};
  G.act--; G.or-=A.or; G.effets=[]; let t=''; const E=G.effets, p=x=>hasard()*100<clamp(x,5,95), conf=d=>E.push('Confiance des '+c.n+' : '+sg(confiance(c,d)));
  if(id==='parler'){ G.parle.push(i); const k=piocher('dial'); const o=D.scenes[k].duo?(rival(c)||connus().find(x=>x!==c&&x.maitre==null)):null; scene(D.scenes[k].duo&&!o?'d_enfant':k,{c:i,c2:o?o.i:null,m:null}); return null; }
  if(id==='langue'){ c.lg=G.cycle; ouvrirLangue(c); return null; }
  if(id==='rite'){ c.ri=G.cycle; scene(c.q.sc,{c:i,m:null}); return null; }
  if(id==='promesse'){ creerQuete(c); note('Promesse faite aux '+c.n+'.'); return {t:texteQuete(c),l:['Vous avez 40 cycles. La promesse est rappelée dans l’onglet Peuples.']}; }
  if(id==='transmettre'){ t='Vos maîtres passent la nuit à enseigner. Au matin, ils ont compris.'; tenirPromesse(c); }
  if(id==='voler'){ c.volC=G.cycle; if(p(chanceVol(c))){ const k=butin(c); t='Une porte de service, une nuit sans lune, un coffre vide au matin.'; E.push(k?'Savoir volé : '+N(k).n+' ('+D.branches[N(k).b].n+').':'Ils n’avaient rien que vous ne sachiez déjà.'); if(hasard()<.18){ E.push('Ils ont des soupçons.'); conf(-8); } } else { t='Vos espions sont pris la main dans le coffre.'; conf(-20); if(c.humeur<-15&&!c.lien&&hasard()<.4){ c.lien='guerre'; E.push('C’est la guerre.'); } } }
  if(id==='don'){ c.dons++; c.donC=G.cycle; if(c.dons>2&&c.val.includes('honneur')){ t='« Nous ne sommes pas à vendre. »'; conf(-5); } else { t='Le présent est accepté.'; conf(Math.max(2,7-c.dons+(c.val.includes('profit')?3:0))); } }
  if(['commerce','alliance','federer','paix'].includes(id)){ ouvrirNego(c,id); return null; }
  if(id==='adresse'){ c.aide=G.cycle; t='Ils déroulent une vieille carte et posent le doigt dessus.'; const l=G.mondes.filter(m=>!m.adrOk&&m.porte&&m.civ!=null&&m.civ!==i); if(l.length&&hasard()<.65){ const m=tire(l); m.adrOk=true; E.push('Nouvelle adresse : '+m.n+'. '+(rel(c,G.civs[m.civ])<-20?'« Méfiez-vous d’eux », ajoutent-ils.':'Un peuple y vit.')); } else indice(1); conf(-4); }
  if(id==='savoir'){ const l=libres(); const s=l.filter(x=>N(x).b===c.specialite); const id2=l.length&&tire(s.length?s:l); c.appris=G.cycle; t='Leurs maîtres vous ouvrent leurs ateliers.'; if(id2){ apprendre(id2); E.push('Nouveau savoir : '+N(id2).n+'.'); } conf(-8); }
  if(id==='mediation'){ const r=rival(c); if(p(30+stat('charme')*8+(a('parole.4')?25:0)+(c.conf+r.conf)/8)){ setRel(c,r,rel(c,r)+55); t=`Après des heures de silence, les ${c.n} et les ${r.n} se serrent la main.`; conf(12); E.push('Confiance des '+r.n+' : '+sg(confiance(r,12))); prestige(10); E.push('+10 prestige'); for(const [x,y] of [[c,r],[r,c]]) if(x.q&&x.q.t==='guerre'&&x.q.cible===y.i) tenirPromesse(x); } else { t='Ils se lèvent et quittent la salle. Il faudra recommencer.'; conf(-4); confiance(r,-4,false); } affirmer('paix'); }
  if(id==='espionner'){ if(p(40+stat('ruse')*13)){ c.su=2; c.vuForce=true; t='Vos agents reviennent sans être vus.'; E.push('Valeurs : '+c.val.map(v=>D.valeurs[v][0]).join(' et '),'Force : '+c.force); const o=vivants().filter(x=>x!==c).sort((x,y)=>rel(x,c)-rel(y,c))[0]; if(o&&o.vu) E.push('Leur pire ennemi : les '+o.n+'.'); } else { t='Vos agents sont pris. Leur procès est public.'; conf(-16); } }
  if(id==='menacer'){ affirmer('force'); if(p(45+8*(maForce()+soutien(c)-c.force))){ const g=25+c.tech*12; G.or+=g; t='Ils paient sans un mot.'; E.push('+'+g+' or'); conf(-20); } else { t='« Venez donc le chercher. »'; conf(-16); if(c.humeur<-10){ c.lien='guerre'; E.push('C’est la guerre.'); } } }
  if(id==='guerre'){ const tr=c.lien; c.lien='guerre'; t=tr?'Les étendards échangés brûlent sur la place.':'Le message est parti. Il n’y a plus rien à dire.'; conf(-40); if(tr){ connus().forEach(o=>{ if(o!==c) bouge(o,-15); }); prestige(-12); E.push('Tous les peuples connus perdent confiance.'); } affirmer('force'); }
  if(id==='bataille'||id==='liberer'){ const e=id==='liberer'?G.civs[c.maitre]:c, ch=clamp(50+7*(maForce()+soutien(e)-e.force),5,95);
    if(p(ch)){ e.force=Math.max(0,e.force-2-(ch>75?1:0)); prestige(6); humeurPeuple(2); if(hasard()<.35){ const k=butin(e); if(k) E.push('Savoir pris à l’ennemi : '+N(k).n+'.'); }
      for(const x of vivants()) if(x!==e&&x.q&&x.q.t==='guerre'&&x.q.cible===e.i&&--x.q.n<=0) tenirPromesse(x);
      if(id==='liberer'){ c.maitre=null; c.vu=true; c.faits=Math.max(c.faits,1)+1; t=`Le joug est brisé. Les ${c.n} sont libres.`; conf(60); e.vu=true; e.lien='guerre'; confiance(e,-30,false); }
      else if(e.force<=2){ t='Leur dernière ligne s’effondre.'; scene('vaincu',{c:i,m:null}); } else t='Victoire. Ils reculent, mais ils tiennent encore.'; }
    else { t='Vos troupes reviennent moins nombreuses.'; pertes(.07); const nv=aQuai().filter(n=>n.t==='guerre'); if(nv.length&&hasard()<.45){ const n=tire(nv); G.flotte=G.flotte.filter(x=>x!==n); E.push(`${n.n} ne rentrera pas.`); } humeurPeuple(-7); if(id==='liberer'){ e.vu=true; e.lien='guerre'; } } }
  verifier(); const l=G.effets; G.effets=[]; return {t,l};
}

/* ---- Fin de cycle ---- */
function revenuLocal(){ let g=Math.min(20,2*G.mondes.filter(m=>m.camp==='comptoir').length); for(const c of lies()) g+=c.lien==='vassal'?(a('cite.10')?16:8):c.lien==='commerce'?3+c.tech:2+c.tech; g-=G.civs.filter(c=>c.lien==='guerre'&&c.maitre==null).length*4; return g; }
function revenu(){ let g=5+D.richesses[G.richesse].g+stat('gain')+revenuLocal()+G.gals.reduce((s,x)=>s+(x.k!==G.gal&&x.bilan?Math.max(0,x.bilan.g):0),0); g=Math.round(g*poids('revenu')); if(G.pop===1) g=Math.round(g*.6); return Math.max(2,g); }
const cibleJauge = k=>clamp(50+(k==='ard'?0:poids('jauge'))+(k==='san'?stat('vie')*2:0)-(G.age==='declin'&&k!=='ard'?12:0)+(G.qual!=null&&D.qualites[G.qual][3][k]||0)+(G.def!=null&&D.defauts[G.def][3][k]||0),10,85);
const cibleJoie = ()=>clamp(50+poids('jauge')+stat('joie')*6-G.civs.filter(c=>c.lien==='guerre'&&c.maitre==null).length*7,5,95);
function cycle(){
  if(G.file.length||G.fin||G.exp||G.nego||G.lang) return; G.news=[]; G.effets=[]; G.cycle++;
  const g=revenu(); G.or+=g; G.parle=[];
  const cj=cibleJoie(); G.joie=clamp(G.joie+clamp(cj-G.joie,-3,3),0,100);
  if(G.pop>1||stat('vie')>=4){ const av=G.pop; G.pop=Math.min(9e11,Math.ceil(G.pop*(1+(.004+.02*stat('vie')*(G.pop<1e6?2.5:1))*(G.joie/50)))); if(av===1&&G.gouv<0) regime(); }
  for(const k of ['san','ord','ard']){ const c=cibleJauge(k); const d=c-G[k]; G[k]=clamp(G[k]+(Math.abs(d)<9?Math.sign(d):Math.round(d*.13)),0,100); }
  for(const p of [...G.projets]) if(--p.reste<=0){ G.projets=G.projets.filter(x=>x!==p); apprendre(p.id); note('Savoir acquis : '+N(p.id).n+'.'); }
  // âges
  if(G.age==='declin'&&G.joie>=60&&G.san>=55&&G.ord>=55){ G.age='essor'; note('Le déclin est fini : votre peuple renaît.'); prestige(10); scene('renaissance'); }
  else if(G.age==='declin'&&G.cycle%4===0){ const k=de(4); if(k===0){ const p=Math.round(G.or*.15); G.or-=p; note(`Un vieil aqueduc s’effondre : −${p} or.`); } if(k===1){ G.san=clamp(G.san-7,0,100); note('Un hôpital ferme ses portes. La santé baisse.'); } if(k===2){ G.ord=clamp(G.ord-7,0,100); note('Un quartier entier s’est vidé dans la nuit. L’ordre baisse.'); } if(k===3&&G.pop>50){ G.pop=Math.round(G.pop*.95); note('Des familles partent sans dire au revoir.'); } }
  else if(G.age==='debut'&&G.savoirs.length>=8){ G.age='essor'; note('Votre civilisation entre en plein essor.'); }
  else if(G.age==='essor'&&G.savoirs.length>=17&&rang()>=3){ G.age='apogee'; note('Votre civilisation atteint son apogée.'); }
  else if(G.age==='apogee'&&(G.joie<40||G.ord<30)&&hasard()<.12){ G.age='declin'; note('Les fissures apparaissent : votre civilisation entre en déclin.'); }
  // relations
  for(const c of connus()) if(c.maitre==null){
    if(!c.lien&&!a('parole.3')&&Math.abs(c.conf)>10&&G.cycle%2) c.conf-=Math.sign(c.conf);
    if(Math.abs(c.conf)>35) c.humeur=clamp(c.humeur+Math.sign(c.conf),-50,50); // un peuple agressif peut s'adoucir, et l'inverse
    if(c.dons&&G.cycle%5===0) c.dons--;
    if(c.q){ if(c.q.t==='guerre'){ const o=G.civs[c.q.cible]; if(o.maitre!=null){ G.effets=[]; tenirPromesse(c); } } if(c.q&&c.q.fin<=G.cycle){ c.q=null; bouge(c,-15); note('Vous n’avez pas tenu votre promesse envers les '+c.n+'.'); } }
    if(c.lien==='guerre'&&c.force<9&&hasard()<.1) c.force++;
    if(['commerce','alliance'].includes(c.lien)&&c.conf<(c.lien==='alliance'?15:-10)){ note('Les '+c.n+' rompent votre accord : la confiance n’y est plus.'); c.lien=null; }
    if(c.lien==='federe'&&c.conf<25){ c.lien='alliance'; note('Les '+c.n+' quittent votre fédération.'); prestige(-8); }
    if(c.lien==='vassal'&&c.conf<-35&&hasard()<.25){ c.lien='guerre'; c.force+=3; note('Vos vassaux, les '+c.n+', se révoltent !'); }
  }
  const am=vivants().filter(c=>['alliance','federe'].includes(c.lien)); // deux amis qui se détestent : tension
  for(const x of am) for(const y of am) if(x.i<y.i&&rel(x,y)<-40){ x.conf-=2; y.conf-=2; if(G.cycle%3===0) note(`Vos amis les ${x.n} et les ${y.n} se déchirent. Une médiation s’impose.`); }
  suivreCible(); nouvellesDuMonde(); cycleFlotte(); extremes(); if(G.file.length<2) evenements();
  G.act=actionsMax(); G.essais=essaisMax(); G.rapport={g,l:G.news.slice()}; G.effets=[]; verifier();
}
function extremes(){ // une jauge au bout de sa course réclame une décision
  for(const [k,v] of [['san',G.san],['ord',G.ord],['ard',G.ard],['joie',G.joie]]){ const id=v<=8&&k!=='joie'?`x_${k}0`:v>=92?`x_${k}1`:null; if(id&&!(G.ext[id]>G.cycle-6)){ G.ext[id]=G.cycle; scene(id); return; } }
}
function evenements(){
  const su=G.plus.find(x=>x.c<=G.cycle); if(su){ G.plus=G.plus.filter(x=>x!==su); scene(su.id); return; }
  const dv=Object.keys(G.actes).filter(v=>G.actes[v]>=8*(G.doct.length+1)&&!G.propose.includes(v)).sort((x,y)=>G.actes[y]-G.actes[x])[0]; if(dv&&G.doct.length<3){ G.propose.push(dv); scene('doc_'+dv); return; }
  const dur=poids('peur');
  // les peuples agressifs avancent leurs pions
  const libre=vivants(); const ag=libre.filter(c=>(c.humeur<-20||c.hegemon&&c.humeur<0)&&!['alliance','federe','vassal'].includes(c.lien));
  if(G.cycle>9+(G.arrivee||0)&&libre.length>5&&ag.length&&hasard()<.12){ const x=ag.sort((p,q)=>q.force-p.force)[de(Math.min(2,ag.length))], y=libre.filter(o=>o!==x&&!o.p&&rel(o,x)<-10&&o.force<x.force).sort((p,q)=>rel(p,x)-rel(q,x))[0];
    if(y){ if(['alliance','federe','vassal'].includes(y.lien)){ if(!a('arme.9')){ x.vu=true; scene('secours',{c:y.i,c2:x.i,m:null}); return; } }
      else { y.maitre=x.i; y.lien=null; x.force+=1; if(x.vu||y.vu) note(`Les ${x.n} ont conquis les ${y.n}.`); else note('Une rumeur : quelque part, un peuple vient de tomber.'); } } }
  const men=connus().filter(c=>c.maitre==null&&(c.lien==='guerre'||(c.conf<-45&&c.humeur<0&&!c.lien)));
  if(men.length&&G.cycle>3&&hasard()<.2*dur){ const c=tire(men); c.lien='guerre'; scene('raid',{c:c.i,m:null}); return; }
  const h=connus().filter(c=>c.maitre==null&&!c.lien&&c.conf<-12&&c.humeur<0); if(h.length&&hasard()<.1*dur){ scene('ultimatum',{c:tire(h).i,m:null}); return; }
  const f=connus().filter(c=>c.maitre==null&&!c.lien&&c.conf>28); if(f.length&&hasard()<.14){ scene('offre',{c:tire(f).i,m:null}); return; }
  if(G.phase===2&&hasard()<.16){ scene(piocher('inter')); return; }
  if(hasard()<.5){ if(G.pop===1){ const l=['s_seul','m_signal','r_songe','r_dette','m_revenant','m_porteseule'].filter(k=>(G.porte||!D.scenes[k].porte&&k!=='s_seul')&&!G.vus.includes(k)); if(l.length){ G.vus.push(l[0]); scene(l[0]); } else if(hasard()<.3) scene('m_signal'); } else scene(piocher('maison')); }
}
function verifier(){
  if(G.fin) return;
  if(G.joie<=0){ if(G.pop===1){ G.fin='seul'; return; } if(!G.file.some(s=>s.id==='crise')){ G.crises++; if(G.crises>=3){ G.fin='chaos'; return; } G.joie=1; scene('crise'); } }
}
const membres = ()=>vivants().filter(c=>c.lien==='federe').length, vassaux=()=>vivants().filter(c=>c.lien==='vassal').length;
function buts(){ const v=vivants().length, q=Math.max(4,Math.ceil(v*.5)), u=Math.max(4,Math.ceil(v*.6)), P=puissances();
  const l = G.phase===2 ? [
   {id:'concile',n:'Réunir le Concile des galaxies',d:'Gagner l’alliance de trois grandes puissances.',x:[['Grandes puissances alliées ou fédérées',P.filter(p=>['alliance','federe'].includes(p.lien)).length,3]]},
   {id:'dominion',n:'Régner sur les galaxies',d:'Faire plier trois grandes puissances.',x:[['Grandes puissances vassales',P.filter(p=>p.lien==='vassal').length,3]]},
   {id:'omniscience',n:'Tout savoir',d:'Maîtriser l’arbre entier, sans exception.',x:[['Savoirs acquis',G.savoirs.length,total()]]}
  ] : [
   {id:'republique',n:'Fonder la République',d:'Fédérer la moitié des peuples libres, rang Arbitres.',x:[['Peuples fédérés',membres(),q],['Prestige',G.prest,D.rangs[4][1]]]},
   {id:'empire',n:'Unifier la galaxie',d:'Placer la majorité des peuples sous votre autorité, vassaux surtout.',x:[['Vassaux et fédérés',membres()+vassaux(),u],['Vassaux',vassaux(),Math.ceil(u/2)],['Prestige',G.prest,D.rangs[4][1]]]},
   {id:'transcendance',n:'Quitter la matière',d:'Un peuple au bon moral, sage, qui a tout vu.',x:[['Savoir « Transcendance »',a('memoire.10')?1:0,1],['Moral',Math.round(G.joie),70],['Savoirs acquis',G.savoirs.length,65],['Mondes visités',G.visites,30]]}
  ];
  return l.map(b=>({...b,fait:G.gagne===b.id||(G.gagne2||[]).includes(b.id),ok:b.x.every(k=>k[1]>=k[2])})); }
function conclure(id){ if(buts().find(b=>b.id===id&&b.ok&&!b.fait)){ G.fin=id; return true; } return false; }
function continuer(){ if(G.phase===2) (G.gagne2=G.gagne2||[]).push(G.fin); else G.gagne=G.fin; G.fin=null; }
