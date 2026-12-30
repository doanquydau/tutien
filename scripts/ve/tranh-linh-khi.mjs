// Tranh linh khí và linh thạch. Linh khí luôn vẽ bằng hạt bụi sáng trôi theo dòng, trọc khí bằng khói mực đậm.
import { may, dat, net, khep, daGiac, tron, noi, cong_mem, hatNgauNhien, donVi, tru, phap, cong, nhan } from "./muc.mjs";
import { veNguoi } from "./nguoi.mjs";
import { haoQuang, nui, tung, nuoc, lua, kiem, cuc } from "./canh.mjs";
import { ngoi, tayGoi, tayAn, ngoiNgang } from "./tranh-cong-phap.mjs";

/** Rải hạt dọc một dòng cong. toa là bề rộng dòng ở đầu và cuối. */
export function dongHat(b, pts, so, [toa0, toa1], seed, { r0 = 1.1, r1 = 2.8 } = {}) {
  const c = cong_mem(pts, 14);
  const r = hatNgauNhien(seed);
  const v = [];
  for (let i = 0; i < so; i++) {
    const t = (i + r()) / so;
    const k = Math.min(c.length - 2, Math.floor(t * (c.length - 1)));
    const q = phap(donVi(tru(c[k + 1], c[k])));
    const lech = (r() + r() - 1) * (toa0 + (toa1 - toa0) * t);
    const p = cong(noi(c[k], c[k + 1], r()), nhan(q, lech));
    v.push(tron(...p, r0 + (r1 - r0) * r() ** 2));
  }
  b.muc(v);
}
/** Vài nét mảnh cho thấy hướng trôi. */
const luong = (b, pts, lech = [0], w = 1.8) => b.muc(lech.map((d) => net(pts.map(([x, y], i) => [x + d * 0.4 * (1 - i / pts.length), y + d * (1 - (i / pts.length) * 0.8)]), { w, dau: 0.2, cuoi: 0.4, buoc: 10 })));

/** Một tinh thể sáu cạnh, gốc ở (x, y), nghiêng g độ. */
export function tinhThe(b, x, y, dai, rong, g = 0, { lw = 1.8 } = {}) {
  b.nhom(`translate(${x} ${y}) rotate(${g})`, () => {
    const w = rong / 2; const v = dai - rong * 0.75;
    b.lop([daGiac([[-w, 4], [-w, -v], [-w * 0.15, -dai], [w, -v * 0.93], [w, 4]])], { lw });
    b.muc(daGiac([[w * 0.36, 4], [w * 0.36, -v * 0.88], [-w * 0.15, -dai], [w, -v * 0.93], [w, 4]]));
    b.trang([daGiac([[w * 0.5, 4], [w * 0.5, -v * 0.86], [w * 0.62, -v * 0.88], [w * 0.62, 4]]), daGiac([[w * 0.74, 4], [w * 0.74, -v * 0.88], [w * 0.8, -v * 0.88], [w * 0.8, 4]])]);
    b.duong(`M${-w},${-v}L${w * 0.36},${-v * 0.88}L${w},${-v * 0.93}M${w * 0.36},4V${-v * 0.88}L${-w * 0.15},${-dai}`, { w: 1.5 });
    b.duong(`M${-w * 0.62},${-v * 0.3}V${-v * 0.8}M${-w * 0.3},${-v * 0.62}V${-v * 0.86}`, { w: 1.2 });
  });
}
const bung = [200, 302];
const veBung = (g, r = 13, xa = 30) => { haoQuang(g, bung, r + 3, xa, 20, { w: 2.2 }); g.lop([tron(...bung, r)], { lw: 1.8 }); g.muc(tron(...bung, r * 0.42)); };
const xoay = (tam, r, vongSo, tu = 0, dao = 1) => Array.from({ length: 34 }, (_, i) => cuc(tam, r * (1 - i / 37), tu + dao * (i / 33) * 360 * vongSo));

