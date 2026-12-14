/* Révision langue — Turc — Écriture : alphabet latin turc, lettres spéciales et dictée */
window.ECRITURE = {
  nom: "Turc", titre: "Écrire en turc", cle: "rl:ecriture:tr", langue: "tr-TR", voix: true, tracer: false, dictee: true,
  police: '"Nunito", sans-serif', nomAlphabet: "L'alphabet",
  intro: "Le turc s'écrit en lettres latines, et c'est une bonne nouvelle : <b>chaque lettre se prononce toujours de la même façon</b>. Si tu sais lire une lettre, tu sais écrire tout ce que tu entends. Le seul travail : les 7 lettres spéciales et quelques lettres qui ne se lisent pas comme en français.",
  notes: ["Touche une lettre pour entendre un mot qui la contient.", "Deux « i » différents : <b>ı</b> (sans point) et <b>i</b> (avec point). Même en majuscule : I (sans point) et İ (avec point).", "Pas de lettres muettes : tout ce qui est écrit se prononce."],
  groupes: [
    { nom: "Les lettres à bien connaître", note: "Elles n'existent pas en français, ou se lisent autrement.", lettres: [
      ["Ç ç", "tch", "comme « tchao » · çay (thé)"], ["Ş ş", "ch", "comme « chat » · şeker (sucre)"], ["Ğ ğ", "muet", "allonge la voyelle d'avant · dağ (montagne) = « daa »"],
      ["I ı", "eu bref", "sans point : un « e » bref, lèvres pas arrondies · kız (fille)"], ["İ i", "i", "avec point : un vrai « i » · iyi (bien)"],
      ["Ö ö", "eu", "comme « peu » · göz (œil)"], ["Ü ü", "u", "le « u » français · gül (rose)"], ["U u", "ou", "se lit « ou » · su (eau)"],
      ["C c", "dj", "comme « djinn » · cami (mosquée)"], ["E e", "è", "toujours prononcé · ev (maison)"], ["S s", "s", "toujours « s », jamais « z » · ses (voix)"],
      ["G g", "g dur", "toujours comme « gâteau » · gel (viens)"], ["H h", "h soufflé", "on l'entend · hayır (non)"], ["R r", "r roulé", "léger, du bout de la langue · bir (un)"]] },
    { nom: "Les autres lettres", note: "Comme en français.", lettres: [
      ["A a", "a"], ["B b", "b"], ["D d", "d"], ["F f", "f"], ["J j", "j"], ["K k", "k"], ["L l", "l"], ["M m", "m"], ["N n", "n"], ["O o", "o"], ["P p", "p"], ["T t", "t"], ["V v", "v"], ["Y y", "y", "comme « yaourt »"], ["Z z", "z"]] }
  ],
  lireLettre: c => ({ "Ç ç": "çay", "Ş ş": "şeker", "Ğ ğ": "dağ", "I ı": "kız", "İ i": "iyi", "Ö ö": "göz", "Ü ü": "gül", "U u": "su", "C c": "cami", "E e": "ev", "S s": "ses", "G g": "gel", "H h": "hayır", "R r": "bir" })[c] || c.split(" ")[1],
  clavier: ["ç", "ğ", "ı", "İ", "ö", "ş", "ü"],
  /* mots courts pour la dictée (en plus des phrases courtes des leçons) */
  mots: [["çay", "", "le thé"], ["şeker", "", "le sucre"], ["göz", "", "l'œil"], ["gül", "", "la rose"], ["kız", "", "la fille"], ["dağ", "", "la montagne"],
    ["iyi", "", "bien, bon"], ["su", "", "l'eau"], ["ev", "", "la maison"], ["köpek", "", "le chien"], ["güneş", "", "le soleil"], ["teşekkürler", "", "merci"]],
  source: "La dictée utilise les mots ci-dessus et les phrases courtes de tes leçons de turc. La voix est celle de ton navigateur (voix turque)."
};
