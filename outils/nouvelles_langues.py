"""Génère les dossiers des langues (données + pages) pour le site Révision langue.
Lancer depuis la racine du dépôt :  python3 outils/nouvelles_langues.py
Chaque langue : <dossier>/index.html, <dossier>/lecons/jour-N.html, <dossier>/data/lecons.js
"""
import json, pathlib

RACINE = pathlib.Path(__file__).resolve().parent.parent
POLICES = '<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Bangers&family=Nunito:wght@400;600;700;800;900&display=swap" rel="stylesheet">'

def theme(n, titre, niveau, resume, note, lignes, mots, oreille):
    """Leçon sans vidéo, façon guide de conversation : lignes = (texte, traduction, prononciation ou écriture)."""
    return dict(n=n, titre=titre, niveau=niveau, resume=resume, note=note, debut=0, fin=0,
                phrases=[[i, t, f, p] for i, (t, f, p) in enumerate(lignes)], mots=mots, oreille=oreille)


TURC = dict(
 video=dict(nom="Turc", drapeau="🇹🇷", cle="rl:progres:tr", langue="tr-TR", niveau="débutant", ecriture="ecriture.html", ecritureTexte="Les lettres spéciales du turc (ç, ş, ğ, ı, ö, ü) et des dictées avec les phrases de tes leçons.",
   titre="Expressions du quotidien, thème par thème, comme un guide de conversation. Touche une phrase pour l'écouter ; la prononciation « à la française » est dessous.",
   intro="J'apprends les phrases utiles, thème par thème : je les écoute, je les comprends, je les répète, puis je joue avec.",
   source="Phrases et traductions écrites pour ce site. La voix est celle de ton téléphone ou de ton navigateur (voix turque)."),
 lecons=[
  theme(1, "Expressions essentielles", "Niveau 1 · Les premiers mots", "Bonjour, merci, pardon, au revoir.",
   "Pour dire au revoir, celui qui part dit « Hoşça kal » et celui qui reste répond « Güle güle ».",
   [("Merhaba!", "Bonjour ! Salut !", "mèr-ha-ba"),
    ("Günaydın!", "Bonjour ! (le matin)", "gu-naï-deun"),
    ("İyi akşamlar!", "Bonsoir !", "i-yi ak-cha-mlar"),
    ("Evet.", "Oui.", "é-vèt"),
    ("Hayır.", "Non.", "ha-yeur"),
    ("Lütfen.", "S'il te plaît. S'il vous plaît.", "lut-fèn"),
    ("Teşekkür ederim!", "Merci !", "té-chèk-kur é-dé-rim"),
    ("Rica ederim.", "De rien. Je t'en prie.", "ri-dja é-dé-rim"),
    ("Özür dilerim.", "Pardon, je suis désolé(e).", "eu-zur di-lé-rim"),
    ("Güle güle!", "Au revoir ! (dit par celui qui reste)", "gu-lé gu-lé"),
    ("Hoşça kal!", "Au revoir ! (dit par celui qui part)", "hoch-tcha kal")],
   [["merhaba", "Merhaba", "bonjour, salut", 0], ["günaydın", "Günaydın", "bonjour (le matin)", 1], ["akşam", "akşamlar", "le soir", 2],
    ["evet", "Evet", "oui", 3], ["hayır", "Hayır", "non", 4], ["lütfen", "Lütfen", "s'il te plaît", 5],
    ["teşekkür", "Teşekkür", "merci (teşekkür ederim = merci)", 6], ["rica", "Rica", "rica ederim = de rien", 7],
    ["özür", "Özür", "pardon (özür dilerim = désolé)", 8], ["güle güle", "Güle güle", "au revoir (à celui qui part)", 9],
    ["hoşça kal", "Hoşça kal", "au revoir (quand on part)", 10]],
   [2, 6, 7, 8, 10]),
  theme(2, "Conversation", "Niveau 1 · Les premiers mots", "Se présenter, demander comment ça va, parler mangas.",
   "Le turc colle des petites terminaisons au mot : « adın » = ton nom, « adım » = mon nom.",
   [("Nasılsın?", "Comment vas-tu ?", "na-seul-seun"),
    ("İyiyim, teşekkürler. Ya sen?", "Je vais bien, merci. Et toi ?", "i-yi-yim, té-chèk-kur-lèr. ya sèn"),
    ("Adın ne?", "Comment tu t'appelles ?", "a-deun né"),
    ("Benim adım Ali.", "Je m'appelle Ali.", "bé-nim a-deum a-li"),
    ("Memnun oldum!", "Enchanté(e) !", "mèm-noun ol-doum"),
    ("Nerelisin?", "D'où viens-tu ?", "né-ré-li-sin"),
    ("Fransızım.", "Je suis français(e).", "fran-seu-zeum"),
    ("Kaç yaşındasın?", "Quel âge as-tu ?", "katch ya-cheun-da-seun"),
    ("Manga okumayı seviyorum.", "J'aime lire des mangas.", "man-ga o-kou-ma-yeu sé-vi-yo-roum"),
    ("En sevdiğin anime ne?", "Quel est ton anime préféré ?", "èn sèv-di-in a-ni-mé né"),
    ("Görüşürüz!", "À bientôt !", "gueu-ru-chu-ruz")],
   [["nasıl", "Nasıl", "comment (nasılsın ? = comment vas-tu ?)", 0], ["iyi", "İyi", "bien (iyiyim = je vais bien)", 1],
    ["sen", "sen", "toi", 1], ["ad", "Adın", "le nom (adın = ton nom)", 2], ["memnun", "Memnun", "content, ravi", 4],
    ["nereli", "Nerelisin", "d'où (nerelisin ? = d'où viens-tu ?)", 5], ["yaş", "yaşındasın", "l'âge", 7],
    ["okumak", "okumayı", "lire", 8], ["sevmek", "seviyorum", "aimer (seviyorum = j'aime)", 8],
    ["görüşmek", "Görüşürüz", "se revoir (görüşürüz = à bientôt)", 10]],
   [1, 3, 4, 8, 9]),
  theme(3, "Apprendre", "Niveau 1 · Les premiers mots", "Les phrases pour se faire répéter et apprendre.",
   "« misiniz ? / musunuz ? » à la fin d'une phrase en fait une question polie.",
   [("Anlamıyorum.", "Je ne comprends pas.", "an-la-meu-yo-roum"),
    ("Tekrar eder misiniz?", "Vous pouvez répéter ?", "tèk-rar é-dèr mi-si-niz"),
    ("Daha yavaş konuşur musunuz?", "Vous pouvez parler plus lentement ?", "da-ha ya-vach ko-nou-chour mou-sou-nouz"),
    ("Bu kelime ne demek?", "Que veut dire ce mot ?", "bou ké-li-mé né dé-mèk"),
    ("Türkçede bu nasıl denir?", "Comment on dit ça en turc ?", "turk-tché-dé bou na-seul dé-nir"),
    ("Nasıl yazılır?", "Comment ça s'écrit ?", "na-seul ya-zeu-leur"),
    ("Biraz Türkçe konuşuyorum.", "Je parle un peu turc.", "bi-raz turk-tché ko-nou-chou-yo-roum"),
    ("Türkçe öğreniyorum.", "J'apprends le turc.", "turk-tché eu-ré-ni-yo-roum"),
    ("Fransızca biliyor musunuz?", "Vous parlez français ?", "fran-seuz-dja bi-li-yor mou-sou-nouz"),
    ("Bilmiyorum.", "Je ne sais pas.", "bil-mi-yo-roum")],
   [["anlamak", "Anlamıyorum", "comprendre (anlamıyorum = je ne comprends pas)", 0], ["tekrar", "Tekrar", "encore une fois", 1],
    ["yavaş", "yavaş", "lentement", 2], ["konuşmak", "konuşur", "parler", 2], ["kelime", "kelime", "le mot", 3],
    ["demek", "demek", "vouloir dire", 3], ["yazmak", "yazılır", "écrire (yazılır = s'écrit)", 5], ["biraz", "Biraz", "un peu", 6],
    ["öğrenmek", "öğreniyorum", "apprendre", 7], ["bilmek", "Bilmiyorum", "savoir (bilmiyorum = je ne sais pas)", 9]],
   [1, 3, 5, 6, 7]),
  theme(4, "Les nombres", "Niveau 2 · Se repérer", "Compter, demander un prix et l'heure.",
   "Les grands nombres se forment en mettant les mots bout à bout : yüz elli = cent cinquante, iki bin = deux mille.",
   [("Bir, iki, üç.", "Un, deux, trois.", "bir, i-ki, utch"),
    ("Dört, beş, altı.", "Quatre, cinq, six.", "deurt, bèch, al-teu"),
    ("Yedi, sekiz, dokuz, on.", "Sept, huit, neuf, dix.", "yé-di, sé-kiz, do-kouz, on"),
    ("Yirmi, otuz, kırk, elli.", "Vingt, trente, quarante, cinquante.", "yir-mi, o-touz, keurk, èl-li"),
    ("Yüz.", "Cent.", "yuz"),
    ("Bin.", "Mille.", "bin"),
    ("Bu kaç lira?", "Ça coûte combien de livres ?", "bou katch li-ra"),
    ("Yüz elli lira.", "Cent cinquante livres.", "yuz èl-li li-ra"),
    ("Saat kaç?", "Quelle heure est-il ?", "sa-at katch"),
    ("Saat üç.", "Il est trois heures.", "sa-at utch")],
   [["bir", "Bir", "un", 0], ["iki", "iki", "deux", 0], ["üç", "üç", "trois", 0], ["beş", "beş", "cinq", 1],
    ["on", "on", "dix", 2], ["yirmi", "Yirmi", "vingt", 3], ["yüz", "Yüz", "cent", 4], ["bin", "Bin", "mille", 5],
    ["kaç", "kaç", "combien", 6], ["saat", "Saat", "l'heure, la montre", 8]],
   [0, 6, 7, 8, 9]),
  theme(5, "Se repérer", "Niveau 2 · Se repérer", "Demander son chemin et comprendre la réponse.",
   "« nerede ? » (où ?) se met à la fin : « Metro nerede? » = le métro, où est-il ?",
   [("Affedersiniz, metro nerede?", "Excusez-moi, où est le métro ?", "af-fé-dèr-si-niz, mé-tro né-ré-dé"),
    ("Tuvalet nerede?", "Où sont les toilettes ?", "tou-va-lèt né-ré-dé"),
    ("Düz gidin.", "Allez tout droit.", "duz gui-din"),
    ("Sağa dönün.", "Tournez à droite.", "sa-a deu-nun"),
    ("Sola dönün.", "Tournez à gauche.", "so-la deu-nun"),
    ("Uzak mı?", "C'est loin ?", "ou-zak meu"),
    ("Hayır, çok yakın.", "Non, c'est tout près.", "ha-yeur, tchok ya-keun"),
    ("Otobüs durağı nerede?", "Où est l'arrêt de bus ?", "o-to-bus dou-ra-eu né-ré-dé"),
    ("Havalimanına bir bilet, lütfen.", "Un billet pour l'aéroport, s'il vous plaît.", "ha-va-li-ma-neu-na bir bi-lèt, lut-fèn"),
    ("Kayboldum.", "Je suis perdu(e).", "kaï-bol-doum")],
   [["affedersiniz", "Affedersiniz", "excusez-moi", 0], ["nerede", "nerede", "où", 0], ["tuvalet", "Tuvalet", "les toilettes", 1],
    ["düz", "Düz", "tout droit", 2], ["sağ", "Sağa", "la droite (sağa = à droite)", 3], ["sol", "Sola", "la gauche (sola = à gauche)", 4],
    ["uzak", "Uzak", "loin", 5], ["yakın", "yakın", "près", 6], ["bilet", "bilet", "le billet", 8],
    ["kaybolmak", "Kayboldum", "se perdre (kayboldum = je suis perdu)", 9]],
   [1, 2, 3, 6, 7]),
  theme(6, "Au café et au restaurant", "Niveau 4 · À table et à l'hôtel", "Commander, demander l'addition, dire que c'est bon.",
   "« Afiyet olsun » veut dire bon appétit. On le dit avant le repas, et le serveur le dit souvent en apportant les plats.",
   [("Bir masa lütfen, iki kişilik.", "Une table s'il vous plaît, pour deux.", "bir ma-sa lut-fèn, i-ki ki-chi-lik"),
    ("Menüyü alabilir miyim?", "Je peux avoir la carte ?", "mé-nu-yu a-la-bi-lir mi-yim"),
    ("Bir çay, lütfen.", "Un thé, s'il vous plaît.", "bir tchaï, lut-fèn"),
    ("Su istiyorum.", "Je voudrais de l'eau.", "sou is-ti-yo-roum"),
    ("Ne tavsiye edersiniz?", "Que me conseillez-vous ?", "né tav-si-yé é-dèr-si-niz"),
    ("Vejetaryenim.", "Je suis végétarien(ne).", "vé-jé-tar-yé-nim"),
    ("Çok lezzetli!", "C'est très bon !", "tchok lèz-zèt-li"),
    ("Hesap, lütfen.", "L'addition, s'il vous plaît.", "hé-sap, lut-fèn"),
    ("Afiyet olsun!", "Bon appétit !", "a-fi-yèt ol-soun"),
    ("Kartla ödeyebilir miyim?", "Je peux payer par carte ?", "kart-la eu-dé-yé-bi-lir mi-yim")],
   [["masa", "masa", "la table", 0], ["menü", "Menüyü", "la carte, le menu", 1], ["çay", "çay", "le thé", 2],
    ["su", "Su", "l'eau", 3], ["istemek", "istiyorum", "vouloir (istiyorum = je voudrais)", 3], ["tavsiye", "tavsiye", "le conseil", 4],
    ["çok", "Çok", "très", 6], ["lezzetli", "lezzetli", "délicieux", 6], ["hesap", "Hesap", "l'addition", 7],
    ["ödemek", "ödeyebilir", "payer", 9]],
   [2, 3, 6, 7, 8]),
  theme(7, "Faire des achats", "Niveau 3 · Se débrouiller en voyage", "Demander un prix, chercher une boutique de mangas.",
   "« var mı ? » veut dire « il y a ? ». La réponse est « var » (il y en a) ou « yok » (il n'y en a pas).",
   [("Bu ne kadar?", "Combien ça coûte ?", "bou né ka-dar"),
    ("Çok pahalı!", "C'est trop cher !", "tchok pa-ha-leu"),
    ("Daha ucuz var mı?", "Il y a moins cher ?", "da-ha ou-djouz var meu"),
    ("Sadece bakıyorum.", "Je regarde seulement.", "sa-dé-djé ba-keu-yo-roum"),
    ("Bunu alıyorum.", "Je prends ça.", "bou-nou a-leu-yo-roum"),
    ("Manga dükkânı nerede?", "Où est la boutique de mangas ?", "man-ga duk-ka-neu né-ré-dé"),
    ("Bu kitabın Türkçesi var mı?", "Ce livre existe en turc ?", "bou ki-ta-beun turk-tché-si var meu"),
    ("İndirim var mı?", "Il y a une réduction ?", "in-di-rim var meu"),
    ("Poşet istemiyorum.", "Je ne veux pas de sac.", "po-chèt is-té-mi-yo-roum"),
    ("Kartla ödüyorum.", "Je paie par carte.", "kart-la eu-du-yo-roum")],
   [["ne kadar", "ne kadar", "combien (prix)", 0], ["pahalı", "pahalı", "cher", 1], ["ucuz", "ucuz", "pas cher", 2],
    ["var mı", "var mı", "il y a ?", 2], ["bakmak", "bakıyorum", "regarder", 3], ["almak", "alıyorum", "prendre, acheter", 4],
    ["dükkân", "dükkânı", "la boutique", 5], ["kitap", "kitabın", "le livre", 6], ["indirim", "İndirim", "la réduction", 7],
    ["poşet", "Poşet", "le sac (en plastique)", 8]],
   [0, 1, 3, 4, 7])])

