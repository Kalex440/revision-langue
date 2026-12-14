# Révision langue

Apprendre une langue en comprenant de vraies vidéos YouTube sur les mangas, sans règles de grammaire.

- `index.html` : choix de la langue (anglais, allemand, japonais, arabe, turc, mandarin, araméen).
- `<langue>/index.html` : accueil de la langue, bouton « Leçon du jour », progression, export Anki, sauvegarde `progres.json`.
- `<langue>/lecons/jour-N.html` : une leçon par jour (vidéo calée, phrases cliquables, traductions, mots, jeux).
- `<langue>/data/lecons.js` : phrases, traductions et mots de chaque leçon.
- `assets/app.js`, `assets/style.css` : le moteur et le style.

Site statique, hébergé gratuitement sur GitHub Pages. La progression est gardée dans le navigateur.
- `allemand/examen.html` + `allemand/data/examen.js` + `assets/examen.js` : prépa certificat Goethe A1 / telc A1 (4 épreuves, chrono, correction « pourquoi », suivi des erreurs).
- `allemand/nicos-weg.html` + `allemand/data/nicos-weg.js` + `assets/parcours.js` : parcours Nicos Weg (DW), sommaire avec liens et suivi des leçons faites.
- `<langue>/ecriture.html` + `<langue>/data/ecriture.js` + `assets/ecriture.js` : partie écriture (japonais : kana · turc : lettres spéciales et dictée · araméen : alphabet syriaque).
- `outils/nouvelles_langues.py` : génère les dossiers des langues (sauf l’anglais). Turc et araméen : thèmes d’expressions sans vidéo, façon guide de conversation.
