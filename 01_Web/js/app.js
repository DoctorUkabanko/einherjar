/* ============ APP-ENGINE v3 · Einherjar · neutrale Konsequenzen, Auswertung am Ende ============ */

const SECTIONS = ['welcome','s1','s2','s3','eval'];
const S = { s1:S1, s2:S2, s3:S3 };
Object.assign(S1.nodes, S1_NODES_B, S1_NODES_C);
let state = {};

function stateOf(id){
  if(!state[id]) state[id] = { cur: S[id].first, log: [] };
  return state[id];
}

function choose(sid,i){
  const st = stateOf(sid), n = S[sid].nodes[st.cur], o = n.opts[i];
  st.log.push({node:st.cur, q:n.q, day:n.day||'', i:i});
  st.cur = o.next || n.next;
  render(sid);
}

function restart(sid){ state[sid]=null; render(sid); }

/* ---------- Medien ---------- */
function mediaFor(sid){
  const s=S[sid];
  return `<img class="media" src="${s.img}" alt="${s.title}" style="width:100%;border-radius:12px;margin:0.6rem 0;display:block">`
    + `<p style="font-size:.7rem;color:#7a6fb5;margin:-0.4rem 0 0.8rem">${s.credit}</p>`;
}
function mediaForNode(node){
  if(!node.media) return '';
  let inner;
  if(node.mediaType==='video'){
    inner = `<div class="video"><iframe src="${node.media}" title="${node.mediaCaption||'Video'}" allowfullscreen></iframe></div>`;
  } else if(node.mediaType==='gif'){
    inner = `<img class="media" src="${node.media}" alt="" style="width:100%;border-radius:12px;display:block">`;
  } else {
    inner = `<img class="media" src="${node.media}" alt="" style="width:100%;max-height:380px;object-fit:cover;border-radius:12px;display:block">`;
  }
  return `<div class="card">${inner}${node.mediaCaption?`<p style="font-size:.78rem;color:#a99ed6;margin:.5rem 0 0">${node.mediaCaption}</p>`:''}</div>`;
}

/* ---------- Views ---------- */
function viewWelcome(){
  return `
<div class="hero">
<h2>EINHERJAR</h2>
<p><strong>Krisenstab-Übungsplattform der Gemeinde Ilsede</strong> – in der nordischen Mythologie sind die Einherjar die Krieger, die in Walhalla jeden Tag üben, damit sie am Tag von Ragnarök bereit sind. Genau dafür steht diese Plattform: Wir üben den Ernstfall, bevor er eintritt.</p>
<p>Hier kannst du alle drei Basisszenarien aus Kapitel 9.1 des IT-Notfallhandbuchs (Bifröst) digital durchspielen: Zu jeder Entscheidung erhältst du eine neutrale Beschreibung der Konsequenzen – <strong>keine Auflösung während der Übung</strong>. Erst die Abschluss-Auswertung zeigt, wie dein Verlauf im Vergleich zur Notfallhandbuch-Linie einzuordnen ist.</p>
</div>
<div class="sc-cards">
${['s1','s2','s3'].map(k=>{const s=S[k];return `<a class="scard" href="#${k}"><img class="media" src="${s.img}" alt="${s.title}"><div class="pad"><span class="badge">${s.num}</span><span class="badge">${s.variant.split('·')[0]}</span><h3>${s.title}</h3><p style="font-size:.9rem;color:#b8aee8;margin-top:.4rem">${s.desc}</p></div></a>`}).join('')}
</div>
<div class="card"><h3>So läuft eine Übung ab (Standardablauf, Kap. 9.2)</h3><ol class="timeline" style="margin-left:1.2rem"><li>Vorbereitung &amp; Einladung mit Rollenkarten (Übungsleitung)</li>
<li>Briefing: real entscheiden, protokollieren</li>
<li>Simulation: Entscheidungen nach Kap. 6–8, Injektionen durch die Übungsleitung</li>
<li>Protokoll nach Anhang C, Direkt-Nachbesprechung, Auswertung binnen 10 Arbeitstagen</li></ol></div>
`;
}

function lastConsequence(sid){
  const st=stateOf(sid);
  if(!st.log.length) return '';
  const last=st.log[st.log.length-1];
  const opt=S[sid].nodes[last.node].opts[last.i];
  return `<div class="card" style="border-left:4px solid var(--purple)"><strong>⏱ ${last.day} · Konsequenz deiner Entscheidung:</strong><br><span style="color:#c9c2ea">${opt.fb}</span></div>`;
}

