/* Phát âm và Tư duy ngôn ngữ */
window.FR = window.FR || {};
/* [ký hiệu, nhóm, từ ví dụ, cách viết, ghi chú cho người Việt] */
FR.ipa = [
 ["i","Nguyên âm miệng","lit, île, stylo","i, î, y","Như “i” tiếng Việt, môi căng sang hai bên."],
 ["e","Nguyên âm miệng","été, parler, nez","é, -er, -ez, -et","Như “ê” nhưng căng và ngắn, không lướt."],
 ["ɛ","Nguyên âm miệng","mère, lait, fête","è, ê, ai, ei","Như “e” tiếng Việt."],
 ["a","Nguyên âm miệng","patte, ami, là","a, à","Như “a” tiếng Việt."],
 ["ɔ","Nguyên âm miệng","porte, bol, homme","o (âm tiết đóng)","Như “o” tiếng Việt."],
 ["o","Nguyên âm miệng","mot, eau, chaud","ô, au, eau, o cuối từ","Như “ô” tiếng Việt, không lướt thành “ôu”."],
 ["u","Nguyên âm miệng","fou, roue, où","ou, où, oû","Như “u” tiếng Việt."],
 ["y","Nguyên âm miệng","tu, rue, mur","u, û","KHÔNG có trong tiếng Việt: lưỡi để như “i”, môi tròn như “u”."],
 ["ø","Nguyên âm miệng","deux, peu, nœud","eu, œu (âm tiết mở)","Lưỡi như “ê”, môi tròn như “ô”; gần “ơ” nhưng tròn môi."],
 ["œ","Nguyên âm miệng","peur, sœur, jeune","eu, œu (âm tiết đóng)","Lưỡi như “e”, môi tròn; gần “ơ” mở."],
 ["ə","Nguyên âm miệng","le, petit, demain","e","Nguyên âm trung tính, rất hay bị nuốt (e caduc)."],
 ["ɑ̃","Nguyên âm mũi","sans, temps, enfant","an, am, en, em","KHÔNG có phụ âm “ng” cuối — hơi đi qua mũi, lưỡi không chạm vòm."],
 ["ɔ̃","Nguyên âm mũi","bon, nom, monde","on, om","Tròn môi hơn /ɑ̃/; không đọc thành “ông”."],
 ["ɛ̃","Nguyên âm mũi","vin, pain, plein, brun","in, im, ain, ein, (un)","Ở Paris ngày nay “un” cũng đọc /ɛ̃/."],
 ["œ̃","Nguyên âm mũi","un, parfum","un, um","Còn giữ ở Bỉ, miền Nam nước Pháp và giọng truyền thống."],
 ["j","Bán nguyên âm","fille, yeux, travail","ill, y, i + nguyên âm","Như “d” giọng miền Nam."],
 ["w","Bán nguyên âm","oui, moi, toi","ou + nguyên âm, oi = [wa]","Như “oa” tiếng Việt."],
 ["ɥ","Bán nguyên âm","huit, nuit, lui","u + nguyên âm","/y/ lướt nhanh; phân biệt [[oui]] [wi] và [[huit]] [ɥit]."],
 ["p","Phụ âm","pain, soupe","p","Không bật hơi (không phải “ph”)."],
 ["b","Phụ âm","bon, robe","b","Gần “b” tiếng Việt nhưng không hút hơi vào."],
 ["t","Phụ âm","table, petite","t, th","Như “t” tiếng Việt, KHÔNG như “th”."],
 ["d","Phụ âm","dos, aide","d","Như “đ” tiếng Việt — không phải “d”."],
 ["k","Phụ âm","café, qui, kilo","c, qu, k","Như “c / k” tiếng Việt."],
 ["g","Phụ âm","gare, langue","g (trước a, o, u), gu","Âm tắc; khác “g” xát của tiếng Việt."],
 ["f","Phụ âm","fête, photo","f, ph","Như “ph”."],
 ["v","Phụ âm","vin, rêve","v, w (wagon)","Như “v” tiếng Việt."],
 ["s","Phụ âm","sel, ça, nation, passer","s, ss, c, ç, t(ion)","Như “x” tiếng Việt."],
 ["z","Phụ âm","zéro, maison","z, s giữa hai nguyên âm","Như “d / gi” giọng miền Bắc."],
 ["ʃ","Phụ âm","chat, chercher","ch","Như “s” uốn lưỡi, môi chu ra."],
 ["ʒ","Phụ âm","jour, rouge, gilet","j, g (trước e, i, y)","Như /ʃ/ nhưng rung dây thanh; không có trong tiếng Việt chuẩn."],
 ["m","Phụ âm","mer, femme","m, mm",""],
 ["n","Phụ âm","nez, bonne","n, nn",""],
 ["ɲ","Phụ âm","agneau, montagne","gn","Như “nh” tiếng Việt."],
 ["ŋ","Phụ âm","parking, camping","-ng (từ mượn)","Như “ng” tiếng Việt — chỉ có trong từ mượn."],
 ["l","Phụ âm","lait, belle","l, ll","Như “l”; cuối từ phải bật rõ: [[belle]]."],
 ["ʁ","Phụ âm","rue, Paris, mer","r, rr","Âm xát ở lưỡi gà: xuất phát từ “g / gh” tiếng Việt [ɣ] rồi lùi sâu hơn."]
];

