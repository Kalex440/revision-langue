/* =====================================================================
   Révision langue — moteur « Écriture » (alphabet, tracer, reconnaître, écrire)
   Données : window.ECRITURE (<langue>/data/ecriture.js) ; window.LECONS pour la dictée
   Progression : localStorage (ECRITURE.cle)
   ===================================================================== */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const melange = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const E = window.ECRITURE, L = window.LECONS || [];
  const LETTRES = E.groupes.flatMap(g => g.lettres.map(l => ({ c: l[0], lec: l[1], aide: l[2] || "", groupe: g.nom })));
  const DIR = E.rtl ? ' dir="rtl"' : "";
  let P; try { P = Object.assign({ rates: {}, sues: {} }, JSON.parse(localStorage.getItem(E.cle)) || {}); } catch (e) { P = { rates: {}, sues: {} }; }
  const ecrire = () => { try { localStorage.setItem(E.cle, JSON.stringify(P)); } catch (e) {} };
  function noter(cle, ok) { if (ok) { P.sues[cle] = (P.sues[cle] || 0) + 1; if (P.rates[cle] && --P.rates[cle] <= 0) delete P.rates[cle]; } else { P.rates[cle] = (P.rates[cle] || 0) + 1; delete P.sues[cle]; } ecrire(); }
  const prioriser = (liste, cle) => melange(liste).sort((a, b) => (P.rates[cle(b)] || 0) - (P.rates[cle(a)] || 0));

  function dire(t, lent) {
    if (!E.voix || !window.speechSynthesis) return;
    speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = E.langue; u.rate = lent ? 0.6 : 0.85;
    const vs = speechSynthesis.getVoices(), v = vs.find(x => x.lang === E.langue) || vs.find(x => (x.lang || "").slice(0, 2) === E.langue.slice(0, 2)); if (v) u.voice = v;
    speechSynthesis.speak(u);
  }
  const btnVoix = (t, cls = "lien") => E.voix ? `<button class="${cls}" data-dire="${esc(t)}" title="Écouter">🔊</button>` : "";
  const brancherVoix = z => z.querySelectorAll("[data-dire]").forEach(b => b.onclick = e => { e.stopPropagation(); dire(b.dataset.dire); });

  const ONGLETS = { alphabet: "🔤 " + (E.nomAlphabet || "L'alphabet"), tracer: "✍️ Tracer", reconnaitre: "🎯 Reconnaître", mots: E.dictee ? "🎧 Dictée" : "⌨️ Écrire des mots", bilan: "📊 À revoir" };
  if (E.tracer === false) delete ONGLETS.tracer;

  const MODES = {
    alphabet(z) {
      z.innerHTML = `${E.notes.map(n => `<p class="info">${n}</p>`).join("")}
        ${E.groupes.map(g => `<h3>${esc(g.nom)}</h3>${g.note ? `<p class="petit">${esc(g.note)}</p>` : ""}<div class="grille-lettres">${g.lettres.map(l => `
          <button class="lettre ${P.rates[l[0]] ? "a-revoir" : ""}" data-c="${esc(l[0])}"><span class="car"${DIR}>${esc(l[0])}</span><b>${esc(l[1])}</b>${l[2] ? `<small>${esc(l[2])}</small>` : ""}</button>`).join("")}</div>`).join("")}`;
      z.querySelectorAll(".lettre").forEach(b => b.onclick = () => dire(E.lireLettre ? E.lireLettre(b.dataset.c) : b.dataset.c));
    },
    tracer(z) {
      const groupes = E.groupes.filter(g => !g.pasTracer);
      let g = 0, i = 0;
      z.innerHTML = `<p class="consigne">Trace la lettre par-dessus le modèle gris, avec le doigt ou la souris. ${E.conseilTracer || ""}</p>
        <p><select id="grp">${groupes.map((x, k) => `<option value="${k}">${esc(x.nom)}</option>`).join("")}</select></p>
        <div class="trace-zone"><canvas id="cv" width="320" height="320" aria-label="Zone pour tracer la lettre"></canvas>
          <div class="trace-info"><p class="gros" id="lec"></p><p class="petit" id="aide"></p>${E.voix ? `<button class="btn sec" id="ec">🔊 Écouter</button>` : ""}
          <label class="petit"><input type="checkbox" id="guide" checked> Montrer le modèle</label></div></div>
        <p><button class="btn sec" id="pre">← Précédente</button> <button class="btn sec" id="eff">Effacer</button> <button class="btn" id="sui">Suivante →</button></p>`;
      const cv = $("#cv", z), ctx = cv.getContext("2d"); let traits = [], enCours = null;
      const lettre = () => groupes[g].lettres[i];
      function dessiner() {
        ctx.clearRect(0, 0, 320, 320); ctx.strokeStyle = "#ecdcd0"; ctx.lineWidth = 1; ctx.setLineDash([6, 6]);
        ctx.beginPath(); ctx.moveTo(160, 0); ctx.lineTo(160, 320); ctx.moveTo(0, 160); ctx.lineTo(320, 160); ctx.stroke(); ctx.setLineDash([]);
        if ($("#guide", z).checked) { ctx.fillStyle = "rgba(29,27,47,.13)"; ctx.font = `${E.tailleTrace || 230}px ${E.police}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.direction = E.rtl ? "rtl" : "ltr"; ctx.fillText(lettre()[0], 160, 170); }
        ctx.strokeStyle = "#ff5c8a"; ctx.lineWidth = 12; ctx.lineCap = ctx.lineJoin = "round";
        traits.forEach(t => { ctx.beginPath(); t.forEach((p, k) => k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); });
      }
      function maj() { traits = []; const l = lettre(); $("#lec", z).textContent = `${l[0]}  ·  ${l[1]}`; $("#aide", z).textContent = l[2] || ""; dessiner(); }
      const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 320 / r.width, (e.clientY - r.top) * 320 / r.height]; };
      cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); enCours = [pos(e)]; traits.push(enCours); dessiner(); };
      cv.onpointermove = e => { if (enCours) { enCours.push(pos(e)); dessiner(); } };
      cv.onpointerup = cv.onpointercancel = () => { enCours = null; };
      $("#grp", z).onchange = e => { g = +e.target.value; i = 0; maj(); };
      $("#guide", z).onchange = dessiner;
      $("#eff", z).onclick = () => { traits = []; dessiner(); };
      $("#sui", z).onclick = () => { i = (i + 1) % groupes[g].lettres.length; maj(); };
      $("#pre", z).onclick = () => { i = (i - 1 + groupes[g].lettres.length) % groupes[g].lettres.length; maj(); };
      if ($("#ec", z)) $("#ec", z).onclick = () => dire(E.lireLettre ? E.lireLettre(lettre()[0]) : lettre()[0]);
      (document.fonts && document.fonts.load ? document.fonts.load(`40px ${E.police}`, lettre()[0]) : Promise.resolve()).then(maj, maj);
    },
    reconnaitre(z) {
      let n = 0, bons = 0; const total = 12, liste = prioriser(LETTRES, l => l.c).slice(0, total);
      const tour = () => {
        if (n >= liste.length) { z.innerHTML = `<div class="fin"><p class="gros">${bons} / ${liste.length}</p><p>${bons === liste.length ? "Parfait !" : "Les lettres ratées reviennent en premier la prochaine fois."}</p><p><button class="btn" id="rec">🔁 Encore une série</button></p></div>`; $("#rec").onclick = () => MODES.reconnaitre(z); return; }
        const l = liste[n], inverse = n % 2 === 1;
        const autres = melange(LETTRES.filter(x => x.c !== l.c && x.lec !== l.lec && (x.groupe === l.groupe || LETTRES.length < 40))).slice(0, 3);
        const choix = melange([l, ...autres]);
        z.innerHTML = `<p class="petit">${n + 1} / ${liste.length}</p>
          ${inverse ? `<p class="consigne">Quelle lettre se lit « ${esc(l.lec)} » ? ${btnVoix(E.lireLettre ? E.lireLettre(l.c) : l.c)}</p>` : `<p class="consigne">Comment se lit cette lettre ?</p><p class="grosse-lettre"${DIR}>${esc(l.c)}</p>`}
          <div class="choix">${choix.map(x => `<button class="btn sec ${inverse ? "choix-car" : ""}" data-c="${esc(x.c)}"${inverse ? DIR : ""}>${esc(inverse ? x.c : x.lec)}</button>`).join("")}</div><p class="retour" aria-live="polite"></p>`;
        brancherVoix(z);
        z.querySelectorAll("[data-c]").forEach(b => b.onclick = () => {
          const ok = b.dataset.c === l.c; noter(l.c, ok); if (ok) bons++;
          z.querySelectorAll("[data-c]").forEach(x => { x.disabled = true; if (x.dataset.c === l.c) x.classList.add("bon"); }); if (!ok) b.classList.add("faux");
          $(".retour", z).innerHTML = `${ok ? "✅ Oui !" : "❌ Non :"} <span${DIR}>${esc(l.c)}</span> = <b>${esc(l.lec)}</b>${l.aide ? ` · ${esc(l.aide)}` : ""} <button class="btn" id="nx">Suivant →</button>`;
          dire(E.lireLettre ? E.lireLettre(l.c) : l.c); $("#nx", z).onclick = () => { n++; tour(); };
        });
      };
      tour();
    },
    mots(z) { E.dictee ? dictee(z) : composer(z); },
    bilan(z) {
      const r = Object.entries(P.rates).sort((a, b) => b[1] - a[1]), nSues = Object.keys(P.sues).length;
      z.innerHTML = `<div class="stats"><div><b>${nSues}</b><span>réussies</span></div><div><b>${r.length}</b><span>à revoir</span></div><div><b>${LETTRES.length}</b><span>lettres en tout</span></div></div>
        ${r.length ? `<h3>À revoir en premier</h3><div class="grille-lettres">${r.map(([c, f]) => { const l = LETTRES.find(x => x.c === c); return `<div class="lettre a-revoir"><span class="car"${DIR}>${esc(c)}</span><b>${esc(l ? l.lec : "")}</b><small>ratée ${f} fois</small></div>`; }).join("")}</div>` : `<p class="info">Rien à revoir pour l'instant. Fais une série « Reconnaître » ou « ${E.dictee ? "Dictée" : "Écrire des mots"} ».</p>`}
        <p><button class="lien" id="raz">Remettre à zéro</button></p>`;
      $("#raz").onclick = () => { if (confirm("Effacer ta progression d'écriture ?")) { P = { rates: {}, sues: {} }; ecrire(); MODES.bilan(z); } };
    }
  };

  /* Écrire un mot avec le clavier de lettres (kana, syriaque) */
  function composer(z) {
    let n = 0; const liste = prioriser(E.mots, m => m[0]).slice(0, 8), clavier = LETTRES.filter(l => !l.pasClavier);
    const tour = () => {
      if (n >= liste.length) { z.innerHTML = `<div class="fin"><p class="gros">Série terminée !</p><p><button class="btn" id="rec">🔁 Encore</button></p></div>`; $("#rec").onclick = () => composer(z); return; }
      const m = liste[n]; let rep = [];
      z.innerHTML = `<p class="petit">${n + 1} / ${liste.length}</p><p class="consigne">Écris « ${esc(m[2])} » : <b>${esc(m[1])}</b> ${btnVoix(m[0])}</p>
        <p class="reponse grosse"${DIR} aria-live="polite">…</p>
        <p><button class="btn sec" id="ret">⌫ Effacer une lettre</button> <button class="btn" id="ver">Vérifier</button> <button class="lien" id="ind">Indice</button></p><p class="retour" aria-live="polite"></p>
        ${E.groupes.filter(g => !g.pasClavier).map(g => `<details class="clavier-grp" ${g.ouvert !== false ? "open" : ""}><summary>${esc(g.nom)}</summary><div class="clavier"${DIR}>${g.lettres.map(l => `<button data-k="${esc(l[0])}" title="${esc(l[1])}">${esc(l[0])}</button>`).join("")}</div></details>`).join("")}`;
      brancherVoix(z); let rate = false;
      const maj = () => { $(".reponse", z).textContent = rep.join("") || "…"; };
      z.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { rep.push(b.dataset.k); maj(); });
      $("#ret", z).onclick = () => { rep.pop(); maj(); };
      $("#ind", z).onclick = () => { const k = Math.min(rep.length, [...m[0]].length - 1); $(".retour", z).innerHTML = `Indice : la lettre suivante est <span class="car-inline"${DIR}>${esc([...m[0]][k])}</span>`; };
      $("#ver", z).onclick = () => {
        const ok = rep.join("") === m[0];
        if (ok) { noter(m[0], !rate); [...m[0]].forEach(c => noter(c, true)); $(".retour", z).innerHTML = `✅ Parfait ! <button class="btn" id="nx">Suivant →</button>`; dire(m[0]); }
        else { if (!rate) { rate = true; noter(m[0], false); [...m[0]].forEach((c, k) => { if (rep[k] !== c) noter(c, false); }); }
          $(".retour", z).innerHTML = `❌ Pas encore. Il fallait : <span class="car-inline"${DIR}>${esc(m[0])}</span>. Efface et réessaie, ou <button class="lien" id="nx">passe au suivant →</button>`; }
        $("#nx", z).onclick = () => { n++; tour(); };
      };
    };
    tour();
  }

  /* Dictée (turc) : on écoute, on écrit, avec les lettres spéciales à portée de doigt */
  function dictee(z) {
    const phrases = L.flatMap(l => l.phrases.map(p => ({ t: p[1], tr: p[2] }))).filter(p => p.t.split(/\s+/).length <= 5);
    const pool = [...E.mots.map(m => ({ t: m[0], tr: m[2] })), ...phrases];
    let n = 0; const liste = prioriser(pool, p => p.t).slice(0, 8);
    const norm = s => s.toLocaleLowerCase(E.langue).replace(/[.,!?;:«»"“”'’…]/g, "").replace(/\s+/g, " ").trim();
    const tour = () => {
      if (n >= liste.length) { z.innerHTML = `<div class="fin"><p class="gros">Dictée terminée !</p><p><button class="btn" id="rec">🔁 Une autre dictée</button></p></div>`; $("#rec").onclick = () => dictee(z); return; }
      const p = liste[n];
      z.innerHTML = `<p class="petit">${n + 1} / ${liste.length}</p><p class="consigne">Écoute et écris ce que tu entends.</p>
        <p><button class="btn" id="ec">🔊 Écouter</button> <button class="btn sec" id="lent">🐢 Lentement</button> <button class="lien" id="sens">Voir le sens</button></p><p class="petit" id="tr" hidden>${esc(p.tr)}</p>
        <input id="champ" class="champ-dictee" autocomplete="off" autocapitalize="off" spellcheck="false" lang="${esc(E.langue)}">
        <div class="clavier">${E.clavier.map(k => `<button data-k="${esc(k)}">${esc(k)}</button>`).join("")}</div>
        <p><button class="btn" id="ver">Vérifier</button></p><div class="retour" aria-live="polite"></div>`;
      const ch = $("#champ", z); setTimeout(() => dire(p.t), 300);
      $("#ec", z).onclick = () => dire(p.t); $("#lent", z).onclick = () => dire(p.t, true);
      $("#sens", z).onclick = () => { $("#tr", z).hidden = false; };
      z.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { const s = ch.selectionStart ?? ch.value.length; ch.value = ch.value.slice(0, s) + b.dataset.k + ch.value.slice(ch.selectionEnd ?? s); ch.focus(); ch.selectionStart = ch.selectionEnd = s + b.dataset.k.length; });
      let rate = false;
      const verifier = () => {
        const ok = norm(ch.value) === norm(p.t);
        if (ok) { noter(p.t, !rate); $(".retour", z).innerHTML = `✅ Parfait : <b>${esc(p.t)}</b> <button class="btn" id="nx">Suivant →</button>`; }
        else {
          if (!rate) { rate = true; noter(p.t, false); }
          const a = [...norm(ch.value)], b = [...norm(p.t)];
          const diff = b.map((c, k) => a[k] === c ? esc(c) : `<mark>${esc(c)}</mark>`).join("");
          const speciales = [...new Set(b.filter(c => E.clavier.includes(c) && !a.includes(c)))];
          speciales.forEach(c => noter(c, false));
          $(".retour", z).innerHTML = `❌ Presque. La bonne écriture : <b>${esc(p.t)}</b><br><span class="petit">Les lettres surlignées sont celles qui diffèrent :</span> <span class="diff">${diff}</span>
            ${speciales.length ? `<p class="petit">Attention aux lettres spéciales : ${speciales.map(c => { const l = LETTRES.find(x => x.c.toLowerCase() === c); return `<b>${esc(c)}</b>${l ? ` (${esc(l.aide || l.lec)})` : ""}`; }).join(", ")}</p>` : ""}
            <p><button class="btn sec" id="re">Réessayer</button> <button class="btn" id="nx">Suivant →</button></p>`;
          $("#re", z).onclick = () => { ch.focus(); ch.select(); };
        }
        $("#nx", z).onclick = () => { n++; tour(); };
      };
      $("#ver", z).onclick = verifier; ch.onkeydown = e => { if (e.key === "Enter") verifier(); };
    };
    tour();
  }

  document.addEventListener("DOMContentLoaded", () => {
    const app = $("#app");
    app.innerHTML = `<nav class="fil"><a href="index.html">← ${esc(E.nom)}</a></nav>
      <header class="hero"><p class="sur">Écriture · ${esc(E.nom)}</p><h1>✍️ ${esc(E.titre)}</h1><p>${E.intro}</p></header>
      <section class="carte"><div class="onglets" role="tablist">${Object.keys(ONGLETS).map((k, i) => `<button role="tab" data-o="${k}" aria-selected="${i === 0}">${ONGLETS[k]}</button>`).join("")}</div><div id="zone"></div></section>
      <p class="pied">${E.source || ""}</p>`;
    document.documentElement.style.setProperty("--police-ecriture", E.police);
    const ouvrir = k => { app.querySelectorAll("[data-o]").forEach(b => b.setAttribute("aria-selected", b.dataset.o === k)); if (window.speechSynthesis) speechSynthesis.cancel(); MODES[k]($("#zone")); };
    app.querySelectorAll("[data-o]").forEach(b => b.onclick = () => ouvrir(b.dataset.o));
    ouvrir("alphabet");
  });
})();
