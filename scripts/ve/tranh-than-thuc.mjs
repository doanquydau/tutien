// Tranh thần thức: bốn bộ công pháp luyện thần và các thuật dùng thần thức. Bảng 400 x 440.
import { may, dat, net, khep, daGiac, tron, hatNgauNhien } from "./muc.mjs";
import { veNguoi } from "./nguoi.mjs";
import { haoQuang, vong, kiem, nui, trang, tung, da, nuoc, lua, cuc } from "./canh.mjs";
import { T, PH, dungThang, ngangThang, ngoi, tayGoi, tayAn, ngoiNgang } from "./tranh-cong-phap.mjs";
import { bua, de } from "./tranh-bach-nghe.mjs";
import { TRANH_VAT_PHAM } from "./tranh-vat-pham.mjs";
import { lau } from "./ban-do.mjs";

/** Đặt cả một nhân vật vào chỗ khác: chan là điểm chân đất mới, k là cỡ, dao = -1 thì soi gương. */
const nguoiO = (b, [x, y], k, tt, tuy, dao = 1) => b.nhom(`translate(${x} ${y}) scale(${k * dao} ${k}) translate(-200 -404)`, () => veNguoi(b, tt, tuy));
const vatO = (b, ten, [x, y], k) => b.nhom(`translate(${x - 120 * k} ${y - 120 * k}) scale(${k})`, () => TRANH_VAT_PHAM[ten](b));
const ngoiBen = (x, them) => ({ ...ngoiNgang, hong: [x, 326], trai: T([x + 48, 318], { be: 1 }), phai: PH([x + 44, 316], { be: 1 }), ...them });
const soi = (b, d, w = 1.8) => b.them(`<path d="${d}" fill="none" stroke="${b.mau.nen}" stroke-width="${w + 5}" stroke-linecap="round"/>`).duong(d, { w, cham: "1 6" });
const cung = (b, tam, r, tu, den, o = {}) => {
  const p = Array.from({ length: 19 }, (_, i) => cuc(tam, r, tu + ((den - tu) * i) / 18));
  b.duong(`M${p.map((q) => q.map((v) => v.toFixed(1)).join(",")).join("L")}`, { w: 2, ...o });
};

/** Đèn nến trên chân cao, (x, y) là đầu bấc. */
function denNen(b, x, y, { sang = true, day = 404 } = {}) {
  b.lop([daGiac([[x - 2.6, y + 40], [x + 2.6, y + 40], [x + 3.4, day - 12], [x - 3.4, day - 12]])], { lw: 1.5 });
  b.lop([khep([[x - 26, day], [x - 14, day - 13], [x + 14, day - 13], [x + 26, day], [x, day + 4]], 0.5)], { lw: 1.7, bong: 4 });
  b.muc([khep([[x - 6, y + 92], [x, y + 86], [x + 6, y + 92], [x, y + 98]], 0.6), khep([[x - 5, y + 116], [x, y + 111], [x + 5, y + 116], [x, y + 121]], 0.6)]);
  b.lop([khep([[x - 19, y + 34], [x + 19, y + 34], [x + 10, y + 43], [x - 10, y + 43]], 0.5)], { lw: 1.6, bong: 3 });
  b.lop([daGiac([[x - 6.5, y + 6], [x + 6.5, y + 5], [x + 6.5, y + 34], [x - 6.5, y + 34]])], { lw: 1.6, bong: 3 });
  b.muc(net([[x, y + 6], [x, y - 2]], { w: 2, dau: 1, cuoi: 1 }));
  if (sang) lua(b, x, y + 2, 0.46);
  else b.muc([net([[x, y - 5], [x + 8, y - 22], [x - 5, y - 38], [x + 7, y - 58], [x + 1, y - 76]], { w: 2.8, dau: 0.5 }), net([[x + 3, y - 8], [x + 14, y - 26], [x + 6, y - 44]], { w: 1.8 })]);
}

