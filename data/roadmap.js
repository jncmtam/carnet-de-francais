/* Lộ trình — khuyến nghị của hệ thống, giả định 7–12 giờ/tuần. Số giờ tích lũy theo các mức thường được các trung tâm (vd. Alliance Française) công bố. */
window.FR = window.FR || {};
FR.roadmap = {
 note:"Số giờ là giờ học có hướng dẫn tích lũy, theo mức các trung tâm như Alliance Française thường công bố. Người Việt nên dự trù thêm khoảng 20–30% vì tiếng Pháp và tiếng Việt khác xa nhau về cấu trúc — đây là khuyến nghị của hệ thống này, không phải số liệu chính thức.",
 allocLabels:{co:"Nghe", po:"Nói", ce:"Đọc", pe:"Viết", lang:"Ngữ pháp · từ vựng · phát âm"},
 phases:[
 {lv:"A1", dur:"8–12 tuần", weekly:"6–8 giờ/tuần", alloc:{co:25,po:20,ce:15,pe:10,lang:30},
  priority:"Phát âm và nghe trước tiên → ngữ pháp nền → nói → đọc → viết. Sai phát âm ở A1 sẽ “hóa thạch” rất khó sửa.",
  months:[
   ["Tháng 1","Bảng IPA và các bẫy phát âm; être, avoir, động từ -er; giống và mạo từ; tự giới thiệu; số 0–100 và giờ."],
   ["Tháng 2","Présent nhóm 3; phủ định; câu hỏi; tính từ; sở hữu và chỉ định; mua sắm, gọi món; futur proche."],
   ["Tháng 3","Mạo từ bộ phận; giới từ nơi chốn; viết tin nhắn 40–60 từ; làm đề DELF A1 mẫu; kiểm tra cấp độ."]],
  projects:["Video 1 phút tự giới thiệu, quay lại sau 4 tuần để so sánh.","“Thực đơn tuần” bằng tiếng Pháp: tên món, giá, câu gọi món."]},
 {lv:"A2", dur:"12–16 tuần", weekly:"7–8 giờ/tuần", alloc:{co:25,po:20,ce:15,pe:15,lang:25},
  priority:"Thì quá khứ và đại từ là trọng tâm; bắt đầu nghe tài liệu thật đã được đơn giản hóa.",
  months:[
   ["Tháng 1","Passé composé (avoir / être); kể cuối tuần; từ vựng đời sống hằng ngày."],
   ["Tháng 2","Imparfait và phân biệt với passé composé; COD / COI; động từ phản thân."],
   ["Tháng 3","y và en; futur simple; so sánh; đại từ quan hệ qui / que / où."],
   ["Tháng 4","Mệnh lệnh; thư mời, cảm ơn, xin lỗi; đề DELF A2 mẫu; kiểm tra cấp độ."]],
  projects:["Nhật ký du lịch: 10 bài, mỗi bài 80 từ, có ảnh.","Podcast cá nhân: 3 tập 2 phút kể lại một trải nghiệm."]},
 {lv:"B1", dur:"5–6 tháng", weekly:"8–10 giờ/tuần", alloc:{co:25,po:25,ce:20,pe:15,lang:15},
  priority:"Chuyển từ “học tiếng” sang “dùng tiếng”: nói lập luận, đọc báo dễ, nghe radio cho người học.",
  months:[
   ["Tháng 1","Plus-que-parfait và kể chuyện; bắt đầu RFI “Journal en français facile” mỗi ngày."],
   ["Tháng 2","Conditionnel và câu điều kiện; lời khuyên, đề nghị, giả định."],
   ["Tháng 3","Subjonctif présent; bày tỏ cảm xúc, ý muốn, sự cần thiết."],
   ["Tháng 4","Từ nối logic; viết bài nêu quan điểm 160–180 từ; câu tường thuật."],
   ["Tháng 5","Đại từ kép, bị động, gérondif, lequel; đọc báo dễ hằng ngày."],
   ["Tháng 6","Luyện đề DELF B1; kiểm tra cấp độ; dự án."]],
  projects:["Blog quan điểm: 6 bài, mỗi bài 200 từ, có người sửa.","Review phim hoặc sách bằng giọng nói, 3 phút."]},
 {lv:"B2", dur:"6–8 tháng", weekly:"8–10 giờ/tuần", alloc:{co:25,po:25,ce:20,pe:20,lang:10},
  priority:"Lập luận có sắc thái; nghe và đọc tài liệu thật không đơn giản hóa; văn phong viết.",
  months:[
   ["Tháng 1","Indicatif hay subjonctif; nghe France Inter / podcast thật mỗi ngày."],
   ["Tháng 2","Conditionnel passé; nhượng bộ và đối lập; luyện tranh luận."],
   ["Tháng 3","Cấu trúc nhấn mạnh; tình thái; đọc xã luận và nhận diện quan điểm."],
   ["Tháng 4","Danh từ hóa; thư chính thức; từ vựng tranh luận xã hội."],
   ["Tháng 5","Hòa hợp phân từ; collocations; sắc thái từ đồng nghĩa."],
   ["Tháng 6–7","Đề DELF B2 mẫu trong điều kiện thật; kiểm tra cấp độ; dự án."]],
  projects:["Thuyết trình 10 phút về một vấn đề xã hội, có phần hỏi đáp.","Bộ 5 thư chính thức: khiếu nại, đề xuất, xin việc, xin gia hạn, cảm ơn."]},
 {lv:"C1", dur:"8–12 tháng", weekly:"10–12 giờ/tuần", alloc:{co:20,po:25,ce:25,pe:25,lang:5},
  priority:"Văn phong học thuật, tổng hợp nhiều nguồn, hiểu hàm ý; ngôn ngữ trở thành công cụ làm việc.",
  months:[
   ["Tháng 1–2","Câu phức học thuật; nhận diện passé simple, ne explétif, đảo ngữ; đọc The Conversation, Le Monde."],
   ["Tháng 3–4","Phương pháp synthèse; nghe bài giảng, hội thảo dài và ghi chú."],
   ["Tháng 5–6","Essai argumenté; exposé từ hồ sơ; tầng văn phong."],
   ["Tháng 7–8","Đọc chuyên ngành và văn học; tham chiếu văn hóa; nghe giọng vùng miền."],
   ["Tháng 9–10","Đề DALF C1 mẫu; kiểm tra cấp độ; dự án."]],
  projects:["“Mini-mémoire” 1.500 từ về một chủ đề chuyên ngành, trích nguồn tiếng Pháp.","Hội thảo giả lập: exposé 15 phút và 15 phút hỏi đáp với người bản xứ."]},
 {lv:"C2", dur:"12 tháng trở lên", weekly:"10+ giờ/tuần (sống trong tiếng Pháp)", alloc:{co:20,po:25,ce:25,pe:25,lang:5},
  priority:"Độ tinh tế: thể loại, sắc thái, giọng vùng, văn học nhiều thời kỳ.",
  months:[
   ["Quý 1","Đọc văn học thế kỷ XIX–XXI; phân tích phong cách; viết éditorial."],
   ["Quý 2","Rapport, discours, lettre ouverte từ hồ sơ tài liệu; compte rendu tài liệu nghe."],
   ["Quý 3","Tranh luận học thuật; giọng Québec, Bỉ, Thụy Sĩ, châu Phi; chơi chữ, châm biếm."],
   ["Quý 4","Đề DALF C2 mẫu; dự án chuyên môn."]],
  projects:["Chuyên mục báo: 5 bài éditorial cho một blog có độc giả thật.","Đọc phân tích một tác phẩm văn học và viết bài bình luận 2.000 từ."]}
 ],
 week:[
  ["Thứ Hai","Ngữ pháp mới 30 phút (đọc module + bài tập) · Nghe chuyên sâu 15 phút"],
  ["Thứ Ba","Từ vựng theo chủ đề + Anki 20 phút · Nói 4/3/2 hoặc self-talk 15 phút"],
  ["Thứ Tư","Đọc 20 phút · Viết một đoạn 20 phút"],
  ["Thứ Năm","Nghe rộng 30 phút · Shadowing 15 phút"],
  ["Thứ Sáu","Ôn ngữ pháp, đọc sổ lỗi 20 phút · Buổi nói với người thật (tandem / gia sư)"],
  ["Thứ Bảy","Dự án tuần (bài viết dài hoặc bản ghi âm) · 10 câu kiểm tra trong Phòng luyện tập"],
  ["Chủ Nhật","Phim, sách, nhạc bằng tiếng Pháp — không áp lực · Xem lại trang Tiến độ"]
 ],
 tests:[
  ["Hằng tuần","10–15 câu trong Phòng luyện tập, lọc theo cấp độ hiện tại. Mục tiêu ≥ 80%."],
  ["Hằng tháng","Một bản ghi âm 2–5 phút và một bài viết theo đề mẫu; tự chấm bằng bảng tiêu chí; ghi kết quả vào trang Tiến độ."],
  ["Cuối giai đoạn","Bài kiểm tra cấp độ trong hệ thống + một đề DELF/DALF mẫu chính thức trong điều kiện thật (đúng giờ, không từ điển)."],
  ["Mỗi 6 tháng","Nhờ một giáo viên hoặc người bản xứ đánh giá độc lập bài nói và bài viết."]
 ]
};
