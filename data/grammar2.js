/* Ngữ pháp B1–C2 */
window.FR = window.FR || {};
FR.grammar = (FR.grammar || []).concat([
{id:"g-pqp", t:"Le plus-que-parfait", vi:"Quá khứ của quá khứ", lv:["B1"], cat:"Động từ & thì",
 sum:"Sự việc xảy ra TRƯỚC một mốc quá khứ khác.",
 s:[
  {h:"Bản chất & logic", p:"Plus-que-parfait đặt một sự việc **trước** một mốc quá khứ đã có. Cấu tạo: avoir / être ở imparfait + participe passé. Không có nó, câu chuyện quá khứ của bạn bị “phẳng” và người nghe không biết việc nào xảy ra trước."},
  {h:"Ví dụ", ex:[["Quand je suis arrivé, le film avait déjà commencé.","Khi tôi đến thì phim đã bắt đầu rồi."],["Elle m’a dit qu’elle était déjà venue à Hanoï.","Cô ấy bảo tôi là cô ấy từng đến Hà Nội rồi."],["Si j’avais su, je serais venu.","Giá mà biết trước thì tôi đã đến."]]},
  {h:"Lỗi thường gặp", err:[["Quand je suis arrivé, le film a déjà commencé.","Quand je suis arrivé, le film avait déjà commencé.","Việc xảy ra trước một mốc quá khứ khác → plus-que-parfait."]]}
 ],
 q:[{k:"fill", q:"Il était fatigué parce qu’il ___ (mal dormir).", a:["avait mal dormi"], w:"Việc ngủ kém xảy ra trước trạng thái mệt."},
    {k:"mcq", q:"J’ai retrouvé le livre que j’___ perdu.", o:["ai","avais","aurais"], a:1, w:"Đánh mất trước khi tìm lại."}]},

{id:"g-conditionnel", t:"Le conditionnel présent", vi:"Thức điều kiện hiện tại", lv:["B1"], cat:"Thức",
 sum:"Thế giới khả dĩ: lịch sự, giả định, lời khuyên, tin chưa kiểm chứng.",
 s:[
  {h:"Bản chất & logic", p:"Conditionnel nói về **thế giới khả dĩ**: điều có thể xảy ra nếu…, lời đề nghị lịch sự, mong ước, lời khuyên và tin chưa kiểm chứng trên báo chí. Cấu tạo: **gốc futur + đuôi imparfait** (-ais, -ais, -ait, -ions, -iez, -aient)."},
  {h:"Bốn công dụng", tb:{h:["Công dụng","Ví dụ"], r:[["Lịch sự","Je voudrais… Pourriez-vous… ? Ça vous dérangerait de… ?"],["Lời khuyên","Tu devrais… À ta place, je…"],["Mong ước","J’aimerais… Ce serait bien de…"],["Tin chưa xác nhận","Selon nos informations, le ministre démissionnerait."]]}},
  {h:"Ví dụ", ex:[["Pourriez-vous parler un peu plus lentement ?","Anh/chị có thể nói chậm hơn một chút được không?"],["À ta place, je refuserais.","Ở vị trí bạn, mình sẽ từ chối."],["L’incendie aurait fait trois victimes.","Đám cháy được cho là đã làm ba người thiệt mạng (chưa xác nhận)."]]},
  {h:"Lỗi thường gặp", err:[["Je veux un café. (ở quán, nghe cộc)","Je voudrais un café, s’il vous plaît. / Je vais prendre un café.","Lịch sự bằng conditionnel hoặc “je vais prendre”."],["Si j’aurais le temps…","Si j’avais le temps…","Không bao giờ dùng conditionnel ngay sau si điều kiện."]]}
 ],
 q:[{k:"fill", q:"Tu ___ (devoir) te reposer.", a:["devrais"], w:"Lời khuyên → conditionnel."},
    {k:"mcq", q:"Nghĩa của « Le suspect serait en fuite » :", o:["Nghi phạm sẽ bỏ trốn","Nghi phạm được cho là đang lẩn trốn","Nghi phạm đã bị bắt"], a:1, w:"Conditionnel báo chí = tin chưa được xác nhận."}]},

{id:"g-hypothese", t:"L’hypothèse avec si", vi:"Câu điều kiện với si", lv:["B1"], cat:"Thức",
 sum:"Càng xa thực tế, thì càng lùi.",
 s:[
  {h:"Bản chất & logic", p:"Tiếng Việt dùng “nếu… thì…” cho mọi mức độ. Tiếng Pháp mã hóa **mức độ thực tế** bằng thì: càng xa thực tế, thì càng lùi về quá khứ."},
  {h:"Bảng tổng hợp", tb:{h:["Loại","Mệnh đề si","Mệnh đề chính","Ví dụ"], r:[["Có thật / có khả năng","si + présent","présent / futur / impératif","Si tu veux, on y va."],["Không thật ở hiện tại","si + imparfait","conditionnel présent","Si j’avais le temps, je voyagerais."],["Không thật ở quá khứ","si + plus-que-parfait","conditionnel passé","Si j’avais su, je serais venu."],["Hỗn hợp","si + plus-que-parfait","conditionnel présent","Si j’avais étudié la médecine, je serais médecin aujourd’hui."]]}},
  {h:"Cách diễn đạt giả định khác", ul:["au cas où + conditionnel: [[Prends un parapluie au cas où il pleuvrait.]]","à condition que + subjonctif; pourvu que + subjonctif.","en cas de + danh từ: [[en cas d’urgence]].","sans / avec + danh từ: [[Sans ton aide, j’aurais échoué.]]"]},
  {h:"Lỗi thường gặp", err:[["Si j’aurais su…","Si j’avais su…","Câu học sinh Pháp hay nhắc nhau: “Les si n’aiment pas les -rais”."]]}
 ],
 q:[{k:"mcq", q:"Si j’étais riche, je ___ une maison au bord de la mer.", o:["achèterai","achèterais","achetais"], a:1, w:"si + imparfait → conditionnel présent."},
    {k:"mcq", q:"Si tu m’avais prévenu, je ___.", o:["serais venu","viendrais","suis venu"], a:0, w:"si + plus-que-parfait → conditionnel passé."}]},

{id:"g-subjonctif", t:"Le subjonctif présent", vi:"Thức giả định hiện tại", lv:["B1","B2"], cat:"Thức",
 sum:"Subjonctif trình bày sự việc như một ý tưởng (mong, sợ, cần, ngờ), không như sự thật.",
 s:[
  {h:"Bản chất & logic", p:"Subjonctif không phải một “thì” mà là một **thức**. Indicatif nói “đây là thực tế”; subjonctif nói “đây là điều tôi **mong, cảm thấy, đòi hỏi, nghi ngờ**”. Gần như luôn đứng sau **que**. Đừng học thuộc danh sách máy móc — hãy tự hỏi: người nói đang khẳng định một sự thật, hay đang nhìn nó qua lăng kính ý muốn / cảm xúc?"},
  {h:"Cấu tạo", ul:["Gốc của “ils” ở présent + -e, -es, -e, -ions, -iez, -ent: ils finissent → que je finisse.","Bất quy tắc: être (que je sois), avoir (que j’aie), aller (que j’aille), faire (que je fasse), pouvoir (que je puisse), savoir (que je sache), vouloir (que je veuille), falloir (qu’il faille)."]},
  {h:"Các nhóm kích hoạt", tb:{h:["Nhóm","Ví dụ"], r:[["Ý muốn","vouloir que, souhaiter que, exiger que, préférer que"],["Cảm xúc","être content que, avoir peur que, regretter que, s’étonner que"],["Cần thiết / đánh giá","il faut que, il est important que, il vaut mieux que"],["Nghi ngờ / khả năng","douter que, il est possible que, il se peut que"],["Liên từ","bien que, pour que, afin que, avant que, à condition que, sans que, jusqu’à ce que"]]}},
  {h:"Ví dụ", ex:[["Il faut que tu viennes demain.","Ngày mai bạn phải đến."],["Je suis contente que tu sois là.","Mình rất vui vì bạn ở đây."],["Je t’explique pour que tu comprennes.","Mình giải thích để bạn hiểu."]]},
  {h:"Lỗi thường gặp", err:[["Je veux que je parte.","Je veux partir.","Cùng chủ ngữ → dùng nguyên mẫu."],["J’espère qu’il vienne.","J’espère qu’il viendra.","espérer + indicatif: hy vọng được nhìn như một khả năng thực."],["Après qu’il soit parti… (trong bài thi)","Après qu’il est parti…","Theo chuẩn, après que + indicatif, dù rất nhiều người Pháp nói subjonctif. Trong bài thi, theo chuẩn."]]}
 ],
 q:[{k:"mcq", q:"Il faut que nous ___ à l’heure.", o:["sommes","soyons","serons"], a:1, w:"il faut que + subjonctif."},
    {k:"mcq", q:"Je pense qu’il ___ raison.", o:["a","ait","aie"], a:0, w:"penser que (khẳng định) + indicatif."},
    {k:"fill", q:"Bien qu’il ___ (faire) froid, nous sortons.", a:["fasse"], w:"bien que + subjonctif."}]},

{id:"g-lequel", t:"Lequel, auquel, duquel", vi:"Đại từ quan hệ phức", lv:["B1","B2"], cat:"Đại từ",
 sum:"Sau giới từ dùng lequel cho vật; với người “qui” tự nhiên hơn.",
 s:[
  {h:"Bản chất & logic", p:"Sau giới từ (avec, pour, sur, dans, grâce à, à côté de…), đại từ quan hệ cho vật là **lequel / laquelle / lesquels / lesquelles**. Với người dùng được **qui** (avec qui, pour qui). Rút gọn: à + lequel → auquel; de + lequel → duquel (khi giới từ là một cụm: à côté duquel, près duquel)."},
  {h:"Ví dụ", ex:[["C’est l’outil avec lequel je travaille.","Đó là dụng cụ tôi dùng để làm việc."],["La conférence à laquelle j’ai assisté était passionnante.","Hội thảo tôi tham dự rất hấp dẫn."],["Le parc près duquel j’habite est immense.","Công viên gần nhà tôi rất rộng."]]},
  {h:"Lỗi thường gặp", err:[["la raison pour que j’appelle","la raison pour laquelle j’appelle","Sau giới từ dùng lequel."]]}
 ],
 q:[{k:"mcq", q:"Le projet ___ je travaille est passionnant.", o:["auquel","sur lequel","dont"], a:1, w:"travailler SUR un projet."},
    {k:"mcq", q:"Voici les amis ___ je pars en vacances.", o:["avec lesquels","avec qui","Cả hai đều đúng"], a:2, w:"Với người, cả hai đều đúng; avec qui tự nhiên hơn."}]},

{id:"g-discours-indirect", t:"Le discours indirect", vi:"Câu tường thuật", lv:["B1"], cat:"Cấu trúc câu",
 sum:"Động từ dẫn ở quá khứ → thì lùi một bậc; đại từ và trạng từ đổi theo góc nhìn.",
 s:[
  {h:"Bản chất & logic", p:"Khi tường thuật lời nói bằng động từ dẫn ở quá khứ, thì “lùi một bậc” (concordance des temps). Đại từ và trạng từ thời gian cũng đổi theo góc nhìn của người kể."},
  {h:"Bảng chuyển đổi", tb:{h:["Lời trực tiếp","Lời gián tiếp"], r:[["« Je suis fatigué. »","Il a dit qu’il était fatigué."],["« J’ai fini. »","Il a dit qu’il avait fini."],["« Je viendrai demain. »","Il a dit qu’il viendrait le lendemain."],["« Viens ! »","Il m’a dit de venir."],["« Tu viens ? »","Il m’a demandé si je venais."],["« Qu’est-ce que tu veux ? »","Il m’a demandé ce que je voulais."]]}},
  {h:"Cần nhớ", ul:["aujourd’hui → ce jour-là; demain → le lendemain; hier → la veille; ici → là.","Động từ dẫn đa dạng (B2+): affirmer, prétendre, reconnaître, admettre, avouer, nier, souligner, préciser, ajouter, rétorquer."]},
  {h:"Lỗi thường gặp", err:[["Il m’a demandé qu’est-ce que je voulais.","Il m’a demandé ce que je voulais.","qu’est-ce que → ce que trong câu hỏi gián tiếp."],["Il m’a demandé est-ce que je venais.","Il m’a demandé si je venais.","Câu hỏi có / không → si."]]}
 ],
 q:[{k:"mcq", q:"« Je partirai lundi. » → Elle a dit qu’elle ___ lundi.", o:["partira","partirait","partait"], a:1, w:"futur → conditionnel."},
    {k:"mcq", q:"« Tu as faim ? » → Il m’a demandé ___ j’avais faim.", o:["que","si","est-ce que"], a:1, w:"Câu hỏi có / không → si."}]},

{id:"g-gerondif", t:"Gérondif et participe présent", vi:"Danh động từ và phân từ hiện tại", lv:["B1"], cat:"Động từ & thì",
 sum:"en + -ant: đồng thời, cách thức, điều kiện — bắt buộc cùng chủ ngữ.",
 s:[
  {h:"Bản chất & logic", p:"Gérondif (**en + -ant**) diễn tả hai hành động đồng thời của **cùng một chủ ngữ**, hoặc cách thức / điều kiện (“bằng cách”, “nếu”). Participe présent (-ant, không “en”) chủ yếu ở văn viết, thay cho mệnh đề quan hệ hoặc mệnh đề nguyên nhân."},
  {h:"Quy tắc", ul:["Gốc “nous” + -ant: nous faisons → faisant. Bất quy tắc: étant, ayant, sachant.","Tục ngữ: [[C’est en forgeant qu’on devient forgeron.]] (Có công mài sắt có ngày nên kim — sát nghĩa: rèn nhiều thì thành thợ rèn.)","Participe présent: [[Les étudiants souhaitant participer doivent s’inscrire.]] [[N’ayant pas reçu de réponse, je me permets de vous relancer.]]"]},
  {h:"Ví dụ", ex:[["Il écoute de la musique en travaillant.","Anh ấy vừa làm việc vừa nghe nhạc."],["En lisant tous les jours, tu progresseras vite.","Đọc mỗi ngày thì bạn sẽ tiến bộ nhanh."]]},
  {h:"Lỗi thường gặp", err:[["En arrivant, le professeur nous a salués. (nếu “chúng tôi” là người đến)","Quand nous sommes arrivés, le professeur nous a salués.","Gérondif phải cùng chủ ngữ với động từ chính."]]}
 ],
 q:[{k:"mcq", q:"C’est ___ qu’on apprend.", o:["en pratiquant","pratiquant","en pratique"], a:0, w:"Cách thức → gérondif."}]},

{id:"g-connecteurs", t:"Les connecteurs logiques", vi:"Từ nối logic", lv:["B1","B2"], cat:"Giới từ & liên từ",
 sum:"Nói rõ quan hệ logic — mỗi từ nối có văn phong và cấu trúc riêng.",
 s:[
  {h:"Bản chất & logic", p:"Bài nói và bài viết tiếng Pháp được đánh giá cao khi quan hệ logic được **nói ra rõ ràng** — “cohérence et cohésion” là một tiêu chí chấm của DELF/DALF. Mỗi từ nối có văn phong và cấu trúc đi kèm riêng: đừng thay thế bừa."},
  {h:"Bảng từ nối", tb:{h:["Quan hệ","Thông dụng","Trang trọng / viết","Cấu trúc"], r:[["Nguyên nhân","parce que, comme","car, puisque, étant donné que, en raison de","comme đứng đầu câu; en raison de + danh từ"],["Hệ quả","donc, alors, du coup (nói)","par conséquent, c’est pourquoi, si bien que","si bien que + indicatif"],["Đối lập","mais","cependant, pourtant, toutefois, en revanche, néanmoins","en revanche = ngược lại, mặt khác"],["Nhượng bộ","même si","bien que, quoique, malgré, en dépit de","bien que + subjonctif; malgré + danh từ"],["Mục đích","pour","afin de, afin que, dans le but de","pour que / afin que + subjonctif"],["Bổ sung","et, aussi","de plus, en outre, par ailleurs, d’ailleurs","d’ailleurs = vả lại (thêm luận cứ mạnh)"]]}},
  {h:"Sắc thái nguyên nhân", ul:["**parce que**: trả lời “tại sao?”, nêu nguyên nhân mới.","**puisque**: nguyên nhân người nghe đã biết (“đã vậy thì”).","**car**: văn viết, chỉ đứng giữa câu.","**comme**: đứng đầu câu, nêu bối cảnh nguyên nhân."]},
  {h:"Ví dụ", ex:[["Puisque tu es là, aide-moi à porter ce carton.","Bạn đã ở đây rồi thì giúp mình khiêng thùng này."],["Il a beaucoup travaillé, si bien qu’il a réussi.","Anh ấy làm việc rất chăm, nhờ vậy đã thành công."]]},
  {h:"Lỗi thường gặp", err:[["Malgré il pleut, je sors.","Bien qu’il pleuve / Malgré la pluie, je sors.","malgré + danh từ; bien que + subjonctif."],["Car il était malade, il n’est pas venu.","Comme il était malade, il n’est pas venu.","car không đứng đầu câu."]]}
 ],
 q:[{k:"mcq", q:"___ la pluie, le match a eu lieu.", o:["Bien que","Malgré","Pourtant"], a:1, w:"malgré + danh từ."},
    {k:"mcq", q:"___ tu connais la réponse, dis-la !", o:["Puisque","Car","Donc"], a:0, w:"Nguyên nhân đã biết → puisque."}]},

{id:"g-doubles-pronoms", t:"La double pronominalisation", vi:"Hai đại từ trong một câu", lv:["B1"], cat:"Đại từ",
 sum:"Thứ tự cố định: me/te/se/nous/vous → le/la/les → lui/leur → y → en.",
 s:[
  {h:"Bản chất & logic", p:"Khi có hai đại từ, thứ tự là cố định. Người Pháp nói những câu này rất nhanh: [[Je te le dis.]] [[Je lui en ai parlé.]] Hãy học như một khối âm thanh, không ghép từng mảnh khi nói."},
  {h:"Thứ tự", tb:{h:["1","2","3","4","5"], r:[["me, te, se, nous, vous","le, la, les","lui, leur","y","en"]]}},
  {h:"Ví dụ", ex:[["Ton livre ? Je te le rends demain.","Sách của bạn à? Mai mình trả."],["Tu as parlé du problème à ton chef ? — Oui, je lui en ai parlé.","Bạn đã nói với sếp về vấn đề chưa? — Rồi, mình nói rồi."],["Il y en a encore ?","Còn nữa không?"]]},
  {h:"Mệnh lệnh khẳng định", p:"Động từ – COD – COI: [[Donne-le-moi !]] [[Rends-les-leur !]]"},
  {h:"Lỗi thường gặp", err:[["Je lui le donne.","Je le lui donne.","le đứng trước lui."],["Donne-moi-le !","Donne-le-moi !","Mệnh lệnh khẳng định: COD trước."]]}
 ],
 q:[{k:"mcq", q:"Tu prêtes ta voiture à Marc ? — Oui, je ___ prête.", o:["lui la","la lui","le lui"], a:1, w:"la (voiture) trước lui (Marc)."}]},

{id:"g-passif", t:"La voix passive", vi:"Thể bị động", lv:["B1"], cat:"Cấu trúc câu",
 sum:"être + phân từ + par; văn nói thường né bằng on hoặc động từ phản thân.",
 s:[
  {h:"Bản chất & logic", p:"Bị động (être + participe passé + par) đưa đối tượng chịu tác động lên đầu câu — thường gặp trong báo chí và văn bản khoa học. Khác tiếng Việt, nó **trung tính**: không mang sắc thái tốt / xấu như “được / bị”. Trong văn nói, người Pháp hay né bị động bằng **on** hoặc động từ phản thân."},
  {h:"Quy tắc", ul:["Thì được thể hiện bởi être: [[Le pont a été construit en 1900.]]","Phân từ hòa hợp với chủ ngữ.","de thay par với động từ tình cảm / trạng thái: [[Il est aimé de tous.]]","Né bị động: [[On a volé mon vélo.]] [[Ça se mange froid.]] [[Il s’est fait voler son portefeuille.]]"]},
  {h:"Ví dụ", ex:[["Ce roman a été traduit en vingt langues.","Cuốn tiểu thuyết này đã được dịch ra hai mươi thứ tiếng."],["Ce vin se boit frais.","Rượu này uống lạnh."],["Elle s’est fait opérer hier.","Hôm qua cô ấy được phẫu thuật."]]},
  {h:"Lỗi thường gặp", err:[["J’ai été volé mon vélo.","On m’a volé mon vélo. / Je me suis fait voler mon vélo.","Không biến bổ ngữ gián tiếp thành chủ ngữ bị động như tiếng Anh “I was given…”."]]}
 ],
 q:[{k:"mcq", q:"Câu bị động đúng:", o:["La lettre a été écrite par Julie.","La lettre a été écrit par Julie.","La lettre est écrite de Julie."], a:0, w:"Hòa hợp với chủ ngữ lettre (giống cái); hành động cụ thể → par."}]},

{id:"g-cond-passe", t:"Le conditionnel passé", vi:"Thức điều kiện quá khứ", lv:["B2"], cat:"Thức",
 sum:"Điều đã có thể xảy ra nhưng không xảy ra: hối tiếc, trách móc, tin chưa xác nhận.",
 s:[
  {h:"Bản chất & logic", p:"Conditionnel passé nói về **điều đã có thể xảy ra nhưng đã không xảy ra**: hối tiếc, trách móc, giả định ngược quá khứ, và tin chưa kiểm chứng về quá khứ. Cấu tạo: avoir / être ở conditionnel présent + participe passé."},
  {h:"Ba cụm cần thuộc", ul:["aurait dû — lẽ ra phải: [[J’aurais dû t’écouter.]]","aurait pu — lẽ ra có thể: [[Tu aurais pu me prévenir !]]","aurait aimé — đã muốn (tiếc): [[J’aurais aimé être là.]]"]},
  {h:"Ví dụ", ex:[["J’aurais dû t’écouter.","Lẽ ra tôi phải nghe bạn."],["Tu aurais pu me prévenir !","Lẽ ra bạn đã có thể báo trước cho tôi chứ!"],["Le suspect aurait quitté le pays.","Nghi phạm được cho là đã rời khỏi đất nước."]]},
  {h:"Lỗi thường gặp", err:[["Si j’aurais su, j’aurais venu.","Si j’avais su, je serais venu.","Hai lỗi: không dùng conditionnel sau si; venir đi với être."]]}
 ],
 q:[{k:"fill", q:"Tu ___ (devoir) partir plus tôt.", a:["aurais dû"], w:"Trách móc về quá khứ → conditionnel passé."},
    {k:"mcq", q:"« Le ministre aurait menti » diễn tả:", o:["Sự thật đã xác nhận","Thông tin chưa xác nhận","Lời khuyên"], a:1, w:"Conditionnel báo chí."}]},

{id:"g-indic-subj", t:"Indicatif ou subjonctif ?", vi:"Indicatif hay subjonctif?", lv:["B2"], cat:"Thức",
 sum:"Cùng một động từ, đổi thức khi đổi mức độ chắc chắn.",
 s:[
  {h:"Bản chất & logic", p:"penser / croire / trouver que + **indicatif** khi khẳng định (người nói coi là thật), nhưng ở dạng **phủ định** hoặc **đảo ngữ nghi vấn** thường dùng **subjonctif** (không còn coi là thật). Tương tự với xác suất: [[il est probable que]] + indicatif, [[il est possible que]] + subjonctif. Thức phản ánh mức độ cam kết của người nói vào sự thật."},
  {h:"Các trường hợp tinh tế", ul:["Subjonctif passé: [[Je suis content que tu sois venu.]]","Sau so sánh nhất / le seul / le premier khi là đánh giá chủ quan: [[C’est le meilleur film que j’aie vu.]]","Mệnh đề quan hệ với đối tượng chưa xác định: [[Je cherche quelqu’un qui puisse m’aider]] (chưa biết có hay không) / [[Je connais quelqu’un qui peut t’aider]]."]},
  {h:"Ví dụ", ex:[["Je crois qu’il viendra. / Je ne crois pas qu’il vienne.","Tôi tin anh ấy sẽ đến. / Tôi không tin anh ấy sẽ đến."],["Il est probable qu’il pleuvra. / Il est possible qu’il pleuve.","Nhiều khả năng trời sẽ mưa. / Có thể trời sẽ mưa."]]},
  {h:"Lỗi thường gặp", err:[["Il est possible qu’il vient.","Il est possible qu’il vienne.","possible → subjonctif; probable → indicatif."]]}
 ],
 q:[{k:"mcq", q:"Je ne pense pas qu’elle ___ raison.", o:["a","ait","aura"], a:1, w:"penser ở dạng phủ định → subjonctif."},
    {k:"mcq", q:"Il est probable que le train ___ en retard.", o:["soit","sera","serait"], a:1, w:"probable → indicatif."}]},

{id:"g-concession", t:"Concession et opposition avancées", vi:"Nhượng bộ và đối lập nâng cao", lv:["B2","C1"], cat:"Giới từ & liên từ",
 sum:"Thừa nhận ý đối lập trước khi phản bác — lập luận tinh tế kiểu Pháp.",
 s:[
  {h:"Bản chất & logic", p:"Từ B2, người chấm muốn thấy bạn **thừa nhận** ý đối lập trước khi phản bác. Nhượng bộ là: “đúng là X, nhưng Y vẫn quan trọng hơn”. Đây là cốt lõi của lập luận kiểu Pháp và của các tiêu chí “capacité à argumenter”."},
  {h:"Các cấu trúc", tb:{h:["Cấu trúc","Ví dụ","Ghi chú"], r:[["avoir beau + nguyên mẫu","J’ai beau expliquer, il ne comprend pas.","= dù có… cũng vô ích"],["bien que / quoique + subj.","Bien qu’il soit tard, je continue.","quoique trang trọng hơn"],["même si + indicatif","Même si c’est difficile, ça vaut la peine.","không bao giờ subjonctif"],["quand bien même + cond.","Quand bien même il s’excuserait, je ne lui pardonnerais pas.","trang trọng: ngay cả khi"],["si + tính từ + que + subj.","Si intelligent qu’il soit, il se trompe parfois.","văn viết"],["certes… mais / il n’en demeure pas moins que","Certes, la mesure est coûteuse ; il n’en demeure pas moins qu’elle est nécessaire.","rất được ưa trong nghị luận"],["alors que / tandis que / en revanche","Il aime la ville, alors que sa femme préfère la campagne.","đối lập, không nhượng bộ"]]}},
  {h:"Ví dụ", ex:[["Il a beau être riche, il n’est pas heureux.","Giàu đến mấy anh ta cũng không hạnh phúc."]]},
  {h:"Lỗi thường gặp", err:[["Même s’il soit fatigué…","Même s’il est fatigué…","même si + indicatif."],["Malgré qu’il pleuve… (trong bài thi)","Bien qu’il pleuve…","“malgré que” bị chuẩn mực phê phán; tránh trong văn viết trang trọng."]]}
 ],
 q:[{k:"mcq", q:"Il ___ beau crier, personne ne l’écoute.", o:["est","a","fait"], a:1, w:"avoir beau + nguyên mẫu."},
    {k:"mcq", q:"___ c’est cher, je l’achète.", o:["Bien que","Même si","Malgré"], a:1, w:"“c’est” là indicatif → même si."}]},

{id:"g-nominalisation", t:"La nominalisation", vi:"Danh từ hóa", lv:["B2","C1"], cat:"Văn phong",
 sum:"Văn viết trang trọng ưa danh từ hơn động từ — chìa khóa của tiêu đề và bài synthèse.",
 s:[
  {h:"Bản chất & logic", p:"Văn viết trang trọng và báo chí Pháp ưa **danh từ** hơn động từ: “Le gouvernement a décidé de réformer les retraites” → “La décision du gouvernement de réformer les retraites…” → tiêu đề: “Réforme des retraites : …”. Danh từ hóa nén thông tin — kỹ năng cần cho tiêu đề, ghi chú và bài synthèse của DALF C1."},
  {h:"Bảng chuyển đổi", tb:{h:["Động từ / tính từ","Danh từ","Động từ / tính từ","Danh từ"], r:[["augmenter","l’augmentation","réduire","la réduction"],["développer","le développement","choisir","le choix"],["arriver","l’arrivée","refuser","le refus"],["partir","le départ","croître","la croissance"],["difficile","la difficulté","efficace","l’efficacité"],["précis","la précision","fort","la force"]]}},
  {h:"Ví dụ", ex:[["Les prix ont fortement augmenté. → La forte augmentation des prix…","Giá tăng mạnh. → Sự tăng mạnh của giá cả…"],["On a fermé l’usine et les habitants s’inquiètent. → La fermeture de l’usine inquiète les habitants.","Việc đóng cửa nhà máy khiến người dân lo lắng."]]},
  {tip:"Đừng danh từ hóa quá mức khi nói: chuỗi “la mise en œuvre de la réalisation de…” nghe như công văn. Văn nói ưa động từ; văn viết học thuật ưa danh từ."}
 ],
 q:[{k:"mcq", q:"Danh từ của « choisir » :", o:["le choisissement","le choix","la choisie"], a:1, w:"choisir → le choix."},
    {k:"mcq", q:"Danh từ của « croître » :", o:["la croissance","le croissement","le croîtage"], a:0, w:"croître → la croissance."}]},

{id:"g-mise-en-relief", t:"La mise en relief", vi:"Cấu trúc nhấn mạnh", lv:["B2"], cat:"Cấu trúc câu",
 sum:"Tiếng Pháp nhấn mạnh bằng cú pháp: c’est… qui / que, ce qui… c’est, tách câu.",
 s:[
  {h:"Bản chất & logic", p:"Tiếng Việt nhấn mạnh chủ yếu bằng giọng hoặc từ “chính”. Tiếng Pháp nhấn mạnh bằng **cú pháp**: đưa thành phần ra đầu câu, kẹp trong [[c’est… qui / que]]. Văn nói dùng **tách câu** (dislocation) liên tục: [[Moi, je…]] [[Le fromage, j’adore ça.]]"},
  {h:"Các cấu trúc", ul:["c’est … qui (chủ ngữ): [[C’est Paul qui a gagné.]]","c’est … que (thành phần khác): [[C’est demain que je pars.]]","Ce qui / Ce que / Ce dont … , c’est: [[Ce qui me plaît, c’est la liberté.]] [[Ce dont j’ai besoin, c’est de calme.]]","Tách câu: [[Ton frère, je l’ai vu hier.]] [[Je l’adore, ce film.]]"]},
  {h:"Ví dụ", ex:[["Ce qui m’inquiète, c’est le manque de temps.","Điều làm tôi lo là thiếu thời gian."],["C’est pour toi que je fais ça.","Chính vì bạn mà tôi làm việc này."],["Moi, je trouve que c’est une bonne idée.","Tôi thì thấy đó là ý hay.","khẩu ngữ"]]},
  {h:"Lỗi thường gặp", err:[["C’est moi qui a raison.","C’est moi qui ai raison.","Động từ hòa hợp với đại từ đứng trước qui."],["Ce que j’ai besoin, c’est…","Ce dont j’ai besoin, c’est…","avoir besoin DE → dont."]]}
 ],
 q:[{k:"mcq", q:"C’est nous qui ___ organisé la fête.", o:["avons","ont","a"], a:0, w:"Hòa hợp với nous."},
    {k:"mcq", q:"Ce ___ je rêve, c’est de voyager.", o:["que","dont","qui"], a:1, w:"rêver DE → ce dont."}]},

{id:"g-modalisation", t:"Modalisation et nuance", vi:"Tình thái và sắc thái", lv:["B2","C1"], cat:"Văn phong",
 sum:"Nói đúng mức độ chắc chắn — kỹ năng then chốt của C1–C2.",
 s:[
  {h:"Bản chất & logic", p:"Người nói tiếng Pháp có học hiếm khi khẳng định tuyệt đối: họ **làm mềm** hoặc **làm mạnh** mức độ chắc chắn. Nắm được bậc thang này giúp bạn nói đúng mức tin tưởng của mình — và đọc ra thái độ của tác giả."},
  {h:"Bậc thang chắc chắn", tb:{h:["Mức độ","Diễn đạt"], r:[["Chắc chắn","il est indéniable que, sans aucun doute, il est clair que, de toute évidence"],["Khả năng cao","il est probable que, vraisemblablement, selon toute vraisemblance"],["Có thể","il se peut que + subj., il est possible que + subj., peut-être"],["Nghi ngờ","il est peu probable que + subj., on peut douter que + subj."],["Giữ khoảng cách với nguồn","selon X, d’après X, à en croire X, conditionnel báo chí"]]}},
  {h:"Bẫy lớn", ul:["**sans doute** = có lẽ (KHÔNG chắc chắn!); **sans aucun doute** = chắc chắn.","**certainement** đứng giữa câu thường chỉ = rất có thể; nhưng trả lời “Certainement !” = chắc chắn rồi."]},
  {h:"Ví dụ", ex:[["Il viendra sans doute demain.","Có lẽ mai anh ấy sẽ đến."],["Cette réforme semble avoir porté ses fruits.","Cuộc cải cách này dường như đã mang lại kết quả."]]}
 ],
 q:[{k:"mcq", q:"« Il a sans doute oublié » nghĩa là:", o:["Chắc chắn anh ấy đã quên","Có lẽ anh ấy đã quên","Anh ấy không quên"], a:1, w:"sans doute = có lẽ."}]},

{id:"g-accord-pp", t:"L’accord du participe passé", vi:"Hòa hợp phân từ quá khứ", lv:["B2"], cat:"Động từ & thì",
 sum:"Với être: theo chủ ngữ. Với avoir: theo COD nếu COD đứng TRƯỚC.",
 s:[
  {h:"Bản chất & logic", p:"Quy tắc nền: với **être** → hòa hợp với chủ ngữ; với **avoir** → hòa hợp với COD **nếu COD đứng trước**. Logic: khi viết [[la lettre que j’ai écrite]], người viết đã biết đối tượng là “la lettre” trước khi viết phân từ."},
  {h:"Trường hợp cần nhớ", ul:["[[Les fleurs que j’ai achetées.]] [[Je les ai vues.]]","Không hòa hợp với en: [[Des pommes, j’en ai mangé.]]","Phản thân: hòa hợp nếu đại từ phản thân là COD: [[Elle s’est lavée.]] Nhưng [[Elle s’est lavé les mains]] (COD là les mains, đứng sau).","[[Ils se sont parlé]]: parler À → se là COI → không hòa hợp."]},
  {h:"Ví dụ", ex:[["Quelle robe as-tu choisie ?","Bạn đã chọn chiếc váy nào?"],["Elles se sont téléphoné.","Họ đã gọi điện cho nhau."]]},
  {h:"Lỗi thường gặp", err:[["La décision que nous avons pris…","La décision que nous avons prise…","COD đứng trước → hòa hợp; ở đây còn nghe được: [pʁiz]."]]}
 ],
 q:[{k:"mcq", q:"Les photos que tu m’as ___ sont superbes.", o:["envoyé","envoyées","envoyés"], a:1, w:"COD que (= photos, giống cái số nhiều) đứng trước."},
    {k:"mcq", q:"Elle s’est ___ les cheveux.", o:["coupé","coupée","coupés"], a:0, w:"COD les cheveux đứng sau → không hòa hợp."}]},

{id:"g-passe-simple", t:"Passé simple et temps littéraires", vi:"Thì quá khứ đơn và các thì văn chương", lv:["C1"], cat:"Động từ & thì",
 sum:"Thì kể chuyện của văn viết — phải nhận diện được khi đọc văn học và sử.",
 s:[
  {h:"Bản chất & logic", p:"Passé simple là thì kể chuyện của **văn viết** (tiểu thuyết, truyện, sử). Gần như không dùng khi nói, nhưng phải **nhận diện** được: ở C1–C2, đọc văn mà không nhận ra passé simple là mất mạch truyện."},
  {h:"Dạng thường gặp", tb:{h:["Động từ","il / elle","ils / elles"], r:[["parler (-er)","il parla","ils parlèrent"],["finir (-ir)","il finit","ils finirent"],["être","il fut","ils furent"],["avoir","il eut","ils eurent"],["faire","il fit","ils firent"],["venir","il vint","ils vinrent"],["voir","il vit","ils virent"],["prendre","il prit","ils prirent"]]}},
  {h:"Passé antérieur", p:"[[il eut fini]], [[il fut parti]]: hành động xong ngay trước một hành động ở passé simple, sau quand, dès que, après que: [[Dès qu’il eut terminé, il sortit.]] Nhiều nhà văn hiện đại kể bằng passé composé hoặc présent de narration thay vì passé simple."},
  {h:"Ví dụ", ex:[["Il ouvrit la porte et sortit sans un mot.","Anh ta mở cửa rồi bước ra, không nói một lời."],["Victor Hugo naquit en 1802.","Victor Hugo sinh năm 1802."]]}
 ],
 q:[{k:"mcq", q:"« Ils vinrent » là passé simple của:", o:["voir","venir","vaincre"], a:1, w:"venir → ils vinrent."},
    {k:"mcq", q:"« Il fit » là passé simple của:", o:["faire","finir","fuir"], a:0, w:"faire → il fit."}]},

{id:"g-subj-imparfait", t:"Subjonctif imparfait et plus-que-parfait", vi:"Subjonctif quá khứ văn chương", lv:["C1","C2"], cat:"Thức",
 sum:"Nhận diện trong văn cổ điển; gần như không dùng ngày nay.",
 s:[
  {h:"Bản chất & logic", p:"Theo quy tắc hòa hợp thì truyền thống, văn chương cổ điển dùng subjonctif ở quá khứ: [[Il fallait qu’il partît.]] Ngày nay hầu như chỉ gặp trong văn học và vài cụm cố định. Mục tiêu: **nhận diện**, không cần dùng."},
  {h:"Dấu hiệu nhận diện", ul:["Đuôi -sse, -ssions; ngôi ba số ít có dấu mũ: qu’il fût, qu’il eût, qu’il parlât, qu’il vînt.","Plus-que-parfait du subjonctif còn gọi là “conditionnel passé, dạng thứ hai”: [[S’il l’eût su, il fût venu]] = [[S’il l’avait su, il serait venu]].","Cụm cố định: fût-ce (dù chỉ là), ne fût-ce que, qui que ce fût."]},
  {h:"Ví dụ", ex:[["Il eût fallu agir plus tôt.","Lẽ ra phải hành động sớm hơn (văn phong rất trang trọng)."],["Je n’accepterai aucune aide, fût-elle sincère.","Tôi sẽ không nhận sự giúp đỡ nào, dù nó có chân thành đến đâu."]]}
 ],
 q:[{k:"mcq", q:"« qu’il fût » tương đương với dạng hiện đại nào?", o:["qu’il soit (đặt ở quá khứ)","qu’il fasse","qu’il fuie"], a:0, w:"fût là subjonctif imparfait của être."}]},

{id:"g-ne-expletif", t:"Le ne explétif", vi:"“ne” không mang nghĩa phủ định", lv:["C1"], cat:"Văn phong",
 sum:"Đọc mà hiểu thành phủ định sẽ sai nghĩa hoàn toàn.",
 s:[
  {h:"Bản chất & logic", p:"“ne” explétif **không** mang nghĩa phủ định. Nó xuất hiện trong văn phong trang trọng sau các biểu đạt lo sợ, ngăn ngừa, so sánh không bằng và một số liên từ. Bỏ “ne” vẫn đúng ngữ pháp, chỉ bớt trang trọng."},
  {h:"Các vị trí", ul:["Lo sợ: [[Je crains qu’il ne pleuve]] = tôi sợ trời **mưa**.","Liên từ: [[avant qu’il ne parte]], [[à moins que tu ne viennes]].","So sánh: [[Il est plus riche que je ne le pensais]] = giàu hơn tôi tưởng."]},
  {h:"Ví dụ", ex:[["Partez avant qu’il ne soit trop tard.","Hãy đi trước khi quá muộn."],["Le film est meilleur que je ne l’imaginais.","Bộ phim hay hơn tôi tưởng."]]},
  {h:"Lỗi hiểu sai", err:[["Hiểu “Je crains qu’il ne vienne” là sợ anh ấy KHÔNG đến","= Tôi sợ anh ấy SẼ đến.","Phủ định thật cần “pas”: [[Je crains qu’il ne vienne pas.]]"]]}
 ],
 q:[{k:"mcq", q:"« J’ai peur qu’il ne se trompe » nghĩa là:", o:["Tôi sợ anh ấy nhầm","Tôi sợ anh ấy không nhầm","Tôi không sợ anh ấy nhầm"], a:0, w:"ne explétif không phủ định."}]},

{id:"g-inversion", t:"Inversion et syntaxe soutenue", vi:"Đảo ngữ và cú pháp trang trọng", lv:["C1"], cat:"Văn phong",
 sum:"peut-être, sans doute, aussi, ainsi, à peine đầu câu kéo theo đảo ngữ.",
 s:[
  {h:"Bản chất & logic", p:"Trong văn viết trang trọng, một số trạng từ đứng đầu câu kéo theo **đảo chủ ngữ**: peut-être, sans doute, aussi (= vì vậy), ainsi, à peine, du moins, encore (= tuy vậy). Biết điều này giúp bài DALF có văn phong trang trọng — và tránh hiểu nhầm “aussi” đầu câu."},
  {h:"Các trường hợp", ul:["[[Peut-être viendra-t-il.]] = [[Il viendra peut-être.]] = [[Peut-être qu’il viendra.]]","[[Aussi faut-il agir vite.]] — “aussi” đầu câu = **vì vậy**, KHÔNG phải “cũng”.","[[À peine était-il arrivé qu’il repartit.]] — vừa mới đến đã đi.","Sau lời dẫn: [[« C’est faux », répondit-elle.]]","Cân câu trong mệnh đề quan hệ: [[le livre qu’a écrit mon père]]."]},
  {h:"Ví dụ", ex:[["Sans doute a-t-il raison.","Có lẽ anh ấy đúng."],["Le projet est coûteux ; aussi convient-il d’en mesurer les effets.","Dự án tốn kém; vì vậy cần đánh giá tác động của nó."]]}
 ],
 q:[{k:"mcq", q:"« Aussi faut-il réagir » nghĩa là:", o:["Cũng cần phản ứng","Vì vậy cần phản ứng","Không cần phản ứng"], a:1, w:"aussi + đảo ngữ đầu câu = vì vậy."}]},

{id:"g-phrase-complexe", t:"La phrase complexe académique", vi:"Câu phức học thuật", lv:["C1"], cat:"Văn phong",
 sum:"Nén thông tin bằng phân từ, đồng vị ngữ, danh từ hóa — nhưng mỗi câu một ý chính.",
 s:[
  {h:"Bản chất & logic", p:"Câu học thuật tiếng Pháp nén thông tin bằng mệnh đề phân từ, đồng vị ngữ, danh từ hóa và mệnh đề quan hệ — thay vì chuỗi câu đơn nối bằng “et”. Câu dài vẫn phải rõ: **một ý chính mỗi câu**."},
  {h:"Công cụ", ul:["Mệnh đề phân từ: [[Les résultats publiés, le débat a repris.]]","Đồng vị ngữ: [[Ministre depuis 2022, elle connaît bien le dossier.]]","Nguyên mẫu quá khứ (cùng chủ ngữ!): [[Après avoir analysé les données, nous proposerons…]]","Cụm học thuật: il convient de, il importe de, force est de constater que, il n’est pas inutile de rappeler que."]},
  {h:"Ví dụ", ex:[["Une fois la loi adoptée, les entreprises disposeront de six mois pour s’adapter.","Khi luật được thông qua, doanh nghiệp sẽ có sáu tháng để thích nghi."],["Force est de constater que les inégalités se sont creusées.","Phải thừa nhận rằng bất bình đẳng đã gia tăng."]]},
  {h:"Lỗi thường gặp", err:[["Après avoir mangé, le serveur nous a apporté l’addition.","Après le repas, le serveur nous a apporté l’addition.","Nguyên mẫu quá khứ phải cùng chủ ngữ với động từ chính (người ăn là “nous”)."]]}
 ],
 q:[{k:"mcq", q:"« Force est de constater que… » nghĩa là:", o:["Cần dùng sức để…","Buộc phải thừa nhận rằng…","Sức mạnh nằm ở…"], a:1, w:"Cụm học thuật cố định."}]},

{id:"g-registres", t:"Registres et variation", vi:"Tầng văn phong", lv:["C1","C2"], cat:"Văn phong",
 sum:"C2 không chỉ là đúng mà là đúng chỗ — và chuyển tầng có chủ đích.",
 s:[
  {h:"Bản chất & logic", p:"Một ý có thể được nói ở nhiều tầng văn phong. Người thành thạo chọn tầng phù hợp **và có thể chuyển tầng có chủ đích** (để hài hước, nhấn mạnh, tạo thân mật). Lỗi C1 điển hình: trộn tầng trong cùng văn bản — “Il convient de noter que c’est super important.”"},
  {h:"Bậc thang văn phong", tb:{h:["Soutenu","Courant","Familier","Populaire / argot"], r:[["Je ne puis m’y résoudre.","Je ne peux pas m’y résoudre.","J’arrive pas à m’y faire.","J’y arrive pas, c’est mort."],["Il est fort las.","Il est très fatigué.","Il est crevé.","Il est naze."],["une automobile","une voiture","une bagnole","une caisse"],["des deniers","de l’argent","du fric","de la thune, du pognon"],["Je m’en vais.","Je pars.","Je me casse.","Je me tire."]]}},
  {h:"Dấu hiệu nhận biết", ul:["Soutenu: ne không có pas (je ne puis, je ne saurais, je n’ose), đảo ngữ, subjonctif imparfait, từ gốc Latin.","Familier: bỏ ne, ça, on, rút gọn (t’es, y a), từ vựng riêng (boulot, truc, mec)."]},
  {h:"Ví dụ", ex:[["Je ne saurais vous dire.","Tôi thật không thể nói với ông/bà được (rất trang trọng)."]]}
 ],
 q:[{k:"mcq", q:"Từ nào thuộc văn phong familier?", o:["une automobile","une bagnole","un véhicule"], a:1, w:"bagnole = xe hơi (thân mật)."}]},

{id:"g-valeurs-temps", t:"Valeurs stylistiques des temps", vi:"Giá trị tu từ của các thì", lv:["C2"], cat:"Văn phong",
 sum:"Ở C2, thì tạo hiệu ứng: présent de narration, imparfait narratif, futur historique.",
 s:[
  {h:"Bản chất & logic", p:"Ở C2, thì không chỉ định vị thời gian mà còn **tạo hiệu ứng**: présent de narration làm câu chuyện sống động; imparfait narratif đóng băng một sự kiện; futur historique nhìn về sau trong tiểu sử; imparfait “nũng nịu” khi nói với em bé hay thú cưng; conditionnel báo chí tạo khoảng cách."},
  {h:"Ví dụ", ex:[["En 1789, le peuple prend la Bastille.","Năm 1789, dân chúng chiếm ngục Bastille (présent de narration)."],["Né en 1821, Baudelaire publiera Les Fleurs du mal en 1857.","Sinh năm 1821, Baudelaire sẽ cho ra đời Les Fleurs du mal năm 1857 (futur historique)."],["Deux heures plus tard, le train déraillait.","Hai giờ sau, đoàn tàu trật bánh (imparfait narratif)."],["Il avait faim, le petit chat ?","Mèo con đói rồi phải không nào? (imparfait nũng nịu)"]]}
 ],
 q:[{k:"mcq", q:"« En 1789, le peuple prend la Bastille » dùng hiện tại để:", o:["chỉ hiện tại","làm sống động câu chuyện quá khứ","diễn tả thói quen"], a:1, w:"présent de narration."}]},

{id:"g-ellipse", t:"Ellipse et phrase nominale", vi:"Tỉnh lược và câu danh từ", lv:["C2"], cat:"Văn phong",
 sum:"Câu không động từ trong tiêu đề, ghi chú và văn chương hiện đại.",
 s:[
  {h:"Bản chất & logic", p:"Tiêu đề báo chí, ghi chú và văn chương hiện đại dùng câu không động từ để nén ý và tạo nhịp: “Grève à la SNCF : trafic perturbé jeudi.” Hiểu và dùng câu danh từ **có chủ đích** là dấu hiệu làm chủ văn phong."},
  {h:"Ví dụ", ex:[["Réforme des retraites : le gouvernement recule.","Cải cách hưu trí: chính phủ lùi bước."],["Silence. Puis un cri.","Im lặng. Rồi một tiếng thét."]]},
  {tip:"Trong DALF C2, câu danh từ hợp với tiêu đề và tiêu đề phụ của bài báo hoặc báo cáo; không dùng thay câu hoàn chỉnh trong phần lập luận."}
 ],
 q:[{k:"mcq", q:"Tiêu đề « Hausse des prix : les ménages inquiets » là:", o:["câu sai ngữ pháp","câu danh từ trong văn báo chí","văn phong familier"], a:1, w:"Câu danh từ, đặc trưng tiêu đề báo."}]}
]);
FR.grammarCats = ["Danh từ & tính từ","Động từ & thì","Thức","Đại từ","Giới từ & liên từ","Cấu trúc câu","Văn phong"];
