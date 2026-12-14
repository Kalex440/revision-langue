/* Révision langue — Araméen — Écriture : l'alphabet syriaque (22 lettres) */
window.ECRITURE = {
  nom: "Araméen", titre: "Écrire en syriaque", cle: "rl:ecriture:arc", langue: "syr", voix: false, rtl: true,
  police: '"Noto Sans Syriac Eastern", "Noto Sans Syriac", "Estrangelo Edessa", serif', tailleTrace: 200, nomAlphabet: "L'alphabet syriaque",
  intro: "Le soureth s'écrit avec l'<b>alphabet syriaque</b> : 22 lettres, toutes des consonnes, écrites <b>de droite à gauche</b>. C'est un cousin des alphabets hébreu et arabe.",
  notes: ["On écrit de droite à gauche, et les lettres d'un mot s'attachent entre elles, un peu comme en arabe. Ici chaque lettre est montrée seule.", "Huit lettres ne s'attachent jamais à la lettre suivante : ܐ ܕ ܗ ܘ ܙ ܨ ܪ ܬ.", "Les voyelles ne s'écrivent presque pas : ܫܠܡܐ (sh-l-m-a) se lit « shlama ». ܐ, ܘ et ܝ servent aussi à noter a, o/ou et i.", "Il n'y a pas d'audio : aucun téléphone n'a de voix araméenne. Les noms des lettres et leur son sont écrits sous chacune. Fais vérifier par quelqu'un qui parle soureth si tu peux."],
  groupes: [{ nom: "Les 22 lettres", lettres: [
    ["ܐ", "a", "Alap · « a », ou un petit arrêt de la voix"], ["ܒ", "b / v", "Beth"], ["ܓ", "g", "Gamal · g dur"], ["ܕ", "d", "Dalath"],
    ["ܗ", "h", "He"], ["ܘ", "w / o / ou", "Waw"], ["ܙ", "z", "Zain"], ["ܚ", "kh", "Heth · comme la jota espagnole"],
    ["ܛ", "t (dur)", "Teth · t emphatique"], ["ܝ", "y / i", "Yudh"], ["ܟ", "k / kh", "Kap"], ["ܠ", "l", "Lamadh"],
    ["ܡ", "m", "Mim"], ["ܢ", "n", "Nun"], ["ܣ", "s", "Semkath"], ["ܥ", "ʿ", "E · son de gorge, souvent presque muet en soureth"],
    ["ܦ", "p / f", "Pe"], ["ܨ", "s (dur)", "Sadhe · s emphatique"], ["ܩ", "q", "Qop · k du fond de la gorge"], ["ܪ", "r", "Rish"],
    ["ܫ", "ch", "Shin · comme « chat »"], ["ܬ", "t", "Taw"]] }],
  /* [écrit, lecture, sens] — mots de tes leçons d'araméen */
  mots: [["ܫܠܡܐ", "shlama", "bonjour (paix)"], ["ܒܫܝܢܐ", "bshena", "bienvenue"], ["ܒܣܝܡܐ", "basima", "merci"], ["ܬܘܕܝ", "tawdi", "merci (autre façon)"], ["ܠܐ", "la", "non"],
    ["ܒܒܐ", "baba", "papa"], ["ܝܡܐ", "yimma", "maman"], ["ܐܚܘܢܐ", "akhona", "le frère"], ["ܚܬܐ", "khata", "la sœur"], ["ܒܝܬܐ", "bayta", "la maison"],
    ["ܡܝܐ", "maya", "l'eau"], ["ܠܚܡܐ", "lakhma", "le pain"], ["ܟܠܒܐ", "kalba", "le chien"], ["ܫܡܫܐ", "shimsha", "le soleil"], ["ܟܬܒܐ", "ktawa", "le livre"]],
  source: "Écriture syriaque orientale (madnhaya), celle des Assyriens et des Chaldéens. Si les lettres s'affichent mal, mets ton navigateur à jour : la police Noto Sans Syriac se charge toute seule."
};
