// ============================================================
// lib/format.js — các hàm nhỏ để HIỂN THỊ (giá, vị trí kệ).
// Tách riêng khỏi lib/books.js vì file này được dùng cả trên trình duyệt:
// nếu import lib/books.js ở component "use client", TOÀN BỘ danh mục sách
// sẽ bị gói vào JavaScript gửi cho khách, làm web nặng và chậm.
// ============================================================
import shelves from "@/data/shelves.json";

// Định dạng giá: 185000 -> "185.000 ₫"
export function formatPrice(vnd) {
  return Number(vnd || 0).toLocaleString("vi-VN") + " ₫";
}

// Vị trí kệ. Mỗi sách chỉ lưu "shelfId" (ví dụ "B1"); thông tin tầng, khu,
// và toạ độ trên sơ đồ (map) nằm ở data/shelves.json.
export function getShelf(shelfId) {
  if (!shelfId) return null;
  return shelves.find((s) => s.id === shelfId) ?? null;
}

// Chuỗi hiển thị: "Kệ B1 · Tầng 2 · Phát triển bản thân".
// Web tiệm không có thông tin kệ, nên sách chưa được gán kệ sẽ hiện câu nhắc hỏi nhân viên.
export function shelfLabel(shelfId) {
  if (!shelfId) return "Chưa có vị trí kệ, hỏi nhân viên nhé";
  const s = getShelf(shelfId);
  if (!s) return `Kệ ${shelfId}`;
  return `Kệ ${s.id} · Tầng ${s.floor} · ${s.name}`;
}
