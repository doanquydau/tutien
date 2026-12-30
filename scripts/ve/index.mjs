// Vẽ lại toàn bộ tranh: npm run ve
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { BangVe, MAU, hatNgauNhien } from "./muc.mjs";
import { TAT_CA } from "./tat-ca.mjs";
import { veBanDo } from "./ban-do.mjs";
import { veTamVuon } from "./tam-vuon.mjs";
import { veLinhMach } from "./linh-mach.mjs";
import { veBaNganDao } from "./ba-ngan-dao.mjs";

const goc = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const ra = path.join(goc, "public/hinh");

async function ghi(ten, noiDung) {
  const f = path.join(ra, ten);
  await mkdir(path.dirname(f), { recursive: true });
  await writeFile(f, noiDung);
  return noiDung.length;
}

/** Nhiễu trơn lặp mép, dùng làm thớ giấy và rỗ đá. */
function nhieu(co, o, seed) {
  const r = hatNgauNhien(seed);
  const luoi = Array.from({ length: o * o }, r);
  const em = (t) => t * t * (3 - 2 * t);
  return (x, y) => {
    const gx = (x / co) * o;
    const gy = (y / co) * o;
    const x0 = Math.floor(gx) % o;
    const y0 = Math.floor(gy) % o;
    const x1 = (x0 + 1) % o;
    const y1 = (y0 + 1) % o;
    const tx = em(gx % 1);
    const ty = em(gy % 1);
    const a = luoi[y0 * o + x0] * (1 - tx) + luoi[y0 * o + x1] * tx;
    const b = luoi[y1 * o + x0] * (1 - tx) + luoi[y1 * o + x1] * tx;
    return a * (1 - ty) + b * ty;
  };
}

async function nen() {
  const co = 512;
  const [n1, n2, n3] = [nhieu(co, 5, 1), nhieu(co, 64, 2), nhieu(co, 256, 3)];
  const giay = Buffer.alloc(co * co * 4);
  const da = Buffer.alloc(co * co * 4);
  for (let y = 0; y < co; y++)
    for (let x = 0; x < co; x++) {
      const i = (y * co + x) * 4;
      // giấy: hạt mịn, chỉ hơi loang
      const tho = n3(x, y) * 0.55 + n2(x, y) * 0.25 + n1(x, y) * 0.2;
      giay.set([96, 62, 22, Math.max(0, Math.min(255, (tho - 0.36) * 74))], i);
      // bia: chấm rỗ sáng
      const ro = n3(x, y) * 0.62 + n2(x, y) * 0.24 + n1(x, y) * 0.22;
      da.set([235, 230, 214, ro > 0.86 ? Math.min(105, (ro - 0.86) * 1300) : ro > 0.55 ? (ro - 0.55) * 24 : 0], i);
    }
  // sợi giấy dó: những xơ dài mảnh, hướng ngẫu nhiên
  const r = hatNgauNhien(77);
  for (let k = 0; k < 260; k++) {
    let x = r() * co;
    let y = r() * co;
    let g = r() * Math.PI * 2;
    const dai = 14 + r() * 46;
    const dam = 16 + r() * 34;
    const sang = r() > 0.5;
    for (let j = 0; j < dai; j++) {
      const i = (((Math.floor(y) + co) % co) * co + ((Math.floor(x) + co) % co)) * 4;
      giay.set(sang ? [255, 240, 200, dam * 1.7] : [70, 42, 12, dam], i);
      x += Math.cos(g);
      y += Math.sin(g);
      g += (r() - 0.5) * 0.32;
    }
  }
  const anh = (d) => sharp(d, { raw: { width: co, height: co, channels: 4 } }).webp({ quality: 60, alphaQuality: 60 });
  await mkdir(ra, { recursive: true });
  await Promise.all([anh(giay).toFile(path.join(ra, "nen-giay.webp")), anh(da).toFile(path.join(ra, "nen-bia.webp"))]);
}

let tong = 0;
await Promise.all(
  Object.entries(TAT_CA).map(async ([k, { w, h, ve, khung }]) => {
    const b = new BangVe(w, h, MAU.giay);
    ve(b);
    const n = await ghi(`${k}.svg`, b.xuat({ khung }));
    tong += n;
  }),
);
const ngang = veBanDo({ rong: 2400, cao: 1050, cx: 1500 });
const doc = veBanDo({ rong: 760, cao: 1050, cx: 380 });
const tam = veTamVuon();
const mach = veLinhMach();
const baNgan = veBaNganDao();
await Promise.all([
  ghi("ban-do-ngang.svg", ngang.svg),
  ghi("ban-do-doc.svg", doc.svg),
  ghi("tam-than-thuc.svg", tam.svg),
  ghi("linh-mach.svg", mach.svg),
  ghi("ba-ngan-dao.svg", baNgan.svg),
  writeFile(path.join(goc, "data/toa-do-ban-do.json"), `${JSON.stringify({ ngang: ngang.diem, doc: doc.diem }, null, 2)}\n`),
  writeFile(path.join(goc, "data/toa-do-tam.json"), `${JSON.stringify(tam.diem)}\n`),
  writeFile(path.join(goc, "data/toa-do-linh-mach.json"), `${JSON.stringify(mach.diem)}\n`),
  writeFile(path.join(goc, "data/toa-do-ba-ngan-dao.json"), `${JSON.stringify(baNgan.diem)}\n`),
  nen(),
]);
console.log(`Đã vẽ ${Object.keys(TAT_CA).length} tranh (${(tong / 1024).toFixed(0)} KB), tầm thần thức (${(tam.svg.length / 1024).toFixed(0)} KB), linh mạch (${(mach.svg.length / 1024).toFixed(0)} KB), ba ngàn đạo (${(baNgan.svg.length / 1024).toFixed(0)} KB) và hai khổ bản đồ (${(ngang.svg.length / 1024).toFixed(0)} KB, ${(doc.svg.length / 1024).toFixed(0)} KB).`);
