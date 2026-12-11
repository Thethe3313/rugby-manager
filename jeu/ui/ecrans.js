// Interface : écrans principaux (accueil, composition, calendrier, classement, aide)
// Écran de départ : une division à la fois (onglets)
const STARTLG=[['t14','Top 14','professionnel'],['pd2','Pro D2','professionnel'],['nat','Nationale','semi-professionnel'],['n2','Nationale 2','amateur, 2 poules'],['am','Plus bas','Fédérales, Régionales']];
function viewStart(){
  const lv=UI.startLg||'t14';
  const slots=Array.from({length:NSLOTS},(_,i)=>i+1),free=Store.firstFree(),target=+UI.newSlot||free||1;
  const sLab=m=>`<b>${m.club}</b> <span class="mut">· ${LEAGUES[m.lg]?(m.lg==='f1'&&(m.season||1)>1?'Nationale 3':LEAGUES[m.lg].name):''} · saison ${2025+(m.season||1)}-${2026+(m.season||1)} · ${fmtD(m.date,true)} · enregistrée le ${m.saved}</span>`;
  const card=(c,lg)=>{const ref={t14:62,pd2:56,nat:50,n2:45}[lg];return `<div class="c" data-a="start" data-id="${c[0]}"><b>${c[1]}</b><div class="mut">Niveau ${'★'.repeat(clamp(Math.round((c[3]-ref)/4)+1,1,5))}</div></div>`};
  return `<div class="center"><h1>🏉 Rugby Manager</h1><p class="mut">Prends en main un club, du Top 14 à la Régionale 3 : compose ton XV, choisis ta tactique, gère ton effectif, ton budget et le plafond salarial. Effectifs réels de la saison 2026-27 (notes estimées).</p>
  <div class="card"><h2>Mes parties</h2>${slots.map(s=>{const m=Store.meta[s];return `<div class="row" style="padding:6px 0;border-bottom:1px solid var(--line)"><b>Emplacement ${s}</b> ${m?`${sLab(m)} <span class="sp" style="flex:1"></span><button class="btn sm" data-a="continue" data-slot="${s}">▶ Continuer</button><button class="btn bad sm" data-a="delSlot" data-slot="${s}">Supprimer</button>`:'<span class="mut">Libre</span>'}</div>`}).join('')}
  <p class="mut">Les parties sont enregistrées dans ce navigateur (base IndexedDB : pas de limite de taille gênante). Pour les transférer ailleurs, utilise l'export dans les Réglages.</p></div>
  <p class="row">Nouvelle partie dans l'emplacement <select data-a="flt" data-k="newSlot">${slots.map(s=>`<option value="${s}" ${s===target?'selected':''}>${s}${Store.meta[s]?' (occupé : '+Store.meta[s].club+')':' (libre)'}</option>`).join('')}</select><label class="btn sec">⬆ Importer une partie (fichier)<input type="file" accept=".json,application/json" data-a="importSave" hidden></label></p>
  <h2>Nouvelle partie : choisis ta division, puis ton club</h2>
  <div class="row" style="margin-bottom:12px">${STARTLG.map(([l,n,d])=>`<button class="btn ${l===lv?'':'sec'}" data-a="startLg" data-v="${l}">${n}<span style="font-weight:400;font-size:12px;display:block;opacity:.75">${d}</span></button>`).join('')}</div>
  ${lv==='am'?amStartHTML():`<div class="clubs">${({t14:CLUBS0,pd2:PD2CLUBS,nat:NATCLUBS,n2:N2CLUBS}[lv]).map(c=>card(c,lv)).join('')}</div>`}
  <p class="mut">Conseil si tu débutes : en Top 14, prends un club du milieu de tableau (Pau, Bayonne, Lyon). En Pro D2, l'objectif est de monter en Top 14. Lis l'onglet « Rugby 101 » une fois en jeu.</p></div>`;
}
// Commencer plus bas : Fédérale 1, 2, 3 ou Régionales (clubs choisis dans une liste, poule par poule)
function amStartHTML(){
  const k=UI.amLv&&AMLV[UI.amLv]?UI.amLv:'f1',src={f1:[F1POULES,'f'],f2:[F2POULES,'g'],f3:[F3POULES,'h']}[k];
  const P=src?src[0].map((pl,pi)=>pl.map((n,i)=>[src[1]+pi+'_'+i,n])):REGPOULES[k].map(([reg,pl],pi)=>pl.map((n,i)=>[k+'_'+pi+'_'+i,n]));
  const pLab=pi=>src?`Poule ${pi+1}`:`${REGNAME[REGPOULES[k][pi][0]]} · poule ${pi+1}`;
  return `<p class="mut">Partir de tout en bas et grimper jusqu'au Top 14.</p>
  <p class="row">Division <select data-a="flt" data-k="amLv">${AMORDER.map(x=>`<option value="${x}" ${x===k?'selected':''}>${AMLV[x].name}${AMLV[x].name==='Fédérale 1'?' (Nationale 3 dès 2027-28)':''}</option>`).join('')}</select>
  <span class="mut">${src?'Vrais clubs de la saison 2026-27 ; effectifs générés.':'Vrais clubs 2026-27 des ligues de Nouvelle-Aquitaine et de Provence-Alpes-Côte d’Azur (les autres régions ne sont pas encore dans le jeu) ; effectifs générés.'} Pas de centre de formation, budget de quelques centaines de milliers d'euros au plus, joueurs simplement défrayés.</span></p>
  ${P.map((pl,pi)=>`<p class="mut" style="margin:8px 0 4px">${pLab(pi)}</p><div class="row" style="flex-wrap:wrap;gap:6px">${pl.map(([id,n])=>`<button class="btn sec sm" data-a="start" data-id="${id}">${n}</button>`).join('')}</div>`).join('')}`;
}
function viewSacked(){
  const C_=G.coach;
  if(!C_||!G.jobOffers)return `<div class="center"><h1>Licencié 😢</h1><p>Ton club est relégué en Nationale. Le conseil d'administration met fin à ton contrat.</p><button class="btn" data-a="menu">Nouvelle partie</button></div>`;
  return `<div class="center"><h1>Licencié 😢</h1><p>${ME().name} met fin à ton contrat${G.sackMid?' en cours de saison':' à la fin de la saison'}. Ton prestige d'entraîneur : <b>${Math.round(C_.prest)}</b>/100 (il baisse un peu, mais tu peux rebondir).</p>
  <div class="card"><h2>Clubs intéressés par ton profil</h2>${offersHTML()}</div><p><button class="btn sec" data-a="menu">Abandonner cette carrière (menu)</button></p></div>`;
}
// Offres d'emploi (fin de saison ou après un licenciement)
function offersHTML(){
  const o=G.jobOffers||[];if(!o.length)return '<p class="mut">Aucune offre pour l’instant.</p>';
  return `<table><tr><th>Club</th><th>Division</th><th class="n hm">Prestige demandé</th><th></th></tr>${o.map(x=>{const c=amC(x.id),rk=C(x.id)&&G.L&&G.L[x.lg]&&G.phase!=='offseason'?rankOf(x.id):0;return `<tr><td>${C(x.id)?clubLink(x.id,c.name):c.name}</td><td>${LEAGUES[x.lg]?LEAGUES[x.lg].name:''}${rk?' · '+rk+'e':''}</td><td class="n hm">${x.q}</td><td><button class="btn sm" data-a="takeJob" data-id="${x.id}">Accepter</button></td></tr>`}).join('')}</table>`;
}
const confBar=(v,l)=>`<div class="row" style="gap:8px;margin:4px 0"><span style="min-width:150px">${l}</span><div class="bar" style="flex:1;max-width:220px"><i style="width:${v}%;background:${v>=60?'var(--acc)':v>=35?'var(--acc2)':'var(--bad)'}"></i></div><b>${Math.round(v)}</b></div>`;
// Avancement des trois objectifs (accueil, onglet Carrière)
function goalsHTML(){
  const o=G.obj,m=ME();if(!o||!o.w)return '';
  const rk=rankOf(m.id),ft=finTotal(),ys=youngShare(m);
  return `<p>${rk<=o.t?'✅':'⏳'} <b>Sportif</b> (${Math.round(o.w.sp*100)} %) : ${o.l} — actuellement ${rk||'-'}e</p>
  <p>${ft>=0?'✅':'⏳'} <b>Finances</b> (${Math.round(o.w.fi*100)} %) : saison sans perte — actuellement ${ft>=0?'+':''}${fmtK(Math.round(ft))}</p>
  <p>${ys>=o.fo?'✅':'⏳'} <b>Formation</b> (${Math.round(o.w.fo*100)} %) : ${Math.round(o.fo*100)} % de titularisations aux moins de 24 ans — actuellement ${Math.round(ys*100)} %</p>`;
}
function viewCareer(){
  const C_=G.coach;if(!C_)return '';
  return `<div class="card"><h2>Ta carrière d'entraîneur</h2>
  <p>Prestige : <b>${Math.round(C_.prest)}</b>/100 <span class="mut">— il ouvre les postes des autres clubs (Top 14 : 55 à 90 selon le club, Pro D2 : 38-50, Nationale : 30, Nationale 2 : 24, Fédérales : 10-18, Régionales : 0-6). Il monte avec les bonnes saisons, les titres et les montées.</span></p>
  ${confBar(C_.board,'Confiance du président')}${confBar(C_.fans,'Supporters')}
  <p class="mut">Le président juge chaque match par rapport à ce qu'on attendait (niveau des deux équipes, terrain) et la saison sur les trois objectifs. Sous 20 en fin de saison, ou 10 en cours de saison, il te licencie. Les supporters remplissent plus ou moins le stade (billetterie) ; ils n'aiment pas voir partir les stars.</p></div>
  <div class="card"><h3>Objectifs de la saison</h3>${goalsHTML()||'<p class="mut">Fixés au début de la saison.</p>'}</div>
  ${G.phase==='offseason'&&(G.jobOffers||[]).length?`<div class="card"><h3>Offres d'autres clubs</h3><p class="mut">Tu peux rester ou changer de club avant la nouvelle saison.</p>${offersHTML()}</div>`:''}
  <div class="card"><h3>Historique</h3>${C_.hist.length?`<table><tr><th>Saison</th><th>Club</th><th>Division</th><th class="n">Rang</th><th>Bilan</th></tr>${C_.hist.map(h=>`<tr><td>${h.s}</td><td>${h.club}</td><td>${LEAGUES[h.lg]?LEAGUES[h.lg].name:''}</td><td class="n">${h.rank||'-'}</td><td>${h.sacked?'<span class="ko">licencié</span>':(h.title?'🏆 ':'')+(h.fate&&h.fate!=='maintenu'?h.fate+' · ':'')+(h.tot>.3?'excellent':h.tot>-.1?'correct':'décevant')}</td></tr>`).join('')}</table>`:'<p class="mut">Ta première saison est en cours.</p>'}</div>`;
}
function ratingRows(t){
  const row=(n,v)=>`<tr><td>${n}</td><td class="n ${oc(v)}"><b>${rd(v)}</b></td></tr>`;
  return row('Conquête (avants)',t.pack)+row('Ligne de trois-quarts',t.backs)+row('Jeu au pied',t.kick)+row('Banc',t.bench);
}
// Tableau de bord : ce qui demande une décision aujourd'hui (chaque ligne mène à l'écran concerné)
function todoList(){
  const m=ME(),L=[],nm=myNextMatch();
  const bad=m.lineup.filter(id=>{const p=m.squad.find(x=>x.id===id);return !p||p.inj>0||away(p)}).length;
  if(G.liveWait)L.push(['🏉','Jour de match : le coup d’envoi t’attend','openPre','',2]);
  if(bad)L.push(['🚑',`${bad} joueur(s) indisponible(s) dans ta composition`,'tab','lineup',2]);
  const off=(G.offers||[]).length;if(off)L.push(['💬',`${off} offre(s) reçue(s) pour tes joueurs`,'goOffers','',1]);
  const ctr=m.squad.filter(p=>p.ctr<=1&&!p.loan).length;if(ctr&&G.phase==='season')L.push(['📝',`${ctr} contrat(s) se terminent à la fin de la saison`,'tab','squad',1]);
  const imp=(G.mail||[]).filter(x=>!x.read&&x.imp).length;if(imp)L.push(['✉️',`${imp} message(s) important(s) non lu(s)`,'tab','mail',2]);
  else if(unread())L.push(['✉️',`${unread()} message(s) non lu(s)`,'tab','mail',0]);
  if(windowOpen())L.push(['💱','Le mercato est ouvert','tab','market',0]);
  {const R_=jiffRule(m),n=jiffCount(m);if(R_&&n<R_.min&&G.phase==='season')L.push(['⚠',`Seulement ${n} JIFF dans ta composition (minimum ${R_.min} en moyenne)`,'tab','lineup',1])}
  {const fr=m.squad.filter(p=>p.ret&&!p.inj);if(fr.length)L.push(['⚠',`Retour de blessure : ${fr.map(p=>p.name+' (≈ '+retPct(p)+' %)').join(', ')} — décide de les faire jouer ou non`,'tab','lineup',0])}
  const hurt=m.squad.filter(p=>p.inj>0&&!away(p)).length,jk=m.squad.filter(jokerOK).length;if(hurt)L.push(['🩹',`${hurt} joueur(s) blessé(s) à l’infirmerie${jk?` · joker médical possible pour ${jk}`:''}`,'tab','squad',0]);
  return L.sort((a,b)=>b[4]-a[4]);
}
// Décisions en attente avant de faire défiler les jours (utilisé par le bouton Continuer)
function goBlockers(){
  const nm=myNextMatch(),dd=nm&&nm.d?dDiff(G.date,nm.d):99;
  const quiet=G.settings&&G.settings.stop==='matchs';
  return todoList().filter(x=>x[0]==='🚑'?dd<=2:x[0]==='💬'||(!quiet&&x[0]==='✉️'&&x[4]>1));
}
function formStrip(){
  const H=chistOf(ME().id),f=H.form||[];if(!f.length)return '';
  return `<div class="row" style="gap:6px;align-items:center"><span class="mut">Forme</span>${f.map(x=>`<span class="fm ${x.r}" title="${x.t}">${x.r}</span>`).join('')}</div>`;
}
function todoCard(){
  const L=todoList(),fs=formStrip();
  return `<div class="card"><div class="row" style="justify-content:space-between"><h3 style="margin:0">À faire aujourd’hui</h3>${fs}</div>${L.length?L.map(x=>`<a class="todo ${x[4]>1?'urg':''}" data-a="${x[2]}" data-t="${x[3]}"><span>${x[0]}</span><span>${x[1]}</span><span class="mut">›</span></a>`).join(''):'<p class="ok" style="margin:8px 0 0">✔ Rien d’urgent : tu peux continuer.</p>'}</div>`;
}
function viewHome(){
  const m=ME(),nm=myNextMatch(),nx=nm&&(G.phase==='access'||nm.d)?nm.f:null;
  let h=`<div class="card row hctl"><button class="btn ${UI.adv?'bad':''}" data-a="go">${UI.adv?'■ Stop':'Continuer ▶'} <span style="font-weight:400">${UI.adv?'':'(jusqu’au prochain match ou message important)'}</span></button><button class="btn sec" data-a="cont" ${UI.adv?'disabled':''}>+1 jour</button>${G.liveWait&&!UI.adv?'<button class="btn" data-a="openPre">🏉 Jour de match : y aller</button>':''}<span class="row" style="gap:6px"><input type="date" id="gd" value="${UI.gd||dAdd(G.date,7)}" min="${dAdd(G.date,1)}" style="background:var(--panel2);color:var(--txt);border:1px solid var(--line);border-radius:5px;padding:4px 6px"><button class="btn sec" data-a="goUntil" ${UI.adv?'disabled':''} title="Les jours défilent jusqu’à cette date ; tes matchs sont simulés (sans direct)">⏩ Aller à cette date</button></span>${unread()?`<button class="btn sec" data-a="tab" data-t="mail">✉ ${unread()} message(s) non lu(s)</button>`:''}</div>`;
  h+=todoCard();
  if(nx){
    const home=nx.h===m.id,o=C(home?nx.a:nx.h);
    const tm=teamCalc(m),to=teamCalc({...o,lineup:autoLineup(o)});
    const bad=m.lineup.filter((id,i)=>{const p=m.squad.find(x=>x.id===id);return !p||p.inj>0}).length;
    const dd=dDiff(G.date,nm.d);
    h+=`<div class="card"><h3>Prochain match · ${fmtD(nm.d)} ${dd===0?'(aujourd\'hui)':dd===1?'(demain)':'(dans '+dd+' jours)'} · ${nm.lab||LEAGUES[m.lg].name}${G.phase==='access'?(nx.kind==='t14'?' (pour une place en Top 14)':' (pour une place en Pro D2)'):''}</h3>
    ${derbyOf(m.id,o.id)?`<p class="warn">🔥 <b>${derbyOf(m.id,o.id)}</b> : ambiance, recettes en hausse, victoire ou défaite pèsent plus lourd auprès des supporters et du président.</p>`:''}<div class="vs"><div>${home?m.short:o.short}<small>${home?'Domicile':''}</small></div><div class="mut">vs</div><div>${home?o.short:m.short}<small>${home?'':'Domicile'}</small></div></div>
    <div class="grid g2"><div><b>${m.short}</b><table>${ratingRows(tm)}</table></div><div><b>${o.short}</b> <span class="mut">${o.ext?'('+lgName(o)+', '+CTY[o.cty]+')':o.lg==='nat'?'(Nationale)':o.lg!==m.lg?'('+LEAGUES[o.lg].name+', '+rankOf(o.id)+'e)':'(classé '+rankOf(o.id)+'e)'}</span><table>${ratingRows(to)}</table></div></div>
    ${bad?`<p class="warn">⚠ ${bad} indisponible(s) dans ta composition. Elle sera corrigée automatiquement ; vérifie l'onglet Composition.</p>`:''}
    <p><button class="btn sec" data-a="tab" data-t="lineup">Composition & tactique</button> <button class="btn sec" data-a="oppTgl">${UI.oppOpen?'Masquer':'Voir'} le XV probable adverse</button> <button class="btn sec" data-a="repTgl">${UI.repOpen?'Masquer':'📋 Voir'} le rapport sur l’adversaire</button></p>${UI.oppOpen?oppXV(o):''}</div>${UI.repOpen?oppReport(o):''}`;
  }
  if(windowOpen()||(G.offers||[]).length)h+=`<div class="card">${winBanner()}${(G.offers||[]).length?`<p><b>${G.offers.length} offre(s) reçue(s)</b> pour tes joueurs. <button class="btn sm" data-a="goOffers">Voir</button></p>`:''}</div>`;
  const tb=sortedTable(m.lg);
  if(G.coach&&G.obj&&G.obj.w)h+=`<div class="card"><div class="row" style="justify-content:space-between"><h3 style="margin:0">Direction</h3><button class="btn sec sm" data-a="tab" data-t="career">Ma carrière</button></div>${confBar(G.coach.board,'Confiance du président')}${confBar(G.coach.fans,'Supporters')}${goalsHTML()}</div>`;
  h+=`<div class="grid g2"><div class="card"><h3>Classement ${LEAGUES[m.lg].name}</h3><table><tr><th>#</th><th>Club</th><th class="n">J</th><th class="n">Pts${hp('pts')}</th></tr>${tb.map((r,i)=>({r,i})).filter(x=>x.i<6||x.r.id===m.id).map(x=>`<tr class="${x.r.id===m.id?'me':''}"><td>${x.i+1}</td><td>${clubLink(x.r.id,C(x.r.id).short)}${jiffPenTag(x.r.id)}</td><td class="n">${x.r.j}</td><td class="n"><b>${x.r.pts}</b></td></tr>`).join('')}</table></div>
  <div class="card"><h3>Actualités</h3>${G.news.slice(0,9).map(n=>`<p>• ${n}</p>`).join('')}</div></div>`;
  return `<div class="hflex">${h}</div>`;
}
function viewOffseason(){
  const m=ME(),s=G.summary;
  const exp=m.squad.filter(p=>p.ctr<=1).sort((a,b)=>ovr(b)-ovr(a));
  const fateTxt=s.fate==='promu'?`<p class="ok"><b>⬆ Montée en ${LEAGUES[s.to].name} !</b> Le budget augmente avec la division.</p>`:s.fate==='relégué'?`<p class="ko"><b>⬇ Descente en ${LEAGUES[s.to].name}.</b> Les revenus et le plafond salarial baissent : il faudra peut-être alléger la masse salariale.</p>`:s.fate==='horsjeu'?'<p class="ko"><b>Descente en Nationale 3 : le club quitte les divisions gérées par le jeu, et le président te licencie.</b></p>':'';
  return `<div class="card"><h2>Bilan de la saison ${seasonLabel()}</h2>
  <p>${LEAGUES[s.lg].name} : <b>${s.rank}e</b>. ${s.qualified?'Tu as disputé les phases finales.':'Pas de phases finales pour toi.'}${s.prize?` Prime : <b>${k(s.prize)}</b>.`:''}</p>
  ${fateTxt}
  ${s.verdict&&G.coach?`<div class="card" style="margin:10px 0"><h3>Verdict du président</h3><p>Sportif ${s.verdict.sp>=0?'✅':'❌'} · Finances ${s.verdict.fi>=0?'✅':'❌'} (${fmtK(Math.round(s.verdict.ft))}) · Formation ${s.verdict.fo>=0?'✅':'❌'} (${Math.round(s.verdict.ys*100)} % de titularisations aux moins de 24 ans)</p>${confBar(G.coach.board,'Confiance du président')}<p>Prestige : <b>${Math.round(G.coach.prest)}</b> (${s.verdict.dP>=0?'+':''}${s.verdict.dP})</p>${(G.jobOffers||[]).length?`<h3>Des clubs te veulent</h3><p class="mut">Tu peux rester (il suffit de passer à la saison suivante) ou accepter une offre.</p>${offersHTML()}`:''}</div>`:''}
  <p>Champion de France (Top 14) : <b>${C(s.champT14).name}</b> · Champion de Pro D2 : <b>${C(s.champPD2).name}</b></p>
  <p class="mut">Barrages d'accession : ${s.acc.join(' · ')}</p>
  <p class="mut">Montent en Top 14 : ${G.moves.up.map(id=>C(id).short).join(', ')} · Descendent en Pro D2 : ${G.moves.down.map(id=>C(id).short).join(', ')} · Descendent en Nationale : ${G.moves.pd2down.map(id=>C(id).short).join(', ')} · Montent de Nationale : ${G.moves.natUp.map(id=>C(id).short).join(', ')}</p>
  <p class="mut">Nationale : ${s.champNat?'champion '+C(s.champNat).short+' · ':''}descendent en Nationale 2 : ${(G.moves.natDown||[]).map(id=>C(id).short).join(', ')||'aucun'} · Nationale 2 : ${s.champN2?'champion '+C(s.champN2).short+' · ':''}montent en Nationale : ${(G.moves.n2Up||[]).map(id=>C(id).short).join(', ')||'—'} · descendent en Nationale 3 : ${(G.moves.n2Down||[]).map(id=>C(id).short).join(', ')||'aucun'} · ${(G.moves.n3Up||[]).length} club(s) de ${LEAGUES.f1.name} montent en Nationale 2</p>
  <p class="mut">${AMORDER.filter(k=>G.moves.lad&&G.moves.lad[k]).map(k=>{const L=G.moves.lad[k];return `${LEAGUES[k].name} : ${L.down.length} descente(s)${k!=='f1'?`, ${L.up.length} montée(s) en ${LEAGUES[amUp(k)].name}`:''}${L.gen?`, ${L.gen} nouveau(x) club(s)`:''}`}).join(' · ')}</p>
  <button class="btn" data-a="nextSeason">${s.fate==='horsjeu'?'Découvrir mon sort':'Passer à la saison suivante'}</button></div>
  ${staffRenewCard()}
  <div class="card"><h3>Joueurs en fin de contrat (${exp.length})</h3><p class="mut">Prolonge-les avant de passer à la saison suivante, sinon ils partent libres. Le mercato d'été est ouvert : c'est le moment de recruter (onglet Mercato).</p>
  <table><tr><th>Nom</th><th>Poste</th><th>Âge</th><th class="n">Note</th><th class="n">Salaire</th><th class="n">Demande</th><th></th></tr>${exp.map(p=>`<tr><td>${p.name}</td><td>${posL(p)}</td><td>${p.age}</td><td class="n ${oc(ovr(p))}">${rd(ovr(p))}</td><td class="n">${k(p.sal)}</td><td class="n">${k(wageDemand(p,m,'renew'))}</td><td>${p.fresh?'<span class="ok">Prolongé</span>':`<button class="btn sm" data-a="neg" data-id="${p.id}" data-mode="renew">Négocier</button>`}</td></tr>`).join('')}</table></div>`;
}
// Composition sur un terrain : toucher un joueur puis un autre (ou une place) pour les échanger ;
// sur ordinateur on peut aussi glisser-déposer. La réserve = joueurs de l'effectif hors des 23.
// avants en haut (pilier gauche en haut à gauche), arrière en bas : on lit la composition de 1 à 15
const PITCHPOS=[[26,10],[50,9],[74,10],[39,22],[61,22],[17,33],[83,33],[50,36],[38,48],[62,55],[12,78],[38,67],[62,73],[88,78],[50,91]];
const shortName=p=>{const w=p.name.split(' ');return w.length>1?w.slice(1).join(' '):p.name};
function luChip(m,p,i){
  const s=i!=null?SLOTS[i]:null,key=s?'s'+i:'p'+(p?p.id:''),v=p?(s?effAt(p,s):ovr(p)):0,off=p&&s&&!s[3].includes(p.g)&&!atPos2(p,s);
  return `<div class="chip ${UI.luSel===key?'sel':''} ${p&&p.inj>0?'inj':''}" data-a="luPick" data-k="${key}" draggable="true" title="${p?p.name+' · '+posL(p):''}">
    <span class="l1">${s?`<b class="no">${s[0]}</b> `:''}<span class="nm">${p?shortName(p):'(vide)'}</span>${off?' <span class="ko" title="Hors de son poste">⚠</span>':''}${p&&p.inj>0?' 🚑':''}${p&&p.ret?' <span class="warn" title="Retour de blessure : risque de rechute ≈ '+retPct(p)+' % par match">⚠</span>':''}${p&&away(p)?' 🌍':''}</span>
    ${p?`<span class="l2"><b class="${oc(v)}">${rd(v)}</b> · <span class="${formeCls(p.forme)}">${rd(p.forme)}%</span>${s?'':' · '+posS(p)}</span>`:''}</div>`;
}
function lineupPitch(m){
  const P=id=>m.squad.find(p=>p.id===id),inXV=new Set(m.lineup);
  const res=m.squad.filter(p=>!inXV.has(p.id)).sort((a,b)=>GORDER.indexOf(a.g)-GORDER.indexOf(b.g)||ovr(b)-ovr(a));
  return `<p class="mut">Touche un joueur, puis un autre (ou une place) pour les échanger. Sur ordinateur, tu peux aussi les glisser-déposer. Note au poste · forme.</p>
  <div class="lupitch">${PITCHPOS.map(([x,y],i)=>`<div class="pos" style="left:${x}%;top:${y}%">${luChip(m,P(m.lineup[i]),i)}</div>`).join('')}</div>
  <h3 style="margin-top:12px">Remplaçants</h3><div class="lurow">${[...Array(8)].map((_,j)=>luChip(m,P(m.lineup[15+j]),15+j)).join('')}</div>
  <h3 style="margin-top:12px">Réserve (${res.length})</h3><div class="lurow">${res.map(p=>luChip(m,p,null)).join('')}</div>`;
}
function viewLineup(){
  const m=ME(),t=teamCalc(m);
  const opt=(p,i)=>`<option value="${p.id}" ${m.lineup[i]===p.id?'selected':''} ${p.inj>0||away(p)?'disabled':''}>${p.name} (${posS(p)}) · ${rd(effAt(p,SLOTS[i]))}${p.inj>0?' 🚑':''}</option>`;
  const rows=SLOTS.map((s,i)=>{
    const sorted=[...m.squad].sort((a,b)=>effAt(b,s)-effAt(a,s));
    const cur=m.squad.find(p=>p.id===m.lineup[i]);
    return `${i===15?'<tr><th colspan="5">Remplaçants</th></tr>':''}<tr><td><b>${s[0]}</b></td><td>${s[2]}</td><td><select data-a="slot" data-i="${i}"><option value="">—</option>${sorted.slice(0,22).map(p=>opt(p,i)).join('')}${cur&&!sorted.slice(0,22).includes(cur)?opt(cur,i):''}</select></td><td class="n ${cur?oc(effAt(cur,s)):''}">${cur?rd(effAt(cur,s)):'-'}</td><td class="n ${cur?formeCls(cur.forme):''}" title="Forme (fatigue)">${cur?(cur.forme<65?'🥵 ':'')+rd(cur.forme)+'%':''}</td></tr>`;
  }).join('');
  return `<div class="grid g2 lu"><div class="card"><h2>Tactique & entraînement</h2>
  <p>Style de jeu<br><select data-a="tac" data-k="style">${Object.entries(STY).map(([a,b])=>`<option value="${a}" ${m.tac.style===a?'selected':''}>${b.n}</option>`).join('')}</select></p>
  <p>Intensité<br><select data-a="tac" data-k="int">${Object.entries(INTS).map(([a,b])=>`<option value="${a}" ${m.tac.int===a?'selected':''}>${b}</option>`).join('')}</select></p>
  <p>Jeu au pied<br>${tacSel('tac','kick',KICKS,tacOf(m).kick)}</p>
  <p>Sur pénalité<br>${tacSel('tac','pen',PENS,tacOf(m).pen)}</p>
  <p>Défense<br>${tacSel('tac','def',DEFS,tacOf(m).def)}</p>
  <p>Rythme<br>${tacSel('tac','ry',RYTHMS,tacOf(m).ry)}</p>
  ${(()=>{const xv=m.lineup.slice(0,15).map(id=>m.squad.find(p=>p.id===id)).filter(Boolean);const sel=(key,lab,val)=>`<p>${lab}<br><select data-a="role" data-k="${key}"><option value="">Automatique</option>${xv.map(p=>`<option value="${p.id}" ${m[key]===p.id?'selected':''}>${p.name} (${key==='captain'?'leadership '+rd(p.lea):'buteur '+rd(p.but)})</option>`).join('')}</select></p>`;return sel('captain','Capitaine',m.captain)+sel('kicker','Buteur désigné',m.kicker)+`<p class="mut">Automatique : le meilleur leader porte le brassard, le meilleur buteur parmi le 9, le 10 et le 15 tire au but. Un choix ne compte que si le joueur est sur le terrain.</p>`})()}
  <p>Axe d'entraînement<br><select data-a="tac" data-k="focus">${Object.entries(FOCUS).map(([a,b])=>`<option value="${a}" ${m.focus===a?'selected':''}>${b}</option>`).join('')}</select></p>
  <h3>Notes de l'équipe</h3><table>${ratingRows(t)}</table>
  <p><label style="cursor:pointer"><input type="checkbox" data-a="autoXV" ${m.autoXV!==false?'checked':''}> <b>L'adjoint choisit la composition</b></label><br><span class="mut">Il aligne avant chaque match les meilleurs joueurs disponibles, à leur poste, en tenant compte de la forme. Dès que tu modifies un poste à la main, tu reprends la main (case décochée).</span></p>
  <p><button class="btn" data-a="auto">⚙ Composition automatique maintenant</button></p>
  <p class="mut">La note d'un joueur à un poste tient compte de ses stats, de sa forme et de sa position naturelle (jouer hors poste coûte 10 à 28 %).</p></div>
  <div class="card"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Composition (XV + banc)</h2>${jiffChip()}<div class="row">${[['terrain','🏉 Terrain'],['liste','☰ Liste']].map(([v,l])=>`<button class="btn sm ${(UI.luv||'terrain')===v?'':'sec'}" data-a="luv" data-v="${v}">${l}</button>`).join('')}</div></div>${(UI.luv||'terrain')==='terrain'?lineupPitch(m):`<table><tr><th>N°</th><th>Poste</th><th>Joueur</th><th class="n">Note</th><th class="n">Forme</th></tr>${rows}</table>`}<p class="mut">Forme : un joueur qui enchaîne les matchs s'use (🥵 sous 65 %) ; il joue moins bien et se blesse plus. Fais tourner ton effectif, ou laisse l'adjoint le faire.</p></div></div>`;
}
function viewCal(){
  const m=ME(),L=G.L[m.lg];
  let h=`<div class="card"><h2>Calendrier & résultats · ${LEAGUES[m.lg].name}</h2>`;
  const mine=L.fixtures.map((r,i)=>{const f=r.find(x=>x[0]===m.id||x[1]===m.id);return{i,f,res:L.results[i]}});
  h+=`<div class="sqc">${mine.map(x=>{if(!x.f)return `<div class="mc"><div class="pcb mut">${fmtD(L.dates[x.i])} · Au repos</div></div>`;const rs=x.res&&x.res.find(r=>r.h===x.f[0]);return matchCard(L.dates[x.i],'J'+(x.i+1),x.f[0],x.f[1],rs?rs.sh:null,rs?rs.sa:null,x.i===L.week&&L.phase==='regular')}).join('')}</div>`;
  h+=`<table class="sqt"><tr><th class="hm">J</th><th>Date</th><th>Domicile</th><th class="n">Score</th><th>Extérieur</th></tr>${mine.map(x=>{
    if(!x.f)return `<tr><td class="hm">${x.i+1}</td><td>${fmtD(L.dates[x.i])}</td><td colspan="3" class="mut">Au repos (nombre impair de clubs dans la poule)</td></tr>`;
    const rs=x.res&&x.res.find(r=>r.h===x.f[0]);
    return `<tr class="${x.i===L.week&&L.phase==='regular'?'me':''}"><td class="hm">${x.i+1}</td><td>${fmtD(L.dates[x.i])}</td><td>${C(x.f[0]).short}</td><td class="n"><b>${rs?rs.sh+' - '+rs.sa:'—'}</b></td><td>${C(x.f[1]).short}</td></tr>`}).join('')}</table></div>`;
  // matchs de coupe d'Europe du joueur
  for(const k of['cc','ch']){const cup=G.cups&&G.cups[k],p=cup&&cup.pools.find(p=>p.teams.includes(m.id));if(!p)continue;
    const res=(r,f)=>{const x=(cup.res[r]||{m:[]}).m.find(y=>y.h===f.h&&y.a===f.a);return x?x.sh+' - '+x.sa:'—'};
    const rows=p.fx.map((fx,r)=>{const f=fx.find(x=>involves(x,m.id));return `<tr><td>Poule J${r+1}</td><td>${fmtD(cup.dates[r])}</td><td>${C(f.h).short}</td><td class="n"><b>${res(r,f)}</b></td><td>${C(f.a).short}</td></tr>`});
    const cards=p.fx.map((fx,r)=>{const f=fx.find(x=>involves(x,m.id)),x=(cup.res[r]||{m:[]}).m.find(y=>y.h===f.h&&y.a===f.a);return matchCard(cup.dates[r],'Poule J'+(r+1),f.h,f.a,x?x.sh:null,x?x.sa:null)});
    if(cup.ko)for(const r of cup.ko.res){const y=r.m.find(y=>involves(y,m.id));if(y)cards.push(matchCard(cup.dates[4+r.stage],KONAME[r.stage],y.h,y.a,y.sh,y.sa))}
    if(cup.ko)for(const r of cup.ko.res){const x=r.m.find(y=>involves(y,m.id));if(x)rows.push(`<tr><td>${KONAME[r.stage]}</td><td>${fmtD(cup.dates[4+r.stage])}</td><td>${C(x.h).short}</td><td class="n"><b>${x.sh} - ${x.sa}</b></td><td>${C(x.a).short}</td></tr>`)}
    h+=`<div class="card"><h2>${cup.name}</h2><div class="sqc">${cards.join('')}</div><table class="sqt"><tr><th>Tour</th><th>Date</th><th>Domicile</th><th class="n">Score</th><th>Extérieur</th></tr>${rows.join('')}</table></div>`}
  for(const lg of lgs()){const po=G.L[lg].po;if(po&&po.res.length)h+=`<div class="card"><h2>Phases finales · ${LEAGUES[lg].name}</h2>`+po.res.map(r=>`<h3>${poName(lg,r.stage)} · ${fmtD(G.L[lg].poDates[r.stage])}</h3>`+r.m.map(x=>`<p>${C(x.h).short} <b>${x.sh} - ${x.sa}</b> ${C(x.a).short}</p>`).join('')).join('')+(po.champ?`<p>🏆 <b>${C(po.champ).name}</b></p>`:'')+'</div>'}
  const done=L.results.map((r,i)=>({r,i})).filter(x=>x.r).slice(-1)[0];
  if(done)h+=`<div class="card"><h3>Tous les résultats de la journée ${done.i+1}</h3>${done.r.map(x=>`<p>${C(x.h).short} <b>${x.sh} - ${x.sa}</b> ${C(x.a).short}</p>`).join('')}</div>`;
  return h;
}
// Choix du championnat : menu déroulant (France, espoirs, étranger)
const lgBtns=cur=>{
  const grp=[['France',LGORDER.concat(G.AMD?AMORDER:[]).map(l=>[l,LEAGUES[l].name])],['Espoirs',G.ESP?Object.keys(G.ESP.poules).map(l=>['esp_'+l,ESPLG[l]]):[]],['Étranger',Object.keys(G.XL||{}).map(l=>[l,G.XL[l].name])]];
  return `<select data-a="lgsel2" class="lgsel">${grp.filter(g=>g[1].length).map(([g,o])=>`<optgroup label="${g}">${o.map(([v,n])=>`<option value="${v}" ${v===cur?'selected':''}>${n}</option>`).join('')}</optgroup>`).join('')}</select>`;
};
// Tableau de classement (rows triées)
const tableRows=(rows,me,nq,low)=>`<table><tr><th>#</th><th>Club</th><th class="n">J</th><th class="n hm">G</th><th class="n hm">N</th><th class="n hm">P</th><th class="n hm">PP</th><th class="n hm">PC</th><th class="n">Diff${hp('diff')}</th><th class="n hm">Bonus${hp('bonus')}</th><th class="n">Pts${hp('pts')}</th></tr>${rows.map((r,i)=>`<tr class="${r.id===me?'me':''} ${i<nq?'q':''}"><td>${i+1}${low&&i>=rows.length-low?' ⬇':''}</td><td>${clubLink(r.id,amC(r.id).name)}${jiffPenTag(r.id)}</td><td class="n">${r.j}</td><td class="n hm">${r.g}</td><td class="n hm">${r.n}</td><td class="n hm">${r.p}</td><td class="n hm">${r.pf}</td><td class="n hm">${r.pa}</td><td class="n">${r.pf-r.pa}</td><td class="n hm">${r.bo}</td><td class="n"><b>${r.pts}</b></td></tr>`).join('')}</table>`;
function viewAMTable(k){
  const A=G.AMD[k],m=ME(),mine=m.lg===k&&G.L[k],n=A.clubs.length+(mine?clubsIn(k).length:0);
  const rule=k==='f1'&&G.season===1?'Réforme de la FFR : les 6 premiers de chaque poule et 2 clubs classés 7es montent en Nationale 2 (qui passe à 48 clubs) ; les autres forment la nouvelle Nationale 3.':`Les mieux classés montent en ${LEAGUES[amUp(k)].name} (le 1er de chaque poule, et d'autres si la division du dessus manque de clubs)${amDown(k)?', les derniers descendent en '+LEAGUES[amDown(k)].name:''}.`;
  return `<div class="card"><div class="row"><h2 style="margin:0">Classement</h2>${lgBtns(k)}</div>
  ${foldPhone('ℹ️ Règles du classement',`<p class="mut">${LEAGUES[k].name} ${seasonLabel()} : ${n} clubs en ${A.poules} poule(s). Seul le niveau des clubs compte, sauf dans ta poule qui se joue en vrai. ${rule}${k[0]==='r'?' Deux ligues seulement : Nouvelle-Aquitaine et Provence-Alpes-Côte d’Azur (poules tirées dans chaque ligue).':''}</p>`)}</div>
  <div class="grid g2r">${[...Array(A.poules)].map((_,i)=>{const own=mine&&m.poule===i;return `<div class="card" style="margin:0"><h3>${A.preg&&A.preg[i]?REGNAME[A.preg[i]]+' · p':'P'}oule ${i+1}${own?' (la tienne)':''}</h3>${tableRows(own?sortedTable(k):amSorted(k,i),m.id,k==='f1'&&G.season===1?6:1,0)}</div>`}).join('')}</div>${palmaresHTML()}`;
}
// Championnat espoirs
function viewESPTable(lg){
  const E=G.ESP;
  return `<div class="card"><div class="row"><h2 style="margin:0">Classement</h2>${lgBtns('esp_'+lg)}</div>
  ${foldPhone('ℹ️ Règles du classement',`<p class="mut">${ESPLG[lg]} ${seasonLabel()} : ${E.phase==='regular'?`journée ${E.week+1}/${E.fixtures.length}`:'terminé'}. Les matchs sont simulés d'après le niveau des 15 meilleurs espoirs de chaque club ; les espoirs qui jouent progressent plus vite.</p>`)}
  ${tableRows(espSorted(lg),ME().id,0,0)}</div>${E.last&&E.last.length?`<div class="card"><h3>Dernière journée</h3>${E.last.filter(x=>E.poules[lg].includes(x.h)).map(x=>`<p>${clubLink(x.h,C(x.h).short)} <b>${x.sh} - ${x.sa}</b> ${clubLink(x.a,C(x.a).short)}</p>`).join('')}</div>`:''}`;
}
// Classement d'un championnat étranger (URC, Premiership)
function viewXLTable(lg){
  const L=G.XL[lg],tb=xlSorted(L),n=XLEAGUES[lg].po,P=XLPO[n];
  return `<div class="card"><div class="row"><h2 style="margin:0">Classement</h2>${lgBtns(lg)}</div>
  ${foldPhone('ℹ️ Règles du classement',`<p class="mut">${L.name} ${seasonLabel()} : ${L.phase==='regular'?`journée ${L.week+1}/${L.fixtures.length}`:L.phase==='playoffs'?P[L.po.stage]:'terminé'}. Victoire 4 pts · nul 2 · bonus offensif (4 essais ou plus) +1 · bonus défensif (défaite de 7 pts ou moins) +1. Les ${n} premiers vont en phases finales.${XLEAGUES[lg].euro?' Les 8 premiers jouent la Champions Cup la saison suivante, les autres la Challenge Cup.':''}</p>`)}
  <table><tr><th>#</th><th>Club</th><th class="n">J</th><th class="n">G</th><th class="n">N</th><th class="n">P</th><th class="n">Diff${hp('diff')}</th><th class="n hm">Bonus${hp('bonus')}</th><th class="n">Pts${hp('pts')}</th></tr>${tb.map((r,i)=>`<tr class="${i<n?'q':''}"><td>${i+1}</td><td>${clubLink(r.id,C(r.id).name)}${jiffPenTag(r.id)}</td><td class="n">${r.j}</td><td class="n">${r.g}</td><td class="n">${r.n}</td><td class="n">${r.p}</td><td class="n">${r.pf-r.pa}</td><td class="n hm">${r.bo}</td><td class="n"><b>${r.pts}</b></td></tr>`).join('')}</table></div>
  ${L.po&&L.po.res.length?`<div class="card"><h2>Phases finales</h2>${L.po.res.map(r=>`<h3>${P[r.stage]}</h3>`+r.m.map(x=>`<p>${C(x.h).short} <b>${x.sh} - ${x.sa}</b> ${C(x.a).short}</p>`).join('')).join('')}${L.champ?`<p>🏆 <b>${C(L.champ).name}</b></p>`:''}</div>`:''}`;
}
// Palmarès de la partie
const palmaresHTML=()=>G.hist.length?`<div class="card"><h3>Palmarès</h3>${G.hist.map(h=>`<p>${h.s} : Top 14 ${h.champ} · Pro D2 ${h.champ2}${h.nat?' · Nationale '+h.nat:''}${h.n2?' · Nationale 2 '+h.n2:''}${h.cc?' · Champions Cup '+h.cc:''}${h.ch?' · Challenge Cup '+h.ch:''}${h.urc?' · URC '+h.urc:''}${h.prem?' · Premiership '+h.prem:''}${h.srp?' · Super Rugby '+h.srp:''}${h.jpn?' · League One '+h.jpn:''} · toi : ${h.rank}e de ${LEAGUES[h.lg].name}${h.fate!=='maintenu'?' ('+h.fate+')':''}</p>`).join('')}</div>`:'';
function viewTable(){
  if(UI.lg==='am')UI.lg='f1';
  const amk=UI.lg?UI.lg:ME().lg;if(isAmLg(amk)&&G.AMD)return viewAMTable(amk);
  if(UI.lg&&UI.lg.startsWith('esp_'))return viewESPTable(UI.lg.slice(4));
  if(UI.lg&&G.XL&&G.XL[UI.lg])return viewXLTable(UI.lg);
  if((UI.lg||ME().lg)==='n2'&&G.L.n2){const P=G.L.n2.poules;
    return `<div class="card"><div class="row"><h2 style="margin:0">Classement</h2>${lgBtns('n2')}</div>
    ${foldPhone('ℹ️ Règles du classement',`<p class="mut">Nationale 2 : ${P} poules de 12. Victoire 4 pts · nul 2 · bonus offensif (3 essais de plus) +1 · bonus défensif (défaite de 5 pts ou moins) +1. ${P===2?'Les 2 premiers de chaque poule vont en quarts de finale, les 3e à 6e en barrages.':'Les 4 premiers de chaque poule vont en 8es de finale.'} Les 2 finalistes montent en Nationale.${clubsIn('n2').length>=N2SIZE?' Le dernier de chaque poule descend en Nationale 3.':' Pas de descente cette saison (réforme de la FFR).'}</p>`)}</div>
    <div class="grid g2r">${[...Array(P)].map((_,i)=>`<div class="card" style="margin:0"><h3>Poule ${i+1}</h3>${tableRows(sortedTable('n2',i),ME().id,6,clubsIn('n2').length>=N2SIZE?1:0)}</div>`).join('')}</div>${palmaresHTML()}`}
  const m=ME(),lg=UI.lg&&G.L[UI.lg]?UI.lg:m.lg,tb=sortedTable(lg),n=tb.length;
  const rule=lg==='nat'?`Les 6 premiers sont qualifiés pour les phases finales : le champion monte en Pro D2, le finaliste joue un barrage chez le 15e de Pro D2.${clubsIn('nat').length>=NATSIZE?' Les 2 derniers descendent en Nationale 2.':' Pas de descente cette saison (la Nationale passe à 16 clubs).'}`:lg==='t14'?"Les 6 premiers sont qualifiés pour les phases finales. Le 13e joue un barrage d'accession, le 14e descend en Pro D2.":"Les 6 premiers sont qualifiés pour les phases finales (le champion monte en Top 14). Le 15e joue un barrage, le 16e descend en Nationale.";
  return `<div class="card"><div class="row"><h2 style="margin:0">Classement</h2>${lgBtns(lg)}</div>
  ${foldPhone('ℹ️ Règles du classement',`<p class="mut">Victoire 4 pts · nul 2 · bonus offensif (3 essais de plus que l'adversaire) +1 · bonus défensif (défaite de 5 pts ou moins) +1. ${rule}</p>`)}
  <table><tr><th>#</th><th>Club</th><th class="n">J</th><th class="n hm">G</th><th class="n hm">N</th><th class="n hm">P</th><th class="n hm">PP</th><th class="n hm">PC</th><th class="n">Diff${hp('diff')}</th><th class="n hm">Bonus${hp('bonus')}</th><th class="n">Pts${hp('pts')}</th></tr>
  ${tb.map((r,i)=>`<tr class="${r.id===m.id?'me':''} ${i<6?'q':''}"><td>${i+1}${(lg==='t14'||lg==='pd2'||n>=NATSIZE)&&i>=n-2?(i===n-1||lg==='nat'?' ⬇':' ⚠'):''}</td><td>${clubLink(r.id,C(r.id).name)}${jiffPenTag(r.id)}</td><td class="n">${r.j}</td><td class="n hm">${r.g}</td><td class="n hm">${r.n}</td><td class="n hm">${r.p}</td><td class="n hm">${r.pf}</td><td class="n hm">${r.pa}</td><td class="n">${r.pf-r.pa}</td><td class="n hm">${r.bo}</td><td class="n"><b>${r.pts}</b></td></tr>`).join('')}</table></div>
  ${palmaresHTML()}`;
}
function viewHelp(){
  return `<div class="card help"><h2>Rugby 101 : comprendre le jeu</h2>
  <h3>Le but</h3><p>Deux équipes de 15 joueurs s'affrontent pendant 80 minutes (2 mi-temps de 40). On marque en portant le ballon dans l'en-but adverse ou en tapant dans les poteaux.</p>
  <ul><li><b>Essai : 5 points</b> (on aplatit le ballon dans l'en-but).</li><li><b>Transformation : 2 points</b> (coup de pied après l'essai, facultatif mais toujours tenté).</li><li><b>Pénalité : 3 points</b> (coup de pied entre les poteaux après une faute adverse).</li><li><b>Drop : 3 points</b> (coup de pied en cours de jeu, ballon qui touche le sol juste avant).</li></ul>
  <h3>Les 15 joueurs</h3>
  <p><b>Les avants (n°1 à 8)</b> : les costauds, qui gagnent le ballon.</p>
  <ul><li>1 et 3 <b>Piliers</b> + 2 <b>Talonneur</b> : première ligne, poussent en mêlée, le talonneur lance en touche.</li><li>4 et 5 <b>Deuxièmes lignes</b> : les grands, sauteurs en touche.</li><li>6, 7 <b>Flankers</b> et 8 <b>Numéro 8</b> : troisièmes lignes, plaquent et portent le ballon, très endurants.</li></ul>
  <p><b>Les trois-quarts (n°9 à 15)</b> : plus rapides, ils animent le jeu et marquent.</p>
  <ul><li>9 <b>Demi de mêlée</b> : relais entre avants et trois-quarts.</li><li>10 <b>Ouvreur</b> : le « cerveau », distribue, tape et souvent botteur.</li><li>12 et 13 <b>Centres</b> : percutent et passent.</li><li>11 et 14 <b>Ailiers</b> : les plus rapides, finisseurs.</li><li>15 <b>Arrière</b> : dernier rempart, relance et jeu au pied.</li></ul>
  <p>Il y a aussi <b>8 remplaçants</b> (16 à 23) : tu peux les faire entrer en cours de match.</p>
  <h3>Les phases de jeu</h3><ul><li><b>Mêlée</b> : les avants s'opposent et poussent pour récupérer le ballon après une faute légère.</li><li><b>Touche</b> : remise en jeu quand le ballon sort sur les côtés ; les joueurs sont soulevés pour attraper le ballon.</li><li><b>Ruck / maul</b> : regroupements autour du ballon au sol / porté.</li><li><b>Plaquage</b> : on stoppe l'adversaire en le faisant tomber.</li></ul>
  <h3>Dans ce jeu</h3>
  <ul><li><b>Attributs et note</b> : comme dans Football Manager, chaque joueur a 17 attributs notés sur 20 (technique : plaquage, prise de balle, passe, évitement, jeu au pied, buteur, mêlée, touche, jeu au sol ; mental : placement, décisions, sang-froid, leadership, engagement ; physique : vitesse, puissance, endurance). Sa note sur 99 est une moyenne pondérée selon le poste : la mêlée compte énormément pour un pilier, la vitesse pour un ailier, les décisions et le jeu au pied pour un ouvreur. Le buteur du match est le meilleur « Buteur » parmi le 9, le 10 et le 15.</li><li><b>Forme</b> : baisse après un match, remonte en semaine. Un joueur fatigué joue moins bien. Fais tourner l'effectif.</li><li><b>Match en direct</b> : la veille de chaque match, tu choisis de le suivre en direct ou d'avoir le résultat tout de suite. En direct, le match se joue action par action sur un terrain vu de dessus (un rond = un joueur, avec son numéro), à la vitesse que tu veux, avec pause. Le moteur joue de vraies phases : coup d'envoi, temps de jeu (le porteur est plaqué, puis un ruck se forme), jeu au pied, touche, mêlée, ballon porté et pénalités. Chaque action dépend des attributs des joueurs concernés et de leur énergie.</li><li><b>Jour de match</b> : la météo est annoncée la veille (pluie = plus d'en-avant et de jeu au pied, moins de percées ; vent = buteurs gênés ; le Racing joue sous un toit). L'arbitre est plus ou moins sévère : avec un arbitre sévère, la discipline compte encore plus. Dans la Composition, tu peux désigner le capitaine (son leadership limite les fautes et soutient l'équipe) et le buteur. Avant le match et à la mi-temps (en direct), tu choisis ton discours : son effet dépend du score, du rapport de force et de la détermination de tes joueurs.</li><li><b>Énergie et remplacements</b> : l'énergie baisse à chaque contact et avec le temps (plus vite pour les avants, moins vite avec une bonne endurance). Un joueur fatigué joue moins bien : fais entrer tes remplaçants (8 sur le banc, chacun entre une seule fois). L'adjoint peut s'en charger. Un joueur blessé sort et est remplacé.</li><li><b>Style de jeu</b> : conquête = les avants portent davantage le ballon et on joue plus souvent le ballon porté ; mouvement = le ballon va plus vite aux trois-quarts, plus de passes après contact, mais plus d'en-avant ; pied = plus de coups de pied d'occupation et de drops.</li><li><b>Jeu au pied ou à la main</b> : à la main, on garde le ballon même dans son camp (risqué) ; au pied, on dégage plus souvent pour gagner du terrain.</li><li><b>Sur pénalité</b> : l'équipe décide (les points si le buteur est à portée, sinon la touche), ou tu imposes un choix : prendre les points (3 points au pied), jouer la touche (on tape en touche, on garde le lancer : idéal pour un ballon porté), choisir la mêlée, ou jouer vite à la main pour surprendre la défense.</li><li><b>Coupes d'Europe</b> (onglet Europe) : les 8 premiers du Top 14 jouent la Champions Cup, les autres la Challenge Cup, contre des clubs anglais (Premiership), irlandais, gallois, écossais, italiens et sud-africains (URC). Poules de 6 en décembre et janvier, puis phase finale à élimination directe d'avril à début mai. Bonus offensif à 3 essais d'écart, défensif pour une défaite de 7 points ou moins. Des primes récompensent chaque tour franchi.</li><li><b>Personnalité</b> : chaque joueur a un professionnalisme, une ambition et une détermination sur 20 (fiche du joueur). Un joueur professionnel progresse plus vite, décline moins vite après 30 ans et fait moins de fautes ; un joueur peu professionnel peut avoir des écarts de conduite. Un ambitieux demande plus d'argent, refuse plus facilement un club plus faible et se plaint vite s'il ne joue pas. Un joueur déterminé se bat jusqu'au bout quand son équipe est menée.</li><li><b>Staff</b> (onglet Staff) : entraîneurs des avants, des trois-quarts et des buteurs (progression), préparateur physique (physique, récupération, déclin), médecin (blessures) et recruteur (précision du potentiel estimé). Chacun est noté sur 20 et a un salaire et un contrat : tu peux le remplacer en recrutant sur le marché du staff.</li><li><b>Notes des joueurs</b> : après chaque match, chaque joueur reçoit une note sur 10 (6 = correct) selon ses essais, plaquages, mètres, ballons grattés, fautes… Le meilleur est l'homme du match.</li><li><b>Plafond salarial</b> : un club ne peut pas dépasser une masse salariale fixée (ici ${k(LEAGUES.t14.cap)} en Top 14 et ${k(LEAGUES.pd2.cap)} en Pro D2).</li><li><b>Bonus (règles LNR, Top 14 et Pro D2)</b> : 1 point de classement pour avoir marqué au moins 3 essais de plus que l'adversaire, et 1 point pour une défaite de 5 points ou moins.</li><li><b>Top 14</b> : 14 clubs, 26 journées, puis phases finales pour les 6 premiers (barrages 3e-6e et 4e-5e, demi-finales contre le 1er et le 2e, finale). Le 14e descend en Pro D2 ; le 13e joue un barrage d'accession chez le finaliste perdant de Pro D2.</li><li><b>Pro D2</b> : 16 clubs, 30 journées, même format de phases finales. Le champion monte en Top 14, le finaliste perdant joue le barrage d'accession. Le 16e descend en Nationale et le 15e reçoit le finaliste de Nationale en barrage.</li><li><b>Nationale</b> (semi-professionnel) : 14 clubs en 2026-27, 16 ensuite, 26 journées, phases finales à 6. Le champion monte en Pro D2, le finaliste joue le barrage contre le 15e de Pro D2. À 16 clubs, les 2 derniers descendent en Nationale 2.</li><li><b>Nationale 2</b> (amateur) : 24 clubs en 2 poules en 2026-27, puis 48 clubs en 4 poules (réforme de la FFR, avec 26 clubs montés de Fédérale 1). Les 2 finalistes montent en Nationale ; à 48 clubs, le dernier de chaque poule descend en Nationale 3.</li><li><b>Fédérale 1 / Nationale 3</b> : simulées sans effectifs détaillés (seul le niveau des clubs compte) ; on ne peut pas encore y diriger un club.</li><li><b>Potentiel</b> : chaque joueur a une note actuelle et un potentiel (note maximale). Les jeunes progressent chaque semaine vers leur potentiel, d'autant plus vite qu'ils sont titulaires, professionnels et jouent en Top 14. Après 30 ans, les qualités physiques déclinent. Affichage réglable dans Réglages.</li><li><b>Mercato</b> : fenêtres en intersaison et de la 10e à la 13e journée. Une offre = une indemnité pour le club (souvent plus chère pour un cadre ou un joueur avec un long contrat) + un salaire et une durée pour le joueur. Les joueurs libres (jokers) se signent toute l'année, et un joueur en dernière année de contrat peut signer un pré-contrat gratuit pour la saison suivante.</li><li><b>Salary cap</b> : en Top 14, 11 M€ de base + 180 k€ par international français de 2025 (13,8 M€ pour Toulouse). En Pro D2, c'est le budget qui limite la masse salariale.</li><li><b>Descentes</b> : descendre ne te coûte pas ta place, mais le budget suit la division. Tu peux descendre jusqu'en Régionale 3 et remonter.</li><li><b>Divisions amateurs</b> : sous la Nationale 2 viennent la Fédérale 1 (Nationale 3 dès 2027-28), la Fédérale 2, la Fédérale 3 et les Régionales 1 à 3. En Régionale, seules les ligues de Nouvelle-Aquitaine et de Provence-Alpes-Côte d'Azur sont présentes. Les poules y sont simulées d'après le niveau des clubs, sauf la tienne qui se joue en vrai. Pas de phases finales : le 1er de chaque poule est champion, les mieux classés montent et les derniers descendent. Budgets de quelques centaines de milliers d'euros au plus : joueurs et staff y sont simplement défrayés.</li></ul></div>`;
}

// Vestiaire : humeur du groupe, joueurs qui veulent parler, satisfaction de chacun, joueurs prêtés
function viewVest(){
  const m=ME(),L=leadersOf(m),mood=teamMood(m),talks=m.squad.filter(p=>p.talk),lo=loanedOut();
  const sq=[...m.squad].sort((a,b)=>satOf(a)-satOf(b));
  return `<div class="card"><h2>Vestiaire</h2>
  <p>Humeur du groupe : <b class="${mood>=.5?'ok':mood<=-.5?'ko':''}">${mood>=.5?'bonne':mood<=-.5?'tendue':'normale'}</b> <span class="mut">(${mood>=0?'+':''}${mood.toFixed(1)} % de moral en match)</span> · Leaders : ${L.map(p=>`${plink(p)} ${satTxt(satOf(p)).split(' ')[0]}`).join(', ')}</p>
  <p class="mut">Chaque joueur attend un rôle selon son rang à son poste. S'il joue moins que prévu, il s'impatiente (plus vite s'il est ambitieux) ; un mécontent finit par demander à te parler. L'humeur des leaders se répercute sur tout le groupe.</p></div>
  ${talks.length?`<div class="card"><h3>Ils veulent te parler (${talks.length})</h3>${talks.map(p=>`<div style="padding:8px 0;border-bottom:1px solid var(--line)"><p>${plink(p)} · ${GROUPS[p.g]} · ${satTxt(satOf(p))} · a joué ${Math.round(playShare(p,m)*100)} % du temps (rôle attendu : ${ROLES[roleOf(p,m)].toLowerCase()})</p><div class="row">${Object.entries(TALKOPT).map(([k,l])=>`<button class="btn sec sm" data-a="vTalk" data-id="${p.id}" data-k="${k}">${l}</button>`).join('')}</div></div>`).join('')}</div>`:''}
  ${UI.vMsg?`<div class="card"><p>${UI.vMsg}</p></div>`:''}
  <div class="card"><h3>Satisfaction des joueurs</h3><table class="rc"><tr><th>Nom</th><th>Rôle</th><th class="n">Temps de jeu</th><th>Moral</th><th>Promesse</th></tr>
  ${sq.map(p=>`<tr><td class="rc1">${plink(p)} <span class="mut">${posS(p)}</span></td><td data-l="Rôle">${ROLES[roleOf(p,m)]}</td><td class="n" data-l="Joue">${m.mp?Math.round(playShare(p,m)*100)+' %':'-'}</td><td>${satTxt(satOf(p))}</td><td>${p.prom?'⏳ temps de jeu ('+p.prom.n+' match'+(p.prom.n>1?'s':'')+')':p.list?'liste des transferts':''}</td></tr>`).join('')}</table></div>
  <div class="card"><h3>Joueurs prêtés (${lo.length})</h3>${lo.length?lo.map(x=>`<p>${plink(x.p)} · ${GROUPS[x.p.g]} · à ${clubLink(x.c.id,x.c.short)} · ${x.p.st.mj} match(s), ${x.p.st.es} essai(s) · note ${Math.round(ovr(x.p))}</p>`).join(''):'<p class="mut">Aucun. Pour prêter un joueur : sa fiche → « 🔁 Prêter ».</p>'}</div>`;
}

// Histoire du club : palmarès pendant la partie, saisons, records, grandes figures
function viewHisto(){
  const m=ME(),H=chistOf(m.id),R_=H.rec,t=clubTitles(m),leg=Object.values(H.leg).sort((a,b)=>b.mj-a.mj).slice(0,12);
  return `<div class="card"><h2>Histoire de ${m.name}</h2><p class="mut">Tout ce que le club a vécu depuis le début de ta partie.</p>
  <h3>Palmarès</h3>${t.length?t.map(x=>'🏆 '+x).join('<br>'):'<p class="mut">Pas encore de titre.</p>'}</div>
  ${awardsCard()}
  <div class="card"><h3>Records</h3>${R_.win||R_.pts?`<p>Plus large victoire : <b>${R_.win?R_.win.txt:'-'}</b></p><p>Plus lourde défaite : <b>${R_.loss?R_.loss.txt:'-'}</b></p><p>Plus de points marqués : <b>${R_.pts?R_.pts.txt:'-'}</b></p><p>Plus longue série de victoires : <b>${R_.streak?R_.streak.v+' ('+R_.streak.txt+')':'-'}</b></p>`:'<p class="mut">Les records se construisent match après match.</p>'}</div>
  <div class="card"><h3>Saisons</h3>${H.seasons.length?`<table class="rc"><tr><th>Saison</th><th>Division</th><th class="n">Rang</th><th>Meilleur marqueur d'essais</th><th>Meilleur réalisateur</th></tr>${H.seasons.map(s=>`<tr><td class="rc1"><b>${s.s}</b></td><td>${LEAGUES[s.lg]?LEAGUES[s.lg].name:''}${s.fate&&s.fate!=='maintenu'?' · '+s.fate:''}</td><td class="n" data-l="Rang">${s.rank}e</td><td data-l="Essais">${s.te||'-'}</td><td data-l="Points">${s.tp||'-'}</td></tr>`).join('')}</table>`:'<p class="mut">Première saison en cours.</p>'}</div>
  <div class="card"><h3>Grandes figures</h3>${leg.length?`<table><tr><th>Joueur</th><th class="n">Saisons</th><th class="n">Matchs</th><th class="n">Essais</th><th class="n hm">Points</th></tr>${leg.map(l=>`<tr><td>${l.n}</td><td class="n">${l.s}</td><td class="n">${l.mj}</td><td class="n">${l.es}</td><td class="n hm">${l.pts}</td></tr>`).join('')}</table>`:'<p class="mut">Les joueurs qui marquent l’histoire du club apparaîtront ici à la fin de la saison.</p>'}</div>`;
}
