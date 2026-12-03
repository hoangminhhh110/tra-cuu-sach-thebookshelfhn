// ============================================================
// scripts/csv-to-json.mjs — biến file CSV (xuất từ Excel/Google Sheets)
// thành data/books.json mà web đang đọc.
//
// Cách chạy:   npm run import-csv -- duong-dan/sach.csv
//
// File CSV cần dòng tiêu đề đúng các cột (thứ tự không quan trọng):
// id,title,titleVi,author,genre,price,stock,shelfId,level,pages,tags,cover,description
//  - tags: cách nhau bởi dấu | , ví dụ: beginner|gift
//  - Mở Excel -> Save As -> "CSV UTF-8" để giữ tiếng Việt.
// ============================================================
import fs from "node:fs";

const file = process.argv[2];
if (!file) {
  console.error("Thiếu đường dẫn file. Ví dụ: npm run import-csv -- sach.csv");
  process.exit(1);
}

// Tách một dòng CSV thành các ô. Xử lý được ô có dấu phẩy nằm trong "ngoặc kép".
function parseLine(line) {
  const cells = [];
  let cur = "", inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; } // "" = một dấu "
      else if (ch === '"') inQuotes = false;
      else cur += ch;
    } else if (ch === '"') inQuotes = true;
    else if (ch === ",") { cells.push(cur); cur = ""; }
    else cur += ch;
  }
  cells.push(cur);
  return cells.map((c) => c.trim());
}

const text = fs.readFileSync(file, "utf8").replace(/^﻿/, ""); // bỏ BOM của Excel
const [headerLine, ...lines] = text.split(/\r?\n/).filter((l) => l.trim() !== "");
const headers = parseLine(headerLine);

const books = lines.map((line, n) => {
  const cells = parseLine(line);
  const row = Object.fromEntries(headers.map((h, i) => [h, cells[i] ?? ""]));
  if (!row.id || !row.title) console.warn(`Dòng ${n + 2}: thiếu id hoặc title`);
  return {
    id: row.id,
    title: row.title,
    titleVi: row.titleVi || "",
    author: row.author,
    genre: row.genre,
    price: Number(row.price) || 0,   // chữ -> số
    stock: Number(row.stock) || 0,
    shelfId: row.shelfId,
    level: row.level || "medium",
    pages: Number(row.pages) || 0,
    tags: row.tags ? row.tags.split("|").map((t) => t.trim()) : [],
    cover: row.cover || "",
    description: row.description || "",
  };
});

fs.writeFileSync("data/books.json", JSON.stringify(books, null, 2));
console.log(`Đã ghi ${books.length} cuốn vào data/books.json`);