function nodeHTML(sid){
  const s=S[sid], st=stateOf(sid);
  const n=S[sid].nodes[st.cur];
  if(!n || n.final || st.cur==='done') return evalView(sid,false);
  return `<div class="card"><span class="badge">${s.num}</span><span class="badge">${s.variant}</span><h2 style="margin:.6rem 0">${s.title}</h2></div>
  ${st.log.length===0?`<div class="step"><strong>📄 Lagebild:</strong><br>${s.brief}</div>${s.lessons||''}`:''}
  ${lastConsequence(sid)}
  ${st.log.length===0?`<div class="card"><h3>📋 Übungsrahmen</h3>${s.tasks}<p><strong>Angesprochene Krisenstab-Funktionen gesamt:</strong><br>${s.roles.map(r=>`<span class="role-tag">${r}</span>`).join(' ')}</p></div>`:''}
  <div class="card" style="background:#241b52"><strong>📍 ${n.day} · Phase: ${n.phase}</strong></div>
  ${n.inject?`<div class="step" style="border-color:var(--amber)"><strong>⚠️ ${n.inject}</strong></div>`:''}
  ${n.roles?`<div class="card" style="background:#241b52"><strong>👤 In dieser Phase gefordert:</strong><br>${n.roles.map(r=>`<span class="role-tag" style="background:#372a75">${r}</span>`).join(' ')}</div>`:''}
  ${mediaForNode(n)}
  <div class="step"><h3 style="margin-bottom:.6rem">❓ ${n.q}</h3>
  ${n.opts.map((o,i)=>`<button class="opt" onclick="choose('${sid}',${i})">${o.t}<small>${o.d}</small></button>`).join('')}</div>
  ${st.log.length?`<div class="card"><h3>Dein Verlauf:</h3><ol class="timeline" style="margin-left:1.2rem">${st.log.map(l=>`<li>${l.day}: ${S[sid].nodes[l.node].q}`).join('')}</ol></div>`:''}
  `;
}