export const TRANH_LINH_KHI = {
  "linh-khi": (b) => {
    nui(b, [[0, 260], [40, 196], [84, 236], [140, 128], [188, 214], [232, 168], [286, 232], [338, 104], [400, 214]], 330, { seed: 12, thuan: 7, lw: 1.8, w: 1.9 });
    may(b, 236, 92, 0.72); may(b, 60, 128, 0.6, -1);
    b.trang(daGiac([[0, 318], [400, 318], [400, 440], [0, 440]]));
    b.muc([net([[0, 318], [140, 316], [260, 319], [400, 317]], { w: 2.2, dau: 1, cuoi: 1 })]);
    nuoc(b, 62, 344, 130, 3); nuoc(b, 352, 350, 100, 2); nuoc(b, 60, 408, 90, 1); nuoc(b, 350, 404, 80, 1);
    tung(b, 404, 226, 0.9, -1);
    const dong = [
      [[10, 78], [76, 52], [128, 104], [142, 172], [166, 220], [194, 244]],
      [[340, 98], [318, 150], [276, 168], [252, 204], [230, 230], [206, 246]],
      [[6, 300], [54, 250], [104, 262], [140, 292], [176, 292], [198, 304]],
      [[396, 318], [352, 262], [300, 262], [262, 292], [226, 292], [202, 304]],
    ];
    dong.forEach((p, i) => { luong(b, p, [-12, 9], 1.5); dongHat(b, p, i < 2 ? 190 : 120, [34, 6], 30 + i, { r0: 0.9, r1: 3 }); });
    b.lop([khep([[112, 440], [116, 408], [152, 392], [246, 390], [286, 408], [290, 440]], 0.7)], { lw: 1.9, bong: 7 });
    b.nhom("translate(200 420) scale(.72) translate(-200 -386)", () => veNguoi(b, { ...ngoi(), ngoi: "khongDem", ...tayAn(), giua: (g) => veBung(g, 12, 34) }));
  },

  // ---------- Thổ nạp ----------
  "tho-nap-1": (b) => {
    dat(b, { rong: 176 });
    const r = hatNgauNhien(9); const v = [];
    for (let i = 0; i < 420; i++) { const p = cuc([200, 230], 96 + Math.sqrt(r()) * 120, r() * 360); if (p[0] > 14 && p[0] < 386 && p[1] > 16 && p[1] < 396) v.push(tron(...p, 1 + 2.1 * r() ** 2)); }
    b.muc(v);
    veNguoi(b, { ...ngoi(), ...tayGoi() });
  },
  "tho-nap-2": (b) => {
    dat(b, { x: 190, rong: 176 });
    const vao = [[392, 92], [340, 128], [300, 120], [256, 172], [208, 199]];
    luong(b, vao, [-26, -10, 8, 26], 2); dongHat(b, vao, 170, [58, 5], 4, { r1: 3.2 });
    veNguoi(b, ngoiNgang, {});
    const xuong = [[190, 234], [197, 250], [199, 272], [192, 296]];
    b.them(`<path d="M${cong_mem(xuong, 8).map((p) => p.map((q) => q.toFixed(1)).join(",")).join("L")}" fill="none" stroke="${b.mau.nen}" stroke-width="13" stroke-linecap="round"/>`);
    b.ten(xuong, { w: 5 }); b.lop([tron(184, 318, 12)], { lw: 1.9 }); b.muc(tron(184, 318, 4.6));
  },
  "tho-nap-3": (b) => {
    dat(b, { rong: 176 });
    veNguoi(b, { ...ngoi(), ...tayGoi(), khongDai: true, tren: (g) => {
      const c = [200, 280]; haoQuang(g, c, 48, 64, 32, { w: 2 }); g.lop([tron(...c, 43)], { lw: 2.4 });
      for (const tu of [0, 120, 240]) g.muc(net(xoay(c, 37, 1.25, tu), { w: 3.8, dau: 0.3, cuoi: 0.7, buoc: 2 }));
      const r = hatNgauNhien(6); const v = []; for (let i = 0; i < 46; i++) v.push(tron(...cuc(c, 9 + r() * 28, r() * 360), 0.9 + r() * 1.3)); g.muc(v);
      g.lop([tron(...c, 8)], { lw: 1.8 }); g.muc(tron(...c, 3.4));
      for (const [x, y, d] of [[178, 332, 5], [200, 338, 6.4], [222, 331, 4.6], [188, 350, 3.6], [213, 353, 4]]) g.muc(khep([[x - d, y], [x - d * 0.3, y - d], [x + d, y - d * 0.4], [x + d * 0.7, y + d * 0.8], [x - d * 0.5, y + d * 0.8]], 0.5));
    } });
  },
  "tho-nap-4": (b) => {
    dat(b, { x: 190, rong: 176 });
    veNguoi(b, ngoiNgang, {});
    const ra = [[210, 209], [252, 214], [288, 238], [334, 236], [388, 268]];
    b.muc([net(ra, { w: 9, dau: 0.12, cuoi: 0.25, buoc: 10 }), net([[212, 212], [250, 224], [282, 256], [330, 262], [372, 302]], { w: 7, dau: 0.12, cuoi: 0.15, buoc: 10 }), net([[214, 206], [262, 200], [300, 212], [346, 200], [390, 214]], { w: 5.4, dau: 0.12, cuoi: 0.15, buoc: 10 })]);
    for (const [x, y, r, d] of [[290, 236, 15, 1], [346, 238, 19, -1], [318, 270, 13, 1], [336, 204, 12, 1]]) b.muc(net(xoay([x, y], r, 1.6, 200, d), { w: 4, dau: 0.6, cuoi: 0.4, buoc: 2 }));
    const r = hatNgauNhien(3); const v = []; for (let i = 0; i < 60; i++) { const t = r(); v.push(tron(226 + t * 160, 212 + t * 50 + (r() - 0.5) * (18 + t * 90), 0.9 + r() * 1.7)); } b.muc(v);
  },

  // ---------- Linh thạch thành hình ----------
  "thanh-da-1": (b) => { khe(b, 0); },
  "thanh-da-2": (b) => { khe(b, 1); },
  "thanh-da-3": (b) => { khe(b, 2); },
};

