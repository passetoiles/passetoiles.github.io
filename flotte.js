/* FLOTTE : vaisseaux, voyages dans les coins de la galaxie, secours. Et la difficulté de départ. */
const centreZone = z=>[60+120*(z%3),63+127*Math.floor(z/3)];
const zoneDe = m=>Math.min(2,Math.floor(m.x/120))+3*Math.min(2,Math.floor(m.y/127));
const zone = z=>G.zones[z]||(G.zones[z]={n:0,r:entre(3,5),d:entre(0,3)});
const nefsDe = x=>x?G.flotte.filter(n=>x.nefs.includes(n.i)):[];
const nomMission = x=>{ const l=nefsDe(x); return l.length?`« ${l[0].n} »`:'votre navire'; };
const forceMission = x=>forceNefs(nefsDe(x))*(1+Math.max(0,stat('force'))*.05);
const aCargo = id=>nefsDe(G.missions.find(x=>x.id===id)).some(n=>n.t==='cargo');
const naval = ()=>G.age!=='debut'||stat('nef')>0||G.flotte.length>0;
const maxNefs = ()=>Math.min(12,3+Math.max(0,stat('nef')));
function lancer(t){ const l=D.nomsNef.filter(n=>!G.flotte.some(x=>x.n===n)); const n={i:G.nid++,t,n:l.length?tire(l):'Le Numéro '+G.nid,coque:3,et:'port'}; G.flotte.push(n); return n; }
function premiereFlotte(){ if(G.age==='debut'&&!stat('nef')) return; lancer('eclaireur'); if(G.age==='apogee'){ lancer('guerre'); lancer('cargo'); } if(G.age==='declin') G.flotte[0].coque=1; }
function construire(t){ const k=D.nefs[t]; if(!k||!naval()||G.or<k.or||G.flotte.length+G.chantier.length>=maxNefs()) return false; G.or-=k.or; G.chantier.push({t,reste:Math.max(1,k.dur-(G.qual===0?1:0))}); return true; }
const dureeVol = (z,l)=>{ const o=G.mondes[G.chez],[x,y]=centreZone(z), v=Math.min(...l.map(n=>D.nefs[n.t].v)); return clamp(Math.round(Math.hypot(o.x-x,o.y-y)/(45+30*v+Math.min(60,stat('nef')*8))),1,4); };
function envoyerFlotte(z,ids){ const l=G.flotte.filter(n=>ids.includes(n.i)&&n.et==='port'); if(!l.length||G.act<1||G.exp||G.file.length) return false; G.act--; l.forEach(n=>n.et='vol'); const d=dureeVol(z,l); G.missions.push({id:G.nid++,z,nefs:l.map(n=>n.i),et:'aller',reste:d,d,fait:0}); return true; }
function rappeler(id){ const x=G.missions.find(x=>x.id===id); if(x&&['aller','zone'].includes(x.et)){ x.reste=x.et==='aller'?Math.max(1,x.d-x.reste):x.d; x.et='retour'; } }
function detruire(l,x){ for(const n of l){ G.flotte=G.flotte.filter(k=>k!==n); if(x) x.nefs=x.nefs.filter(i=>i!==n.i); note(`${n.n} a disparu avec son équipage.`); G.effets.push(`${n.n} est perdu.`); G.joie=clamp(G.joie-4,0,100); } if(x&&!x.nefs.length) G.missions=G.missions.filter(k=>k!==x); }
function cycleFlotte(){
  for(const c of [...G.chantier]) if(--c.reste<=0){ G.chantier=G.chantier.filter(k=>k!==c); note('Nouveau navire à quai : '+lancer(c.t).n+'.'); }
  for(const n of aQuai()) if(n.coque<3) n.coque++;
  for(const x of [...G.missions]){
    if(x.et==='bloque'){ if(--x.fin<=0){ const l=nefsDe(x); note('Personne n’est venu à temps.'); detruire(l,x); } else if(x.fin===3) note(`${nomMission(x)} ne tiendra plus que 3 cycles. Il faut aller les chercher.`); continue; }
    if(x.et==='retour'){ if(--x.reste<=0){ nefsDe(x).forEach(n=>n.et='port'); note(nomMission(x)+' est de retour à quai.'); G.missions=G.missions.filter(k=>k!==x); } continue; }
    if(x.et==='aller'){ if(--x.reste<=0){ x.et='zone'; arriver(x); } continue; }
    if(++x.fait>=(nefsDe(x).some(n=>n.t==='eclaireur')?3:2)){ x.et='retour'; x.reste=x.d; } else arriver(x);
  }
}
const pese = l=>{ let t=l.reduce((s,k)=>s+D.scenes[k].p/(1+2*(G.compte[k]||0)),0)*hasard(); for(const k of l){ t-=D.scenes[k].p/(1+2*(G.compte[k]||0)); if(t<=0) return k; } return l[l.length-1]; };
function arriver(x){ // ce que la flotte trouve dans ce coin du ciel
  const z=zone(x.z); z.n++; const en=G.missions.find(k=>k!==x&&k.et==='bloque'&&k.z===x.z); if(en){ scene('v_secours2',{f:en.id,m:null}); return; }
  const V=Object.keys(D.scenes).filter(k=>D.scenes[k].l==='vol'), H=vivants().filter(c=>(c.lien==='guerre'||c.vu&&c.conf<-15&&!c.lien)&&!c.p), ici=H.filter(c=>zoneDe(G.mondes[c.m])===x.z);
  const danger=.16+.09*z.d+(ici.length?.2:0)+[-.06,-.03,0,.04,.08][G.diff]; let k;
  if(hasard()<danger){ k=pese(V.filter(k=>D.scenes[k].dur&&(!D.scenes[k].ch||ici.length))); const c=D.scenes[k].ch?tire(ici):null; G.compte[k]=(G.compte[k]||0)+1; scene(k,{f:x.id,m:null,c:c?c.i:null}); return; }
  if(z.r<=0){ const o=10+de(20); G.or+=o; note(`${nomMission(x)} ne trouve plus rien de neuf dans ce coin du ciel, sauf ${o} or de ferraille.`); return; }
  z.r--; k=pese(V.filter(k=>!D.scenes[k].dur&&(!D.scenes[k].race||G.races<4*(G.gal+1)))); G.compte[k]=(G.compte[k]||0)+1; scene(k,{f:x.id,m:null});
}
function mondeSansPorte(z,vide){ // un monde que nulle Porte ne dessert
  let l=G.mondes.filter(m=>!m.porte&&!m.chez&&!m.vu&&!m.route&&m.civ==null&&(z==null||zoneDe(m)===z)), m=l.length?tire(l):null;
  if(!m){ ajouterMondes(1); m=G.mondes[G.mondes.length-1]; m.porte=false; if(m.b==='espace'){ m.b=tire(['nuages','cristal','jungle','glace']); delete m.esp; }
    if(z!=null){ const [x,y]=centreZone(z); let k=0; do{ m.x=Math.round(clamp(x+(hasard()-.5)*100,16,344)); m.y=Math.round(clamp(y+(hasard()-.5)*106,16,364)); }while(++k<40&&G.mondes.some(o=>o!==m&&Math.hypot(o.x-m.x,o.y-m.y)<13)); }
    if(!vide) m.saga={id:tire(D.sagas).id,n:0,k:0}; }
  m.route=true; return m;
}
function nouvelleRace(z){ const m=mondeSansPorte(z,true); m.saga=null; const i=G.civs.length, h=tire([-38,-30,-8,12,20,25]), tech=entre(1,5), ax=melange([['paix','force'],['savoir','foi'],['honneur','ruse'],['liberte','ordre'],['partage','profit']]);
  const c=complementCiv({i,n:nom(),e:de(D.especes.length),k:tire(D.teintes),m:m.i,tech,force:Math.round(1+tech*1.2+hasard()*3+(h<-20?3:0)),humeur:h,val:[tire(ax[0]),tire(ax[1])],su:0,conf:clamp(Math.round(h*.6),-40,20),vu:false,lien:null,maitre:null,dons:0,specialite:tire(D.toile),aide:0});
  m.civ=i; G.civs.push(c); G.civs.forEach(o=>{ if(o!==c) setRel(c,o,entre(-30,40)); }); G.races++; return c; }
