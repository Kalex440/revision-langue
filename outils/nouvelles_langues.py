"""Génère les dossiers des langues (données + pages) pour le site Révision langue.
Lancer depuis la racine du dépôt :  python3 outils/nouvelles_langues.py
Chaque langue : <dossier>/index.html, <dossier>/lecons/jour-N.html, <dossier>/data/lecons.js
"""
import json, pathlib

RACINE = pathlib.Path(__file__).resolve().parent.parent
POLICES = '<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Bangers&family=Nunito:wght@400;600;700;800;900&display=swap" rel="stylesheet">'

LANGUES = {
 "allemand": dict(
  video=dict(nom="Allemand", drapeau="🇩🇪", cle="rl:progres:de", id="tJfhZBzKk3s",
    titre="Learn German the Fun Way | Anime Story for Beginners (A1)", chaine="Fluent German Stories",
    langue="de-DE", niveau="débutant (A1)",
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
    langue="ja-JP", niveau="débutant", segmenter=True,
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

 "turc": dict(
  video=dict(nom="Turc", drapeau="🇹🇷", cle="rl:progres:tr", id="gxgacHUcRkk",
    titre="2025 One Piece'e Başlamak İçin Son Şans! | One Piece İzleme Rehberi", chaine="Zetsu Piece",
    langue="tr-TR", niveau="débutant (vidéo de fan, débit rapide)",
    source="Sous-titres : piste turque générée automatiquement par YouTube, corrigée et traduite pour ce site."),
  lecons=[dict(n=1, titre="Pourquoi commencer One Piece maintenant", resume="Un fan explique qu'il est encore temps de commencer One Piece.",
    debut=1.0, fin=65,
    phrases=[
     [1.0, "Zaman daralıyor.", "Le temps presse."],
     [2.4, "Şu anda One Piece'e başlamazsanız, bir daha asla bu şansı yakalayamayabilirsiniz.", "Si vous ne commencez pas One Piece maintenant, vous n'aurez peut-être plus jamais cette chance."],
     [7.2, "Çünkü One Piece tarihin en kritik dönemine girdi ve işler her zamankinden hızlı ilerliyor.", "Car One Piece est entré dans sa période la plus critique, et tout avance plus vite que jamais."],
     [12.3, "24 yıldır beklenen büyük sırlar birer birer ortaya çıkıyor.", "Les grands secrets attendus depuis 24 ans sont révélés un par un."],
     [16.0, "Ancak her şey göz açıp kapayıncaya kadar bitebilir.", "Mais tout peut se terminer en un clin d'œil."],
     [18.3, "Bu devasa maceraya atılmak için kalan süreniz sanıldığından çok daha az.", "Il vous reste bien moins de temps qu'on ne le croit pour vous lancer dans cette aventure géante."],
     [29.1, "Peki One Piece'e bu noktadan nasıl başlanır?", "Alors, comment commencer One Piece à ce stade ?"],
     [32.0, "Hangi yolu izlerseniz hem en hızlı şekilde güncele ulaşabilir hem de bu eşsiz serüvenin keyfini tam anlamıyla yaşayabilirsiniz?", "Quel chemin suivre pour rattraper l'actualité au plus vite tout en profitant pleinement de cette aventure unique ?"],
     [39.6, "Biliyorsunuz, One Piece çok uzun bir seri.", "Vous le savez, One Piece est une série très longue."],
     [42.6, "İşte bu videoda da sizler için mükemmel bir One Piece izleme rehberi oluşturdum.", "Dans cette vidéo, j'ai créé pour vous un guide parfait pour regarder One Piece."],
     [46.2, "Önce serinin güncel durumundan, biraz hikayesinden ve öneminden bahsedeceğim.", "D'abord, je vais parler de l'état actuel de la série, un peu de son histoire et de son importance."],
     [50.1, "Daha sonra da en kısa sürede nasıl bitirilir, nasıl güncele gelinir, hangi bölümler izlenmeli gibi soruların cevabını vereceğim.", "Ensuite, je répondrai aux questions : comment la finir au plus vite, comment rattraper l'actualité, quels épisodes regarder."],
     [56.5, "Eğer One Piece'i zaten biliyorsanız, videoyu direkt izleme rehberi kısmına atlayabilirsiniz.", "Si vous connaissez déjà One Piece, vous pouvez passer directement à la partie du guide."],
     [61.5, "Hazır olun, çünkü bu kaçırmak istemeyeceğiniz bir seri.", "Soyez prêts, car c'est une série que vous ne voudrez pas manquer."]],
    mots=[["zaman", "Zaman", "le temps", 0], ["şans", "şansı", "la chance", 1], ["hızlı", "hızlı", "vite, rapide", 2],
     ["sır", "sırlar", "le secret (sırlar = les secrets)", 3], ["macera", "maceraya", "l'aventure", 5], ["nasıl", "nasıl", "comment", 6],
     ["uzun", "uzun", "long", 8], ["seri", "seri", "la série", 8], ["rehber", "rehberi", "le guide", 9],
     ["bölüm", "bölümler", "l'épisode (bölümler = les épisodes)", 11], ["zaten", "zaten", "déjà", 12], ["hazır", "Hazır", "prêt", 13]],
    oreille=[0, 6, 8, 13])]),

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