/** Mặt cắt khe đá: 0 khí chảy qua, 1 khí nghẽn và đọng giọt, 2 giọt đông thành tinh thể. */
function khe(b, k) {
  const tren = [[0, 150], [60, 132], [120, 158], [190, 128], [262, 146], [330, 122], [400, 140]];
  const duoi = [[0, 300], [70, 316], [140, 290], [210, 318], [280, 300], [340, 322], [400, 304]];
  const da = (pts, day, seed) => {
    const c = cong_mem(pts, 6);
    b.muc(daGiac([[0, day], ...c, [400, day]]));
    const r = hatNgauNhien(seed); const v = [];
    for (let i = 0; i < 34; i++) { const x = r() * 390; const y0 = day ? 336 + r() * 92 : 8 + r() * 100; v.push(net([[x, y0], [x + 14 + r() * 20, y0 + (r() - 0.5) * 12], [x + 26 + r() * 30, y0 + 6 + r() * 12]], { w: 2, seed: i })); if (r() > 0.5) v.push(net([[x + 14, y0 + 2], [x + 10 + r() * 12, y0 + 14 + r() * 10]], { w: 1.7, seed: i })); }
    b.trang(v);
  };
  da(tren, 0, 3); da(duoi, 440, 8);
  const giua = [[-10, 226], [80, 220], [170, 232], [260, 222], [410, 230]];
  if (k === 0) { luong(b, giua, [-44, -22, 0, 22, 44], 2.2); dongHat(b, giua, 230, [66, 62], 7); b.ten([[268, 224], [300, 222], [340, 226]], { w: 4 }); }
  else {
    // vách đá chặn ngang bên phải
    b.muc(khep([[292, 120], [324, 176], [300, 214], [330, 256], [304, 316], [420, 340], [420, 108]], 0.6));
    b.trang([net([[336, 170], [352, 196], [342, 226]], { w: 2.2 }), net([[372, 160], [380, 206], [364, 262]], { w: 2.2 }), net([[330, 280], [356, 270], [384, 288]], { w: 2 })]);
    if (k === 1) {
      const p = [[-10, 226], [80, 222], [160, 230], [230, 222], [290, 224]]; luong(b, p, [-40, -14, 14, 40], 2); dongHat(b, p, 130, [62, 60], 7); dongHat(b, [[190, 224], [240, 224], [296, 222]], 260, [70, 74], 21, { r1: 3.4 });
      for (const [x, y, r] of [[262, 176, 7], [282, 204, 9], [270, 236, 8], [288, 262, 10], [246, 262, 6], [236, 206, 6], [272, 286, 6]]) { b.lop([khep([[x, y - r * 1.7], [x + r, y], [x, y + r], [x - r, y]], 0.9)], { lw: 1.7 }); b.muc(net([[x - r * 0.4, y + r * 0.1], [x - r * 0.1, y + r * 0.6], [x + r * 0.4, y + r * 0.4]], { w: 1.6 })); }
    } else {
      dongHat(b, [[-10, 226], [80, 224], [150, 230], [196, 226]], 60, [60, 54], 7);
      haoQuang(b, [252, 224], 74, 112, 40, { w: 2.2, tu: 100, den: 262 });
      for (const [x, y, d, w, g] of [[318, 158, 58, 20, -112], [316, 298, 62, 22, -66], [314, 196, 92, 28, -98], [318, 268, 86, 27, -80], [316, 232, 118, 36, -90]]) tinhThe(b, x, y, d, w, g);
    }
  }
}

