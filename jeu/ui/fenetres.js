// Interface : fenêtres (fiche joueur, négociation, résumé de match)
// Bouton de fermeture : « ← Retour » quand on vient d'une autre fenêtre
const closeTxt=x=>(UI.mstack||[]).length?'← Retour':x?'✕ Fermer':'Fermer';
function playerModal(){
  const f=findPlayer(UI.pid),p=f.p;if(!p)return '';
  const own=f.club&&f.club.id===G.meId,c=f.club;
  const potTxt=potMode()==='hide'?'':` · potentiel ${potMode()==='exact'?(own?'':'≈')+potEst(p):starsTxt(potEst(p))}`;
  const acts=own&&p.loan?`<span class="mut">🔁 En prêt de ${C(p.loan.from)?C(p.loan.from).short:'?'} jusqu'à la fin de la saison.</span>`:own&&p.youth?`<button class="btn sm" data-a="promote" data-id="${p.id}">Promouvoir en équipe pro</button>`:own?`<button class="btn sm" data-a="neg" data-id="${p.id}" data-mode="renew">Négocier son contrat</button> <button class="btn sec sm" data-a="listP" data-id="${p.id}">${p.list?'Retirer de la liste des transferts':'Placer sur la liste des transferts'}</button> ${jokerOK(p)?`<button class="btn sm" data-a="jokerOpen" data-id="${p.id}">🩹 Joker médical</button> `:''}<button class="btn bad sm" data-a="release" data-id="${p.id}">Libérer</button> <button class="btn sec sm" data-a="loanPick" data-id="${p.id}">🔁 Prêter</button> <button class="btn sec sm" data-a="loanList" data-id="${p.id}">${p.loanList?'Retirer de la liste des prêts':'Mettre sur la liste des prêts'}</button>`
    :c?`${followBtn(p,true)} ${obsBtn(p)} <button class="btn sm" data-a="neg" data-id="${p.id}" data-mode="buy">Faire une offre</button>${p.ctr<=1&&G.phase==='season'?` <button class="btn sec sm" data-a="neg" data-id="${p.id}" data-mode="pre">Pré-contrat</button>`:''}`
    :(G.pros||[]).some(x=>x.id===p.id)?`<button class="btn sm" data-a="signPro" data-id="${p.id}">Faire entrer au centre de formation</button>`
    :`${followBtn(p,true)} ${obsBtn(p)} <button class="btn sm" data-a="neg" data-id="${p.id}" data-mode="fa">Faire signer</button>`;
  const tuile=(l,v,cls)=>`<div><b class="${cls||''}">${v}</b><span>${l}</span></div>`;
  const tuiles=`<div class="sqc"><div class="tiles">${tuile('Note',noteTxt(p),oc(noteEst(p)))}${potMode()==='hide'?'':tuile('Potentiel',potMode()==='exact'?(own?'':'≈')+potEst(p):starsTxt(potEst(p)))}${tuile('Âge',p.age)}${tuile('Valeur',k(valueOf(p)))}${tuile('Salaire / an',k(p.sal))}${tuile('Contrat',c?p.ctr+' an'+(p.ctr>1?'s':''):'libre',c&&p.ctr<=1?'warn':'')}</div></div>`;
  return `<div class="overlay"><div class="modal"><button class="btn sec sm xclose" data-a="closeModal">${closeTxt(true)}</button><h2>${p.name}</h2><p>${posL(p)}${p.pos2&&p.pos2.length?` <span class="mut">(peut aussi jouer ${p.pos2.map(g=>GROUPS[g].toLowerCase()).join(', ')}${p.p2e?' — estimé':''})</span>`:''}${p.nat?' · '+p.nat:''}${p.caps?' · '+p.caps+' sélection'+(p.caps>1?'s':''):p.intl?' · international':''} · ${p.age} ans · ${c?c.name:'<span class="ok">sans club</span>'}</p>
  ${tuiles}
  <p class="sqt-p">Note ${hp('note')} <b class="${oc(noteEst(p))}">${noteTxt(p)}</b>${own?'':` <span class="mut">(${['inconnu','connu de loin','bien observé','parfaitement connu'][knowOf(p)]})</span>`}${potTxt} · valeur ${k(valueOf(p))} · salaire ${k(p.sal)}/an${c?` · contrat ${p.ctr} an(s)`:''}</p>
  <p>${jiffRule(ME())&&c?`JIFF ${hp('jiff')} : <b>${jiffOf(p)?'oui':'non'}</b> <span class="mut">(estimé)</span> · `:''}Personnalité ${hp('pers')} : <b>${persLabel(p)}</b>${sheetSimple()?'':` <span class="mut">· professionnalisme ${p.pro??'?'}/20 · ambition ${p.amb??'?'}/20 · détermination ${p.det??'?'}/20</span>`}</p>
  ${sheetSimple()?attrSimple(p):attrTable(p)}
  ${p.ev?`<p class="mut">${p.ev}</p>`:''}<p>Cette saison : ${p.st.mj} match(s) dont ${p.st.tit||0} titularisation(s), ${p.st.es} essai(s), ${p.st.pts} points${p.st.nn?`, ${p.st.tac||0} plaquages, ${p.st.m||0} mètres gagnés · note moyenne <b class="${rc(p.st.nt/p.st.nn)}">${(p.st.nt/p.st.nn).toFixed(1)}</b>${p.st.motm?` · ${p.st.motm} fois homme du match ⭐`:''}`:''}.</p>
  ${!sheetSimple()&&(p.hist||[]).length?`<h3>Carrière</h3><table><tr><th>Saison</th><th>Club</th><th class="n">Note</th><th class="n">Matchs</th><th class="n">Essais</th></tr>${p.hist.map(h=>`<tr><td>${h.s}</td><td>${h.c}</td><td class="n">${h.o}</td><td class="n">${h.mj}</td><td class="n">${h.es}</td></tr>`).join('')}</table>`:''}
  <p>${acts} <button class="btn sec sm" data-a="closeModal">${closeTxt()}</button> <button class="btn sec sm" data-a="setSheet" data-v="${sheetSimple()?'full':'simple'}">${sheetSimple()?'Fiche complète':'Fiche simplifiée'}</button></p></div></div>`;
}
function negModal(){
  const N=UI.neg,f=findPlayer(N.pid),p=f.p,m=ME();if(!p)return '';
  const c=f.club,mode=N.mode;
  const dem=mode==='renew'?wageDemand(p,m,'renew'):wageDemand(p,m,mode==='pre'?'pre':'move');
  const ask=mode==='buy'?askFee(p,c):0;
  const title={renew:'Prolongation de contrat',buy:'Offre de transfert',fa:'Signature d\'un joueur libre',pre:'Pré-contrat (arrivée la saison prochaine)'}[mode];
  const defY=p.age>=32?1:p.age>=29?2:3;
  return `<div class="overlay"><div class="modal"><h2>${title}</h2>
  <p><b>${p.name}</b> · ${posL(p)} · ${p.age} ans · note <b class="${oc(noteEst(p))}">${noteTxt(p)}</b>${potMode()==='hide'?'':' · potentiel '+(potMode()==='exact'?potEst(p):starsTxt(potEst(p)))} · ${c?c.short+', contrat '+p.ctr+' an(s)':'libre'} · salaire actuel ${k(p.sal)}</p>
  ${mode==='buy'?`<p>Indemnité demandée par ${c.short} : <b>environ ${k(ask)}</b> (valeur ${k(valueOf(p))}).</p>`:''}
  <p>Ses exigences salariales : <b>environ ${k(dem)} par an</b>.</p>
  <p class="mut">Trésorerie ${k(m.budget)} · marge salariale ${k(Math.max(0,capOf(m)-mass(m)+(mode==='renew'?p.sal:0)))}</p>
  <div class="row">${mode==='buy'?`<label>Indemnité (k€)<br><input id="ng-fee" type="number" min="0" step="10" value="${N.fee??((G.counters||{})[p.id]||ask)}" style="width:110px"></label>`:''}
  <label>Salaire annuel (k€)<br><input id="ng-sal" type="number" min="0" step="5" value="${N.sal??dem}" style="width:110px"></label>
  <label>Durée (ans)<br><input id="ng-yrs" type="number" min="1" max="5" value="${N.yrs??defY}" style="width:70px"></label></div>
  ${UI.negMsg?`<div class="card" style="margin-top:10px">${UI.negMsg}</div>`:''}
  ${mode==='buy'?'<p class="mut">Ton offre part par message au club, qui répondra '+(G.phase==='season'?'dans 1 à 3 jours':'aussitôt')+' (et le joueur doit aussi accepter le salaire et la durée).</p>':''}<p style="margin-top:10px"><button class="btn" data-a="sendNeg">${mode==='buy'?'Envoyer l’offre':'Proposer'}</button> <button class="btn sec" data-a="closeModal">Fermer</button></p></div></div>`;
}