function effetsVol(f,s){
  const E=G.effets, x=G.missions.find(k=>k.id===s.f), l=nefsDe(x);
  if(f.vestige){ const r=D.vestiges.map((_,i)=>i).filter(i=>!G.vestiges.includes(i)); if(r.length){ const i=tire(r); G.vestiges.push(i); E.push(`Savoir perdu retrouvé : ${D.vestiges[i][0]}. ${D.vestiges[i][1]}`); if(D.vestiges[i][2].prest) prestige(D.vestiges[i][2].prest); } else { G.or+=120; E.push('Vous connaissiez déjà tout cela : +120 or'); } }
  if(f.nef){ const n=lancer(f.nef); E.push(`${n.n} rejoint votre flotte (${D.nefs[f.nef].n.toLowerCase()}).`); }
  if(!x) return;
  if(f.monde){ const m=mondeSansPorte(x.z); E.push(`Monde sans Porte découvert : ${m.n}. Vos navires savent y aller.`); }
  if(f.race){ const c=nouvelleRace(x.z); E.push(`Un peuple sans Porte : les ${c.n}, sur ${G.mondes[c.m].n}.`); rencontrer(c); }
  if(f.coque&&l.length){ const n=l.sort((a,b)=>b.coque-a.coque)[0]; n.coque-=f.coque; if(f.bloque) n.coque=Math.max(1,n.coque); if(n.coque<=0) detruire([n],x); else E.push(`${n.n} est abîmé.`); }
  if(f.perte) detruire(f.perte>l.length?l:l.slice(0,f.perte),x);
  if(f.bloque&&G.missions.includes(x)){ const [cx,cy]=centreZone(x.z), p=G.mondes.filter(m=>m.porte&&!m.chez&&m.b!=='espace'&&!D.climat[m.b].includes('vide')).sort((a,b)=>Math.hypot(a.x-cx,a.y-cy)-Math.hypot(b.x-cx,b.y-cy))[0]; x.et='bloque'; x.fin=9; x.m=p.i; p.adrOk=true;
    E.push(`${nomMission(x)} est bloqué sur ${p.n}. Son équipage envoie l’adresse de la Porte. Vous avez 9 cycles pour aller l’aider, par la Porte ou avec d’autres navires.`); note(`${nomMission(x)} est bloqué sur ${p.n}.`); }
  if(f.retour&&G.missions.includes(x)){ x.et='retour'; x.reste=x.d; E.push('La flotte prend le chemin du retour.'); }
}
function secourir(id,garder){ const x=G.missions.find(k=>k.id===id); if(!x) return; const n=nomMission(x);
  if(garder){ nefsDe(x).forEach(k=>k.coque=Math.max(1,k.coque)); x.et='retour'; x.reste=1; G.effets.push(n+' rentre à la maison.'); }
  else { G.flotte=G.flotte.filter(k=>!x.nefs.includes(k.i)); G.missions=G.missions.filter(k=>k!==x); G.effets.push('L’équipage est sauvé, le navire est abandonné.'); } }

