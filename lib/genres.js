// Bảng dịch thể loại: dữ liệu lưu tên tiếng Anh (giống trên web của tiệm),
// còn giao diện hiển thị tiếng Việt. "aliases" là các từ khách hay gõ,
// để khi gõ "tam ly" vẫn ra sách Psychology.
export const GENRES = {
  "Fiction":       { vi: "Tiểu thuyết",   aliases: ["tieu thuyet", "van hoc", "truyen", "novel"] },
  "Self-Help":     { vi: "Phát triển bản thân", aliases: ["ky nang", "phat trien ban than", "self help"] },
  "Psychology":    { vi: "Tâm lý học",    aliases: ["tam ly", "tam ly hoc"] },
  "Science":       { vi: "Khoa học",      aliases: ["khoa hoc", "vu tru", "vat ly"] },
  "History":       { vi: "Lịch sử",       aliases: ["lich su"] },
  "Philosophy":    { vi: "Triết học",     aliases: ["triet", "triet hoc"] },
  "Business":      { vi: "Kinh doanh",    aliases: ["kinh doanh", "kinh te", "khoi nghiep", "tien"] },
  "Memoir":        { vi: "Hồi ký",        aliases: ["hoi ky", "tu truyen", "biography"] },
  "Graphic Books": { vi: "Truyện tranh",  aliases: ["truyen tranh", "comic", "graphic novel", "manga"] },
  "Children":      { vi: "Thiếu nhi",     aliases: ["thieu nhi", "tre em", "kids", "cho be"] },
};

// Lấy tên tiếng Việt của một thể loại (nếu chưa có trong bảng thì giữ nguyên).
export function genreVi(genre) {
  return GENRES[genre]?.vi ?? genre;
}