function amNuoc(b, x, y) {
  b.lop([khep([[x - 22, y], [x - 26, y - 18], [x + 26, y - 18], [x + 22, y]], 0.4)], { lw: 1.8, bong: 5 });
  lua(b, x, y - 3, 0.24);
  b.lop([khep([[x + 22, y - 40], [x + 42, y - 56], [x + 47, y - 52], [x + 28, y - 26]], 0.5)], { lw: 1.6 });
  b.lop([khep([[x - 30, y - 34], [x - 22, y - 54], [x, y - 60], [x + 22, y - 54], [x + 30, y - 34], [x + 20, y - 19], [x - 20, y - 19]], 0.8)], { lw: 2, bong: 6 });
  b.duong(`M${x - 22},${y - 54}C${x - 24},${y - 86} ${x + 24},${y - 86} ${x + 22},${y - 54}`, { w: 3 });
  b.muc([tron(x, y - 63, 4), net([[x + 46, y - 60], [x + 56, y - 76], [x + 46, y - 90], [x + 58, y - 108]], { w: 2.6 }), net([[x + 52, y - 58], [x + 66, y - 74], [x + 60, y - 88]], { w: 2 })]);
}

function chuongGio(b, x, y) {
  b.muc([net([[x, y - 60], [x, y]], { w: 2, dau: 1, cuoi: 1 })]);
  b.lop([khep([[x - 5, y], [x - 16, y + 12], [x - 20, y + 32], [x, y + 36], [x + 20, y + 32], [x + 16, y + 12], [x + 5, y]], 0.6)], { lw: 1.8, bong: 5 });
  b.muc([net([[x, y + 34], [x + 2, y + 52]], { w: 1.6, dau: 1, cuoi: 1 })]);
  b.nhom(`translate(${x + 2} ${y + 52}) rotate(-14)`, () => { b.lop([daGiac([[-7, 0], [7, 0], [7, 40], [-7, 40]])], { lw: 1.4 }); b.muc([net([[0, 7], [0, 32]], { w: 2 }), net([[-4, 14], [4, 14]], { w: 1.6 })]); });
}

/** Một chữ giả gồm vài nét bút, đủ gợi hàng chữ trong ngọc giản. */
function chuGia(b, x, y, k, seed) {
  const r = hatNgauNhien(seed);
  const v = [];
  for (let i = 0; i < 3; i++) { const yy = -5 + i * 5 + r() * 1.5; const a = 4 + r() * 3; v.push(net([[x - a * k, y + yy * k], [x, y + (yy - 0.6) * k], [x + a * k, y + yy * k]], { w: 1.9 * k, dau: 0.7, cuoi: 0.5 })); }
  const cx = (r() - 0.5) * 5;
  v.push(net([[x + cx * k, y - 7 * k], [x + cx * k, y + 7 * k]], { w: 2 * k, dau: 0.8, cuoi: 0.4 }));
  if (r() > 0.4) v.push(net([[x + (cx - 1) * k, y + 1 * k], [x - 6 * k, y + 8 * k]], { w: 1.8 * k }), net([[x + (cx + 1) * k, y + 1 * k], [x + 6 * k, y + 8 * k]], { w: 1.8 * k }));
  b.muc(v);
}

function kim(b, a, c, w = 7) {
  const g = (Math.atan2(c[1] - a[1], c[0] - a[0]) * 180) / Math.PI;
  const L = Math.hypot(c[0] - a[0], c[1] - a[1]);
  b.nhom(`translate(${a[0]} ${a[1]}) rotate(${g.toFixed(1)})`, () => b.muc(daGiac([[0, 0], [L * 0.24, -w / 2], [L, 0], [L * 0.24, w / 2]])));
}

const thuyen = (b, x, y, k = 1) => {
  const q = (px, py) => [x + px * k, y + py * k];
  b.lop([khep([q(-48, -6), q(-30, 3), q(0, 6), q(30, 3), q(50, -10), q(36, 14), q(0, 20), q(-34, 13)], 0.7)], { lw: 1.8, bong: 5 });
  b.muc(net([q(-40, 4), q(0, 12), q(42, 1)], { w: 1.6 }));
};

