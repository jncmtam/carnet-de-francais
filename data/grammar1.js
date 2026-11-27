/* Ngữ pháp A1–A2. Cú pháp nội dung: **đậm**, _nghiêng_, [[câu tiếng Pháp]], ~~dạng sai~~ */
window.FR = window.FR || {};
FR.grammar = (FR.grammar || []).concat([
{id:"g-articles", t:"Le genre et les articles", vi:"Giống, số và mạo từ", lv:["A1"], cat:"Danh từ & tính từ",
 sum:"Mọi danh từ đều có giống; mạo từ là nơi tiếng Pháp mã hóa xác định / không xác định / một phần.",
 s:[
  {h:"Bản chất & logic", p:"Mọi danh từ tiếng Pháp đều mang giống đực hoặc cái, kể cả đồ vật ([[la table]], [[le bureau]]). Giống phần lớn **không có lý do ngữ nghĩa**, nên chỉ có một cách học: học danh từ **kèm mạo từ**. Mạo từ là chỗ tiếng Pháp mã hóa thông tin mà tiếng Việt diễn đạt bằng “cái, con, những” hoặc để trống: đã xác định (le), chưa xác định (un), một phần của một khối (du)."},
  {h:"Bảng mạo từ", tb:{h:["","Giống đực","Giống cái","Số nhiều"], r:[["Xác định","le (l’)","la (l’)","les"],["Không xác định","un","une","des"],["Bộ phận","du (de l’)","de la (de l’)","des"]]}},
  {h:"Hậu tố gợi ý giống", ul:["Thường giống cái: **-tion, -sion, -té, -ure, -ence, -ance, -ette, -ade**: [[la nation]], [[la liberté]], [[la culture]].","Thường giống đực: **-ment, -age, -isme, -eau, -oir, -al**: [[le moment]], [[le fromage]], [[le bateau]].","Ngoại lệ cần thuộc: [[la plage]], [[la page]], [[l’image]] (f), [[la cage]], [[l’eau]] (f), [[la peau]]."]},
  {h:"Ví dụ", ex:[["J’ai un frère et une sœur.","Tôi có một anh (em) trai và một chị (em) gái."],["Le chat de ma voisine est noir.","Con mèo của bà hàng xóm tôi màu đen."],["J’aime le café, mais le soir je ne bois pas de café.","Tôi thích cà phê, nhưng buổi tối tôi không uống cà phê."]]},
  {h:"Lỗi thường gặp", err:[["J’aime chats.","J’aime les chats.","Tiếng Pháp hầu như không để danh từ “trần”; nói chung chung về một loại → le / la / les."],["Je suis étudiant de français.","J’étudie le français. / Je suis étudiant en français.","Ngành học đi với en; môn học nói chung cần mạo từ xác định."]]},
  {tip:"Ghi từ mới luôn kèm mạo từ, và tô màu theo giống (ví dụ xanh = đực, đỏ = cái). Khi nghe người Pháp nói, để ý [[un]] / [[une]] — đó là cách nhớ giống nhanh nhất."}
 ],
 q:[{k:"mcq", q:"___ voiture de Paul est rouge.", o:["Le","La","Les"], a:1, w:"voiture là danh từ giống cái."},
    {k:"mcq", q:"Je n’aime pas ___ thé.", o:["le","du","de"], a:0, w:"aimer / adorer / détester nói về sở thích chung → mạo từ xác định, và mạo từ xác định KHÔNG đổi thành de sau phủ định."}]},

{id:"g-present", t:"Le présent de l’indicatif", vi:"Thì hiện tại", lv:["A1"], cat:"Động từ & thì",
 sum:"Một thì hiện tại cho cả “thường”, “đang” và tương lai đã định.",
 s:[
  {h:"Bản chất & logic", p:"Présent bao trùm ba nghĩa mà tiếng Việt diễn đạt bằng trạng từ: thói quen (“thường”), việc đang diễn ra (“đang”) và tương lai đã lên kế hoạch ([[Je pars demain.]]). Không có thì tiếp diễn riêng như tiếng Anh; muốn nhấn mạnh “đang” thì dùng [[être en train de]] + nguyên mẫu. Một việc bắt đầu trong quá khứ và **vẫn còn tiếp diễn** cũng dùng présent + **depuis**."},
  {h:"Ba nhóm động từ", ul:["Nhóm 1 (-er), ví dụ parler: parle, parles, parle, parlons, parlez, parlent — 4 dạng đầu và dạng cuối **phát âm giống nhau** [paʁl].","Nhóm 2 (-ir có -iss-), ví dụ finir: finis, finis, finit, finissons, finissez, finissent.","Nhóm 3 — bất quy tắc, học thuộc 15 động từ dùng nhiều nhất: être, avoir, aller, faire, venir, prendre, pouvoir, vouloir, devoir, savoir, dire, voir, mettre, partir, sortir."]},
  {h:"Bốn động từ trụ cột", tb:{h:["","être","avoir","aller","faire"], r:[["je / j’","suis","ai","vais","fais"],["tu","es","as","vas","fais"],["il / elle / on","est","a","va","fait"],["nous","sommes","avons","allons","faisons"],["vous","êtes","avez","allez","faites"],["ils / elles","sont","ont","vont","font"]]}},
  {h:"Ví dụ", ex:[["Je travaille dans une banque.","Tôi làm việc ở một ngân hàng."],["Qu’est-ce que tu fais ? — Je suis en train de cuisiner.","Bạn đang làm gì đấy? — Mình đang nấu ăn."],["J’habite à Lyon depuis trois ans.","Tôi sống ở Lyon được ba năm rồi (và vẫn đang sống)."]]},
  {h:"Lỗi thường gặp", err:[["Je suis habite à Hanoï.","J’habite à Hanoï.","Không thêm être trước một động từ khác — lỗi do dịch “tôi là…”."],["J’ai habité à Lyon depuis trois ans.","J’habite à Lyon depuis trois ans.","Còn tiếp diễn → présent + depuis (khác tiếng Anh “have lived”)."]]},
  {h:"Sách vở và đời thường", nat:[["Nous allons au cinéma.","On va au ciné.","khẩu ngữ","Trong hội thoại, on thay nous gần như hoàn toàn; động từ chia ngôi 3 số ít."]]}
 ],
 q:[{k:"fill", q:"Nous ___ (finir) à 18 heures.", a:["finissons"], w:"Nhóm 2: nous finissons."},
    {k:"mcq", q:"Ils ___ (prendre) le métro.", o:["prenent","prennent","prendent"], a:1, w:"prendre: ils prennent (hai chữ n)."},
    {k:"fill", q:"Vous ___ (faire) quoi ce soir ?", a:["faites"], w:"faire: vous faites — một trong ba động từ có đuôi -tes (êtes, faites, dites)."}]},

{id:"g-negation", t:"La négation", vi:"Câu phủ định", lv:["A1"], cat:"Cấu trúc câu",
 sum:"ne … pas kẹp động từ; phần thứ hai mang nghĩa; ngoài đời “ne” thường rơi.",
 s:[
  {h:"Bản chất & logic", p:"Phủ định tiếng Pháp **kẹp** động từ chia bằng hai phần: ne … pas. Phần thứ hai mới mang nghĩa (pas, plus, jamais, rien, personne). Trong văn nói, “ne” thường bị bỏ — chính “pas” gánh nghĩa phủ định. Trong văn viết và bài thi, luôn giữ “ne”."},
  {h:"Các dạng phủ định", tb:{h:["Cấu trúc","Nghĩa","Ví dụ"], r:[["ne … pas","không","Je ne fume pas."],["ne … plus","không … nữa","Je ne fume plus."],["ne … jamais","không bao giờ","Il ne ment jamais."],["ne … rien","không … gì","Je ne vois rien."],["ne … personne","không … ai","Il n’y a personne."],["ne … que","CHỈ (không phải phủ định!)","Je n’ai que dix euros."]]}},
  {h:"Quy tắc “pas de”", p:"Sau phủ định, un / une / des / du / de la → **de (d’)**: [[J’ai une voiture]] → [[Je n’ai pas de voiture]]. Ngoại lệ: sau être giữ nguyên ([[Ce n’est pas un problème]]), và mạo từ xác định không đổi ([[Je n’aime pas le café]])."},
  {h:"Lỗi thường gặp", err:[["Je n’ai pas une voiture.","Je n’ai pas de voiture.","Mạo từ không xác định → de sau phủ định."],["Je ne mange pas rien.","Je ne mange rien.","Không cộng pas với rien / jamais / personne."]]},
  {h:"Sách vở và đời thường", nat:[["Je ne sais pas.","Chais pas. [ʃɛpa]","khẩu ngữ",""],["Il n’y a pas de problème.","Y a pas de souci.","khẩu ngữ",""]]}
 ],
 q:[{k:"mcq", q:"J’ai des frères. → Phủ định:", o:["Je n’ai pas des frères.","Je n’ai pas de frères.","Je n’ai des frères pas."], a:1, w:"des → de sau phủ định."},
    {k:"mcq", q:"« Je n’ai que deux heures » nghĩa là:", o:["Tôi không có hai tiếng.","Tôi chỉ có hai tiếng.","Tôi có hơn hai tiếng."], a:1, w:"ne … que = chỉ."}]},

{id:"g-questions", t:"Poser des questions", vi:"Đặt câu hỏi", lv:["A1"], cat:"Cấu trúc câu",
 sum:"Ba cách hỏi ứng với ba văn phong — dùng sai văn phong là nghe như sách.",
 s:[
  {h:"Bản chất & logic", p:"Ba cách hỏi tương ứng ba tầng văn phong. Người học hay dùng **đảo ngữ** ở mọi nơi vì sách dạy nó là “đúng” — kết quả là nghe như văn bản hành chính. Hãy chọn theo hoàn cảnh."},
  {h:"Ba cách hỏi", tb:{h:["Văn phong","Có / không","Có từ để hỏi"], r:[["Nói thân mật","Tu viens ?","Tu vas où ?"],["Trung tính","Est-ce que tu viens ?","Où est-ce que tu vas ?"],["Trang trọng / viết","Viens-tu ?","Où vas-tu ?"]]}},
  {h:"Từ để hỏi", ul:["qui (ai), que / quoi (gì), où (đâu), quand (khi nào), comment (thế nào), combien (bao nhiêu), pourquoi (tại sao).","quel / quelle / quels / quelles hòa hợp với danh từ: [[Quelle heure est-il ?]]","Đảo ngữ với il / elle khi động từ tận cùng bằng nguyên âm: thêm -t-: [[Parle-t-il français ?]] [[A-t-elle fini ?]]"]},
  {h:"Ví dụ", ex:[["Tu fais quoi ce week-end ?","Cuối tuần bạn làm gì?","khẩu ngữ"],["Quelle heure est-il ?","Mấy giờ rồi?"],["Pourriez-vous m’indiquer la gare ?","Ông/bà có thể chỉ giúp tôi đường ra ga không?","trang trọng"]]},
  {h:"Lỗi thường gặp", err:[["Qu’est-ce que c’est ton nom ?","Comment tu t’appelles ? / Quel est ton nom ?","Dịch từng chữ “tên bạn là gì”."],["Où tu habites est-ce que ?","Où est-ce que tu habites ? / Tu habites où ?","est-ce que đứng ngay sau từ để hỏi."]]}
 ],
 q:[{k:"mcq", q:"Câu nào trang trọng nhất?", o:["Vous partez quand ?","Quand est-ce que vous partez ?","Quand partez-vous ?"], a:2, w:"Đảo ngữ = văn phong trang trọng."},
    {k:"fill", q:"___ livres as-tu lus cet été ? (quel)", a:["Quels"], w:"livres giống đực số nhiều → quels."}]},

{id:"g-adjectifs", t:"Les adjectifs : accord et place", vi:"Tính từ: hòa hợp và vị trí", lv:["A1","A2"], cat:"Danh từ & tính từ",
 sum:"Tính từ theo giống – số của danh từ; đa số đứng sau, nhóm ngắn đứng trước, vị trí có thể đổi nghĩa.",
 s:[
  {h:"Bản chất & logic", p:"Tính từ **đi theo** danh từ về giống và số. Vị trí: đa số đứng **sau** danh từ — giống tiếng Việt ([[une voiture rouge]] = một chiếc xe đỏ). Một nhóm ngắn, rất thông dụng đứng **trước**: quy tắc BAGS — Beauty (beau, joli), Age (jeune, vieux, nouveau), Goodness (bon, mauvais), Size (grand, petit, gros)."},
  {h:"Cách tạo giống cái", ul:["Thường + e: grand → grande (lúc này phụ âm cuối được đọc: [gʁɑ̃] → [gʁɑ̃d]).","-eux → -euse; -if → -ive; -el → -elle; -en → -enne; -er → -ère.","Bất quy tắc: beau / belle (bel trước nguyên âm: [[un bel homme]]), vieux / vieille (vieil), nouveau / nouvelle (nouvel)."]},
  {h:"Vị trí đổi nghĩa", tb:{h:["Trước danh từ","Sau danh từ"], r:[["un grand homme — một vĩ nhân","un homme grand — một người cao"],["mon ancien professeur — thầy cũ của tôi","une maison ancienne — một ngôi nhà cổ"],["ma propre chambre — phòng riêng của tôi","une chambre propre — một căn phòng sạch"],["un pauvre homme — người đáng thương","un homme pauvre — người nghèo"],["un cher ami — người bạn thân thiết","un repas cher — bữa ăn đắt"]]}},
  {h:"Lỗi thường gặp", err:[["une maison grande","une grande maison","grand thuộc nhóm đứng trước."],["un beau ami","un bel ami","beau → bel trước nguyên âm để nối âm."]]}
 ],
 q:[{k:"mcq", q:"C’est un ___ hôtel.", o:["beau","bel","belle"], a:1, w:"hôtel giống đực, bắt đầu bằng h câm → bel."},
    {k:"mcq", q:"« un ancien élève » nghĩa là:", o:["một học sinh lớn tuổi","một cựu học sinh","một học sinh cổ hủ"], a:1, w:"ancien đứng trước = cũ, cựu."}]},

{id:"g-possessifs", t:"Possessifs et démonstratifs", vi:"Sở hữu và chỉ định", lv:["A1"], cat:"Danh từ & tính từ",
 sum:"Tính từ sở hữu hòa hợp với VẬT được sở hữu, không phải với người sở hữu.",
 s:[
  {h:"Bản chất & logic", p:"[[sa mère]] có thể là mẹ của anh ấy HOẶC của cô ấy: tính từ sở hữu hòa hợp với **danh từ đi sau** (mère là giống cái), không phải với người sở hữu. Người đã học tiếng Anh (his / her) rất hay nhầm điểm này."},
  {h:"Bảng tính từ sở hữu", tb:{h:["Người sở hữu","Đực","Cái","Số nhiều"], r:[["je","mon","ma","mes"],["tu","ton","ta","tes"],["il / elle","son","sa","ses"],["nous","notre","notre","nos"],["vous","votre","votre","vos"],["ils / elles","leur","leur","leurs"]]}},
  {h:"Quy tắc âm thanh", ul:["Trước danh từ giống cái bắt đầu bằng nguyên âm: ma → mon ([[mon amie]], [[mon école]]) để tránh hai nguyên âm liền nhau.","Chỉ định: ce (đực), cet (đực trước nguyên âm: [[cet homme]]), cette (cái), ces (số nhiều). Thêm -ci / -là để phân biệt gần / xa."]},
  {h:"Ví dụ", ex:[["Paul aime sa sœur.","Paul thương em gái của anh ấy."],["Marie appelle son père.","Marie gọi điện cho bố cô ấy."],["Cette robe-ci ou cette robe-là ?","Chiếc váy này hay chiếc kia?"]]},
  {h:"Lỗi thường gặp", err:[["Marie aime sa père.","Marie aime son père.","Hòa hợp với père (đực), không với Marie."],["ma amie","mon amie","Tránh hai nguyên âm liền nhau."]]}
 ],
 q:[{k:"fill", q:"Elle a perdu ___ portefeuille. (son / sa)", a:["son"], w:"portefeuille giống đực → son."},
    {k:"mcq", q:"___ arbre est très vieux.", o:["Ce","Cet","Cette"], a:1, w:"arbre giống đực, bắt đầu bằng nguyên âm → cet."}]},

{id:"g-lieux", t:"Prépositions de lieu et noms de pays", vi:"Giới từ nơi chốn và tên nước", lv:["A1"], cat:"Giới từ & liên từ",
 sum:"à + thành phố; en + nước giống cái; au + nước giống đực; aux + số nhiều; chez + người.",
 s:[
  {h:"Bản chất & logic", p:"Giới từ trước tên nước phụ thuộc vào **giống của tên nước** — lại là chuyện giống! Phần lớn nước tận cùng bằng -e là giống cái."},
  {h:"Bảng tổng hợp", tb:{h:["Loại","ở / đến","từ"], r:[["Thành phố","à Paris","de Paris"],["Nước giống cái","en France","de France"],["Nước giống đực","au Viêt Nam, au Japon","du Viêt Nam"],["Nước số nhiều","aux États-Unis","des États-Unis"],["Nước giống đực bắt đầu bằng nguyên âm","en Iran","d’Iran"]]}},
  {h:"Cần nhớ", ul:["chez + người: [[chez moi]], [[chez le médecin]].","Ngoại lệ: le Mexique, le Cambodge, le Mozambique là giống đực dù tận cùng -e → au Mexique, au Cambodge.","à + le = au; à + les = aux; de + le = du; de + les = des (mạo từ rút gọn)."]},
  {h:"Ví dụ", ex:[["Je viens du Viêt Nam, j’habite en France.","Tôi đến từ Việt Nam, tôi sống ở Pháp."],["Je vais chez le dentiste.","Tôi đi nha sĩ."]]},
  {h:"Lỗi thường gặp", err:[["Je vais à France.","Je vais en France.","à chỉ dùng cho thành phố."],["Je vais au médecin.","Je vais chez le médecin.","Đến chỗ một người → chez."]]}
 ],
 q:[{k:"mcq", q:"Il travaille ___ Japon.", o:["en","au","à"], a:1, w:"le Japon giống đực."},
    {k:"mcq", q:"Nous partons ___ États-Unis.", o:["aux","en","au"], a:0, w:"Số nhiều → aux."}]},

{id:"g-partitif", t:"L’article partitif et les quantités", vi:"Mạo từ bộ phận và số lượng", lv:["A1","A2"], cat:"Danh từ & tính từ",
 sum:"du / de la cho “một ít” của một khối; sau từ chỉ lượng dùng de.",
 s:[
  {h:"Bản chất & logic", p:"Người Pháp phân biệt vật đếm được và “khối” không đếm được: [[du pain]] (một ít bánh mì), [[de l’eau]]. Mạo từ bộ phận nói “một phần không xác định của một khối”. Tiếng Việt không đánh dấu điều này, nên người Việt hay bỏ trống mạo từ."},
  {h:"Quy tắc", ul:["Sau từ chỉ lượng → de: beaucoup de, un peu de, assez de, trop de, un kilo de, une bouteille de.","Phân biệt: [[J’aime le chocolat]] (sở thích chung, xác định) / [[Je mange du chocolat]] (ăn một ít, bộ phận)."]},
  {h:"Ví dụ", ex:[["Tu veux du café ?","Bạn uống chút cà phê không?"],["J’achète un kilo de tomates et de la farine.","Tôi mua một ký cà chua và ít bột mì."]]},
  {h:"Lỗi thường gặp", err:[["beaucoup des amis","beaucoup d’amis","Sau trạng từ chỉ lượng dùng de."],["Je bois le vin au dîner. (ý: thường uống chút rượu)","Je bois du vin au dîner.","Uống một lượng → bộ phận."]]}
 ],
 q:[{k:"mcq", q:"Il y a ___ lait dans le frigo ?", o:["de la","du","des"], a:1, w:"lait giống đực → du."},
    {k:"mcq", q:"Elle a beaucoup ___ patience.", o:["de la","de","des"], a:1, w:"beaucoup + de."}]},

{id:"g-futur-proche", t:"Futur proche et passé récent", vi:"Tương lai gần và quá khứ gần", lv:["A1"], cat:"Động từ & thì",
 sum:"aller + nguyên mẫu (sắp / sẽ); venir de + nguyên mẫu (vừa mới).",
 s:[
  {h:"Bản chất & logic", p:"Hai cấu trúc “dễ” nhất để nói tương lai và quá khứ khi chưa học các thì khác. Trong văn nói, người Pháp dùng futur proche còn nhiều hơn futur simple."},
  {h:"Ví dụ", ex:[["Je vais appeler ma mère ce soir.","Tối nay tôi sẽ gọi cho mẹ."],["Le train vient de partir.","Tàu vừa mới chạy."],["Attention, tu vas tomber !","Cẩn thận, bạn sắp ngã kìa!"]]},
  {h:"Lỗi thường gặp", err:[["Je viens de manger dans une heure.","Je vais manger dans une heure.","venir de = vừa mới, không đi với mốc tương lai."]]},
  {h:"Sách vở và đời thường", nat:[["Je partirai demain.","Je pars demain. / Je vais partir demain.","thông dụng","Kế hoạch đã định → présent hoặc futur proche."]]}
 ],
 q:[{k:"fill", q:"Attends, je ___ finir mon café. (aller)", a:["vais"], w:"je vais + nguyên mẫu."},
    {k:"mcq", q:"« Elle vient d’arriver » nghĩa là:", o:["Cô ấy sắp đến","Cô ấy vừa đến","Cô ấy đến từ đó"], a:1, w:"venir de + nguyên mẫu = vừa mới."}]},

{id:"g-passe-compose", t:"Le passé composé", vi:"Thì quá khứ kép", lv:["A2"], cat:"Động từ & thì",
 sum:"Sự việc đã hoàn tất: avoir / être + phân từ quá khứ.",
 s:[
  {h:"Bản chất & logic", p:"Passé composé trình bày sự việc như **một điểm đã khép lại** trên trục thời gian. Cấu tạo: avoir / être ở présent + participe passé. Dùng **être** với khoảng 14 động từ chỉ chuyển động hoặc thay đổi trạng thái và với **mọi động từ phản thân**."},
  {h:"Động từ đi với être", ul:["aller, venir, arriver, partir, entrer, sortir, monter, descendre, naître, mourir, rester, tomber, retourner, passer (nghĩa “đi qua”) và các từ phái sinh: devenir, revenir, rentrer…","Với être, phân từ hòa hợp với chủ ngữ: [[Elle est partie.]] [[Nous sommes arrivés.]]","Khi có bổ ngữ trực tiếp, sortir / monter / descendre / passer / rentrer đổi sang avoir: [[Je suis sorti.]] / [[J’ai sorti la poubelle.]]"]},
  {h:"Phân từ quá khứ bất quy tắc", tb:{h:["Nguyên mẫu","Phân từ","Nguyên mẫu","Phân từ"], r:[["être","été","avoir","eu"],["faire","fait","prendre","pris"],["mettre","mis","dire","dit"],["voir","vu","venir","venu"],["pouvoir","pu","vouloir","voulu"],["devoir","dû","savoir","su"],["naître","né","mourir","mort"],["ouvrir","ouvert","écrire","écrit"]]}},
  {h:"Ví dụ", ex:[["Hier, j’ai vu un film génial.","Hôm qua tôi xem một bộ phim tuyệt hay."],["Elles sont arrivées en retard.","Các cô ấy đến muộn."],["Il a monté les valises. / Il est monté au cinquième étage.","Anh ấy mang vali lên. / Anh ấy đi lên tầng năm."]]},
  {h:"Lỗi thường gặp", err:[["J’ai resté chez moi.","Je suis resté chez moi.","rester dùng être."],["Elle est allé au marché.","Elle est allée au marché.","Hòa hợp với chủ ngữ giống cái."]]}
 ],
 q:[{k:"mcq", q:"Nous ___ au restaurant samedi.", o:["avons allé","sommes allés","sommes allé"], a:1, w:"aller → être, hòa hợp số nhiều."},
    {k:"fill", q:"Elle ___ (naître) en 1998.", a:["est née"], w:"naître → être, hòa hợp giống cái."},
    {k:"mcq", q:"Il ___ ses clés dans le taxi.", o:["est oublié","a oublié","a oubliée"], a:1, w:"oublier → avoir; COD đứng sau nên không hòa hợp."}]},

{id:"g-imparfait", t:"Imparfait ou passé composé ?", vi:"Imparfait hay passé composé?", lv:["A2","B1"], cat:"Động từ & thì",
 sum:"Imparfait là phông nền, passé composé là hành động nổi lên trên nền.",
 s:[
  {h:"Bản chất & logic", p:"Hãy nghĩ như quay phim. **Imparfait là phông nền**: bối cảnh, mô tả, thói quen, trạng thái kéo dài, việc “đang… thì”. **Passé composé là hành động** nổi lên trên nền đó: biến cố có điểm đầu, điểm cuối. Câu hỏi đúng không phải “kéo dài bao lâu?” mà là “đây là khung cảnh hay là biến cố?”."},
  {h:"Cấu tạo imparfait", p:"Gốc của “nous” ở présent + -ais, -ais, -ait, -ions, -iez, -aient: nous finissons → je finissais. Ngoại lệ duy nhất: être → j’étais."},
  {h:"Khi nào dùng imparfait", ul:["Mô tả: [[Il faisait beau, la rue était calme.]]","Thói quen trong quá khứ: [[Chaque été, nous allions à Đà Lạt.]]","Việc đang diễn ra thì bị cắt ngang: [[Je dormais quand le téléphone a sonné.]]","Lịch sự hoặc gợi ý: [[Je voulais vous demander…]] [[Si on allait au cinéma ?]]"]},
  {h:"Ví dụ", ex:[["Quand j’étais petit, je jouais au foot tous les jours.","Hồi nhỏ, ngày nào tôi cũng đá bóng."],["Il pleuvait, alors nous sommes restés à la maison.","Trời mưa nên chúng tôi ở nhà."],["Je regardais la télé quand tu as appelé.","Tôi đang xem TV thì bạn gọi."]]},
  {h:"Lỗi thường gặp", err:[["Hier, il a fait beau et les oiseaux ont chanté. (khi tả khung cảnh)","Hier, il faisait beau et les oiseaux chantaient.","Mô tả bối cảnh → imparfait."],["J’ai été fatigué toute la soirée. (trạng thái nền)","J’étais fatigué toute la soirée.","Trạng thái nền → imparfait. Nhưng “J’ai été malade pendant trois jours” (một khoảng đóng) vẫn đúng."]]}
 ],
 q:[{k:"mcq", q:"Quand je suis arrivé, il ___.", o:["a plu","pleuvait","pleut"], a:1, w:"Bối cảnh khi sự kiện xảy ra → imparfait."},
    {k:"mcq", q:"Soudain, quelqu’un ___ à la porte.", o:["frappait","a frappé","frappe"], a:1, w:"“Soudain” báo hiệu một biến cố → passé composé."},
    {k:"fill", q:"Avant, nous ___ (habiter) à Huế.", a:["habitions"], w:"Thói quen / trạng thái quá khứ → imparfait."}]},

{id:"g-cod-coi", t:"Pronoms COD et COI", vi:"Đại từ bổ ngữ trực tiếp và gián tiếp", lv:["A2"], cat:"Đại từ",
 sum:"le / la / les thay bổ ngữ trực tiếp; lui / leur thay “à + người”; đứng trước động từ.",
 s:[
  {h:"Bản chất & logic", p:"Đại từ giúp không lặp danh từ — một dấu hiệu lớn của tiếng Pháp tự nhiên. COD thay cho bổ ngữ trực tiếp (không có giới từ): le, la, l’, les. COI thay cho **à + người**: lui, leur. Vị trí: **trước động từ chia** — khác cả tiếng Việt lẫn tiếng Anh."},
  {h:"Bảng đại từ", tb:{h:["Ngôi","COD","COI"], r:[["1 số ít","me (m’)","me (m’)"],["2 số ít","te (t’)","te (t’)"],["3 số ít","le / la (l’)","lui"],["1 số nhiều","nous","nous"],["2 số nhiều","vous","vous"],["3 số nhiều","les","leur"]]}},
  {h:"Vị trí", ul:["[[Je vois Marie]] → [[Je la vois]]. [[Je parle à Marie]] → [[Je lui parle]].","Thì kép: [[Je l’ai vue]] — phân từ hòa hợp với COD đứng trước.","Động từ + nguyên mẫu: đại từ đứng trước nguyên mẫu: [[Je vais le faire.]]","Mệnh lệnh khẳng định: đại từ đứng sau, nối gạch: [[Appelle-la !]] [[Dis-lui !]]"]},
  {h:"Ví dụ", ex:[["Tu connais ce film ? — Oui, je l’ai vu deux fois.","Bạn biết phim này không? — Có, mình xem hai lần rồi."],["J’ai téléphoné à mes parents : je leur ai annoncé la nouvelle.","Tôi gọi cho bố mẹ: tôi báo tin cho họ."]]},
  {h:"Lỗi thường gặp", err:[["Je vois la.","Je la vois.","Đại từ đứng trước động từ."],["Je leurs parle.","Je leur parle.","Đại từ leur không bao giờ thêm -s (khác tính từ sở hữu leurs)."],["Je lui aime.","Je l’aime.","aimer quelqu’un: bổ ngữ trực tiếp → COD."]]}
 ],
 q:[{k:"mcq", q:"Tu as écrit à Paul ? — Oui, je ___ ai écrit.", o:["l’","lui","le"], a:1, w:"écrire à quelqu’un → COI lui."},
    {k:"mcq", q:"Ces chaussures ? Je ___ ai achetées hier.", o:["les","leur","lui"], a:0, w:"acheter quelque chose → COD les (và phân từ hòa hợp: achetées)."},
    {k:"fill", q:"Les clés ? Je ne ___ trouve pas !", a:["les"], w:"trouver quelque chose → COD."}]},

{id:"g-y-en", t:"Les pronoms Y et EN", vi:"Đại từ Y và EN", lv:["A2","B1"], cat:"Đại từ",
 sum:"y thay “à + vật / nơi chốn”; en thay “de + …” hoặc danh từ chỉ lượng.",
 s:[
  {h:"Bản chất & logic", p:"**y** thay cho “à + vật / nơi chốn” (ở đó, vào việc đó); **en** thay cho “de + …” hoặc danh từ có mạo từ bộ phận / số lượng (của nó, một ít, từ đó). Hai đại từ này làm câu Pháp “gọn” — người học hay né chúng, và câu trở nên nặng nề."},
  {h:"Cách dùng", ul:["[[Tu vas à Paris ? — Oui, j’y vais.]]","[[Tu penses à ton examen ? — Oui, j’y pense.]]","[[Tu veux du thé ? — Oui, j’en veux.]]","[[Tu as combien de frères ? — J’en ai deux.]]","Với người: [[Je pense à ma mère]] → [[Je pense à elle]] (không dùng y)."]},
  {h:"Ví dụ", ex:[["On y va ?","Mình đi chứ?","khẩu ngữ"],["Des problèmes ? Il y en a toujours.","Vấn đề à? Lúc nào chẳng có."],["Je m’en occupe.","Để tôi lo việc đó."]]},
  {h:"Sách vở và đời thường", nat:[["Oui, il y a des pommes.","Oui, il y en a.","tự nhiên","Không lặp danh từ."],["Je ne sais pas.","J’en sais rien.","khẩu ngữ, nhấn mạnh",""]]},
  {h:"Lỗi thường gặp", err:[["J’ai deux. (trả lời Tu as combien de frères ?)","J’en ai deux.","Con số không đứng một mình — phải có en."]]}
 ],
 q:[{k:"mcq", q:"Tu bois du café le matin ? — Oui, j’___ bois.", o:["y","en","le"], a:1, w:"du café → en."},
    {k:"mcq", q:"Vous allez au marché ? — Oui, nous ___ allons.", o:["en","y","lui"], a:1, w:"à + nơi chốn → y."}]},

{id:"g-pronominaux", t:"Les verbes pronominaux", vi:"Động từ phản thân", lv:["A2"], cat:"Động từ & thì",
 sum:"Hành động quay về chủ thể, hỗ tương, hoặc động từ luôn đi với se.",
 s:[
  {h:"Bản chất & logic", p:"Động từ phản thân có ba kiểu: hành động quay về chủ thể ([[se laver]] = tự tắm), hỗ tương ([[se parler]] = nói với nhau), hoặc động từ vốn đi với se ([[se souvenir]], [[s’en aller]]). Rất nhiều sinh hoạt hằng ngày dùng dạng này."},
  {h:"Quy tắc", ul:["Je me lève, tu te lèves, il se lève, nous nous levons, vous vous levez, ils se lèvent.","Passé composé luôn với être: [[Elle s’est levée tôt.]]","Bộ phận cơ thể dùng mạo từ, không dùng sở hữu: [[Je me brosse les dents]]."]},
  {h:"Ví dụ", ex:[["Je me suis couché tard hier.","Hôm qua tôi đi ngủ muộn."],["Ils se sont rencontrés à Lyon.","Họ gặp nhau ở Lyon."],["Je me souviens de toi.","Tôi nhớ bạn (nhớ lại)."]]},
  {h:"Lỗi thường gặp", err:[["Je me brosse mes dents.","Je me brosse les dents.","Đại từ phản thân đã chỉ sở hữu."],["Je m’ai levé.","Je me suis levé.","Phản thân → être."]]}
 ],
 q:[{k:"fill", q:"Nous ___ (se promener) au parc chaque dimanche.", a:["nous promenons"], w:"nous nous promenons."},
    {k:"mcq", q:"Elle ___ à 7 heures ce matin.", o:["s’est réveillée","a réveillé","s’a réveillée"], a:0, w:"Phản thân → être, hòa hợp."}]},

{id:"g-comparaison", t:"Comparatif et superlatif", vi:"So sánh hơn và so sánh nhất", lv:["A2"], cat:"Danh từ & tính từ",
 sum:"plus / moins / aussi … que; meilleur là tính từ, mieux là trạng từ.",
 s:[
  {h:"Bản chất & logic", p:"Hiểu bản chất cặp meilleur / mieux: **meilleur là tính từ** (bổ nghĩa danh từ: [[un meilleur prix]]), **mieux là trạng từ** (bổ nghĩa động từ: [[il chante mieux]]). Nói “plus bon” lập tức lộ người học."},
  {h:"Cấu trúc", ul:["plus / moins / aussi + tính từ hoặc trạng từ + que.","plus de / moins de / autant de + danh từ + que.","động từ + plus / moins / autant que.","Nhất: le / la / les plus + tính từ (+ de): [[la plus belle ville du monde]]."]},
  {h:"Ví dụ", ex:[["Ce restaurant est meilleur que l’autre.","Nhà hàng này ngon hơn nhà hàng kia."],["Elle parle mieux français que moi.","Cô ấy nói tiếng Pháp giỏi hơn tôi."],["J’ai autant de travail que toi.","Tôi có nhiều việc chẳng kém bạn."]]},
  {h:"Lỗi thường gặp", err:[["plus bon","meilleur",""],["Il travaille meilleur.","Il travaille mieux.","Bổ nghĩa động từ → trạng từ."],["C’est la ville la plus belle en France.","C’est la plus belle ville de France.","So sánh nhất + de."]]}
 ],
 q:[{k:"mcq", q:"Ce gâteau est ___ que celui d’hier.", o:["plus bon","meilleur","mieux"], a:1, w:"Bổ nghĩa danh từ gâteau → tính từ meilleur."},
    {k:"mcq", q:"Tu conduis ___ que ton frère.", o:["meilleur","mieux","plus bien"], a:1, w:"Bổ nghĩa động từ → mieux."}]},

{id:"g-futur-simple", t:"Le futur simple", vi:"Thì tương lai đơn", lv:["A2"], cat:"Động từ & thì",
 sum:"Nguyên mẫu + đuôi của avoir; bắt buộc dùng sau “quand” chỉ tương lai.",
 s:[
  {h:"Bản chất & logic", p:"Futur simple dùng cho dự đoán, lời hứa, kế hoạch xa hơn và trong văn viết. Cấu tạo rất dễ nhớ: **nguyên mẫu + -ai, -as, -a, -ons, -ez, -ont** — chính là các dạng của avoir ở présent."},
  {h:"Gốc bất quy tắc", tb:{h:["Động từ","Gốc","Động từ","Gốc"], r:[["être","ser-","avoir","aur-"],["aller","ir-","faire","fer-"],["venir","viendr-","pouvoir","pourr-"],["vouloir","voudr-","voir","verr-"],["savoir","saur-","devoir","devr-"],["falloir","il faudra","envoyer","enverr-"]]}},
  {h:"Quy tắc khác tiếng Anh", p:"Sau **quand, dès que, lorsque, aussitôt que** nói về tương lai → dùng futur: [[Quand je serai à Paris, je t’appellerai.]]"},
  {h:"Ví dụ", ex:[["Un jour, je parlerai couramment français.","Một ngày nào đó tôi sẽ nói tiếng Pháp trôi chảy."],["Quand tu auras le temps, écris-moi.","Khi nào có thời gian thì viết cho mình nhé."]]},
  {h:"Lỗi thường gặp", err:[["Quand je vais à Paris, je visiterai le Louvre.","Quand j’irai à Paris, je visiterai le Louvre.","Sau quand chỉ tương lai → futur."],["je serais (ý tương lai)","je serai","-ai = futur; -ais = conditionnel."]]}
 ],
 q:[{k:"fill", q:"Demain, il ___ (faire) beau.", a:["fera"], w:"faire → fer-."},
    {k:"mcq", q:"Dès que j’___ mon diplôme, je chercherai un travail.", o:["ai","aurai","avais"], a:1, w:"dès que + tương lai → futur."}]},

{id:"g-relatifs", t:"Pronoms relatifs : qui, que, où, dont", vi:"Đại từ quan hệ đơn", lv:["A2","B1"], cat:"Đại từ",
 sum:"Chọn theo chức năng của danh từ trong mệnh đề phụ.",
 s:[
  {h:"Bản chất & logic", p:"Đại từ quan hệ nối hai câu qua một danh từ chung. Chọn đại từ theo **chức năng của danh từ đó trong mệnh đề phụ**, không theo nghĩa tiếng Việt “mà”."},
  {h:"Bảng chọn", tb:{h:["Chức năng","Đại từ","Ví dụ"], r:[["Chủ ngữ","qui","Le livre qui est sur la table."],["Bổ ngữ trực tiếp","que (qu’)","Le livre que je lis."],["Nơi chốn / thời gian","où","La ville où je suis né. Le jour où on s’est rencontrés."],["Bổ ngữ có de","dont","Le livre dont je parle. L’homme dont la fille est médecin."]]}},
  {h:"Mẹo kiểm tra", p:"Dựng lại mệnh đề phụ thành câu độc lập: “je parle **de** ce livre” → dont. Với que + thì kép: phân từ hòa hợp với danh từ đứng trước: [[la robe que j’ai achetée]]."},
  {h:"Ví dụ", ex:[["C’est le collègue dont je t’ai parlé.","Đó là anh đồng nghiệp mà mình đã kể với bạn."],["Je me souviens du jour où tu es arrivé.","Tôi nhớ ngày bạn đến."]]},
  {h:"Lỗi thường gặp", err:[["le film que je t’ai parlé","le film dont je t’ai parlé","parler DE → dont."],["le jour que je suis arrivé","le jour où je suis arrivé","Thời gian → où (khác tiếng Anh “the day that”)."],["C’est la fille qu’elle chante.","C’est la fille qui chante.","fille là chủ ngữ của chante → qui."]]}
 ],
 q:[{k:"mcq", q:"La maison ___ j’habite est ancienne.", o:["que","où","dont"], a:1, w:"Nơi chốn → où."},
    {k:"mcq", q:"C’est un projet ___ je suis très fier.", o:["que","dont","où"], a:1, w:"être fier DE → dont."},
    {k:"mcq", q:"Voilà le film ___ a gagné la Palme d’or.", o:["qui","que","dont"], a:0, w:"film là chủ ngữ → qui."}]},

{id:"g-imperatif", t:"L’impératif", vi:"Thức mệnh lệnh", lv:["A2"], cat:"Thức",
 sum:"Ba ngôi, không chủ ngữ; người Pháp làm mềm bằng nhiều cách.",
 s:[
  {h:"Bản chất & logic", p:"Mệnh lệnh có ba ngôi (tu, nous, vous), không có chủ ngữ. Mệnh lệnh trần có thể nghe cộc; người Pháp làm mềm bằng [[s’il te plaît]], [[Tu peux… ?]], [[Tu pourrais… ?]] hoặc [[Veuillez…]] trong văn bản hành chính."},
  {h:"Quy tắc", ul:["Động từ -er bỏ -s ở ngôi tu: [[Parle !]] — nhưng giữ -s trước y / en: [[Vas-y !]] [[Manges-en !]]","Bất quy tắc: sois / soyons / soyez; aie / ayons / ayez; sache / sachons / sachez; veuillez.","Phủ định: đại từ trở về trước động từ: [[Ne me le dis pas.]]"]},
  {h:"Ví dụ", ex:[["Ne t’inquiète pas !","Đừng lo!"],["Asseyez-vous, je vous en prie.","Mời ông/bà ngồi."],["Veuillez trouver ci-joint mon CV.","Xin gửi kèm CV của tôi."]]},
  {h:"Lỗi thường gặp", err:[["Manges !","Mange !","Động từ -er bỏ -s ở mệnh lệnh ngôi tu."],["Ne le dis-moi pas.","Ne me le dis pas.","Mệnh lệnh phủ định: đại từ trước động từ."]]}
 ],
 q:[{k:"mcq", q:"Mệnh lệnh ngôi tu của « aller » + y :", o:["Va-y !","Vas-y !","Allez-y !"], a:1, w:"Giữ -s trước y để nối âm: vas-y [vazi]."}]}
]);