FR.phon = [
{id:"p-ipa", t:"Alphabet phonétique (API)", vi:"Bảng phiên âm quốc tế IPA", lv:["A1"], cat:"Nền tảng",
 sum:"36 âm của tiếng Pháp chuẩn, kèm từ ví dụ có thể nghe và ghi chú cho người Việt.",
 s:[
  {h:"Vì sao cần IPA", p:"Chữ viết tiếng Pháp không phản ánh trực tiếp âm: [[eau]], [[au]], [[ô]] đều là /o/. Từ điển (Le Robert, Larousse, Wiktionnaire) ghi phát âm bằng IPA. Nắm IPA một lần, bạn tự đọc đúng mọi từ mới cả đời."},
  {ipa:true},
  {tip:"Bấm vào từ ví dụ để nghe. Luyện theo cặp tối thiểu (paires minimales): [[tu / tout]], [[deux / de]], [[bon / banc]], [[vin / vent]]."}
 ],
 q:[{k:"mcq", q:"Ký hiệu IPA của « u » trong « tu » :", o:["/u/","/y/","/ø/"], a:1, w:"tu = [ty]."},
    {k:"mcq", q:"Các cách viết « eau », « au », « ô » đều đọc là:", o:["/ɔ/","/o/","/ø/"], a:1, w:"/o/."}]},

{id:"p-voyelles", t:"Voyelles difficiles", vi:"Các nguyên âm khó", lv:["A1","A2"], cat:"Nguyên âm & phụ âm",
 sum:"/y/–/u/–/i/, /ø/–/œ/, /e/–/ɛ/ và nguyên âm căng, không lướt.",
 s:[
  {h:"Bản chất", p:"Nguyên âm tiếng Pháp **căng và ổn định**: miệng giữ nguyên hình dáng từ đầu đến cuối âm, không lướt như “ôu”, “êi”. Ba nguyên âm tròn môi phía trước (/y/, /ø/, /œ/) không có trong tiếng Việt — đây là chỗ người Việt dễ bị nhận ra nhất."},
  {h:"Cặp tối thiểu", ex:[["tu / tout","bạn / tất cả"],["rue / roue","đường phố / bánh xe"],["dessus / dessous","bên trên / bên dưới"],["vu / vous","đã thấy / các bạn"],["deux / de","hai / của"],["jeune / jeûne","trẻ / sự nhịn ăn"],["les / lait","những / sữa"]]},
  {h:"Cách tập /y/", ul:["Nói “i” và giữ nguyên lưỡi.","Từ từ tròn môi như khi nói “u”.","Âm phát ra là /y/: [[tu]], [[du]], [[plus]].","Kiểm tra bằng gương: môi tròn, nhưng lưỡi ở phía trước."]},
  {h:"Lưu ý về /e/ – /ɛ/", p:"Nhiều người nói tiếng Pháp (nhất là miền Nam) không phân biệt rõ /e/ và /ɛ/ ở một số vị trí. Nhưng [[j’ai]] /ʒe/ và [[j’étais]] /ʒetɛ/, [[parlerai]] và [[parlerais]] vẫn được phân biệt trong phát âm chuẩn — hãy luyện để người nghe không nhầm futur với conditionnel."}
 ],
 q:[{k:"mcq", q:"Từ nào có âm /y/?", o:["roue","rue","route"], a:1, w:"rue = [ʁy]."}]},

{id:"p-nasales", t:"Les voyelles nasales", vi:"Nguyên âm mũi", lv:["A1","A2"], cat:"Nguyên âm & phụ âm",
 sum:"Không có “ng” ở cuối; phân biệt khi nào nguyên âm bị mũi hóa.",
 s:[
  {h:"Bản chất", p:"Nguyên âm mũi là nguyên âm có hơi đi ra **cả miệng và mũi**, KHÔNG có phụ âm cuối. Người Việt hay đọc [[an]] thành “ang”, [[bon]] thành “bông” — lưỡi chạm vòm mềm tạo âm “ng”. Hãy giữ lưỡi thả lỏng, không chạm đâu cả."},
  {h:"Khi nào bị mũi hóa?", ul:["Nguyên âm + n / m ở cuối từ hoặc trước phụ âm khác: [[bon]], [[temps]], [[monde]].","KHÔNG mũi hóa khi n / m đứng trước nguyên âm hoặc bị nhân đôi: [[bon]] /bɔ̃/ ≠ [[bonne]] /bɔn/; [[plein]] /plɛ̃/ ≠ [[pleine]] /plɛn/; [[an]] /ɑ̃/ ≠ [[âne]] /ɑn/."]},
  {h:"Cặp tối thiểu", ex:[["bon / banc / bain","tốt / băng ghế / bồn tắm"],["vent / vin / vont","gió / rượu vang / (họ) đi"],["sans / son / saint","không có / âm thanh / thánh"]]},
  {tip:"Mẹo: bịt mũi và nói [[bon]] — nếu âm bị nghẹt hoàn toàn, bạn đang đọc đúng là nguyên âm mũi; nếu nghe rõ “ng”, lưỡi đang chạm vòm."}
 ],
 q:[{k:"mcq", q:"Trong « bonne », âm « on » là:", o:["nguyên âm mũi /ɔ̃/","/ɔ/ + /n/","/o/"], a:1, w:"Phụ âm n kép, theo sau là nguyên âm câm → không mũi hóa."}]},

{id:"p-consonnes", t:"Consonnes clés", vi:"Các phụ âm then chốt", lv:["A1","A2"], cat:"Nguyên âm & phụ âm",
 sum:"/ʁ/, /ʒ/, phụ âm cuối được bật ra, cụm phụ âm.",
 s:[
  {h:"/ʁ/ — âm R tiếng Pháp", p:"Xuất phát từ âm “g / gh” tiếng Việt ([[ga]], [[ghế]] — âm xát [ɣ]), rồi lùi điểm cấu âm sâu hơn về phía lưỡi gà. Không rung đầu lưỡi như R tiếng Việt miền Nam hay R tiếng Tây Ban Nha. Tập: [[rouge]], [[Paris]], [[très]], [[mer]]."},
  {h:"Phụ âm cuối phải được bật ra", p:"Tiếng Việt có phụ âm cuối **không bật** (tắc lại: “mát”, “cấp”). Tiếng Pháp **bật rõ** phụ âm cuối được phát âm: [[petite]] [pətit] — chữ t cuối có tiếng nổ nhẹ; [[belle]], [[sac]], [[chef]]. Nếu không bật, người Pháp nghe [[petite]] như [[petit]]: bạn mất luôn phân biệt giống đực / cái!"},
  {h:"Cụm phụ âm", p:"Tiếng Việt không có cụm phụ âm, nên người Việt hay chèn nguyên âm: “x-ta-xi-ông” cho [[station]]. Tập nối liền: [[strict]], [[splendide]], [[exprès]], [[structure]], [[arbre]]."},
  {h:"Các cặp dễ lẫn", ex:[["chou / joue","bắp cải / má"],["zéro / jeudi","/z/ (zéro) khác /ʒ/ (jeudi)"],["poisson / poison","cá / thuốc độc (/s/ ≠ /z/)"],["dessert / désert","tráng miệng / sa mạc"]]}
 ],
 q:[{k:"mcq", q:"« poisson » và « poison » khác nhau ở:", o:["/s/ và /z/","/p/ và /b/","nguyên âm mũi"], a:0, w:"ss = /s/; s giữa hai nguyên âm = /z/."}]},

{id:"p-liaison", t:"La liaison", vi:"Nối âm (liaison)", lv:["A2","B1"], cat:"Chuỗi lời nói",
 sum:"Bắt buộc, cấm, tùy chọn — và liaison tùy chọn tăng độ trang trọng.",
 s:[
  {h:"Bản chất", p:"Liaison là khi một phụ âm cuối **vốn câm** được phát âm vì từ sau bắt đầu bằng nguyên âm: [[les amis]] [le.za.mi]. Âm thay đổi: s / x → [z]; d → [t] ([[un grand homme]] [gʁɑ̃.tɔm]); f → [v] chỉ trong [[neuf ans]], [[neuf heures]]."},
  {h:"Ba loại liaison", tb:{h:["Loại","Khi nào","Ví dụ"], r:[["Bắt buộc","hạn định từ + danh từ; đại từ + động từ; tính từ đứng trước + danh từ; sau giới từ một âm tiết; cụm cố định","les enfants, nous avons, un petit ami, chez eux, dans un mois, tout à fait, c’est-à-dire"],["Cấm","sau “et”; trước h bật hơi; sau danh từ số ít; trước “onze”, “oui”","et / il, les / héros, un étudiant / anglais, les / onze"],["Tùy chọn","sau động từ, sau “pas”, sau trạng từ nhiều âm tiết","je suis allé, pas encore, toujours utile"]]}},
  {h:"Văn phong", p:"Càng làm nhiều liaison tùy chọn, lời nói càng **trang trọng** (diễn văn, tin tức). Trong đời thường, người Pháp làm rất ít liaison tùy chọn. Nhưng bỏ liaison **bắt buộc** thì nghe sai ngay."},
  {h:"Ví dụ", ex:[["Ils ont un enfant.","Họ có một đứa con. [il.zɔ̃.tœ̃.nɑ̃.fɑ̃]"],["Les héros sont arrivés.","Các anh hùng đã đến. (không nối với héros)"]]}
 ],
 q:[{k:"mcq", q:"Cụm nào KHÔNG được nối âm?", o:["les amis","et il","nous avons"], a:1, w:"Không bao giờ nối sau “et”."},
    {k:"mcq", q:"« les haricots » đọc là:", o:["[le.za.ʁi.ko]","[le.a.ʁi.ko]","[le.ʁi.ko]"], a:1, w:"h bật hơi (h aspiré) → cấm nối."}]},

{id:"p-enchainement", t:"Enchaînement et élision", vi:"Nối âm tiết và tỉnh lược", lv:["A2"], cat:"Chuỗi lời nói",
 sum:"Tiếng Pháp chia âm tiết qua ranh giới từ — lý do bạn “không nghe ra từ”.",
 s:[
  {h:"Bản chất", p:"Tiếng Pháp ưa âm tiết **phụ âm + nguyên âm**, nên phụ âm cuối của một từ “nhảy” sang từ sau: [[Elle arrive]] → [ɛ.la.ʁiv]; [[il habite ici]] → [i.la.bi.ti.si]. Đây là lý do số một khiến người học không tách được từ khi nghe: ranh giới từ biến mất trong âm thanh."},
  {h:"Élision", ul:["le, la, je, me, te, se, de, ne, que → bỏ nguyên âm trước nguyên âm / h câm: [[l’ami]], [[j’habite]], [[qu’il]].","si → s’ chỉ trước il / ils: [[s’il vient]] — nhưng [[si elle vient]].","Trong văn nói nhanh: [[t’es]] (tu es), [[t’as]] (tu as) — thân mật."]},
  {h:"Bài tập nghe", ex:[["Il est en avance.","[i.lɛ.tɑ̃.na.vɑ̃s] — Anh ấy đến sớm."],["Elle a un ami américain.","[ɛ.la.œ̃.na.mi.a.me.ʁi.kɛ̃]"]]},
  {tip:"Khi chép chính tả, viết theo âm tiết trước rồi mới tách từ: “i-lɛ-tɑ̃-na-vɑ̃s” → il est en avance."}
 ],
 q:[{k:"mcq", q:"Viết đúng:", o:["si il pleut","s’il pleut","s’ il pleut"], a:1, w:"si + il → s’il."}]},

{id:"p-e-caduc", t:"Le e caduc", vi:"Âm e bị nuốt", lv:["B1"], cat:"Chuỗi lời nói",
 sum:"je ne sais pas → [ʃɛpa]: hiểu để nghe được người bản xứ.",
 s:[
  {h:"Bản chất", p:"Âm /ə/ (e caduc, e muet) thường **rơi** trong lời nói tự nhiên khi chỉ có một phụ âm đứng trước: [[samedi]] [sam.di], [[petit]] [pti], [[je ne sais pas]] → [ʒən.sɛ.pa] → [ʃɛ.pa]. Nó được giữ lại để tránh ba phụ âm liền nhau, và thường được giữ ở miền Nam nước Pháp."},
  {h:"Ví dụ", ex:[["Je te le dis.","[ʒtəl.di] — Tôi nói với bạn đấy."],["Tu te lèves à quelle heure ?","[ty.tlɛv.a.kɛ.lœʁ]"],["Qu’est-ce que tu fais ?","[kɛs.ky.fɛ] / [kɛsk.ty.fɛ]"]]},
  {tip:"Bạn không bắt buộc phải nuốt âm khi nói, nhưng phải **nhận ra** khi nghe. Khi đọc to văn bản trang trọng, giữ e caduc nhiều hơn."}
 ],
 q:[{k:"mcq", q:"Cách đọc tự nhiên của « petit » trong lời nói nhanh:", o:["[pə.ti]","[pti]","[pe.tit]"], a:1, w:"e caduc rơi."}]},

{id:"p-prosodie", t:"Rythme, accent et intonation", vi:"Nhịp, trọng âm, ngữ điệu", lv:["A2","B1","B2"], cat:"Ngữ điệu",
 sum:"Trọng âm rơi vào âm tiết cuối của NHÓM nhịp — và hãy “tắt” thanh điệu tiếng Việt.",
 s:[
  {h:"Bản chất", p:"Tiếng Pháp **không có trọng âm từ**. Trọng âm (kéo dài nhẹ) rơi vào âm tiết **cuối của nhóm nhịp** (groupe rythmique): [[Je voudrais | un café | s’il vous plaît]]. Các âm tiết khác dài **đều nhau**. Người Việt hay gắn thanh điệu (sắc, huyền…) lên từng âm tiết — nghe “lên xuống” lạ tai. Hãy đọc phẳng, đều, và chỉ kéo nhẹ cuối nhóm."},
  {h:"Ngữ điệu cơ bản", tb:{h:["Kiểu câu","Ngữ điệu","Ví dụ"], r:[["Câu kể","đi lên giữa các nhóm, đi xuống ở cuối","Je pars demain ↘"],["Câu hỏi có / không","đi lên ở cuối","Tu viens ↗ ?"],["Câu hỏi có từ để hỏi","thường đi xuống","Où tu vas ↘ ?"],["Liệt kê","lên ở mỗi phần tử, xuống ở phần tử cuối","du pain ↗, du lait ↗, des œufs ↘"]]}},
  {h:"Trọng âm nhấn mạnh", p:"Để bày tỏ cảm xúc, người Pháp nhấn vào **âm tiết đầu** (accent d’insistance): [[C’est IN-croyable !]] [[Ab-so-lument !]]"}
 ],
 q:[{k:"mcq", q:"Trong « Je voudrais un café », trọng âm chính rơi vào:", o:["vou","fé","je"], a:1, w:"Âm tiết cuối của nhóm nhịp."}]},

{id:"p-oral-reel", t:"Le français parlé réel", vi:"Tiếng Pháp nói thật ngoài đời", lv:["B1","B2","C1"], cat:"Ngữ điệu",
 sum:"Những biến đổi âm thanh mà giáo trình bỏ qua.",
 s:[
  {h:"Biến đổi thường gặp", tb:{h:["Viết","Nói nhanh","Ghi chú"], r:[["je suis","[ʃɥi]","“chuis”"],["je sais pas","[ʃɛpa]","“chais pas”"],["il y a","[ja]","“y a”"],["il faut","[ifo]","il → [i] trước phụ âm"],["tu es / tu as","[tɛ] / [ta]","“t’es”, “t’as”"],["parce que","[paskə]","“pasque”"],["peut-être","[ptɛt]",""],["quelque chose","[kɛkʃoz]",""],["tout à l’heure","[ta.lœʁ]","“tal’heure”"],["oui","[wɛ]","“ouais”"]]}},
  {h:"Nguyên tắc", p:"Mục tiêu là **nghe hiểu** những dạng này. Khi nói, bạn có thể dùng dần những dạng đã phổ biến ở mọi tầng lớp (bỏ “ne”, [[y a]], [[t’es]]), nhưng đừng cố bắt chước tất cả — dùng sai chỗ còn kỳ hơn nói chuẩn."},
  {h:"Ví dụ", ex:[["Chais pas, y a personne.","Không biết, chẳng có ai.","khẩu ngữ"],["T’as vu l’heure ?","Bạn có biết mấy giờ rồi không?","khẩu ngữ"]]}
 ],
 q:[{k:"mcq", q:"Bạn nghe [ʃɥi kʁəvɛ]. Câu viết là:", o:["Je suis crevé.","Je suis cher.","J’ai suivi."], a:0, w:"[ʃɥi] = je suis; crevé = mệt rã rời (thân mật)."}]},

{id:"p-variantes", t:"Accents de la francophonie", vi:"Giọng vùng miền và Pháp ngữ", lv:["B2","C1","C2"], cat:"Ngữ điệu",
 sum:"Không có một giọng “đúng” duy nhất — hãy nghe đa dạng.",
 s:[
  {h:"Bản chất", p:"Hơn 300 triệu người nói tiếng Pháp trên năm châu. Chuẩn tham chiếu thường là giọng của truyền thông quốc gia Pháp, nhưng mục tiêu thật của bạn là **dễ hiểu** và **hiểu được người khác**. Từ B2, hãy chủ động nghe nhiều giọng."},
  {h:"Đặc điểm nổi bật", tb:{h:["Vùng","Đặc điểm có thể nhận ra"], r:[["Québec","t, d trước i / u thành [ts], [dz]: tu [tsy], dire [dzir]; nguyên âm dài có thể đọc đôi; từ vựng riêng: magasiner (đi mua sắm), char (xe hơi)"],["Bỉ","septante (70), nonante (90); một số từ riêng: une fois (đệm), le dîner = bữa trưa"],["Thụy Sĩ","septante, huitante (một số bang), nonante; nhịp chậm hơn"],["Miền Nam nước Pháp","giữ e caduc ([[petite]] đủ âm), nguyên âm mũi có âm ng nhẹ ([[pain]] gần [pɛŋ])"],["Tây Phi","R thường rung đầu lưỡi, âm tiết rõ ràng, nhịp đều"]]}},
  {tip:"Từ vựng cũng khác: bữa sáng / trưa / tối ở Pháp là petit-déjeuner / déjeuner / dîner, nhưng ở Bỉ, Thụy Sĩ và Québec thường là déjeuner / dîner / souper."}
 ],
 q:[{k:"mcq", q:"Ở Bỉ, 90 thường nói là:", o:["quatre-vingt-dix","nonante","huitante"], a:1, w:"Bỉ và Thụy Sĩ dùng nonante."}]},

{id:"p-vietnamien", t:"Pièges pour les Vietnamiens", vi:"Bẫy phát âm của người Việt", lv:["A1","A2","B1","B2","C1","C2"], cat:"Nền tảng",
 sum:"Bảy lỗi điển hình và cách sửa — từ thanh điệu đến phụ âm cuối.",
 s:[
  {h:"Bảy lỗi điển hình", tb:{h:["Lỗi","Ví dụ","Cách sửa"], r:[["Gắn thanh điệu lên âm tiết","[[merci]] nghe như “me-xí”","Đọc phẳng, đều; chỉ kéo nhẹ âm tiết cuối nhóm"],["Nuốt phụ âm cuối","[[petite]] → “pơ-tít” không bật","Bật rõ phụ âm cuối như nhả hơi"],["Chèn nguyên âm vào cụm phụ âm","[[train]] → “tơ-ranh”","Tập nối từ từ: t-r → tr"],["Thêm “ng” vào nguyên âm mũi","[[bon]] → “bông”","Lưỡi thả lỏng, không chạm vòm"],["Không tròn môi /y/, /ø/","[[du]] → “đu”","Lưỡi “i”, môi “u”"],["Đọc d như “d” tiếng Việt","[[dos]] → “zô”","d tiếng Pháp = “đ”"],["Đọc t như “th”","[[tu]] → “thu”","t tiếng Pháp = “t” tiếng Việt"]]}},
  {h:"Lợi thế của người Việt", ul:["Đã quen chữ Latin và dấu phụ — đọc chữ rất nhanh.","Tiếng Việt có nhiều nguyên âm: /e/, /ɛ/, /o/, /ɔ/ có sẵn tương ứng ê, e, ô, o.","Có âm “nh” = /ɲ/ ([[montagne]]) và “ng” = /ŋ/ ([[parking]]).","Âm “g / gh” xát là điểm khởi đầu tốt cho /ʁ/."]},
  {tip:"Ghi âm mình đọc 10 câu, nhờ một người Pháp (hoặc công cụ nhận dạng giọng nói trong trang này) đánh dấu từ không nhận ra — đó là danh sách luyện cá nhân của bạn."}
 ],
 q:[{k:"mcq", q:"Phụ âm « d » tiếng Pháp gần âm nào của tiếng Việt nhất?", o:["d","đ","gi"], a:1, w:"d tiếng Pháp là âm tắc như “đ”."}]},

{id:"p-shadowing", t:"Shadowing et méthode", vi:"Shadowing và phương pháp luyện giọng", lv:["A2","B1","B2","C1","C2"], cat:"Phương pháp",
 sum:"Quy trình 7 bước, 15 phút mỗi ngày.",
 s:[
  {h:"Quy trình 7 bước", ul:["1. Chọn đoạn ghi âm 30–60 giây có transcript, tốc độ hơi trên mức của bạn.","2. Nghe 3 lần không nhìn chữ.","3. Đọc transcript, đánh dấu nối âm (‿), chỗ ngắt (|), âm tiết nhấn (gạch chân).","4. Đọc to chậm theo transcript, đúng ngữ điệu đã đánh dấu.","5. Shadowing có transcript: nói gần như cùng lúc với băng.","6. Shadowing không transcript.","7. Ghi âm, so với bản gốc, ghi 3 điểm cần sửa vào sổ."]},
  {h:"Nguồn phù hợp", p:"A2–B1: hội thoại giáo trình, Podcast Français Facile, RFI “Journal en français facile” (có transcript). B2–C1: InnerFrench, TV5Monde, France Culture (một số chương trình có transcript). Công cụ: Youglish (nghe một từ trong hàng trăm video), Forvo (phát âm từ của người bản xứ)."},
  {tip:"Shadowing không phải nghe thụ động. Nếu bạn vừa shadowing vừa nghĩ việc khác, bạn chỉ đang lặp âm vô nghĩa. 15 phút tập trung tốt hơn 1 giờ lơ đãng."}
 ],
 q:[]}
];
FR.phonCats = ["Nền tảng","Nguyên âm & phụ âm","Chuỗi lời nói","Ngữ điệu","Phương pháp"];