export const TRANH_LUYEN_THAN = {
  // ---------- Thủ nhất ----------
  "thu-nhat-1": (b) => {
    dat(b, { rong: 170 }); denNen(b, 282, 206);
    veNguoi(b, ngoiBen(128, { phai: PH([233, 226], { be: 1, goc: -8, kieu: "long" }) }), { mat: "mo" });
    b.ten([[196, 166], [172, 166], [152, 166]], { w: 2.8 }); b.ten([[218, 166], [242, 166], [264, 166]], { w: 2.8 });
  },
  "thu-nhat-2": (b) => {
    dat(b, { rong: 170 }); haoQuang(b, [290, 192], 26, 56, 26, { w: 2.4 }); denNen(b, 290, 206);
    veNguoi(b, ngoiBen(116), { mat: "mo" });
    b.duong("M146,186L272,190M146,196L272,194", { w: 2, cham: "1 6" });
  },
  "thu-nhat-3": (b) => {
    dat(b, { rong: 170 }); haoQuang(b, [200, 84], 50, 74, 28, { w: 2.4 });
    b.lop([tron(200, 84, 42)], { lw: 2 }); lua(b, 200, 106, 0.7); b.duong("M200,130V146", { w: 2.4, cham: "1 6" });
    veNguoi(b, { ...ngoi(), ...tayGoi() });
  },
  "thu-nhat-4": (b) => {
    dat(b, { rong: 170 }); denNen(b, 340, 226, { sang: false });
    veNguoi(b, { ...ngoi(), ...tayGoi(), giua: (g) => { haoQuang(g, [200, 302], 13, 28, 18, { w: 2.2 }); g.lop([tron(200, 302, 10)], { lw: 1.7 }); g.muc(tron(200, 302, 4.4)); } });
    b.ten([[132, 158], [108, 196], [100, 246]], { w: 3.4 });
  },

  // ---------- Thính tức ----------
  "thinh-tuc-1": (b) => {
    dat(b, { x: 190, rong: 170 }); veNguoi(b, ngoiNgang);
    for (const [r, w] of [[34, 2.8], [47, 2.2], [60, 1.7]]) cung(b, [178, 196], r, 128, 232, { w });
    b.ten([[210, 204], [262, 200], [268, 138], [206, 108], [142, 120], [108, 164], [112, 186]], { cham: true, w: 3.6 });
  },
  "thinh-tuc-2": (b) => {
    dat(b, { rong: 180 });
    for (const [r, w] of [[74, 2.4], [116, 2], [158, 1.7]]) vong(b, [200, 196], r, { w, cham: "1 7" });
    b.nhom("translate(80 404) scale(-1 1)", () => amNuoc(b, 0, 0)); chuongGio(b, 334, 78);
    b.nhom("translate(200 404) scale(.86) translate(-200 -404)", () => veNguoi(b, { ...ngoi(), ...tayGoi() }));
  },
  "thinh-tuc-3": (b) => {
    trang(b, 82, 74, 22); lau(b, 356, 240, 1.05);
    nui(b, [[0, 330], [44, 262], [92, 308], [138, 270], [200, 330], [262, 264], [316, 296], [356, 236], [400, 306]], 440, { seed: 31, thuan: 6 });
    may(b, 60, 214, 0.7); may(b, 268, 176, 0.62, -1);
    for (const [r, w] of [[66, 2.6], [114, 2.2], [166, 1.9], [222, 1.6]]) { b.them(`<path d="${tron(200, 300, r)}" fill="none" stroke="${b.mau.nen}" stroke-width="5" opacity=".8"/>`); vong(b, [200, 300], r, { w, cham: "1 7" }); }
    b.muc([net([[246, 96], [260, 86], [270, 98], [282, 84], [300, 92]], { w: 3.2 }), net([[300, 126], [310, 119], [317, 127], [326, 117], [338, 122]], { w: 2.4 })]);
    b.lop([khep([[122, 440], [120, 406], [160, 388], [240, 386], [282, 404], [280, 440]], 0.7)], { lw: 1.8, bong: 6 });
    b.nhom("translate(200 412) scale(.56) translate(-200 -386)", () => veNguoi(b, { ...ngoi(), ...tayAn() }));
  },
  "thinh-tuc-4": (b) => {
    dat(b, { rong: 170 });
    veNguoi(b, { ...ngoi(), dauTruoc: false, trai: T([163, 216], { be: -1, goc: -62, kieu: "long" }), phai: PH([237, 216], { be: 1, goc: -118, kieu: "long", lat: 1 }) });
    haoQuang(b, [200, 192], 48, 72, 7, { w: 3, tu: 158, den: 214 }); haoQuang(b, [200, 192], 48, 72, 7, { w: 3, tu: -34, den: 22 });
  },

  // ---------- Phân thần ----------
  "phan-than-quyet-1": (b) => {
    dat(b, { rong: 170 });
    for (const x of [112, 288]) { haoQuang(b, [x, 78], 32, 52, 22, { w: 2.2 }); lua(b, x, 100, 0.68); }
    soi(b, "M200,146C200,128 200,124 188,118C160,106 140,112 116,106M200,146C200,128 200,124 212,118C240,106 260,112 284,106", 2.6);
    veNguoi(b, { ...ngoi(), ...tayGoi() });
  },
  "phan-than-quyet-2": (b) => {
    dat(b, { rong: 170 });
    b.duong(tron(76, 158, 42), { w: 3.6 }); b.ten([[36, 124], [66, 100], [108, 112]], { w: 3 });
    b.duong("M284,118H362V196H284Z", { w: 3.6 }); b.ten([[286, 102], [320, 100], [356, 102]], { w: 3 });
    veNguoi(b, { ...ngoi(), trai: T([122, 214], { be: -1, kieu: "kiem", goc: -140, lat: 1 }), phai: PH([268, 214], { be: 1, kieu: "kiem", goc: -46 }) }, { mat: "mo" });
  },
  "phan-than-quyet-3": (b) => {
    dat(b, { y: 414, rong: 170 });
    const cho = [["ho-lo", 58, 196, 0.36], ["chieu-yeu-kinh", 104, 90, 0.38], ["phi-kiem", 200, 46, 0.4], ["hoa-cau-phu", 298, 90, 0.36], ["tran-hon-chung", 342, 196, 0.36]];
    for (const [, x, y] of cho) soi(b, `M200,164Q${(200 + x) / 2 + (x < 200 ? -14 : x > 200 ? 14 : 0)},${(164 + y) / 2 - 18} ${x},${y}`, 1.8);
    for (const [ten, x, y, k] of cho) { b.trang(tron(x, y, 40 * (k / 0.36))); vatO(b, ten, [x, y], k); }
    veNguoi(b, { ...ngoi(342), ...tayAn(342) });
  },

  // ---------- Đoán thần ----------
  "doan-than-quyet-1": (b) => {
    trang(b, 200, 150, 92); for (const r of [100, 107]) vong(b, [200, 150], r, { w: r === 100 ? 1.4 : 1, cham: "1 6" });
    b.trang(daGiac([[0, 300], [400, 300], [400, 440], [0, 440]]));
    b.muc([net([[0, 300], [120, 298], [400, 301]], { w: 2.4, dau: 1, cuoi: 1 })]);
    nuoc(b, 60, 322, 130, 2); nuoc(b, 344, 322, 120, 2); nuoc(b, 40, 352, 90, 1); nuoc(b, 366, 356, 80, 1);
    b.nhom("translate(200 384) scale(1 .26)", () => { for (const [r, w] of [[116, 3.4], [146, 2.6], [178, 2]]) { b.trang(""); vong(b, [0, 0], r, { w }); } });
    veNguoi(b, { ...ngoi(338), ngoi: "khongDem", ...tayAn(338) });
    b.muc([-34, -12, 14, 38].map((x, i) => net([[200 + x - 26, 396 + (i % 2) * 7], [200 + x, 398 + (i % 2) * 7], [200 + x + 22, 396 + (i % 2) * 7]], { w: 1.8 })));
  },
  "doan-than-quyet-2": (b) => {
    dat(b, { y: 426, rong: 170 });
    de(b, 200, 162); haoQuang(b, [200, 90], 18, 62, 22, { w: 3, tu: 176, den: 364 });
    b.lop([tron(200, 90, 14)], { lw: 2 }); b.muc(tron(200, 90, 6));
    bua(b, [276, 34], 158, 1.12); b.ten([[318, 104], [330, 60], [304, 18]], { w: 3.4 });
    veNguoi(b, { ...ngoi(346), ...tayGoi(346) });
  },
  "doan-than-quyet-3": (b) => {
    dat(b, { rong: 170 });
    b.lop([tron(316, 106, 30)], { lw: 1.8 }); b.trang(tron(329, 98, 29)); cung(b, [329, 98], 29, 84, 232, { w: 2 }); may(b, 80, 120, 0.72);
    veNguoi(b, { ...ngoi(), ...tayAn(), khongDai: true, tren: (g) => {
      haoQuang(g, [200, 268], 40, 56, 28, { w: 1.9 }); g.lop([tron(200, 268, 34)], { lw: 2.3, bong: 8 });
      g.muc([net([[194, 236], [202, 250], [196, 262], [206, 276], [201, 299]], { w: 3.2, dau: 0.8 }), net([[198, 260], [184, 266], [174, 262]], { w: 2.4 }), net([[205, 274], [218, 270], [230, 278]], { w: 2.4 })]);
      g.duong("M186,246L208,252M190,280L212,286M212,262L222,284", { w: 1.8 });
    } });
  },
};

