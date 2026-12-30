// Tầm vươn của thần thức: mặt cắt mặt đất, người ngồi giữa, mỗi cảnh giới là một vòm rộng hơn.
// Cảnh vật nằm trên đất đúng khoảng cách của vòm: sân nhà, làng, núi, sông, biển.
import { BangVe, MAU, net, khep, daGiac, tron, may, hatNgauNhien } from "./muc.mjs";
import { veNguoi } from "./nguoi.mjs";
import { haoQuang, nui, nuoc, trang, tung, cuc } from "./canh.mjs";
import { lau } from "./ban-do.mjs";

const RONG = 1000;
const CAO = 640;
const DAT = 556;
const VOM = [70, 124, 180, 240, 302, 364, 426, 488];
const GOC = [-152, -114, -90, -72, -59, -48, -39, -32];

export function nha(b, x, k = 1, dat = DAT) {
  const q = (px, py) => [x + px * k, dat + py * k];
  b.lop([daGiac([q(-14, 0), q(-14, -15), q(14, -15), q(14, 0)])], { lw: 1.3 });
  b.lop([khep([q(-22, -13), q(-12, -22), q(-8, -29), q(8, -29), q(12, -22), q(22, -13)], 0.5)], { lw: 1.3, bong: 3 });
  b.muc([daGiac([q(-4, 0), q(-4, -10), q(4, -10), q(4, 0)]), net([q(-12, -28), q(0, -30.5), q(12, -28)], { w: 2.6 * k })]);
}
export function cay(b, x, k = 1, dat = DAT) {
  b.muc(net([[x, dat], [x + 1, dat - 14 * k], [x - 1, dat - 24 * k]], { w: 3 * k, dau: 1 }));
  b.lop([khep([[x - 11 * k, dat - 20 * k], [x - 12 * k, dat - 32 * k], [x, dat - 44 * k], [x + 12 * k, dat - 32 * k], [x + 11 * k, dat - 20 * k]], 0.9)], { lw: 1.2, bong: 4 });
}
export function thanh(b, x, rong, dat = DAT) {
  // tường thành có lầu cổng
  const v = [[x - rong / 2, dat], [x - rong / 2, dat - 22]];
  for (let i = 0; i < 6; i++) { const a = x - rong / 2 + (rong / 6) * i; v.push([a, dat - 27], [a + rong / 12, dat - 27], [a + rong / 12, dat - 22], [a + rong / 6, dat - 22]); }
  v.push([x + rong / 2, dat]);
  b.lop([daGiac(v)], { lw: 1.3, bong: 3 });
  b.muc(khep([[x - 6, dat], [x - 6, dat - 10], [x, dat - 16], [x + 6, dat - 10], [x + 6, dat]], 0.5));
  lau(b, x, dat - 24, 0.62);
}

export function veTamVuon() {
  const b = new BangVe(RONG, CAO, MAU.bia);
  const c = [RONG / 2, DAT];
  const r = hatNgauNhien(41);

  // càng ra ngoài càng nhiều sao
  const sao = [];
  for (let i = 0; i < 330; i++) {
    const rr = 200 + Math.sqrt(r()) * 420;
    const p = cuc(c, rr, -180 + r() * 180);
    if (p[0] < 6 || p[0] > RONG - 6 || p[1] < 6 || p[1] > DAT - 120) continue;
    sao.push(tron(...p, 0.7 + r() * 1.5));
  }
  b.muc(sao);

  const vom = (tu, den, o) => VOM.forEach((R, i) => {
    const p = Array.from({ length: 61 }, (_, k) => cuc(c, R, tu + ((den - tu) * k) / 60));
    b.duong(`M${p.map((q) => q.map((v) => v.toFixed(1)).join(",")).join("L")}`, { w: 2.6 - i * 0.12, ...o });
  });
  vom(-180, 0);
  vom(0, 180, { w: 1.3, cham: "1 7" });

  // đất và cảnh vật, từ xa về gần
  trang(b, 958, 246, 24); may(b, 44, 330, 0.62); may(b, 956, 330, 0.5, -1); may(b, 96, 236, 0.5);
  nui(b, [[4, DAT], [30, 478], [52, 520], [78, 452], [104, 520], [122, 486], [146, DAT]], DAT, { seed: 5, thuan: 5, lw: 1.4, w: 1.6 });
  nui(b, [[196, DAT], [222, 470], [240, 512], [262, 486], [284, DAT]], DAT, { seed: 14, thuan: 5, lw: 1.4, w: 1.6 });
  nui(b, [[798, DAT], [822, 498], [838, 524], [862, 440], [884, 514], [900, 490], [918, DAT]], DAT, { seed: 23, thuan: 5, lw: 1.4, w: 1.6 });
  nui(b, [[272, DAT], [298, 514], [322, DAT]], DAT, { seed: 3, thuan: 3, lw: 1.3, w: 1.4 }); lau(b, 298, 518, 0.6);
  nui(b, [[676, DAT], [702, 506], [728, DAT]], DAT, { seed: 9, thuan: 3, lw: 1.3, w: 1.4 }); tung(b, 692, 503, 0.26);
  thanh(b, 770, 54);
  nha(b, 340, 0.8); nha(b, 366, 0.72); cay(b, 324, 0.72); nha(b, 636, 0.72); nha(b, 662, 0.82); cay(b, 684, 0.6);
  nha(b, 402, 0.98); cay(b, 592, 1.05); cay(b, 608, 0.75);
  b.trang(daGiac([[0, DAT], [RONG, DAT], [RONG, DAT + 3], [0, DAT + 3]]));
  b.muc([net([[0, DAT + 1], [260, DAT], [620, DAT + 1], [1000, DAT]], { w: 3.4, dau: 1, cuoi: 1 })]);
  nuoc(b, 172, DAT + 12, 54, 2); nuoc(b, 960, DAT + 12, 80, 2); nuoc(b, 36, DAT + 12, 60, 2);
  b.muc([net([[250, DAT + 14], [300, DAT + 16], [360, DAT + 14]], { w: 1.6 }), net([[600, DAT + 15], [680, DAT + 17], [760, DAT + 14]], { w: 1.6 }), net([[400, DAT + 26], [500, DAT + 28], [610, DAT + 25]], { w: 1.4 })]);

  haoQuang(b, [500, 520], 40, 58, 26, { w: 1.8, tu: 176, den: 364 });
  b.nhom(`translate(500 ${DAT + 2}) scale(.27) translate(-200 -386)`, () => veNguoi(b, { hong: [200, 326], ngoi: true, trai: { co: [140, 322], be: 1, kieu: "mo", goc: 118 }, phai: { co: [260, 322], be: -1, kieu: "mo", goc: 62, lat: 1 } }));

  const diem = VOM.map((R, i) => cuc(c, R, GOC[i])).map(([x, y]) => [+((x / RONG) * 100).toFixed(2), +((y / CAO) * 100).toFixed(2)]);
  return { svg: b.xuat({}), diem, b };
}
