/* =====================================================================
   Révision langue — moteur du site (aucune dépendance)
   - Accueil (index.html) : leçon du jour, progression, export Anki, sauvegarde
   - Leçon (lecons/jour-N.html) : vidéo calée, phrases cliquables, traductions,
     mots à retenir, puis 4 jeux avec le ver qui creuse vers le trésor.
   Progression : localStorage « rl:progres » (équivalent de progres.json,
   exportable / importable depuis l'accueil).
   ===================================================================== */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const melange = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const L = window.LECONS || [], V = window.VIDEO || {};

  /* ---------- Progression ---------- */
  const CLE = V.cle || "rl:progres"; /* une clé par langue (anglais garde « rl:progres ») */
  const NOM = V.nom || "Anglais", nomMin = NOM.toLowerCase();
  /* découpe en mots : Intl.Segmenter pour le japonais et le mandarin (pas d'espaces) */
  const SEG = V.segmenter && window.Intl && Intl.Segmenter ? new Intl.Segmenter(V.langue, { granularity: "word" }) : null;
  const couper = ph => { if (!SEG) return ph.split(/\s+/); const o = []; for (const x of SEG.segment(ph)) { if (!x.segment.trim()) continue; if (!x.isWordLike && o.length) o[o.length - 1] += x.segment; else o.push(x.segment); } return o; };
  const coller = a => a.join(SEG ? "" : " ");
  const VOIX = V.voix !== false, VIDEO = !!V.id; let Lcour = null;
  const sansEsp = t => SEG ? t.replace(/\s+/g, "") : t;
  const vide = () => ({ version: 1, lecon: 1, faites: [], appris: {}, rates: {}, maj: null });
  function lire() { try { return normaliser(JSON.parse(localStorage.getItem(CLE))); } catch (e) { return vide(); } }
  function normaliser(d) { const p = Object.assign(vide(), d || {}); Object.keys(p.rates).forEach(k => { if (typeof p.rates[k] === "number") p.rates[k] = { fois: p.rates[k], lecon: 0 }; }); return p; }
  function ecrire(p) { p.maj = new Date().toISOString(); try { localStorage.setItem(CLE, JSON.stringify(p)); } catch (e) {} }
  let P = lire();
  /* rates[mot] = { fois, lecon } : un mot raté ne sort de la liste « à revoir » qu'en étant réussi
     dans une AUTRE leçon que celle où il a été raté (il revient donc en premier la fois suivante). */
  let leconCourante = 0;
  function noter(mot, ok) {
    const r = P.rates[mot];
    if (ok) { P.appris[mot] = (P.appris[mot] || 0) + 1; if (r && r.lecon !== leconCourante && --r.fois <= 0) delete P.rates[mot]; }
    else { P.rates[mot] = { fois: (r ? r.fois : 0) + 1, lecon: leconCourante }; delete P.appris[mot]; }
    ecrire(P);
  }
  const tousLesMots = () => L.flatMap(l => l.mots.map(m => ({ mot: m[0], forme: m[1], sens: m[2], phrase: l.phrases[m[3]][1], trad: l.phrases[m[3]][2], lecon: l.n })));

  /* ---------- Voix (synthèse du navigateur, remplace gTTS) ---------- */
  function voix() { const vs = window.speechSynthesis ? speechSynthesis.getVoices() : []; return vs.find(v => v.lang === V.langue) || vs.find(v => v.lang && v.lang.slice(0, 2) === (V.langue || "en").slice(0, 2)); }
  function dire(texte, lent) {
    if (!VOIX) return;
    if (!window.speechSynthesis) { alert("Ton navigateur ne sait pas lire à voix haute. Essaie avec Chrome ou Safari."); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(texte); u.lang = V.langue || "en-US"; u.rate = lent ? 0.7 : 0.9; const v = voix(); if (v) u.voice = v;
    speechSynthesis.speak(u);
  }
  if (window.speechSynthesis) speechSynthesis.onvoiceschanged = () => {};

  /* ---------- Accueil ---------- */
  function accueil(app) {
    const total = tousLesMots().length, nApp = Object.keys(P.appris).length, nRat = Object.keys(P.rates).length;
    const suiv = Math.min(P.lecon, L.length), toutFini = P.faites.length >= L.length;
    app.innerHTML = `
      <header class="hero"><p class="sur"><a href="../index.html">← Toutes les langues</a> · ${esc(NOM)} · niveau ${esc(V.niveau || "")}</p>
        <h1>${esc(V.drapeau || "")} ${esc(NOM)}</h1>
        <p>${esc(V.intro || "J'apprends en comprenant de vraies vidéos sur les mangas, pas avec des règles de grammaire.")}</p>
        <a class="gros-btn" href="lecons/jour-${suiv}.html">${toutFini ? "🔁 Revoir la dernière leçon" : `▶ Leçon du jour : jour ${suiv}`}</a></header>
      ${V.examen ? `<section class="carte carte-examen"><h2>🎓 Prépa certificat</h2><p>${esc(V.examenTexte || "Entraîne-toi aux 4 épreuves de l'examen, avec le chrono et une correction qui explique pourquoi.")}</p><a class="btn" href="${esc(V.examen)}">Ouvrir la prépa →</a></section>` : ""}
      ${V.ecriture ? `<section class="carte carte-ecriture"><h2>✍️ Écriture</h2><p>${esc(V.ecritureTexte || "")}</p><a class="btn" href="${esc(V.ecriture)}">Apprendre à écrire →</a></section>` : ""}
      ${V.parcours ? `<section class="carte carte-parcours"><h2>🎬 ${esc(V.parcoursNom || "Parcours")}</h2><p>${esc(V.parcoursTexte || "")}</p><a class="btn" href="${esc(V.parcours)}">Ouvrir le parcours →</a></section>` : ""}
      <section class="carte">${VIDEO ? `<h2>📺 La vidéo</h2>
        <p><b>${esc(V.titre)}</b> · ${esc(V.chaine)} · <a href="https://www.youtube.com/watch?v=${esc(V.id)}" target="_blank" rel="noopener">voir sur YouTube</a></p>` : `<h2>🗂️ Les thèmes</h2><p>${esc(V.titre || "")}</p>`}
        <ol class="liste-lecons">${L.map(l => { const fait = P.faites.includes(l.n), cour = l.n === suiv && !toutFini;
          return `<li class="${fait ? "fait" : ""} ${cour ? "cour" : ""}"><a href="lecons/jour-${l.n}.html"><span class="rond">${fait ? "✓" : l.n}</span><span><b>Jour ${l.n} · ${esc(l.titre)}</b><small>${l.niveau ? esc(l.niveau) + " · " : ""}${esc(l.resume)}${VIDEO ? ` · ${minsec(l.debut)} → ${minsec(l.fin)}` : ""}</small></span></a></li>`; }).join("")}</ol></section>
      <section class="carte"><h2>🌱 Ma progression</h2>
        <div class="stats"><div><b>${nApp}</b><span>mots appris</span></div><div><b>${nRat}</b><span>mots à revoir</span></div><div><b>${P.faites.length}/${L.length}</b><span>leçons finies</span></div></div>
        <div class="jauge" aria-label="${nApp} mots appris sur ${total}"><i style="width:${total ? Math.round(nApp / total * 100) : 0}%"></i></div>
        ${nRat ? `<p class="petit">À revoir en premier : ${Object.keys(P.rates).map(esc).join(", ")}</p>` : ""}</section>
      <section class="carte"><h2>🗂️ Anki et sauvegarde</h2>
        <p><button class="btn" id="anki">Exporter mes mots pour Anki</button> <button class="btn sec" id="exp">Télécharger progres.json</button> <label class="btn sec">Importer progres.json<input type="file" id="imp" accept=".json,application/json" hidden></label></p>
        <p class="petit">Le fichier Anki contient chaque mot, son sens, la phrase d'origine et sa traduction. Dans Anki : <i>Fichier → Importer</i>. Pour l'audio, ajoute <code>{{tts ${esc((V.langue || "en-US").replace("-", "_"))}:Recto}}</code> au modèle de carte : Anki lit alors le mot à voix haute.<br>Ta progression est gardée dans ce navigateur. Pour la passer sur un autre appareil, télécharge <i>progres.json</i> ici puis importe-le là-bas.</p>
        <p><button class="lien" id="raz">Remettre ma progression à zéro</button></p></section>
      <p class="pied">${esc(V.source || "Sous-titres : piste anglaise générée automatiquement par YouTube, corrigée et traduite pour ce site.")}</p>`;
    $("#anki").onclick = exporterAnki;
    $("#exp").onclick = () => telecharger("progres.json", JSON.stringify(P, null, 2), "application/json");
    $("#imp").onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { const d = JSON.parse(t); if (!d || typeof d !== "object" || !d.appris) throw 0; P = normaliser(d); ecrire(P); accueil(app); } catch (x) { alert("Ce fichier n'est pas une sauvegarde valide."); } }); };
    $("#raz").onclick = () => { if (confirm("Effacer toute ta progression (mots appris, mots ratés, leçons) ? C'est définitif.")) { P = vide(); ecrire(P); accueil(app); } };
  }
  function exporterAnki() {
    const vus = new Set(), lignes = ["#separator:tab", "#html:false", "#columns:Recto\tVerso\tPhrase\tTraduction", "#tags:revision-langue"];
    tousLesMots().forEach(m => { if (vus.has(m.mot)) return; vus.add(m.mot); lignes.push([m.mot, m.sens, m.phrase, m.trad].map(x => x.replace(/\t|\n/g, " ")).join("\t")); });
    telecharger("mots-anki.txt", lignes.join("\n"), "text/plain");
  }
  function telecharger(nom, txt, type) { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([txt], { type: type + ";charset=utf-8" })); a.download = nom; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); }
  const minsec = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  /* ---------- Leçon ---------- */
  let lecteur = null, stopA = null;
  function lecon(app, n) {
    const l = L.find(x => x.n === n); if (!l) { app.innerHTML = `<p class="carte">Leçon introuvable. <a href="../index.html">Retour</a></p>`; return; }
    if (P.lecon < n && !P.faites.includes(n)) { /* on peut ouvrir une leçon en avance, sans changer « la leçon du jour » */ }
    leconCourante = n;
    document.title = `Jour ${n} · ${l.titre} | ${NOM} · Révision langue`;
    app.innerHTML = `
      <nav class="fil"><a href="../index.html">← ${esc(NOM)}</a>${n > 1 ? `<a href="jour-${n - 1}.html">Jour ${n - 1}</a>` : ""}${n < L.length ? `<a href="jour-${n + 1}.html">Jour ${n + 1} →</a>` : ""}</nav>
      <header class="titre-lecon"><p class="sur">Jour ${n} sur ${L.length} · ${VIDEO ? `${minsec(l.debut)} → ${minsec(l.fin)}` : esc(l.niveau || "Thème")}</p><h1>${esc(l.titre)}</h1></header>
      ${VIDEO ? `<section class="carte video-carte"><div class="video"><div id="yt"></div></div>
        <p class="aide">👆 Clique sur une phrase pour la réécouter autant que tu veux. <button class="btn sec" id="tout">▶ Tout le passage</button></p></section>`
      : `<section class="carte"><p class="aide">${VOIX ? `👆 Touche une phrase pour l'écouter, autant que tu veux. <button class="btn sec" id="tout">▶ Tout écouter</button> <button class="btn sec" id="lent">🐢 Lentement</button>` : "👆 Touche une phrase pour voir sa traduction. Sous chaque phrase : comment elle s'écrit en alphabet syriaque."}</p></section>`}
      <section class="carte"><h2>📜 Les phrases</h2><ol class="phrases">${l.phrases.map((p, i) => `
        <li data-i="${i}"><button class="ph" dir="auto" data-t="${p[0]}" title="${VOIX ? "Écouter cette phrase" : "Voir la traduction"}">${surligner(p[1], l.mots.filter(m => m[3] === i))}</button>${p[3] ? `<small class="pron" dir="auto">${esc(p[3])}</small>` : ""}
        <button class="trad-btn" aria-expanded="false">Traduction</button><p class="trad" hidden>${esc(p[2])}</p></li>`).join("")}</ol></section>
      ${l.note ? `<section class="carte"><h2>💡 Bon à savoir</h2><p>${esc(l.note)}</p></section>` : ""}
      <section class="carte"><h2>🔑 Les mots à retenir</h2><ul class="mots">${l.mots.map(m => `
        <li>${VOIX ? `<button class="dire" data-dire="${esc(m[0])}" title="Écouter">🔊</button>` : ""}<b>${esc(m[0])}</b> <span>${esc(m[2])}</span>
        <small>« ${esc(l.phrases[m[3]][1])} »</small></li>`).join("")}</ul></section>
      <section class="carte" id="jeux"><h2>🎮 Les jeux</h2>
        <div class="ver" id="ver"></div>
        <div class="onglets" role="tablist"></div><div id="zone"></div></section>`;
    // vidéo YouTube (API iframe)
    const fins = l.phrases.map((p, i) => i + 1 < l.phrases.length ? l.phrases[i + 1][0] : l.fin);
    const creer = () => { lecteur = new YT.Player("yt", { videoId: V.id, playerVars: { start: Math.floor(l.debut), end: Math.ceil(l.fin), rel: 0, playsinline: 1, modestbranding: 1 }, events: { onReady: suivre } }); };
    Lcour = l;
    if (!VIDEO) {
      app.querySelectorAll(".ph").forEach((b, i) => b.onclick = () => { app.querySelectorAll(".phrases li").forEach((li, k) => li.classList.toggle("encours", k === i)); if (VOIX) dire(l.phrases[i][1]); else b.parentElement.querySelector(".trad-btn").click(); });
      const toutes = lent => { if (!window.speechSynthesis) return dire(""); speechSynthesis.cancel(); l.phrases.forEach(p => { const u = new SpeechSynthesisUtterance(p[1]); u.lang = V.langue; u.rate = lent ? 0.7 : 0.9; const v = voix(); if (v) u.voice = v; speechSynthesis.speak(u); }); };
      if ($("#tout")) { $("#tout").onclick = () => toutes(false); $("#lent").onclick = () => toutes(true); }
    } else if (window.YT && YT.Player) creer(); else { window.onYouTubeIframeAPIReady = creer; const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; document.head.appendChild(s); }
    function suivre() {
      setInterval(() => {
        if (!lecteur || !lecteur.getCurrentTime) return; const t = lecteur.getCurrentTime();
        if (stopA !== null && t >= stopA) { lecteur.pauseVideo(); stopA = null; }
        let k = -1; l.phrases.forEach((p, i) => { if (t >= p[0] - 0.2) k = i; });
        document.querySelectorAll(".phrases li").forEach((li, i) => li.classList.toggle("encours", i === k && t <= l.fin + 0.5));
      }, 200);
    }
    if (VIDEO) app.querySelectorAll(".ph").forEach((b, i) => b.onclick = () => { if (!lecteur || !lecteur.seekTo) return; stopA = fins[i] + 0.3; lecteur.seekTo(l.phrases[i][0], true); lecteur.playVideo(); });
    if (VIDEO) $("#tout").onclick = () => { if (!lecteur || !lecteur.seekTo) return; stopA = l.fin; lecteur.seekTo(l.debut, true); lecteur.playVideo(); };
    app.querySelectorAll(".trad-btn").forEach(b => b.onclick = () => { const p = b.nextElementSibling, o = p.hidden; p.hidden = !o; b.setAttribute("aria-expanded", o); b.textContent = o ? "Cacher" : "Traduction"; });
    app.querySelectorAll("[data-dire]").forEach(b => b.onclick = () => dire(b.dataset.dire));
    jeux(l);
  }
  function surligner(phrase, mots) {
    let h = esc(phrase);
    mots.forEach(m => { const f = esc(m[1]); const i = h.indexOf(f); if (i >= 0) h = h.slice(0, i) + `<mark>${f}</mark>` + h.slice(i + f.length); });
    return h;
  }

  /* ---------- Jeux ---------- */
  function jeux(l) {
    // mots du jour : d'abord les mots ratés (toutes leçons), puis ceux de la leçon pas encore appris, puis le reste
    const tous = tousLesMots(), ici = tous.filter(m => m.lecon === l.n);
    const rates = Object.keys(P.rates).sort((a, b) => P.rates[b].fois - P.rates[a].fois).map(k => tous.find(m => m.mot === k)).filter(Boolean);
    const liste = []; const ajout = m => { if (m && !liste.some(x => x.mot === m.mot)) liste.push(m); };
    rates.forEach(ajout); ici.filter(m => !P.appris[m.mot]).forEach(ajout); ici.forEach(ajout);
    const sel = liste.slice(0, 8);
    const oreille = l.oreille.map(i => l.phrases[i][1]);
    const JEUX = [
      { id: "cartes", nom: "🃏 Cartes", n: sel.length, f: jeuCartes },
      { id: "assoc", nom: "🔗 Associations", n: Math.min(6, sel.length), f: jeuAssoc },
      { id: "trou", nom: "✏️ Mot manquant", n: Math.min(6, sel.length), f: jeuTrou },
      { id: "oreille", nom: "👂 À l'oreille", n: oreille.length, f: jeuOreille }
    ];
    const objectif = JEUX.reduce((s, j) => s + j.n, 0); let score = 0; const finis = new Set();
    const zone = $("#zone"), onglets = $(".onglets");
    dessinerVer(0, objectif);
    const bravo = () => { score++; dessinerVer(score, objectif); };
    function ouvrir(k) {
      onglets.querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-selected", i === k));
      const j = JEUX[k];
      j.f(zone, j.id === "oreille" ? oreille : sel, bravo, () => { finis.add(j.id); onglets.children[k].classList.add("fini");
        if (finis.size === JEUX.length) terminer(); else { const s = JEUX.findIndex(x => !finis.has(x.id)); zone.insertAdjacentHTML("beforeend", `<p class="suite"><button class="btn" id="suiv">Jeu suivant : ${JEUX[s].nom} →</button></p>`); $("#suiv").onclick = () => ouvrir(s); } });
    }
    onglets.innerHTML = JEUX.map((j, i) => `<button role="tab" aria-selected="${i === 0}">${j.nom}</button>`).join("");
    onglets.querySelectorAll("button").forEach((b, i) => b.onclick = () => ouvrir(i));
    ouvrir(0);
    if (rates.length) zone.insertAdjacentHTML("afterbegin", `<p class="info">🔁 ${rates.length} mot${rates.length > 1 ? "s" : ""} raté${rates.length > 1 ? "s" : ""} avant revien${rates.length > 1 ? "nent" : "t"} en premier.</p>`);
    function terminer() {
      if (!P.faites.includes(l.n)) P.faites.push(l.n);
      P.lecon = Math.min(Math.max(P.lecon, l.n + 1), L.length + 1); ecrire(P);
      zone.insertAdjacentHTML("beforeend", `<div class="fin"><p class="gros">💎 Trésor trouvé ! Leçon ${l.n} terminée.</p>
        <p>${l.n < L.length ? `<a class="btn" href="jour-${l.n + 1}.html">Leçon de demain : jour ${l.n + 1} →</a>` : "Bravo, tu as fini toute la vidéo !"} <a class="btn sec" href="../index.html">Accueil</a></p></div>`);
    }
  }
  function dessinerVer(s, total) {
    const r = total ? Math.min(1, s / total) : 0, W = 600, x0 = 40, x1 = 540, x = x0 + (x1 - x0) * r;
    $("#ver").innerHTML = `<svg viewBox="0 0 ${W} 92" role="img" aria-label="Le ver a creusé ${Math.round(r * 100)} % du chemin vers le trésor">
      <rect x="0" y="0" width="${W}" height="26" fill="#9ed36a"/><rect x="0" y="22" width="${W}" height="70" fill="#8a5a36"/>
      ${[60, 150, 230, 330, 410, 500].map((cx, i) => `<circle cx="${cx}" cy="${40 + (i % 3) * 14}" r="${3 + (i % 2)}" fill="#6e4528"/>`).join("")}
      <path d="M${x0},56 L${x},56" stroke="#4a2c17" stroke-width="20" stroke-linecap="round"/>
      <g transform="translate(${x1 + 20},40)"><rect x="-22" y="0" width="44" height="30" rx="4" fill="#c8862e" stroke="#7a4a12" stroke-width="3"/><rect x="-22" y="-8" width="44" height="14" rx="6" fill="#e0a640" stroke="#7a4a12" stroke-width="3"/><rect x="-4" y="2" width="8" height="10" fill="#ffe27a" stroke="#7a4a12" stroke-width="2"/>${r >= 1 ? `<text x="0" y="-14" text-anchor="middle" font-size="18">✨</text>` : ""}</g>
      <g transform="translate(${x},56)">${[3, 2, 1, 0].map(k => `<circle cx="${-k * 11}" cy="${k % 2 ? 3 : -3}" r="9" fill="#f29bb0" stroke="#c4637d" stroke-width="2"/>`).join("")}<circle cx="3" cy="-6" r="2.2" fill="#2a1a10"/><path d="M2,1 q4,3 7,0" stroke="#2a1a10" stroke-width="1.6" fill="none"/></g>
    </svg><p class="petit">Le ver creuse à chaque bonne réponse : ${s} / ${total}</p>`;
  }
  function jeuCartes(z, mots, ok, fini) {
    let i = 0;
    const tour = () => {
      if (i >= mots.length) { z.innerHTML = `<p class="info">Cartes terminées !</p>`; fini(); return; }
      const m = mots[i];
      z.innerHTML = `<p class="consigne">Lis le mot, devine son sens, puis retourne la carte. (${i + 1}/${mots.length})</p>
        <button class="carte-flip" aria-label="Retourner la carte"><span class="recto">${esc(m.mot)}</span><span class="verso">${esc(m.sens)}<small>« ${esc(m.phrase)} »</small></span></button>
        <p class="actions" hidden><button class="btn ok">✅ Je savais</button> <button class="btn ko">❌ À revoir</button> <button class="btn sec" data-d>🔊</button></p>`;
      const c = $(".carte-flip", z), a = $(".actions", z);
      c.onclick = () => { c.classList.add("retournee"); a.hidden = false; };
      $("[data-d]", z).onclick = () => dire(m.mot);
      $(".ok", z).onclick = () => { noter(m.mot, true); ok(); i++; tour(); };
      $(".ko", z).onclick = () => { noter(m.mot, false); i++; tour(); };
    };
    tour();
  }
  function jeuAssoc(z, mots, ok, fini) {
    const s = mots.slice(0, 6); let choisi = null, trouves = 0;
    z.innerHTML = `<p class="consigne">Clique sur un mot en ${esc(nomMin)}, puis sur sa traduction.</p><div class="assoc"><div>${melange(s).map(m => `<button class="a-mot" data-m="${esc(m.mot)}">${esc(m.mot)}</button>`).join("")}</div><div>${melange(s).map(m => `<button class="a-tr" data-m="${esc(m.mot)}">${esc(m.sens)}</button>`).join("")}</div></div>`;
    const deja = new Set();
    z.querySelectorAll(".a-mot").forEach(b => b.onclick = () => { z.querySelectorAll(".a-mot").forEach(x => x.classList.remove("sel")); b.classList.add("sel"); choisi = b; });
    z.querySelectorAll(".a-tr").forEach(b => b.onclick = () => {
      if (!choisi || b.disabled) return;
      if (b.dataset.m === choisi.dataset.m) { b.disabled = choisi.disabled = true; b.classList.add("bon"); choisi.classList.add("bon"); choisi.classList.remove("sel");
        if (!deja.has(b.dataset.m)) { noter(b.dataset.m, true); ok(); } choisi = null; if (++trouves === s.length) fini(); }
      else { b.classList.add("faux"); setTimeout(() => b.classList.remove("faux"), 500); if (!deja.has(choisi.dataset.m)) { deja.add(choisi.dataset.m); noter(choisi.dataset.m, false); } }
    });
  }
  function jeuTrou(z, mots, ok, fini) {
    const s = mots.slice(0, 6); let i = 0;
    const tour = () => {
      if (i >= s.length) { z.innerHTML = `<p class="info">Mots manquants terminés !</p>`; fini(); return; }
      const m = s[i], trou = m.phrase.replace(m.forme, "_____");
      const choix = melange([m.forme, ...melange(mots.filter(x => x.mot !== m.mot).map(x => x.forme)).slice(0, 3)]);
      z.innerHTML = `<p class="consigne">Quel mot manque ? (${i + 1}/${s.length})</p><p class="phrase-trou" dir="auto">${esc(trou)}</p><p class="petit">${esc(m.trad)}</p><div class="choix">${choix.map(c => `<button class="btn sec" data-c="${esc(c)}">${esc(c)}</button>`).join("")}</div><p class="retour" aria-live="polite"></p>`;
      let rate = false;
      z.querySelectorAll("[data-c]").forEach(b => b.onclick = () => {
        if (b.dataset.c === m.forme) { b.classList.add("bon"); if (!rate) { noter(m.mot, true); ok(); } $(".retour", z).textContent = "Bravo !"; dire(m.phrase); setTimeout(() => { i++; tour(); }, 1300); }
        else { b.classList.add("faux"); b.disabled = true; if (!rate) { rate = true; noter(m.mot, false); } $(".retour", z).textContent = "Pas tout à fait, essaie encore."; }
      });
    };
    tour();
  }
  function jeuOreille(z, phrases, ok, fini) {
    let i = 0;
    const tour = () => {
      if (i >= phrases.length) { z.innerHTML = `<p class="info">Phrases à l'oreille terminées !</p>`; fini(); return; }
      const ph = phrases[i], mots = couper(ph), rep = [];
      const tr = ((Lcour && Lcour.phrases.find(p => p[1] === ph)) || [])[2] || "";
      z.innerHTML = `${VOIX ? `<p class="consigne">Écoute, puis remets les mots dans l'ordre. (${i + 1}/${phrases.length})</p>
        <p><button class="btn" data-ec>🔊 Écouter</button> <button class="btn sec" data-lent>🐢 Plus lentement</button></p>` : `<p class="consigne">Remets les mots dans l'ordre pour dire : « ${esc(tr)} » (${i + 1}/${phrases.length})</p>`}
        <p class="reponse" dir="auto" aria-live="polite"></p><div class="choix etiquettes" dir="auto">${melange(mots.map((m, k) => ({ m, k }))).map(o => `<button class="btn sec" data-k="${o.k}">${esc(o.m)}</button>`).join("")}</div>
        <p><button class="lien" data-eff>Effacer</button></p><p class="retour" aria-live="polite"></p>`;
      const maj = () => { $(".reponse", z).textContent = coller(rep.map(k => mots[k])) || "…"; };
      maj(); setTimeout(() => dire(ph), 300);
      if (VOIX) { $("[data-ec]", z).onclick = () => dire(ph); $("[data-lent]", z).onclick = () => dire(ph, true); }
      $("[data-eff]", z).onclick = () => { rep.length = 0; z.querySelectorAll("[data-k]").forEach(b => b.disabled = false); maj(); $(".retour", z).textContent = ""; };
      let rate = false;
      z.querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
        rep.push(+b.dataset.k); b.disabled = true; maj();
        if (rep.length === mots.length) {
          const bon = sansEsp(coller(rep.map(k => mots[k]))) === sansEsp(ph);
          if (bon) { $(".retour", z).textContent = "Parfait !"; if (!rate) ok(); setTimeout(() => { i++; tour(); }, 1200); }
          else { rate = true; $(".retour", z).innerHTML = `Pas encore. La bonne phrase : <b>${esc(ph)}</b>. Clique sur « Effacer » pour réessayer, ou passe à la suivante. <button class="lien" data-pas>Suivante →</button>`; $("[data-pas]", z).onclick = () => { i++; tour(); }; }
        }
      });
    };
    tour();
  }

  /* ---------- Démarrage ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    const app = $("#app"), n = +document.body.dataset.lecon || 0;
    if (n) lecon(app, n); else accueil(app);
  });
})();
