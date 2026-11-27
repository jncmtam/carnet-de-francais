/* DELF / DALF — cấu trúc đã đối chiếu trên france-education-international.fr ngày 23/11/2026.
   Bài mẫu và đề luyện là bài viết gốc của hệ thống này, không phải đề chính thức. */
window.FR = window.FR || {};
FR.examCheck = "23/11/2026";
FR.examFormatsNote = "Với DELF A1–B2, France Éducation international cho biết hai định dạng của phần Nghe hiểu và Đọc hiểu đang cùng được dùng trong các kỳ thi chính thức: số bài, số câu hỏi, độ dài tài liệu và dạng câu hỏi khác nhau, và không định dạng nào có lợi hơn. Số bài ghi ở đây là theo trang giới thiệu chính thức; trang đề mẫu có ví dụ cho cả hai định dạng — hãy luyện cả hai.";
FR.examCriteria = ["Réalisation de la tâche","Cohérence et cohésion","Adéquation sociolinguistique","Lexique","Morphosyntaxe"];
FR.examCriteriaVi = {
 "Réalisation de la tâche":"Làm đúng và đủ yêu cầu đề: thể loại, người nhận, các nội dung bắt buộc, số từ.",
 "Cohérence et cohésion":"Bố cục rõ, ý nối tiếp logic, từ nối đa dạng và đúng, chia đoạn hợp lý.",
 "Adéquation sociolinguistique":"Văn phong và công thức phù hợp người nhận (tu / vous, chào – kết, mức trang trọng).",
 "Lexique":"Vốn từ rộng, chính xác, ít lặp; chính tả từ vựng.",
 "Morphosyntaxe":"Ngữ pháp đúng, cấu trúc câu đa dạng và phù hợp cấp độ."
};
FR.examVsReal = [
 ["Bài thi đo một ngày, trong điều kiện chuẩn hóa.","Năng lực thật thể hiện mỗi ngày, trong tình huống không lường trước."],
 ["Đề có chủ đề “an toàn”, giọng chuẩn, tốc độ kiểm soát.","Đời thực có giọng vùng miền, nói chen, tiếng ồn, tiếng lóng."],
 ["Bài viết theo khuôn thể loại (lettre, article, synthèse).","Công việc đòi hỏi email ngắn, tin nhắn, ghi chú, báo cáo theo chuẩn của từng nơi."],
 ["Có thể đạt điểm nhờ chiến thuật làm bài.","Chiến thuật không thay được vốn từ và phản xạ."],
 ["Mục tiêu: qua ngưỡng 50/100.","Mục tiêu: được người bản xứ đối xử như người đối thoại ngang hàng."]
];
FR.examAdvice = [
 "Chỉ dành 20–30% thời gian luyện thi trong 2–3 tháng trước kỳ thi; phần còn lại vẫn là học ngôn ngữ thật.",
 "Đừng thi khi vừa chạm ngưỡng: hãy đạt ổn định ≥ 65/100 ở 2–3 đề mẫu trước khi đăng ký — trình độ “vừa đủ đậu” sẽ tụt nhanh sau kỳ thi.",
 "Sau khi đậu, giữ nguyên thói quen hằng ngày: chứng chỉ là cột mốc, không phải đích đến.",
 "Dùng tiêu chí chấm như công cụ tự sửa lâu dài: năm tiêu chí của bài viết cũng là năm tiêu chí của một văn bản tốt ngoài đời."
];
FR.exams = [
{id:"delf-a1", code:"DELF A1", lv:"A1", collective:"1 giờ 20 phút", pass:"50/100, mỗi phần tối thiểu 5/25",
 src:"https://www.france-education-international.fr/diplome/delf-tout-public/niveau-a1",
 samples:"https://www.france-education-international.fr/diplome/delf-tout-public/niveau-a1/exemples-sujets",
 parts:[
  {k:"co", name:"Compréhension de l’oral", dur:"20 phút", fmt:"4 bài", pts:25, what:"Nghe tài liệu ngắn về đời sống hằng ngày (thông báo, tin nhắn thoại, hội thoại) và trả lời câu hỏi.",
   strat:["Đọc toàn bộ câu hỏi trước khi băng chạy — gạch chân từ khóa: quand, où, combien.","Lượt nghe 1: trả lời câu chắc chắn; lượt nghe 2: kiểm tra và điền nốt.","Chú ý số, giờ, ngày, giá — các câu hỏi A1 xoay quanh thông tin này."],
   traps:["Nghe được một từ trong đáp án là chọn ngay — đề thường cài từ nghe được vào đáp án sai.","Bỏ trống: không bị trừ điểm khi đoán, nên luôn chọn một đáp án."]},
  {k:"ce", name:"Compréhension des écrits", dur:"30 phút", fmt:"4 bài", pts:25, what:"Đọc văn bản ngắn (tin nhắn, quảng cáo, biển báo, lịch trình) và trả lời câu hỏi.",
   strat:["Phân bổ khoảng 7 phút mỗi bài, 2 phút soát cuối.","Đọc câu hỏi trước, rồi tìm đúng chỗ trong văn bản (đọc tìm thông tin)."],
   traps:["Đọc kỹ từng chữ từ đầu đến cuối — mất thời gian vô ích."]},
  {k:"pe", name:"Production écrite", dur:"30 phút", fmt:"2 bài: điền phiếu + viết tin nhắn tối thiểu 40 từ", pts:25, what:"Điền thông tin cá nhân vào phiếu; viết bưu thiếp / tin nhắn / email ngắn.",
   strat:["10 phút điền phiếu, 15 phút viết tin nhắn, 5 phút soát.","Viết đủ mọi ý đề yêu cầu — mỗi ý thiếu là mất điểm “réalisation de la tâche”.","Có chào và ký tên phù hợp người nhận."],
   traps:["Viết dưới số từ tối thiểu.","Quên hòa hợp giống – số (une amie française)."]},
  {k:"po", name:"Production orale", dur:"5–7 phút, chuẩn bị 10 phút", fmt:"3 phần: entretien dirigé / échange d’informations / dialogue simulé", pts:25, what:"Trả lời câu hỏi về bản thân; đặt câu hỏi cho giám khảo từ các thẻ từ; nhập vai mua bán.",
   strat:["Chuẩn bị sẵn phần giới thiệu bản thân 1 phút.","Phần échange: đặt câu hỏi đúng dạng (Est-ce que… ? / Tu… ?) với mỗi thẻ từ.","Phần dialogue: chào, hỏi giá, mua, trả tiền, cảm ơn."],
   traps:["Trả lời một chữ (« Oui. »). Hãy nói thành câu.","Quên chào và cảm ơn trong nhập vai."]}
 ],
 errors:["Không đọc kỹ yêu cầu phần viết, thiếu một nội dung bắt buộc.","Lẫn tu / vous trong cùng một bài.","Phát âm mạo từ không rõ khiến giám khảo không nghe ra giống."],
 model:{part:"Production écrite — bài 2", task:"Vous êtes en vacances à Nice. Vous écrivez une carte postale à un ami français : vous parlez du temps, de vos activités et de votre hôtel. (40 mots minimum)",
  text:"Salut Thomas !\n\nJe suis à Nice avec ma sœur depuis lundi. Il fait très beau et chaud. Le matin, nous allons à la plage et l’après-midi, nous visitons la vieille ville. L’hôtel est petit mais très confortable, près de la mer.\n\nÀ bientôt !\nLinh",
  notes:["Đủ ba nội dung đề yêu cầu: thời tiết, hoạt động, khách sạn.","Chào và kết phù hợp bưu thiếp gửi bạn (Salut, À bientôt).","Câu đơn đúng ngữ pháp, có từ nối et, mais; mốc thời gian le matin / l’après-midi.","Khoảng 50 từ, vượt mức tối thiểu mà không lan man."]},
 mock:[
  {part:"PE", task:"Vous vous inscrivez à un club de sport. Remplissez la fiche : nom, prénom, nationalité, âge, adresse, sport préféré, jours disponibles."},
  {part:"PE", task:"Vous invitez un ami à dîner chez vous samedi. Vous écrivez un message : vous donnez l’heure, l’adresse et ce que vous allez préparer. (40 mots minimum)"},
  {part:"PO", task:"Entretien dirigé : présentez-vous (nom, âge, pays, profession, famille, loisirs)."},
  {part:"PO", task:"Dialogue simulé : vous achetez des fruits au marché. Vous demandez les prix, vous choisissez et vous payez."}
 ]},
{id:"delf-a2", code:"DELF A2", lv:"A2", collective:"1 giờ 40 phút", pass:"50/100, mỗi phần tối thiểu 5/25",
 src:"https://www.france-education-international.fr/diplome/delf-tout-public/niveau-a2",
 samples:"https://www.france-education-international.fr/diplome/delf-tout-public/niveau-a2/exemples-sujets",
 parts:[
  {k:"co", name:"Compréhension de l’oral", dur:"25 phút", fmt:"4 bài", pts:25, what:"Thông báo công cộng, tin nhắn thoại, hội thoại và bản tin ngắn về chủ đề quen thuộc.",
   strat:["Dự đoán bối cảnh từ câu hỏi: ga tàu? cửa hàng? điện thoại?","Ghi nhanh từ khóa khi nghe, không viết cả câu."],
   traps:["Câu hỏi về thái độ / cảm xúc của người nói — nghe ngữ điệu, không chỉ từ."]},
  {k:"ce", name:"Compréhension des écrits", dur:"30 phút", fmt:"4 bài", pts:25, what:"Thư, email, quảng cáo, hướng dẫn, bài báo ngắn.",
   strat:["Đọc câu hỏi trước; đọc lướt toàn bài 1 phút; rồi tìm thông tin.","Phân bổ khoảng 7 phút mỗi bài."],
   traps:["Đáp án dùng từ đồng nghĩa với văn bản — đừng tìm từ y hệt."]},
  {k:"pe", name:"Production écrite", dur:"45 phút", fmt:"2 bài, mỗi bài tối thiểu 60 từ", pts:25, what:"Kể một sự kiện / trải nghiệm; viết thư mời, cảm ơn, xin lỗi, đề nghị…",
   strat:["Mỗi bài khoảng 20 phút, 5 phút soát.","Kể chuyện: passé composé cho sự kiện, imparfait cho mô tả.","Liên từ trình tự: d’abord, ensuite, puis, enfin."],
   traps:["Chỉ dùng thì hiện tại khi đề yêu cầu kể chuyện quá khứ.","Sai thể loại: viết như tin nhắn khi đề yêu cầu thư."]},
  {k:"po", name:"Production orale", dur:"6–8 phút, chuẩn bị 10 phút", fmt:"3 phần: entretien dirigé / monologue suivi / exercice en interaction", pts:25, what:"Giới thiệu bản thân; nói liên tục về một chủ đề quen thuộc; nhập vai một tình huống đời thường.",
   strat:["Monologue: ý chính + 2–3 chi tiết + ví dụ cá nhân.","Interaction: chủ động hỏi lại, đề xuất, thương lượng."],
   traps:["Đọc thuộc lòng bài soạn sẵn — giám khảo nhận ra và hỏi lệch đi."]}
 ],
 errors:["Lẫn passé composé với être / avoir.","Không phân biệt imparfait / passé composé khi kể.","Bài viết không có lời chào – kết phù hợp."],
 model:{part:"Production écrite", task:"Vous avez organisé une fête pour votre anniversaire samedi dernier. Vous écrivez à une amie qui n’a pas pu venir pour lui raconter la soirée. (60 mots minimum)",
  text:"Chère Julie,\n\nTu nous as manqué samedi soir ! La fête était super : nous étions quinze à la maison. D’abord, nous avons mangé des nems et un gros gâteau au chocolat. Ensuite, Paul a joué de la guitare et nous avons dansé jusqu’à deux heures du matin. J’ai reçu de jolis cadeaux, j’étais très contente.\n\nOn se voit la semaine prochaine ?\nBises,\nMinh",
  notes:["Đúng thể loại thư thân mật: Chère…, Bises.","imparfait cho mô tả (était, étions, j’étais), passé composé cho sự kiện (avons mangé, a joué).","Từ nối trình tự d’abord, ensuite.","Kết bằng câu hỏi giữ liên lạc — tự nhiên và giao tiếp."]},
 mock:[
  {part:"PE", task:"Vous avez passé un week-end dans une ville que vous ne connaissiez pas. Vous écrivez un message à un ami pour raconter votre séjour. (60 mots minimum)"},
  {part:"PE", task:"Un collègue vous invite à son pot de départ, mais vous ne pouvez pas y aller. Vous lui répondez pour vous excuser et proposer autre chose. (60 mots minimum)"},
  {part:"PO", task:"Monologue suivi : parlez de votre quartier. Qu’est-ce que vous aimez ? Qu’est-ce que vous voudriez changer ?"},
  {part:"PO", task:"Interaction : vous avez acheté un pull trop petit. Vous allez au magasin pour l’échanger."}
 ]},
{id:"delf-b1", code:"DELF B1", lv:"B1", collective:"1 giờ 55 phút", pass:"50/100, mỗi phần tối thiểu 5/25",
 src:"https://www.france-education-international.fr/diplome/delf-tout-public/niveau-b1",
 samples:"https://www.france-education-international.fr/diplome/delf-tout-public/niveau-b1/exemples-sujets",
 parts:[
  {k:"co", name:"Compréhension de l’oral", dur:"25 phút", fmt:"3 bài", pts:25, what:"Hội thoại, phỏng vấn, chương trình phát thanh về chủ đề quen thuộc.",
   strat:["Đọc câu hỏi trong thời gian được cho, dự đoán nội dung.","Phân biệt ý kiến của từng người nói: ai nghĩ gì?"],
   traps:["Câu hỏi về quan điểm: người nói có thể nêu ý kiến người khác trước rồi mới nói ý mình."]},
  {k:"ce", name:"Compréhension des écrits", dur:"45 phút", fmt:"2 bài", pts:25, what:"Văn bản thông tin và văn bản nêu quan điểm (báo, diễn đàn, quảng cáo).",
   strat:["Đọc lướt để nắm cấu trúc trước khi trả lời.","Gạch dưới từ nối — chúng chỉ ra quan hệ logic mà câu hỏi hay khai thác."],
   traps:["Chọn đáp án đúng với hiểu biết của bạn nhưng không có trong văn bản."]},
  {k:"pe", name:"Production écrite", dur:"45 phút", fmt:"1 bài, tối thiểu 160 từ", pts:25, what:"Bài viết nêu quan điểm (diễn đàn, thư, bài báo) về một chủ đề quen thuộc.",
   strat:["5–8 phút dàn ý: quan điểm, 2–3 luận cứ, ví dụ, kết luận.","30 phút viết, 7 phút soát lỗi (động từ, hòa hợp, chính tả).","Nêu quan điểm rõ ngay đầu bài."],
   traps:["Chỉ liệt kê ý, không có ví dụ.","Không theo thể loại (diễn đàn cần lời chào cộng đồng, thư cần công thức)."]},
  {k:"po", name:"Production orale", dur:"15 phút, chuẩn bị 10 phút", fmt:"3 phần: entretien dirigé / expression d’un point de vue / exercice en interaction", pts:25, what:"Nói về bản thân; trình bày quan điểm từ một tài liệu ngắn; nhập vai giải quyết tình huống.",
   strat:["Thời gian chuẩn bị dành cho phần quan điểm: xác định vấn đề, ý kiến, 2 luận cứ, ví dụ.","Phần interaction: lập luận, thuyết phục, chấp nhận thỏa hiệp."],
   traps:["Tóm tắt tài liệu thay vì nêu quan điểm của mình về vấn đề."]}
 ],
 errors:["Dùng subjonctif / conditionnel sai khi muốn nâng cấp bài.","Lặp “je pense que”, “important”.","Bài nói thiếu cấu trúc: không có mở – thân – kết."],
 model:{part:"Production écrite", task:"Sur un forum, on demande : « Faut-il interdire les téléphones portables à l’école ? » Vous donnez votre opinion. (160 mots minimum)",
  text:"Bonjour à tous,\n\nJe voudrais réagir à cette question qui me semble essentielle. À mon avis, il ne faut pas interdire complètement les portables à l’école, mais il faut en limiter l’usage.\n\nD’un côté, je comprends les parents et les professeurs inquiets. Les élèves passent beaucoup de temps sur les réseaux sociaux et ils sont souvent distraits pendant les cours. De plus, le portable peut favoriser le harcèlement entre élèves.\n\nD’un autre côté, le téléphone peut être un outil utile. Par exemple, on peut l’utiliser pour faire des recherches, pour apprendre une langue ou pour contacter sa famille en cas de problème. Interdire, ce n’est pas apprendre aux jeunes à bien s’en servir.\n\nC’est pourquoi une solution intermédiaire me paraît plus efficace : les élèves pourraient garder leur téléphone, mais éteint pendant les cours, sauf si le professeur leur demande de l’utiliser.\n\nEt vous, qu’en pensez-vous ?\nThao",
  notes:["Thể loại diễn đàn: chào cộng đồng, kết bằng câu hỏi mở.","Quan điểm rõ ngay đoạn đầu.","Hai mặt của vấn đề với từ nối D’un côté / D’un autre côté / De plus / Par exemple / C’est pourquoi.","conditionnel cho đề xuất (pourraient); đại từ en, s’en servir.","Từ vựng chủ đề chính xác: harcèlement, distraits, outil."]},
 mock:[
  {part:"PE", task:"Votre ville veut rendre le centre-ville piéton. Vous écrivez au journal local pour donner votre avis. (160 mots minimum)"},
  {part:"PE", task:"Un ami hésite à partir étudier un an à l’étranger. Vous lui écrivez pour le conseiller. (160 mots minimum)"},
  {part:"PO", task:"Point de vue : « De plus en plus de personnes choisissent de vivre sans voiture. » Qu’en pensez-vous ?"},
  {part:"PO", task:"Interaction : votre colocataire ne fait jamais le ménage. Vous en discutez avec lui pour trouver une solution."}
 ]},
{id:"delf-b2", code:"DELF B2", lv:"B2", collective:"2 giờ 30 phút", pass:"50/100, mỗi phần tối thiểu 5/25",
 src:"https://www.france-education-international.fr/diplome/delf-tout-public/niveau-b2",
 samples:"https://www.france-education-international.fr/diplome/delf-tout-public/niveau-b2/exemples-sujets",
 parts:[
  {k:"co", name:"Compréhension de l’oral", dur:"30 phút", fmt:"2 bài", pts:25, what:"Phỏng vấn, phóng sự, chương trình phát thanh, bài trình bày về chủ đề cụ thể hoặc trừu tượng.",
   strat:["Ghi chú theo cột: ý chính | luận cứ | ví dụ | quan điểm.","Nhận diện người nói và lập trường của từng người.","Câu hỏi đi theo trình tự tài liệu — dùng chúng làm bản đồ khi nghe."],
   traps:["Nhầm ý kiến được dẫn lại với ý kiến của người nói.","Mất tập trung ở lượt nghe đầu vì cố hiểu từng từ."]},
  {k:"ce", name:"Compréhension des écrits", dur:"1 giờ", fmt:"2 bài", pts:25, what:"Bài báo thông tin và bài nghị luận; nhận diện quan điểm, giọng điệu, hàm ý.",
   strat:["Đọc tiêu đề, đoạn đầu, đoạn cuối trước để nắm luận đề.","Tìm từ ngữ tình thái để xác định thái độ tác giả.","Khoảng 25 phút mỗi bài, 10 phút soát."],
   traps:["Câu hỏi về giọng điệu (ironique, critique, nuancé) — đáp án dựa trên cách viết, không chỉ nội dung."]},
  {k:"pe", name:"Production écrite", dur:"1 giờ", fmt:"1 bài, tối thiểu 250 từ", pts:25, what:"Văn bản lập luận: thư chính thức, bài báo, bài diễn đàn nêu và bảo vệ quan điểm.",
   strat:["10 phút: phân tích đề (thể loại, người nhận, vai), dàn ý.","40 phút viết; 10 phút soát và đếm từ.","Mỗi đoạn một luận điểm + ví dụ cụ thể; nhượng bộ trước khi phản bác."],
   traps:["Quên thể loại (thư thiếu công thức, bài báo thiếu tiêu đề).","Lan man ngoài vai được giao."]},
  {k:"po", name:"Production orale", dur:"20 phút, chuẩn bị 30 phút", fmt:"2 phần: monologue suivi / exercice en interaction", pts:25, what:"Trình bày và bảo vệ quan điểm từ một tài liệu ngắn; sau đó tương tác với giám khảo (thường là nhập vai, thuyết phục hoặc thương lượng).",
   strat:["Monologue: nêu vấn đề (problématique) → dàn ý công bố trước → 2–3 luận điểm có ví dụ → kết luận.","Interaction: lắng nghe lập luận của giám khảo, nhắc lại, nhượng bộ, phản bác, đề xuất.","Viết dàn ý, không viết câu hoàn chỉnh khi chuẩn bị."],
   traps:["Đọc bài soạn sẵn.","Chỉ tóm tắt tài liệu, không phát triển quan điểm.","Im lặng khi bị phản bác: hãy dùng câu đệm để giành thời gian."]}
 ],
 errors:["Quá ít ví dụ cụ thể — lập luận chung chung.","Văn phong lẫn lộn (du coup, ça trong thư chính thức).","Từ nối lặp lại (de plus, de plus…).","Không đếm từ, viết dưới 250 từ."],
 model:{part:"Production écrite", task:"La mairie de votre ville a décidé de transformer un parc du centre en parking. Vous écrivez au maire pour exprimer votre désaccord et proposer d’autres solutions. (250 mots minimum)",
  text:"Monsieur le Maire,\n\nHabitant du quartier Saint-Michel depuis dix ans, je me permets de vous écrire au sujet du projet de transformation du parc des Tilleuls en parking, annoncé dans le bulletin municipal du mois dernier.\n\nSi je comprends la nécessité de faciliter le stationnement en centre-ville, je ne peux cependant pas approuver ce projet, et ce pour plusieurs raisons.\n\nTout d’abord, ce parc constitue l’un des derniers espaces verts du quartier. Il est fréquenté chaque jour par des familles, des personnes âgées et les élèves de l’école voisine. Le supprimer reviendrait à priver des centaines d’habitants d’un lieu de rencontre et de détente.\n\nEnsuite, à l’heure où les villes cherchent à lutter contre les îlots de chaleur, abattre des arbres centenaires me paraît en contradiction avec les engagements environnementaux de la municipalité.\n\nEnfin, un nouveau parking risquerait d’attirer davantage de voitures dans des rues déjà saturées, ce qui aggraverait la pollution et le bruit.\n\nPlutôt que de sacrifier ce parc, ne serait-il pas possible d’envisager d’autres solutions ? On pourrait, par exemple, créer des parkings relais à l’entrée de la ville, reliés au centre par des navettes gratuites, ou encore développer le réseau de pistes cyclables.\n\nJe suis convaincu qu’une concertation avec les habitants permettrait de trouver une solution satisfaisante pour tous. Je me tiens à votre disposition pour en discuter lors d’une prochaine réunion de quartier.\n\nJe vous prie d’agréer, Monsieur le Maire, l’expression de ma haute considération.\n\nNam Nguyen",
  notes:["Công thức thư gửi thị trưởng: Monsieur le Maire… haute considération.","Câu mở bằng đồng vị ngữ (Habitant du quartier… depuis dix ans) — cấu trúc B2+ tự nhiên.","Nhượng bộ trước khi phản đối: Si je comprends…, je ne peux cependant pas…","Ba luận điểm có trình tự (Tout d’abord / Ensuite / Enfin), mỗi luận điểm có hệ quả cụ thể.","conditionnel để thuyết phục lịch sự (reviendrait, risquerait, permettrait) và câu hỏi tu từ.","Có đề xuất thay thế — đáp ứng phần thứ hai của đề."]},
 mock:[
  {part:"PE", task:"Article : votre entreprise envisage d’imposer quatre jours de présence au bureau par semaine. Vous écrivez un article pour le journal interne afin de défendre le maintien du télétravail. (250 mots minimum)"},
  {part:"PE", task:"Lettre : votre université a supprimé les cours de langues gratuits. Vous écrivez au président de l’université pour protester et proposer des solutions. (250 mots minimum)"},
  {part:"PO", task:"Monologue : « Faut-il taxer davantage les billets d’avion pour protéger le climat ? » Présentez et défendez votre point de vue."},
  {part:"PO", task:"Interaction : vous voulez convaincre votre responsable de vous accorder une formation payée par l’entreprise. Il/elle hésite."}
 ]},
{id:"dalf-c1", code:"DALF C1", lv:"C1", collective:"4 giờ", pass:"50/100, mỗi phần tối thiểu 5/25",
 src:"https://www.france-education-international.fr/article/dalf-c1",
 samples:"https://www.france-education-international.fr/diplome/dalf/exemples-sujets",
 parts:[
  {k:"co", name:"Compréhension de l’oral", dur:"40 phút", fmt:"2 bài", pts:25, what:"Một tài liệu dài (phỏng vấn, hội thảo, chương trình phát thanh) và một nhóm tài liệu ngắn.",
   strat:["Ghi chú có cấu trúc (lề trái: luận điểm; lề phải: ví dụ, số liệu).","Bắt từ chỉ thái độ và lập trường: nuancer, contester, se féliciter de…"],
   traps:["Hiểu chung chung nhưng bỏ lỡ sắc thái mà câu hỏi nhắm tới."]},
  {k:"ce", name:"Compréhension des écrits", dur:"50 phút", fmt:"1 bài", pts:25, what:"Một văn bản dài và khó (bài báo phân tích, tiểu luận, văn bản văn học hoặc khoa học phổ thông).",
   strat:["Đọc tổng thể 8–10 phút, ghi một dòng tóm tắt cho mỗi đoạn.","Trả lời theo trình tự; đánh dấu dòng tham chiếu trong văn bản."],
   traps:["Đáp án diễn đạt lại ý văn bản bằng từ khác — người đọc hời hợt chọn đáp án chép lại từ văn bản nhưng sai nghĩa."]},
  {k:"pe", name:"Production écrite", dur:"2 giờ 30 phút", fmt:"2 bài: synthèse 220–240 từ + văn bản lập luận tối thiểu 250 từ", pts:25, what:"Tổng hợp khách quan hai (hoặc nhiều) tài liệu; sau đó viết bài lập luận (essai, article, lettre…) về chủ đề liên quan.",
   strat:["Synthèse ≈ 1 giờ: bảng đối chiếu ý giữa các tài liệu → dàn ý theo Ý (không theo tài liệu) → viết, có tiêu đề.","Lập luận ≈ 1 giờ 15: problématique, dàn ý 2–3 phần, ví dụ, kết luận có ouverture.","15 phút cuối: soát và đếm từ của synthèse."],
   traps:["Synthèse có ý kiến cá nhân hoặc “je” — lỗi nặng.","Tóm tắt từng tài liệu riêng rẽ thay vì đối chiếu.","Chép nguyên câu của tài liệu.","Vượt hoặc thiếu số từ quy định."]},
  {k:"po", name:"Production orale", dur:"30 phút, chuẩn bị 1 giờ", fmt:"2 phần: monologue suivi (exposé) rồi exercice en interaction", pts:25, what:"Exposé từ một hồ sơ tài liệu, sau đó thảo luận với giám khảo.",
   strat:["Chuẩn bị: 15 phút đọc hồ sơ, 25 phút dàn ý, 10 phút ví dụ, 10 phút tập mở – kết.","Exposé: mở bài (dẫn dắt → problématique → công bố dàn ý), 2–3 phần, kết luận.","Thảo luận: thừa nhận – sắc thái hóa – phản biện; xin làm rõ câu hỏi khi cần."],
   traps:["Đọc ghi chú.","Diễn giải tài liệu thay vì xây lập luận riêng từ chúng.","Phản ứng phòng thủ trước câu hỏi phản biện."]}
 ],
 errors:["Synthèse mang quan điểm cá nhân.","Dàn ý không công bố, chuyển đoạn đột ngột.","Văn phong không ổn định.","Từ vựng chính xác nhưng lặp lại."],
 model:{part:"Synthèse (≈ 225 từ)", task:"Document 1 — un article de presse présente le télétravail comme un progrès : fin des trajets, meilleure concentration, productivité stable selon les employeurs interrogés. Document 2 — une étude sociologique souligne l’isolement, l’effacement des frontières entre vie privée et vie professionnelle et les inégalités de logement.",
  text:"Le télétravail : liberté nouvelle ou isolement programmé ?\n\nDepuis quelques années, le télétravail s’est imposé dans de nombreuses entreprises. Les deux documents examinés, un article de presse et une étude sociologique, en dressent un bilan contrasté : si ses avantages pratiques sont reconnus, ses effets sur la vie sociale et l’équilibre personnel suscitent des inquiétudes.\n\nLes deux auteurs s’accordent d’abord sur un point : travailler à domicile modifie profondément l’organisation du quotidien. Pour l’article, cette évolution est avant tout bénéfique, puisque la suppression des trajets libère du temps et que les salariés se disent plus concentrés, sans baisse de productivité selon les employeurs.\n\nL’étude, en revanche, met l’accent sur le revers de la médaille. Privés des échanges informels du bureau, certains salariés souffrent d’isolement, tandis que la frontière entre vie professionnelle et vie privée tend à s’effacer.\n\nEnfin, le second document souligne une dimension que le premier passe sous silence : tous les travailleurs ne sont pas égaux face au télétravail. Disposer d’un logement spacieux et calme reste un privilège, de sorte que cette pratique risque de creuser les inégalités.\n\nAinsi, loin d’être une solution universelle, le télétravail apparaît comme un mode d’organisation dont les bénéfices dépendent largement des conditions dans lesquelles il s’exerce.",
  notes:["Có tiêu đề dạng câu hỏi — tóm được vấn đề chung.","Hoàn toàn trung lập: không “je”, không đánh giá cá nhân.","Tổ chức theo Ý, đối chiếu tài liệu trong cùng đoạn (s’accordent, en revanche, passe sous silence).","Diễn đạt lại, không chép nguyên câu.","Kết luận tổng hợp, không thêm ý mới."]},
 mock:[
  {part:"PE", task:"Essai : « L’intelligence artificielle va-t-elle rendre l’apprentissage des langues inutile ? » Vous rédigez un essai argumenté. (250 mots minimum)"},
  {part:"PE", task:"Article : la ville où vous vivez veut interdire les locations touristiques de courte durée dans le centre. Vous rédigez un article pour un magazine local. (250 mots minimum)"},
  {part:"PO", task:"Exposé à partir d’un dossier sur le thème : « La sobriété énergétique est-elle compatible avec la croissance ? »"}
 ]},
{id:"dalf-c2", code:"DALF C2", lv:"C2", collective:"3 giờ 30 phút", pass:"50/100, mỗi phần tối thiểu 10/50",
 src:"https://www.france-education-international.fr/article/dalf-c2",
 samples:"https://www.france-education-international.fr/diplome/dalf/dalf-c2-exemples-de-sujets",
 parts:[
  {k:"cpo", name:"Compréhension et production orales", dur:"30 phút, chuẩn bị 1 giờ", fmt:"3 bài: compte rendu tài liệu âm thanh (nghe 2 lần) / développement personnel từ vấn đề trong tài liệu / débat với giám khảo", pts:50, what:"Tái hiện nội dung tài liệu nghe, phát triển quan điểm riêng, rồi tranh luận.",
   strat:["Nghe lần 1: nắm cấu trúc; lần 2: bổ sung luận cứ, ví dụ, sắc thái.","Compte rendu: tái cấu trúc, không kể lại theo thứ tự băng.","Développement: problématique riêng, dàn ý, ví dụ đa lĩnh vực.","Débat: bảo vệ, nhượng bộ có chủ đích, chuyển văn phong linh hoạt."],
   traps:["Lẫn compte rendu (khách quan) với ý kiến cá nhân.","Ghi chú quá nhiều, mất mạch khi nói."]},
  {k:"cpe", name:"Compréhension et production écrites", dur:"3 giờ 30 phút", fmt:"1 bài: viết văn bản có cấu trúc (article, éditorial, rapport, discours…) từ hồ sơ tài liệu khoảng 2.000 từ", pts:50, what:"Đọc, chọn lọc, tổ chức lại thông tin từ hồ sơ và viết một văn bản đúng thể loại, có lập trường.",
   strat:["≈ 1 giờ đọc và phân tích hồ sơ (bảng ý theo chủ đề).","≈ 30 phút dàn ý theo thể loại và người đọc được giao.","≈ 1 giờ 30 viết; ≈ 30 phút soát.","Dùng tài liệu làm chất liệu, không phải khung bài."],
   traps:["Sai thể loại (éditorial có lập trường; rapport khách quan, có đề xuất).","Liệt kê tài liệu thay vì lập luận."]}
 ],
 errors:["Không phân biệt thể loại và người đọc.","Câu phức nhưng mơ hồ.","Thiếu sắc thái: khẳng định tuyệt đối."],
 model:{part:"Mở bài một éditorial", task:"Hồ sơ về “la place du travail dans nos vies”. Đề yêu cầu một éditorial cho một tạp chí văn hóa.",
  text:"Le travail, valeur cardinale ou contrainte à réinventer ?\n\nIl fut un temps où l’on se définissait d’abord par son métier. Interrogez aujourd’hui un trentenaire : il vous parlera peut-être de ses passions, de ses engagements, de sa famille — et, en dernier lieu seulement, de son emploi. Faut-il y voir le signe d’une désaffection générale, comme le répètent volontiers certains commentateurs ? Rien n’est moins sûr. Car si le rapport au travail se transforme, c’est moins par rejet que par exigence : on ne demande plus seulement à un emploi de nourrir, mais de faire sens.",
  notes:["Tiêu đề dạng câu hỏi gây tranh luận, đúng tinh thần éditorial.","Mở bằng hình ảnh cụ thể, nhịp câu đa dạng, có passé simple văn chương (Il fut un temps).","Câu hỏi tu từ và phản bác (Rien n’est moins sûr) xác lập lập trường.","Đối lập tinh tế: moins par rejet que par exigence."]},
 mock:[
  {part:"CPE", task:"À partir d’un dossier sur la place des écrans chez les enfants, rédigez un rapport destiné au conseil municipal, avec des recommandations. (≈ 700 mots)"},
  {part:"CPO", task:"Compte rendu puis développement : un document sonore sur la gratuité des transports publics. Problématique possible : la gratuité est-elle une politique sociale ou écologique ?"}
 ]}
];
