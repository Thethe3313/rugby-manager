'use strict';
// ==== Vie du club (étapes 16 à 20) : conférences de presse, journal, récompenses, installations, anciens joueurs ====
// Tout ce fichier ne concerne que le club du joueur : les clubs de l'ordinateur et le calibrage des matchs ne changent pas.

// ---- Étape 16 : conférences de presse ----
// Avant un gros match (derby, élimination directe, adversaire du haut de tableau) et après, le journaliste pose une question : trois réponses possibles dans la messagerie.
// La question et les réponses dépendent du scénario : domicile ou extérieur, favori ou outsider, puis score, derby, exploit ou contre-performance.
// Une réponse = [clé, bouton, phrase, effets expliqués, effets] ; effets : sat (satisfaction du groupe), board (président), fans (supporters).
function presseOpt(k,label,quote,eff,extra){
  const s=v=>(v>0?'+':'−')+Math.abs(v),txt=[];
  if(extra)txt.push(extra);
  if(eff.sat)txt.push(`satisfaction du groupe ${s(eff.sat)}`);
  if(eff.board)txt.push(`confiance du président ${s(eff.board)}`);
  if(eff.fans)txt.push(`supporters ${s(eff.fans)}`);
  const t=txt.join(', ');
  return[k,label,`« ${quote} »`,t.charAt(0).toUpperCase()+t.slice(1)+'.',eff];
}
// écart de force à partir duquel on parle de favori ou d'outsider
const presseGap=(m,o)=>clubStr(m)-clubStr(o);
// Avant le match (les clés hum / amb / pro règlent aussi le moral du match, voir presseMor)
function pressePre(o,home){
  const m=ME(),gap=presseGap(m,o),derby=derbyOf(m.id,o.id);
  const hum=gap>=4?'On est favoris sur le papier, mais le papier ne plaque personne.':gap<=-4?'Ils sont plus forts que nous, on va s’accrocher et saisir nos chances.':'C’est du cinquante-cinquante, on prépare ça sérieusement.';
  const amb=derby?'Un derby, ça ne se joue pas, ça se gagne.':gap<=-4?'On n’y va pas pour faire de la figuration, on y va pour gagner.':home?'Chez nous, devant notre public, on veut les quatre points.':'On ne fait pas le déplacement pour un bonus défensif.';
  const pro=home?'Ils viennent chez nous ? Qu’ils profitent du voyage, c’est tout ce qu’ils ramèneront.':'Il paraît que leur stade fait peur. On a surtout vu qu’il y avait de la place dans leur en-but.';
  return[
    presseOpt('hum','Rester humble',hum,{board:1},'moral +0,5 %'),
    presseOpt('amb','Afficher de l’ambition',amb,{},'moral +1,5 %, mais si tu perds les supporters t’en veulent (−3)'),
    presseOpt('pro','Chambrer l’adversaire',pro,{fans:2},'ton moral +2 %, celui de l’adversaire aussi')];
}
// Après le match : la question et les réponses selon le résultat
function pressePost(o,my,op){
  const m=ME(),d=my-op,gap=presseGap(m,o),derby=derbyOf(m.id,o.id),sc=`${my}-${op}`;
  const arb=presseOpt('arb','Critiquer l’arbitrage','Certaines décisions m’interrogent…',{fans:3,board:-2});
  if(d>0&&gap<=-4)return{q:`${sc}, personne ne vous voyait battre ${o.short} ! Comment expliquez-vous cet exploit ?`,opts:[
    presseOpt('fel','Saluer les joueurs','Ils y ont cru du début à la fin. Chapeau à eux.',{sat:3}),
    presseOpt('haut','Voir plus haut','Et pourquoi on s’arrêterait là ?',{fans:4,board:-1}),
    presseOpt('cal','Garder les pieds sur terre','Un exploit ne fait pas une saison.',{board:2})]};
  if(d>=15)return{q:`${sc}, quelle démonstration contre ${o.short} ! Votre sentiment ?`,opts:[
    presseOpt('fel','Féliciter le groupe','Les garçons ont été énormes, je suis fier d’eux.',{sat:3}),
    presseOpt('sup','Remercier les supporters',derby?'Ce derby, on l’a gagné pour eux.':'Ils nous ont portés, cette victoire est aussi la leur.',{fans:derby?4:3}),
    presseOpt('exi','En vouloir encore plus','C’est bien, mais on a encore laissé des essais en route.',{board:3,sat:-1})]};
  if(d>0)return{q:d<=7?`${sc} contre ${o.short}, au bout du suspense ! Vous avez eu peur ?`:`Victoire ${sc} contre ${o.short}. Satisfait ?`,opts:[
    presseOpt('fel',d<=7?'Saluer leur caractère':'Féliciter le groupe',d<=7?'Ils sont allés la chercher avec les tripes.':'Un match sérieux, les garçons ont fait le travail.',{sat:3}),
    presseOpt('sup','Remercier les supporters',derby?'Gagner un derby avec ce public, il n’y a rien de mieux.':'Dans les moments difficiles, on les a entendus.',{fans:derby?4:2}),
    presseOpt('exi','Rester exigeant','On prend les points, mais il y a beaucoup à corriger.',{board:3,sat:-1})]};
  if(d===0)return{q:`Match nul ${sc} contre ${o.short}. Un point de gagné ou deux de perdus ?`,opts:[
    presseOpt('pos','Voir le positif','On n’a rien lâché, ce point comptera.',{sat:2}),
    presseOpt('reg','Regretter l’occasion','On devait gagner ce match, point final.',{board:2,sat:-1}),
    arb]};
  if(d>=-7)return{q:`Défaite ${sc} contre ${o.short}, pour quelques points seulement. Qu’est-ce qui a manqué ?`,opts:[
    presseOpt('def','Défendre ses joueurs','Ils ont tout donné, ça s’est joué à rien.',{sat:3}),
    arb,
    presseOpt('ass','Assumer','Mes choix de fin de match ne les ont pas aidés.',{board:3,fans:-1})]};
  if(d<=-20||gap>=4)return{q:d<=-20?`${sc} contre ${o.short}, c’est une lourde défaite. Que s’est-il passé ?`:`Défaite ${sc} contre ${o.short}, que vous deviez battre. Comment l’expliquez-vous ?`,opts:[
    presseOpt('exc','S’excuser auprès des supporters','Ils méritaient mieux que ça. Pardon.',{fans:2}),
    presseOpt('sec','Secouer le vestiaire','Ce n’est pas digne de ce maillot. Il y aura des changements.',{board:3,sat:-3}),
    presseOpt('ass','Tout prendre sur soi','Le seul responsable, c’est moi. Laissez les joueurs tranquilles.',{sat:2,board:-1})]};
  return{q:`Défaite ${sc} contre ${o.short}. Votre réaction ?`,opts:[
    presseOpt('def','Garder confiance','Il y a eu de bonnes choses, ce groupe va réagir.',{sat:2}),
    presseOpt('sec','Hausser le ton','J’attends beaucoup plus de certains.',{board:2,sat:-2}),
    presseOpt('ass','Assumer','On s’est trompés dans le plan de jeu, c’est ma responsabilité.',{board:3,fans:-1})]};
}
function presseBig(nm){
  const m=ME(),f=nm.f,o=C(f.h===m.id?f.a:f.h);if(!o)return null;
  if(derbyOf(m.id,o.id))return derbyOf(m.id,o.id);
  if(nm.ko)return nm.lab||'Match à élimination directe';
  if(o.lg===m.lg&&G.phase==='season'&&rankOf(o.id)&&rankOf(o.id)<=3)return`Choc contre le ${rankOf(o.id)}e du classement`;
  return null;
}
function presseDay(nx){
  const m=ME();if(!m||G.phase!=='season'||!nx||!nx.f)return;
  if(G.presseLast&&dDiff(G.presseLast,G.date)<6)return;
  const why=presseBig(nx);if(!why)return;
  const home=nx.f.h===m.id,o=C(home?nx.f.a:nx.f.h);
  G.presseLast=G.date;G.presse={opp:o.id,big:why,k:null};
  mail('Presse',`🎤 Conférence de presse avant ${o.short}`,`Demain : <b>${why}</b> ${home?'contre':'chez'} ${o.name}. Les journalistes t’attendent : « Coach, comment abordez-vous ce match ? » Choisis ta réponse.`,{ch:{type:'pre',opts:pressePre(o,home)},imp:true});
}
// Effets des réponses des messages créés avant l'adaptation au scénario (anciennes sauvegardes)
const PRESSE_OLD={hum:{board:1},amb:{},pro:{fans:2},def:{sat:2},arb:{fans:3,board:-2},ass:{board:3,fans:-1}};
// Réponse du joueur à une question (avant ou après le match)
function presseAnswer(id,k){
  const x=(G.mail||[]).find(y=>y.id===id);if(!x||!x.ch||x.ans)return;
  const o=x.ch.opts.find(a=>a[0]===k);if(!o)return;
  x.ans=k;
  const C_=G.coach,e=o[4]||PRESSE_OLD[k]||{};
  if(e.sat)for(const p of ME().squad)p.sat=clamp((p.sat==null?60:p.sat)+e.sat,0,100);
  if(C_){if(e.board)C_.board=clamp(C_.board+e.board,0,100);if(e.fans)C_.fans=clamp(C_.fans+e.fans,0,100)}
  if(x.ch.type==='pre'){if(G.presse)G.presse.k=k}
  else addNews(`🎤 Le coach de ${ME().short} : ${o[2]}`);
}
// Moral du match (appelé par newMatch pour le club du joueur) : renvoie le multiplicateur pour toi et pour l'adversaire
function presseMor(oppId){
  const P=G.presse;if(!P||P.opp!==oppId||!P.k)return[1,1];
  return{hum:[1.005,1],amb:[1.015,1],pro:[1.02,1.02]}[P.k]||[1,1];
}
// Après le match : sanction éventuelle de l'ambition, puis question d'après-match adaptée au résultat
function presseAfter(r){
  const m=ME(),P=G.presse;if(!P)return;
  const home=r.h===m.id,o=C(home?r.a:r.h);if(!o||o.id!==P.opp)return;
  const my=home?r.sh:r.sa,op=home?r.sa:r.sh,C_=G.coach;
  if(P.k==='amb'&&my<op&&C_)C_.fans=clamp(C_.fans-3,0,100);
  delete G.presse;
  const Q=pressePost(o,my,op);
  mail('Presse',`🎤 Conférence de presse d’après-match : ${o.short}`,`« ${Q.q} » Choisis ta réponse.`,{ch:{type:'post',opts:Q.opts}});
}

