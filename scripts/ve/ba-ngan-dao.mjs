// Ba ngàn đạo: bầu trời có đúng ba ngàn chấm, ba mươi chấm lớn là ba mươi đạo kể trong data/dai-dao.ts.
import { BangVe, MAU, P, net, daGiac, tron, hatNgauNhien } from "./muc.mjs";
import { veNguoi } from "./nguoi.mjs";
import { haoQuang, nui, tung, cuc } from "./canh.mjs";
import { ngoi, tayAn } from "./tranh-cong-phap.mjs";

const RONG = 1000;
const CAO = 640;
const TONG = 3000;
const TAM = [500, 262];

/** Sáu chòm, mỗi chòm năm sao, theo thứ tự nhóm. noi: cặp sao nối nhau. so: chỗ đặt số. */
const CHOM = [
  { sao: [[204, 82], [262, 122], [240, 188], [168, 188], [146, 122]], noi: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]], so: [204, 140] },
  { sao: [[470, 38], [516, 70], [476, 92], [530, 122], [492, 152]], noi: [[0, 1], [1, 2], [2, 3], [3, 4]], so: [440, 82] },
  { sao: [[762, 206], [796, 164], [830, 122], [876, 66], [770, 134]], noi: [[0, 1], [1, 2], [2, 3], [4, 1]], so: [846, 182] },
  { sao: [[98, 292], [150, 316], [164, 380], [240, 380], [254, 314]], noi: [[0, 1], [1, 2], [2, 3], [3, 4]], so: [203, 340] },
  { sao: [[748, 300], [806, 338], [748, 382], [866, 300], [866, 382]], noi: [[0, 1], [1, 2], [2, 0], [1, 3], [3, 4], [4, 1]], so: [806, 294] },
  { sao: [[500, 222], [548, 262], [500, 302], [452, 262], [500, 262]], noi: [[0, 1], [1, 2], [2, 3], [3, 0]], so: [500, 344] },
];
const DOI = [[0, 640], [0, 604], [150, 588], [300, 566], [420, 528], [500, 512], [580, 528], [700, 566], [850, 588], [1000, 604], [1000, 640]];
const matDoi = (x) => { const i = DOI.findIndex(([a], k) => k > 1 && a >= x); const [a, c] = DOI[i - 1]; const [d, e] = DOI[i]; return c + ((e - c) * (x - a)) / (d - a || 1); };

export function veBaNganDao() {
  const b = new BangVe(RONG, CAO, MAU.bia);
  const r = hatNgauNhien(3000);
  const sao = CHOM.flatMap((c) => c.sao);
  const tranh = [...sao.map((p) => [p, 12]), ...CHOM.map((c) => [c.so, 21])];
  const trong = ([x, y]) => x > 5 && x < RONG - 5 && y > 5 && y < matDoi(x) - 10 && Math.hypot(x - 500, y - 470) > 66 && tranh.every(([p, k]) => Math.hypot(p[0] - x, p[1] - y) > k);

  // chấm nhỏ gom theo cỡ, mỗi chấm là một nét dài bằng không đầu tròn cho nhẹ tệp
  const co = [1.7, 2.4, 3.2, 4.2];
  const nhom = co.map(() => []);
  let dem = 0;
  while (dem < TONG - sao.length) {
    let p;
    if (r() < 0.74) {
      // hai nhánh xoáy quanh tâm
      const t = r() ** 0.72;
      const g = t * 400 + (r() < 0.5 ? 0 : 180) + (r() + r() + r() - 1.5) * (30 + 26 * t);
      p = cuc([0, 0], 58 + t * 470, g);
      p = [TAM[0] + p[0], TAM[1] + p[1] * 0.56];
    } else p = [r() * RONG, r() * 600];
    if (!trong(p)) continue;
    const k = r();
    nhom[k < 0.5 ? 0 : k < 0.82 ? 1 : k < 0.96 ? 2 : 3].push(p);
    dem++;
  }
  nhom.forEach((v, i) => b.duong(v.map((p) => `M${P(...p)}h0`).join(""), { w: co[i], mo: i === 0 ? 0.7 : undefined }));

  // ba mươi đạo
  for (const c of CHOM) b.duong(c.noi.map(([i, j]) => `M${P(...c.sao[i])}L${P(...c.sao[j])}`).join(""), { w: 1.3, mo: 0.6 });
  for (const p of sao) { b.trang(tron(...p, 9)); haoQuang(b, p, 6.5, 11.5, 8, { w: 1.7 }); b.muc(tron(...p, 5)); }

  // đồi, tùng và người ngồi ngước lên
  b.trang(daGiac(DOI));
  nui(b, [[-20, 640], [60, 590], [110, 604], [170, 572], [230, 606], [280, 640]], 640, { seed: 6, thuan: 4, lw: 1.5, w: 1.6 });
  nui(b, [[720, 640], [776, 598], [820, 610], [884, 568], [944, 604], [1020, 584], [1040, 640]], 640, { seed: 16, thuan: 4, lw: 1.5, w: 1.6 });
  nui(b, [[290, 640], [352, 572], [420, 532], [500, 512], [580, 530], [650, 574], [712, 640]], 640, { seed: 11, thuan: 0, lw: 2 });
  b.muc([[[430, 556], [450, 590], [440, 626]], [[566, 552], [556, 586], [574, 620]], [[384, 588], [398, 608], [392, 634]], [[622, 588], [612, 610], [626, 632]], [[498, 552], [506, 586], [496, 618]]].map((p, i) => net(p, { w: 2, seed: i })));
  tung(b, 604, 528, 0.42);
  haoQuang(b, [500, 474], 36, 52, 24, { w: 1.7, tu: 178, den: 362 });
  b.nhom("translate(500 516) scale(.27) translate(-200 -386)", () => veNguoi(b, { ...ngoi(), ...tayAn() }, { mat: "mo" }));

  const tong = dem + sao.length;
  if (tong !== TONG) throw new Error(`Tranh ba ngàn đạo có ${tong} chấm`);
  return { svg: b.xuat({}), diem: CHOM.map(({ so: [x, y] }) => [+((x / RONG) * 100).toFixed(2), +((y / CAO) * 100).toFixed(2)]), b };
}