/* ---- Difficulté de départ ---- */
function difficulte(){
  const plus=[], moins=[]; let s=0; const p=(d,t)=>{ s+=d; if(t) (d<0?plus:moins).push(t); }, f=maForce();
  p(...{debut:[2.5,'Tout reste à découvrir : une action de moins par cycle'],essor:[-.5,null],apogee:[-3,'Une civilisation à son sommet, avec sa flotte'],declin:[3.5,'Un déclin à remonter, cycle après cycle']}[G.age]);
  p([2,1,0,-1,-2][G.richesse],['Les caisses sont vides','Peu d’or',null,'De l’or d’avance','Une fortune'][G.richesse]);
  if(f>=6) p(-1.5,'Une armée respectée'); else if(f<3) p(1,'Presque aucune défense');
  if(G.pop===1) p(2.5,'Une seule personne pour tout faire'); else if(G.pop<1e4) p(1,'Un tout petit peuple');
  const P=D.portes[G.etatPorte].id, H=D.heritages[G.heritage].id; if(P==='absente') p(1.5,'Aucune Porte'); if(P==='abimee') p(.5,'Une Porte fissurée');
  if(H==='ennemi') p(1.5,'Un ennemi juré'); if(H==='redoutes') p(1,'Une mauvaise réputation'); if(H==='dette') p(.5,'Une dette à payer'); if(H==='proteges') p(-1.5,'Un peuple protecteur'); if(H==='legende') p(-1,'Une légende qui ouvre les portes'); if(H==='gardiens') p(-1,'De vieilles cartes');
  if(G.joie<35) p(1,'Un peuple au bord de la révolte'); if(G.joie>70) p(-.5,'Un peuple heureux');
  const q=D.qualites[G.qual], d=D.defauts[G.def]; s+=q[4]+d[4]; plus.push('Qualité : '+q[0].toLowerCase()); moins.push('Défaut : '+d[0].toLowerCase());
  return {n:s<=-3?0:s<=0?1:s<=3?2:s<=6?3:4,s,plus,moins};
}
const decrire = s=>{ const x=D.scenes[s.id].x; return texte(Array.isArray(x)?x[s.k||0]||x[0]:x,s); }; // un récit se souvient du choix précédent