/* ---------- Auswertung: neutral, erst am Ende ---------- */
function evalView(sid,fromNav){
  const s=S[sid], st=stateOf(sid);
  const log=st.log, total=log.length;
  let headline, color, story='';
  if(total===0){
    return `<div class="card"><span class="badge">${s.num}</span><h2 style="margin:.6rem 0">Auswertung: ${s.title}</h2>
    <p>Diese Übung wurde noch nicht gespielt.</p><button class="cta" onclick="restart('${sid}')">Übung starten</button></div>`;
  }
  /* Handlungsfelder bewerten */
  const resMap = sid==='s1' ? S1_RES : null;
  const fields={};
  log.forEach(l=>{
    const o=S[sid].nodes[l.node].opts[l.i];
    if(!resMap) return;
    if(!fields[o.res]) fields[o.res]=[];
    fields[o.res].push(o.sev);
  });
  let goodCount=0, warnCount=0, badCount=0;
  log.forEach(l=>{const o=S[sid].nodes[l.node].opts[l.i];
    if(o.sev==='good') goodCount++; else if(o.sev==='warn') warnCount++; else badCount++;});
  if(goodCount===total){headline='Musterhaft – nahe an der Notfallhandbuch-Linie'; color='var(--green)'; story='Alle Entscheidungen lagen auf oder nahe der im Notfallhandbuch vorgesehenen Linie.';}
  else if(goodCount+warnCount>=Math.ceil(total*0.7)){headline='Solider Verlauf mit Verbesserungspotenzial'; color='var(--amber)'; story='Insgesamt beherrscht, aber einzelne Entscheidungen haben Zeit, Vertrauen oder Optionen gekostet.';}
  else{headline='Krisenhafter Verlauf – erhebliche Auswirkungen'; color='var(--red)'; story='Mehrere zentrale Entscheidungen wichen von der Handbuchlinie ab. In einer echten Lage wären Folgekosten, Ausfallzeiten und Reputationsschäden deutlich höher gewesen.';}

  let fieldRows='';
  if(resMap){
    fieldRows = Object.keys(fields).map(k=>{
      const r=resMap[k]; if(!r) return '';
      const arr=fields[k];
      const bads=arr.filter(x=>x==='bad').length, warns=arr.filter(x=>x==='warn').length;
      let verdict='solide', vc='var(--green)', note=r.good;
      if(bads>warns){verdict='kritisch'; vc='var(--red)'; note=r.bad;}
      else if(bads||warns){verdict='verbesserungswürdig'; vc='var(--amber)'; note=r.part;}
      return `<tr><td>${r.name}</td><td style="color:${vc}">${verdict}</td><td style="font-size:.85rem">${note}</td></tr>`;
    }).join('');
  }

  return `<div class="card"><span class="badge">${s.num}</span><h2 style="margin:.6rem 0">Auswertung: ${s.title}</h2></div>
  ${mediaFor(sid)}
  <div class="step"><h3 style="color:${color}">${headline}</h3><p>${story}</p>
  <table><tr><th>Kriterium</th><th>Ergebnis</th></tr>
  <tr><td>Entscheidungen auf Handbuchlinie</td><td>${goodCount}/${total}</td></tr>
  <tr><td>Entscheidungen mit Abweichungen</td><td>${warnCount}</td></tr>
  <tr><td>Kritische Abweichungen</td><td>${badCount}</td></tr>
  </table>
  ${fieldRows?`<h3>Bewertung nach Handlungsfeldern</h3><table><tr><th>Handlungsfeld</th><th>Bewertung</th><th>Anmerkung</th></tr>${fieldRows}</table>`:''}
  ${resMap?`<div class="card"><h3>Was du mitnehmen solltest</h3><ul class="timeline" style="margin-left:1.2rem">${Object.keys(fields).map(k=>{const r=resMap[k];if(!r)return '';const arr=fields[k];const bads=arr.filter(x=>x==='bad').length,warns=arr.filter(x=>x==='warn').length;const text=bads>=warns&&bads>0?r.bad:(bads||warns?r.part:r.good);return '<li><strong>'+r.name+':</strong> '+text+'</li>';}).join('')}</ul></div>`:''}
  ${sid==='s1'?`<div class="card"><h3>🏷 Einordnung anhand realer Kommunalfälle</h3>
    <p style="font-size:.9rem;color:#c9c2ea">So haben echte Kommunen auf vergleichbare Lagen reagiert – prüfe anhand der Auswertung oben, wie weit dein Durchlauf von diesem Verhalten entfernt war:</p>
    <table><tr><th>Fall</th><th>Zentrale Fakten</th></tr>
    ${S1_CMP.cases.map(c=>`<tr><td><strong>${c.name}</strong></td><td><ul class="timeline" style="margin:.2rem 0 .2rem 1rem">${c.facts.map(f=>`<li>${f}</li>`).join('')}</ul></td></tr>`).join('')}
    </table>
    <p style="font-size:.78rem;color:#7a6fb5">${S1_CMP.sources}</p></div>`:''}
  <div class="card"><h3>Empfehlung für die Nachbesprechung (Kap. 9.2)</h3><ul class="timeline" style="margin-left:1.2rem"><li>Entscheidungen und Konsequenzen im Krisenstab besprechen (Direkt-Nachbesprechung 20–30 Min.)</li><li>Offene Punkte ins Protokoll nach Anhang C</li><li>Maßnahmenliste mit Verantwortlichen und Terminen (Übungsleitung, binnen 10 Arbeitstagen)</li></ul></div>
  <button class="cta" onclick="restart('${sid}')">Übung erneut spielen</button>
  </div>`;
}

/* ---------- Router ---------- */
function render(sid){
  const app=document.getElementById('app');
  document.querySelectorAll('nav a').forEach(a=>a.classList.remove('active'));
  const idx=SECTIONS.indexOf(sid);
  if(idx>=0) document.querySelectorAll('nav a')[idx].classList.add('active');
  if(sid==='eval'){
    app.innerHTML=`<div class="card"><h2>Gesamtauswertung aller Übungen</h2><p>Deine durchgespielten Wege im Überblick – Bewertung erst hier, nicht während der Übung:</p></div>`+
      ['s1','s2','s3'].map(k=>`<div class="card">${evalView(k,true)}</div>`).join('');
    return;
  }
  app.innerHTML = sid==='welcome' ? viewWelcome() : nodeHTML(sid);
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',()=>{const h=location.hash.slice(1); render(SECTIONS.includes(h)?h:'welcome');});
render(location.hash && SECTIONS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'welcome');
