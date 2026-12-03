// ============================================================
// lib/books.js — NƠI DUY NHẤT đọc dữ liệu sách.
// Hiện tại đọc từ file JSON. Sau này chuyển sang Supabase,
// bạn chỉ cần sửa file này; các trang khác không phải đổi gì.
// ============================================================
import books from "@/data/books.json";
import lists from "@/data/lists.json";
import shelves from "@/data/shelves.json";

export function getAllBooks() {
  return books;
}

export function getBookById(id) {
  return books.find((b) => b.id === id) ?? null;
}

export function getAllLists() {
  return lists;
}

export function getListBySlug(slug) {
  return lists.find((l) => l.slug === slug) ?? null;
}

// Sách thuộc một danh sách tuyển chọn = sách có gắn "tag" của danh sách đó.
// Sách còn hàng xếp trước.
export function getBooksInList(list) {
  return books
    .filter((b) => b.tags.includes(list.tag))
    .sort((a, b) => (b.stock > 0) - (a.stock > 0));
}

// Định dạng giá: 185000 -> "185.000 ₫"
export function formatPrice(vnd) {
  return vnd.toLocaleString("vi-VN") + " ₫";
}

// Vị trí kệ. Mỗi sách chỉ lưu "shelfId" (ví dụ "B1"); thông tin tầng, khu,
// và toạ độ trên sơ đồ (map) nằm ở data/shelves.json. Nhờ vậy khi dời
// cả một kệ, chỉ cần sửa 1 dòng thay vì sửa từng cuốn sách.
export function getShelf(shelfId) {
  return shelves.find((s) => s.id === shelfId) ?? null;
}

// Chuỗi hiển thị: "Kệ B1 · Tầng 2 · Phát triển bản thân"
export function shelfLabel(shelfId) {
  const s = getShelf(shelfId);
  if (!s) return `Kệ ${shelfId}`;
  return `Kệ ${s.id} · Tầng ${s.floor} · ${s.name}`;
}