ARAMEEN = dict(
 video=dict(nom="Araméen", drapeau="📜", cle="rl:progres:arc", langue="syr", niveau="débutant (soureth)", voix=False, ecriture="ecriture.html", ecritureTexte="L'alphabet syriaque : les 22 lettres, à tracer au doigt, puis tes premiers mots écrits de droite à gauche.",
   titre="Vocabulaire de base en soureth, l'araméen parlé aujourd'hui par les Assyriens et les Chaldéens. Les mots sont écrits en lettres latines ; l'écriture syriaque est sous chaque phrase. Il n'y a pas d'audio : aucun téléphone n'a de voix araméenne.",
   intro="J'apprends les premiers mots d'araméen, thème par thème, avec des jeux. À faire vérifier par quelqu'un qui le parle : la prononciation change selon les villages.",
   source="Phrases écrites pour ce site, sans enregistrement audio. L'orthographe et la prononciation varient selon les régions : si tu connais quelqu'un qui parle soureth, fais-lui vérifier."),
 lecons=[
  theme(1, "Salutations et politesse", "Niveau 1 · Les premiers mots", "Bonjour, merci, comment ça va, au revoir.",
   "« Shlama » veut dire « paix ». C'est le même mot que « shalom » en hébreu et « salam » en arabe : les trois langues sont cousines.",
   [("Shlama!", "Bonjour ! (mot à mot : « paix »)", "ܫܠܡܐ"),
    ("Bshena!", "Bienvenue !", "ܒܫܝܢܐ"),
    ("Dakh iwit?", "Comment vas-tu ? (à un garçon)", "ܕܟ ܝܘܬ"),
    ("Dakh iwat?", "Comment vas-tu ? (à une fille ; le ܝ final, muet, marque le féminin)", "ܕܟ ܝܘܬܝ"),
    ("Spay iwin.", "Je vais bien. (ܫܦܝܪ garde l'orthographe ancienne « shapir », mais se prononce « spay »)", "ܫܦܝܪ ܝܘܢ"),
    ("Basima!", "Merci !", "ܒܣܝܡܐ"),
    ("Tawdi!", "Merci ! (autre façon)", "ܬܘܕܝ"),
    ("Ih.", "Oui.", "ܐܝܗ"),
    ("La.", "Non.", "ܠܐ"),
    ("Shimmi Ali.", "Je m'appelle Ali.", "ܫܡܝ ܥܠܝ"),
    ("Push bshlama!", "Au revoir ! (mot à mot : « reste en paix »)", "ܦܘܫ ܒܫܠܡܐ")],
   [["shlama", "Shlama", "bonjour, la paix", 0], ["bshena", "Bshena", "bienvenue", 1], ["dakh", "Dakh", "comment", 2],
    ["spay", "Spay", "bien", 4], ["basima", "Basima", "merci", 5], ["tawdi", "Tawdi", "merci", 6], ["ih", "Ih", "oui", 7],
    ["la", "La", "non", 8], ["shimmi", "Shimmi", "mon nom", 9], ["push", "Push", "reste (push bshlama = au revoir)", 10]],
   [2, 4, 9, 10]),
  theme(2, "Les nombres", "Niveau 2 · Se repérer", "Compter de un à dix.",
   "Les nombres araméens ressemblent à ceux de l'arabe et de l'hébreu : tlatha (trois) ressemble à « thalatha » en arabe.",
   [("Kha, treh, tlatha.", "Un, deux, trois.", "ܚܕ، ܬܪܝܢ، ܬܠܬܐ"),
    ("Arba, khamsha, ishta.", "Quatre, cinq, six.", "ܐܪܒܥܐ، ܚܡܫܐ، ܫܬܐ"),
    ("Shawa, tmanya, ichcha, asra.", "Sept, huit, neuf, dix.", "ܫܒܥܐ، ܬܡܢܝܐ، ܬܫܥܐ، ܥܣܪܐ")],
   [["kha", "Kha", "un", 0], ["treh", "treh", "deux", 0], ["tlatha", "tlatha", "trois", 0], ["arba", "Arba", "quatre", 1],
    ["khamsha", "khamsha", "cinq", 1], ["ishta", "ishta", "six", 1], ["shawa", "Shawa", "sept", 2], ["tmanya", "tmanya", "huit", 2],
    ["ichcha", "ichcha", "neuf", 2], ["asra", "asra", "dix", 2]],
   [0, 1, 2]),
  theme(3, "La famille et la maison", "Niveau 1 · Les premiers mots", "Papa, maman, la maison, l'eau, le pain.",
   "Beaucoup de noms araméens finissent par « -a » : bayta (la maison), lakhma (le pain), maya (l'eau).",
   [("Baba", "Papa", "ܒܒܐ"), ("Yimma", "Maman", "ܝܡܐ"), ("Akhona", "Le frère", "ܐܚܘܢܐ"), ("Khata", "La sœur", "ܚܬܐ"),
    ("Bayta", "La maison", "ܒܝܬܐ"), ("Maya", "L'eau", "ܡܝܐ"), ("Lakhma", "Le pain", "ܠܚܡܐ"), ("Kalba", "Le chien", "ܟܠܒܐ"),
    ("Shimsha", "Le soleil", "ܫܡܫܐ"), ("Ktawa", "Le livre", "ܟܬܒܐ")],
   [["baba", "Baba", "papa", 0], ["yimma", "Yimma", "maman", 1], ["akhona", "Akhona", "le frère", 2], ["khata", "Khata", "la sœur", 3],
    ["bayta", "Bayta", "la maison", 4], ["maya", "Maya", "l'eau", 5], ["lakhma", "Lakhma", "le pain", 6], ["kalba", "Kalba", "le chien", 7],
    ["shimsha", "Shimsha", "le soleil", 8], ["ktawa", "Ktawa", "le livre", 9]],
   [])])


