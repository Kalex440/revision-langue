/* Révision langue — Allemand — Prépa certificat (Goethe A1 / telc A1)
   Exercices originaux écrits pour ce site, au format des épreuves officielles.
   Méthode inspirée de viobean.com (format réel, correction « pourquoi ») et de
   deutsch-pruefung.de (4 compétences, chrono réaliste, revoir ses points faibles). */
window.EXAMEN = {
 niveau: "A1",
 /* durées indicatives Goethe-Zertifikat A1 : vérifie toujours sur goethe.de avant de t'inscrire */
 durees: { lesen: 25, hoeren: 20, schreiben: 20, sprechen: 15 },

 lesen: [
  { teil: "Teil 1 · Un message", texte: "Hallo Tom,\nam Samstag habe ich Geburtstag. Ich mache eine Party bei mir zu Hause. Sie beginnt um 19 Uhr. Kannst du bitte Musik mitbringen? Essen und Getränke habe ich schon. Meine Adresse ist Gartenstraße 12.\nBis Samstag!\nLena",
    items: [
     { q: "Lena feiert ihren Geburtstag in einem Restaurant.", choix: ["Richtig", "Falsch"], bon: 1,
       juste: "Lena écrit « bei mir zu Hause » : chez elle, à la maison.", regle: "bei mir zu Hause = chez moi", astuce: "Cherche dans le texte le mot qui répond au « où ? »." },
     { q: "Die Party beginnt am Abend.", choix: ["Richtig", "Falsch"], bon: 0,
       juste: "« um 19 Uhr » = à 19 h, donc le soir (am Abend).", regle: "19 Uhr = sieben Uhr abends", astuce: "Les heures officielles vont de 0 à 24 : 19 Uhr, c'est 7 h du soir." },
     { q: "Tom soll Getränke mitbringen.", choix: ["Richtig", "Falsch"], bon: 1,
       juste: "Lena demande de la musique. Les boissons, elle les a déjà (« habe ich schon »).", regle: "mitbringen = apporter avec soi", astuce: "Piège classique : le mot du texte apparaît, mais pour dire le contraire." }
    ] },
  { teil: "Teil 2 · Deux annonces", texte: "Tu veux apprendre l'allemand. Tu n'as du temps que le soir.\n\n(a) Sprachschule Berger — Deutschkurse für Anfänger, Montag bis Freitag, 9 bis 12 Uhr.\n(b) Volkshochschule — Deutsch A1, Dienstag und Donnerstag, 18.30 bis 20 Uhr.",
    items: [
     { q: "Welcher Kurs passt?", choix: ["a", "b"], bon: 1,
       faux: { 0: "9 bis 12 Uhr, c'est le matin : ça ne colle pas avec « que le soir »." },
       juste: "18.30 bis 20 Uhr, c'est le soir (am Abend).", regle: "morgens / vormittags / nachmittags / abends", astuce: "Lis d'abord la situation, puis cherche l'info décisive (ici : l'heure)." }
    ] },
  { teil: "Teil 2 · Deux annonces", texte: "Tu cherches un appartement près du centre-ville.\n\n(a) 2-Zimmer-Wohnung, Stadtmitte, 5 Minuten zum Bahnhof, 650 Euro.\n(b) Schönes Haus mit Garten, 20 Kilometer von der Stadt, 900 Euro.",
    items: [
     { q: "Welche Anzeige passt?", choix: ["a", "b"], bon: 0,
       faux: { 1: "20 Kilometer von der Stadt = à 20 km de la ville : loin du centre." },
       juste: "Stadtmitte = le centre-ville.", regle: "die Stadtmitte = das Zentrum", astuce: "Les synonymes sont le piège n°1 : Zentrum, Stadtmitte, Innenstadt veulent dire la même chose." }
    ] },
  { teil: "Teil 3 · Panneaux", texte: "🩺 Arztpraxis Dr. Weber\nMo–Fr 8–12 Uhr\nMo, Di, Do 15–18 Uhr\nMittwochnachmittag geschlossen",
    items: [
     { q: "Sie können am Mittwoch um 15 Uhr zum Arzt gehen.", choix: ["Richtig", "Falsch"], bon: 1,
       juste: "« Mittwochnachmittag geschlossen » : fermé le mercredi après-midi.", regle: "geschlossen = fermé · geöffnet = ouvert", astuce: "Les mots composés se lisent à l'envers : Mittwoch + Nachmittag = l'après-midi du mercredi." }
    ] },
  { teil: "Teil 3 · Panneaux", texte: "🥐 Bäckerei Sonnenschein\nSonntag von 7 bis 11 Uhr geöffnet",
    items: [
     { q: "Sie können am Sonntagmorgen Brötchen kaufen.", choix: ["Richtig", "Falsch"], bon: 0,
       juste: "Ouvert le dimanche de 7 h à 11 h : c'est bien le matin.", regle: "der Morgen = le matin", astuce: "Associe toujours le jour ET l'heure." }
    ] }
 ],

 /* Hören : le texte est lu par la voix allemande du navigateur, puis affiché après la réponse */
 hoeren: [
  { teil: "Teil 1 · Petit dialogue", audio: "Entschuldigung, wann fährt der nächste Zug nach München? — Um zehn nach drei, von Gleis vier.", q: "Wann fährt der Zug?", choix: ["Um 3.10 Uhr", "Um 4.03 Uhr", "Um 3.40 Uhr"], bon: 0,
    faux: { 1: "« Gleis vier », c'est le quai, pas l'heure.", 2: "« zehn nach drei » = 3 h 10, pas 3 h 40." },
    juste: "« zehn nach drei » = dix minutes après trois heures.", regle: "zehn nach drei = 3.10 · zehn vor drei = 2.50 · halb vier = 3.30", astuce: "Attention à « halb » : halb vier = 3 h 30 (la moitié AVANT quatre)." },
  { teil: "Teil 1 · Petit dialogue", audio: "Was möchten Sie trinken? — Einen Tee mit Zitrone, bitte. Keinen Kaffee, danke.", q: "Was trinkt die Frau?", choix: ["Kaffee", "Tee", "Wasser"], bon: 1,
    faux: { 0: "Elle dit « keinen Kaffee » : pas de café." },
    juste: "« Einen Tee mit Zitrone » = un thé au citron.", regle: "kein / keinen = pas de", astuce: "On entend souvent les trois réponses : écoute bien la négation." },
  { teil: "Teil 2 · Annonce", audio: "Achtung, eine Information für alle Fahrgäste: Der Zug nach Hamburg hat heute zwanzig Minuten Verspätung.", q: "Der Zug nach Hamburg kommt pünktlich.", choix: ["Richtig", "Falsch"], bon: 1,
    juste: "« zwanzig Minuten Verspätung » = 20 minutes de retard.", regle: "die Verspätung = le retard · pünktlich = à l'heure", astuce: "Verspätung est LE mot des annonces de gare." },
  { teil: "Teil 2 · Annonce", audio: "Liebe Kunden, heute sind alle Äpfel im Angebot: ein Kilo nur ein Euro neunundneunzig.", q: "Ein Kilo Äpfel kostet heute 1,99 Euro.", choix: ["Richtig", "Falsch"], bon: 0,
    juste: "« ein Euro neunundneunzig » = 1,99 €.", regle: "neunundneunzig = 99 (neun-und-neunzig : on dit l'unité avant la dizaine)", astuce: "En allemand, 99 se dit « neuf-et-quatre-vingt-dix »." },
  { teil: "Teil 3 · Message au téléphone", audio: "Hallo Sara, hier ist Paul. Wir treffen uns morgen nicht um acht, sondern um neun Uhr vor dem Kino. Bis morgen!", q: "Wann treffen sich Sara und Paul?", choix: ["Um 8 Uhr", "Um 9 Uhr", "Um 10 Uhr"], bon: 1,
    faux: { 0: "« nicht um acht » : PAS à huit heures." },
    juste: "« nicht um acht, sondern um neun » : pas à 8 h, mais à 9 h.", regle: "nicht …, sondern … = pas …, mais …", astuce: "Après « sondern » vient toujours la bonne info." }
 ],

 schreiben: {
  formulaire: {
   consigne: "Teil 1 · Remplis le formulaire d'inscription pour ton ami Marco.",
   texte: "Marco Rossi kommt aus Italien und ist 28 Jahre alt. Er wohnt jetzt in Köln, in der Bahnhofstraße 5. Er möchte einen Deutschkurs am Abend machen. Er bezahlt bar.",
   champs: [
    { label: "Herkunftsland (pays d'origine)", ok: ["italien"] },
    { label: "Alter (âge)", ok: ["28"] },
    { label: "Wohnort (ville)", ok: ["köln", "koeln"] },
    { label: "Kurszeit (vormittags / abends)", ok: ["abend"] },
    { label: "Zahlungsart (bar / Überweisung)", ok: ["bar"] }
   ]
  },
  message: {
   consigne: "Teil 2 · Ton amie Anna t'invite à manger samedi. Tu ne peux pas venir. Écris-lui environ 30 mots.",
   points: [
    { txt: "Remercie-la pour l'invitation", mots: ["danke", "dank"] },
    { txt: "Dis pourquoi tu ne peux pas venir", mots: ["weil", "denn", "leider", "muss", "arbeit", "krank", "keine zeit"] },
    { txt: "Propose un autre jour", mots: ["montag", "dienstag", "mittwoch", "donnerstag", "freitag", "sonntag", "nächste", "naechste", "vielleicht", "am "] }
   ],
   modele: "Liebe Anna,\nvielen Dank für deine Einladung! Leider kann ich am Samstag nicht kommen, denn ich muss arbeiten. Hast du vielleicht am Sonntag Zeit? Dann koche ich für dich.\nViele Grüße\nKendji"
  }
 },

 sprechen: {
  presentation: [
   ["Name", "Ich heiße …"], ["Alter", "Ich bin … Jahre alt."], ["Land", "Ich komme aus …"], ["Wohnort", "Ich wohne in …"],
   ["Sprachen", "Ich spreche …"], ["Beruf", "Ich bin … von Beruf."], ["Hobby", "Mein Hobby ist …"]
  ],
  champsPres: ["Kendji", "28", "Frankreich", "La Réunion", "Französisch und Kreolisch", "Erzieher", "Mangas lesen"],
  /* Teil 2 : thème + mot → poser une question */
  cartes: [
   { theme: "Essen und Trinken", mot: "Frühstück", ex: "Was isst du zum Frühstück?" },
   { theme: "Essen und Trinken", mot: "Lieblingsessen", ex: "Was ist dein Lieblingsessen?" },
   { theme: "Essen und Trinken", mot: "Restaurant", ex: "Gehst du gern ins Restaurant?" },
   { theme: "Freizeit", mot: "Wochenende", ex: "Was machst du am Wochenende?" },
   { theme: "Freizeit", mot: "Sport", ex: "Welchen Sport machst du?" },
   { theme: "Freizeit", mot: "Film", ex: "Welchen Film magst du?" },
   { theme: "Wohnen", mot: "Zimmer", ex: "Wie viele Zimmer hat deine Wohnung?" },
   { theme: "Wohnen", mot: "Nachbarn", ex: "Sind deine Nachbarn nett?" }
  ],
  /* Teil 3 : une image → formuler une demande polie */
  bitten: [
   { img: "🪟", sens: "la fenêtre", ex: "Können Sie bitte das Fenster öffnen?" },
   { img: "🧂", sens: "le sel", ex: "Gibst du mir bitte das Salz?" },
   { img: "✏️", sens: "un crayon", ex: "Kannst du mir bitte einen Stift geben?" },
   { img: "💡", sens: "la lumière", ex: "Können Sie bitte das Licht anmachen?" },
   { img: "☕", sens: "un café", ex: "Einen Kaffee, bitte." },
   { img: "🚪", sens: "la porte", ex: "Kannst du bitte die Tür schließen?" }
  ]
 },

 /* Grammaire façon « Sprachbausteine » : correction pourquoi faux / pourquoi juste / règle / astuce */
 grammaire: [
  { q: "Ich ___ aus Frankreich.", choix: ["komme", "kommst", "kommt"], bon: 0, theme: "Conjugaison",
    faux: { 1: "« kommst » va avec du (tu).", 2: "« kommt » va avec er/sie/es ou ihr." },
    juste: "Avec ich, le verbe finit par -e.", regle: "ich komm-e · du komm-st · er komm-t", astuce: "ich → -e, du → -st, er → -t : apprends ce trio par cœur." },
  { q: "Hast du ___ Bruder?", choix: ["ein", "einen", "eine"], bon: 1, theme: "Accusatif",
    faux: { 0: "« ein » serait juste au nominatif (sujet), mais ici der Bruder est complément de « haben ».", 2: "« eine » est pour les noms féminins ; Bruder est masculin (der)." },
    juste: "Après « haben », on met l'accusatif. Au masculin, ein devient einen.", regle: "Accusatif : seul le masculin change → der → den, ein → einen", astuce: "Seul le masculin bouge à l'accusatif. Féminin et neutre restent pareils." },
  { q: "Wir fahren ___ Berlin.", choix: ["in", "nach", "zu"], bon: 1, theme: "Prépositions",
    faux: { 0: "« in » sert pour être DANS la ville (Ich wohne in Berlin), pas pour y aller.", 2: "« zu » sert pour aller chez quelqu'un ou à un lieu précis (zum Arzt)." },
    juste: "Pour aller vers une ville ou un pays sans article, on dit nach.", regle: "aller dans une ville / un pays → nach · y être → in", astuce: "nach Berlin, nach Frankreich, nach Hause." },
  { q: "Morgen ___ ins Kino.", choix: ["ich gehe", "gehe ich", "gehen ich"], bon: 1, theme: "Ordre des mots",
    faux: { 0: "Le verbe doit être en 2e position. Ici « Morgen » occupe déjà la 1re place.", 2: "« gehen » est l'infinitif ; avec ich, c'est « gehe »." },
    juste: "Le verbe conjugué est toujours en 2e position ; le sujet passe derrière.", regle: "Position 1 (Morgen) + VERBE + sujet", astuce: "Compte les blocs : 1 bloc, puis le verbe, toujours." },
  { q: "Das ist ___ Tasche.", choix: ["mein", "meine", "meinen"], bon: 1, theme: "Possessifs",
    faux: { 0: "« mein » va avec un nom masculin ou neutre (mein Buch).", 2: "« meinen » est l'accusatif masculin." },
    juste: "die Tasche est féminin : on ajoute -e → meine.", regle: "mein (der/das) · meine (die)", astuce: "Le possessif prend la même fin que « eine » : eine Tasche → meine Tasche." },
  { q: "Ich trinke ___ Kaffee.", choix: ["nicht", "kein", "keinen"], bon: 2, theme: "Négation",
    faux: { 0: "« nicht » nie un verbe ou un adjectif. Devant un nom sans article, on utilise kein.", 1: "der Kaffee est masculin et complément : il faut l'accusatif → keinen." },
    juste: "On nie un nom avec kein. Masculin à l'accusatif → keinen.", regle: "ein → kein · einen → keinen", astuce: "Si tu pourrais dire « einen Kaffee », alors la négation est « keinen Kaffee »." },
  { q: "___ wohnst du? — In Köln.", choix: ["Wer", "Wo", "Wann"], bon: 1, theme: "Mots interrogatifs",
    faux: { 0: "« Wer » = qui.", 2: "« Wann » = quand." },
    juste: "La réponse est un lieu : on demande avec Wo (où).", regle: "Wo = où · Woher = d'où · Wohin = vers où", astuce: "Regarde la réponse pour trouver la question." },
  { q: "Ich ___ gestern Fußball gespielt.", choix: ["bin", "habe", "hat"], bon: 1, theme: "Passé composé",
    faux: { 0: "« sein » sert pour les verbes de déplacement (Ich bin gefahren). Spielen prend haben.", 2: "« hat » va avec er/sie/es." },
    juste: "La plupart des verbes forment le passé avec haben.", regle: "haben + participe (gespielt) · sein pour les mouvements", astuce: "Mouvement d'un lieu à un autre → sein. Le reste → haben." },
  { q: "Kannst du mir bitte ___?", choix: ["helfen", "hilfst", "hilft"], bon: 0, theme: "Verbes de modalité",
    faux: { 1: "Après können, l'autre verbe reste à l'infinitif.", 2: "Après können, l'autre verbe reste à l'infinitif, à la fin." },
    juste: "können est conjugué, le deuxième verbe va à la fin à l'infinitif.", regle: "können / müssen / wollen + … + infinitif à la fin", astuce: "Image : le modal est la locomotive, l'infinitif est le dernier wagon." },
  { q: "Der Kurs beginnt ___ 9 Uhr.", choix: ["am", "um", "im"], bon: 1, theme: "Prépositions",
    faux: { 0: "« am » sert pour les jours (am Montag).", 2: "« im » sert pour les mois et les saisons (im Mai)." },
    juste: "Pour une heure précise, on dit um.", regle: "um 9 Uhr · am Montag · im Mai", astuce: "um = horloge, am = jour, im = mois." }
 ]
};