// ---- Étape 17 : le journal de la journée (« L’Ovalie Quotidienne », journal inventé) ----
// Après chaque journée de ton championnat : le titre du jour (surprise, carton, festival d’essais), les résultats, une éventuelle polémique et ton club dans la presse.
function gazette(lg){
  const L=G.L[lg],m=ME(),w=L.week-1,res=(L.results[w]||[]);if(!res.length)return;
  const nm=id=>C(id)?C(id).short:'?',sc=r=>`${nm(r.h)} ${r.sh}-${r.sa} ${nm(r.a)}`;
  // classement avant cette journée approché par la force des équipes : la plus grosse surprise
  const str=id=>clubStr(C(id)),win=r=>r.sh>r.sa?r.h:r.sa>r.sh?r.a:null;
  const up=res.filter(r=>win(r)).map(r=>({r,gap:str(r.h===win(r)?r.a:r.h)-str(win(r))})).sort((a,b)=>b.gap-a.gap)[0];
  const big=[...res].sort((a,b)=>Math.abs(b.sh-b.sa)-Math.abs(a.sh-a.sa))[0];
  const fest=[...res].sort((a,b)=>(b.th+b.ta)-(a.th+a.ta))[0];
  const mine=res.find(r=>r.h===m.id||r.a===m.id);
  let head;
  if(up&&up.gap>=4)head=`Surprise : ${nm(win(up.r))} renverse ${nm(up.r.h===win(up.r)?up.r.a:up.r.h)} (${up.r.sh}-${up.r.sa})`;
  else if(Math.abs(big.sh-big.sa)>=25)head=`Démonstration : ${nm(win(big))} écrase ${nm(big.h===win(big)?big.a:big.h)} (${big.sh}-${big.sa})`;
  else if(fest.th+fest.ta>=10)head=`Festival d’essais : ${fest.th+fest.ta} essais dans ${nm(fest.h)}-${nm(fest.a)}`;
  else if(mine)head=`${win(mine)===m.id?'Victoire':win(mine)?'Défaite':'Match nul'} de ${m.short} : ${sc(mine)}`;
  else head=`Journée ${w+1} : ${sc(res[0])}`;
  const cards=[...res].filter(r=>r.yc).sort((a,b)=>(b.yc[0]+b.yc[1])-(a.yc[0]+a.yc[1]))[0],yc=cards?cards.yc[0]+cards.yc[1]:0;
  const pol=yc>=4?`<p><b>Polémique :</b> ${yc} cartons jaunes dans ${nm(cards.h)}-${nm(cards.a)}. Les entraîneurs dénoncent un arbitrage « à la tête du client », la commission de discipline va se pencher sur le dossier.</p>`:'';
  const t=sortedTable(lg,m.poule),rk=t.findIndex(x=>x.id===m.id)+1,lead=t[0]?C(t[0].id).short:'';
  const press=mine?(win(mine)===m.id?`« ${m.short} sait gagner : ${sc(mine)}, et la ${rk}e place au classement. »`:win(mine)?`« ${m.short} tombe d’un cran : ${sc(mine)}, ${rk}e du classement. Le coach sous pression ? »`:`« ${m.short} accroché : ${sc(mine)}. »`):'';
  const date=fmtD(G.date,true);
  const ed=`<div style="border:1px solid var(--line);border-radius:8px;padding:12px"><div class="mut" style="font-variant:small-caps;letter-spacing:1px">L’Ovalie Quotidienne · ${date} · journée ${w+1}</div><h3 style="margin:6px 0">${head}</h3><p><b>Les résultats</b><br>${res.map(sc).join('<br>')}</p>${pol}<p><b>Au classement</b> : ${lead} en tête. ${press}</p></div>`;
  mail('L’Ovalie Quotidienne',`📰 ${head}`,ed);
  G.news=G.news||[];
}