/** Viên linh thạch theo phẩm: càng cao càng trong, càng đủ mặt, càng sáng. */
function vienDa(b, pham) {
  const c = [120, 124];
  if (pham >= 3) haoQuang(b, c, pham === 4 ? 88 : 84, pham === 4 ? 114 : 100, pham === 4 ? 44 : 26, { w: 2.4 });
  if (pham === 1) {
    b.lop([khep([[74, 150], [78, 108], [104, 84], [144, 88], [168, 118], [162, 156], [128, 172], [92, 168]], 0.35)], { lw: 2.4, bong: 14 });
    b.muc([net([[104, 86], [116, 112], [98, 136], [108, 168]], { w: 2.4 }), net([[116, 112], [140, 120], [166, 116]], { w: 2 }), net([[140, 120], [146, 146], [130, 170]], { w: 1.8 })]);
    const r = hatNgauNhien(5); b.muc(Array.from({ length: 34 }, () => tron(...cuc([120, 128], r() * 36, r() * 360), 1 + r() * 1.7)));
    return;
  }
  const h = pham === 2 ? 1.12 : pham === 3 ? 1.24 : 1.3; const q = (x, y) => [c[0] + x * h, c[1] + y * h];
  b.lop([daGiac([q(-30, -34), q(0, -62), q(30, -34), q(30, 34), q(0, 62), q(-30, 34)])], { lw: 2.5, bong: pham === 2 ? 9 : 0 });
  if (pham >= 3) { b.muc(daGiac([q(12, -29), q(30, -34), q(30, 34), q(12, 29)])); b.trang([daGiac([q(16, -26), q(18.5, -26.6), q(18.5, 27), q(16, 26)]), daGiac([q(23, -28), q(24.6, -28.6), q(24.6, 29), q(23, 28)])]); }
  const L = (...p) => p.map((s) => `M${s.map((v) => v.map((n) => n.toFixed(1)).join(",")).join("L")}`).join("");
  b.duong(L([q(-30, -34), q(-12, -29), q(12, -29), q(30, -34)], [q(-30, 34), q(-12, 29), q(12, 29), q(30, 34)], [q(-12, -29), q(-12, 29)], [q(12, -29), q(12, 29)], [q(-12, -29), q(0, -62), q(12, -29)], [q(-12, 29), q(0, 62), q(12, 29)]), { w: 1.9 });
  if (pham === 2) b.muc([net([q(-26, 10), q(-14, 2), q(-4, 12), q(8, 4), q(24, 12)], { w: 3 }), net([q(-24, 22), q(-10, 16), q(4, 24), q(20, 18)], { w: 2.4 }), net([q(-22, -8), q(-10, -14), q(4, -6)], { w: 2 })]);
  if (pham >= 3) b.duong(L([q(-24, -22), q(-24, 6)], [q(-19, -24), q(-19, -10)], [q(-5, -20), q(-5, 0)]), { w: 1.8 });
  if (pham === 4) { dongHat(b, [[24, 214], [70, 170], [40, 110], [84, 56], [60, 14]], 46, [16, 10], 3); dongHat(b, [[216, 220], [172, 176], [206, 116], [160, 60], [186, 12]], 46, [16, 10], 8); b.muc([net(xoay(q(0, 0), 11, 1.6, 20), { w: 2.8, buoc: 2 })]); }
}

