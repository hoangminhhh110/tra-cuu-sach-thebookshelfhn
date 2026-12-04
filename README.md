# 📚 Tra Cứu Sách

Web nhỏ dùng **ngay trong tiệm sách**: khách quét mã QR ở cửa, mở trên điện thoại và

1. **Tìm nhanh** một cuốn theo tên, tác giả hoặc thể loại (không cần gõ dấu, gõ sai chút vẫn ra), xem giá, còn hàng không, và **nằm ở kệ nào**.
2. **Nhận gợi ý** nếu chưa biết đọc gì: các danh sách (“Mới về”, “Chủ tiệm chọn”, “Đang giảm giá”, “Dưới 300.000đ”) và một quiz 2 câu (chủ đề + ngân sách).

🔗 **Bản đang chạy:** https://tra-cuu-sach-thebookshelfhn.vercel.app/ (Vercel tự cập nhật mỗi khi nhánh `main` có code mới).

Không có giỏ hàng hay thanh toán.

**Dữ liệu** lấy từ web của tiệm (Sapo) bằng lệnh `npm run import-sapo` (xem mục [Nhập danh mục sách từ web tiệm](#nhập-danh-mục-sách-từ-web-tiệm)). Repo đang có sẵn 14 cuốn thật để thử. Lưu ý:
- **Tồn kho** là số trên web của tiệm, có thể khác số sách thật đang nằm trong tiệm.
- **Vị trí kệ** không có trên web tiệm. Sách chưa gán kệ sẽ hiện “Chưa có vị trí kệ, hỏi nhân viên nhé”. Bạn điền `shelfId` cho từng cuốn trong `data/books.json`.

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
| `npm run import-sapo` | Lấy toàn bộ sách từ web tiệm vào `data/books.json` |
| `npm run import-csv -- file.csv` | Nhập sách từ file CSV vào `data/books.json` |

---

## Nhập danh mục sách từ web tiệm

```bash
npm run import-sapo
```

Script `scripts/import-sapo.mjs` làm 3 việc:
1. Đọc **sitemap** của web tiệm (`/sitemap_products_1.xml`), là danh sách link của mọi sản phẩm.
2. Với mỗi sản phẩm, tải file JSON công khai mà Sapo cung cấp sẵn (`https://www.thebookshelf.vn/<tên-sản-phẩm>.json`). Tải **từng cái một, nghỉ 0,8 giây** giữa các lần để không làm phiền web tiệm.
3. Tách "Tên sách - Tác giả", cộng tồn kho các phiên bản, lấy link ảnh bìa, rồi ghi ra `data/books.json`. Các sản phẩm không phải sách (túi, sổ, tạp chí…) bị bỏ qua.

Những gì cần biết:
- Bị ngắt giữa chừng? Cứ chạy lại: các sản phẩm đã tải được lưu ở `scripts/.sapo-cache/` nên không phải tải lại. Muốn lấy dữ liệu mới nhất (giá, tồn kho), xoá thư mục đó rồi chạy lại.
- Những gì bạn **tự nhập tay** trong `books.json` (`shelfId`, `titleVi`, `tags` như `"staff-pick"`) được **giữ nguyên** khi chạy lại.
- Ảnh bìa không tải về máy, web dùng thẳng link ảnh trên web tiệm.
- Xong thì `git add data/books.json`, commit và push: Vercel tự cập nhật.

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
│   ├── Quiz.js               Quiz 2 câu (chủ đề + ngân sách) và luật chọn sách
│   ├── BookCard.js           Thẻ sách: kiểu dòng (kết quả tìm) và kiểu lưới (danh sách, quiz)
│   ├── BookCover.js          Ảnh bìa (hoặc bìa giả có màu nếu chưa có ảnh)
│   ├── Price.js              Giá, kèm giá gốc gạch ngang nếu đang giảm
│   └── StockBadge.js         Tình trạng "Còn hàng (3)" / "Hết hàng"
│
├── lib/                      ← LOGIC, KHÔNG CÓ GIAO DIỆN
│   ├── books.js              Nơi DUY NHẤT đọc dữ liệu (chạy trên máy chủ). Sau đổi sang Supabase chỉ sửa file này
│   ├── format.js             Hiển thị giá, vị trí kệ. Dùng được cả trên trình duyệt
│   ├── search.js             Thuật toán tìm kiếm: bỏ dấu, chấm điểm, chịu lỗi gõ
│   └── genres.js             Dịch thể loại Anh → Việt và các từ đồng nghĩa ("tam ly" → Psychology)
│
├── data/                     ← DỮ LIỆU
│   ├── books.json            Danh sách sách
│   ├── shelves.json          Danh sách kệ: tầng, khu, (sau này) toạ độ trên sơ đồ tiệm
│   ├── lists.json            Các danh sách gợi ý và "luật" chọn sách của từng danh sách
│   └── mau-sach.csv          File CSV mẫu, mở bằng Excel để xem cấu trúc
│
├── scripts/import-sapo.mjs   Lấy toàn bộ sách từ web tiệm (Sapo) → books.json
├── scripts/csv-to-json.mjs   Chuyển CSV → books.json
├── package.json              Tên dự án, các lệnh npm, thư viện đang dùng
├── next.config.mjs           Cấu hình Next.js
└── jsconfig.json             Cho phép viết import "@/lib/books" thay vì "../../lib/books"
```

### Một cuốn sách trong `books.json`

```json
{
  "id": "the-catcher-in-the-rye",   // dùng trong URL, giống đuôi link trên web tiệm
  "title": "The Catcher in the Rye",
  "titleVi": "Bắt Trẻ Đồng Xanh",    // tên bản dịch (nhập tay), để khách gõ tiếng Việt vẫn ra
  "author": "J. D. Salinger",
  "genre": "Classic",                // thể loại trên web tiệm; tên tiếng Việt ở lib/genres.js
  "keywords": ["classic", "fiction"],// tag trên web tiệm, dùng cho tìm kiếm và quiz
  "price": 280000,                   // VND, là số
  "compareAtPrice": 0,               // giá gốc nếu đang giảm giá, 0 nếu không
  "stock": 0,                        // tồn kho trên web tiệm, 0 = hết hàng
  "shelfId": "",                     // NHẬP TAY: phải trùng một "id" trong data/shelves.json
  "tags": [],                        // NHẬP TAY: vd. ["staff-pick"] để vào danh sách "Chủ tiệm chọn"
  "cover": "https://bizweb.dktcdn.net/…png",
  "url": "https://www.thebookshelf.vn/the-catcher-in-the-rye",
  "description": ""
}
```

**Đưa sách vào "Chủ tiệm chọn":** thêm `"staff-pick"` vào `tags` của cuốn đó.
**Các danh sách khác** (Mới về, Đang giảm giá, Dưới 300.000đ) tự tính theo luật trong `lib/books.js`. Danh sách nào đang trống thì tự ẩn.
**Dời kệ:** sửa `data/shelves.json`, không cần sửa từng cuốn. Các kệ trong file này hiện là kệ mẫu: cần thay bằng kệ thật của tiệm.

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

- [ ] Chạy `npm run import-sapo` để lấy toàn bộ danh mục sách thật.
- [ ] Điền vị trí kệ thật (`shelves.json` và `shelfId` của từng cuốn).
- [ ] Vẽ sơ đồ tiệm từ ảnh/bản vẽ tay, điền `map` trong `shelves.json`.
- [x] Đưa lên mạng bằng [Vercel](https://vercel.com) và làm biển mã QR (file in nằm trong thư mục `qr/` của dự án).
- [ ] Chuyển dữ liệu sang Supabase để chủ tiệm sửa tồn kho mà không cần sửa file.