// ---- Étape 18 : récompenses de la saison et records ----
// Nuits du rugby de fin de saison, dans ton championnat : meilleur joueur (note moyenne), révélation (22 ans ou moins), meilleur marqueur d’essais, équipe type, entraîneur de l’année.
function awardsSeasonEnd(){
  const m=ME(),lg=m.lg;if(!G.L[lg])return;
  G.awards=G.awards||[];
  const cl=clubsIn(lg),ent=[];
  for(const c of cl)for(const p of c.squad){if(p.st&&p.st.mj>=8&&p.st.nn)ent.push({p,c,avg:p.st.nt/p.st.nn})}
  if(ent.length<20)return;
  const pl=e=>({id:e.p.id,n:e.p.name,c:e.c.short,pos:posL(e.p),avg:Math.round(e.avg*100)/100,es:e.p.st.es,age:e.p.age,me:e.c.id===m.id});
  const best=[...ent].sort((a,b)=>b.avg-a.avg)[0];
  const rev=[...ent].filter(e=>e.p.age<=22).sort((a,b)=>b.avg-a.avg)[0];
  const tr=[...ent].sort((a,b)=>b.p.st.es-a.p.st.es)[0];
  // équipe type : le meilleur noté à chaque poste du XV
  const used=new Set(),xv=[];
  for(let i=0;i<15;i++){const s=SLOTS[i],c=ent.filter(e=>!used.has(e.p.id)&&s[3].includes(e.p.g)).sort((a,b)=>b.avg-a.avg)[0];if(c){used.add(c.p.id);xv.push({...pl(c),no:s[0]})}}
  // entraîneur de l’année : le club qui finit le plus au-dessus de ce que laissait prévoir sa force
  const byStr=[...cl].sort((a,b)=>clubStr(b)-clubStr(a)).map(c=>c.id),tab=sortedTable(lg,m.poule);
  const coach=[...tab].map((r,i)=>({id:r.id,gain:byStr.indexOf(r.id)-i})).sort((a,b)=>b.gain-a.gain||0)[0];
  const A={s:seasonLabel(),lg,best:pl(best),rev:rev?pl(rev):null,tr:pl(tr),xv,coach:coach?C(coach.id).short:null,coachMe:coach&&coach.id===m.id,gain:coach?coach.gain:0};
  G.awards.unshift(A);if(G.awards.length>20)G.awards.length=20;
  const mine=[best.c.id===m.id&&'Meilleur joueur',rev&&rev.c.id===m.id&&'Révélation',tr.c.id===m.id&&'Meilleur marqueur d’essais',A.coachMe&&'Entraîneur de l’année'].filter(Boolean),inXI=xv.filter(x=>x.me).length;
  addNews(`🏅 Trophées ${A.s} : meilleur joueur ${best.p.name} (${best.c.short}), révélation ${rev?rev.p.name:'—'}.`);
  mail('La Ligue',`🏅 Trophées de la saison ${A.s}`,`Les trophées du ${LEAGUES[lg].name} sont décernés.<br><br>Meilleur joueur : <b>${best.p.name}</b> (${best.c.short}, ${A.best.avg}/10)<br>Révélation : <b>${rev?rev.p.name+' ('+rev.c.short+')':'—'}</b><br>Meilleur marqueur d’essais : <b>${tr.p.name}</b> (${tr.c.short}, ${tr.p.st.es})<br>Entraîneur de l’année : <b>${A.coach||'—'}</b>${A.coachMe?' — c’est toi !':''}<br><br>${mine.length?'🎉 Récompenses pour ton club : <b>'+mine.join(', ')+'</b>. ':''}${inXI?`${inXI} de tes joueur(s) dans l’équipe type.`:'Aucun de tes joueurs dans l’équipe type.'}`,{act:{tab:'histo'}});
  if(A.coachMe&&G.coach)G.coach.prest=(G.coach.prest||0)+2;
}

