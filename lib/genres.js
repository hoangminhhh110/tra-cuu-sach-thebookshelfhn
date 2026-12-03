// Bảng dịch thể loại: dữ liệu giữ tên tiếng Anh như trên web của tiệm
// (trường "product_type" của Sapo), còn giao diện hiển thị tiếng Việt.
// "aliases" là các từ khách hay gõ, để gõ "tam ly" vẫn ra sách Psychology.
// Khoá viết thường để so khớp không phân biệt hoa/thường ("Self-help" = "self-help").
// Gặp thể loại mới chưa có ở đây thì web vẫn chạy, chỉ hiện tên tiếng Anh.
export const GENRES = {
  "fiction":          { vi: "Tiểu thuyết",   aliases: ["tieu thuyet", "van hoc", "truyen", "novel"] },
  "classic":          { vi: "Kinh điển",     aliases: ["kinh dien", "classics"] },
  "romance":          { vi: "Lãng mạn",      aliases: ["lang man", "tinh cam", "ngon tinh"] },
  "thriller":         { vi: "Giật gân",      aliases: ["giat gan", "trinh tham", "mystery", "kinh di"] },
  "historical fiction": { vi: "Tiểu thuyết lịch sử", aliases: ["tieu thuyet lich su"] },
  "poetry":           { vi: "Thơ",           aliases: ["tho"] },
  "non-fiction":      { vi: "Phi hư cấu",    aliases: ["phi hu cau", "nonfiction"] },
  "self-help":        { vi: "Phát triển bản thân", aliases: ["ky nang", "phat trien ban than", "self help"] },
  "psychology":       { vi: "Tâm lý học",    aliases: ["tam ly", "tam ly hoc"] },
  "mental health":    { vi: "Sức khoẻ tinh thần", aliases: ["suc khoe tinh than", "tram cam", "lo au"] },
  "relationship":     { vi: "Các mối quan hệ", aliases: ["moi quan he", "tinh yeu"] },
  "relationships":    { vi: "Các mối quan hệ", aliases: ["moi quan he", "tinh yeu"] },
  "science":          { vi: "Khoa học",      aliases: ["khoa hoc", "vu tru", "vat ly"] },
  "mathematics":      { vi: "Toán học",      aliases: ["toan", "toan hoc", "math"] },
  "history":          { vi: "Lịch sử",       aliases: ["lich su"] },
  "philosophy":       { vi: "Triết học",     aliases: ["triet", "triet hoc"] },
  "spirituality":     { vi: "Tâm linh",      aliases: ["tam linh", "thien"] },
  "business":         { vi: "Kinh doanh",    aliases: ["kinh doanh", "kinh te", "khoi nghiep"] },
  "finance":          { vi: "Tài chính",     aliases: ["tai chinh", "dau tu", "tien", "investing"] },
  "memoir":           { vi: "Hồi ký",        aliases: ["hoi ky", "tu truyen"] },
  "biography":        { vi: "Tiểu sử",       aliases: ["tieu su"] },
  "art":              { vi: "Nghệ thuật",    aliases: ["nghe thuat", "hoi hoa", "tranh"] },
  "fashion":          { vi: "Thời trang",    aliases: ["thoi trang"] },
  "cooking":          { vi: "Nấu ăn",        aliases: ["nau an", "am thuc"] },
  "humor":            { vi: "Hài hước",      aliases: ["hai huoc", "vui"] },
  "graphic books":    { vi: "Truyện tranh",  aliases: ["truyen tranh", "comic", "graphic novel", "manga"] },
  "children's books": { vi: "Thiếu nhi",     aliases: ["thieu nhi", "tre em", "kids", "cho be"] },
  "children":         { vi: "Thiếu nhi",     aliases: ["thieu nhi", "tre em", "kids", "cho be"] },
};

// Tra thông tin một thể loại (không phân biệt hoa/thường).
export function genreInfo(genre) {
  return GENRES[String(genre ?? "").toLowerCase()] ?? null;
}

// Lấy tên tiếng Việt của một thể loại (nếu chưa có trong bảng thì giữ nguyên).
export function genreVi(genre) {
  return genreInfo(genre)?.vi ?? genre;
}
