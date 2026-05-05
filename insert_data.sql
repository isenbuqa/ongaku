-- Otomatik Oluşturulan Veri Ekleme Scripti

INSERT INTO public.yearly_summaries (year, summary) VALUES
(1990, 'Balon ekonomisinin son demlerinde tam bir "parti" havası hakim; şarkılar renkli, enerjik ve yer yer saçma (nonsense) sözlerle dolu. İnsanlar sadece dans etmek, tatile gitmek ve dertlerden uzaklaşmak istiyor. Televizyon ve reklamlarla iç içe geçmiş, eğlence odaklı bir atmosfer var.'),
(1991, 'Aşk şarkılarının ve romantik dizi müziklerinin altın yılı. Herkesin diline dolanan, duygusal ama bir o kadar da umut dolu nakaratlar listeleri domine ediyor. Samimiyet ve "gerçek aşkı bulma" isteği, popüler kültürün en büyük motivasyonu haline gelmiş durumda.'),
(1992, 'Romantizm devam ederken, bir yandan da moral veren ve "asla pes etme" diyen marş tadındaki şarkılar yükselişe geçiyor. Karaokede hep bir ağızdan söylenen, arkadaşlık ve dayanışma vurgulu parçalar çok popüler. Daha samimi ve "bizden biri" hissi veren sanatçılar ön planda.'),
(1993, 'Şarkılar daha güçlü, daha sesli ve enerjik bir hal alıyor; rock grupları ve güçlü vokaller ortalığı kasıp kavuruyor. Hem tutkulu aşklar hem de stres atmaya yönelik "bağıra çağıra" söylenen hitler revaçta. Müziğin temposu ve enerjisi oldukça yüksek.'),
(1994, 'J-Pop''un her tarzdan devasa hitler çıkardığı bir çeşitlilik yılı. Kış sporları ve tatil temalı neşeli şarkıların yanında, gençlerin günlük kafa karışıklıklarını anlatan akılda kalıcı pop ritimleri yaygın. Müzik prodüksiyonları çok daha profesyonel ve modern bir tınıya kavuşuyor.'),
(1995, 'Herkesin kalbine dokunan, samimi ve yavaş tempolu aşk şarkılarının yılı. Bir yandan da günlük hayatın yorgunluğunu ve "yarın ne olacak" sorusunu basit ama etkileyici bir dille anlatan hitler var. Şarkılar daha çok "paylaşılan ortak duygular" etrafında toplanıyor.'),
(1996, 'Müzik dünyası daha "cool" ve stil sahibi bir havaya bürünüyor; hem dijital altyapılar hem de samimi akustik rock şarkıları bir arada. İnsanlar artık daha bireysel ama bir o kadar da estetik odaklı şarkılarla eğleniyor. Diziler ve müzik arasındaki güçlü bağ bu yıl da zirvede.'),
(1997, 'Pop ikonlarının ve gençlik ateşinin yılı; dans ve moda müzikle tamamen iç içe geçmiş durumda. Hem devasa düğün marşları hem de sokaktaki gençlerin kırılganlığını yansıtan parçalar aynı anda çok seviliyor. Müziğin görsel tarafı ve sanatçı karizması ön plana çıkıyor.'),
(1998, 'Yeni bir enerji ve tazelenme hissi şarkılara yansıyor; mezuniyet ve değişim temaları sıkça işleniyor. Günlük hayatın küçük mutluluklarını ve "doğru zamanlamayı" hatırlatan neşeli şarkılar popüler. Umut dolu, enerjik ve geleceğe gülümseyerek bakan bir ruh hali hakim.'),
(1999, 'Milenyum yaklaşırken müzik dünyası hem sakinleşiyor hem de köklü bir değişime gidiyor. Tüm ülkeyi eğlendiren basit çocuk şarkılarıyla, yeni yükselen modern R&B tınıları listelerde yan yana duruyor. İnsanların hem huzur aradığı hem de yeni bir yüzyıla heyecan duyduğu bir "final" yılı.')
ON CONFLICT (year) DO UPDATE SET summary = EXCLUDED.summary;