FR.think = [
{id:"t-vi-fr", t:"Vietnamien et français : deux logiques", vi:"Tiếng Việt và tiếng Pháp: hai logic", lv:["A1","A2","B1"], cat:"Cấu trúc tư duy",
 sum:"Những khác biệt cấu trúc gây ra phần lớn lỗi của người Việt.",
 s:[
  {h:"Bảng đối chiếu", tb:{h:["Tiếng Việt","Tiếng Pháp","Hệ quả khi học"], r:[["Không biến hình, không chia động từ","Động từ chia theo ngôi, thì, thức","Phải tự động hóa việc chia — không thể “để sau”"],["Thời gian bằng trạng từ (đã, đang, sẽ)","Thời gian nằm trong động từ","“đã” không phải lúc nào cũng là passé composé"],["Loại từ (cái, con, chiếc)","Mạo từ + giống bắt buộc","Không có danh từ “trần”"],["Bỏ chủ ngữ khi rõ (“Đi chưa?”)","Chủ ngữ gần như bắt buộc","Luôn có je, tu, il… kể cả khi rõ nghĩa"],["Xưng hô theo quan hệ (anh, chị, em, cháu)","tu / vous theo khoảng cách xã hội","Lịch sự chuyển từ xưng hô sang công thức + conditionnel"],["Câu hỏi bằng tiểu từ (không, à, chưa)","Ngữ điệu, est-ce que, đảo ngữ","Không thêm “non ?” vào cuối mọi câu"],["Bị / được mang sắc thái","Bị động trung tính, hay dùng on","Đừng dịch “được” thành passif mọi lúc"]]}},
  {h:"Điểm chung bất ngờ", p:"Cả hai đều ưa cấu trúc **chủ đề – thuyết minh** trong văn nói: “Quyển sách này, tôi đọc rồi” = [[Ce livre, je l’ai déjà lu.]] Người Việt có thể dùng tách câu (dislocation) của tiếng Pháp rất tự nhiên."}
 ],
 q:[{k:"mcq", q:"“Đi chưa?” (hỏi bạn đã sẵn sàng đi chưa) tự nhiên nhất là:", o:["Allé déjà ?","Tu es prêt ? / On y va ?","Aller pas encore ?"], a:1, w:"Chủ ngữ bắt buộc; nghĩ theo tình huống."}]},

{id:"t-direct", t:"Penser directement en français", vi:"Nghĩ thẳng bằng tiếng Pháp", lv:["A2","B1","B2"], cat:"Cấu trúc tư duy",
 sum:"Đi từ TÌNH HUỐNG đến câu Pháp, không đi từ câu Việt.",
 s:[
  {h:"Bản chất", p:"Dịch trong đầu chậm và sinh lỗi vì bạn đi từ **câu tiếng Việt** → tìm từ tương ứng. Người bản xứ đi từ **tình huống** → khối câu có sẵn. Câu hỏi đúng không phải “câu này dịch thế nào?” mà là “trong tình huống này người Pháp nói gì?”."},
  {h:"Từ tình huống đến câu", tb:{h:["Tình huống","Dịch máy móc","Người Pháp nói"], r:[["Động viên ai trước kỳ thi","~~Essaie fort !~~","Bon courage !"],["Ai đó xin lỗi vì làm phiền","~~Pas de quoi grave~~","Ce n’est rien. / Il n’y a pas de mal."],["Chào khi gặp (thay “ăn cơm chưa?”)","~~Tu as mangé du riz ?~~","Salut, ça va ?"],["Mời ai vào trước","~~Toi entre premier~~","Après vous ! / Je vous en prie."],["Thấy mệt sau giờ làm","~~Je suis très fatigué beaucoup~~","Je suis crevé. / Je n’en peux plus."],["Muốn ai nói chậm lại","~~Parlez lent~~","Vous pourriez parler un peu plus lentement ?"]]}},
  {h:"Kỹ thuật", ul:["Học theo khối (chunks): [[ça me dit]], [[j’ai du mal à]], [[ça vaut le coup]] — cất nguyên khối vào trí nhớ.","Self-talk: mô tả bằng tiếng Pháp việc bạn đang làm, không qua tiếng Việt.","Khi không biết nói: diễn đạt vòng (paraphrase) bằng từ bạn biết, đừng dừng lại tra từ.","Tra Reverso Context / Youglish để thấy người thật dùng cụm từ trong ngữ cảnh."]}
 ],
 q:[{k:"mcq", q:"Bạn của bạn sắp thi. Bạn nói:", o:["Essaie fort !","Bon courage !","Fais fort !"], a:1, w:"Bon courage = cố lên."}]},

{id:"t-organiser", t:"Organiser sa pensée à la française", vi:"Tổ chức ý theo kiểu Pháp", lv:["B1","B2","C1","C2"], cat:"Lập luận",
 sum:"Problématique, dàn ý công bố trước, chuyển đoạn rõ ràng.",
 s:[
  {h:"Bản chất", p:"Trường học Pháp rèn **dissertation** từ cấp ba: mọi bài nghị luận có vấn đề đặt thành câu hỏi (problématique), dàn ý được **công bố trước**, các phần cân đối, chuyển đoạn rõ ràng, kết luận có “mở rộng” (ouverture). Văn hóa Việt chuộng “ý tại ngôn ngoại”; văn hóa Pháp chuộng **logic nói ra thành lời**. Giám khảo DELF/DALF chấm theo kỳ vọng này."},
  {h:"Các kiểu dàn ý", tb:{h:["Kiểu","Cấu trúc","Dùng khi"], r:[["Biện chứng (dialectique)","Luận đề → phản đề → tổng hợp","Câu hỏi “có nên…?”, “đồng ý không?”"],["Phân tích (analytique)","Hiện trạng → nguyên nhân → hệ quả → giải pháp","Vấn đề xã hội"],["Chủ đề (thématique)","Khía cạnh 1 → 2 → 3","Trình bày, so sánh"],["Ưu – nhược (B2)","Lợi ích → hạn chế → quan điểm","Thư, bài diễn đàn"]]}},
  {h:"Câu khung", ex:[["Dans un premier temps, nous verrons que… ; dans un second temps, nous montrerons que…","Trước hết, ta sẽ thấy… ; sau đó, ta sẽ chỉ ra…"],["Si… , il n’en reste pas moins que…","Tuy… , nhưng vẫn đúng là…"],["En définitive, … Reste à savoir si…","Tóm lại, … Vấn đề còn lại là liệu…"]]}
 ],
 q:[{k:"mcq", q:"Phần “ouverture” ở cuối bài là:", o:["nhắc lại mở bài","mở rộng sang một vấn đề liên quan","liệt kê nguồn"], a:1, w:"Kết luận kiểu Pháp thường mở ra một câu hỏi mới."}]},

{id:"t-politesse", t:"Politesse et relations", vi:"Phép lịch sự và quan hệ", lv:["A1","A2","B1"], cat:"Văn hóa giao tiếp",
 sum:"Bonjour trước mọi thứ; tu hay vous; nhận lời khen thế nào.",
 s:[
  {h:"Quy tắc ngầm", ul:["**Bonjour trước mọi yêu cầu**: vào cửa hàng, lên xe buýt, gọi điện, hỏi đường. Hỏi ngay mà không chào bị xem là bất lịch sự — bạn sẽ được phục vụ kém đi.","**tu / vous**: mặc định vous với người lạ, người lớn tuổi, cấp trên. Người trẻ với nhau dùng tu ngay. Khi không chắc, chờ người kia đề nghị: [[On peut se tutoyer ?]]","**La bise**: số lần hôn má khác nhau theo vùng (1 đến 4). Hãy để người kia dẫn.","**Nhận lời khen**: người Việt thường khiêm tốn (“Em còn kém lắm”). Trong tiếng Pháp, chối khen quá mức có thể nghe như thiếu tự tin. Nói: [[Merci, c’est gentil !]]"]},
  {h:"Tranh luận là chuyện bình thường", p:"Ở Pháp, phản đối thẳng ([[Je ne suis pas d’accord]]) trong một cuộc thảo luận **không** bị coi là thô lỗ; tranh luận là một hoạt động xã hội. Im lặng để giữ hòa khí đôi khi bị hiểu là không có ý kiến."},
  {h:"Ví dụ", ex:[["Bonjour Madame, je voudrais une baguette, s’il vous plaît.","Chào bà, cho tôi một ổ bánh mì."],["Ton français est excellent ! — Merci, c’est gentil, j’y travaille.","Tiếng Pháp của bạn tuyệt quá! — Cảm ơn, bạn tốt quá, mình đang cố gắng."]]}
 ],
 q:[{k:"mcq", q:"Bạn vào một tiệm bánh ở Pháp. Câu đầu tiên:", o:["Une baguette !","Bonjour !","Excusez-moi, une baguette."], a:1, w:"Luôn chào trước."}]},

{id:"t-nuance", t:"Litote, ironie et second degré", vi:"Nói giảm, mỉa mai, ẩn ý", lv:["B2","C1","C2"], cat:"Văn hóa giao tiếp",
 sum:"Người Pháp thường nói ít hơn điều họ nghĩ — hoặc nói ngược lại.",
 s:[
  {h:"Litote — nói giảm để nói nhiều", tb:{h:["Câu nói","Nghĩa thật"], r:[["Ce n’est pas terrible.","Dở, không hay."],["Pas mal !","Khá tốt đấy! (khen)"],["Ce n’est pas faux.","Bạn nói đúng (đôi khi mỉa)."],["Je ne dis pas non.","Có, tôi muốn."],["Il n’est pas bête.","Anh ấy thông minh."],["Ce n’est pas donné.","Đắt đấy."]]}},
  {h:"Mỉa mai (antiphrase)", ex:[["Super, il pleut encore !","Tuyệt thật, lại mưa nữa! (= chán)"],["Bonjour l’ambiance !","Không khí vui ghê! (= căng thẳng)"],["Merci du cadeau !","Cảm ơn món quà nhé! (= thật phiền)"]]},
  {tip:"Ngữ điệu và nét mặt báo hiệu mỉa mai. Khi đọc, dấu hiệu là sự đối lập giữa từ ngữ và tình huống. Đây là kỹ năng then chốt ở phần đọc hiểu C1–C2."}
 ],
 q:[{k:"mcq", q:"« Le film ? Pas terrible. » nghĩa là:", o:["Phim rất hay","Phim không hay","Phim đáng sợ"], a:1, w:"pas terrible = không hay."}]},

{id:"t-registre", t:"Adapter son discours", vi:"Điều chỉnh lời nói theo người nghe", lv:["B1","B2","C1"], cat:"Văn hóa giao tiếp",
 sum:"Cùng một yêu cầu, bốn cách nói cho bốn người nhận.",
 s:[
  {h:"Một ý — bốn văn phong", p:"Tình huống: bạn cần lùi hạn nộp một tài liệu thêm hai ngày."},
  {h:"Bốn phiên bản", tb:{h:["Người nhận","Câu"], r:[["Bạn thân (tin nhắn)","Dis, je peux te l’envoyer jeudi plutôt ? Je suis débordé."],["Đồng nghiệp","Est-ce que ça te dérange si je te l’envoie jeudi ? J’ai pris un peu de retard."],["Cấp trên (email)","Serait-il possible de vous transmettre le document jeudi ? J’aurais besoin de deux jours supplémentaires pour le finaliser."],["Cơ quan hành chính (thư)","Je me permets de solliciter un délai supplémentaire de deux jours pour la remise du dossier, en raison de…"]]}},
  {h:"Công cụ điều chỉnh", ul:["Ngôi xưng: tu / vous.","Thức: présent → conditionnel → động từ “solliciter”.","Câu hỏi: ngữ điệu → est-ce que → đảo ngữ.","Từ vựng: débordé (thân mật) → pris du retard → finaliser → en raison de."]}
 ],
 q:[{k:"mcq", q:"Câu phù hợp nhất với email gửi cấp trên:", o:["Je peux te l’envoyer jeudi ?","Serait-il possible de vous le transmettre jeudi ?","Jeudi, ça passe ?"], a:1, w:"vous + conditionnel + đảo ngữ."}]},

{id:"t-implicite", t:"Références culturelles", vi:"Ẩn ý và tham chiếu văn hóa", lv:["C1","C2"], cat:"Văn hóa giao tiếp",
 sum:"Những tham chiếu người Pháp dùng hằng ngày mà từ điển không giải thích.",
 s:[
  {h:"Tham chiếu thường gặp", tb:{h:["Cách nói","Ý nghĩa"], r:[["C’est la madeleine de Proust.","Một thứ gợi lại ký ức tuổi thơ (từ tiểu thuyết của Proust)."],["Métro, boulot, dodo.","Cuộc sống đơn điệu: đi tàu – làm – ngủ."],["Faire le pont.","Nghỉ thêm ngày nối giữa ngày lễ và cuối tuần."],["La rentrée.","Thời điểm đầu tháng 9: đi học, đi làm, chính trị trở lại."],["Un Tanguy.","Người trưởng thành vẫn ở với bố mẹ (từ một bộ phim năm 2001)."],["Les Trente Glorieuses.","Ba mươi năm tăng trưởng sau Thế chiến II."],["C’est la Bérézina.","Thảm bại (từ trận vượt sông Bérézina năm 1812)."],["Ils sont fous, ces Romains !","Câu trong truyện tranh Astérix, dùng đùa khi thấy ai đó kỳ quặc."]]}},
  {tip:"Ghi một “sổ văn hóa”: mỗi lần gặp một tham chiếu bạn không hiểu trên báo hay phim, ghi lại và tra. Đây là phần cách biệt C1 với C2."}
 ],
 q:[{k:"mcq", q:"« Je fais le pont vendredi » nghĩa là:", o:["Tôi xây cầu thứ Sáu","Tôi nghỉ thứ Sáu để nối kỳ nghỉ","Tôi làm thêm giờ thứ Sáu"], a:1, w:"faire le pont = nghỉ ngày nối."}]}
];
FR.thinkCats = ["Cấu trúc tư duy","Lập luận","Văn hóa giao tiếp"];
