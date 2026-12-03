// ============================================================
// lib/books.js — NƠI DUY NHẤT đọc dữ liệu sách (chỉ chạy trên máy chủ).
// Hiện tại đọc từ file JSON. Sau này chuyển sang Supabase,
// bạn chỉ cần sửa file này; các trang khác không phải đổi gì.
// ============================================================
import books from "@/data/books.json";
import lists from "@/data/lists.json";

export { formatPrice, getShelf, shelfLabel } from "./format";

export function getAllBooks() {
  return books;
}

export function getBookById(id) {
  return books.find((b) => b.id === id) ?? null;
}

// Bản rút gọn của mỗi cuốn, chỉ gồm các trường cần cho ô tìm kiếm và quiz.
// Gửi bản này xuống trình duyệt thay vì cả cuốn (bỏ mô tả dài...) cho nhẹ.
export function getBooksForSearch() {
  return books.map(({ id, title, titleVi, author, genre, keywords, price, compareAtPrice, stock, shelfId, cover, tags }) => ({
    id, title, titleVi, author, genre, keywords, price, compareAtPrice, stock, shelfId, cover, tags,
  }));
}

// Mỗi danh sách tuyển chọn có một "rule" (luật) quyết định sách nào thuộc về nó:
//   "new"          -> 12 cuốn còn hàng mới thêm gần nhất
//   "sale"         -> sách đang giảm giá
//   "under:300000" -> sách còn hàng giá dưới 300.000đ
//   "tag:staff-pick" -> sách bạn tự gắn tag "staff-pick" trong books.json
export function getBooksInList(list) {
  const inStock = books.filter((b) => b.stock > 0);
  const [kind, value] = list.rule.split(":");
  if (kind === "new") return [...inStock].sort((a, b) => (b.sapoId ?? 0) - (a.sapoId ?? 0)).slice(0, 12);
  if (kind === "sale") return books.filter((b) => b.compareAtPrice > b.price);
  if (kind === "under") return inStock.filter((b) => b.price < Number(value)).sort((a, b) => a.price - b.price);
  if (kind === "tag") return books.filter((b) => (b.tags ?? []).includes(value));
  return [];
}

// Chỉ trả về các danh sách đang có ít nhất 1 cuốn (danh sách rỗng thì ẩn đi).
export function getAllLists() {
  return lists.filter((l) => getBooksInList(l).length > 0);
}

export function getListBySlug(slug) {
  return lists.find((l) => l.slug === slug) ?? null;
}