// ---- Étape 19 : installations du club ----
// Trois installations, niveaux de 1 à 5 (2 = standard en Top 14 et Pro D2, 1 en dessous). Chaque amélioration se commande, coûte de l’argent (moitié à la commande, moitié à la livraison)
// et n’est livrée qu’au début de la saison suivante. Effets pour le club du joueur uniquement, comparés au niveau 2.
const FAC={
  ent:{n:'Centre d’entraînement',ic:'🏋️',eff:l=>`progression des joueurs ${l>=2?'+':'−'}${Math.abs(l-2)*4} % et récupération ${l>=2?'+':'−'}${Math.abs(l-2)*3} %`},
  for:{n:'Centre de formation',ic:'🎓',eff:l=>`niveau du centre de formation ${l>=2?'+':'−'}${Math.abs(l-2)} (sur 20), meilleurs jeunes`},
  sta:{n:'Stade',ic:'🏟️',eff:l=>`recettes de billetterie ${l>=2?'+':'−'}${Math.abs(l-2)*5} %`}};
const FACCOST=[0,0,300,800,1500,2500]; // k€ pour atteindre le niveau (indice)
function facOf(c){
  if(!c.fac){const b=c.lg==='t14'||c.lg==='pd2'?2:1;c.fac={ent:b,for:b,sta:b,pr:[]}}
  return c.fac;
}
const facK=(c,k)=>c.fac?c.fac[k]-2:0;
function facBuy(k){
  const m=ME(),F=facOf(m),lv=F[k];
  if(lv>=5||F.pr.some(x=>x.k===k))return'Amélioration impossible.';
  const cost=FACCOST[lv+1];
  if(m.budget<cost/2)return'Trésorerie insuffisante pour la première moitié du paiement.';
  m.budget-=cost/2;G.fin.opex+=cost/2;
  F.pr.push({k,to:lv+1,s:G.season+1,rest:cost/2});
  mail('Le président',`Travaux : ${FAC[k].n} niveau ${lv+1}`,`Les travaux de ton ${FAC[k].n.toLowerCase()} sont lancés (niveau ${lv+1}). Première moitié payée : ${fmtK(cost/2)}. Livraison au début de la saison prochaine, solde de ${fmtK(cost/2)} à ce moment-là.`);
  return null;
}
// Livraison au début de la saison suivante
function facSeasonEnd(){
  const m=ME(),F=m&&m.fac;if(!F||!F.pr.length)return;
  for(const x of [...F.pr]){
    if(x.s>G.season+1)continue;
    F.pr=F.pr.filter(y=>y!==x);F[x.k]=x.to;m.budget-=x.rest;G.fin.opex+=x.rest;
    mail('Le président',`✅ ${FAC[x.k].n} niveau ${x.to} livré`,`Les travaux sont terminés. ${FAC[x.k].n} niveau ${x.to} : ${FAC[x.k].eff(x.to)}. Solde payé : ${fmtK(x.rest)}.`);
  }
}

