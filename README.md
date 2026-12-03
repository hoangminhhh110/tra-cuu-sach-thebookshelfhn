# 📚 Tra Cứu Sách

Web nhỏ dùng **ngay trong tiệm sách**: khách quét mã QR ở cửa, mở trên điện thoại và

1. **Tìm nhanh** một cuốn theo tên, tác giả hoặc thể loại (không cần gõ dấu, gõ sai chút vẫn ra), xem giá, còn hàng không, và **nằm ở kệ nào**.
2. **Nhận gợi ý** nếu chưa biết đọc gì: các danh sách chủ tiệm tuyển chọn (“Mới bắt đầu đọc”, “Sách ngắn”, “Để tặng”, “Kinh điển”) và một quiz 3 câu.

🔗 **Bản đang chạy:** https://tra-cuu-sach-thebookshelfhn.vercel.app/ (Vercel tự cập nhật mỗi khi nhánh `main` có code mới).

Không có giỏ hàng hay thanh toán. Dữ liệu hiện là **32 cuốn mẫu** trong file JSON.

**Giao diện** bám theo web chính thức của tiệm: nền trắng, màu chủ đạo xanh navy (`--accent` ở đầu `app/globals.css`), logo giữa, menu chữ in hoa, thẻ sách ghi "Tên sách - Tác giả", trang chi tiết có đường dẫn "Trang chủ / Thể loại / Tên sách". Muốn đổi màu, sửa các biến ở đầu `app/globals.css`. Muốn dùng logo thật của tiệm (khi chủ tiệm đồng ý), xem chú thích trong `app/layout.js`.

---

## Chạy thử trên máy bạn