/** Tán lá: vòng các cung phồng ra ngoài. */
function tan(x, y, r, so = 9) {
  const p = Array.from({ length: so }, (_, i) => cuc([x, y], r, (i * 360) / so - 90));
  const k = (r * Math.sin(Math.PI / so) * 1.12).toFixed(1);
  return `M${p[0].map((v) => v.toFixed(1)).join(",")}${[...p.slice(1), p[0]].map((q) => `A${k},${k} 0 0 1 ${q.map((v) => v.toFixed(1)).join(",")}`).join("")}Z`;
}

/** Vùng nhìn hẹp lại cho tranh nhiều khoảng trống. */
export const KHUNG_LINH_KHI = { "tho-nap-2": "24 24 376 414", "tho-nap-3": "36 84 328 361", "tho-nap-4": "50 76 344 378" };

const than = (b, x, y, r, seed) => {
  const s = hatNgauNhien(seed); const p = Array.from({ length: 8 }, (_, i) => cuc([x, y], r * (0.82 + s() * 0.26), i * 45 + s() * 16));
  b.muc(daGiac(p)); const m = [x - r * 0.12, y - r * 0.16];
  b.trang(p.slice(4, 8).map((q, i) => net([noi(m, q, 0.1), noi(m, q, 0.86)], { w: 1.8 + (i % 2) * 0.6, dau: 0.7, cuoi: 0.5 })));
  b.trang(daGiac([noi(m, p[5], 0.34), noi(m, p[5], 0.72), noi(m, p[6], 0.72), noi(m, p[6], 0.4)]));
};

