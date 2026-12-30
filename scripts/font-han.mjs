// Tải bản rút gọn của font Yuji Boku, chỉ gồm các chữ Hán đang dùng. Yuji Boku là font Nhật nên thiếu
// vài chữ phồn thể, chữ nào thiếu thì bù bằng LXGW WenKai TC rồi Shippori Mincho. Cả ba theo giấy phép OFL.
// Chạy lại sau khi thêm chữ Hán mới: npm run font
import { readFile, readdir, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { brotliDecompressSync } from "node:zlib";

const goc = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const chu = new Set();
for (const thu of ["data", "app", "components"]) {
  const ds = await readdir(path.join(goc, thu), { recursive: true }).catch(() => []);
  for (const f of ds.filter((x) => /\.(tsx?|json)$/.test(x))) {
    for (const c of (await readFile(path.join(goc, thu, f), "utf8")).match(/\p{Script=Han}/gu) ?? []) chu.add(c);
  }
}
const UA = "Mozilla/5.0 (Macintosh) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";

async function tai(ho, ds) {
  const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${ho}&text=${encodeURIComponent(ds.join(""))}`, { headers: { "User-Agent": UA } })).text();
  const url = css.match(/url\((https:[^)]+)\)/)?.[1];
  if (!url) throw new Error(`Không lấy được font ${ho}:\n${css.slice(0, 300)}`);
  return Buffer.from(await (await fetch(url)).arrayBuffer());
}

/** Đọc bảng cmap trong tệp woff2 để biết font thật sự có những chữ nào. */
function chuTrong(b) {
  let p = 48;
  const so128 = () => {
    for (let v = 0; ; ) {
      const x = b[p++];
      v = v * 128 + (x & 127);
      if (!(x & 128)) return v;
    }
  };
  let lech = 0;
  let cmap;
  for (let i = 0; i < b.readUInt16BE(12); i++) {
    const co = b[p++];
    const loai = co & 63;
    if (loai === 63) p += 4;
    let dai = so128();
    // glyf (10) và loca (11) luôn được biến đổi trừ khi ghi phiên bản 3, các bảng khác thì ngược lại.
    const bienDoi = loai === 10 || loai === 11 ? co >> 6 !== 3 : co >> 6 !== 0;
    if (bienDoi) dai = so128();
    if (loai === 0) cmap = [lech, lech + dai];
    lech += dai;
  }
  const d = brotliDecompressSync(b.subarray(p, p + b.readUInt32BE(20))).subarray(...cmap);
  const kq = new Set();
  const them = (tu, den) => {
    for (let c = tu; c <= den; c++) if (c !== 0xffff) kq.add(String.fromCodePoint(c));
  };
  for (let i = 0; i < d.readUInt16BE(2); i++) {
    const o = d.readUInt32BE(8 + i * 8);
    const dang = d.readUInt16BE(o);
    if (dang === 4) {
      const doan = d.readUInt16BE(o + 6) / 2;
      for (let k = 0; k < doan; k++) them(d.readUInt16BE(o + 16 + doan * 2 + k * 2), d.readUInt16BE(o + 14 + k * 2));
    } else if (dang === 12) {
      for (let k = 0; k < d.readUInt32BE(o + 12); k++) them(d.readUInt32BE(o + 16 + k * 12), d.readUInt32BE(o + 20 + k * 12));
    }
  }
  return kq;
}

const ds = [...chu].sort();
const thuMuc = path.join(goc, "app/fonts");
await mkdir(thuMuc, { recursive: true });

// Thử lần lượt từng font, chữ nào font trước không có thì font sau bù.
const FONT = [
  ["Yuji+Boku", "yuji-boku-han.woff2"],
  ["LXGW+WenKai+TC:wght@700", "bu-han-1.woff2"],
  ["Shippori+Mincho:wght@700", "bu-han-2.woff2"],
];
let thieu = ds;
for (const [ho, tep] of FONT) {
  // Tệp nào cũng phải có vì app/layout.tsx gọi tới, nên khi đủ chữ thì vẫn tải một chữ.
  const b = await tai(ho, thieu.length ? thieu : ds.slice(0, 1));
  await writeFile(path.join(thuMuc, tep), b);
  const co = chuTrong(b);
  const duoc = thieu.filter((c) => co.has(c));
  thieu = thieu.filter((c) => !co.has(c));
  console.log(`${tep}: ${duoc.length} chữ, ${(b.length / 1024).toFixed(0)} KB${duoc.length < 20 ? ` (${duoc.join("")})` : ""}`);
}
if (thieu.length) throw new Error(`Chưa font nào có: ${thieu.join("")}`);
