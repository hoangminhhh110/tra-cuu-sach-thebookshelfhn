// ============================================================
// lib/search.js — "bộ não" của ô tìm kiếm.
// Không dùng thư viện ngoài, để bạn đọc hiểu được từng dòng.
// ============================================================
import { genreInfo } from "./genres";

// 1) Chuẩn hoá chữ: bỏ dấu, viết thường, bỏ ký tự lạ.
//    "Nhà Giả Kim!" -> "nha gia kim"
//    normalize("NFD") tách chữ "ả" thành "a" + dấu hỏi, rồi ta xoá phần dấu.
export function normalize(text) {
  return String(text ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // xoá các dấu thanh, dấu mũ...
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ") // dấu câu -> khoảng trắng
    .replace(/\s+/g, " ")
    .trim();
}

// 2) Khoảng cách Levenshtein: cần ít nhất bao nhiêu lần
//    thêm / xoá / sửa 1 ký tự để biến a thành b.
//    "habbits" -> "habits" = 1, nên gõ sai 1 chữ vẫn tìm ra.
function editDistance(a, b) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[a.length][b.length];
}

// Từ càng dài thì cho phép gõ sai càng nhiều chữ.
function allowedTypos(word) {
  if (word.length <= 3) return 0;
  if (word.length <= 6) return 1;
  return 2;
}

// 3) Chấm điểm một từ khách gõ so với một đoạn chữ (tên sách, tác giả...).
//    Trả về: 3 = khớp đúng cả từ, 2 = khớp đầu từ, 1 = gần đúng (gõ sai), 0 = không khớp.
function wordScore(queryWord, text) {
  const words = text.split(" ");
  let best = 0;
  for (const w of words) {
    if (w === queryWord) return 3;
    if (w.startsWith(queryWord)) best = Math.max(best, 2);
    else {
      // So với phần đầu của từ (dài hơn/ngắn hơn 1 chữ) để bắt lỗi gõ
      // khi khách mới gõ được nửa từ. "habbit" vs "habit" = 1 lỗi.
      const n = queryWord.length;
      const d = Math.min(
        editDistance(queryWord, w.slice(0, n - 1)),
        editDistance(queryWord, w.slice(0, n)),
        editDistance(queryWord, w.slice(0, n + 1))
      );
      if (d <= allowedTypos(queryWord)) best = Math.max(best, 1);
    }
  }
  return best;
}

// Gom tất cả chữ có thể tìm được của 1 cuốn sách (đã bỏ dấu).
// "genre" gồm: thể loại, tên tiếng Việt, từ đồng nghĩa, và các từ khoá (tag)
// mà tiệm gắn trên web, vd. "psychology" -> thêm "tam ly" để gõ tiếng Việt vẫn ra.
// Kết quả được nhớ lại (cache) cho mỗi cuốn, để khi khách gõ từng phím
// không phải bỏ dấu lại hàng nghìn cuốn sách mỗi lần.
const fieldCache = new WeakMap();
function searchableFields(book) {
  if (fieldCache.has(book)) return fieldCache.get(book);
  const extra = [];
  for (const word of [book.genre, ...(book.keywords ?? [])]) {
    const g = genreInfo(word);
    extra.push(word);
    if (g) extra.push(g.vi, ...g.aliases);
  }
  const fields = {
    // Ghép cả tên tiếng Việt (nếu có) để gõ "nha gia kim" vẫn ra "The Alchemist"
    title: normalize([book.title, book.titleVi].join(" ")),
    author: normalize(book.author),
    genre: normalize(extra.join(" ")),
  };
  fieldCache.set(book, fields);
  return fields;
}

// 4) Hàm chính: tìm sách. Mỗi từ khách gõ phải khớp ở ĐÂU ĐÓ
//    (tên, tác giả hoặc thể loại). Tên sách được ưu tiên điểm cao nhất.
export function searchBooks(books, query) {
  const q = normalize(query);
  if (!q) return [];
  let queryWords = q.split(" ");
  // Bỏ các "từ" chỉ có 1 ký tự (vd. "b" trong "<b>") nếu còn từ dài hơn,
  // vì chữ cái đơn lẻ khớp với rất nhiều sách và làm nhiễu kết quả.
  const longWords = queryWords.filter((w) => w.length > 1);
  if (longWords.length > 0) queryWords = longWords;

  const results = [];
  for (const book of books) {
    const f = searchableFields(book);
    let total = 0;
    let allMatched = true;
    let fuzzy = false; // có từ nào chỉ khớp nhờ "gõ sai" không?

    for (const qw of queryWords) {
      const t = wordScore(qw, f.title);
      const a = wordScore(qw, f.author);
      const g = wordScore(qw, f.genre);
      if (t === 0 && a === 0 && g === 0) { allMatched = false; break; }
      if (Math.max(t, a, g) === 1) fuzzy = true; // từ này chỉ khớp nhờ chịu lỗi gõ
      total += Math.max(t * 3, a * 2, g); // tên sách quan trọng nhất, rồi tác giả, rồi thể loại
    }

    if (allMatched) {
      if (f.title.includes(q)) total += 10;     // gõ đúng cả cụm tên sách
      if (book.stock > 0) total += 1;           // sách còn hàng lên trước một chút
      results.push({ book, score: total, fuzzy });
    }
  }

  // Nếu đã có kết quả khớp chính xác, bỏ các kết quả chỉ "gần giống"
  // (vd. gõ "toan" thì không hiện thêm sách có từ "tran"). Chỉ khi không có
  // kết quả chính xác nào mới dùng tới kết quả gõ sai, vd. "harry poter".
  const exact = results.filter((r) => !r.fuzzy);
  const final = exact.length > 0 ? exact : results;

  return final.sort((a, b) => b.score - a.score).map((r) => r.book);
}