export const TRANH_LINH_VAT = {
  "ha-pham": (b) => vienDa(b, 1),
  "trung-pham": (b) => vienDa(b, 2),
  "thuong-pham": (b) => vienDa(b, 3),
  "cuc-pham": (b) => vienDa(b, 4),

  moc: (b) => {
    b.muc([net([[120, 214], [116, 160], [122, 112]], { w: 17, dau: 1, cuoi: 0.5 }), net([[119, 156], [96, 132], [78, 122]], { w: 8, dau: 0.8 }), net([[120, 142], [146, 122], [166, 112]], { w: 8, dau: 0.8 }), net([[116, 206], [90, 216], [66, 214]], { w: 7, dau: 1 }), net([[122, 206], [150, 216], [176, 212]], { w: 7, dau: 1 })]);
    for (const [x, y, r] of [[72, 104, 33], [170, 96, 34], [96, 66, 36], [146, 58, 36], [120, 92, 34]]) { b.lop([tan(x, y, r)], { lw: 2, bong: 7 }); b.muc([-1, 0, 1].map((d) => net([[x - 12 + d * 9, y - 4 + d * 5], [x - 6 + d * 9, y - 10 + d * 5], [x + d * 9, y - 4 + d * 5]], { w: 2 }))); }
  },
  hoa: (b) => { lua(b, 120, 214, 2.9, 1.15); b.muc([tron(58, 78, 3), tron(182, 66, 3.4), tron(164, 32, 2.4), tron(72, 40, 2.2)]); },
  tho: (b) => {
    nui(b, [[14, 196], [54, 132], [84, 166], [124, 56], [164, 150], [190, 116], [226, 196]], 198, { seed: 7, thuan: 7, lw: 2.2, w: 2.4 });
    b.muc([net([[10, 202], [120, 199], [230, 203]], { w: 4.4, dau: 0.7, cuoi: 0.6 }), net([[30, 214], [110, 211], [180, 215]], { w: 3 }), net([[90, 225], [150, 223], [212, 226]], { w: 2.4 })]);
  },
  kim: (b) => {
    haoQuang(b, [120, 120], 84, 102, 30, { w: 2.2 });
    kiem(b, [70, 176], [186, 50], { k: 1.02 }); kiem(b, [170, 176], [54, 50], { k: 1.02 });
  },
  thuy: (b) => {
    b.lop([khep([[120, 26], [150, 78], [158, 112], [120, 140], [82, 112], [90, 78]], 0.8)], { lw: 2.4, bong: 9 }); b.muc(net([[98, 104], [104, 120], [120, 127]], { w: 3.4 }));
    for (const [y, w] of [[162, 5], [184, 4.2], [206, 3.4]]) b.muc([0, 1, 2, 3].map((i) => net([[14 + i * 54, y + 8], [32 + i * 54, y - 7], [50 + i * 54, y + 3], [66 + i * 54, y + 8]], { w, dau: 0.5, cuoi: 0.4 })));
  },

  "than-da": (b) => { than(b, 84, 162, 47, 3); than(b, 164, 164, 43, 8); than(b, 122, 98, 46, 14); b.muc(net([[24, 210], [120, 207], [218, 211]], { w: 3, dau: 0.6, cuoi: 0.5 })); },
  pin: (b) => {
    const cuc_ = (x, y, g) => b.nhom(`translate(${x} ${y}) rotate(${g})`, () => {
      b.lop([khep([[-9, -76], [9, -76], [9, -64], [-9, -64]], 0.3)], { lw: 2 }); b.lop([khep([[-27, -66], [0, -69], [27, -66], [27, 70], [0, 76], [-27, 70]], 0.25)], { lw: 2.4, bong: 10 });
      b.muc([khep([[-27, -66], [0, -69], [27, -66], [27, -30], [0, -26], [-27, -30]], 0.25)]); b.trang([daGiac([[-9, -49], [9, -49], [9, -45], [-9, -45]]), daGiac([[-2, -56], [2, -56], [2, -38], [-2, -38]])]); b.muc(daGiac([[-8, 48], [8, 48], [8, 52.4], [-8, 52.4]]));
    });
    cuc_(80, 128, -8); cuc_(158, 124, 9);
  },
  vang: (b) => {
    const thoi = (x, y, k = 1) => b.nhom(`translate(${x} ${y}) scale(${k})`, () => {
      b.lop([khep([[-54, -14], [-34, 24], [34, 24], [54, -14], [30, -4], [-30, -4]], 0.5)], { lw: 2.3, bong: 8 }); b.lop([khep([[-30, -4], [-20, -22], [0, -29], [20, -22], [30, -4], [0, 3]], 0.8)], { lw: 2, bong: 4 }); b.muc([net([[-32, 10], [0, 16], [32, 10]], { w: 2 }), net([[-12, -14], [-4, -20], [6, -20]], { w: 2 })]);
    });
    haoQuang(b, [120, 88], 62, 90, 24, { w: 2.4, tu: 180, den: 360 }); thoi(120, 98, 0.98); thoi(66, 164, 1); thoi(174, 164, 1); b.muc(net([[14, 196], [120, 193], [226, 197]], { w: 3, dau: 0.6, cuoi: 0.5 }));
  },
  "thach-anh": (b) => {
    for (const [x, y, d, w, g] of [[92, 188, 82, 26, -38], [150, 188, 86, 27, 36], [104, 192, 124, 32, -17], [140, 192, 116, 32, 17], [121, 196, 164, 42, 0]]) tinhThe(b, x, y, d, w, g, { lw: 2 });
    b.lop([khep([[42, 206], [56, 182], [92, 172], [122, 180], [154, 172], [190, 184], [200, 206], [120, 216]], 0.6)], { lw: 2.2, bong: 8 }); b.muc([net([[70, 190], [84, 200], [76, 208]], { w: 2 }), net([[150, 184], [162, 196], [156, 206]], { w: 2 })]);
  },
};
