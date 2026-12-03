// ============================================================
// scripts/import-sapo.mjs — lấy TOÀN BỘ sách từ web của tiệm (chạy trên Sapo)
// và ghi vào data/books.json.
//
// Cách chạy (cần Node.js 20+ và mạng Internet):
//     npm run import-sapo
//
// Cách hoạt động:
//  1. Đọc sitemap sản phẩm (danh sách link mọi sản phẩm) của web tiệm.
//  2. Với mỗi sản phẩm, tải file JSON công khai mà Sapo cung cấp:
//        https://www.thebookshelf.vn/<tên-sản-phẩm>.json
//  3. Chuyển sang định dạng của web mình, ghi ra data/books.json.
//
// Lịch sự với web tiệm: tải TỪNG sản phẩm một, nghỉ giữa các lần.
// File đã tải được lưu tạm trong scripts/.sapo-cache/ nên nếu bị ngắt
// giữa chừng, chạy lại sẽ tiếp tục chứ không tải lại từ đầu.
// Muốn tải lại mới hoàn toàn: xoá thư mục scripts/.sapo-cache/.
//
// QUAN TRỌNG: các thông tin bạn tự nhập tay trong data/books.json
// (shelfId, titleVi, tags như "staff-pick") được GIỮ LẠI khi chạy lại.
// ============================================================
import fs from "node:fs";
import path from "node:path";

const SITE = process.env.SAPO_SITE ?? "https://www.thebookshelf.vn"; // đổi được để thử với máy chủ giả
const DELAY_MS = 800; // nghỉ 0,8 giây giữa 2 lần tải
const CACHE_DIR = "scripts/.sapo-cache";
const OUT_FILE = "data/books.json";

// Những loại sản phẩm KHÔNG phải sách (túi, sổ, tạp chí...). Có thể sửa thêm.
const NOT_BOOK = /goods|tote|bag|bookmark|stationery|notebook|magazine|candle|card|gift ?set/i;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Tải một địa chỉ, thử lại tối đa 3 lần nếu lỗi mạng.
async function fetchText(url) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "tra-cuu-sach-import" } });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.text();
    } catch (err) {
      console.warn(`  Lỗi khi tải ${url} (lần ${attempt}): ${err.message}`);
      await sleep(3000 * attempt);
    }
  }
  return null;
}

// Bước 1: lấy danh sách "handle" (phần đuôi link) của mọi sản phẩm từ sitemap.
async function getHandles() {
  const xml = await fetchText(`${SITE}/sitemap_products_1.xml`);
  if (!xml) throw new Error("Không tải được sitemap sản phẩm.");
  const locs = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
  return locs
    .map((u) => new URL(u).pathname.replace(/^\//, ""))
    .filter((h) => h && !h.includes("/")); // bỏ trang chủ và link lạ
}

// Bước 2: tải JSON một sản phẩm (dùng bản đã lưu nếu có).
async function getProduct(handle) {
  const file = path.join(CACHE_DIR, `${handle}.json`);
  if (fs.existsSync(file)) return JSON.parse(fs.readFileSync(file, "utf8"));
  const text = await fetchText(`${SITE}/${handle}.json`);
  await sleep(DELAY_MS);
  if (!text) return null;
  fs.writeFileSync(file, text);
  return JSON.parse(text);
}

// Bỏ thẻ HTML, giữ chữ: "<p>Hello <b>world</b></p>" -> "Hello world"
function stripHtml(html) {
  return String(html ?? "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

// Bước 3: chuyển 1 sản phẩm Sapo -> 1 cuốn sách theo định dạng của web mình.
export function toBook(p, old = {}) {
  // Tên trên web tiệm thường là "Tên sách - Tác giả". Tách ở dấu " - " CUỐI CÙNG.
  const name = String(p.name ?? "").trim();
  const cut = name.lastIndexOf(" - ");
  const title = cut > 0 ? name.slice(0, cut).trim() : name;
  const author = cut > 0 ? name.slice(cut + 3).trim() : "";

  const variants = Array.isArray(p.variants) ? p.variants : [];
  const stock = variants.reduce((sum, v) => sum + Math.max(0, Number(v.inventory_quantity) || 0), 0);
  const compareAt = Number(p.compare_at_price_max ?? p.compare_at_price) || 0;
  let cover = p.featured_image?.src ?? p.featured_image ?? p.images?.[0]?.src ?? p.images?.[0] ?? "";
  if (typeof cover !== "string") cover = "";
  if (cover.startsWith("//")) cover = "https:" + cover; // link dạng //bizweb... thiếu https:

  return {
    id: p.alias,
    title,
    titleVi: old.titleVi ?? "",                 // giữ tên tiếng Việt bạn nhập tay
    author,
    genre: p.product_type || "Khác",
    keywords: (p.tags ?? []).map((t) => String(t).toLowerCase()),
    price: Math.round(Number(p.price) || 0),
    compareAtPrice: compareAt > Number(p.price) ? Math.round(compareAt) : 0, // giá gốc nếu đang giảm
    stock,                                      // tồn kho trên web (có thể khác tồn ở tiệm)
    shelfId: old.shelfId ?? "",                 // web tiệm không có vị trí kệ -> bạn nhập tay
    level: old.level ?? "medium",
    pages: old.pages ?? 0,
    tags: old.tags ?? [],                       // tag riêng của mình, vd "staff-pick"
    cover,
    isbn: variants[0]?.barcode ?? "",
    sapoId: p.id,
    url: `${SITE}/${p.alias}`,
    description: stripHtml(p.summary || p.content).slice(0, 400),
  };
}

export function isBook(p) {
  return !NOT_BOOK.test(String(p.product_type ?? ""));
}

async function main() {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  const oldBooks = fs.existsSync(OUT_FILE) ? JSON.parse(fs.readFileSync(OUT_FILE, "utf8")) : [];
  const oldById = Object.fromEntries(oldBooks.map((b) => [b.id, b]));

  console.log("Đang đọc sitemap…");
  const handles = await getHandles();
  console.log(`Tìm thấy ${handles.length} sản phẩm. Bắt đầu tải (mất khoảng ${Math.ceil((handles.length * DELAY_MS) / 60000)} phút)…`);

  const books = [];
  const skipped = {};
  for (let i = 0; i < handles.length; i++) {
    const p = await getProduct(handles[i]);
    if (!p || !p.alias) continue;
    if (!isBook(p)) { skipped[p.product_type] = (skipped[p.product_type] ?? 0) + 1; continue; }
    books.push(toBook(p, oldById[p.alias]));
    if ((i + 1) % 25 === 0) console.log(`  ${i + 1}/${handles.length}`);
  }

  books.sort((a, b) => b.sapoId - a.sapoId); // sách mới thêm lên đầu
  fs.writeFileSync(OUT_FILE, JSON.stringify(books, null, 2));

  // In thống kê để kiểm tra nhanh
  const byGenre = {};
  for (const b of books) byGenre[b.genre] = (byGenre[b.genre] ?? 0) + 1;
  console.log(`\nĐã ghi ${books.length} cuốn vào ${OUT_FILE} (${books.filter((b) => b.stock > 0).length} cuốn còn hàng).`);
  console.log("Theo thể loại:", byGenre);
  if (Object.keys(skipped).length) console.log("Đã bỏ qua (không phải sách):", skipped);
}

// Chỉ chạy main() khi gọi trực tiếp bằng "node scripts/import-sapo.mjs",
// không chạy khi file khác import toBook() để kiểm thử.
if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith("import-sapo.mjs")) {
  main().catch((err) => { console.error(err); process.exit(1); });
}