DELETE FROM public.songs;
INSERT INTO public.songs (title, artist, release_year, rank_in_year, overall_rank, tie_up_category, tie_up_details, cover_url, audio_preview_url, lyrics, impact) VALUES
('おどるポンポコリン', 'B.B.クイーンズ', 1990, 1, 1, 'Anime ve Çocuk Programları', 'Chibi Maruko-chan animesinin efsanevi kapanış şarkısı.', 'https://www.news-postseven.com/uploads/2021/07/14/b_b_queens-750x663.jpg', 'https://www.youtube.com/watch?v=-r4DIbDe0DM', 'なんでもかんでも みんな
おどりをおどっているよ
おなべの中から ボワっと
インチキおじさん 登場
いつだって わすれない
エジソンは えらい人
そんなの常識
タッタタラリラ
ピーヒャラピーヒャラ
パッパパラパ
ピーヒャラピーヒャラ
パッパパラパ
ピーヒャラピーヒャラ
おへそがちらり
タッタタラリラ
ピーヒャラピーヒャラ
パッパパラパ
ピーヒャラピーヒャラ
おどるポンポコリン
ピーヒャラ ピー
お腹がへったよ
あの子も この子も みんな
いそいで歩いているよ
でんしんばしらのかげから
お笑い芸人 登場
いつだって 迷わない
キヨスクは 駅の中
そんなの有名
タッタタラリラ
ピーヒャラピーヒャラ
パッパパラパ
ピーヒャラピーヒャラ
パッパパラパ
ピーヒャラピーヒャラ
ニンジンいらない
タッタタラリラ
ピーヒャラピーヒャラ
パッパパラパ
ピーヒャラピーヒャラ
おどるポンポコリン
ピーヒャラ ピー
ブタのプータロー
いつだってわすれない
エジソンはえらい人
そんなの常識
タッタタラリラ
ピーヒャラピーヒャラ
パッパパラパ
ピーヒャラピーヒャラ
パッパパラパ
ピーヒャラピーヒャラ
おへそがちらり
タッタタラリラ
ピーヒャラピーヒャラ
パッパパラパ
ピーヒャラピーヒャラ
おどるポンポコリン
ピーヒャラ ピー
お腹がへったよ
ピーヒャラピーヒャラ
パッパパラパ
ピーヒャラピーヒャラ
おどるポンポコリン
ピーヒャラ ピー
お腹がへったよ', 'Tema: Saçmalığın Estetiği ve "Gündelik" Nostalji
Sosyal Durum: Bu şarkı, meşhur Chibi Maruko-chan animesinin kapanışıdır. 1990''da Japonya''da "Nonsense" (Saçmalık) kültürü zirvedeydi. Şarkıdaki absürt imgeler (tencereden çıkan amca, göbek deliğinin görünmesi), aşırı disiplinli ve ciddi Japon toplumunun bir "nefes alma" alanıdır.
Ekonomik/Kültürel Yansıma: Şarkıda geçen "Edison büyük adamdır, bu bir kuraldır" veya "Kiosk istasyonun içindedir" gibi ifadeler, Japonya''nın modernleşme sonrası oturtulmuş, sorgulanmayan "bilgi ve düzen" dünyasıyla dalga geçer. Kioskların istasyonlardaki yaygınlığı, Japonya''nın o dönemdeki kusursuz işleyen raylı sistem ve tüketim ağının bir sembolüdür.
Toplumsal Psikoloji: Herkesin "hızlı hızlı yürüdüğü" bir dünyada, açlıktan ve danstan bahsetmek, ekonomik makinenin dişlisi olmuş bireye "çocuksu bir kaçış" sunar.'),
('浪漫飛行', '米米CLUB', 1990, 2, 2, 'Reklamlar (CM) - Satış Rekorları Kıranlar', 'JAL (Japon Havayolları) uçuş reklamlarının müziği.', 'https://www.sonymusic.co.jp/adm_image/common/artist_image/70000000/70000000/jacket_image/285601.jpg', 'https://www.youtube.com/watch?v=EX3TRj0_2Ys', '「逢いたい」と思うことが 何よりも大切だよ
苦しさの裏側にあることに眼を向けて

夢をみてよ どんな時でも
全てはそこから始まるはずさ

君と出逢ってから いつくもの夜を語り明かした
はちきれるほどMy Dream
トランク一つだけで浪漫飛行へIn The Sky
飛びまわれ このMy Heart

Wow wow wow wow wow wow wow wow wow
Wow wow wow wow wow wow wow wow wow

そこから「逃げだす」ことは 誰にでもできることさ
あきらめという名の傘じゃ 雨はしのげない

何もかもが 知らないうちに
形を変えてしまう前に

いつかその胸の中までも くもらぬようにRight Away
おいかけるのさMy Friend
トランク一つだけで浪漫飛行へIn The Sky
飛びまわれ このMy Heart
You might also like
浪漫飛行 (Roman Hikou)
KOME KOME CLUB
drop dead
Olivia Rodrigo
SWIM
BTS
Wow wow wow wow wow wow wow wow wow
Wow wow wow wow wow wow wow wow wow

忘れないで あのときめき
一人じゃない もう一度空へ
空へ…

その胸の中までも くもらぬようにRight Away
おいかけるのさMy Friend
トランク一つだけで浪漫飛行へIn The Sky
飛びまわれ このMy Heart

時が流れて誰もが行き過ぎても
You''re Just A Friend! この胸に
トランク一つだけで浪漫飛行へIn The Sky
飛びまわれ このMy Heart

Wow wow wow wow wow wow wow wow wow
Wow wow wow wow wow wow wow wow wow', 'Tema: Sınırsız İyimserlik ve Küresel Hareketlilik
Ekonomik Durum: Balon ekonomisinin en saf halidir. JAL (Japon Havayolları) reklam müziği olması tesadüf değildir. Japon halkı o dönemde o kadar zengindir ki, "sadece bir bavulla" dünyanın herhangi bir yerine gitmek (yurt dışı tatil çılgınlığı) sıradan bir hayal haline gelmiştir.
Sosyal Durum: "Kaçmak herkesin yapabileceği bir şeydir" sözü, aslında o dönemdeki yoğun iş stresinden kaçma isteğini ama bunu "umut" ve "hayal" (My Dream) ile ambalajlamayı anlatır.
Kültürel Vizyon: Şarkıdaki İngilizce terimler ve "gökyüzünde uçma" metaforu, Japonya''nın artık içine kapalı bir ada ülkesi değil, küresel bir oyuncu olduğu özgüvenini yansıtır.'),
('今すぐKiss Me', 'LINDBERG', 1990, 3, 3, 'TV Dizileri (Dorama) - "Trendy Drama" Dönemi', 'Sekai de Ichiban Kimi ga Suki! dizisinin tema müziği.', 'https://i.scdn.co/image/ab67616d0000b273cb1bf46c88fec3a19f6fa14e', 'https://www.youtube.com/watch?v=WfTkaKqQbGA', '歩道橋の上から
見かけた革ジャンに
息切らし駆け寄った
人ごみの中
ドキドキすること やめられない
スピン気味のセリフに
ブレーキは No Thank You
身に付けた変化球も
きょうはBye Bye
ドキドキすること やめられない Oh Yeah
今すぐ Kiss Me Wow wow
Go Away I Miss You
大好きだから 笑ってよ
今すぐ Kiss Me Wow wow
Go Away I Miss You
まっすぐに I love you so
雲行きは気にしない
忘れ物もない
切符だけ手に入れた
バラ色の地図
ドキドキすること やめられない Oh Yeah
今すぐ Kiss Me Wow wow
Go Away I Miss You
大好きだよと 笑ってね
今すぐ Kiss Me Wow wow
Go Away I Miss You
まっすぐに I love You So
ドキドキすること やめられない Oh Yeah
今すぐ Kiss Me Wow wow
Go Away I Miss You
大好きだよと 笑ってね
今すぐ Kiss Me Wow wow
Go Away I Miss You
まっすぐに I love You So
今すぐ Kiss Me Wow wow
Go Away I Miss You
大好きだよと 笑ってね
今すぐ Kiss Me Wow wow
Go Away I Miss You
まっすぐに I love You So', 'Tema: "Shinjinrui" (Yeni Nesil) ve Kadın Özgürlüğü
Sosyal Durum: Bu şarkı, 1990''lardaki "Girls'' Rock" patlamasının öncüsüdür. Kadınların duygularını ve arzularını (Hemen öp beni!) bu kadar doğrudan ve agresif bir enerjiyle dile getirmesi, geleneksel "çekingen Japon kadını" imajının yıkılışını gösterir.
Kentsel Yaşam: Üst geçitler, deri ceketler, kalabalık caddeler ve tren biletleri... Şarkı, gençlerin şehirdeki hareketliliğini ve aşkın artık aile onayıyla değil, sokak ortasında "impulsif" (anlık) yaşandığını kanıtlar.
Ekonomik Psikoloji: "Hava durumunu takma, unutulan bir şey yok, sadece biletini al" tavrı, geleceğe dair ekonomik hiçbir kaygısı olmayan, "an"ı yaşayan bir gençliğin manifestosudur.'),
('さよなら人類', 'たま', 1990, 4, 4, NULL, NULL, 'https://m.media-amazon.com/images/I/81PSdXeVF5L._UF1000,1000_QL80_.jpg', 'https://www.youtube.com/watch?v=1LLsV-myhmQ', '二酸化炭素をはきだして あの子が呼吸をしているよ
どん天もようの空の下 つぼみのままでゆれながら
野良犬は僕の骨くわえ 野性の力をためしてる
路地裏に月がおっこちて 犬の目玉は四角だよ
今日人類がはじめて 木星についたよ
ピテカントロプスになる日も 近づいたんだよ
アラビアの笛の音ひびく 街のはずれの夢のあと
つばさをなくしたペガサスが
夜空にはしごをかけている
武器をかついだ兵隊さん 南にゆこうとしてるけど
サーベルの音はチャラチャラと 街の空気を汚してる
今日人類がはじめて 木星についたよ
ピテカントロプスになる日も 近づいたんだよ
歌をわすれた カナリア
牛をわすれた 牛小屋
こわれた磁石を ひろい集める博士は まるはげさ
あのこは花火をうちあげて この日がきたのを祝ってる
冬の花火は強すぎて 僕らの身体はくだけちる
ブーゲンビリアの木の下で 僕はあのこを探すけど
月の光にじゃまされて あのこのカケラはみつからない
今日人類がはじめて 木星についたよ (ついたー!)
ピテカントロプスになる日も 近づいたんだよ
今日人類がはじめて 木星についたよ (あっ ついたー!)
ピテカントロプスになる日も 近づいたんだよ
さるにはなりたくない さるにはなりたくない
こわれた磁石を 砂浜でひろっているだけさ
今日人類がはじめて 木星についたよ
ピテカントロプスになる日も 近づいたんだよ
さるに なるよ さるに なるよ', 'Tema: Balonun Arkasındaki Varoluşsal Korku
Toplumsal Eleştiri: Bu listedeki en karanlık ve sürreal şarkıdır. Japonya teknolojik olarak Jüpiter''e ulaşırken (ekonomik zirve), insanların ruhsal olarak "maymuna" (ilkel benliğe) dönüştüğünü savunur.
Kültürel Kriz: "Silah taşıyan askerler havayı kirletiyor" ve "bozuk pusulaları toplayan profesör" imgeleri, ekonomik başarının getirdiği ahlaki ve çevresel çürümeye bir eleştiridir.
Psikolojik Durum: "Saru ni naru yo" (Maymun olacağım) nakaratı, modernleşmenin getirdiği ağır yükten kurtulup hayvani bir sadeliğe dönme arzusunu, yani modern Japon toplumunun gizli depresyonunu ve yabancılaşmasını temsil eder.'),
('OH YEAH!', 'プリンセス プリンセス', 1990, 5, 5, 'Reklamlar (CM) - Satış Rekorları Kıranlar', 'Sony Kaset bantları reklamı.', 'https://lastfm.freetls.fastly.net/i/u/500x500/4feb083678722163e2e17fe13d916bd0.jpg', 'https://www.youtube.com/watch?v=I5NWLzywH4Y', '眠れない夜が続き
ウロウロとオリの中
もつれた髪に つきまとう
ハウリングも 止まらない
しくじるはずはない
ずっと やってこれたじゃない
退屈な ジョークを抜け出す
出口はひとつだけ

あのバスに乗り
どこか遠くへ
朝もやの向こう 街が見えた
さあはじまるよ


(OH YEAH!)
抱きしめたい
あなたの住む ブリキの城
(OH YEAH!)
火をつけたい 会いに来たわ
Are you ready tonight?
(OH YEAH!)
抱きしめたい
あなたの声 もっと聞かせて
(OH YEAH!)
泳ぎたいの ライトの海

Wow wow let me go

0ではじまる電話は
ホテルじゃ スロットマシーン
おやすみのキスか 大ゲンカ
どちらかは運任せ
昨日の涙は
朝には 誰も気づかない
出番を待つ コスチュームが
勝手に踊りだす

胸が高なり ちょっと震えてる
指輪外して ベルが鳴れば', 'Tema: Şehir Işıkları ve Gece Hayatı Kültürü
Ekonomik/Kültürel Durum: Otellerde slot makineleri, "0" ile başlayan telefon kodları ve bitmek bilmeyen ışık denizi... Bu şarkı, 1990 Japonya''sının bitmek bilmeyen gece hayatını (Nightlife) ve eğlence sektörünün büyüklüğünü anlatır.
Sosyal Rol: Princess Princess, tamamı kadınlardan oluşan ilk süper grup olarak, kadınların eğlence dünyasında da "sahne sahibi" olduğunu ilan eder. "Yüzüğü çıkarıp zilin çalmasını beklemek", toplumsal kurallardan (evlilik, iş) gece boyunca sıyrılıp özgürleşmeyi ifade eder.
Toplumsal Enerji: "Dünkü gözyaşlarını sabah kimse fark etmeyecek" dizesi, Balon döneminin "sürekli performans" ve "kusursuz görünme" zorunluluğuna bir göndermedir; acılar parıltılı kostümlerin altında saklanır.'),
('ラブ・ストーリーは突然に', '小田和正', 1991, 1, 6, 'TV Dizileri (Dorama) - "Trendy Drama" Dönemi', 'Japon dizi tarihinin en büyük hiti olan Tokyo Love Story''nin müziği.', 'https://encount.press/wp-content/uploads/2021/02/fecfbf6cfbd4c2c102f9faa19cd20b41.jpg', 'https://www.youtube.com/watch?v=YqJl-jsDSVs', '(OH YEAH!)
抱きしめたい
あなたの住む ブリキの城
(OH YEAH!)
火をつけたい 会いに来たわ
Are you ready tonight?
(OH YEAH!)
抱きしめたい
あなたの声 もっと聞かせて
(OH YEAH!)
泳ぎたいのライトの海
Wow wow let me go


(OH YEAH!)
抱きしめたい
この夜に 抱かれていたい
(OH YEAH!)
火をつけたい
燃え尽きたい
Hey let me go

(OH YEAH!)
抱きしめたい
この夜に 抱かれていたい
(OH YEAH!)
火をつけたい
この夜に 燃えつきたい
(OH YEAH!)
抱きしめたい
あなたの住む ブリキの城
(OH YEAH!)
火をつけたい 会いに来たわ

Are you ready tonight?', 'Tema: Metropolde Tesadüf, Kader ve Bireysel Aşk
Sosyal Durum: Bu şarkı, "Trendy Drama" döneminin sembolü olan Tokyo Love Story dizisinin müziğidir. 1991 Japonya''sında aşk artık ailevi bir mesele değil, büyükşehirde (Tokyo) anlık tesadüflerle ("O gün, o an, o yerde") başlayan bireysel bir deneyimdir.
Kentsel Yaşam: Şarkıdaki belirsizlik ve telaş ("Nereden başlasam bilemiyorum"), Balon ekonomisinin son demlerindeki hızlı şehir hayatını ve insanların bu hız içinde birbirini kaybetme/bulma korkusunu yansıtıyor.
Ekonomik Kültür: Gençlerin iş çıkışı şık kıyafetlerle buluştuğu, romantizmin restoranlarda veya modern caddelerde yaşandığı, tüketim odaklı ama duygusal derinlik arayan bir orta sınıf portresi çizer.'),
('SAY YES', 'CHAGE＆ASKA', 1991, 2, 7, 'TV Dizileri (Dorama) - "Trendy Drama" Dönemi', '101-kai Me no Propose dizisinin ikonik şarkısı.', 'https://m.media-amazon.com/images/I/71RqUYgkg4L._UF1000,1000_QL80_.jpg', 'https://www.youtube.com/watch?v=Q9qAyt0G-jM', '何から伝えればいいのか 分からないまま時は流れて
浮かんでは消えてゆく ありふれた言葉だけ
君があんまりすてきだから ただ素直に 好きと言えないで
多分もうすぐ 雨も止んで 二人のたそがれ
あの日 あの時 あの場所で 君に会えなかったら
僕らは いつまでも 見知らぬ二人のまま
誰かが甘く誘う言葉に もう心揺れたりしないで
切ない胸の痛み 出せぬ手紙 抱きしめて
君のすべてを隠さないで その瞳で僕を見つめて
今さら 他の誰かの胸に 帰らないで
あの日 あの時 あの場所で 君に会えなかったら
僕らは いつまでも 見知らぬ二人のまま
甘い嘘よりも本当のこと 君に聞かせたい
さよならは言わないで いつだってひとつだけ
君のすべてを隠さないで その瞳で僕を見つめて
今さら 他の誰かの胸に 帰らないで
あの日 あの時 あの場所で 君に会えなかったら
僕らは いつまでも 見知らぬ二人のまま
誰かが甘く誘う言葉に 心揺れたりしないで
君をつつんであげたい そのすべてを抱きしめて
あの日 あの時 あの場所で 君に会えなかったら
僕らは いつまでも 見知らぬ二人のまま', 'Tema: Materyalizme Karşı Samimiyet ve Kararlılık
Sosyal Durum: Balon döneminin sonuna doğru, toplumdaki yüzeyselliğe bir tepki olarak "samimiyet" arayışı yükselmiştir. "Cam vitrine dizilmemek" (Garasu keesu ni narabanai you ni) ifadesi, insanların nesneleşmesine ve statü odaklı ilişkilere karşı bir duruştur.
Kültürel Değerler: Şarkıdaki "biraz yalan veya şımarıklık aşkın baharatıdır" yaklaşımı, mükemmeliyetçi Japon toplumunda ilişkilerin daha insani ve kusurlu taraflarının kabul görmeye başladığını gösterir.
Psikolojik Durum: "Şüphe etmeden EVET de" çağrısı, ekonomik belirsizliklerin başladığı bir dönemde, kişisel ilişkilerde güvenli bir liman arayışını temsil eder.'),
('愛は勝つ', 'KAN', 1991, 3, 8, NULL, NULL, 'https://thumbnail.image.rakuten.co.jp/@0_mall/csc-online-store/cabinet/07056832/imgrc0097766422.jpg', 'https://www.youtube.com/watch?v=-eQcHcINM2M', '余計なものなど ないよね
すべてが君と僕との 愛の構えさ
少しくらいの 嘘やワガママも
まるで僕らを ためすような 恋のスパイス
向かい風に 肩を並べて
どこまでも歩ける 気がするよ
迷わずに SAY YES 迷わずに
愛には愛で 感じあおうよ
硝子ケースに 並ばないように
何度も言うよ 残さず言うよ
君があふれてる
言葉は心を 越えない
とても伝えたがるけど 心に勝てない
君に会いたくて 会いたくて
震える夜を くぐり抜けて
今があるのさ
星の数ほど 巡り会う人の中で
君に会えたことが 奇跡だね
迷わずに SAY YES 迷わずに
愛には愛で 感じあおうよ
硝子ケースに 並ばないように
何度も言うよ 残さず言うよ
君があふれてる
SAY YES...
迷わずに SAY YES 迷わずに
愛には愛で 感じあおうよ
硝子ケースに 並ばないように
何度も言うよ 残さず言うよ
君があふれてる
SAY YES...
愛には愛で 感じあおうよ
硝子ケースに 並ばないように
何度も言うよ 残さず言うよ
君があふれてる
SAY YES...', 'Tema: Ekonomik Doygunluk ve Mutlak İyimserlik
Ekonomik Durum: 1990 Japonya’sının "her şeyi başarabiliriz" diyen özgüveninin zirve noktasıdır. "En sonunda sevgi kazanır" (Kanarazu saigo ni ai wa katsu) mantığı, sadece aşk için değil, her türlü zorluğun (ekonomik veya sosyal) üstesinden gelinebileceğine dair genel toplumsal inancı yansıtır.
Toplumsal Psikoloji: Şarkı bir marş niteliğindedir; yorgun düşen ("Biraz yorulsan da") iş gücüne ve topluma moral verme amacı taşır. "Fren yapmama" vurgusu, durmaksızın büyüyen Japon ekonomisinin hızıyla paralellik gösterir.
Kültürel Motivasyon: Japonya''nın refah içinde olduğu bu dönemde, zorlukların sadece "inanarak" aşılabileceği yönündeki saf ve güçlü motivasyonel kültürün örneğidir.'),
('どんなときも。', '槇原敬之', 1991, 4, 9, 'Sinema Filmleri ve Varyete Programları', 'Shushoku Sensen Ijou nashi filminin müziği.', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRP8zuFoiGa3xcz3PQP0Pqw5LMCOKZZGCgfUg&s', 'https://www.youtube.com/watch?v=b88pxLpMZKk', '心配ないからね　君の想いが
誰かに届く　明日がきっとある
どんなに困難で　くじけそうでも
信じることさ　必ず最後に愛は勝つ
Carry on carry out
傷つけ傷ついて　愛する切なさに
すこし疲れても
もう一度夢見よう　愛されるよろこびを
知っているのなら
夜空に流星を　みつけるたびに
願いをたくし　ぼくらはやってきた
どんなに困難で　くじけそうでも
信じることさ　必ず最後に愛は勝つ
Carry on carry out
ぼくらの想いは　どこまでも続いてく
今あるしあわせに　ブレーキをかけないで
空を飛ぶ　街をゆく　雲を突きぬけて
誰よりたかやかに　誰よりあざやかに
信じることさ　必ず最後に愛は勝つ
信じることさ　必ず最後に愛は勝つ', 'Tema: Kurumsal Kimlikten Bireysel Kimliğe Geçiş
Sosyal Durum: "Eskisi güzeldi diyerek yaşamak üzücü" dizesi, Japonya''nın geçmişteki büyüme mucizesine takılıp kalmak yerine yeni bir kimlik arayışında olduğunu gösterir. "Sınıf köşesinde bırakılan hayaller", katı eğitim sisteminin ve şirket kültürünün (Salaryman) dışına çıkma isteğidir.
Bireysellik: "Sevdiğim şeye seviyorum diyebilmek" (Sukina mono wa suki), Japon toplumunun geleneksel "uyum sağlama" (tatemae) kuralına karşı, bireyin kendi özgünlüğünü (honne) koruma çabasını temsil eder.
Ekonomik Dönüşüm: Şarkı, maddi başarıdan ziyade "kendin olma" başarısının önem kazandığı, post-modern Japon gençliğinin manifestosudur.'),
('はじまりはいつも雨', 'ASKA', 1991, 5, 10, 'Reklamlar (CM) - Satış Rekorları Kıranlar', 'Panasonic (C-Line) reklamı.', 'https://s3-aop.plusmember.jp/prod/public/aska/contents/discography/201812281645_01049.jpg', 'https://www.youtube.com/watch?v=74IKR0WeKXY', '僕の背中は自分が思うより正直かい
誰かに聞かなきゃ不安になってしまうよ
旅立つ僕の為に誓ったあの夢さえ
古ぼけた教室のすみにおきざりのまま
あの泥だらけのくつや
何度も書き直した夢は
今もどこかで僕のことを
見守っているだろう
どんなときも どんなときも
僕が僕らしくあるために
「好きなものは好き!」と言えるきもち
抱きしめてたい
どんなときも どんなときも
迷い探し続ける日々が
答えになること 僕は知ってるから
もしも他の誰かを知らずに傷つけても
絶対ゆずれないものが 僕にはある
昔は良かったねと いつも口にしながら
生きて行くのは 本当はとても悲しいことさ
消えそうな勇気を今
もう一度ふるいたたせて
頑張る自分を恥じないで
もう一度やり直そう
どんなときも どんなときも
僕が僕らしくあるために
「好きなものは好き!」と言えるきもち
抱きしめてたい
どんなときも どんなときも
迷い探し続ける日々が
答えになること 僕は知ってるから
どんなときも どんなときも
僕が僕らしくあるために
「好きなものは好き!」と言えるきもち
抱きしめてたい
どんなときも どんなときも
迷い探し続ける日々が
答えになること 僕は知ってるから', 'Tema: Estetikleşen Yaşam Tarzı ve Sofistike Romantizm
Kültürel Durum: Japonya''nın zenginleşmesiyle birlikte "yaşam kalitesi" (Lifestyle) ve estetik ön plana çıkmıştır. Yağmurun bir engel değil, "sudan bir tünel" gibi estetik bir unsur olarak görülmesi, toplumun artık sadece hayatta kalma derdinde değil, anı güzelleştirme peşinde olduğunu gösterir.
Sosyal Mesafe: Şarkıdaki fısıltılar ve baş başa olma arzusu, kalabalık ve gürültülü metropol hayatı içinde bireylerin kendi özel alanlarını (Privacy) yaratma ve bu mahremiyeti kutsallaştırma eğilimini yansıtır.
Ekonomik Refahın Yansıması: "Seninle her yere gidebiliriz" vurgusu, ekonomik özgürlüğün getirdiği hareket kabiliyetini ve geleceğe dair duyulan, ancak daha sakin ve olgun olan güveni simgeler.'),
('君がいるだけで', '米米CLUB', 1992, 1, 11, 'TV Dizileri (Dorama) - "Trendy Drama" Dönemi', 'Sugao no Mama de dizisinin müziği.', 'https://i.ytimg.com/vi/4ApxLvrnouU/maxresdefault.jpg', 'https://www.youtube.com/watch?v=5Q8vU0GWGzM', '君に逢う日は不思議なくらい
雨が多くて
水のトンネルくぐるみたいで
幸せになる
君の名前は優しさくらい
よくあるけれど
呼べば素敵なとても素敵な
名前になる
今夜君のこと誘うから 空を見てた
はじまりはいつも雨 星をよけて
君の景色を語れるくらい
抱きしめ合って
愛の言葉は届かないくらい
囁き合って
今夜君のこと誘うから 空を見てた
はじまりはいつも雨 星をよけて
ふたりで歩けば どこへも行ける
ふたりでいられれば どこまでも
今夜君のこと誘うから 空を見てた
はじまりはいつも雨 星をよけて
今夜君のこと誘うから 空を見てた
はじまりはいつも雨 星をよけて
君に逢う日は不思議なくらい
雨が多くて
水のトンネルくぐるみたいで
幸せになる', 'Tema: Materyalizmden Maneviyata Dönüş ve Saf Güven
Ekonomik/Sosyal Geçiş: Balon ekonomisinin çöküşüyle birlikte, zenginliğin getirdiği "tuzaklar" (wana) ve karmaşadan yorulan bireyin, odağını dış dünyadan (para, statü) iç dünyaya ve sadık ilişkilere çevirmesini anlatır. "En önemli şeyin ne olduğunu fark ettim" dizesi, toplumsal değer yargılarının maddiyattan insani bağlara kaydığını gösterir.
Bireysel Psikoloji: "Dürüst olmayan bir dünya" (uso no nai sekai) vurgusu, dönemin yolsuzluklar ve ekonomik manipülasyonlarla anılan kaotik yapısına bir tepkidir. Birey, bu karmaşada ayakta kalabilmek için sığınacak bir "kalp" ve "dürüstlük" aramaktadır.
Kültürel İmaj: 1992''nin bu devasa hiti, Japonya''da "saf aşk" temasının toplumsal bir rehabilitasyon aracı olarak yükseldiği dönemi simgeler.'),
('悲しみは雪のように', '浜田省吾', 1992, 2, 12, 'TV Dizileri (Dorama) - "Trendy Drama" Dönemi', 'Ai to iu na no Moto ni dizisinin müziği.', 'https://m.media-amazon.com/images/I/41ACetZcOGS._UF1000,1000_QL80_.jpg', 'https://www.youtube.com/watch?v=Oy7fhdAWvpk', '例えば 君がいるだけで 心が強くなれること
何より大切なものを 気付かせてくれたね
ありがちな罠に どこまでも
追い込まれてゆくような 気がして
立ち止まるたびに いつも
君を求めていた 震えるほど
言葉はいつも 遠すぎて
ありふれたこの想いさえ 届かない
見つめるだけで 痛いほど
愛しさがあふれて 止まらない
たとえ僕らが 離ればなれになっても
君のことだけは 忘れたくない
あんなに激しく 誰かを愛したこと
二度とないだろう 心の奥で
例えば 君がいるだけで 心が強くなれること
何より大切なものを 気付かせてくれたね
あきらめるよりも 前を向き
歩き出そうと思える 強さを
君の瞳が 教えてくれた
嘘のない世界を 信じていたい
不器用なほど まっすぐに
生きてゆくことだけは 捨てたくない
見失うたびに 迷い
君を見つめていた 祈るように
もしもすべてを 失くしてしまったとしても
君の微笑みは 守り抜きたい
どんなに遠く 離れてしまっても
心はひとつさ 永遠に
例えば 君がいるだけで 心が強くなれること
何より大切なものを 気付かせてくれたね
たとえ僕らが 離ればなれになっても
君のことだけは 忘れたくない
あんなに激しく 誰かを愛したこと
二度とないだろう 心の奥で
例えば 君がいるだけで 心が強くなれること
何より大切なものを 気付かせてくれたね', 'Tema: Kolektif Yalnızlık ve Duygusal Şeffaflık
Toplumsal Durum: Meşhur Ai to iu na no Moto ni dizisinin müziği olan bu şarkı, Japonya''nın rekabetçi eğitim ve iş sisteminde ezilen genç yetişkinlerin gizli acılarını yansıtır. "Herkes ağlıyor ama gözyaşlarını göstermiyor" dizesi, Japon toplumundaki "honne" (gerçek duygular) ve "tatemae" (dışarıya gösterilen yüz) arasındaki derin uçurumu betimler.
Sosyal Eleştiri: "Herkes tek başına acı çekiyor" vurgusu, ekonomik başarının bireyleri birbirine yakınlaştırmadığını, aksine yabancılaştırdığını savunur.
Psikolojik Değişim: "Sevilmek istiyorsan yalnızlığı bilmelisin" ifadesi, dönemin bireycilik (individualism) anlayışının olgunlaşmaya başladığını ve insanın kendi içsel boşluğuyla yüzleşmesinin zorunlu hale geldiğini gösterir.'),
('BLOWIN''', 'B''z', 1992, 3, 13, NULL, NULL, 'https://i.ytimg.com/vi/MdAwBdiv4GY/maxresdefault.jpg', 'https://www.youtube.com/watch?v=4RelpKixgdw', '君の肩に悲しみが 雪のように降り積もる夜には
心の窓をそっと開いて 僕を呼んでおくれ
誰もが 泣いてる 涙なんて見せないけど
誰もが 苦しんでる ひとりきりでは
君の肩に悲しみが 雪のように降り積もる夜には
心の窓をそっと開いて 僕を呼んでおくれ
愛されたいと願うなら 孤独を知らなきゃいけない
愛したいと願うなら 勇気を出して
君の肩に悲しみが 雪のように降り積もる夜には
心の窓をそっと開いて 僕を呼んでおくれ
誰もが 泣いてる 涙なんて見せないけど
誰もが 苦しんでる ひとりきりでは
君の肩に悲しみが 雪のように降り積もる夜には
心の窓をそっと開いて 僕を呼んでおくれ
君の肩に悲しみが 雪のように降り積もる夜には
心の窓をそっと開いて 僕を呼んでおくれ', 'Tema: Hız, Değişim ve Bireysel Kimliğin Korunması
Kentsel Dinamizm: Şarkıdaki "rüzgarı geçmek", "şehirden süzülmek" ve "ışığı yakalamak" gibi tabirler, 90''lar başı Japonya''sının hala devam eden teknolojik ve kentsel hızını temsil eder.
Ekonomik Gerçekçilik: "Tatlı balı yalar gibi zamanın tadını çıkarmak isterdim ama öyle olmuyor; herkes bir şeyler sırtlanmış" sözü, 80''lerin kaygısız "eğlence" döneminin bittiğini ve artık herkesin ekonomik/sosyal sorumlulukların (burden) altında olduğunu itiraf eder.
Kültürel Kimlik: "Seni kaybetsem bile kendim olarak kalmalıyım" dizesi, geleneksel grup aidiyetinden kopan ve kendi ayakları üzerinde durmaya çalışan "yeni birey" tipolojisini güçlendirir.'),
('それが大事', '大事MANブラザーズバンド', 1992, 4, 14, NULL, NULL, 'https://m.media-amazon.com/images/I/81uFtuS9+EL._UF894,1000_QL80_.jpg', 'https://www.youtube.com/watch?v=i-4in14x5y0', '「さよなら」といわれるよりも
「忘れて」と言われるほうが
切ないね 本当は まだ少し
君の面影 探してる
街をすりぬけて 風を追いこして
何かをつかみたい 胸を焦がして
BLOWIN'' BLOWIN'' IN THE WIND
揺れる想いのまま
走り出そう 明日へと
BLOWIN'' BLOWIN'' IN THE WIND
君を失くしたって
僕は僕でいなきゃ いけない
甘い蜜をなめるように
過ぎゆく時を 楽しめれば
いいけれど そうはいかないね
誰もが何かを 背負ってる
波にのまれて 雲を突き抜けて
光をつかみたい 腕をのばして
BLOWIN'' BLOWIN'' IN THE WIND
揺れる想いのまま
走り出そう 明日へと
BLOWIN'' BLOWIN'' IN THE WIND
君を失くしたって
僕は僕でいなきゃ いけない
WOW WOW WOW...
BLOWIN'' BLOWIN'' IN THE WIND
揺れる想いのまま
走り出そう 明日へと
BLOWIN'' BLOWIN'' IN THE WIND
君を失くしたって
僕は僕でいなきゃ いけない
BLOWIN'' BLOWIN'' IN THE WIND
風に吹かれながら
僕らはどこへ行くんだろう
BLOWIN'' BLOWIN'' IN THE WIND
明日へ続く道
ただひたすら 走り抜けるだけ', 'Tema: Dayanıklılık (Stoacılık) ve Geleneksel Değerlere Dönüş
Kentsel Dönüşüm Eleştirisi: "Her bina dikildiğinde bir şehir (mahalle) yok oluyor" dizesi, Balon dönemindeki aşırı inşaat çıgınlığının ve kentsel rantın, eski mahalle kültürünü ve samimiyetini yok etmesine doğrudan bir eleştiridir.
Ekonomik Krizin Manifestosu: "Yenilmemek, vazgeçmemek, kaçmamak" (Makenai, nagedasanai, nigenai) mottosu, Japonya''nın girdiği uzun ekonomik durgunluk (Kayıp On Yıl) döneminde halk için bir hayatta kalma rehberine dönüşmüştür.
Maddi Değerlerin Sorgulanması: "Pahalı bir kazak vermektense, kalpten söylenmiş bir söz daha değerlidir" vurgusu, lüks tüketim çılgınlığının yerini "manevi samimiyete" bırakması gerektiğini savunur.'),
('涙のキッス', 'サザンオールスターズ', 1992, 5, 15, 'TV Dizileri (Dorama) - "Trendy Drama" Dönemi', 'Zutto Anata ga Suki datta dizisinin müziği.', 'https://i.scdn.co/image/ab67616d00001e023fbdbafd73f59238466524b1', 'https://www.youtube.com/watch?v=50zo1rk3hps', '負けない事 投げ出さない事 逃げ出さない事 信じ抜く事
ダメになりそうな時 それが一番大事
高価なニットをあげるより 下手な料理を作るより
思いを込めた言葉が 何より嬉しかった
ビルが建つたび 街が消えてゆく
それでも変わらないものが ここにはあるはずさ
負けない事 投げ出さない事 逃げ出さない事 信じ抜く事
ダメになりそうな時 それが一番大事
都会の空に 憧れを抱き
無理して笑う事よりも 素直になればいい
誰かの為に 生きてゆく事
その難しさを知る時 愛が生まれるのさ
負けない事 投げ出さない事 逃げ出さない事 信じ抜く事
ダメになりそうな時 それが一番大事
負けない事 投げ出さない事 逃げ出さない事 信じ抜く事
涙見せてもいいよ それが一番大事
負けない事 投げ出さない事 逃げ出さない事 信じ抜く事
ダメになりそうな時 それが一番大事
負けない事 投げ出さない事 逃げ出さない事 信じ抜く事
涙見せてもいいよ それが一番大事
負けない事 投げ出さない事 逃げ出さない事 信じ抜く事
ダメになりそうな時 それが一番大事
負けない事 投げ出さない事 逃げ出さない事 信じ抜く事
涙見せてもいいよ それが一番大事', 'Tema: Metropol Yalnızlığı ve Melankolik Nostalji
Sosyal Durum: Gece yarısı sokaklarda amaçsızca yürümek (rojiura) ve "kalpteki delik", modern metropol hayatının getirdiği duygusal boşluğu anlatır.
İletişimsizlik: "Hoşça kal bile diyememek" ve "kelimelere dökülemeyen vedalar", iletişimin hızlandığı ancak derinliğinin azaldığı bir dönemde bireylerin yaşadığı tıkanıklığı gösterir.
Kültürel Psikoloji: Yağmur ve rüzgar eşliğinde geçmişe tutunma çabası, Japon toplumunun 80''lerdeki "parıltılı ve umutlu" günlerin elinden kayıp gitmesine duyduğu melankolik özlemin bir metaforu olarak okunabilir. Birey, değişen dünyaya (modern binalar, değişen şehir) rağmen içindeki "eski aşkı" (eski değerleri) korumaya çalışmaktadır.'),
('YAH YAH YAH', 'CHAGE and ASKA', 1993, 1, 16, 'TV Dizileri (Dorama) - "Trendy Drama" Dönemi', 'Furikaereba Yatsu ga Iru dizisinin müziği.', 'https://i.ytimg.com/vi/nYGPOuKdusE/maxresdefault.jpg', 'https://www.youtube.com/watch?v=yfZIaTZJo0o', '今すぐ飛んで行きたいけれど
どこへ行けばいいのか解らない
ふられた後は寂しいものさ
今更惨めな男だね
誰より愛していたけれど
君はサヨナラも言わなかった
最後の夜を忘れたくない
今夜は冷たい雨が降る
涙のキッス もう一度
誰よりも愛してる
サヨナラは言葉にできない
それは無理な相談（はなし）さ
いつまでも僕の胸の奥で
君だけが生きてる
想い出は風の中で揺れて
二度と戻らない
独りで生きてるつもりだけど
どこか心に穴が空いている
夜更けの街を彷徨い歩き
行きつく場所は君の家
涙のキッス もう一度
誰よりも愛してる
サヨナラは言葉にできない
それは無理な相談（はなし）さ
いつまでも僕の胸の奥で
君だけが生きてる
想い出は風の中で揺れて
二度と戻らない
涙のキッス もう一度
誰よりも愛してる
サヨナラは言葉にできない
それは無理な相談（はなし）さ
いつまでも僕の胸の奥で
君だけが生きてる
想い出は風の中で揺れて
二度と戻らない', 'Tema: Katarsis, Meydan Okuma ve Post-Balon Öfkesi
Sosyal Durum: 1993 yılı, ekonomik balonun sönmesiyle toplumda biriken hayal kırıklığının dışa vurulduğu bir dönemdir. "YAH YAH YAH" nidası, Japon toplumunun o dönemdeki boğulmuşluk hissine karşı toplu bir haykırış ve katarsis (boşalım) sağlar.
Bireysel Direniş: "Kimseden yardım istemeden kendi yolunda gitmek" ve "başkaları gülse de inanılan yolda yürümek", şirket sadakatinin sarsıldığı ve bireyin kendi başının çaresine bakmak zorunda kaldığı yeni bir sosyal sözleşmeyi yansıtır.
Kültürel Tavır: Şarkıdaki "yumruklarını havaya kaldırma" enerjisi, Japonya''nın durgunluk dönemine girmesine rağmen hala sahip olduğu hayatta kalma enerjisini ve "asla pes etmeme" (ganbaru) kültürünün daha agresif bir formunu temsil eder.'),
('愛のままにわがままに 僕は君だけを傷つけない', 'B''z', 1993, 2, 17, NULL, NULL, 'https://m.media-amazon.com/images/I/519qPNN0heL._UF1000,1000_QL80_.jpg', 'https://www.youtube.com/watch?v=9EPLQXcoRU8', '誰にも知られたくない
百ある甘そうな話なら
一度は触れてみたいさ
勇気だ愛だと言葉を並べて
自分を飾る気はないけれど
今夜はすべてを投げ出して
走り続けてみたいのさ
YAH YAH YAH YAH YAH YAH YAH
YAH YAH YAH YAH YAH YAH YAH
傷つくことなど恐れずに
心を裸にすればいい
あきらめ切れない夢ならば
追いかけ続けていればいい
誰かが僕らを笑っても
信じる道を進むだけ
今夜はすべてを解き放ち
叫び続けてみたいのさ
YAH YAH YAH YAH YAH YAH YAH
YAH YAH YAH YAH YAH YAH YAH
生きる意味など探さずに
ただひたすらに前を向き
あふれる想いを抱きしめて
明日へと向かって行くのさ
YAH YAH YAH YAH YAH YAH YAH
YAH YAH YAH YAH YAH YAH YAH
必ず手に入れたいものは
誰にも知られたくない
今夜はすべてを投げ出して
走り続けてみたいのさ
YAH YAH YAH YAH YAH YAH YAH
YAH YAH YAH YAH YAH YAH YAH', 'Tema: Bireysel Ego ve Sadakat Paradoksu
Kültürel Dönüşüm: Şarkının adı ("Aşkın emrettiği gibi, bencilliğimle...") o dönemde yükselen aşırı bireyselliği (Selfishness) temsil eder. Balon sonrası dönemde, kolektif başarının yerini kişisel arzular ve "bencillik" ile "korumacılık" arasındaki denge almıştır.
Ekonomik Güvensizlik: "Dünya değişse bile benim duygularım değişmeyecek" vurgusu, dış dünyadaki ekonomik ve kurumsal yapıların çöktüğü bir ortamda, sığınılabilecek tek güvenli alanın "kişisel ilişkiler" olduğunu anlatır.
Sosyal Değişim: "Güneş yok olsa bile" gibi apokaliptik ifadeler, Japon halkının 90''ların başında hissettiği belirsizlik ve geleceğe dair duyulan gizli karamsarlığı romantik bir kılıfla sunar.'),
('ロード', 'THE 虎 舞竜', 1993, 3, 18, NULL, NULL, 'https://cdn.tower.jp/za/o/12/4988008092912.jpg', 'https://www.youtube.com/watch?v=kIdd_KVRI98', 'もう信じられないなんて
言わないで　たかが愛じゃないか
つないだ手なら離さない
降りしきる雨の中で
凍えそうな身体を抱きしめ
明日をただ待ってる
それだけでいい　それだけで
僕らは　生きていける
愛のままに　わがままに
僕は君だけを　傷つけない
太陽が　消えても
君だけを　守り続ける
信じあう　その心
それだけが　真実さ
いつまでも　離れない
愛のままに　わがままに
誰かが君を　笑っても
僕は味方で　い続ける
たとえ世界が　変わっても
僕の気持ちは　変わらない
あふれる想いを　抱きしめて
君と歩いて　行きたい
ただそれだけで　強くなれる
不思議な　力さ
愛のままに　わがままに
僕は君だけを　傷つけない
太陽が　消えても
君だけを　守り続ける
信じあう　その心
それだけが　真実さ
いつまでも　離れない
愛のままに　わがままに
Wow...
愛のままに　わがままに
僕は君だけを　傷つけない
太陽が　消えても
君だけを　守り続ける
愛のままに　わがままに
僕は君だけを　傷つけない
いつまでも　変わらない
愛のままに　わがままに', 'Tema: Kayıp, Nostalji ve "Sıradanlığın" Değer Kazanması
Toplumsal Psikoloji: Bu şarkı, Japonya''daki en büyük zihniyet değişimlerinden birini simgeler: "Sıradan şeylerin mutluluk olduğunu anlamak." Balon döneminin lüks ve şaşaalı hayatının ardından gelen çöküş, insanlara gündelik ve basit anların (bir sokakta yürümek gibi) aslında en büyük zenginlik olduğunu hatırlatmıştır.
Melankoli Kültürü: Şarkıdaki derin hüzün ve "bir daha asla dönülemeyecek o gece" teması, sadece kişisel bir kaybı değil, Japonya''nın o parıltılı, zengin ve kaygısız geçmişine duyduğu kolektif özlemi yansıtır.
Maddi Hayal Kırıklığı: "Alınan ama verilemeyen yüzük" motifi, maddi nesnelerin (tüketim kültürünün) artık sevgiyi veya mutluluğu kurtarmaya yetmediğinin sembolik bir göstergesidir.'),
('エロティカ・セブン', 'Southern All Stars', 1993, 4, 19, 'TV Dizileri (Dorama) - "Trendy Drama" Dönemi', 'Akuma no Kiss dizisinin müziği.', 'https://m.media-amazon.com/images/I/81yaQ6qx5aL.jpg', 'https://www.youtube.com/watch?v=S15qbnUbsXc', 'ちょうど一年前に　この道を通った夜
昨日の事のように　はっきりと想い出す
でももうそこには　戻れない
何でもないような事が　幸せだったと思う
何でもない夜の事　二度と戻れない夜
ちょうど一年前に　この道を通った夜
昨日の事のように　はっきりと想い出す
重いカバンを抱えて　君は震えていたね
そんな君の肩を　僕は抱きしめた
何でもないような事が　幸せだったと思う
何でもない夜の事　二度と戻れない夜
別れを告げたあの日の　雨に濡れた横顔
今でもこの胸に　深く刻まれている
君が欲しがっていた　指輪を見つけたけれど
もう渡す事さえ　出来なくなってしまった
何でもないような事が　幸せだったと思う
何でもない夜の事　二度と戻れない夜
ちょうど一年前に　この道を通った夜
昨日の事のように　はっきりと想い出す
何でもないような事が　幸せだったと思う
何でもない夜の事　二度と戻れない夜
二度と戻れない夜…', 'Tema: Cinsel Liberalleşme ve Tabuların Yıkılışı
Kültürel Liberalleşme: Southern All Stars''ın bu provokatif şarkısı, Japon popüler kültüründe cinselliğin ve arzunun çok daha açık, hatta sürreal bir dille konuşulmaya başlandığına işaret eder. "Erotika Seven" ismi ve sözlerdeki "vahşi" vurgular, Japon medyasındaki sansür sınırlarının esnemesini temsil eder.
Sosyal Ruh Hali: Şarkıdaki "çılgınlık" ve "kaos" teması, toplumsal düzenin (ekonomik ve sosyal) sarsıldığı bir dönemde, insanların mantıktan kaçıp içgüdüsel ve hedonistik bir dünyaya sığınma arzusunu yansıtır.
Bireysel Kimlik: "Ben benim" vurgusu ve "normal ile çılgınlık arasındaki cennet" tanımı, geleneksel Japon ahlak değerlerinin genç nesil tarafından sorgulandığını gösterir.'),
('裸足の女神', 'B''z', 1993, 5, 20, NULL, NULL, 'https://m.media-amazon.com/images/I/6119IbQLP+L._UF1000,1000_QL80_.jpg', 'https://www.youtube.com/watch?v=ocYaT6Mfk_o', '魚眼レンズで君を覗いて
熱い乳房を抱き寄せりゃ
自分勝手に空を飛ぶ
惚れたはれたの真ん中で
電気ショックを味わいながら
濡れた性ほど妖しげに
五臓六腑を駆けてゆく
恋人同士だから飲む
ロマンティックなあのジュース
涙を見せぬように生きていたいだけさ
抱きしめて私は私 喉がカラカラ
そんな愛こそすべて
女は女 夜もバラバラ
我はエロティカ・セブン
黒い悪魔がやって来て
ハード・コアな気持ちにさせる
一度キメたら止められぬ
中途半端な不良じゃない
もう一度だけ二人して
殺し文句のフル・コース
奥歯も凍るようなキスをしたいだけさ
誰よりも私は私 生命からがら
愛の嵐の中で
女は女 化身てギラギラ
君もエロティカ・セブン
恋人同士鬩ぎ合う
期待通りのデキ・レース
いつかは燃えるような恋をしたいだけさ
魅せられて地獄の果ては 恋路の都
堕ちたアダムとイブか
刃を剥いた 夏の淫獣
真面と狂気のヘブン
抱きしめて私は私 喉がカラカラ
そんな愛こそ 好きさモンスター
女は女 夜もバラバラ
我はエロティカ・セブン', 'Tema: Yaralı Bir Toplumda İyileşme ve Dayanıklılık
Sosyal Hayal Kırıklığı: "Şehir ihanetlerle dolu" dizesi, iflasların, banka krizlerinin ve biten kariyerlerin olduğu 1993 Japonya''sına doğrudan bir atıftır. Toplumun kurumlara olan güveni sarsılmıştır.
Psikolojik Direnç: "Yaralarını saklamana gerek yok" ve "acı çeken bakışların artık solmayacak" sözleri, Japonya''nın o dönemdeki "iyileşme" (healing) sürecini anlatır. Artık mükemmel görünmek zorunda olmayan, kusurlarını ve acılarını kabul eden yeni bir insan tipi ortaya çıkmaktadır.
Gelecek Algısı: "Kendi hataların olmayan şeyler de vardır" diyerek bireyi suçluluk duygusundan kurtarmaya çalışması, ekonomik krizin altında ezilen "Salaryman" kuşağına ve gençlere yönelik bir moral desteği niteliğindedir.'),
('innocent world', 'Mr.Children', 1994, 1, 21, 'Reklamlar (CM) - Satış Rekorları Kıranlar', 'Coca-Cola reklamı.', 'https://i.scdn.co/image/ab67616d0000b2730d3784c86d945f9573a09803', 'https://www.youtube.com/watch?v=rfVhsgCqG0I', 'どれだけ泣けば朝が包んでくれる
鏡の中の 濡れた唇を噛む
街中が裏切りにあふれてると
スネるだけのヤツもいるけど
君はかなり重い恋のダメージも
腹におさめ明日を見つめてる
OH MY 裸足の女神よ キズをかくさないでいいよ
痛みを知るまなざしは 深く澄んで
もう萎れることはない
鏡の自分を許してあげなよ
誰のせいでもないこともあるさ
いつのまにかまた ひとつ賢くなって
遠い空に憧れてる
OH MY 裸足の女神よ キズをかくさないでいいよ
痛みを知るまなざしは 深く澄んで
もう萎れることはない
OH MY 裸足の女神よ キズをかくさないでいいよ
風に消されることのない
歓びさがそう DON''T YOU CRY.
MY 裸足の女神よ ひとりで泣かないでもいいよ
心から他人にほほえむ
君の肩をひき寄せたいよ
OH MY 裸足の女神よ キズをかくさないでいいよ
痛みを知るまなざしは 深く澄んで
もう萎れることはない
OH MY 裸足の女神よ キズをかくさないでいいよ
風に消されることのない
歓びさがそう DON''T YOU CRY.
MY 裸足の女神よ ひとりで泣かないでもいいよ
心から他人にほほえむ
君の肩をひき寄せたいよ', 'Tema: Kimlik Arayışı, Kaybolan Masumiyet ve Belirsizlik
Toplumsal Psikoloji: 1994 yılı, Japonya’nın ekonomik mucizesinin tamamen sona erdiğinin kabullenildiği ve "Kayıp On Yıl"ın hissedildiği bir yıldı. Şarkıdaki "Pencereye yansıyan acınası adam" imgesi, yüksek beklentilerle büyüyen ancak durgunlukla yüzleşen Japon erkeğinin (Salaryman) yaşadığı özgüven kaybını ve içsel boşluğu temsil eder.
Bireysellik: "Ben benim gibi kalarak yürümeye devam edeceğim" vurgusu, kolektif şirket kimliğinden kopup kendi bireysel yolunu bulmaya çalışan gençliğin arayışıdır.
Kültürel Değişim: Şehrin sürekli değişmesi ama insanın içindeki "masum dünyayı" (innocent world) koruma isteği, modernleşmenin getirdiği yüzeyselliğe ve kirlenmişliğe karşı manevi bir sığınak arayışını yansıtır.'),
('ロマンスの神様', '広瀬香美', 1994, 2, 22, 'Reklamlar (CM) - Satış Rekorları Kıranlar', 'Alpen (kayak malzemeleri) reklamlarının "Kış Kraliçesi" marşı.', 'https://i.ytimg.com/vi/T8yZWCg85Cs/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDUfDX3c-fiNuO21DirKeLQfm0SKA', 'https://www.youtube.com/watch?v=T8yZWCg85Cs', '黄昏の街を背に 抱き合えたあの頃が胸をかすめる
軽はずみな言葉が 時に人を傷つけた
そして君は居ない
窓に映る 哀れな男が
じっと僕を見ている
どうせなら どしゃ降りの雨に
すべてを流してしまえばいい
Ah 僕は僕のままで ゆらゆら揺れながら
歩き続けてゆこう どこまでも続く道を
いつの日も この胸に流れてるメロディー
軽やかに 緩やかに 蒼く光る
innocent world
ある時は僕の事で 知らず知らずのうちに
誰かを怒らせる
徳のない独り言をつぶやいては
逃げ道を探してる
「窓に映る 男の素顔は
どんな色をしていますか?」
鏡に向かって 問いかけてみた
本当の自分が 誰なのかを
Ah 僕は僕のままで ゆらゆら揺れながら
歩き続けてゆこう どこまでも続く道を
いつの日も この胸に流れてるメロディー
切なさに 揺れながら 輝いてる
innocent world
変わり続ける 街のどこかで
君の面影を 追いかけてる
いつかまた どこかで会えたなら
笑顔を見せてくれないか
Ah 僕は僕のままで ゆらゆら揺れながら
歩き続けてゆこう どこまでも続く道を
いつの日も この胸に流れてるメロディー
軽やかに 緩やかに 蒼く光る
innocent world
Ah 僕は僕のままで ゆらゆら揺れながら
歩き続けてゆこう どこまでも続く道を
いつの日も この胸に流れてるメロディー
切なさに 揺れながら 輝いてる
innocent world', 'Tema: Pragmatizm, Materyalist Aşk ve "Dürüst" Kadın
Ekonomik Gerçekçilik: "Dünyayı sevgi ve cesaretin kurtarması yalan, hayatta kalmak için para lazım" dizesi, Balon sonrası Japonya’nın romantizmden kopup ne kadar materyalist ve pragmatik bir hale geldiğini ironik bir şekilde itiraf eder.
Sosyal Koşullar: Şarkıdaki "Haftada iki gün izinli konforlu bir hayat" hayali, o dönemde hala ağır çalışma şartları altında olan Japonların yaşam kalitesine duyduğu özlemi gösterir.
Eş Seçimi: Partner seçiminde karakterden önce "şartların" (gelir, sosyal statü, tip) ön plana çıkması, 90’lar Japonya''sındaki "Gokon" (toplu randevu) kültürünün ve rekabetçi evlilik piyasasının (Konkatsu''nun öncüsü) bir yansımasıdır.'),
('恋しさと せつなさと 心強さと', '篠原涼子 with t.komuro', 1994, 3, 23, 'Anime ve Çocuk Programları', 'Street Fighter II: The Animated Movie filminin ana müziği.', 'https://www.110107.com/files/6/freepage/ryoko2024/img/MHKL81_JK.jpg', 'https://www.youtube.com/watch?v=oBE4lGvGUVg', '勇気と愛が世界を救う　なんて絶対嘘だね
清く正しく美しく　なんてなれるわけない
今の時代を生き抜くためには　やっぱりお金
愛だって必要だけど　それだけじゃお腹は空くの
週休二日の快適な生活　夢見てる
性格良ければすべてよし　なんて思えない
顔が良ければすべてよし　なんて言いたくない
だけどやっぱり最後は　条件で選んじゃうの
Boy Meets Girl　幸せの予感
きっと誰かを感じてる
Fall In Love　ロマンスの神様
この人でしょうか
ノリの良い音楽に乗せて　朝まで踊ろう
気が合えばそのまま　ドライブに連れてって
ちょっとくらいは背伸びして　大人を気取りたい
だけどやっぱり最後は　素顔の私を見て
Boy Meets Girl　幸せの予感
きっと誰かを感じてる
Fall In Love　ロマンスの神様
この人でしょうか
冬が来るたびに　誰かを好きになる
真っ白な雪が　すべてを包んでくれる
Boy Meets Girl　幸せの予感
きっと誰かを感じてる
Fall In Love　ロマンスの神様
この人でしょうか
Boy Meets Girl　幸せの予感
きっと誰かを感じてる
Fall In Love　ロマンスの神様
どうもありがとう
Boy Meets Girl　いつまでもずっと
二人で歩いて行きたい
Fall In Love　ロマンスの神様
願いを叶えて', 'Tema: Güçlü Kadın İmajı ve Duygusal Dayanıklılık
Sosyal Durum: 1994''te Japonya''da kadınlar iş hayatında ve toplumda daha iddialı bir konuma gelmeye başlamıştı. "Herkesden daha güçlü olmak istiyordum" sözü, bu yeni "ayakları üzerinde duran kadın" modelini temsil eder.
Teknolojik/Kültürel Estetik: Tetsuya Komuro’nun dijital ve hızlı müzik altyapısı, Japonya’nın teknolojik modernleşmesini ve 90’ların "Eurobeat/Dance" çılgınlığını yansıtır.
Duygusal Çelişki: Dışarıya karşı güçlü ve soğuk duran kadının, iç dünyasında yaşadığı "setsunasa" (hüzünlü özlem), toplumsal baskılar ile bireysel arzular arasındaki çatışmanın bir sembolüdür.'),
('Don''t Leave Me', 'B''z', 1994, 4, 24, NULL, NULL, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmlloKN3ugc1TJ2hBei7EtNNNY5W3tozId3g&s', 'https://www.youtube.com/watch?v=8vU_SZFi_2E', 'いつもあんなに 冷たくしてた
それなのに 何故 今夜は
こんなに 激しく抱きしめ
離さない あなたがいるの
強がっていた 私の心
本当は 寂しくて 震えていたの
あなたに 出会えたことで
少しずつ 変わってゆける
恋しさと せつなさと 心強さと
いつも感じている あなたへと向かって
あの日から 始まってた 運命のいたずらなら
きっと 乗り越えてゆけるさ 二人なら
誰よりも 強くいたいと
願っていたけれど
あなたの ぬくもりに
包まれていたい
恋しさと せつなさと 心強さと
いつも感じている あなたへと向かって
あの日から 始まってた 運命のいたずらなら
きっと 乗り越えてゆけるさ 二人なら
見つめ合う 瞳の中に
映る未来を 探しているの
二人でいれば どこまでも
歩いてゆける 気がするから
恋しさと せつなさと 心強さと
いつも感じている あなたへと向かって
あの日から 始まってた 運命のいたずらなら
きっと 乗り越えてゆけるさ 二人なら
恋しさと せつなさと 心強さと
いつも感じている あなたへと向かって
あの日から 始まってた 運命のいたずらなら
きっと 乗り越えてゆけるさ 二人なら', 'Tema: Balon Sonrası Pişmanlık ve Nihilizm
Ekonomik Yansıma: "Parayla çözülen aşk oyunu" (Game of Love) ve "arzuya göre yaşamak" ifadeleri, 80''lerin sonundaki aşırı tüketim ve etik değerlerin yitirildiği Balon dönemine yönelik bir özeleştiridir.
Karanlık Gerçekçilik: "Geri dönüşü olmayan hayatı şimdi ilk kez geriye bakarak görüyorum" dizesi, partinin bittiğini ve geride sadece "身を切り血を流す" (vücudu kesip kan akıtan) cinsten gerçek bir acının kaldığını anlatır.
Psikolojik Durum: Şarkıdaki sert ve karanlık hava, Japon toplumunun refah günlerinden sonra düştüğü "İyileşmesi zor yara" (Pain) hissini ve içine girilen depresif süreci simgeler.'),
('空と君のあいだに', '中島みゆき', 1994, 5, 25, 'TV Dizileri (Dorama) - "Trendy Drama" Dönemi', 'Meşhur Ienakiko (Evsiz Çocuk) dizisinin müziği.', 'https://assets.st-note.com/production/uploads/images/148691911/rectangle_large_type_2_0b9c007ee2a19a92d0616437841f79aa.jpeg?width=1280', 'https://www.youtube.com/watch?v=U2jEWTrExsg', '惜しくない 君を失っても本気で思った
いい気分で坂を転がり 欲にまかして
生きてゆくのは意外と簡単な GAME OF LOVE
コインひとつで片がつくなら
DON''T LEAVE ME だれもいない
僕を許してくれるのは 君以外に
IT''S TOO LATE 届くわけない
どんなに優しさあふれる 言葉も宙に消える
思い出はいつも 綺麗な花びらみたい
間抜けな心 もてあそびながら
悲しみに追い込むよ
DON''T LEAVE ME だれもいない
僕を許してくれるのは 君以外に
IT''S TOO LATE 信じられない
こんなに胸が痛いのに いつか忘れるなんて
似たよなこと 何度繰り返して
いったいどこに辿り着けるの tell me
DON''T LEAVE ME だれもいない
僕を許してくれるのは 君以外に
IT''S TOO LATE 後戻りのない人生を
今はじめて振り返る
DON''T LEAVE ME, BABY だれもいない
僕を包んでくれるのは 本当にいないよ
IT''S TOO LATE 君の代わりは
身を切り血を流しても 癒せないPAIN.', 'Tema: Sosyal Çöküş, Sadakat ve Marjinalleşme
Toplumsal Durum: Meşhur Ienakiko (Evsiz Çocuk) dizisinin müziği olan bu şarkı, ekonomik krizin vurduğu parçalanmış aileleri, ev içi şiddeti ve yoksulluğu temsil eder. "İnanılacak hiçbir şey kalmadıysa bana inan" dizesi, kurumsal ve sosyal yapıların çöktüğü bir ortamda sığınılan son kaleyi (bireysel sadakat) anlatır.
Ahlaki Dönüşüm: "Sen güleceksen ben kötü biri bile olurum" vurgusu, hayatta kalmanın o kadar zorlaştığı bir Japonya''yı tasvir eder ki, etik değerlerin (iyi/kötü) bile kişisel hayatta kalma ve koruma içgüdüsünün gerisinde kaldığını gösterir.
Kolektif Acı: Şehirdeki "soğuk yağmur" metaforu, toplumun genelinde hissedilen çaresizlik ve dışlanmışlık hissinin şiirsel bir dışavurumudur.'),
('LOVE LOVE LOVE', 'DREAMS COME TRUE', 1995, 1, 26, 'TV Dizileri (Dorama) - "Trendy Drama" Dönemi', 'Aishiteiru to Ittekure dizisinin müziği.', 'https://upload.wikimedia.org/wikipedia/en/0/0c/DreamsComeTrueLoveLoveLove.png', 'https://www.youtube.com/watch?v=kEPznDgVv8w', '君が涙のときには 僕は側にいたい
君が笑顔のときには 僕は遠くで見ていたい
冷たい雨に打たれて 震えているときには
僕の服を脱がせて 君に着せてあげたい
信じられるものなど 何もないと言うなら
僕を信じていればいい それだけでいい
空と君のあいだには 今日も冷たい雨が降る
君が笑ってくれるなら 僕は悪にでもなる
憎むべきものがあるなら それを憎み続ければいい
誰かが君を笑っても 僕は味方でい続ける
君を傷つけるものを 僕は許さないだろう
たとえこの身が砕けても 君を守り抜きたい
空と君のあいだには 今日も冷たい雨が降る
君が笑ってくれるなら 僕は悪にでもなる
空と君のあいだには 今日も冷たい雨が降る
君が笑ってくれるなら 僕は悪にでもなる
君が笑ってくれるなら 僕は悪にでもなる', 'Tema: Saf Duygulara Dönüş ve İletişim Zorluğu
Sosyal Durum: 1995 yılı Japonya için travmatik bir yıldı (Büyük Hanshin Depremi ve Aum Şinrikyo saldırısı). Bu şarkıdaki aşırı sadelik ve çocuksu "Lu Lu Lu" mırıltıları, toplumun karmaşadan kaçıp en saf, en temel duygulara sığınma ihtiyacını yansıtır.
Kültürel Değişim: Japon kültüründe "Seni seviyorum" (Ai shiteru) demek tarihsel olarak zordur. Şarkının bu kelimeyi defalarca tekrarlaması, duyguların artık dolaylı yollarla değil, doğrudan ve dürüstçe ifade edilmeye başlandığı yeni bir dönemi simgeler.
Psikolojik Durum: "Neden söyleyemiyorum?" sorusu, modernleşen ve bireyselleşen toplumda insanların fiziksel olarak yakın olsa da duygusal olarak birbirine ulaşmakta yaşadığı engelleri betimler.'),
('WOW WAR TONIGHT～時には起こせよムーヴメント', 'H Jungle With t', 1995, 2, 27, NULL, NULL, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAUUjqlPsrV50J5pJd4AEjLidvy3t-HqEFEw&s', 'https://www.youtube.com/watch?v=jKKr98nmves', 'ねぇ どうして すごくすごく好きなこと
ただ 伝えたいだけなのに ルルルルル
うまく言えないんだろう
ねぇ どうして 涙が出ちゃうんだろう
あんなに笑いあったのに ルルルルル
うまく言えないんだろう
呼んでも呼んでも 名前を呼んでも
届かない恋を 胸に抱きしめて
愛してる 愛してる 愛してる
ねぇ どうして すごくすごく好きなこと
ただ 伝えたいだけなのに ルルルルル
うまく言えないんだろう
呼んでも呼んでも 名前を呼んでも
届かない恋を 胸に抱きしめて
愛してる 愛してる 愛してる
ねぇ どうして すごくすごく好きなこと
ただ 伝えたいだけなのに ルルルルル
うまく言えないんだろう
うまく言えないんだろう
LOVE LOVE LOVE
LOVE LOVE LOVE', 'Tema: Salaryman (Maaşlı Çalışan) Melankolisi ve Dayanışma
Ekonomik/Sosyal Durum: Balon ekonomisi sonrası durgunluğa giren Japonya''da, her gün aynı tempoda çalışan "Salaryman" kuşağının yorgunluğunu temsil eder. "Yan yana oturup içmek" ve "bir anlığına durup beklemek", durmak bilmeyen kurumsal makinenin içinde nefes alma çabasıdır.
Toplumsal Psikoloji: Şarkıdaki "Hareket başlat" (Movement) çağrısı, dış dünyadaki durgunluğa karşı bireyin içsel dünyasında bir devrim yapma arzusudur. "Yarının rüzgarı yarın eser" ifadesi, geleceğin belirsizleştiği bir dönemde duyulan tevekkülü yansıtır.
Kültürel Etki: Bir komedyen tarafından seslendirilmesi, eğlence sektörünün toplumsal bir moral kaynağı ve "sıradan insanın sesi" haline geldiğini gösterir.'),
('HELLO', '福山雅治', 1995, 3, 28, 'TV Dizileri (Dorama) - "Trendy Drama" Dönemi', 'Saikou no Kataomoi dizisinin müziği.', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQD0c8sUtvR6EO401SqXhkrkLFIAWvF10t1Ug&s', 'https://www.youtube.com/watch?v=lcyo_uqYnQk', 'たまにはこうして肩を並べて飲んで
ほんの少しだけ立ち止まってみたいよ
純情な感情は空回り
いつも通りの朝が来る
流れる雲をみつめて
いつか話した夢を思い出したり
そんな夜も悪くない
時には起こせよムーヴメント
WOW WOW WAR TONIGHT
WOW WOW WAR TONIGHT
WOW WOW WAR TONIGHT
WOW WOW WAR TONIGHT
優しさに甘えすぎて
自分を忘れてしまいそうになる
そんな時は思い出そう
あの日の情熱を
誰にだってあるさ 悔しい思い
そんな時は 思い切り叫べばいい
明日のことは 明日の風が吹く
今はただ この時を信じて
WOW WOW WAR TONIGHT
WOW WOW WAR TONIGHT
WOW WOW WAR TONIGHT
WOW WOW WAR TONIGHT
たまにはこうして肩を並べて飲んで
ほんの少しだけ立ち止まってみたいよ
純情な感情は空回り
いつも通りの朝が来る
WOW WOW WAR TONIGHT
WOW WOW WAR TONIGHT
WOW WOW WAR TONIGHT
WOW WOW WAR TONIGHT
WOW WOW WAR TONIGHT
WOW WOW WAR TONIGHT
WOW WOW WAR TONIGHT
WOW WOW WAR TONIGHT', 'Tema: Teknolojiyle Şekillenen Romantizm ve Savunma Mekanizması
Sosyal Durum: "Gece 01:00''de telefonu kapattıktan sonra" vurgusu, 90''larda ev telefonları ve çağrı cihazlarının (pagers) romantik ilişkilerdeki merkezi rolünü gösterir. İletişimin hızlanmasıyla aşkın getirdiği heyecan ve anksiyete artmıştır.
Psikolojik Dönüşüm: "Bir daha kimseyi sevmeyeceğim diye karar vermiştim" dizesi, ekonomik ve sosyal istikrarsızlığın bireylerde yarattığı "duygusal kapanma" eğilimini anlatır. Kalbi koruma güdüsü ile bağlanma arzusu arasındaki çatışmayı yansıtır.
Bireysellik: Şarkı, 90''ların ortasında yükselen "havalı ama kırılgan" erkek imajının (Ikemen kültürünün öncüsü) bir temsilidir.'),
('Tomorrow never knows', 'Mr.Children', 1995, 4, 29, 'TV Dizileri (Dorama) - "Trendy Drama" Dönemi', 'Wakamono no Subete dizisinin müziği.', 'https://i.ytimg.com/vi/TlSX2jZ2qWw/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAAnl2zX1meBE7jcefv5AX88_vDAg', 'https://www.youtube.com/watch?v=Nxwt_s1lM04', 'そんなはずはないさ それはわかってる
25時 君の電話 切った後で
受話器を置く手が 少し震えてる
恋に落ちた 音が聞こえた
いつもなら 冗談で 笑いあえるのに
今夜は 違う自分が 心を乱してる
もう二度と 誰のことも 愛さないなんて
決めていたはずなのに 揺れ動くマインド
HELLO 夢を見てるのか
HELLO 恋してるのか
答えなど 出ないまま
夜が明けてゆく
逢いたくて 逢いたくて
震える唇
噛みしめた あの夜を
僕は忘れない
ふとした瞬間に 見せる微笑みが
胸の奥の 扉を そっと叩く
君のすべてを 知りたくなるほどに
臆病な自分が 顔を出してくる
HELLO 夢を見てるのか
HELLO 恋してるのか
答えなど 出ないまま
夜が明けてゆく
逢いたくて 逢いたくて
震える唇
噛みしめた あの夜を
僕は忘れない
恋しくて 切なくて
眠れない夜は
君のこと 想うほど
愛しさがつのる
HELLO 夢を見てるのか
HELLO 恋してるのか
答えなど 出ないまま
夜が明けてゆく
逢いたくて 逢いたくて
震える唇
噛みしめた あの夜を
僕は忘れない
恋しくて 切なくて
眠れない夜は
君のこと 想うほど
愛しさがつのる
HELLO... HELLO...
恋に落ちてゆく', 'Tema: Belirlenmiş Yolların Sonu ve Varoluşsal Kaygı
Toplumsal Durum: "Belirlenmiş rotadan çıkmaktan korkmak" (Kitei no rosen), Japonya''nın geleneksel ömür boyu istihdam ve doğrusal kariyer yolunun artık güvenli olmadığını hissettirir. Toplum, saptığı bu yeni yolda yönünü kaybetmiştir.
Ekonomik Gerçekçilik: "Birisi için yaşasan da karşılığını alamazsın; sadece bugün için yaşamakla yetiniyorum" sözü, Japonya''nın fedakarlık üzerine kurulu kolektif yapısından bireysel hayatta kalma (survivalism) moduna geçişini net bir şekilde özetler.
Kültürel Nihilizm: Yarının bilinmezliği (Tomorrow never knows), 80''lerdeki "parlak gelecek" vizyonunun yerini alan belirsizlik ve iyileşmeyen yaralarla (Kizuato) yaşamayı öğrenme sürecidir.'),
('シーソーゲーム～勇敢な恋の歌～', 'Mr.Children', 1995, 5, 30, NULL, NULL, 'https://i.ytimg.com/vi/mOJIchNt3RY/maxresdefault.jpg', 'https://www.youtube.com/watch?v=mOJIchNt3RY', 'とどまる事を知らない時の中で
いくつもの移りゆく街並みを眺めていた
幼な過ぎて消えた帰らぬ夢の面影を
すれ違う人波に重ねては
無邪気に遊ぶ子供のように
自分を曝け出せればいいのに
規定の路線を外れることを恐れて
身動きも取れず立ち止まっていた
Oh oh... 果てしない闇の向こうに oh oh... 手を伸ばそう
癒える事ない傷跡も ほうっておけばいいさ
少しずつ形を変えて 明日へと繋がってゆく
そうさ 心のままに
勝利も敗北もないまま
孤独なレースを走り続けてる
人は誰しも皆 臆病なものさ
それでもまた一歩 踏み出そうとする
Oh oh... 誰かのために生きてみたって oh oh... 報われない
今を生きる事だけで 精一杯なんだ
少しずつ形を変えて 明日へと繋がってゆく
そうさ 心のままに
Oh oh... 果てしない闇の向こうに oh oh... 手を伸ばそう
癒える事ない傷跡も ほうっておけばいいさ
少しずつ形を変えて 明日へと繋がってゆく
そうさ 心のままに
Oh oh... 誰かのために生きてみたって oh oh... 報われない
今を生きる事だけで 精一杯なんだ
少しずつ形を変えて 明日へと繋がってゆく
そうさ 心のままに
Tomorrow never knows...
Tomorrow never knows...', 'Tema: Alaycılık (Cynicism) ve Gerçeklik Arasında Aşk
Sosyal Durum: "İdealleri atıp gerçekliğe teslim olmak akıllıca bir yaşam yoludur" dizesi, Balon sonrası gençliğin yaşadığı derin hayal kırıklığını ve alaycı (sinik) dünya görüşünü yansıtır.
Kültürel Dinamizm: Aşkın bir "Tahterevalli Oyunu" (Seesaw Game) olarak tanımlanması, ilişkilerin artık sadece duygusal değil, aynı zamanda güç dengeleri ve "hesaplamalar" (dasan) üzerinden yürüdüğü bir toplumu betimler.
Bireysel Direniş: Şarkı, tüm bu hesapçı ve yorgun dünyaya rağmen, "aptalca" bile olsa gerçek bir bağ kurma isteğinin (勇敢な恋 - Cesur aşk) birey için hala tek çıkış yolu olduğunu savunur.'),
('名もなき詩', 'Mr.Children', 1996, 1, 31, 'TV Dizileri (Dorama) - "Trendy Drama" Dönemi', 'Pure dizisinin müziği.', 'https://img.hmv.co.jp/image/jacket/400/07/7/8/516.jpg', 'https://www.youtube.com/watch?v=gj5Nu6feFTQ', '愛想尽かして 理想を捨てて 実状に身を委ねて あきらめるのが 賢い生き方と 自分をなだめてきた 不意に誰かに 心を奪われ すべてが輝き出す そんな魔法に かけられた僕は もう後戻りできない
恋なんて 勝ち負けじゃないけど シーソーゲーム 勇敢な恋の歌 君の笑顔が 僕のすべてさ 揺れ動くマインド 止まらない
恋の駆け引き 打算を越えて 真実の愛を探す 傷つくことも 恐れずに進もう 君を幸せにしたい 君のすべてを 独り占めしたい そんな願いが溢れる 今この瞬間 抱きしめ合えたら 世界は僕らのもの
恋なんて 勝ち負けじゃないけど シーソーゲーム 勇敢な恋の歌 君の笑顔が 僕のすべてさ 揺れ動くマインド 止まらない
Wow...
恋なんて 勝ち負けじゃないけど シーソーゲーム 勇敢な恋の歌 君の笑顔が 僕のすべてさ 揺れ動くマインド 止まらない
恋なんて 勝ち負けじゃないけど シーソーゲーム 勇敢な恋の歌 君の笑顔が 僕のすべてさ 揺れ動くマインド 止まらない
揺れ動くマインド 止まらない', 'Tema: Sahte Maskeler, Bireysel Kafesler ve Post-Modern Yalnızlık
Toplumsal Durum: 1996 yılı, Japonya’da "kendin olma" (jibun-rashisa) takıntısının bir "hapishaneye" dönüştüğü dönemi anlatır. Şarkıdaki "Kendi yarattığın ''kendinlik'' kafesi içinde çırpınmak" dizesi, bireyin toplumsal beklentiler ile özgürlük arayışı arasında sıkışıp kalmasını betimler.
Bireyselleşme ve Ego: "Herkesin sadece kendisini sevdiği bir çağ" vurgusu, kolektif toplum yapısının çözülüp yerini çıplak bir egoizme ve hayatta kalma güdüsüne bıraktığını gösterir. Artık başkalarını incitmenin "kalp ağrıtmadığı" bir dönemden bahsedilir; bu da toplumsal empatinin zayıfladığına bir atıftır.
Psikolojik Durum: "Aşk maskesi takıp yaklaşan kim?" sorusu, ekonomik ve sosyal güvensizliğin insanlar arasındaki samimiyete duyulan güveni nasıl zedelediğini yansıtır.'),
('DEPARTURES', 'globe', 1996, 2, 32, 'Reklamlar (CM) - Satış Rekorları Kıranlar', 'JR SKISKI (Tren yolu/Kayak) reklamlarının unutulmaz müziği.', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSceWr7z4PJtGqnGw-LSmZHgsitLt_7pB9Bhw&s', 'https://www.youtube.com/watch?v=kMs3JIXeJ0Q', 'ちょっとぐらいの汚れ物ならば 残さず全部食べてやる
Oh darlin 君は誰 真実を握りしめる
君が僕を疑ってるなら この喉を切ってくれてやる
Oh darlin 僕はノータリン 大切な物をいただくよ
独りきりの方が気楽でいいや そんな臆病な言い逃れは終わりにしよう
（Ah）
愛情という名の仮面をかぶって 近寄ってくるのは誰？
（Ah）
あるがままの心で生きられぬ弱さを
誰かのせいにして過ごしてる
知らぬ間に築いていた 自分らしさの檻の中で
もがいているなら
僕だってそうなんだ
どれほど分かり合える同志でも 孤独な夜はやってくる
Oh darlin このわだかまりを どこへ捨てればいいの？
自分にしかできないことが どこかにあると信じたくて
（Ah）
意味のない言葉を並べ立てては 答えを探してる
（Ah）
絶望 失望（Down） 何を待ってんだ？
オレ達の未来は ずっと続いてく
苛立ちを ぶつけたりして 傷ついたなら
そっと手を差し伸べよう
君だってそうなんだ
あるがままの心で生きられぬ弱さを
誰かのせいにして過ごしてる
知らぬ間に築いていた 自分らしさの檻の中で
もがいているなら
（Ah）
誰だってそうなんだ
僕だってそうなんだ
成り行きまかせの恋に落ち 時に誰かを傷つけたとしても
その度心いためるような 時代じゃない
誰もが自分を愛してる
なりふり構わず生きてゆく姿も 悪くはない
愛情という名の仮面をかぶって 過ごすよりずっといい
（Ah）
絶望 失望（Down） 何を待ってんだ？
オレ達の未来は ずっと続いてく
苛立ちを ぶつけたりして 傷ついたなら
そっと手を差し伸べよう
君だってそうなんだ
あるがままの心で生きられぬ弱さを
誰かのせいにして過ごしてる
知らぬ間に築いていた 自分らしさの檻の中で
もがいているなら
誰だってそうなんだ
僕だってそうなんだ
ちょっとぐらいの汚れ物ならば 残さず全部食べてやる
Oh darlin 僕はノータリン 大切な物をいただくよ', 'Tema: Dijital Soğukluk, Bekleyiş ve Kentsel Melankoli
Kültürel ve Teknolojik Durum: Tetsuya Komuro’nun (TK) "dijital sound"u, 90’ların teknolojik patlamasını temsil ederken, sözlerdeki derin yalnızlık bu hızlı gelişimin insani bedelini anlatır. "Sonsuz kar" imgesi, ekonomik durgunluğun getirdiği donukluk ve durağanlık hissini simgeler.
Sosyal İlişkiler: Şarkı boyunca süren "bekleme" hali, geleceğin belirsizleştiği bir Japonya’da bireylerin artık büyük hedefler peşinde koşmak yerine, sadece bir "mucizeye" veya "birine kavuşma" umuduna tutunmasını yansıtır.
Gelecek Algısı: "Yol üzerinde kaybolmak ama yine de ilerlemek", Kayıp On Yıl içindeki gençliğin yön duygusunu yitirmiş olsa da hayata devam etme çabasını gösterir.'),
('LA・LA・LA LOVE SONG', '久保田利伸 with NAOMI CAMPBELL', 1996, 3, 33, 'TV Dizileri (Dorama) - "Trendy Drama" Dönemi', 'Bir diğer efsane dizi olan Long Vacation''ın müziği.', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnXZJKC4zcXnE_NvL4mU-I4wHSXhZuMpKwww&s', 'https://www.youtube.com/watch?v=YZ6wH-MqZvM', 'どこまでも 限りなく 降りつもる雪と
あなたへの想い 少しずつ 重なってゆく
ずっと ずっと 見つめていたい
どこまでも 限りなく 降りつもる雪と
あなたへの想い 少しずつ 重なってゆく
ずっと ずっと 見つめていたい
愛が どんなものか 分からないけれど
信じることだけは 忘れたくない
いつか どこかで また逢える日が来る
そんな 予感だけを 抱きしめて
(I''m gonna be with you)
(I''m gonna be with you)
(It''s gonna be your night)
(I''m gonna be with you)
どこまでも 限りなく 降りつもる雪と
あなたへの想い 少しずつ 重なってゆく
ずっと ずっと 見つめていたい
どこまでも 限りなく 降りつもる雪と
あなたへの想い 少しずつ 重なってゆく
ずっと ずっと 見つめていたい
愛が どんなものか 分からないけれど
信じることだけは 忘れたくない
いつか どこかで また逢える日が来る
そんな 予感だけを 抱きしめて
明日へと続く この道の上で
迷うこともあるけれど 前を向いて
君と出会えた 奇跡を信じて
歩き続けてゆきたい どこまでも
どこまでも 限りなく 降りつもる雪と
あなたへの想い 少しずつ 重なってゆく
ずっと ずっと 見つめていたい
どこまでも 限りなく 降りつもる雪と
あなたへの想い 少しずつ 重なってゆく
ずっと ずっと 見つめていたい
愛が どんなものか 分からないけれど
信じることだけは 忘れたくない
いつか どこかで また逢える日が来る
そんな 予感だけを 抱きしめて
(I''m gonna be with you)
(I''m gonna be with you)
(I''m gonna be with you)
(I''m gonna be with you)', 'Tema: Küreselleşme, Şehirli Stil ve Geçici Kaçış
Küreselleşme: Japon bir sanatçının dünya çapında bir süpermodel (Naomi Campbell) ile işbirliği yapması, Japonya’nın ekonomik durgunluğa rağmen kültürel olarak dünyaya açılma ve Batı tarzı bir "cool" imaj yaratma arzusunu temsil eder.
Kentsel Yaşam Tarzı: Meşhur Long Vacation dizisinin müziği olarak, "Trendy Drama" kültürünün zirvesini yansıtır. Şık apartman daireleri, şehir köşeleri ve romantik bir "Merry-go-round" (atlıkarınca) metaforu, zorlu ekonomik gerçeklerden lüks ve stilize bir aşka sığınmayı anlatır.
Psikolojik Durum: "Dünya gülse de seni seveceğim" dizesi, dış dünyadaki (ekonomik/sosyal) kaosa karşı iki kişilik küçük bir dünya kurma idealini pekiştirir.'),
('チェリー', 'スピッツ', 1996, 4, 34, NULL, NULL, 'https://i.ytimg.com/vi/Eze6-eHmtJg/hqdefault.jpg?sqp=-oaymwEmCOADEOgC8quKqQMa8AEB-AH-BIAC4AOKAgwIABABGGUgZShlMA8=&rs=AOn4CLAX-4dAt5b7sBhR91rjWhG6vhQLcw', 'https://www.youtube.com/watch?v=Eze6-eHmtJg', 'まわれ まわれ メリーゴーランド
もう止まらないように
動き出した メロディ
LA･LA･LA･LA･LA LOVE SONG
わがままなままに 渇いていた
いつの間にか 夜が明けていた
窓の外は 風の街角
君の匂いが している
忘れかけた 夢の続きを
思い出させて くれたのは君さ
すべてを投げ捨てて 今すぐに
君を抱きしめたい
まわれ まわれ メリーゴーランド
もう止まらないように
動き出した メロディ
LA･LA･LA･LA･LA LOVE SONG
とめられない この想い
伝えたい 今すぐに
君だけの メロディ
LA･LA･LA･LA･LA LOVE SONG
独りきりで 泣いてた夜も
君がいれば 怖くないさ
Don''t stop, don''t stop the music
このまま ずっと踊りたい
ふと見つめた 君の瞳に
映る僕は 笑っていた
どんなに時が 過ぎていっても
君を離さない
まわれ まわれ メリーゴーランド
もう止まらないように
動き出した メロディ
LA･LA･LA･LA･LA LOVE SONG
とめられない この想い
伝えたい 今すぐに
君だけの メロディ
LA･LA･LA･LA･LA LOVE SONG
君だけに 届けたい
この胸の 鼓動を
世界中が 笑っても
僕は君を 愛してる
まわれ まわれ メリーゴーランド
もう止まらないように
動き出した メロディ
LA･LA･LA･LA･LA LOVE SONG
とめられない この想い
伝えたい 今すぐに
君だけの メロディ
LA･LA･LA･LA･LA LOVE SONG', 'Tema: Yeni Başlangıçlar ve "Kirli" Gerçekçilik
Toplumsal Değişim: "Kirli ellerle yazılan mektup" ve "el değmiş (eskimiş) kelimeler", 80’lerin o parıltılı, yapay ve steril mükemmeliyetçiliğinin reddidir. 90’ların ortasında daha doğal, kusurlu ama samimi bir estetik anlayışının (Alternative/Indie ruhu) yükselişini gösterir.
Bireysel Özgürlük: "Sonunda özgürleşmiş gibi hissetmek", toplumsal baskılardan ve "belirlenmiş yollardan" sapmanın getirdiği o korkutucu ama rahatlatıcı yalnızlığı anlatır.
Gelecek Kaygısı: "Hayal ettiğimden daha gürültülü bir gelecek beni bekliyor" dizesi, bilgi çağının ve teknolojik karmaşanın (internet ve cep telefonlarının yaygınlaşması) yarattığı belirsiz ve gürültülü atmosferi sezinletir.'),
('花－Memento-Mori－', 'Mr.Children', 1996, 5, 35, NULL, NULL, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5yrAg0lvTTb2UybRgGL4kXIYnKhQ0c1XdZQ&s', 'https://www.youtube.com/watch?v=mdo-oEZ5_24', '君を忘れない 曲がりくねった道を行く
産まれたての太陽と 夢を渡る黄色い砂
二度と戻れない くすぐり合って転げた日
きっと 想像した以上に 騒がしい未来が僕を待ってる
「愛してる」の響きだけで 強くなれる気がしたよ
ささやかな喜びを つぶれるほど抱きしめて
こぼれそうな思い 汚れた手で書き上げた
あの手紙はすぐにでも ゴミ箱に捨ててもいい
どうせ信じてもらえない 手垢のついた言葉でも
やっと 自由になれた気がして 独りきりの夜を飛び越えた
「愛してる」の響きだけで 強くなれる気がしたよ
いつか また この場所で 君とめぐり会いたい
どんなに歩いても 辿り着けない気がした
街の明かりに 背を向けて 走り続けてきた
「愛してる」の響きだけで 強くなれる気がしたよ
ささやかな喜びを つぶれるほど抱きしめて
「愛してる」の響きだけで 強くなれる気がしたよ
いつか また この場所で 君とめぐり会いたい
君を忘れない 曲がりくねった道を行く
きっと 想像した以上に 騒がしい未来が僕を待ってる', 'Tema: Varoluşsal Çaba ve Sosyal Statü Çatışması
Sosyal Durum: "Aynı yaştaki dostların aile kurması" dizesi, geleneksel yaşam rotalarının (evlilik, aile) hala bir baskı unsuru olduğunu ancak ekonomik krizle birlikte bu rotanın herkes için mümkün olmadığını veya "farklı yaşam tarzlarının" (jinseikan wa samazama) kabul edilmeye başlandığını gösterir.
Felsefi Derinlik: Pop bir şarkının adında "Memento Mori" (ölümü hatırla) kavramının kullanılması, refah toplumundan "hayatta kalma" (survival) toplumuna geçişin yarattığı varoluşsal krizi simgeler.
Ekonomik Mücadele: "Biraz risk alıp elde etmek istediğim aşk" vurgusu, artık hiçbir şeyin garanti olmadığı bir Japonya’da, mutluluk için bile bedel ödenmesi ve risk alınması gerektiği gerçeğini yansıtır. "Yenilmemek ve solmamak için" çabalamak, 1996 Japonya’sının kolektif mottosudur.'),
('CAN YOU CELEBRATE?', '安室奈美恵', 1997, 1, 36, 'TV Dizileri (Dorama) - "Trendy Drama" Dönemi', 'Virgin Road dizisinin müziği.', 'https://i.scdn.co/image/ab67616d0000b273c8e99855dff800ed6c2726b9', 'https://www.youtube.com/watch?v=W_M2QP5fL_I', 'ため息色した 通い慣れた道
人混みの中へ 吸い込まれてく
消えてった小さな夢を なんとなくね 数えて
同年代の友人達が 家族を築いてく
人生観は様々 そう誰もが知ってる
悲しみをまた優しさに変えながら 生きてく
負けないように 枯れないように 笑って咲く花になろう
ふと自分に 迷うときは 風を集めて空に放つよ今
恋愛観や感情論で 愛は語れない
この想いが消えぬように そっと祈るだけ
甘えぬように 寄り添うように 孤独を分け合うように
等身大の自分だって きっと愛せるから
最大限の夢描くよ たとえ無謀だと他人が笑ってもいいや
やがてすべてが散り行く運命であっても
わかってるんだよ 多少リスクを背負っても
手にしたい 愛・愛
負けないように 枯れないように 笑って咲く花になろう
ふと自分に 迷うときは 風を集めて空に放つよ
ラララララ ラララララ
心の中に永遠なる花を咲かそう 咲かそう', 'Tema: "Amura" Fenomeni ve Geleneksel Aile İdeali
Sosyal Durum: 1997 yılı, Namie Amuro’nun Japon genç kadınları üzerindeki mutlak hakimiyetinin ("Amura" akımı) zirvesidir. Bu şarkı, Japonya’da modern ve batılı tarzda düğünlerin (Wedding boom) marşı haline gelmiştir. Genç nesil, ekonomik belirsizliğin ortasında "evlilik ve sadakat" gibi geleneksel değerlerde bir güvenlik limanı aramaktadır.
Kültürel İkon: Amuro’nun kendi hayatındaki değişimler (evlilik ve hamilelik), hayranları için "bağımsız ama aile kurabilen kadın" modelini yaratmıştır. Şarkıdaki "uzun süre beklettiğim için üzgünüm" ifadesi, kariyer ve özel hayat arasındaki dengeyi bulma çabasını yansıtır.
Psikolojik Durum: "Sonsuza dek birbirimizi seveceğiz" vurgusu, sürekli değişen ve sarsılan Japon toplumunda kalıcı bir bağa duyulan derin özlemi simgeler.'),
('硝子の少年', 'KinKi Kids', 1997, 2, 37, NULL, NULL, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT52O-pMKpNkY5FJ_gjn6LWM0RTqoQJ8HXsmQ&s', 'https://www.youtube.com/watch?v=TYhWV4H83sU', 'Can you celebrate?
Can you kiss me tonight?
We will love each other forever
長い間 待たせてごめん
もっと 近くにきて
二人だけの 永遠を
誓い合いたいから
Can you celebrate?
Can you kiss me tonight?
We will love each other forever
Merrily, merrily, my love
Singing, singing, our song
どこまでも 続く道を
君と歩いて行きたい
迷うことも あるけれど
前を向いて 進もう
Can you celebrate?
Can you kiss me tonight?
We will love each other forever
二人で 見上げる空に
輝く 星のように
いつまでも 変わらない
愛を 抱きしめて
Can you celebrate?
Can you kiss me tonight?
We will love each other forever
Can you celebrate?
Can you kiss me tonight?
We will love each other forever
Merrily, merrily, my love
Singing, singing, our song
Can you celebrate?
Can you kiss me tonight?
We will love each other forever
La la la...
Can you celebrate?
Can you celebrate?', 'Tema: Post-Balon Gençliğinin Kırılganlığı ve Güvensizlik
Toplumsal Psikoloji: Şarkının ana metaforu olan "Cam Çocuk" (Garasu no shounen), 90’ların sonunda geleceğe dair kaygı taşıyan Japon gençliğinin sembolüdür; parlak ama her an kırılmaya hazır. "Dünya yalanlara boyanmış olsa da" dizesi, dönemin siyasi ve ekonomik skandallarıyla sarsılan toplumun kurumlara duyduğu güvensizliği yansıtır.
Nostalji ve Gerçeklik: 70''lerin estetiğini (Tatsuro Yamashita bestesi) 90''ların hüznüyle birleştiren bu şarkı, "hiçbir şeyin eskisi gibi saf olmadığını" hissettiren bir kuşağın sesidir.
Sembolizm: Parmaktaki yüzüğün bir "silah" olarak tanımlanması, ilişkilerin bile bir statü ve güç savaşına dönüştüğü materyalist dünyaya bir eleştiridir.'),
('ひだまりの詩', 'Le Couple', 1997, 3, 38, 'TV Dizileri (Dorama) - "Trendy Drama" Dönemi', 'Hitotsu Yane no Shita 2 (Aynı Çatı Altında) dizisinin müziği.', 'https://i.ytimg.com/vi/kdEb-16-nyo/sddefault.jpg', 'https://www.youtube.com/watch?v=kdEb-16-nyo', '雨が踊るバス・ストップ
君は誰かに抱かれ
立ちつくす僕のこと
見ないふりした
指に光る指輪
そんな武器を捨てて
裸の心で見つめ合えたら
どこまでも行ける
硝子の少年時代を
今も忘れないまま
輝きを求めて
僕らは生きてる
たとえ世界が
嘘に染まったとしても
君だけは信じていたい
永遠に
青い風に吹かれ
君はどこへ行くの
悲しみの数だけ
強くなれるはずさ
思い出はいつも
綺麗なままでいい
壊れそうな心
抱きしめていたい
硝子の少年時代を
今も忘れないまま
輝きを求めて
僕らは生きてる
たとえ世界が
嘘に染まったとしても
君だけは信じていたい
永遠に
雨が踊るバス・ストップ
君は誰かに抱かれ
立ちつくす僕のこと
見ないふりした
硝子の少年時代を
今も忘れないまま
輝きを求めて
僕らは生きてる
たとえ世界が
嘘に染まったとしても
君だけは信じていたい
永遠に
Stay with me 硝子の少年
輝きを求めて
僕らは生きてる
君だけは信じていたい
永遠に', 'Tema: "Iyashi" (İyileşme) Akımı ve Sadeliğe Dönüş
Kültürel Durum: 90’ların sonuna doğru Japonya’da "Iyashi" yani iyileşme/huzur akımı başlamıştır. Büyük teknolojik patlamaların ve ekonomik krizin ardından yorulan halk, bu şarkıdaki gibi akustik, yumuşak ve doğal tınılara yönelmiştir.
Bireysel Yalnızlık: Şarkıdaki "yalnız yaşamaya karar verdiğim o günden beri" dizesi, kentsel yalnızlığın artık bir hayat biçimi haline geldiğini gösterir. Birine ulaşma isteği (mektupların geri dönmesi), fiziksel yakınlığa rağmen duygusal kopukluğu anlatır.
Sosyal Psikoloji: Şehrin değişen manzarasında teselliyi doğada (güneş ışığı, bahar dalları) aramak, aşırı endüstrileşmiş Japonya’da insanın özüne dönme ihtiyacını temsil eder.'),
('FACE', 'globe', 1997, 4, 39, 'TV Dizileri (Dorama) - "Trendy Drama" Dönemi', 'Kanojo tachi no Kekkon dizisinin müziği.', 'https://m.media-amazon.com/images/I/41FaJrK0pwL._UF894,1000_QL80_.jpg', 'https://www.youtube.com/watch?v=3djg2YAblk8', '逢えなくなって どれくらい経つのでしょう
出した手紙も 今朝ポストに舞い戻った
窓辺に揺れる 目を覚ました若葉のように
いつかあなたに 逢える日が来るのを待ってる
独りで生きてゆくと 決めたあの日から
季節は巡り また春がやってきた
あなたのいない 街の景色は
どこか寂しくて 涙がこぼれる
会いたくて 会いたくて ずっと
願っていた あの日の夢
二人で笑い 合える時を
信じていた いつまでも
あの日 二人で歩いた道
今も変わらず 続いているのに
隣にあなたの 姿はなくて
寂しさだけが 募ってゆく
会いたくて 会いたくて ずっと
願っていた あの日の夢
二人で笑い 合える時を
信じていた いつまでも
逢えなくなって どれくらい経つのでしょう
いつかあなたに 逢える日が来るのを待ってる
いつかあなたに 逢える日が来るのを待ってる', 'Tema: Dijital Yalnızlık ve Modern Kadının Mücadelesi
Kentsel Yaşam: "Eve dönüşte kapıyı tek başına açmak" ve "ayna karşısındaki kendinle yüzleşmek", büyük metropollerde (Tokyo gibi) yaşayan bireyin mutlak yalnızlığını en çıplak haliyle sunar.
Sosyal Gerçekçilik: Şarkıdaki "deneyimlerin engel olması" ve "öğrencilerin dertsiz neşesine duyulan gıpta", yetişkin Japon toplumunun ekonomik sorumluluklar altında nasıl ezildiğini ve duygusal olarak nasıl katılaştığını (fossilization) gösterir.
Cinsiyet Rolleri: "Sadece ağlamak veya ısırmak kadınlık değildir" vurgusu, duygularını bastırmak zorunda kalan ama aynı zamanda güçlü durmaya çalışan çalışan kadının (OL - Office Lady) portresidir.'),
('STEADY', 'SPEED', 1997, 5, 40, 'TV Dizileri (Dorama) - "Trendy Drama" Dönemi', 'Itazura na Kiss (1996 versiyonu) dizisinin müziği.', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYxC0SP7KFExZaFLm97QwPMi_EpMRnQnoUMQ&s', 'https://www.youtube.com/watch?v=xm8Hyk3oGS4', '太陽が飲まれてく
夜がときどき 強がり
晴れた日は 月明かり
自分の逃げ道を知ってる
Lalala lalala
反省は毎日で
悔やまれることが多すぎて
青春が消えていく
でも情熱はいつまでつづくの
少しくらいは きっと
役にはたってる
でもときどき 自分の生きがいが
消えてく
泣いてたり 吠えてたり
かみついたりして
そんなんばかりが 女じゃない
鏡に映った あなたと2人
情けないよで たくましくもある
顔と顔寄せ合い
なぐさめあったらそれぞれ
玄関のドアを 1人で開けよう
There''s no place
希望の中愛を求めていた
Face to face
あなたを探しに公園まで散歩して
Feel the space
眩しすぎる月の明かりの下で
Need your caress
恥ずかしくて 照れくさくて
繰り返し 何度も同じ道歩いてたね
時間も言葉も無駄にして
通り過ぎていたね
Just your hand
先に君に気付いて欲しかった
Take a deep breath
深い愛はどこにむかって
どーもこーもない事情で
疑う余地もない私たちの
平凡でとがった ところもない
こんな毎日じゃ はじけようも
ないじゃない ooh oh
経験が邪魔をする
ほらあの人の横顔 抱きしめて
バス停で おしゃべりしている学生
明日の事は考えてもちろんいるけど
切実さは 比べようもない程明るい
あの人の胸には すぐ飛び込めない
鏡に映った あなたと2人
情けないよで たくましくもある
顔と顔寄せ合い
なぐさめあったらそれぞれ
玄関のドアを 1人で開けよう
In my heart
びくびくしながら 瞳閉じるなんて
In your soul
朝の光が 差し込むまで
In their eyes
永遠に今のままで
I see the sky
太陽にのまれてみたい
峠は越えたって終わらない
道は死ぬまで続くよ
胸が苦しくて困るよね
ときめきあの人で 決めたい
決めたい ooh oh
バス停で おしゃべりしている学生
明日の事は考えてもちろんいるけど
切実さは 比べようもない程明るい
あの人の胸には すぐ飛び込めない
鏡に映った あなたと2人
情けないよで たくましくもある
顔と顔寄せ合い
なぐさめあったらそれぞれ
玄関のドアを 1人で開けよう', 'Tema: Ergen Kültürü ve "Aşırı" Sadakat
Gençlik Patlaması: SPEED gibi çok genç yaştaki (ortaokul seviyesi) idol gruplarının yükselişi, Japon pop kültürünün hedef kitlesinin ve ikonlarının giderek gençleştiğini gösterir.
Toplumsal Yabancılaşma: "Dünya bize düşman olsa bile" dizesi, 90''ların sonundaki gençlerin kendilerini yetişkin dünyasından ve katı toplumsal kurallardan ne kadar dışlanmış hissettiklerini anlatır.
Duygusal Yoğunluk: Şarkıdaki "Steady" (istikrarlı/sabit) vurgusu, her şeyin geçici olduğu, işlerin ve ekonominin sarsıldığı bir dönemde gençlerin tek tutunacak dal olarak "mutlak aşkı" görmelerini simgeler.'),
('誘惑', 'GLAY', 1998, 1, 41, 'Reklamlar (CM) - Satış Rekorları Kıranlar', 'TDK kaset reklamları.', 'https://i.ytimg.com/vi/fGlDHwlq5SQ/maxresdefault.jpg', 'https://www.youtube.com/watch?v=fGlDHwlq5SQ', 'Dreamin'' Day and Night...
はじめての恋は 終わることのない
果てしない夢を 見せてくれる
街の灯りが 滲んで見える
あなたの背中 追いかけてゆく
不器用なほどに まっすぐな瞳
信じているよ どんな時でも
世界中が 敵にまわっても
あなたを愛し続けたい
Steady... 震える指先を
優しく 包んでいて
会いたくて 会いたくて 眠れない夜は
君の名前を 呼び続けてる
どこにいても どんな時でも
つながっていると 信じてる
いつか二人で 見上げる空に
約束の星 輝く日まで
迷わないで 歩いてゆこう
未来を この手に 抱きしめて
世界中が 敵にまわっても
あなたを愛し続けたい
Steady... 震える指先を
優しく 包んでいて
世界中が 敵にまわっても
あなたを愛し続けたい
Steady... 震える指先を
優しく 包んでいて
Dreamin'' Day and Night...
はじめての恋は 終わることのない
果てしない夢を 見せてくれる', 'Tema: Arzunun Şiddeti, Kaos ve Toplumsal Sıkışmışlık
Sosyal Durum: 1998 yılı, Japonya’da ekonomik durgunluğun en ağır hissedildiği ve sosyal huzursuzluğun arttığı bir yıldı. Şarkıdaki "Her şeyin delice ve canlı bir şekilde paramparça oluşunu duymak istiyorum" dizesi, çökmekte olan ekonomik sistem ve eski toplumsal değerlerin yarattığı yıkımın bir estetiğe dönüştürülmesidir.
Bireysel Tavır: "Yalanlara da gerçeğe de gerek yok" vurgusu, siyasi skandallar ve kurumsal iflaslarla sarsılan halkın rasyonel dünyaya olan güvenini kaybettiğini gösterir. Bu nihilistik ortamda birey, tek gerçekliği fiziksel temasta ve anlık tutkuda aramaktadır.
Kültürel Estetik: GLAY''in temsil ettiği "Visual Kei" ve rock patlaması, disiplinli Japon toplumunda bir "patlama" ve "isyan" aracı olarak işlev görmüştür.'),
('夜空ノムコウ', 'SMAP', 1998, 2, 42, 'Sinema Filmleri ve Varyete Programları', 'SMAP üyelerinin kendi programı olan SMAP×SMAP''ın sembolik kapanış şarkılarından biridir.', 'https://i.ytimg.com/vi/urc5J-iAX-s/sddefault.jpg?v=60b1aeb7', 'https://www.youtube.com/watch?v=18MzIfv1OD0', '時に愛は二人を試してる Because I love you
キワどい視線を振り切って WOW
嘘も真実も駆け引きさえもいらない
今はただ君を抱きしめたい
左腕の傷跡を引きちぎるように
あどけない唇を咬みしめてる
何もかもが 狂おしく 鮮やかに
壊れてゆく音を聞いていたい
時に愛は二人を試してる Because I love you
キワどい視線を振り切って WOW
嘘も真実も駆け引きさえもいらない
今はただ君を抱きしめたい
震える指先を 絡ませ合う夜に
言葉なんて 意味をなさない
君のすべてを 奪い去るまで
僕はもう 止まらない
時に愛は二人を試してる Because I love you
キワどい視線を振り切って WOW
嘘も真実も駆け引きさえもいらない
今はただ君を抱きしめたい
時に愛は二人を試してる Because I love you
キワどい視線を振り切って WOW
嘘も真実も駆け引きさえもいらない
今はただ君を抱きしめたい
今はただ君を抱きしめたい', 'Tema: "Kayıp On Yıl"ın Belirsizliği ve Kolektif Sorgulama
Ekonomik/Sosyal Durum: Bu şarkı, Balon Ekonomisi sonrası "Kayıp On Yıl"ın en önemli marşıdır. "O günden beri bir şeylere inanabildik mi?" sorusu, refah döneminden sonra boşluğa düşen tüm bir neslin ortak sorusudur.
İş Dünyası ve Rutin: "Birilerinin istediği gibi yaşamaya alışmıştık" ifadesi, katı kurumsal hiyerarşinin (Salaryman kültürü) birey üzerindeki baskısını ve bu düzenden duyulan yorgunluğu anlatır.
Umudu Yeniden İnşa Etmek: Yıldızlara bakmak ve "en değerli şeylerin hemen yanında olduğunu" fark etmek, büyük ekonomik başarı hayallerinin yerini daha küçük, insani ve manevi değerlere bıraktığı bir toplumsal dönüşümü yansıtır.'),
('my graduation', 'SPEED', 1998, 3, 43, NULL, NULL, 'https://i.scdn.co/image/ab67616d0000b273002460a477ba876fbb0c6393', 'https://www.youtube.com/watch?v=mPauNZw0tqs', 'あれからぼくたちは 何かを信じてこれたかなぁ…
夜空のむこうには 明日がもう待っている
だれかの思い通りに 慣れてしまっていたけど
窓をそっと開けてみる 冬の風のにおいがした
歩き出すことさえも 難しいときもあるけど
いつかまた笑い合える そんな日が来ることを信じて
あれからぼくたちは 何かを信じてこれたかなぁ…
夜空のむこうには 明日がもう待っている
だれかの言葉に傷つき 立ち止まってしまう夜も
星を見上げてみれば 答えはそこにある気がして
大切なものほど すぐそばにあるものさ
見落とさないように 瞳をそらさずにいたい
あれからぼくたちは 何かを信じてこれたかなぁ…
夜空のむこうには 明日がもう待っている
信じることに疲れて 投げ出したくなる日も
君がそばにいるなら 僕はまた歩き出せる
あれからぼくたちは 何かを信じてこれたかなぁ…
夜空のむこうには 明日がもう待っている
夜空のむこうには 明日がもう待っている', 'Tema: Hızlı Değişim, Gençlik Kültürü ve Geleceğe Kanat Açmak
Sosyal Durum: 90''ların sonundaki "J-Pop İdol" ve "Okullu Kız (JK)" kültürünün zirvesini temsil eder. "Mezuniyet" sadece bir okul bitişi değil, Japonya''nın eski döneminden tamamen kopup belirsiz bir geleceğe ("Yarından itibaren farklı bir gökyüzü") doğru yaptığı kitlesel geçişin metaforudur.
Bireysel Güç: "Yalnız olmadığımı biliyorum" ve "Cesareti kanatlara dönüştürmek" gibi ifadeler, ekonomik krizin ortasında büyüyen genç neslin kendi ayakları üzerinde durma çabasını ve dayanışma ihtiyacını simgeler.
Zaman Algısı: "Dün yaşananlar çok eskiymiş gibi geliyor" dizesi, teknolojik gelişimin (cep telefonları, internetin yaygınlaşması) toplumsal hafızayı ve zaman algısını ne kadar hızlandırdığını gösterir.'),
('タイミング', 'BLACK BISCUITS', 1998, 4, 44, 'Sinema Filmleri ve Varyete Programları', 'Utanan Desu adlı popüler televizyon varyete programında kurulan grubun şarkısıdır.', 'https://www.billboard-japan.com/common/sys/img/news/00000119/119582/image.jpg', 'https://www.youtube.com/watch?v=25YqR5OHXiY', 'あなたに出逢えてよかった
ずっと私を支えてくれた
あなたに届けたい
My graduation...
窓辺に座って ぼんやりと
流れる雲を 眺めていた
昨日までの 毎日が
遠い昔の ことみたい
明日からは 違う空
見上げて歩いて ゆくけれど
胸の奥の 宝物は
消えることは ないから
Ah My graduation
旅立ちの朝
振り返らずに 行きたい
切なさを 抱きしめて
信じる道を 進むよ
誰よりも 近くにいた
あなたの笑顔 忘れない
サヨナラは 言わないで
また逢える日を 夢見て
迷うことも あるけれど
一人じゃないと 分かってる
あなたがくれた 勇気を
翼に変えて 羽ばたく
Ah My graduation
輝く未来へ
一歩ずつ 踏み出そう
愛しさを 胸に秘めて
新しい自分に 出逢うために
サヨナラは 言葉にできない
本当の想い 伝えたい
あなたに出逢えてよかった
ずっと私を 支えてくれた
あなたに届けたい
My graduation...
Ah My graduation
旅立ちの朝
振り返らずに 行きたい
切なさを 抱きしめて
信じる道を 進むよ
Ah My graduation
輝く未来へ
一歩ずつ 踏み出そう
愛しさを 胸に秘めて
新しい自分に 出逢うために
My graduation...
My graduation...', 'Tema: Pragmatizm, Bireysellik ve "Yutori" (Gevşeme) Arayışı
Toplumsal Eleştiri: "Herkes çok meşgul görünüyor, kendi yollarında yürüyorlar" tespiti, Japonya''nın rekabetçi ve stresli şehir hayatına yönelik bir gözlemdir. Şarkı, bu hıza ayak uyduramayan veya "zamanlaması kaymış" olan bireyi dışlamak yerine onu kucaklar.
Yaşam Felsefesi: "Kendin olmayı unutma" ve "küçük mutluluklar bulmak" vurgusu, Japonya''nın 2000''lere doğru evrileceği "Yutori" (daha az stresli, daha dengeli hayat) felsefesinin erken bir işaretidir.
Kültürel Renk: Bir televizyon varyete programı aracılığıyla popüler olması, medyanın durgunluk dönemindeki halk için en büyük moral ve eğlence kaynağı olma rolünü pekiştirir.'),
('SOUL LOVE', 'GLAY', 1998, 5, 45, 'Reklamlar (CM) - Satış Rekorları Kıranlar', 'Kanebo kozmetik reklamı.', 'https://i.ytimg.com/vi/vy7sXRCidX4/hqdefault.jpg?sqp=-oaymwEmCOADEOgC8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGHIgVSgsMA8=&rs=AOn4CLCNheXP7PH6aD_ra4Qwde9OG9s71Q', 'https://www.youtube.com/watch?v=vy7sXRCidX4', '急に冷たくなって あんなに昨日は熱かったのに
ほほえみさえも 忘れたような
そんな横顔 見せられて
ズレた間の悪さも それが君の「タイミング」
僕のココロ和ませる なごませる
誰もが皆 忙しそうに
それぞれの道 歩いてる
自分らしさを 見失わないで
笑ってごらんよ もう一度
ズレた間の悪さも それが君の「タイミング」
僕のココロ和ませる なごませる
たまには 立ち止まって
空を見上げてみればいい
小さな幸せ 見つけられる
そんな気がして くるから
ズレた間の悪さも それが君の「タイミング」
僕のココロ和ませる なごませる
ズレた間の悪さも それが君の「タイミング」
僕のココロ和ませる なごませる
なごませる...', 'Tema: Saflık, Mucize ve Sosyal İyileşme (Healing)
Duygusal İklim: Yuuvaku şarkısının aksine, bu parça dönemin "iyileştirici" (healing) tarafını temsil eder. Şehir hayatının karmaşası içinde "bir mucize eseri karşılaşmak", bireyin kaosun ortasında bulduğu tek tutunacak dalın "saf sevgi" olduğunu anlatır.
Kültürel Kontrast: Sert rock tınılarının altında yatan bu iyimserlik, Japon halkının kriz dönemlerinde bile "parlak günlerin geleceğine" (gökkuşağının ötesindeki ışık) olan inancını canlı tutma çabasını yansıtır.
Dilin Yetersizliği: "Seni seviyorum diyememek ama duyguların taşması", Japon iletişim kültüründeki (iishin-denshin) derinliği ve kelimelerin artık karmaşıklaşan modern dünyayı anlatmakta yetersiz kaldığını gösterir.'),
('だんご３兄弟', '速水けんたろう、茂森あゆみ', 1999, 1, 46, NULL, NULL, 'https://i.ytimg.com/vi/rjJKm0t2USY/mqdefault.jpg', 'https://www.youtube.com/watch?v=TifE3hqyBfA', 'ふいに心を奪われたあの日から
虹の向こうの光へと続く道を
信じて歩いてゆこう
待ち焦がれていた 夢のような日々が
目の前に広がる
愛してるなんて 言葉にできない
想いが溢れてる
太陽が降り注ぐ この街のどこかで
君と出逢えた奇跡を 抱きしめていたい
どんなに時が過ぎても 変わらない愛を
誓い合えるなら 僕は怖くない
待ち焦がれていた 夢のような日々が
目の前に広がる
愛してるなんて 言葉にできない
想いが溢れてる
震える指先を 絡ませ合う夜に
言葉なんて 意味をなさない
君のすべてを 奪い去るまで
僕はもう 止まらない
待ち焦がれていた 夢のような日々が
目の前に広がる
愛してるなんて 言葉にできない
想いが溢れてる
待ち焦がれていた 夢のような日々が
目の前に広がる
愛してるなんて 言葉にできない
想いが溢れてる
想いが溢れてる...', 'Tema: Geleneksel Aile Dinamikleri ve Toplumsal Nefes Alma
Sosyal Durum: 1999 yılında bir çocuk şarkısının tüm yaş gruplarını kapsayan devasa bir fenomene dönüşmesi, Japonya''nın ekonomik kriz ve sosyal gerginlikten (Kayıp On Yıl''ın sonu) ne kadar yorulduğunu gösterir. Toplum, karmaşık sorunlar yerine "Dango" gibi basit, geleneksel ve masum bir figüre sığınmıştır.
Aile Yapısı: Şarkıdaki kardeşlerin kişilik özellikleri (sorumlu büyük abi, bencil ortanca, şımartılmış küçük kardeş), Japon toplumundaki klasik kardeş rolleri ve aile hiyerarşisiyle eğlenceli bir dille dalga geçer.
Kültürel Nostalji: Yüksek teknoloji ve dijitalleşmenin zirvesinde, geleneksel bir Japon tatlısının (Dango) mevsimlerle (çiçek izleme, ay izleme) ilişkilendirilmesi, köklere dönüş arzusunu yansıtır.'),
('Winter, again', 'GLAY', 1999, 2, 47, 'Reklamlar (CM) - Satış Rekorları Kıranlar', 'Yine bir JR SKISKI klasiği.', 'https://i.ytimg.com/vi/IzqLX_KVK0Q/maxresdefault.jpg', 'https://www.youtube.com/watch?v=IzqLX_KVK0Q', '串に刺さって だんご だんご
三つ並んで だんご だんご
しょうゆぬられて だんご だんご
だんご３兄弟
いちばん上は 長男 長男
いちばん下は 三男 三男
間にさま挟まれ 次男 次男
だんご３兄弟
弟想いの 長男
兄さん想いの 三男
自分が一番 次男
だんご３兄弟
こんど生まれて くるときも
願いはそろって 同じ串
できれば今度は こしあんの
たくさんついた あんだんご
ある日昼寝を してたら してたら
うっかり昼寝を してたら してたら
お皿の上で お昼寝 お昼寝
だんご３兄弟
春になったら お花見 お花見
秋になったら お月見 お月見
一年じゅうが だんご だんご
だんご３兄弟
だんご！
だんご！
だんご！
だんご！
だんご３兄弟
だんご３兄弟
だんご３兄弟
だんご！', 'Tema: Metropolden Kaçış ve Memleket Nostaljisi
Sosyal Durum: Şarkıdaki "Şehrin gürültüsünden uzaklaşıp sessiz bir yere varmak" vurgusu, 90''ların sonunda Tokyo merkezli başarı hayalinin yerini alan "yorgunluk" hissini anlatır. Japonlar artık parıltılı şehir ışıklarında değil, köklerinde ve doğada huzur aramaya başlamıştır.
Kültürel Estetik: Karlar altındaki sessiz yol ve "silinen ayak izleri", ekonomik belirsizliğin getirdiği "yönünü kaybetme" korkusunu ve sadece yanındaki kişiye tutunma (elini bırakmama) güdüsünü simgeler.
Dayanıklılık: "Donan gökyüzü altında sevgiyi kazımak", Japonya''nın o dönemdeki sert ekonomik iklimine rağmen bireysel ilişkileri koruma konusundaki stoacı kararlılığını temsil eder.'),
('A', '浜崎あゆみ', 1999, 3, 48, 'Reklamlar (CM) - Satış Rekorları Kıranlar', 'Bu teklideki Trauma ve monochrome, JT Peach Drink ve Kose kozmetik reklamlarında kullanıldı.', 'https://avex.jp/ayu/assets/images/release_a.jpg?20250418', 'https://www.youtube.com/watch?v=Tv3YrEiGzUQ', 'いつか二人で行きたいね 雪が積もる頃に
生まれたての愛を刻もう 凍える空の下
震える手で 何を掴もうとしているの
傷つく事を 恐れては 何も始まらない
凍える夜を 越えるたびに
強くなれると 信じていた
君のすべてを 守り抜きたい
この胸に 誓うよ
降り積もる真っ白な雪の華が
二人の足跡を 消してゆく
どこまでも続く この道の上で
離さないよ 君の手を
都会の喧騒を 離れて二人
静かな場所へと 辿り着いた
見上げる空に 輝く星が
僕らの未来を 照らしている
降り積もる真っ白な雪の華が
二人の足跡を 消してゆく
どこまでも続く この道の上で
離さないよ 君の手を
いつか二人で行きたいね 雪が積もる頃に
生まれたての愛を刻もう 凍える空の下
愛してる 愛してる...', 'Tema: "Trauma", Bireysel Acı ve Gençlik Melankolisi
Toplumsal Psikoloji: Ayumi Hamasaki''nin bu dörtlü teklisi (monochrome, too late, Trauma, End roll), 90''lar sonu Japon gençliğinin ruh halini "Ayumi Çağı" olarak mühürlemiştir. Şarkı isimleri bile toplumdaki genel karamsarlığı ("Monokrom", "Travma", "Bitiş Jeneriği") özetler.
Bireyin İç Dünyası: "Dünki kendime elveda" ve "Kaybetmekten korkmak yerine elde etme sevinci" gibi sözler, kriz döneminde büyüyen gençlerin yaşadığı derin özgüvensizlik ve "her şey için çok geç" olma korkusuyla başa çıkma çabasıdır.
Kültürel İkon: Hamasaki, sadece bir şarkıcı değil, duygusal yaralarını (Trauma) açıkça paylaşan ilk büyük ikon olarak, "mükemmel" görünmek zorunda hisseden Japon gençlerine "acı çekmenin sorun olmadığını" gösteren bir sözcüye dönüşmüştür.'),
('energy flow', '坂本龍一', 1999, 4, 49, 'Reklamlar (CM) - Satış Rekorları Kıranlar', 'Regain EB (enerji içeceği/vitamin) reklamının "yorgun Japonya''yı iyileştiren" müziği.', 'https://www.della.co.jp/cdn/shop/products/OPJ-504_601621b0-365c-4dbc-ad09-8e6e3779c689_777x.jpg?v=1736821935', 'https://www.youtube.com/watch?v=btyhpyJTyXg', '浜崎あゆみのシングル「A (ロゴ表記)」には、「monochrome」「too late」「Trauma」「End roll」の4曲が収録されています。それぞれの歌詞の冒頭部分を中心に紹介します。
monochrome
いつか話してくれた
夢の続きを聞かせて
君の瞳の奥に
何が見えているの？
...
君が笑っているなら
それだけでいいと思えた
あの日見た空の色を
今も覚えているよ
too late
もう遅すぎるなんて言わせない
あきらめるにはまだ早すぎる
信じることを恐れないで
一歩ずつ進んでいこう
...
失うことを恐れるより
手に入れる喜びを
分かち合える誰かが
そばにいてくれるなら
Trauma
昨日の自分にさよならを告げて
新しい明日を迎えに行こう
傷つくことを恐れていたら
何も始まらないから
...
lalala... 想いよ届け
君の胸の奥まで
響き続けるメロディ
忘れないでいて
End roll
最後に見せた君の笑顔
今も胸に焼き付いている
二人の物語は
ここで終わりを告げるけど
...
ありがとうと言えるまで
少し時間がかかるかもしれない
それでも前を向いて
歩き出そうと思うよ
（※「A」は4曲A面シングルとしてリリースされたため、各楽曲がそれぞれの世界観を持っています。）', 'Tema: "Iyashi" (İyileşme) Patlaması ve Toplumsal Tükenmişlik
Ekonomik Durum: Bu enstrümantal parçanın 1 numaraya yükselmesi, Japonya tarihinde bir ilktir ve sosyolojik bir alarmdır. "24 saat savaşabilir misin?" sloganıyla büyüyen Japon iş dünyası (Regain CM bağlamı), bu şarkıyla birlikte artık fiziksel ve ruhsal olarak iflas ettiğini kabul etmiştir.
Kültürel İhtiyaç: Şarkı, Japon halkı için toplu bir "derin nefes alma" seansıdır. Sözlerin olmaması, insanların artık kelimelerle ifade edilemeyecek kadar ağır bir zihinsel yorgunluk yaşadığını ve saf, dingin bir huzura (Energy Flow) ihtiyaç duyduğunu kanıtlar.
Psikolojik Dönüşüm: Başarı ve büyüme odaklı Japonya''dan, "iyileşme" ve "akışta kalma" odaklı bir Japonya''ya geçişin sembolik başlangıcıdır.'),
('Automatic', '宇多田ヒカル', 1999, 5, 50, NULL, NULL, 'https://i.ytimg.com/vi/-9DxpPiE458/maxresdefault.jpg', 'https://www.youtube.com/watch?v=-9DxpPiE458', '「Energy Flow」は坂本龍一さんによるインストゥルメンタル（ピアノ・ソロ）の楽曲です。
この曲には歌詞はありませんが、1999年にシングル『ウラBTTB』の収録曲としてリリースされ、インストゥルメンタル曲として史上初めてオリコンチャートで1位を記録するという社会現象を巻き起こしました。
当時、CM（三共「リゲインEB錠」）で使用されたこともあり、多くの人々に「癒やし」を与えた名曲として今も愛され続けています', 'Tema: Dijitalleşme, Bireysellik ve Yeni Milenyumun Sesi
Kültürel Devrim: 15 yaşındaki bir "returnee"nin (yurt dışından dönen Japon) bu şarkısı, Japon pop müziğinde (J-Pop) R&B dönemini başlatmıştır. Daha sofistike, batılı ve bireysel bir duygu dünyasını temsil eder.
Teknolojik Romantizm: "Yedinci zilde telefonu açan sen" dizesi, ev telefonları ile erken mobil telefon kültürü arasındaki geçişi yansıtır. Fiziksel uzaklığın teknolojiyle (telefon) kapatıldığı ancak duyguların "otomatik" (kontrol dışı) bir şekilde aktığı modern şehir aşkını anlatır.
Sosyal Değişim: "Yoğun günlerin içinde unutulan o önemli bir şey", Japon toplumunun ekonomik makineleşme içinde kaybettiği "insani kıvılcımı" ve "basit heyecanları" (dokidoki) yeniden keşfetme arzusudur. 2000''lere giren Japonya''nın yeni, enerjik ve küresel yüzüdür.');