// ---- Étape 20 : les anciens joueurs se reconvertissent dans le staff ----
// Un joueur de bon niveau (65 ou plus) qui prend sa retraite arrive sur le marché du staff, dans le poste qui lui correspond : avants (pilier, talonneur, deuxième ligne, troisième ligne)
// → entraîneur des avants ; bon buteur → entraîneur des buteurs ; autres → entraîneur des trois-quarts. Sa qualité vient de sa note et de son professionnalisme.
// Un ancien joueur de ton club est signalé par un message et accepte ton offre un peu moins cher (attachement au club).
function retiredToStaff(p,c){
  if(ovr(p)<65)return;
  const role=['PIL','TAL','2L','3L'].includes(p.g)?'av':(p.but||0)>=15?'but':'tq';
  const q=clamp(Math.round(4.5+ovr(p)/99*10+(p.pro||10)/20*3.5),5,19);
  const mine=c===ME();
  const s={id:G.nid++,name:p.name,role,q,age:p.age,sal:staffSal(q,'t14'),ctr:0,ask:mine?.8:.9,ex:{c:c.short,o:Math.round(ovr(p)),caps:p.caps||0,me:mine}};
  if(!p.real)s.f=true;
  G.staffPool=G.staffPool||[];G.staffPool.push(s);
  if(G.staffPool.length>70)G.staffPool.sort((a,b)=>b.q-a.q).length=70;
  if(mine&&q>=9)mail('Directeur sportif',`🏉 ${p.name} raccroche : un futur entraîneur ?`,`${p.name} (${posL(p)}, ${Math.round(ovr(p))}) met fin à sa carrière après ses années au club. Il est disponible comme <b>${STAFF_ROLES[role].n.toLowerCase()}</b> (qualité ${q}/20) et connaît la maison : il accepte ton offre un peu moins cher. Regarde dans l’onglet Staff.`,{act:{tab:'staff'}});
}