function modalView(){
  const m=UI.modal;
  if(m.type==='match'){
    const r=G.lastMatch;if(!r)return '';
    const h=C(r.h),a=C(r.a);
    const done=r.others||[];
    const names=[h.short,a.short],mo=r.ps&&r.ps.find(x=>x.id===r.motm);
    const tab=UI.mtab||'resume',tb=(v,l)=>`<button class="btn sm ${tab===v?'':'sec'}" data-a="mtab" data-v="${v}">${l}</button>`;
    const body=!r.ps||tab==='resume'?`<div style="max-height:340px;overflow:auto">${r.ev.map(e=>`<div class="ev ${e.k}"><span class="m">${e.m}'</span><span>${e.x}</span></div>`).join('')||'<p class="mut">Match fermé, peu d\'événements.</p>'}</div>`
      :tab==='stats'?statsHTML(r.stats[0],r.stats[1],r.ph,r.tp,names):ratingsHTML(r,names);
    return `<div class="overlay"><div class="modal wide"><div class="vs"><div>${kitTag(h,kits([h,a])[0])}</div><div class="score">${r.sh} - ${r.sa}</div><div>${kitTag(a,kits([h,a])[1])}</div></div>
    <p class="mut" style="text-align:center">Essais ${r.th}-${r.ta} · Pénalités ${r.pn[0]}-${r.pn[1]} · Drops ${r.dr[0]}-${r.dr[1]} · Possession ${r.ph}%-${100-r.ph}% · Cartons jaunes ${r.yc[0]}-${r.yc[1]}${r.att?` · Affluence ${r.att}`:''}</p>
    <p class="mut" style="text-align:center">Points de classement : ${!r.ko?`${h.short} ${(r.sh>r.sa?4:r.sh===r.sa?2:0)+r.bo[0]} · ${a.short} ${(r.sa>r.sh?4:r.sh===r.sa?2:0)+r.bo[1]}`:'match à élimination directe'}${r.so?' · qualification aux tirs au but':''}</p>
    ${r.wx?`<p class="mut" style="text-align:center">${wxTxt(r.wx)}${r.ref?' · Arbitre : '+refTxt(r.ref):''}</p>`:''}
    ${(r.h===G.meId||r.a===G.meId)&&r===G.lastMatch?`<div class="card" style="text-align:center;margin:10px 0"><b>Causerie d'après-match</b> ${r.talk?`<p>Tu as choisi : <b>${POSTTALK[r.talk]}</b>. ${r.talkTxt}</p>`:`<p class="mut">Ce que tu dis au vestiaire compte pour le moral du prochain match.</p><div class="row" style="justify-content:center">${Object.entries(POSTTALK).map(([v,l])=>`<button class="btn sec sm" data-a="postTalk" data-v="${v}">${l}</button>`).join('')}</div>`}</div>`:''}
    ${mo?`<p style="text-align:center">⭐ Homme du match : <b>${mo.n}</b> (${names[mo.s]}) · note <b class="${rc(mo.r)}">${mo.r.toFixed(1)}</b></p>`:''}
    ${r.ps?`<div class="row" style="justify-content:center;margin-bottom:8px">${tb('resume','Temps forts')}${tb('stats','Statistiques')}${tb('notes','Notes des joueurs')}</div>`:''}
    ${body}
    <h3 style="margin-top:12px">Autres résultats</h3>${done.filter(x=>!(x.h===r.h&&x.a===r.a)).map(x=>`<div>${C(x.h).short} <b>${x.sh} - ${x.sa}</b> ${C(x.a).short}</div>`).join('')}
    <p><button class="btn" data-a="closeModal">Continuer</button></p></div></div>`;
  }
  if(m.type==='prematch')return viewPrematch();
  if(m.type==='joker')return jokerModal();
  if(m.type==='ready')return `<div class="overlay"><div class="modal"><h2>Avant de continuer</h2><p class="mut">Ces points attendent ta décision :</p>${(UI.ready||[]).map((x,i)=>`<a class="todo ${x[4]>1?'urg':''}" data-a="readyFix" data-i="${i}"><span>${x[0]}</span><span>${x[1]}</span><span class="mut">›</span></a>`).join('')}<div class="row" style="margin-top:14px"><button class="btn sec" data-a="readyGo">Continuer quand même ▶</button><button class="btn sec" data-a="closeModal">Annuler</button></div></div></div>`;
  if(m.type==='live')return viewLive();
  if(m.type==='staff')return staffModal();
  if(m.type==='player')return playerModal();
  if(m.type==='club')return clubModal();
  if(m.type==='loan')return loanModal();
  if(m.type==='sellneg')return sellNegModal();
  if(m.type==='neg')return negModal();
  return '';
}

// Page d'un club (clic sur son nom) : niveau, effectif complet, espoirs
function clubModal(){
  const c=C(UI.cid);if(!c)return '';
  const kt=kits([c,c])[0],lgn=c.ext?lgName(c)+(CTY[c.cty]?', '+CTY[c.cty]:''):LEAGUES[c.lg]?LEAGUES[c.lg].name:'',rk=!c.ext&&G.L&&G.L[c.lg]?rankOf(c.id):0;
  const t=teamCalc({...c,lineup:autoLineup(c)}),sq=[...c.squad].sort((a,b)=>GORDER.indexOf(a.g)-GORDER.indexOf(b.g)||ovr(b)-ovr(a));
  return `<div class="overlay"><div class="modal wide"><div class="row" style="justify-content:space-between"><h2 style="margin:0">${kitTag(c,kt)} ${c.name}</h2><button class="btn sec sm" data-a="closeModal">${closeTxt(1)}</button></div>
  <p class="mut">${lgn}${rk?' · '+rk+'e'+(c.poule!=null&&G.L[c.lg]&&G.L[c.lg].poules>1?' de sa poule':''):''}${c.manager?' · manager : '+c.manager:''}${c.ext?'':' · budget '+k(c.bud)} · effectif ${c.squad.length} joueurs${(c.youth||[]).length?' · '+c.youth.length+' espoirs':''}</p>
  <div class="grid g2"><div><h3>Niveau de l'équipe</h3><table>${ratingRows(t)}</table></div>
  <div><h3>Meilleurs joueurs</h3>${sq.slice().sort((a,b)=>noteEst(b)-noteEst(a)).slice(0,5).map(p=>`<p>${plink(p)} · ${posL(p)} · <b class="${oc(noteEst(p))}">${noteTxt(p)}</b></p>`).join('')}</div></div>
  <h3>Effectif</h3><table><tr><th>Nom</th><th>Poste</th><th class="hm">Âge</th><th class="n">Note</th>${potTh()}<th class="n hm">Contrat</th><th class="hm">État</th></tr>
  ${sq.map(p=>`<tr><td>${plink(p)}</td><td>${posLS(p)}</td><td class="hm">${p.age}</td>${noteCell(p)}${potTd(p)}<td class="n hm">${p.ctr} an${p.ctr>1?'s':''}</td><td class="hm">${injTxt(p)}</td></tr>`).join('')}</table></div></div>`;
}

// Prêt d'un joueur : clubs où il serait titulaire (ou presque)
function loanModal(){
  const m=ME(),p=m.squad.find(x=>x.id===UI.pid);if(!p)return '';
  const ok=G.phase==='offseason'||windowOpen(),T=loanTargets(p);
  return `<div class="overlay"><div class="modal"><h2>Prêter ${p.name}</h2><p class="mut">Il part jouer jusqu'à la fin de la saison dans un club plus modeste qui paie son salaire, puis revient. Idéal pour faire jouer (et progresser) un jeune ou un remplaçant.</p>
  ${!ok?'<p class="ko">La fenêtre de transferts est fermée : les prêts se font à l’intersaison ou pendant le mercato d’hiver.</p>':T.length?`<table><tr><th>Club</th><th class="hm">Division</th><th>Rôle</th><th></th></tr>${T.map(x=>`<tr><td>${clubLink(x.c.id,x.c.name)}</td><td class="hm">${LEAGUES[x.c.lg].name}</td><td>${x.rk<STARTERS[p.g]?'titulaire':'rotation'}</td><td><button class="btn sm" data-a="loanDo" data-c="${x.c.id}">Prêter</button></td></tr>`).join('')}</table>`:'<p class="mut">Aucun club intéressé : il ne serait titulaire nulle part au même niveau ou plus bas.</p>'}
  <p><button class="btn sec" data-a="closeModal">Fermer</button></p></div></div>`;
}

// Négociation d'une offre reçue (vente) : historique des échanges et contre-proposition
function sellNegModal(){
  const o=(G.offers||[])[UI.oi];if(!o){return ''}offerTerms(o);
  const m=ME(),p=m.squad.find(x=>x.id===o.pid),c=C(o.club);if(!p||!c)return '';
  return `<div class="overlay"><div class="modal"><h2>Négociation : ${p.name}</h2>
  <p>${clubLink(c.id,c.name)} veut acheter <b>${p.name}</b> (${posL(p)}, ${Math.round(ovr(p))}, contrat ${p.ctr} an(s)) · valeur estimée ${k(valueOf(p))}.</p>
  <p>Offre actuelle : <b class="ok">${k(o.fee)}</b></p>
  ${o.hist.length?`<div class="card" style="margin:8px 0">${o.hist.map(h=>h.me!=null?`<p>➡ Toi : tu demandes <b>${k(h.me)}</b></p>`:`<p>⬅ ${c.short} : ${h.them!=null?`<b>${k(h.them)}</b> (${h.txt})`:h.txt}</p>`).join('')}</div>`:''}
  ${UI.negMsg?`<p class="warn">${UI.negMsg}</p>`:''}
  <div class="row"><label>Ta demande (k€)<br><input id="sn-ask" type="number" min="0" step="10" value="${Math.round(o.fee*1.35/10)*10}" style="width:120px"></label>
  <button class="btn" data-a="sellCounter">Faire une contre-proposition</button></div>
  <p class="mut">Chaque club a un prix maximum et une patience limitée : une demande raisonnable se négocie, une demande excessive peut le faire partir.</p>
  <p><button class="btn" data-a="acceptOffer" data-i="${UI.oi}">Accepter ${k(o.fee)}</button> <button class="btn bad sm" data-a="refuseOffer" data-i="${UI.oi}">Refuser</button> <button class="btn sec" data-a="closeModal">Fermer</button></p></div></div>`;
}

// Joker médical : choix d'un joueur libre du même poste pour remplacer un blessé de longue durée
function jokerModal(){
  const m=ME(),inj=m.squad.find(p=>p.id===UI.jid);if(!inj)return '';
  const L=jokerCandidates(inj);
  return `<div class="overlay"><div class="modal wide"><div class="row" style="justify-content:space-between"><h2 style="margin:0">🩹 Joker médical pour ${inj.name} ${hp('joker')}</h2><button class="btn sec sm" data-a="closeModal">✕ Fermer</button></div>
  <p class="mut">${inj.name} (${posL(inj)}) est absent ${injDur(inj.inj)}. Un joker doit être un joueur libre du même poste, son salaire doit tenir dans le salary cap (${k(Math.max(0,capOf(m)-mass(m)))} de marge) et son contrat s'arrête au retour du blessé.</p>
  ${UI.jmsg?`<p class="ko">${UI.jmsg}</p>`:''}
  ${L.length?`<table><tr><th>Joueur</th><th>Âge</th><th class="n">Note</th><th class="n">Salaire</th><th></th></tr>${L.map(p=>`<tr><td>${plink(p)}</td><td>${p.age}</td><td class="n ${oc(ovr(p))}"><b>${noteTxt(p)}</b></td><td class="n">${k(jokerSalary(p))}/an</td><td><button class="btn sm" data-a="jokerSign" data-id="${p.id}">Signer</button></td></tr>`).join('')}</table>`:'<p class="mut">Aucun joueur libre à ce poste pour le moment.</p>'}</div></div>`;
}
