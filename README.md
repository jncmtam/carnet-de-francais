# Carnet de français

**Trang web: <https://jncmtam.github.io/carnet-de-francais/>**

![Carnet de français — tự học tiếng Pháp A1 → C2](og.png)

Hệ thống tự học tiếng Pháp từ A1 đến C2 dành cho người Việt: bản đồ tư duy tương tác, kiến thức ngôn ngữ, bốn kỹ năng, kinh nghiệm thực chiến, chiến lược DELF/DALF, lộ trình học và theo dõi tiến độ. Giao diện tiếng Việt, ví dụ tiếng Pháp kèm bản dịch.

## Nội dung

| Phần | Nội dung |
|---|---|
| Bản đồ tư duy | Cây mở rộng / thu gọn, xem theo cấp độ hoặc theo trục kiến thức; mỗi lá mở ra bài học chi tiết |
| Cấp độ A1–C2 | Điều kiện đầu vào, mục tiêu đầu ra, tiêu chí hoàn thành, nền tảng cần vững, danh sách “Tôi làm được” |
| Ngữ pháp | 43 module: bản chất và logic, ví dụ Pháp – Việt, lỗi thường gặp, sách vở và đời thường, bài tập |
| Từ vựng | 15 module: chủ đề, collocations, thành ngữ, tiếng lóng và verlan, sắc thái, cấu tạo từ, từ vựng học thuật |
| Phát âm | 12 module và bảng IPA có thể nghe, các bẫy phát âm riêng của người Việt, nối âm, ngữ điệu, shadowing |
| Tư duy ngôn ngữ | 7 module: khác biệt Việt – Pháp, nghĩ thẳng bằng tiếng Pháp, tổ chức ý, văn hóa giao tiếp |
| Bốn kỹ năng | Chương trình Nghe – Nói – Đọc – Viết cho từng cấp độ |
| Kinh nghiệm thực chiến | 43 mục “thay vì / hãy”, kèm lý do và cách áp dụng |
| DELF / DALF | Cấu trúc đề từng cấp, chiến thuật, lỗi mất điểm, bài mẫu có phân tích, đề luyện, bảng tự chấm 5 tiêu chí |
| Lộ trình | 6 giai đoạn, phân bổ thời gian, tuần học mẫu, kiểm tra định kỳ, ước tính thời gian theo số giờ học mỗi tuần |
| Luyện tập | 121 câu hỏi có giải thích, kiểm tra cấp độ, nghe – chép chính tả, đọc to |
| Thư viện | 60 nguồn có thật, lọc theo cấp độ, kỹ năng, loại và chi phí |
| Tiến độ | Mục đã học, mục cần ôn, kết quả luyện tập, nhật ký kiểm tra, sao lưu và khôi phục |

## Chạy

Không cần cài đặt hay build. Mở `index.html` bằng trình duyệt, hoặc chạy một máy chủ tĩnh:

```bash
python3 -m http.server 8000
```

rồi mở <http://localhost:8000>.

### Khi chạy ngoài claude.ai

Trang được viết để chạy như một artifact trên claude.ai, nơi có thêm các khả năng: đồng bộ tiến độ với tài khoản, giọng đọc Claude, nhận dạng giọng nói tiếng Pháp và chấm bài viết bằng Claude. Khi mở trực tiếp hoặc trên một máy chủ khác:

- tiến độ được lưu trong `localStorage` của trình duyệt (dùng mục Sao lưu trong trang Tiến độ để giữ dữ liệu);
- giọng đọc dùng giọng tiếng Pháp có sẵn của trình duyệt, nếu có;
- “Đọc to” (nhận dạng giọng nói) và “Xưởng viết” (chấm bài) được ẩn đi.

## Ứng dụng macOS

Thư mục `macos/` chứa một ứng dụng macOS gốc (Swift + WebKit) đóng gói chính trang web này để dùng ngoại tuyến, có biểu tượng riêng, menu tiếng Việt và phím tắt.

```bash
macos/build.sh
```

Kết quả: `macos/build/Carnet de français.app` (chạy trên cả Apple Silicon và Intel, macOS 12 trở lên) và file `.zip` để chia sẻ. Kéo app vào thư mục Applications. Chỉ cần Command Line Tools của Xcode (`xcode-select --install`).

- Phím tắt: ⌘1–⌘7 (Tổng quan, Bản đồ tư duy, Lộ trình, Tiến độ, Luyện tập, DELF/DALF, Thư viện), ⌘F tìm kiếm, ⌘[ / ⌘] quay lại / tiến tới, ⌘+ / ⌘− / ⌘0 cỡ chữ.
- App nhớ trang đang xem và lưu tiến độ riêng của app (không chung với trình duyệt).
- Liên kết ra ngoài mở bằng trình duyệt mặc định; nút sao chép bản sao lưu dùng clipboard của macOS.
- App được ký ad-hoc, không công chứng với Apple: nếu gửi file `.zip` cho máy khác, lần đầu mở cần nhấp chuột phải → **Mở**.

## Cấu trúc

```
index.html          giao diện và CSS
app.js              điều hướng, bản đồ tư duy, tiến độ, luyện tập, tìm kiếm
data/levels.js      6 cấp độ: đầu vào, đầu ra, tiêu chí, năng lực, chương trình 4 kỹ năng
data/grammar1.js    ngữ pháp A1–A2
data/grammar2.js    ngữ pháp B1–C2
data/vocab.js       từ vựng
data/phon.js        bảng IPA, phát âm, tư duy ngôn ngữ
data/insights.js    kinh nghiệm thực chiến
data/exams.js       DELF / DALF
data/roadmap.js     lộ trình
data/resources.js   thư viện tài nguyên
data/drills.js      câu luyện nghe – chép và đọc to
```

Trong nội dung, `**đậm**`, `[[câu tiếng Pháp]]` (bấm để nghe) và `~~dạng sai~~` (gạch đỏ) là cú pháp đánh dấu được `app.js` hiển thị.

## Nguồn và độ tin cậy

- Cấu trúc đề DELF/DALF được đối chiếu trên trang chính thức của France Éducation international ngày 23/11/2026. Định dạng đề có thể thay đổi — luôn kiểm tra lại trang [DELF tout public](https://www.france-education-international.fr/diplome/delf-tout-public) và [DALF](https://www.france-education-international.fr/diplome/dalf) trước khi thi.
- Bài mẫu, đề luyện, tiêu chí hoàn thành cấp độ và số giờ học ước tính là nội dung tự soạn của hệ thống, không phải tài liệu chính thức.
- Các đường dẫn trong thư viện được kiểm tra ngày 23/11/2026.