Cần cài [Node.js](https://nodejs.org) bản 20 trở lên.

```bash
npm install      # tải thư viện (chỉ cần chạy lần đầu)
npm run dev      # chạy chế độ phát triển
```

Mở http://localhost:3000. Sửa file nào, trang tự cập nhật.

Muốn thử trên điện thoại cùng mạng Wi‑Fi: chạy `npm run dev -- -H 0.0.0.0`, rồi mở `http://<IP-máy-tính>:3000` trên điện thoại.

Các lệnh khác:

| Lệnh | Làm gì |
|---|---|
| `npm run build` | Đóng gói bản chạy thật (kiểm tra lỗi luôn) |
| `npm run start` | Chạy bản đã đóng gói |
| `npm run import-csv -- file.csv` | Nhập sách từ file CSV vào `data/books.json` |

---

## Các file và thư mục

```
tra-cuu-sach/
├── app/                      ← MỖI THƯ MỤC = MỘT ĐƯỜNG DẪN (URL) TRÊN WEB
│   ├── layout.js             Khung chung mọi trang: thanh trên cùng, chân trang
│   ├── globals.css           Toàn bộ giao diện (màu, cỡ chữ…), phong cách giống web tiệm
│   ├── page.js               Trang chủ "/" : ô tìm kiếm + lối tắt gợi ý
│   ├── sach/[id]/page.js     Trang chi tiết "/sach/atomic-habits"
│   ├── goi-y/page.js         Trang "/goi-y" : quiz + các danh sách tuyển chọn
│   └── danh-sach/[slug]/page.js  Trang một danh sách "/danh-sach/de-tang"
│
├── components/               ← CÁC "MẢNH GHÉP" GIAO DIỆN DÙNG LẠI NHIỀU NƠI
│   ├── SearchBox.js          Ô tìm kiếm, lọc kết quả ngay khi gõ (chạy trên trình duyệt)
│   ├── Quiz.js               Quiz 3 câu và luật chọn sách
│   ├── BookCard.js           Thẻ sách: kiểu dòng (kết quả tìm) và kiểu lưới (danh sách, quiz)
│   ├── BookCover.js          Ảnh bìa (hoặc bìa giả có màu nếu chưa có ảnh)
│   └── StockBadge.js         Tình trạng "Còn hàng (3)" / "Hết hàng"
│
├── lib/                      ← LOGIC, KHÔNG CÓ GIAO DIỆN
│   ├── books.js              Nơi DUY NHẤT đọc dữ liệu. Sau đổi sang Supabase chỉ sửa file này
│   ├── search.js             Thuật toán tìm kiếm: bỏ dấu, chấm điểm, chịu lỗi gõ
│   └── genres.js             Dịch thể loại Anh → Việt và các từ đồng nghĩa ("tam ly" → Psychology)
│
├── data/                     ← DỮ LIỆU
│   ├── books.json            Danh sách sách
│   ├── shelves.json          Danh sách kệ: tầng, khu, (sau này) toạ độ trên sơ đồ tiệm
│   ├── lists.json            Các danh sách tuyển chọn
│   └── mau-sach.csv          File CSV mẫu, mở bằng Excel để xem cấu trúc
│
├── scripts/csv-to-json.mjs   Chuyển CSV → books.json
├── package.json              Tên dự án, các lệnh npm, thư viện đang dùng
├── next.config.mjs           Cấu hình Next.js
└── jsconfig.json             Cho phép viết import "@/lib/books" thay vì "../../lib/books"
```

### Một cuốn sách trong `books.json`

```json
{
  "id": "atomic-habits",          // dùng trong URL, viết thường, không dấu, nối bằng -
  "title": "Atomic Habits",
  "titleVi": "Thay Đổi Tí Hon Hiệu Quả Bất Ngờ",  // tên bản dịch, để khách gõ tiếng Việt vẫn ra
  "author": "James Clear",
  "genre": "Self-Help",           // phải trùng một tên trong lib/genres.js
  "price": 280000,                // VND, là số, không có dấu chấm
  "stock": 8,                     // 0 = hết hàng
  "shelfId": "B1",                // phải trùng một "id" trong data/shelves.json
  "level": "easy",                // easy | medium | deep (dùng cho quiz)
  "pages": 320,
  "tags": ["beginner", "gift"],   // gắn vào danh sách tuyển chọn (xem lists.json)
  "cover": "",                    // link ảnh bìa; để trống thì hiện bìa màu
  "description": "…"
}
```

**Thêm sách vào một danh sách tuyển chọn:** thêm `tag` của danh sách đó (ví dụ `"gift"`) vào `tags` của cuốn sách.
**Tạo danh sách mới:** thêm một dòng vào `data/lists.json` với `tag` mới.
**Dời kệ:** sửa `data/shelves.json`, không cần sửa từng cuốn.

### Vì sao kệ tách ra file riêng?

Mỗi kệ có `floor` (tầng), `zone` (khu) và `map` (đang để `null`). Khi có sơ đồ tiệm, ta sẽ điền toạ độ vào `map` (ví dụ `{ "x": 120, "y": 40 }`) và vẽ một bản đồ nhỏ trên trang chi tiết, tô sáng đúng kệ khách cần tìm.

---

## Tìm kiếm hoạt động thế nào? (`lib/search.js`)

1. **Bỏ dấu, viết thường:** “Nhà Giả Kim” → `nha gia kim`. Cả từ khách gõ lẫn dữ liệu đều được xử lý vậy, nên gõ có dấu hay không đều khớp.
2. **Tách từng từ** khách gõ. Mỗi từ phải khớp ở tên sách, tác giả hoặc thể loại.
3. **Chấm điểm:** khớp cả từ > khớp đầu từ > gần đúng. Khớp ở tên sách được nhân 3, tác giả nhân 2, thể loại nhân 1.
4. **Chịu lỗi gõ** bằng *khoảng cách Levenshtein* (số chữ phải sửa): từ 4–6 chữ cho sai 1, từ dài hơn cho sai 2. Vì vậy “habbit” vẫn ra “Habits”.
5. Sắp xếp theo điểm, sách còn hàng được cộng thêm chút.

Với vài trăm, vài nghìn cuốn, cách này chạy tức thì trên điện thoại. Khi lên hàng chục nghìn cuốn mới cần đến công cụ tìm kiếm riêng.

---

## Bước tiếp theo gợi ý

- [ ] Nhập dữ liệu thật: xuất sản phẩm từ Sapo ra Excel → chỉnh cột cho khớp `mau-sach.csv` → `npm run import-csv`.
- [ ] Vẽ sơ đồ tiệm từ ảnh/bản vẽ tay, điền `map` trong `shelves.json`.
- [x] Đưa lên mạng bằng [Vercel](https://vercel.com) và làm biển mã QR (file in nằm trong thư mục `qr/` của dự án).
- [ ] Chuyển dữ liệu sang Supabase để chủ tiệm sửa tồn kho mà không cần sửa file.