LANGUES = {
 "arameen": ARAMEEN,

 "allemand": dict(
  video=dict(nom="Allemand", drapeau="🇩🇪", cle="rl:progres:de", id="tJfhZBzKk3s",
    titre="Learn German the Fun Way | Anime Story for Beginners (A1)", chaine="Fluent German Stories",
    langue="de-DE", niveau="débutant (A1)",
    parcours="nicos-weg.html", parcoursNom="Nicos Weg (DW)", parcoursTexte="Le cours vidéo A1 gratuit de la Deutsche Welle : 18 chapitres qui suivent Nico en Allemagne. Coche tes leçons et suis ta progression.",
    examen="examen.html", examenTexte="Goethe A1 / telc A1 : Lesen, Hören, Schreiben, Sprechen et grammaire, au format de l'examen, avec le chrono et une correction qui explique pourquoi.",
    source="Sous-titres : piste allemande générée automatiquement par YouTube, corrigée et traduite pour ce site."),
  lecons=[dict(n=1, titre="Hana et la petite étoile", resume="Hana part se promener en ville et rencontre une étoile qui parle.",
    debut=8.6, fin=89.5,
    phrases=[
     [8.6, "Es ist Morgen, die Sonne geht auf.", "C'est le matin, le soleil se lève."],
     [11.0, "Der Himmel ist blau und rosa.", "Le ciel est bleu et rose."],
     [15.7, "Hana ist ein junges Mädchen.", "Hana est une jeune fille."],
     [17.5, "Sie lebt in einer kleinen Stadt.", "Elle vit dans une petite ville."],
     [20.0, "Hana liebt Musik und Träume.", "Hana aime la musique et les rêves."],
     [24.1, "Heute ist ein besonderer Tag.", "Aujourd'hui est un jour spécial."],
     [26.5, "Hana steht auf.", "Hana se lève."],
     [28.6, "Sie öffnet das Fenster.", "Elle ouvre la fenêtre."],
     [30.5, "Der Wind ist warm.", "Le vent est chaud."],
     [34.2, "„Guten Morgen“, sagt Hana leise.", "« Bonjour », dit Hana doucement."],
     [36.5, "Sie zieht ihre Jacke an.", "Elle met sa veste."],
     [38.8, "Sie nimmt ihre Tasche, dann geht sie aus dem Haus.", "Elle prend son sac, puis elle sort de la maison."],
     [44.8, "Die Stadt ist ruhig, die Häuser sind bunt, die Straßen sind sauber.", "La ville est calme, les maisons sont colorées, les rues sont propres."],
     [52.1, "Hana geht langsam.", "Hana marche lentement."],
     [54.0, "Sie schaut nach links, sie schaut nach rechts.", "Elle regarde à gauche, elle regarde à droite."],
     [58.6, "Plötzlich sieht sie ein Licht.", "Soudain, elle voit une lumière."],
     [60.5, "Das Licht ist klein, es ist hell, es fliegt in der Luft.", "La lumière est petite, elle brille, elle vole dans l'air."],
     [66.5, "„Was ist das?“, fragt Hana.", "« Qu'est-ce que c'est ? », demande Hana."],
     [69.0, "Das Licht kommt näher. Es ist ein kleiner Stern.", "La lumière s'approche. C'est une petite étoile."],
     [76.3, "Der Stern spricht: „Hallo, Hana!“", "L'étoile parle : « Bonjour, Hana ! »"],
     [80.7, "Hana ist überrascht. „Du kannst sprechen?“, fragt sie.", "Hana est surprise. « Tu sais parler ? », demande-t-elle."],
     [87.0, "„Ja“, sagt der Stern.", "« Oui », dit l'étoile."]],
    mots=[["Morgen", "Morgen", "le matin", 0], ["Himmel", "Himmel", "le ciel", 1], ["Mädchen", "Mädchen", "la fille", 2],
     ["Stadt", "Stadt", "la ville", 3], ["Fenster", "Fenster", "la fenêtre", 7], ["leise", "leise", "doucement, à voix basse", 9],
     ["Tasche", "Tasche", "le sac", 11], ["ruhig", "ruhig", "calme", 12], ["langsam", "langsam", "lentement", 13],
     ["Licht", "Licht", "la lumière", 15], ["Stern", "Stern", "l'étoile", 18], ["überrascht", "überrascht", "surpris(e)", 20]],
    oreille=[2, 5, 7, 8, 13])]),

 "japonais": dict(
  video=dict(nom="Japonais", drapeau="🇯🇵", cle="rl:progres:ja", id="4r6EUB5_GOs",
    titre="Learn Japanese with Anime #2 | Cafe conversation", chaine="Chibi Japanese",
    langue="ja-JP", niveau="débutant", segmenter=True, ecriture="ecriture.html", ecritureTexte="Apprends les hiragana et les katakana : les voir, les entendre, les tracer au doigt, puis écrire tes premiers mots.",
    source="Sous-titres : piste japonaise écrite par la chaîne (avec furigana), traduite pour ce site. La lecture en rōmaji est entre parenthèses."),
  lecons=[dict(n=1, titre="Commander un matcha au café", resume="Toute la scène : accueil, commande, taille du verre et addition.",
    debut=3.5, fin=103,
    phrases=[
     [3.5, "いらっしゃいませ", "Bienvenue ! (irasshaimase)"],
     [5.5, "お一人ですか？", "Vous êtes seul(e) ? (o-hitori desu ka)"],
     [7.9, "はい", "Oui. (hai)"],
     [9.2, "こちらの席にどうぞ", "Par ici, installez-vous à cette place. (kochira no seki ni dōzo)"],
     [13.6, "メニューがたくさんある", "Il y a plein de choses au menu. (menyū ga takusan aru)"],
     [18.3, "ご注文は、お決まりですか？", "Vous avez choisi votre commande ? (go-chūmon wa, o-kimari desu ka)"],
     [21.9, "すいません、まだ決めてないです", "Désolé(e), je n'ai pas encore choisi. (suimasen, mada kimete nai desu)"],
     [26.2, "おすすめは、何ですか？", "Qu'est-ce que vous conseillez ? (osusume wa, nan desu ka)"],
     [29.2, "抹茶とコーヒーが、人気です", "Le matcha et le café sont populaires. (matcha to kōhī ga, ninki desu)"],
     [33.2, "抹茶で、お願いします", "Un matcha, s'il vous plaît. (matcha de, onegai shimasu)"],
     [36.4, "アイスとホット、どちらにしますか？", "Glacé ou chaud, lequel prenez-vous ? (aisu to hotto, dochira ni shimasu ka)"],
     [40.2, "アイスで、お願いします", "Glacé, s'il vous plaît. (aisu de, onegai shimasu)"],
     [43.0, "サイズはSMLのどれにしますか？", "Quelle taille : S, M ou L ? (saizu wa S M L no dore ni shimasu ka)"],
     [48.7, "Lサイズでお願いします", "En taille L, s'il vous plaît. (L saizu de onegai shimasu)"],
     [52.3, "Lサイズはかなり大きいですが、大丈夫ですか？", "La taille L est très grande, ça ira ? (L saizu wa kanari ōkii desu ga, daijōbu desu ka)"],
     [58.7, "どれくらい大きいですか？", "Elle est grande comment ? (dore kurai ōkii desu ka)"],
     [62.0, "あれがLサイズになります", "Ça, c'est la taille L. (are ga L saizu ni narimasu)"],
     [64.5, "すごく大きいですね", "Elle est vraiment énorme ! (sugoku ōkii desu ne)"],
     [67.7, "Sサイズでお願いします", "En taille S, s'il vous plaît. (S saizu de onegai shimasu)"],
     [71.5, "かしこまりました。少々お待ちください", "Très bien. Un instant, s'il vous plaît. (kashikomarimashita. shōshō o-machi kudasai)"],
     [77.3, "お待たせいたしました。こちら抹茶になります", "Merci d'avoir patienté. Voici votre matcha. (o-matase itashimashita. kochira matcha ni narimasu)"],
     [82.7, "ありがとうございます", "Merci beaucoup. (arigatō gozaimasu)"],
     [85.2, "すいません、お会計をお願いします", "Excusez-moi, l'addition s'il vous plaît. (suimasen, o-kaikei o onegai shimasu)"],
     [90.0, "かしこまりました。合計500円になります", "Très bien. Ça fait 500 yens au total. (kashikomarimashita. gōkei gohyaku en ni narimasu)"],
     [95.8, "こちらでお願いします", "Voici. (kochira de onegai shimasu)"],
     [98.8, "お預かりします。ありがとうございました", "Je prends votre argent. Merci ! (o-azukari shimasu. arigatō gozaimashita)"]],
    mots=[["席", "席", "seki : la place, le siège", 3], ["注文", "注文", "chūmon : la commande", 5],
     ["決める", "決めて", "kimeru : choisir, décider", 6], ["おすすめ", "おすすめ", "osusume : ce qu'on conseille", 7],
     ["人気", "人気", "ninki : populaire", 8], ["お願いします", "お願いします", "onegai shimasu : s'il vous plaît", 9],
     ["どちら", "どちら", "dochira : lequel (des deux)", 10], ["大きい", "大きい", "ōkii : grand", 14],
     ["大丈夫", "大丈夫", "daijōbu : ça va, pas de souci", 14], ["少々", "少々", "shōshō : un instant, un peu", 19],
     ["会計", "会計", "kaikei : l'addition", 22], ["合計", "合計", "gōkei : le total", 23]],
    oreille=[1, 7, 9, 17, 21])]),

 "arabe": dict(
  video=dict(nom="Arabe", drapeau="🇸🇦", cle="rl:progres:ar", id="_6Cf9pk50cE",
    titre="Learn Arabic From Anime.2 (Arabic Subtitle + Romanization)", chaine="ArabicForAll",
    langue="ar-SA", niveau="débutant",
    source="Sous-titres : piste arabe écrite par la chaîne (arabe littéraire, extrait de Dragon Ball Super), traduite pour ce site. La prononciation est entre parenthèses."),
  lecons=[dict(n=1, titre="Goku contre Beerus", resume="Le combat commence entre Goku et Beerus, le dieu de la destruction.",
    debut=0, fin=173,
    phrases=[
     [0.0, "هيا! لنكمل المعركة يا زعيم بيروس.", "Allez ! Continuons le combat, seigneur Beerus. (hayyā! li-nukmil al-maʿraka yā zaʿīm Bīrūs)"],
     [9.2, "طار أبي عاليا جدا.", "Mon père s'est envolé très haut. (ṭāra abī ʿāliyan jiddan)"],
     [11.3, "هذه مشكلة، فنحن لن نستطيع رؤية شيء.", "C'est un problème : on ne pourra rien voir. (hādhihi mushkila, fa-naḥnu lan nastaṭīʿa ruʾyata shayʾ)"],
     [15.5, "هيا نذهب أيضا.", "Allons-y nous aussi. (hayyā nadhhab ayḍan)"],
     [19.4, "انتظري قليلا يا بولما!", "Attends un peu, Bulma ! (intaẓirī qalīlan yā Būlmā)"],
     [29.0, "اسمعوني الآن، أرجو أن تكونوا مستعدين.", "Écoutez-moi maintenant, j'espère que vous êtes prêts. (ismaʿūnī al-ān, arjū an takūnū mustaʿiddīn)"],
     [46.7, "والآن خذ هذه!", "Et maintenant, prends ça ! (wa-l-ān khudh hādhihi)"],
     [82.7, "وهذا شيء رائع يا هذا!", "Et ça, c'est génial, toi ! (wa-hādhā shayʾ rāʾiʿ yā hādhā)"],
     [114.4, "نجرب الوكز، نضرب بقوة.", "On essaie le coup, on frappe fort. (nujarrib al-wakz, naḍrib bi-quwwa)"],
     [124.0, "واحد، اثنان.", "Un, deux. (wāḥid, ithnān)"],
     [131.0, "من الآن ستبدأ المعركة.", "À partir de maintenant, le combat va commencer. (min al-ān satabdaʾ al-maʿraka)"],
     [133.8, "استعد لمعركة الزعماء.", "Prépare-toi au combat des chefs. (istaʿidd li-maʿrakat az-zuʿamāʾ)"],
     [142.3, "والآن يستعد زعيم الدمار بيروس للبدء بالمعركة، فهل سيتمكن غوكو من حماية كوكب الأرض من الدمار؟", "Beerus, le dieu de la destruction, se prépare au combat : Goku pourra-t-il protéger la planète Terre ? (… fa-hal sa-yatamakkan Gūkū min ḥimāyat kawkab al-arḍ min ad-damār)"],
     [161.5, "سيدة بولما! هل يمكنك زيادة السرعة قليلا؟", "Madame Bulma ! Vous pouvez accélérer un peu ? (sayyida Būlmā! hal yumkinuki ziyādat as-surʿa qalīlan)"],
     [165.1, "تعطل جزء من المحرك بسبب الهجوم.", "Une partie du moteur est en panne à cause de l'attaque. (taʿaṭṭala juzʾ min al-muḥarrik bi-sabab al-hujūm)"],
     [167.4, "فإن هذه المعركة تتجاوز قدرتنا على التحمل، الأمر متروك لك يا غوكو.", "Ce combat dépasse ce qu'on peut supporter : c'est à toi de jouer, Goku. (… al-amr matrūk lak yā Gūkū)"]],
    mots=[["المعركة", "المعركة", "al-maʿraka : le combat", 0], ["مشكلة", "مشكلة", "mushkila : un problème", 2],
     ["نذهب", "نذهب", "nadhhab : on va, allons", 3], ["قليلا", "قليلا", "qalīlan : un peu", 4],
     ["الآن", "الآن", "al-ān : maintenant", 5], ["مستعدين", "مستعدين", "mustaʿiddīn : prêts", 5],
     ["رائع", "رائع", "rāʾiʿ : génial, super", 7], ["بقوة", "بقوة", "bi-quwwa : fort, avec force", 8],
     ["واحد", "واحد", "wāḥid : un", 9], ["حماية", "حماية", "ḥimāya : la protection, protéger", 12],
     ["السرعة", "السرعة", "as-surʿa : la vitesse", 13], ["المحرك", "المحرك", "al-muḥarrik : le moteur", 14]],
    oreille=[1, 3, 4, 9, 10])]),

 "turc": TURC,

 "mandarin": dict(
  video=dict(nom="Mandarin", drapeau="🇨🇳", cle="rl:progres:zh", id="jdS3ghjgc54",
    titre="Xiaoyu's First Trip to the Supermarket | Slow Chinese Story for Beginners (HSK 1-2)", chaine="Storytime in Chinese",
    langue="zh-CN", niveau="débutant (HSK 1-2)", segmenter=True,
    source="Sous-titres : piste chinoise écrite par la chaîne, traduite pour ce site. Le pinyin est entre parenthèses."),
  lecons=[dict(n=1, titre="Xiaoyu lâche son manga", resume="Xiaoyu lisait un manga quand maman l'envoie acheter de la sauce soja.",
    debut=7.7, fin=72.3,
    phrases=[
     [7.7, "今天是星期六，小雨在看漫画，妈妈在厨房做饭。", "Aujourd'hui c'est samedi : Xiaoyu lit un manga, maman fait à manger dans la cuisine. (Jīntiān shì xīngqīliù, Xiǎoyǔ zài kàn mànhuà, māma zài chúfáng zuòfàn)"],
     [15.8, "这时，她听到妈妈在喊自己。", "À ce moment, elle entend maman l'appeler. (Zhèshí, tā tīngdào māma zài hǎn zìjǐ)"],
     [20.6, "她跑到厨房，妈妈说：", "Elle court à la cuisine, maman dit : (Tā pǎodào chúfáng, māma shuō)"],
     [24.7, "“小雨，家里没酱油了。”", "« Xiaoyu, il n'y a plus de sauce soja à la maison. » (Xiǎoyǔ, jiāli méi jiàngyóu le)"],
     [28.7, "“你能帮妈妈去超市买一瓶酱油吗？”", "« Tu peux aider maman et aller acheter une bouteille de sauce soja au supermarché ? » (Nǐ néng bāng māma qù chāoshì mǎi yì píng jiàngyóu ma)"],
     [33.9, "小雨点头说：“没问题！”", "Xiaoyu hoche la tête : « Pas de problème ! » (Xiǎoyǔ diǎntóu shuō: méi wèntí)"],
     [39.2, "妈妈接着说：“再买一盒鸡蛋。”", "Maman ajoute : « Achète aussi une boîte d'œufs. » (Māma jiēzhe shuō: zài mǎi yì hé jīdàn)"],
     [44.4, "“你也可以买点自己喜欢的零食。”", "« Tu peux aussi acheter quelques bonbons ou gâteaux que tu aimes. » (Nǐ yě kěyǐ mǎi diǎn zìjǐ xǐhuan de língshí)"],
     [49.0, "“好的，我写在本子上，马上就去。”", "« D'accord, je l'écris dans mon carnet et j'y vais tout de suite. » (Hǎo de, wǒ xiě zài běnzi shang, mǎshàng jiù qù)"],
     [54.9, "这是她第一次一个人去超市。", "C'est la première fois qu'elle va seule au supermarché. (Zhè shì tā dì-yī cì yí ge rén qù chāoshì)"],
     [58.9, "她拿了一个小本子，记下了需要买的东西。", "Elle prend un petit carnet et note ce qu'il faut acheter. (Tā ná le yí ge xiǎo běnzi, jìxià le xūyào mǎi de dōngxi)"],
     [64.9, "妈妈给了小雨一百块钱。", "Maman donne 100 yuans à Xiaoyu. (Māma gěi le Xiǎoyǔ yìbǎi kuài qián)"],
     [68.9, "她高高兴兴地出门了。", "Elle sort toute contente. (Tā gāogāoxìngxìng de chūmén le)"]],
    mots=[["漫画", "漫画", "mànhuà : le manga, la BD", 0], ["厨房", "厨房", "chúfáng : la cuisine (pièce)", 0],
     ["超市", "超市", "chāoshì : le supermarché", 4], ["买", "买", "mǎi : acheter", 4], ["没问题", "没问题", "méi wèntí : pas de problème", 5],
     ["鸡蛋", "鸡蛋", "jīdàn : l'œuf", 6], ["喜欢", "喜欢", "xǐhuan : aimer", 7], ["零食", "零食", "língshí : les petites choses à grignoter", 7],
     ["本子", "本子", "běnzi : le carnet", 8], ["马上", "马上", "mǎshàng : tout de suite", 8],
     ["第一次", "第一次", "dì-yī cì : la première fois", 9], ["钱", "钱", "qián : l'argent", 11]],
    oreille=[1, 5, 9, 11, 12])]),
}


