/* =====================================================================
   Révision langue — moteur « Prépa certificat » (4 épreuves + grammaire)
   Données : window.EXAMEN (ex. allemand/data/examen.js)
   Progression : localStorage « rl:examen:<langue> »
   ===================================================================== */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const E = window.EXAMEN || {}, LANGUE = E.langue || "de-DE", CLE = E.cle || "rl:examen:de";
  const NOMS = { plan: "🗓️ Mon plan", lesen: "📖 Lesen", hoeren: "👂 Hören", schreiben: "✏️ Schreiben", sprechen: "🗣️ Sprechen", grammaire: "🧩 Grammaire", bilan: "📊 Mes erreurs" };
  const SECT = { lesen: "Compréhension écrite", hoeren: "Compréhension orale", schreiben: "Expression écrite", sprechen: "Expression orale", grammaire: "Grammaire" };

  const vide = () => ({ date: "", stats: {}, regles: {} });
  let P; try { P = Object.assign(vide(), JSON.parse(localStorage.getItem(CLE)) || {}); } catch (e) { P = vide(); }
  const ecrire = () => { try { localStorage.setItem(CLE, JSON.stringify(P)); } catch (e) {} };
  function noter(sect, ok, regle) {
    const s = P.stats[sect] = P.stats[sect] || { ok: 0, ko: 0 }; ok ? s.ok++ : s.ko++;
    if (!ok && regle) P.regles[regle] = { fois: ((P.regles[regle] || {}).fois || 0) + 1, sect };
    if (ok && regle && P.regles[regle] && --P.regles[regle].fois <= 0) delete P.regles[regle];
    ecrire();
  }

  function dire(t, lent) {
    if (!window.speechSynthesis) { alert("Ton navigateur ne sait pas lire à voix haute. Essaie avec Chrome ou Safari."); return; }
    speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = LANGUE; u.rate = lent ? 0.7 : 0.9;
    const v = speechSynthesis.getVoices().find(x => x.lang === LANGUE) || speechSynthesis.getVoices().find(x => (x.lang || "").slice(0, 2) === LANGUE.slice(0, 2)); if (v) u.voice = v;
    speechSynthesis.speak(u);
  }
  const Reco = window.SpeechRecognition || window.webkitSpeechRecognition;
  function micro(btn, sortie) {
    if (!Reco) { btn.hidden = true; return; }
    btn.onclick = () => { const r = new Reco(); r.lang = LANGUE; r.interimResults = false; btn.textContent = "🎙️ J'écoute…";
      r.onresult = e => { sortie.hidden = false; sortie.textContent = "Tu as dit : « " + e.results[0][0].transcript + " »"; };
      r.onend = () => { btn.textContent = "🎤 Répondre à voix haute"; }; r.onerror = () => { sortie.hidden = false; sortie.textContent = "Micro indisponible : autorise-le dans le navigateur, ou réponds à voix haute sans."; };
      r.start(); };
  }

  /* ---------- Chrono façon examen ---------- */
  let chronoId = null;
  function chrono(min) {
    clearInterval(chronoId); const el = $("#chrono"); if (!min) { el.hidden = true; return; }
    let reste = min * 60; el.hidden = false;
    const maj = () => { el.textContent = `⏱️ ${Math.floor(reste / 60)}:${String(reste % 60).padStart(2, "0")} (temps de l'épreuve)`; el.classList.toggle("urgent", reste < 120); };
    maj(); chronoId = setInterval(() => { if (--reste <= 0) { clearInterval(chronoId); el.textContent = "⏱️ Temps écoulé ! À l'examen, tu devrais rendre ta copie."; return; } maj(); }, 1000);
  }

  /* ---------- Correction détaillée (pourquoi faux / juste / règle / astuce) ---------- */
  function correction(it, choisi) {
    const ok = choisi === it.bon, faux = !ok && it.faux && it.faux[choisi];
    return `<div class="corr ${ok ? "ok" : "ko"}"><p class="gros">${ok ? "✅ Richtig !" : `❌ Pas tout à fait : la bonne réponse est « ${esc(it.choix[it.bon])} ».`}</p>
      ${faux ? `<p><b>Pourquoi c'est faux :</b> ${esc(faux)}</p>` : ""}
      <p><b>Pourquoi c'est juste :</b> ${esc(it.juste)}</p>
      ${it.regle ? `<p><b>Règle :</b> <code>${esc(it.regle)}</code></p>` : ""}
      ${it.astuce ? `<p><b>Astuce :</b> ${esc(it.astuce)}</p>` : ""}</div>`;
  }
  /* série de QCM : items = [{ intro, it }] */
  function serie(z, sect, items, apres) {
    let i = 0, bons = 0;
    const tour = () => {
      if (i >= items.length) { z.innerHTML = `<div class="fin"><p class="gros">Épreuve terminée : ${bons} / ${items.length}</p><p>${bons === items.length ? "Parfait, tu es prêt pour cette partie !" : "Les règles ratées sont dans « Mes erreurs » : elles reviendront en premier."}</p><p><button class="btn" id="rec">🔁 Recommencer</button></p></div>`; $("#rec").onclick = () => serie(z, sect, items, apres); chrono(0); return; }
      const { intro, it } = items[i];
      z.innerHTML = `<p class="petit">${i + 1} / ${items.length}</p>${intro || ""}<p class="consigne" dir="auto">${esc(it.q)}</p>
        <div class="choix">${it.choix.map((c, k) => `<button class="btn sec" data-k="${k}">${esc(c)}</button>`).join("")}</div><div id="corr" aria-live="polite"></div>`;
      if (apres) apres(z, it, false);
      z.querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
        const k = +b.dataset.k, ok = k === it.bon; if (ok) bons++;
        z.querySelectorAll("[data-k]").forEach(x => { x.disabled = true; if (+x.dataset.k === it.bon) x.classList.add("bon"); });
        if (!ok) b.classList.add("faux");
        noter(sect, ok, it.regle);
        $("#corr", z).innerHTML = correction(it, k) + `<p class="suite"><button class="btn" id="nx">Suivant →</button></p>`;
        if (apres) apres(z, it, true);
        $("#nx", z).onclick = () => { i++; tour(); };
      });
    };
    tour();
  }
  /* met en premier les questions dont la règle a été ratée */
  const prioriser = items => items.slice().sort((a, b) => (P.regles[b.it.regle] ? 1 : 0) - (P.regles[a.it.regle] ? 1 : 0));

  /* ---------- Épreuves ---------- */
  const EPREUVES = {
    plan(z) {
      const jours = P.date ? Math.ceil((new Date(P.date) - new Date()) / 864e5) : null;
      let conseil = "Indique la date de ton examen pour avoir un plan.";
      if (jours !== null) conseil = jours < 0 ? "La date est passée : mets ta nouvelle date d'examen." :
        jours <= 30 ? `<b>Moins d'un mois (${jours} jours).</b> Chaque jour : une épreuve complète avec le chrono, puis 10 min sur « Mes erreurs ». Un examen blanc entier chaque week-end.` :
        jours <= 90 ? `<b>${jours} jours.</b> Lundi Lesen · mardi Hören · mercredi Schreiben · jeudi Sprechen · vendredi Grammaire · week-end : leçon vidéo + révision des erreurs.` :
        `<b>${jours} jours : tu as le temps.</b> Avance surtout avec les leçons vidéo (vocabulaire), et fais une épreuve ici 2 fois par semaine pour t'habituer au format.`;
      z.innerHTML = `<h3>Quand est ton examen ?</h3><p><input type="date" id="date" value="${esc(P.date)}"> <button class="btn" id="ok">Enregistrer</button></p><p class="info">${conseil}</p>
        <h3>L'examen ${esc(E.niveau)} en bref</h3>
        <table class="tab"><tr><th>Épreuve</th><th>Durée</th><th>Ce qu'on te demande</th></tr>
        <tr><td>📖 Lesen</td><td>${E.durees.lesen} min</td><td>Comprendre un message, des annonces, des panneaux</td></tr>
        <tr><td>👂 Hören</td><td>${E.durees.hoeren} min</td><td>Comprendre des dialogues, des annonces, des messages vocaux</td></tr>
        <tr><td>✏️ Schreiben</td><td>${E.durees.schreiben} min</td><td>Remplir un formulaire, écrire un court message (~30 mots)</td></tr>
        <tr><td>🗣️ Sprechen</td><td>${E.durees.sprechen} min</td><td>Te présenter, poser des questions, faire une demande polie</td></tr></table>
        <p class="petit">Niveau A1 (CECRL) : comprendre et utiliser des expressions familières et des phrases très simples pour des besoins concrets. Durées indicatives : vérifie toujours le format exact sur le site du Goethe-Institut ou de telc avant de t'inscrire.</p>
        <h3>Pour t'entraîner encore plus</h3>
        <ul><li><a href="nicos-weg.html">Nicos Weg</a> : le cours vidéo A1 gratuit de la Deutsche Welle, avec ton suivi de progression ici. Idéal pour le vocabulaire et la grammaire avant les épreuves.</li><li><a href="https://viobean.com/fr" target="_blank" rel="noopener">Viobean</a> : telc A1–B2 et Goethe A1, correction par IA dans ta langue, oral avec un partenaire IA (payant après l'essai).</li>
        <li><a href="https://deutsch-pruefung.de/de/goethe/a1" target="_blank" rel="noopener">Deutsch-Prüfung</a> : des centaines d'exercices Goethe de A1 à C1, classés par compétence.</li>
        <li><a href="https://www.goethe.de/de/spr/prf/ueb/pa1.html" target="_blank" rel="noopener">Goethe-Institut</a> : les modèles d'examen officiels, gratuits.</li></ul>`;
      $("#ok").onclick = () => { P.date = $("#date").value; ecrire(); EPREUVES.plan(z); };
    },
    lesen(z) {
      chrono(E.durees.lesen);
      const items = prioriser(E.lesen.flatMap(b => b.items.map(it => ({ intro: `<p class="sur">${esc(b.teil)}</p><pre class="doc" dir="auto">${esc(b.texte)}</pre>`, it }))));
      serie(z, "lesen", items);
    },
    hoeren(z) {
      chrono(E.durees.hoeren);
      const items = prioriser(E.hoeren.map(it => ({ intro: `<p class="sur">${esc(it.teil)}</p><p><button class="btn" data-ec>🔊 Écouter</button> <button class="btn sec" data-lent>🐢 Plus lentement</button> <span class="petit">À l'examen, tu entends chaque texte une ou deux fois.</span></p>`, it })));
      serie(z, "hoeren", items, (zz, it, fini) => {
        $("[data-ec]", zz).onclick = () => dire(it.audio); $("[data-lent]", zz).onclick = () => dire(it.audio, true);
        if (!fini) setTimeout(() => dire(it.audio), 400);
        else $("#corr", zz).insertAdjacentHTML("afterbegin", `<p class="info"><b>Ce qu'on entendait :</b> <i dir="auto">${esc(it.audio)}</i></p>`);
      });
    },
    schreiben(z) {
      chrono(E.durees.schreiben);
      const F = E.schreiben.formulaire, M = E.schreiben.message;
      z.innerHTML = `<h3>${esc(F.consigne)}</h3><pre class="doc" dir="auto">${esc(F.texte)}</pre>
        <div class="form">${F.champs.map((c, i) => `<label>${esc(c.label)}<input data-i="${i}" autocomplete="off"></label>`).join("")}</div>
        <p><button class="btn" id="verifF">Vérifier</button></p><p class="retour" id="resF" aria-live="polite"></p>
        <h3>${esc(M.consigne)}</h3><ul>${M.points.map(p => `<li>${esc(p.txt)}</li>`).join("")}</ul>
        <p class="petit">N'oublie pas : une formule pour commencer (Liebe Anna, / Hallo Anna,) et une pour finir (Viele Grüße).</p>
        <textarea id="msg" rows="7" placeholder="Liebe Anna, …" lang="de"></textarea><p class="petit" id="cpt">0 mot</p>
        <p><button class="btn" id="verifM">Vérifier mon message</button> <button class="btn sec" id="modele">Voir un modèle</button></p><div id="resM" aria-live="polite"></div>`;
      $("#verifF").onclick = () => { let bons = 0; z.querySelectorAll(".form input").forEach(inp => { const c = F.champs[+inp.dataset.i], ok = c.ok.some(o => inp.value.toLowerCase().includes(o)); inp.classList.toggle("bon", ok); inp.classList.toggle("faux", !ok); if (ok) bons++; noter("schreiben", ok, ok ? null : "Formulaire : " + c.label); });
        $("#resF").textContent = bons === F.champs.length ? "Tout est juste !" : `${bons} / ${F.champs.length}. Relis le texte : chaque info y est, parfois dite autrement.`; };
      const compter = t => (t.trim().match(/\S+/g) || []).length;
      $("#msg").oninput = () => { $("#cpt").textContent = compter($("#msg").value) + " mots (vise environ 30)"; };
      $("#verifM").onclick = () => {
        const t = $("#msg").value, tl = t.toLowerCase(), n = compter(t);
        const checks = [
          [/^(liebe|lieber|hallo|hi|sehr geehrte)/i.test(t.trim()), "Formule d'appel (Liebe Anna, / Hallo Anna,)"],
          [/(grüße|gruesse|grüß|bis bald|tschüss|dein|deine)/i.test(t), "Formule de fin (Viele Grüße, Liebe Grüße, Bis bald)"],
          [n >= 25 && n <= 50, `Longueur : ${n} mots (environ 30 attendus)`],
          ...M.points.map(p => [p.mots.some(m => tl.includes(m)), "Point : " + p.txt])
        ];
        checks.forEach(([ok, lib]) => noter("schreiben", ok, ok ? null : "Message : " + lib.replace(/ : \d+ mots.*/, "")));
        $("#resM").innerHTML = `<ul class="verifs">${checks.map(([ok, lib]) => `<li>${ok ? "✅" : "❌"} ${esc(lib)}</li>`).join("")}</ul>
          <p class="petit">Vérification automatique simple : elle regarde si chaque point est traité, pas si chaque phrase est juste. Compare avec le modèle, et fais relire ton texte si tu peux.</p>`;
      };
      $("#modele").onclick = () => { $("#resM").insertAdjacentHTML("beforeend", `<pre class="doc" dir="auto">${esc(M.modele)}</pre><p><button class="btn sec" id="ecm">🔊 Écouter le modèle</button></p>`); $("#ecm").onclick = () => dire(M.modele); };
    },
    sprechen(z) {
      chrono(0);
      const S = E.sprechen; let c = 0, b = 0;
      z.innerHTML = `<h3>Teil 1 · Te présenter</h3><p class="petit">À l'examen, tu te présentes avec ces mots-clés. Remplis, écoute ta présentation, puis répète-la à voix haute.</p>
        <div class="form">${S.presentation.map((p, i) => `<label>${esc(p[0])}<input data-i="${i}" value="${esc(S.champsPres[i] || "")}"></label>`).join("")}</div>
        <p><button class="btn" id="gen">Créer ma présentation</button></p><div id="pres"></div>
        <h3>Teil 2 · Poser une question</h3><p class="petit">Tu tires une carte (un thème + un mot). Pose une question avec ce mot à ton voisin.</p>
        <div class="wkarte" id="wk"></div><p><button class="btn sec" id="ex2">Voir un exemple</button> <button class="btn" id="nx2">Carte suivante</button> <button class="btn sec" id="mic2">🎤 Répondre à voix haute</button></p><p id="out2" class="info" hidden></p>
        <h3>Teil 3 · Faire une demande polie</h3><p class="petit">Tu vois une image. Demande poliment la chose (Können Sie bitte … ? / Kannst du mir bitte … ?).</p>
        <div class="wkarte gros-img" id="bt"></div><p><button class="btn sec" id="ex3">Voir un exemple</button> <button class="btn" id="nx3">Image suivante</button> <button class="btn sec" id="mic3">🎤 Répondre à voix haute</button></p><p id="out3" class="info" hidden></p>`;
      $("#gen").onclick = () => {
        const txt = S.presentation.map((p, i) => { const v = z.querySelector(`[data-i="${i}"]`).value.trim(); return v ? p[1].replace("…", v) : ""; }).filter(Boolean).join(" ");
        $("#pres").innerHTML = `<p class="doc" dir="auto">${esc(txt)}</p><p><button class="btn sec" id="ecp">🔊 Écouter</button> <button class="btn sec" id="ecpl">🐢 Lentement</button></p><p class="petit">Les noms de pays se disent en allemand : Frankreich, Italien, Deutschland… Une langue : Französisch, Englisch, Deutsch.</p>`;
        $("#ecp").onclick = () => dire(txt); $("#ecpl").onclick = () => dire(txt, true); noter("sprechen", true);
      };
      const out2 = $("#out2"), out3 = $("#out3");
      const carte = () => { const k = S.cartes[c % S.cartes.length]; $("#wk").innerHTML = `<small>Thema : ${esc(k.theme)}</small><b>${esc(k.mot)}</b>`; out2.hidden = true; };
      const bitte = () => { const k = S.bitten[b % S.bitten.length]; $("#bt").innerHTML = `<b>${k.img}</b><small>${esc(k.sens)}</small>`; out3.hidden = true; };
      carte(); bitte();
      $("#nx2").onclick = () => { c++; carte(); }; $("#nx3").onclick = () => { b++; bitte(); };
      $("#ex2").onclick = () => { const k = S.cartes[c % S.cartes.length]; out2.hidden = false; out2.innerHTML = `Exemple : <b>${esc(k.ex)}</b> <button class="lien" id="d2">🔊</button>`; $("#d2").onclick = () => dire(k.ex); noter("sprechen", true); };
      $("#ex3").onclick = () => { const k = S.bitten[b % S.bitten.length]; out3.hidden = false; out3.innerHTML = `Exemple : <b>${esc(k.ex)}</b> <button class="lien" id="d3">🔊</button>`; $("#d3").onclick = () => dire(k.ex); noter("sprechen", true); };
      micro($("#mic2"), out2); micro($("#mic3"), out3);
    },
    grammaire(z) {
      chrono(0);
      serie(z, "grammaire", prioriser(E.grammaire.map(it => ({ intro: `<p class="sur">${esc(it.theme)}</p>`, it }))));
    },
    bilan(z) {
      chrono(0);
      const lignes = Object.keys(SECT).map(k => { const s = P.stats[k] || { ok: 0, ko: 0 }, t = s.ok + s.ko; return { k, t, pct: t ? Math.round(s.ok / t * 100) : null }; });
      const faibles = lignes.filter(l => l.t).sort((a, b) => a.pct - b.pct);
      const regles = Object.entries(P.regles).sort((a, b) => b[1].fois - a[1].fois);
      z.innerHTML = `<table class="tab"><tr><th>Épreuve</th><th>Réponses</th><th>Réussite</th></tr>${lignes.map(l => `<tr><td>${esc(SECT[l.k])}</td><td>${l.t}</td><td>${l.pct === null ? "—" : `<div class="jauge mini"><i style="width:${l.pct}%"></i></div> ${l.pct} %`}</td></tr>`).join("")}</table>
        ${faibles.length ? `<p class="info">👉 À travailler en priorité : <b>${esc(SECT[faibles[0].k])}</b>.</p>` : `<p class="info">Fais une première épreuve pour voir tes points faibles.</p>`}
        <h3>Règles à revoir</h3>${regles.length ? `<ul>${regles.map(([r, v]) => `<li><code>${esc(r)}</code> <span class="petit">(${esc(SECT[v.sect] || "")}, ratée ${v.fois} fois)</span></li>`).join("")}</ul><p class="petit">Une règle sort de la liste quand tu réponds juste à la question qui la teste. Ces questions passent en premier quand tu refais l'épreuve.</p>` : "<p>Aucune pour l'instant.</p>"}
        <p><button class="lien" id="raz">Remettre mes résultats à zéro</button></p>`;
      $("#raz").onclick = () => { if (confirm("Effacer tes résultats de prépa (la date d'examen est gardée) ?")) { P = Object.assign(vide(), { date: P.date }); ecrire(); EPREUVES.bilan(z); } };
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    const app = $("#app");
    app.innerHTML = `<nav class="fil"><a href="index.html">← ${esc(E.nom || "Allemand")}</a></nav>
      <header class="hero"><p class="sur">Prépa certificat · Goethe ${esc(E.niveau)} / telc ${esc(E.niveau)}</p><h1>🎓 Objectif certificat</h1>
        <p>Les 4 épreuves au format de l'examen, avec le chrono, et une correction qui explique <b>pourquoi</b> : pourquoi ta réponse est fausse, pourquoi la bonne est juste, la règle, et une astuce.</p></header>
      <section class="carte"><div class="onglets" role="tablist">${Object.keys(NOMS).map((k, i) => `<button role="tab" data-e="${k}" aria-selected="${i === 0}">${NOMS[k]}</button>`).join("")}</div>
        <p id="chrono" class="chrono" hidden></p><div id="zone"></div></section>
      <p class="pied">Exercices originaux écrits pour ce site, au format des épreuves officielles. Ce ne sont pas de vraies questions d'examen.</p>`;
    const ouvrir = k => { app.querySelectorAll("[data-e]").forEach(b => b.setAttribute("aria-selected", b.dataset.e === k)); if (window.speechSynthesis) speechSynthesis.cancel(); EPREUVES[k]($("#zone")); };
    app.querySelectorAll("[data-e]").forEach(b => b.onclick = () => ouvrir(b.dataset.e));
    ouvrir(location.hash.slice(1) in EPREUVES ? location.hash.slice(1) : "plan");
  });
})();
