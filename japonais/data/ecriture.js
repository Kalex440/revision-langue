/* Révision langue — Japonais — Écriture : hiragana et katakana (les 46 kana de base de chaque alphabet) */
(function () {
  const K = (s, r) => s.split("").map((c, i) => [c, r[i][0], r[i][1] || ""]);
  const lignes = [
    ["aiueo", [["a", "comme « a »"], ["i", "comme « i »"], ["u", "se dit « ou »"], ["e", "se dit « é »"], ["o", "comme « o »"]]],
    ["k", [["ka"], ["ki"], ["ku", "« kou »"], ["ke", "« ké »"], ["ko"]]],
    ["s", [["sa"], ["shi", "« chi »"], ["su", "« sou »"], ["se", "« sé »"], ["so"]]],
    ["t", [["ta"], ["chi", "« tchi »"], ["tsu", "« tsou »"], ["te", "« té »"], ["to"]]],
    ["n", [["na"], ["ni"], ["nu", "« nou »"], ["ne", "« né »"], ["no"]]],
    ["h", [["ha", "h soufflé"], ["hi"], ["fu", "« fou », lèvres à peine fermées"], ["he", "« hé »"], ["ho"]]],
    ["m", [["ma"], ["mi"], ["mu", "« mou »"], ["me", "« mé »"], ["mo"]]],
    ["y", [["ya"], ["yu", "« you »"], ["yo"]]],
    ["r", [["ra", "r léger, entre r et l"], ["ri"], ["ru", "« rou »"], ["re", "« ré »"], ["ro"]]],
    ["w", [["wa", "« oua »"], ["wo", "se dit « o » ; sert seulement de particule"]]],
    ["n", [["n", "« n » tout seul, en fin de syllabe"]]]
  ];
  const H = ["あいうえお", "かきくけこ", "さしすせそ", "たちつてと", "なにぬねの", "はひふへほ", "まみむめも", "やゆよ", "らりるれろ", "わを", "ん"];
  const KA = ["アイウエオ", "カキクケコ", "サシスセソ", "タチツテト", "ナニヌネノ", "ハヒフヘホ", "マミムメモ", "ヤユヨ", "ラリルレロ", "ワヲ", "ン"];
  window.ECRITURE = {
    nom: "Japonais", titre: "Écrire en japonais", cle: "rl:ecriture:ja", langue: "ja-JP", voix: true,
    police: '"Noto Sans JP", "Hiragino Sans", "Yu Gothic", sans-serif', nomAlphabet: "Les kana",
    intro: "Le japonais s'écrit avec trois systèmes : les <b>hiragana</b> (les mots japonais et la grammaire), les <b>katakana</b> (les mots étrangers : カメラ, アニメ…) et les <b>kanji</b> (les idéogrammes venus de Chine). On commence par les deux premiers : 46 signes chacun, et chaque signe se lit toujours pareil.",
    notes: ["Chaque kana est une syllabe : か = ka, ね = ne. Touche un signe pour l'entendre.", "Hiragana et katakana se lisent de la même façon : あ et ア font tous les deux « a ». Les hiragana sont arrondis, les katakana anguleux.", "Pour l'ordre des traits, regarde les petits schémas d'un manuel ou d'une appli comme Kana Pro : en règle générale, de haut en bas et de gauche à droite."],
    conseilTracer: "Écris de haut en bas et de gauche à droite.",
    groupes: [
      { nom: "Hiragana", lettres: H.flatMap((s, i) => K(s, lignes[i][1])) },
      { nom: "Katakana", lettres: KA.flatMap((s, i) => K(s, lignes[i][1])) }
    ],
    /* [écrit, lecture, sens] — seulement des kana de base */
    mots: [
      ["ねこ", "neko", "chat"], ["いぬ", "inu", "chien"], ["すし", "sushi", "sushi"], ["さくら", "sakura", "fleur de cerisier"],
      ["やま", "yama", "montagne"], ["はな", "hana", "fleur"], ["そら", "sora", "ciel"], ["うみ", "umi", "mer"],
      ["ひと", "hito", "personne"], ["くるま", "kuruma", "voiture"], ["あさ", "asa", "matin"], ["おかね", "okane", "argent"],
      ["カメラ", "kamera", "appareil photo"], ["トマト", "tomato", "tomate"], ["ホテル", "hoteru", "hôtel"], ["ナイフ", "naifu", "couteau"],
      ["アニメ", "anime", "dessin animé"], ["メロン", "meron", "melon"], ["テニス", "tenisu", "tennis"]
    ],
    source: "Kana et mots choisis pour ce site. La voix est celle de ton navigateur (voix japonaise). Prochaine étape : les sons avec ゛ (が, ざ…) et les petits kana (きゃ, しゅ…)."
  };
})();