def page(titre, chemin_assets, data, lecon=None):
    corps = f' data-lecon="{lecon}"' if lecon else ""
    return f"""<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
{POLICES}
<title>{titre}</title>
<link rel="stylesheet" href="{chemin_assets}assets/style.css">
</head>
<body{corps}>
<div id="app"><p>Chargement…</p></div>
<noscript>Ce site a besoin de JavaScript.</noscript>
<script src="{data}"></script>
<script src="{chemin_assets}assets/app.js"></script>
</body>
</html>
"""


for dossier, L in LANGUES.items():
    d = RACINE / dossier
    (d / "lecons").mkdir(parents=True, exist_ok=True)
    (d / "data").mkdir(exist_ok=True)
    v = L["video"]
    # vérifications : chaque mot est bien dans sa phrase, chaque n° existe
    for l in L["lecons"]:
        for m in l["mots"]:
            assert m[1] in l["phrases"][m[3]][1], (dossier, m)
        assert all(i < len(l["phrases"]) for i in l["oreille"]), dossier
        assert l["phrases"] == sorted(l["phrases"]), dossier
    js = (f"/* Révision langue — {v['nom']} — données générées par outils/nouvelles_langues.py */\n"
          f"window.VIDEO = {json.dumps(v, ensure_ascii=False, indent=1)};\n\n"
          f"window.LECONS = {json.dumps(L['lecons'], ensure_ascii=False, indent=1)};\n")
    (d / "data/lecons.js").write_text(js, encoding="utf-8")
    (d / "index.html").write_text(page(f"{v['nom']} · Révision langue", "../", "data/lecons.js"), encoding="utf-8")
    for l in L["lecons"]:
        (d / f"lecons/jour-{l['n']}.html").write_text(
            page(f"Jour {l['n']} | {v['nom']} · Révision langue", "../../", "../data/lecons.js", l["n"]), encoding="utf-8")
    print(dossier, "ok", len(L["lecons"]), "leçon(s)")
