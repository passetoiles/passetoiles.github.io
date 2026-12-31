/* COMPTE (hors de Claude seulement). Un pseudo et un mot de passe retrouvent toutes les parties d'un joueur.
   Rien à installer côté base : la liste des codes est rangée dans parties/<CLÉ>, et la clé est calculée à partir du pseudo et du mot de passe (67 bits).
   Le mot de passe n'est ni gardé ni envoyé. Conséquence : perdu, il ne se retrouve pas ; les codes des parties marchent toujours. */
const CLE_COMPTE='passeurs-compte', VU_COMPTE='passeurs-compte-vu';
let compte=null; try{ compte=JSON.parse(localStorage.getItem(CLE_COMPTE)||'null'); }catch(e){}
const connus_=new Set(); // codes déjà notés en ligne dans le compte
const garderCompte=()=>{ try{ compte?localStorage.setItem(CLE_COMPTE,JSON.stringify(compte)):localStorage.removeItem(CLE_COMPTE); }catch(e){} };
const normPseudo=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'');
async function cleCompte(pseudo,mdp){
  const e=new TextEncoder(), k=await crypto.subtle.importKey('raw',e.encode(mdp.normalize('NFC').trim()),'PBKDF2',false,['deriveBits']);
  const u=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:e.encode('passeurs-etoiles:'+normPseudo(pseudo)),iterations:300000},k,256));
  let n=0n; for(const x of u) n=n*256n+BigInt(x); let l=''; for(let i=0;i<10;i++){ l+=String.fromCharCode(65+Number(n%26n)); n/=26n; } return l+'-'+String(n%1000000n).padStart(6,'0');
}
const docCompte=()=>nuage.db.doc('parties/'+compte.cle);
const lireCompte=s=>{ const o={codes:[],effaces:[],rev:0}; if(s.exists) try{ const d=s.data(), j=JSON.parse(d.j); o.rev=d.rev; o.codes=j.codes||[]; o.effaces=j.effaces||[]; }catch(e){} return o; };
const ecrireCompte=o=>docCompte().set({id:'compte',rev:o.rev+1,nom:compte.pseudo.slice(0,30),joue:Date.now(),j:JSON.stringify({v:'compte',codes:o.codes,effaces:o.effaces.slice(-200)})});
let synchro_=null, aEffacer=new Set();
/* Met d'accord ce téléphone et le compte : parties manquantes ramenées, parties d'ici ajoutées, parties effacées ailleurs retirées. */
function synchroCompte(){ return synchro_||(synchro_=synchroniser().finally(()=>{ synchro_=null; })); }
async function synchroniser(essai=0){
  if(!compte||!nuage.db) return; const moi=compte.cle, o=lireCompte(await docCompte().get()); if(!compte||compte.cle!==moi) return;
  const codes=new Set(o.codes), effaces=new Set([...o.effaces,...aEffacer]);
  for(const g of Object.values(parties)) if(g.code&&effaces.has(g.code)){ if(G&&G.id===g.id&&ecran==='jeu'){ effaces.delete(g.code); continue; } delete parties[g.id]; nuage.attente.delete(g.id); try{ localStorage.removeItem(PRE+g.id); }catch(e){} }
  effaces.forEach(c=>codes.delete(c));
  const ici=new Set(Object.values(parties).map(g=>g.code));
  await Promise.all([...codes].filter(c=>!ici.has(c)).map(async c=>{ const s=await nuage.db.doc('parties/'+c).get(); if(!compte||compte.cle!==moi) return; if(s.exists) adopter(s.data()); else codes.delete(c); }));
  if(!compte||compte.cle!==moi) return;
  for(const g of Object.values(parties)) if(g.code&&!nuage.attente.has(g.id)&&(nuage.lus.has(g.code)||nuage.etat==='ok')) codes.add(g.code);
  const n={rev:o.rev,codes:[...codes],effaces:[...effaces]}, pareil=(a,b)=>a.length===b.length&&a.every(x=>b.includes(x));
  if(!pareil(n.codes,o.codes)||!pareil(n.effaces,o.effaces)) try{ await ecrireCompte(n); }catch(e){ if(e.code===401&&essai<3) return synchroniser(essai+1); throw e; } // un autre téléphone vient d'écrire : on relit
  aEffacer.clear(); connus_.clear(); n.codes.forEach(c=>connus_.add(c));
}
const suivreCompte=()=>{ if(compte&&nuage.db&&(aEffacer.size||Object.values(parties).some(g=>g.code&&!nuage.attente.has(g.id)&&!connus_.has(g.code)))) synchroCompte().catch(e=>console.error('compte',e&&e.code)); };
const oublierPartie=c=>{ if(!compte||!c) return; aEffacer.add(c); connus_.delete(c); suivreCompte(); };
/* Rend un message d'erreur, ou rien si tout va bien. */
async function entrerCompte(pseudo,mdp,creer){
  pseudo=pseudo.trim(); if(normPseudo(pseudo).length<2) return 'Choisissez un pseudo d’au moins 2 lettres ou chiffres.'; if(mdp.trim().length<6) return 'Le mot de passe doit avoir au moins 6 caractères.';
  if(!nuage.db) return 'La sauvegarde en ligne n’est pas joignable pour le moment.'; let ancien=compte;
  try{
    const cle=await cleCompte(pseudo,mdp), s=await nuage.db.doc('parties/'+cle).get();
    if(creer&&s.exists) return 'Ce compte existe déjà. Touchez « Me connecter ».'; if(!creer&&!s.exists) return 'Aucun compte avec ce pseudo et ce mot de passe. Vérifiez-les, ou créez un compte.';
    if(synchro_) await synchro_.catch(()=>{}); compte={pseudo,cle}; connus_.clear(); aEffacer.clear(); if(creer) await ecrireCompte({rev:0,codes:[],effaces:[]});
    await synchroCompte(); garderCompte(); programmer(100);
  }catch(e){ console.error(e); compte=ancien; return 'La sauvegarde en ligne ne répond pas. Réessayez.'; }
}
/* Les parties du compte quittent ce téléphone, une fois sûr qu'elles sont en ligne. */
async function quitterCompte(){
  try{ await envoyer(); if(nuage.attente.size||nuage.occupe) throw 0; await synchroCompte(); }catch(e){ return 'Vos dernières actions ne sont pas encore en ligne. Attendez un instant, puis réessayez.'; }
  for(const g of Object.values(parties)) if(connus_.has(g.code)){ delete parties[g.id]; try{ localStorage.removeItem(PRE+g.id); }catch(e){} }
  compte=null; garderCompte(); connus_.clear(); G=null; ecran='accueil';
}
/* Proposé une seule fois, à la première visite. */
function inviterCompte(){ if(compte||nuage.etat!=='ok'||ecran!=='accueil'||feuille) return; try{ if(localStorage.getItem(VU_COMPTE)) return; localStorage.setItem(VU_COMPTE,'1'); }catch(e){ return; } feuille={t:'compte'}; dessine(); }
const ech=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function vCompte(croix){ const f=feuille;
  if(compte) return `<div class="tete sans"><h2>Votre compte</h2>${croix}</div><p>Connecté : <b>${ech(compte.pseudo)}</b></p><p class="petit">Toutes vos parties vous suivent. Sur un autre téléphone, connectez-vous avec le même pseudo et le même mot de passe.</p>${f.e?`<p class="verdict ko" role="alert">${f.e}</p>`:''}${btn('fermer','Continuer')}${btn('quittercompte',f.w?'Un instant…':'Me déconnecter de ce téléphone','b s',f.w)}`;
  return `<div class="tete sans"><h2>Retrouver mes parties</h2>${croix}</div><p>Un pseudo et un mot de passe suffisent pour retrouver toutes vos parties, sur n’importe quel téléphone.</p><form class="compte" onsubmit="return false"><label for="cpseudo">Pseudo</label><input id="cpseudo" name="username" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="30" value="${ech(f.p||'')}"><label for="cmdp">Mot de passe, 6 caractères au moins</label><input id="cmdp" name="password" type="password" autocomplete="current-password" maxlength="100" value="${ech(f.m||'')}"></form>${f.e?`<p class="verdict ko" role="alert">${f.e}</p>`:''}${btn('creercompte',f.w?'Un instant…':'Créer mon compte','b',f.w)}${btn('ouvrircompte',f.w?'Un instant…':'Me connecter','b s',f.w)}<p class="petit">Notez-les bien : un mot de passe perdu ne peut pas être retrouvé. N’utilisez pas celui de votre boîte mail ou d’un autre site.${Object.keys(parties).length?' Les parties déjà sur ce téléphone rejoindront ce compte.':''}</p>`;
}
