/* =====================================================================
   Révision langue — parcours de leçons externes (ex. Nicos Weg, DW)
   Données : window.PARCOURS · Progression : localStorage (PARCOURS.cle)
   ===================================================================== */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const PA = window.PARCOURS;
  let F; try { F = JSON.parse(localStorage.getItem(PA.cle)) || {}; } catch (e) { F = {}; }
  const ecrire = () => { try { localStorage.setItem(PA.cle, JSON.stringify(F)); } catch (e) {} };
  const tout = PA.chapitres.flatMap((c, ci) => c[1].map((l, li) => ({ id: l[0], titre: l[1], sujet: l[2], gram: l[3], ci, li })));

  function dessiner() {
    const app = $("#app"), n = tout.filter(l => F[l.id]).length, suiv = tout.find(l => !F[l.id]);
    app.innerHTML = `<nav class="fil"><a href="index.html">← Allemand</a><a href="examen.html">🎓 Prépa certificat</a></nav>
      <header class="hero"><p class="sur">Cours vidéo A1 gratuit · Deutsche Welle</p><h1>🎬 ${esc(PA.nom)}</h1>
        <p>Nico arrive en Allemagne sans parler allemand : chaque leçon est un court épisode de sa vie, avec des exercices et une page de grammaire. Les leçons s'ouvrent sur le site de la DW. Reviens ici pour cocher ce que tu as fini.</p>
        ${suiv ? `<a class="gros-btn" href="${esc(PA.base + suiv.id)}" target="_blank" rel="noopener" data-ouvre="${esc(suiv.id)}">▶ Leçon du jour : ${esc(suiv.titre)}</a>` : `<p class="gros">🏆 Parcours A1 terminé, bravo !</p>`}</header>
      <section class="carte"><h2>🌱 Ma progression</h2>
        <div class="stats"><div><b>${n}</b><span>leçons finies</span></div><div><b>${tout.length - n}</b><span>restantes</span></div><div><b>${PA.chapitres.filter(c => c[1].every(l => F[l[0]])).length}/${PA.chapitres.length}</b><span>chapitres</span></div></div>
        <div class="jauge"><i style="width:${Math.round(n / tout.length * 100)}%"></i></div>
        <p class="petit">Une leçon par jour, et tu as fini le niveau A1 en deux mois et demi. Après chaque chapitre, fais l'épreuve de grammaire de la <a href="examen.html#grammaire">prépa certificat</a>.</p></section>
      ${PA.chapitres.map((c, ci) => { const ls = tout.filter(l => l.ci === ci), f = ls.filter(l => F[l.id]).length;
        return `<section class="carte"><h2>${esc(c[0])} <small class="petit">${f}/${ls.length}</small></h2><ol class="liste-lecons">${ls.map(l => `
          <li class="${F[l.id] ? "fait" : ""} ${suiv && suiv.id === l.id ? "cour" : ""}"><div class="ligne-lecon">
            <button class="rond" data-coche="${esc(l.id)}" aria-pressed="${!!F[l.id]}" title="${F[l.id] ? "Marquer comme pas faite" : "Marquer comme faite"}">${F[l.id] ? "✓" : ""}</button>
            <a href="${esc(PA.base + l.id)}" target="_blank" rel="noopener" data-ouvre="${esc(l.id)}"><b>${esc(l.titre)}</b><small>${esc(l.sujet)}${l.gram ? " · 🧩 " + esc(l.gram) : ""}</small></a></div></li>`).join("")}</ol></section>`; }).join("")}
      <p class="pied">« Nicos Weg » est un cours de la Deutsche Welle (<a href="${esc(PA.source)}" target="_blank" rel="noopener">learngerman.dw.com</a>). Ce site n'en reprend que le sommaire, pour suivre ta progression ; tout le contenu reste chez la DW. Progression gardée dans ce navigateur.</p>`;
    app.querySelectorAll("[data-coche]").forEach(b => b.onclick = () => { const id = b.dataset.coche; if (F[id]) delete F[id]; else F[id] = new Date().toISOString().slice(0, 10); ecrire(); dessiner(); });
    app.querySelectorAll("[data-ouvre]").forEach(a => a.addEventListener("click", () => { F.derniere = a.dataset.ouvre; ecrire(); }));
    if (F.derniere && !F[F.derniere] && tout.some(l => l.id === F.derniere)) {
      const l = tout.find(x => x.id === F.derniere);
      app.querySelector(".hero").insertAdjacentHTML("beforeend", `<p class="info">Tu as ouvert « ${esc(l.titre)} ». Finie ? <button class="btn" id="finie">✓ Oui, je la coche</button></p>`);
      $("#finie").onclick = () => { F[l.id] = new Date().toISOString().slice(0, 10); delete F.derniere; ecrire(); dessiner(); };
    }
  }
  document.addEventListener("DOMContentLoaded", dessiner);
  window.addEventListener("focus", dessiner); /* au retour depuis l'onglet DW, propose de cocher */
})();
