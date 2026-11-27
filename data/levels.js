/* Carnet de français — 6 cấp độ CECR (CEFR). Tiêu chí hoàn thành là tiêu chí của hệ thống này, không phải quy định chính thức. */
window.FR = window.FR || {};
FR.levels = [
{
  id:"a1", code:"A1", fr:"Découverte", vi:"Khám phá", hours:"60–100 giờ", months:"2–3 tháng",
  sum:"Làm quen hệ âm, các mẫu câu sinh tồn và cấu trúc câu đơn. Mục tiêu: tự giới thiệu và xử lý các giao dịch đơn giản nhất.",
  entry:["Không cần kiến thức trước.","Đọc được chữ Latin — người Việt có lợi thế lớn: đã quen chữ cái và dấu.","Dành 6–8 giờ/tuần, đều đặn mỗi ngày tốt hơn dồn cuối tuần."],
  exit:["Tự giới thiệu và giới thiệu người khác (tên, tuổi, quốc tịch, nghề, sở thích).","Hỏi – đáp câu hỏi rất đơn giản về bản thân, thời gian, giá cả.","Hiểu biển báo, tin nhắn ngắn, số, giờ, ngày tháng.","Điền phiếu, viết tin nhắn 40–60 từ.","Phát âm đủ rõ để người bản xứ thiện chí hiểu được."],
  criteria:["Đánh dấu ≥ 80% mục “Tôi làm được” của A1.","Bài kiểm tra cấp độ A1 trong hệ thống: ≥ 70%.","Đề DELF A1 mẫu chính thức: ≥ 60/100, không phần nào dưới 12/25.","Nói 1 phút giới thiệu bản thân, không ngừng quá 3 giây."],
  prereq:["Chia chắc être, avoir, aller, faire và động từ nhóm -er ở thì hiện tại.","Nhớ khoảng 300 danh từ thông dụng KÈM mạo từ (une table, un livre).","Phát âm đúng 3 nguyên âm mũi và phân biệt /y/ – /u/ (tu / tout).","Đếm 0–100 (kể cả 70, 80, 90) và đọc giờ."],
  cando:{
    co:["Hiểu lời chào, lời giới thiệu và chỉ dẫn đơn giản nói chậm, rõ.","Nhận ra số, giá, giờ trong thông báo ngắn.","Hiểu câu hỏi về thông tin cá nhân."],
    po:["Tự giới thiệu 1 phút.","Hỏi và trả lời câu hỏi đơn giản (Tu habites où ? Tu fais quoi ?).","Mua hàng, hỏi giá, gọi món ở quán."],
    ce:["Hiểu biển báo, thực đơn, lịch hẹn.","Hiểu tin nhắn hoặc bưu thiếp ngắn.","Tìm thông tin cụ thể trong quảng cáo đơn giản."],
    pe:["Điền phiếu đăng ký (nom, prénom, adresse…).","Viết tin nhắn/bưu thiếp 40–60 từ.","Nối câu bằng et, mais, parce que."]
  },
  skills:{
    co:{goal:"Làm quen âm thanh, bắt được từ quen trong lời nói chậm.",input:"Hội thoại giáo trình; video A1 của TV5Monde Apprendre; Podcast Français Facile (A1).",tech:["Nghe 2 lượt: lượt 1 đoán tình huống (ai – ở đâu – làm gì), lượt 2 bắt số, tên, giờ.","Nghe → đọc transcript → nghe lại không nhìn chữ.","Chép chính tả 2–3 câu mỗi ngày (dictée)."],routine:"15 phút/ngày: 5 phút tài liệu mới, 10 phút nghe lại và chép."},
    po:{goal:"Có phản xạ với 30–40 mẫu câu sinh tồn.",input:"Mẫu câu giáo trình; bản ghi âm của chính mình.",tech:["Shadowing câu ngắn: nghe – nhại ngay, bám nhịp.","Tự nói (self-talk) mô tả việc đang làm: Je prends mon café. Je pars.","Ghi âm phần tự giới thiệu, so với mẫu, ghi lại lỗi."],routine:"10–15 phút/ngày, luôn nói thành tiếng."},
    ce:{goal:"Đọc văn bản chức năng ngắn và đoán nghĩa từ ngữ cảnh.",input:"Thực đơn, biển báo, tin nhắn, quảng cáo; bài đọc giáo trình.",tech:["Gạch chân từ giống tiếng Anh (cognats) để hiểu nhanh.","Trả lời 5 câu hỏi: Qui ? Quoi ? Où ? Quand ? Combien ?","Đọc to để nối chữ viết với âm."],routine:"10 phút/ngày."},
    pe:{goal:"Viết câu đúng chủ – vị – bổ ngữ, đúng hòa hợp giống và số.",input:"Mẫu tin nhắn, bưu thiếp, phiếu đăng ký.",tech:["Chép lại mẫu rồi thay thông tin của mình.","Viết nhật ký 3 câu/ngày.","Tự soát: động từ đã chia chưa? tính từ đã hòa hợp chưa?"],routine:"3 lần/tuần, 15 phút."}
  },
  exam:"delf-a1"
},
{
  id:"a2", code:"A2", fr:"Survie", vi:"Giao tiếp sinh tồn", hours:"160–200 giờ", months:"3–4 tháng",
  sum:"Kể chuyện quá khứ, mô tả cuộc sống hằng ngày, xử lý các tình huống thường gặp. Bắt đầu dùng đại từ thay vì lặp danh từ.",
  entry:["Hoàn thành tiêu chí A1.","Có vốn khoảng 500–700 từ kèm giống.","Không còn phải nghĩ lâu khi chia động từ ở thì hiện tại."],
  exit:["Kể một sự việc đã xảy ra theo trình tự (passé composé / imparfait).","Mô tả nơi ở, công việc, thói quen, sở thích và giải thích lý do.","Hiểu hội thoại chậm về chủ đề quen thuộc, thông báo công cộng.","Viết thư/tin nhắn 60–80 từ để mời, cảm ơn, xin lỗi, kể lại."],
  criteria:["≥ 80% mục “Tôi làm được” của A2.","Bài kiểm tra cấp độ A2: ≥ 70%.","Đề DELF A2 mẫu: ≥ 60/100, không phần nào dưới 12/25.","Kể 2 phút về kỳ nghỉ vừa rồi, dùng đúng passé composé ở ≥ 80% động từ."],
  prereq:["Phân biệt passé composé (sự kiện) và imparfait (bối cảnh).","Dùng được le/la/lui/leur, y, en ở vị trí đúng.","Vốn khoảng 1.200 từ; đọc được văn bản 200 từ không cần từ điển.","Nghe hiểu ý chính một video 2 phút tốc độ chậm."],
  cando:{
    co:["Hiểu thông báo ở ga, siêu thị, trên điện thoại.","Theo dõi hội thoại chậm về chủ đề quen thuộc.","Hiểu chỉ đường đơn giản."],
    po:["Kể lại một sự kiện quá khứ.","Mô tả nhà, công việc, thói quen của mình.","Mời, nhận lời, từ chối, đặt lịch hẹn."],
    ce:["Hiểu thư cá nhân đơn giản.","Tìm thông tin trong tờ rơi, lịch trình, quảng cáo.","Hiểu hướng dẫn sử dụng ngắn."],
    pe:["Viết thư mời / cảm ơn / xin lỗi 60–80 từ.","Kể một trải nghiệm có trình tự (d’abord, ensuite, enfin).","Giải thích lý do bằng parce que, car."]
  },
  skills:{
    co:{goal:"Nghe hiểu ý chính ở tốc độ chậm – trung bình, bắt đầu làm quen khẩu ngữ.",input:"TV5Monde (A2), Easy French (có phụ đề), Podcast Français Facile, “Journal en français facile” của RFI (bắt đầu thử).",tech:["Dự đoán nội dung trước khi nghe từ tiêu đề, hình ảnh.","Ghi từ khóa, không chép cả câu.","Nghe lặp một đoạn 30 giây cho đến khi hiểu từng từ (nghe chuyên sâu)."],routine:"20 phút/ngày: xen kẽ nghe chuyên sâu và nghe rộng."},
    po:{goal:"Nói đoạn ngắn có trình tự, giao tiếp tình huống.",input:"Câu hỏi DELF A2 phần entretien; tình huống nhập vai.",tech:["Kỹ thuật 4-3-2: kể một chuyện trong 4 phút, rồi 3, rồi 2.","Nhập vai các tình huống: đặt phòng, đổi hàng, khám bệnh.","Trao đổi ngôn ngữ (tandem) 1 lần/tuần."],routine:"15–20 phút/ngày + 1 buổi giao tiếp thật/tuần."},
    ce:{goal:"Đọc văn bản 200–400 từ, phân biệt ý chính – chi tiết.",input:"1jour1actu, bài TV5Monde, truyện song ngữ cấp độ A2.",tech:["Đọc lướt (skimming) 1 phút trước, đọc kỹ sau.","Đoán từ bằng gốc từ và ngữ cảnh trước khi tra.","Đọc rộng: truyện dễ, đọc nhiều, ít tra."],routine:"15 phút/ngày."},
    pe:{goal:"Viết thư, tin nhắn có cấu trúc, liên kết ý cơ bản.",input:"Mẫu thư DELF A2; nhật ký cá nhân.",tech:["Khung 3 phần: chào – nội dung – kết.","Dùng danh sách liên từ trình tự.","Nhờ người chữa và ghi lỗi vào sổ lỗi cá nhân."],routine:"2–3 bài/tuần."}
  },
  exam:"delf-a2"
},
{
  id:"b1", code:"B1", fr:"Seuil", vi:"Ngưỡng độc lập", hours:"350–400 giờ", months:"5–6 tháng",
  sum:"Ngưỡng tự lập: bày tỏ ý kiến, giả định, cảm xúc; xoay xở trong tình huống bất ngờ. Đây là cấp độ chuyển từ “học tiếng” sang “dùng tiếng”.",
  entry:["Hoàn thành tiêu chí A2.","Tự kể chuyện quá khứ không cần chuẩn bị.","Vốn khoảng 1.200–1.500 từ."],
  exit:["Nêu và bảo vệ quan điểm bằng lý lẽ, ví dụ.","Dùng giả định (si…), lời khuyên, mong muốn (subjonctif cơ bản).","Hiểu ý chính bản tin, chương trình phát thanh về chủ đề quen thuộc.","Viết bài 160–180 từ có lập luận đơn giản."],
  criteria:["≥ 80% mục “Tôi làm được” của B1.","Bài kiểm tra cấp độ B1: ≥ 70%.","Đề DELF B1 mẫu: ≥ 60/100, không phần nào dưới 12/25.","Thảo luận 10 phút với người bản xứ về một chủ đề thời sự mà người nghe không phải “gỡ” câu của bạn."],
  prereq:["Thành thạo conditionnel, câu điều kiện 3 loại, subjonctif présent sau các động từ thường gặp.","Dùng chắc qui / que / où / dont và đại từ kép.","Vốn khoảng 2.500 từ; đọc báo dễ (20 Minutes, 1jour1actu) không tra quá 5 từ/bài.","Nghe hiểu 70% bản tin “Journal en français facile”."],
  cando:{
    co:["Hiểu ý chính bản tin radio/TV về chủ đề quen thuộc.","Theo dõi một cuộc thảo luận khi người nói rõ ràng.","Hiểu podcast dành cho người học trình độ trung cấp."],
    po:["Trình bày ý kiến có lý do và ví dụ.","Kể lại nội dung phim/sách và nêu cảm nghĩ.","Xử lý tình huống bất ngờ: khiếu nại, thương lượng."],
    ce:["Hiểu bài báo về chủ đề quen thuộc.","Nhận diện kết luận chính của văn bản lập luận rõ ràng.","Đọc truyện ngắn đơn giản."],
    pe:["Viết bài nêu ý kiến 160–180 từ.","Viết thư khiếu nại hoặc đề nghị.","Liên kết ý bằng cependant, donc, en effet, par exemple."]
  },
  skills:{
    co:{goal:"Hiểu tài liệu thật (authentique) tốc độ vừa, bắt đầu nghe giọng khác nhau.",input:"RFI “Journal en français facile”, InnerFrench, TV5Monde (B1), video Easy French không phụ đề.",tech:["Nghe chủ động: trước khi nghe, viết 3 câu hỏi mình muốn được trả lời.","Tóm tắt miệng 30 giây sau mỗi tài liệu.","Phụ đề tiếng Pháp → không phụ đề (bỏ phụ đề tiếng Việt hoàn toàn)."],routine:"30 phút/ngày, trong đó 10 phút nghe chuyên sâu."},
    po:{goal:"Lập luận đơn giản, nói liên tục 2–3 phút.",input:"Câu hỏi thảo luận, đề DELF B1 phần “expression d’un point de vue”.",tech:["Khung: Ý kiến → 2 lý do → ví dụ → kết luận.","Ghi âm, chép lại (transcribe) bản ghi và tự sửa.","Học cụm “câu đệm” để có thời gian suy nghĩ: Bonne question… Disons que…"],routine:"20 phút/ngày + 1–2 buổi nói thật/tuần."},
    ce:{goal:"Đọc báo, truyện ngắn; nhận diện quan điểm.",input:"20 Minutes, Le Monde (bài ngắn), The Conversation France (bài dễ), sách mỏng cho người học.",tech:["Đọc tìm cấu trúc: thesis – arguments – conclusion.","Ghi collocations mới (không ghi từ lẻ).","Đọc rộng 1 cuốn sách dễ/tháng."],routine:"20–30 phút/ngày."},
    pe:{goal:"Viết đoạn văn lập luận có liên kết.",input:"Đề DELF B1, diễn đàn, email.",tech:["Lập dàn ý 5 phút trước khi viết.","Mỗi đoạn một ý chính + ví dụ.","Viết lại (réécriture) bài đã chữa sau 1 tuần."],routine:"2 bài/tuần + chữa lỗi."}
  },
  exam:"delf-b1"
},
{
  id:"b2", code:"B2", fr:"Avancé", vi:"Độc lập", hours:"550–650 giờ", months:"6–8 tháng",
  sum:"Tranh luận có cấu trúc, hiểu văn bản và bài nói phức tạp về chủ đề cụ thể lẫn trừu tượng. Mức thường được yêu cầu để học đại học tại Pháp.",
  entry:["Hoàn thành tiêu chí B1.","Nói về chủ đề thời sự 3 phút không cần chuẩn bị.","Đọc báo phổ thông không cần tra từ liên tục."],
  exit:["Lập luận, phản biện, nhượng bộ có sắc thái.","Hiểu phần lớn bản tin, phim, phỏng vấn ở tốc độ tự nhiên.","Đọc bài báo, bài xã luận và nhận ra quan điểm, hàm ý.","Viết bài nghị luận/thư chính thức 250+ từ mạch lạc."],
  criteria:["≥ 80% mục “Tôi làm được” của B2.","Bài kiểm tra cấp độ B2: ≥ 70%.","Đề DELF B2 mẫu: ≥ 65/100, không phần nào dưới 13/25.","Xem một tập phim Pháp không phụ đề và kể lại chính xác cốt truyện."],
  prereq:["Thành thạo subjonctif (hiện tại, quá khứ), conditionnel passé, nhượng bộ (bien que, avoir beau, même si).","Dùng danh từ hóa và từ nối học thuật một cách tự nhiên.","Vốn 4.000–5.000 từ, nhiều collocation.","Nghe hiểu France Inter/France Culture ≥ 60%."],
  cando:{
    co:["Hiểu bản tin, phóng sự, phỏng vấn ở tốc độ chuẩn.","Theo dõi lập luận phức tạp nếu chủ đề quen.","Hiểu phần lớn phim nói giọng chuẩn."],
    po:["Bảo vệ quan điểm, phản bác, nhượng bộ.","Thuyết trình 10 phút có dàn ý rõ ràng.","Thương lượng, thuyết phục trong tình huống công việc."],
    ce:["Đọc bài báo, xã luận và nhận ra quan điểm tác giả.","Hiểu văn bản văn học đương đại.","Đọc tài liệu chuyên ngành của mình."],
    pe:["Viết bài nghị luận 250–300 từ.","Viết thư chính thức: khiếu nại, đề xuất, xin việc.","Tổng hợp thông tin và lập luận từ nhiều nguồn."]
  },
  skills:{
    co:{goal:"Nghe tài liệu thật tốc độ tự nhiên, nhận diện quan điểm, giọng điệu.",input:"France Inter, France Culture, Arte, podcast phỏng vấn, phim/series.",tech:["Ghi chú theo cột: ý chính | luận cứ | ví dụ | quan điểm.","Nhận diện từ chỉ thái độ (hélas, heureusement, il faut bien dire…).","Nghe giọng khác: Québec, Bỉ, Thụy Sĩ, châu Phi, miền Nam nước Pháp."],routine:"30–45 phút/ngày, phần lớn là nghe rộng."},
    po:{goal:"Tranh luận có cấu trúc, ngữ điệu tự nhiên.",input:"Đề DELF B2 (monologue + interaction), chủ đề xã hội.",tech:["Chuẩn bị bằng dàn ý, không viết câu hoàn chỉnh.","Luyện phản biện: nhắc lại ý đối phương → nhượng bộ → phản bác.","Ghi âm và chấm theo tiêu chí DELF."],routine:"20–30 phút/ngày + 2 buổi nói thật/tuần."},
    ce:{goal:"Đọc phân tích: lập luận, hàm ý, giọng điệu.",input:"Le Monde, Libération, Le Figaro, Courrier international, The Conversation, tiểu thuyết đương đại.",tech:["Viết một câu tóm tắt luận đề sau mỗi bài.","Tìm từ ngữ tình thái (modalisateurs) bộc lộ quan điểm.","Đọc so sánh hai bài báo cùng chủ đề, khác chính kiến."],routine:"30 phút/ngày."},
    pe:{goal:"Viết nghị luận chặt chẽ, đúng văn phong.",input:"Đề DELF B2 (thư, bài viết diễn đàn, bài báo nêu quan điểm).",tech:["Dàn ý: mở bài – 2/3 phần – kết bài.","Danh sách từ nối đa dạng, tránh lặp.","Tự chấm bằng rubric 5 tiêu chí rồi viết lại."],routine:"2 bài/tuần, có chữa."}
  },
  exam:"delf-b2"
},
{
  id:"c1", code:"C1", fr:"Autonome", vi:"Tự chủ", hours:"800–1000 giờ", months:"8–12 tháng",
  sum:"Dùng tiếng Pháp linh hoạt, hiệu quả trong học thuật và công việc; hiểu hàm ý; tổng hợp nhiều nguồn; văn phong được kiểm soát.",
  entry:["Hoàn thành tiêu chí B2.","Đọc báo, nghe radio Pháp hằng ngày.","Viết 300 từ nghị luận ít lỗi ngữ pháp."],
  exit:["Hiểu văn bản dài, phức tạp và nghĩa hàm ẩn.","Diễn đạt trôi chảy, tự nhiên, ít phải tìm từ.","Tổng hợp (synthèse) nhiều tài liệu một cách khách quan.","Viết văn bản rõ ràng, cấu trúc tốt về chủ đề phức tạp."],
  criteria:["≥ 80% mục “Tôi làm được” của C1.","Bài kiểm tra cấp độ C1: ≥ 70%.","Đề DALF C1 mẫu: ≥ 65/100, không phần nào dưới 14/25.","Viết bài synthèse 220–240 từ trung lập, không thêm ý kiến cá nhân."],
  prereq:["Kiểm soát văn phong: chuyển đổi trang trọng ↔ thông thường.","Nhận diện passé simple, subjonctif imparfait, ne explétif khi đọc.","Vốn 8.000+ từ, sắc thái đồng nghĩa.","Nghe France Culture, phim không phụ đề ≥ 80%."],
  cando:{
    co:["Hiểu bài giảng, hội thảo, tranh luận dài.","Hiểu phim và hài kịch có khẩu ngữ.","Nhận ra giọng mỉa mai, ẩn ý."],
    po:["Trình bày phức tạp có dàn ý, xử lý câu hỏi phản biện.","Dùng ngôn ngữ linh hoạt cho mục đích xã hội và nghề nghiệp.","Điều chỉnh văn phong theo người nghe."],
    ce:["Đọc văn bản dài, chuyên ngành, văn học.","Nhận ra hàm ý, giọng điệu, ẩn dụ.","Đọc tài liệu học thuật (bài báo khoa học, luận văn)."],
    pe:["Viết synthèse từ 2–3 tài liệu.","Viết essai argumenté 250+ từ chặt chẽ.","Viết báo cáo, thư chuyên nghiệp đúng chuẩn."]
  },
  skills:{
    co:{goal:"Hiểu nói nhanh, khẩu ngữ, hàm ý; nghe học thuật dài.",input:"France Culture (La Méthode scientifique, Le Cours de l’histoire), hội thảo trên YouTube, phim, hài độc thoại.",tech:["Ghi chú có cấu trúc khi nghe bài giảng 20–40 phút.","Nghe để bắt sắc thái: ironie, sous-entendus.","Nghe tốc độ 1.0 không giảm tốc."],routine:"45 phút/ngày."},
    po:{goal:"Exposé có dàn ý từ tài liệu; thảo luận học thuật.",input:"Dossier DALF C1, chủ đề xã hội – khoa học.",tech:["Chuẩn bị exposé trong 1 giờ: problématique → plan 2–3 phần.","Câu chuyển tiếp chuẩn: J’en viens maintenant à…","Luyện trả lời câu hỏi khó: thừa nhận – sắc thái hóa – phản biện."],routine:"30 phút/ngày + 2 buổi/tuần."},
    ce:{goal:"Đọc phân tích sâu, văn bản dài và học thuật.",input:"Le Monde diplomatique, Cairn, OpenEdition, The Conversation, tiểu thuyết.",tech:["Tóm tắt mỗi đoạn bằng 1 dòng ngoài lề.","Phân biệt sự kiện / ý kiến / giả thuyết.","Đọc văn học: chú ý hình ảnh, nhịp câu."],routine:"45 phút/ngày."},
    pe:{goal:"Synthèse và essai chuẩn DALF; văn phong học thuật.",input:"Đề DALF C1, bài báo khoa học xã hội.",tech:["Synthèse: bảng đối chiếu ý giữa các tài liệu trước khi viết.","Essai: problématique + plan + chuyển đoạn.","Đếm từ khi luyện để quen giới hạn 220–240."],routine:"2 bài/tuần + 1 bài viết lại."}
  },
  exam:"dalf-c1"
},
{
  id:"c2", code:"C2", fr:"Maîtrise", vi:"Thành thạo", hours:"1000–1200+ giờ", months:"12+ tháng",
  sum:"Hiểu gần như mọi thứ nghe và đọc; diễn đạt tinh tế, chính xác, phân biệt sắc thái nhỏ. Mục tiêu thật: sống, làm việc, nghiên cứu bằng tiếng Pháp.",
  entry:["Hoàn thành tiêu chí C1.","Làm việc/học thuật được bằng tiếng Pháp.","Tự phát hiện phần lớn lỗi của mình."],
  exit:["Hiểu không khó khăn mọi loại văn bản và bài nói.","Tóm tắt, tái cấu trúc thông tin từ nhiều nguồn mạch lạc.","Diễn đạt trôi chảy, chính xác, phân biệt sắc thái nghĩa tinh tế.","Dùng thành ngữ, khẩu ngữ với ý thức rõ về hàm nghĩa."],
  criteria:["≥ 80% mục “Tôi làm được” của C2.","Đề DALF C2 mẫu: ≥ 65/100, không phần nào dưới 25/50.","Viết bài 700+ từ theo thể loại (éditorial, rapport…) từ một hồ sơ tài liệu.","Người bản xứ không cần điều chỉnh cách nói khi trò chuyện với bạn."],
  prereq:["Đây là cấp cao nhất — việc học tiếp là trau dồi suốt đời: văn học, chuyên ngành, biến thể vùng miền."],
  cando:{
    co:["Hiểu mọi loại bài nói, kể cả nói nhanh, giọng vùng miền.","Hiểu chơi chữ, ám chỉ văn hóa.","Theo dõi tranh luận nhiều người chen ngang."],
    po:["Trình bày rõ ràng, trôi chảy, phù hợp ngữ cảnh.","Diễn đạt sắc thái tinh tế; tự sửa mà người nghe gần như không nhận ra.","Tranh luận học thuật và chuyên môn."],
    ce:["Đọc mọi văn bản kể cả trừu tượng, phức tạp về cấu trúc.","Hiểu văn học cổ điển và hiện đại.","Phân tích phong cách, giọng văn."],
    pe:["Viết văn bản phức tạp theo thể loại.","Viết tóm tắt và phê bình tác phẩm.","Văn phong phù hợp, cấu trúc logic hiệu quả."]
  },
  skills:{
    co:{goal:"Hiểu mọi tình huống, kể cả nhiễu, giọng vùng, chơi chữ.",input:"Talk show, hài kịch, phim kinh điển, đài địa phương, hội thảo chuyên ngành.",tech:["Nghe các chương trình châm biếm để luyện hiểu hàm ý văn hóa.","Tập compte rendu: nghe 2 lần, tái cấu trúc nội dung.","Đa dạng giọng: Québec, Bỉ, Thụy Sĩ, Tây Phi, Maghreb."],routine:"Sống trong tiếng Pháp: mặc định nghe tiếng Pháp."},
    po:{goal:"Nói như người dùng học thuật/chuyên nghiệp.",input:"Đề DALF C2 (compte rendu – point de vue – débat).",tech:["Luyện “développement personnel” 10 phút từ một vấn đề.","Tranh luận với người bản xứ có chủ đề khó.","Thu âm và soi lỗi phát âm nhỏ, nhịp, ngữ điệu."],routine:"Hằng ngày."},
    ce:{goal:"Đọc như người bản xứ có học vấn.",input:"Văn học kinh điển (Gallica, Wikisource), tạp chí học thuật, tiểu luận.",tech:["Đọc chậm (lecture analytique) một trang văn học/tuần.","Phân tích lập luận theo sơ đồ.","Đọc tác giả nhiều thời kỳ."],routine:"Hằng ngày."},
    pe:{goal:"Viết thể loại phức tạp từ hồ sơ ~2.000 từ.",input:"Đề DALF C2, xã luận, báo cáo.",tech:["Phân tích yêu cầu thể loại (éditorial ≠ rapport ≠ discours).","Tái cấu trúc tài liệu theo dàn ý riêng, không theo thứ tự tài liệu.","Trau chuốt: nhịp câu, từ chính xác, liên kết."],routine:"1–2 bài dài/tuần."}
  },
  exam:"dalf-c2"
}
];
FR.skillNames = {co:"Nghe", po:"Nói", ce:"Đọc", pe:"Viết"};
FR.skillFr = {co:"Compréhension de l’oral", po:"Production orale", ce:"Compréhension des écrits", pe:"Production écrite"};
