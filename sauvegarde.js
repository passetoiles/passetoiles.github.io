/* SAUVEGARDE. Trois filets : 1. en ligne, un document par partie, rangé sous son code ; 2. dans le navigateur ; 3. une copie de secours en texte.
   G.rev augmente à chaque geste : entre deux copies d'une même partie, la plus avancée gagne toujours. */
const CLE='passeurs-1', PRE='passeurs-p-', parties={}; let sauveOK=true;
const nuage={etat:'cherche',db:null,lus:new Set(),attente:new Set(),occupe:false,minuteur:null};
const MOTS=['NOVA','COMETE','ORION','PULSAR','ECLIPSE','AURORE','ZENITH','SOLEIL','SATURNE','GALAXIE','METEORE','ORBITE','COSMOS','LYRE','PHENIX','HORIZON','NEBULA','PORTE','RELIQUE','LIBELLULE'];
const BASE=window.PASSEURS_BASE||''; // adresse de la base en ligne, seulement pour la version hors de Claude (itch.io)
function nouveauCode(){ let c; do c=MOTS[Math.floor(Math.random()*MOTS.length)]+'-'+(BASE?100000+Math.floor(Math.random()*900000):1000+Math.floor(Math.random()*9000)); while(Object.values(parties).some(g=>g.code===c)); return c; }
const normCode=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/[^A-Z0-9]+/g,'').replace(/^([A-Z]+)(\d+)$/,'$1-$2');
const rev=g=>g.rev||0;
const lirePartie=j=>{ const g=typeof j==='string'?JSON.parse(j):j; return g&&g.v===1?migrer(g):null; };
function local(g){ try{ localStorage.setItem(PRE+g.id,JSON.stringify(g)); sauveOK=true; }catch(e){ sauveOK=false; } }
function ecrire(g){ if(!g.code) g.code=nouveauCode(); parties[g.id]=g; local(g); nuage.attente.add(g.id); programmer(); }
const traces={}, trace=g=>{ const {rev:_,joue:__,...r}=g; return JSON.stringify(r); };
const memo=()=>{ const t=trace(G); if(traces[G.id]===t) return; traces[G.id]=t; G.joue=Date.now(); G.rev=rev(G)+1; ecrire(G); }; // regarder un écran ne compte pas comme un geste
const listeParties=()=>Object.values(parties).sort((x,y)=>(y.joue||0)-(x.joue||0));
function chargerParties(){
  try{
    for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(k.startsWith(PRE)) try{ const g=lirePartie(localStorage.getItem(k)); if(g) parties[g.id]=g; }catch(e){ console.error(e); } }
    const v=localStorage.getItem(CLE);
    if(v){ const g=lirePartie(v); if(g){ g.id='1'; if(!parties['1']) ecrire(g); if(localStorage.getItem(PRE+'1')) localStorage.removeItem(CLE); } }
  }catch(e){}
}
/* ---- En ligne ---- */
/* Hors de Claude : même usage que la base de l'artifact, mais sur Firebase Realtime Database. Personne ne peut lister les parties : on ne lit que celles dont on a le code. */
function baseWeb(u){ u=u.replace(/\/+$/,'');
  const appel=async(chemin,o={})=>{ const r=await fetch(u+'/'+chemin+'.json',{...o,signal:AbortSignal.timeout(12000)}); if(!r.ok) throw Object.assign(new Error('base '+r.status),{code:r.status}); return r.json(); };
  const doc=chemin=>({ get:async()=>{ const d=await appel(chemin); return {exists:d!==null,data:()=>d}; },
    set:d=>{ const body=JSON.stringify(d); return appel(chemin,{method:'PUT',body,keepalive:document.visibilityState==='hidden'&&new Blob([body]).size<60000}); },
    delete:()=>appel(chemin,{method:'DELETE'}) });
  return { doc, collection:nom=>({ get:async()=>({docs:(await Promise.all(Object.values(parties).filter(g=>g.code).map(g=>doc(nom+'/'+g.code).get()))).filter(s=>s.exists)}) }) };
}
function programmer(delai=1200){ if(!nuage.db){ statut(); return; } clearTimeout(nuage.minuteur); nuage.minuteur=setTimeout(envoyer,delai); statut(); }
async function envoyer(){ // une seule écriture à la fois
  if(!nuage.db||nuage.occupe||!nuage.attente.size) return; nuage.occupe=true; clearTimeout(nuage.minuteur); let rate=false;
  for(const id of [...nuage.attente]){ const g=parties[id]; nuage.attente.delete(id); if(!g) continue;
    try{
      const ref=nuage.db.doc('parties/'+g.code);
      if(!nuage.lus.has(g.code)){ const s=await ref.get(); if(s.exists){ const d=s.data(); if(d.id!==g.id){ g.code=nouveauCode(); nuage.attente.add(id); continue; } if(d.rev>rev(g)){ adopter(d); continue; } } nuage.lus.add(g.code); }
      await ref.set({id:g.id,rev:rev(g),nom:g.nom,cycle:g.cycle,joue:g.joue||0,j:JSON.stringify(g)});
    }catch(e){ console.error('sauvegarde en ligne',e&&e.code); nuage.lus.delete(g.code); nuage.attente.add(id); rate=true; break; }
  }
  nuage.occupe=false; nuage.etat=rate?'panne':'ok'; statut(); if(nuage.attente.size) nuage.minuteur=setTimeout(envoyer,rate?8000:300); else if(BASE) suivreCompte();
}
function adopter(d){ // une copie en ligne plus avancée remplace la nôtre
  let g; try{ g=lirePartie(d.j); }catch(e){ return null; } if(!g) return null; const moi=parties[g.id]; if(moi&&rev(moi)>=rev(g)) return moi;
  parties[g.id]=g; local(g); nuage.lus.add(g.code); if(G&&G.id===g.id&&ecran==='jeu'){ G=g; videPorte(); feuille=null; rafraichir(); } return g;
}
async function connecter(){
  const t=setTimeout(()=>{ if(nuage.etat==='cherche'){ nuage.etat='lent'; statut(); } },10000);
  try{ nuage.db=BASE?baseWeb(BASE):window.claude&&window.claude.use?await window.claude.use('db'):null; }catch(e){ nuage.db=null; }
  if(!nuage.db){ clearTimeout(t); nuage.etat='absent'; rafraichir(); return; }
  await relire(); clearTimeout(t); if(BASE){ await ouvrirLien(); inviterCompte(); try{ navigator.storage.persist(); }catch(e){} }
}
/* Lien direct vers une partie : adresse#CODE */
const lienPartie=c=>location.origin+location.pathname+'#'+c;
async function ouvrirLien(){ const c=normCode(decodeURIComponent(location.hash.slice(1))); if(!/^[A-Z]+-\d+$/.test(c)) return; history.replaceState(null,'',location.pathname+location.search); const r=await retrouver(c); if(r.id) ACT.reprendre(r.id); else { ecran='accueil'; feuille={t:'code',v:c,e:r.erreur}; } dessine(); }
if(BASE) addEventListener('hashchange',()=>{ if(nuage.db) ouvrirLien(); });
async function relire(){
  try{ if(BASE) await synchroCompte(); const q=await nuage.db.collection('parties').get(); q.docs.forEach(s=>adopter(s.data())); nuage.etat='ok'; const enLigne=new Map(q.docs.map(s=>[s.data().id,s.data().rev]));
    for(const g of Object.values(parties)) if(!enLigne.has(g.id)||enLigne.get(g.id)<rev(g)){ if(!g.code) g.code=nouveauCode(); nuage.attente.add(g.id); }
    if(nuage.attente.size) programmer(100); else if(BASE) suivreCompte();
  }catch(e){ console.error('lecture en ligne',e&&e.code); nuage.etat='panne'; setTimeout(relire,8000); }
  rafraichir();
}
async function effacerPartie(id){ const g=parties[id]; if(BASE&&g) oublierPartie(g.code); delete parties[id]; nuage.attente.delete(id); try{ localStorage.removeItem(PRE+id); }catch(e){} if(nuage.db&&g&&g.code) try{ await nuage.db.doc('parties/'+g.code).delete(); }catch(e){ console.error(e); } }
const rafraichir=()=>{ if(!(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName))&&!anim) dessine(); else statut(); };
const texteStatut=()=>nuage.etat==='absent'?(sauveOK?'Sur cet appareil seulement':'Pas enregistrée'):nuage.etat==='panne'||nuage.etat==='lent'?'En ligne : nouvel essai…':nuage.etat==='cherche'?'Connexion…':nuage.attente.size||nuage.occupe?'Enregistrement…':'Enregistrée en ligne';
function statut(){ document.querySelectorAll('.statut').forEach(e=>{ e.textContent=texteStatut(); e.dataset.e=nuage.etat; }); }
addEventListener('visibilitychange',()=>{ if(document.visibilityState==='hidden') envoyer(); else if(nuage.db&&(nuage.etat==='panne'||BASE&&!nuage.occupe&&!nuage.attente.size)) relire(); }); addEventListener('pagehide',()=>envoyer());
/* ---- Copie de secours : toute la partie dans un texte ---- */
const b64=u=>{ let s=''; for(let i=0;i<u.length;i+=8192) s+=String.fromCharCode(...u.subarray(i,i+8192)); return btoa(s); };
async function passer(u,flux){ return new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(flux)).arrayBuffer()); }
async function copieSecours(g){ const u=new TextEncoder().encode(JSON.stringify(g)); return typeof CompressionStream==='undefined'?'PE0.'+b64(u):'PE1.'+b64(await passer(u,new CompressionStream('gzip'))); }
async function lireSecours(t){ t=t.replace(/\s+/g,''); let u=Uint8Array.from(atob(t.slice(4)),c=>c.charCodeAt(0)); if(t.startsWith('PE1.')) u=await passer(u,new DecompressionStream('gzip')); return lirePartie(new TextDecoder().decode(u)); }
/* Retrouver une partie par son code court, ou par une copie de secours. Rend {id} ou {erreur}. */
async function retrouver(t){
  t=t.trim(); if(!t) return {erreur:'Écrivez un code.'};
  if(/^PE[01]\./.test(t)) try{ const g=await lireSecours(t); if(!g||!g.id||!Array.isArray(g.mondes)) throw 0; const moi=parties[g.id]; if(moi&&rev(moi)>rev(g)) return {id:g.id,note:'Votre partie est déjà plus avancée que cette copie.'}; ecrire(g); return {id:g.id}; }catch(e){ return {erreur:'Cette copie est incomplète. Vérifiez qu’elle a été collée en entier.'}; }
  const c=normCode(t), l=Object.values(parties).find(g=>g.code===c); if(l){ if(BASE&&nuage.db) try{ const s=await nuage.db.doc('parties/'+c).get(); if(s.exists) adopter(s.data()); }catch(e){} return {id:l.id}; } // l'autre appareil a pu avancer
  if(!nuage.db) return {erreur:'La sauvegarde en ligne n’est pas joignable pour le moment.'};
  try{ const s=await nuage.db.doc('parties/'+c).get(); if(!s.exists) return {erreur:`Aucune partie avec le code ${/^[A-Z]+-\d+$/.test(c)?c:'indiqué'}.`}; const g=adopter(s.data()); if(BASE&&g) suivreCompte(); return g?{id:g.id}:{erreur:'Cette partie est illisible.'}; }catch(e){ return {erreur:'La sauvegarde en ligne ne répond pas. Réessayez.'}; }
}