export const TRANH_THAN_THUC = {
  "thuc-hai": (b) => {
    dat(b, { y: 422, rong: 150 });
    const c = [200, 140]; const r = 116;
    b.duong("M190,296L112,224M210,296L288,224", { w: 2, cham: "1 7" });
    haoQuang(b, c, r + 8, r + 24, 72, { w: 2 }); b.lop([tron(...c, r)], { lw: 2.6 });
    b.defs.push(`<clipPath id="bien"><path d="${tron(...c, r - 2)}"/></clipPath>`);
    const cu = b.than; b.than = [];
    trang(b, 250, 84, 19); haoQuang(b, [250, 84], 24, 34, 18, { w: 1.9 }); may(b, 150, 84, 0.62);
    nui(b, [[70, 150], [100, 122], [128, 142], [152, 108], [184, 148], [232, 146], [264, 126], [296, 148], [330, 140]], 170, { seed: 6, thuan: 4, lw: 1.5, w: 1.5 });
    b.trang(daGiac([[70, 154], [330, 154], [330, 270], [70, 270]])); b.muc(net([[78, 154], [200, 153], [322, 155]], { w: 2.2, dau: 1, cuoi: 1 }));
    nuoc(b, 128, 172, 100, 2); nuoc(b, 288, 170, 90, 2); nuoc(b, 200, 226, 200, 3);
    b.nhom("translate(200 198) scale(.3) translate(-200 -372)", () => veNguoi(b, { ...ngoi(), ngoi: "khongDem", ...tayAn(), khongDai: true }));
    thuyen(b, 200, 200, 0.92);
    const trong = b.than.join(""); b.than = cu; b.them(`<g clip-path="url(#bien)">${trong}</g>`);
    b.nhom("translate(200 422) scale(.58) translate(-200 -386)", () => veNguoi(b, { ...ngoi(), ...tayGoi() }));
  },
  "doc-ngoc-gian": (b) => {
    dat(b, { rong: 170 });
    for (let c = 0; c < 4; c++) for (let i = 0; i < 6; i++) chuGia(b, 338 - c * 27, 92 + i * 25 + c * 5, 1.25 - c * 0.1, c * 17 + i + 3);
    b.ten([[246, 156], [224, 150], [206, 158]], { cham: true, w: 3.2 });
    veNguoi(b, ngoiBen(140, { phai: PH([192, 214], { be: 1, goc: -116, kieu: "long" }), tren: (g) => {
      g.nhom("translate(172 150) rotate(8)", () => { g.lop([khep([[-8, -40], [8, -40], [9, -34], [9, 34], [8, 40], [-8, 40], [-9, 34], [-9, -34]], 0.3)], { lw: 1.9, bong: 4 }); g.lop([tron(0, -32, 3)], { lw: 1.2 }); g.muc([-20, -8, 4, 16].map((y) => net([[-3, y], [4, y]], { w: 2, dau: 0.8 }))); });
    } }));
  },
  "ngoai-phong": (b) => {
    b.nhom("translate(200 384) scale(1 .3)", () => { for (const [r, w] of [[62, 6], [112, 5], [160, 4], [196, 3]]) b.duong(tron(0, 0, r), { w, cham: "1 11" }); });
    tung(b, 404, 118, 0.95, -1);
    b.defs.push('<clipPath id="nap"><path d="M0,0H200V336H0Z"/></clipPath>');
    const cu = b.than; b.than = [];
    b.nhom("translate(66 414) scale(.46) translate(-200 -404)", () => veNguoi(b, { ...dungThang(20), dauBen: 1, trai: T([170, 250], { goc: 60 }), phai: PH([236, 226], { goc: 120, lat: 1 }) }, { mat: "mo" }));
    const nap = b.than.join(""); b.than = cu; b.them(`<g clip-path="url(#nap)">${nap}</g>`);
    da(b, 82, 360, 1.12); vong(b, [68, 270], 32, { w: 2.4 }); soi(b, "M100,264C130,232 154,204 182,192", 2);
    b.nhom("translate(336 352) rotate(18)", () => vatO(b, "hoa-cau-phu", [0, 0], 0.24)); vong(b, [336, 352], 36, { w: 2.4 }); soi(b, "M310,328C290,280 250,220 216,194", 2);
    nguoiO(b, [200, 392], 0.72, { ...dungThang(22), trai: T([158, 252], { goc: 96 }), phai: PH([214, 196], { goc: -104, kieu: "kiem", lat: 1 }) });
    haoQuang(b, [200, 176], 34, 50, 16, { w: 2.2, tu: 190, den: 350 });
  },
  "ngu-vat": (b) => {
    dat(b);
    soi(b, "M186,118C150,96 118,104 88,116M214,118C250,96 282,104 312,116M200,72V48", 2);
    vatO(b, "ho-lo", [72, 118], 0.42); vatO(b, "tran-hon-chung", [328, 118], 0.42); kiem(b, [116, 34], [292, 34], { k: 0.86 });
    veNguoi(b, { ...dungThang(24), hong: [200, 250], trai: T([112, 214], { be: 1, goc: -168, lat: 1 }), phai: PH([288, 214], { be: -1, goc: -12 }) }, { mat: "mo" });
    b.muc([net([[56, 178], [70, 184], [86, 178]], { w: 2.4 }), net([[314, 178], [330, 184], [344, 178]], { w: 2.4 })]);
  },
  "truyen-am": (b) => {
    dat(b, { rong: 184 });
    b.nhat = true; nguoiO(b, [168, 392], 0.66, { ...dungThang(20), trai: T([158, 252], { goc: 96 }), phai: PH([242, 252], { goc: 84, lat: 1 }) }); nguoiO(b, [236, 394], 0.7, { ...dungThang(20), trai: T([158, 252], { goc: 96 }), phai: PH([242, 252], { goc: 84, lat: 1 }) }); b.nhat = false;
    const dung = { ...ngangThang, trai: T([210, 246], { be: 1 }), phai: PH([206, 250], { be: 1, goc: 80 }) };
    nguoiO(b, [72, 404], 0.86, dung); nguoiO(b, [328, 404], 0.86, dung, {}, -1);
    b.ten([[92, 134], [140, 76], [212, 58], [280, 78], [314, 122]], { cham: true, w: 3.8 });
    for (const [r, w] of [[24, 2.8], [35, 2.2], [46, 1.7]]) cung(b, [334, 144], r, -58, 48, { w });
  },
  "liem-tuc": (b) => {
    for (const [r, w] of [[120, 3], [178, 2.6], [238, 2.3], [300, 2], [364, 1.7]]) cung(b, [410, 20], r, 92, 178, { w, cham: "9 8" });
    tung(b, -4, 168, 1.05); dat(b, { rong: 184 });
    da(b, 200, 404, 3.3);
    b.nhat = true; b.nhom("translate(206 398) scale(.52) translate(-200 -386)", () => veNguoi(b, { ...ngoi(), ngoi: "khongDem", ...tayAn() })); b.nhat = false;
    da(b, 344, 410, 0.8);
  },
  "lac-an": (b) => {
    dat(b, { rong: 178 }); haoQuang(b, [294, 268], 74, 94, 40, { w: 2.2 });
    vatO(b, "can-khon-gioi", [294, 262], 0.68);
    b.nhom("translate(294 283)", () => { b.lop([tron(0, 0, 22)], { lw: 2 }); b.duong("M-13,-13H13V13H-13Z", { w: 2.2 }); chuGia(b, 0, 0, 1.2, 8); });
    soi(b, "M146,186C190,176 236,196 276,266", 2.4);
    veNguoi(b, ngoiBen(112, { phai: PH([206, 268], { be: 1, goc: 4, kieu: "kiem" }) }));
  },
  "kinh-than-thu": (b) => {
    dat(b, { rong: 184 });
    for (const [r, w] of [[84, 4], [96, 1.8]]) cung(b, [340, 196], r, 118, 242, { w });
    b.duong("M256,190L268,180L262,170L276,160M256,190L270,200L264,214", { w: 2.4 });
    kim(b, [118, 142], [252, 176], 10); kim(b, [124, 122], [228, 134], 6); kim(b, [112, 166], [222, 200], 6);
    haoQuang(b, [256, 190], 8, 26, 9, { w: 2.8, tu: 90, den: 270 });
    nguoiO(b, [84, 404], 0.88, { ...ngangThang, chanTrai: { co: [170, 390], be: -1, mui: 1 }, chanPhai: { co: [222, 390], be: -1, mui: 1 }, trai: T([176, 238], { be: 1, goc: 110 }), phai: PH([230, 122], { be: 1, goc: -152, kieu: "kiem" }) });
    nguoiO(b, [332, 404], 0.88, { ...ngangThang, nga: -6, chanTrai: { co: [166, 390], be: -1, mui: 1 }, chanPhai: { co: [218, 390], be: -1, mui: 1 }, trai: T([252, 152], { be: 1, goc: -80, kieu: "long" }), phai: PH([248, 176], { be: 1, goc: -76, kieu: "long" }) }, { mat: "mo" }, -1);
  },
  "uy-ap": (b) => {
    dat(b, { rong: 184 });
    haoQuang(b, [200, 142], 86, 168, 56, { w: 3, tu: 176, den: 364 }); for (const [r, w] of [[78, 2.4], [70, 1.2]]) cung(b, [200, 142], r, 176, 364, { w });
    for (const x of [58, 88, 312, 342]) b.ten([[x, 172], [x, 210], [x, 252]], { w: 3 });
    const cui = { kieu: "ngang", hong: [172, 236], nga: 84, dau: 40, chanTrai: { co: [170, 390], be: -1, mui: 1 }, chanPhai: { co: [178, 390], be: -1, mui: 1 }, chanPhaiTruoc: true, traiSau: true, trai: T([262, 316], { be: 1, goc: 40 }), phai: PH([258, 320], { be: 1, goc: 40 }) };
    nguoiO(b, [62, 402], 0.5, cui); nguoiO(b, [338, 402], 0.5, cui, {}, -1);
    nguoiO(b, [200, 402], 0.94, { ...dungThang(22), traiSau: true, phaiSau: true, trai: T([184, 246], { goc: 30 }), phai: PH([216, 246], { goc: 150, lat: 1 }) }, { mat: "mo" });
  },
};

const GAN = "36 84 328 361";
export const KHUNG_THAN_THUC = {
  "thu-nhat-1": "26 76 344 378",
  "thu-nhat-2": "20 76 344 378",
  "thu-nhat-3": "14 0 372 409",
  "thu-nhat-4": "30 78 344 378",
  "thinh-tuc-1": "16 72 344 378",
  "thinh-tuc-2": "0 6 400 440",
  "thinh-tuc-4": GAN,
  "phan-than-quyet-1": "10 6 380 418",
  "phan-than-quyet-2": "14 50 372 409",
  "doan-than-quyet-2": "0 0 400 440",
  "doan-than-quyet-3": "26 60 348 383",
  "doc-ngoc-gian": "22 64 356 392",
  "lac-an": "8 60 384 422",
};
