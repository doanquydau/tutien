// Tranh hướng dẫn công pháp và tranh chín cảnh giới. Mỗi mục là một hàm vẽ lên bảng 400 x 440.
import { may, dat, net, khep, tron, P, cong } from "./muc.mjs";
import { veNguoi } from "./nguoi.mjs";
import { haoQuang, vong, kiem, set, mayDen, nui, trang, tung, da, co, batQuai, huyet, nuoc, lua, cuc } from "./canh.mjs";

export const T = (co_, them = {}) => ({ co: co_, be: 1, kieu: "mo", ...them });
export const PH = (co_, them = {}) => ({ co: co_, be: -1, kieu: "mo", ...them });
export const dungThang = (rong = 18) => ({
  hong: [200, 236],
  chanTrai: { co: [200 - rong, 390], be: 1, mui: -0.5 },
  chanPhai: { co: [200 + rong, 390], be: -1, mui: 0.5 },
});
export const trungBinh = (y = 288, rong = 88) => ({
  hong: [200, y],
  chanTrai: { co: [200 - rong, 390], be: 1, mui: -0.7 },
  chanPhai: { co: [200 + rong, 390], be: -1, mui: 0.7 },
});
export const ngangThang = { kieu: "ngang", hong: [196, 236], chanTrai: { co: [192, 390], be: -1, mui: 1 }, chanPhai: { co: [200, 390], be: -1, mui: 1 }, chanPhaiTruoc: true, traiSau: true };
export const ngoi = (y = 326) => ({ hong: [200, y], ngoi: true });
export const tayGoi = (y = 326) => ({ trai: T([140, y - 4], { goc: 118 }), phai: PH([260, y - 4], { goc: 62, lat: 1 }) });
export const tayAn = (y = 326) => ({ trai: T([172, y - 8], { goc: 12, kieu: "long", lat: 1 }), phai: PH([228, y - 8], { goc: 168, kieu: "long" }) });
export const ngoiNgang = { kieu: "ngang", ngoi: true, hong: [178, 326], traiSau: true, trai: T([226, 318], { be: 1 }), phai: PH([222, 316], { be: 1 }) };

export const anhNho = (b, x, y, k, them) =>
  b.nhom(`translate(${x} ${y}) scale(${k}) translate(-200 -330)`, () => veNguoi(b, { ...ngoi(330), ngoi: "khongDem", ...tayAn(330), khongDai: true, ...them }, { rau: false }));

/** Vòng tiểu chu thiên quanh thân ngồi nghiêng. doan: phần được tô đậm */
function chuThien(b, D, doan) {
  const t = D.T;
  const doc = [t(8, 6), t(-10, 10), t(-24, -8), t(-26, -40), t(-27, -74), t(-22, -104), t(-28, -130), t(-18, -160), t(2, -172)];
  const nham = [t(2, -172), t(20, -158), t(31, -132), t(24, -112), t(25, -84), t(29, -54), t(26, -26), t(8, 6)];
  const kin = [...doc.slice(0, -1), ...nham.slice(0, -1)];
  b.them(`<path d="${khep(kin, 0.9)}" fill="none" stroke="${b.mau.nen}" stroke-width="6"/>`);
  b.duong(khep(kin, 0.9), { w: 2, cham: "0.5 6" });
  const phan = { tu: null, len: doc, xuong: nham, ve: null }[doan];
  if (phan) {
    b.them(`<path d="M${phan.map((p) => P(...p)).join("L")}" fill="none" stroke="${b.mau.nen}" stroke-width="8" stroke-linejoin="round"/>`);
    b.ten(phan, { w: 4.4 });
  }
  const dt = t(4, -14);
  if (doan === "tu" || doan === "ve") {
    b.lop([tron(...dt, 13)], { lw: 1.8 });
    b.muc(tron(...dt, doan === "ve" ? 8 : 4.5));
    haoQuang(b, dt, 16, doan === "ve" ? 34 : 26, 16, { w: 2.4 });
  }
  const moc = { len: [t(-21, 0), t(-27, -58), t(-25, -118)], xuong: [t(2, -172), t(31, -132), t(29, -54)] }[doan] ?? [];
  moc.forEach((p) => huyet(b, p, 6));
}

function haoSet(b) {
  mayDen(b, 200, 52, 1.35);
}

function diaBan(b, ve) {
  // vòng trận trên đất nhìn nghiêng
  b.nhom("translate(200 392) scale(1 .3)", ve);
}

export const TRANH_CONG_PHAP = {
  // ---------- Tĩnh tọa ----------
  "tinh-toa-1": (b) => { tung(b, 34, 118, 0.92); dat(b, { rong: 170 }); veNguoi(b, { ...ngoi(), ...tayGoi() }); },
  "tinh-toa-2": (b) => {
    dat(b, { rong: 170 });
    veNguoi(b, { ...ngoi(), ...tayAn(), tren: (g) => { g.ten([[128, 250], [118, 282], [146, 312]], { w: 3 }); g.ten([[272, 250], [282, 282], [254, 312]], { w: 3 }); } });
  },
  "tinh-toa-3": (b) => {
    dat(b, { x: 190, rong: 170 });
    veNguoi(b, { ...ngoiNgang });
    b.ten([[330, 170], [286, 176], [214, 196]], { cham: true, w: 3.4 });
    b.ten([[212, 210], [270, 222], [336, 210]], { cham: true, w: 3.4 });
    b.ten([[216, 268], [240, 272], [256, 282]], { w: 3 });
    may(b, 350, 176, 0.5);
  },
  "tinh-toa-4": (b) => {
    dat(b, { rong: 170 });
    veNguoi(b, { ...ngoi(), ...tayGoi(), giua: (g) => { haoQuang(g, [200, 302], 15, 38, 24, { w: 2.2 }); g.lop([tron(200, 302, 12)], { lw: 1.8 }); g.muc(tron(200, 302, 5)); } });
  },
  "tinh-toa-5": (b) => {
    dat(b, { rong: 170 });
    veNguoi(b, { ...ngoi(), trai: T([183, 272], { goc: -70, kieu: "long" }), phai: PH([217, 272], { goc: -110, lat: 1, kieu: "long" }), tren: (g) => { g.ten([[112, 268], [104, 240], [114, 212]], { w: 3 }); g.ten([[286, 212], [296, 240], [288, 268]], { w: 3 }); } });
  },

  // ---------- Trạm trang ----------
  "tram-trang-1": (b) => { may(b, 74, 86, 0.8); dat(b); veNguoi(b, { ...dungThang(24), trai: T([156, 256], { goc: 96 }), phai: PH([244, 256], { goc: 84, lat: 1 }) }); },
  "tram-trang-2": (b) => {
    dat(b);
    veNguoi(b, {
      hong: [200, 252], chanTrai: { co: [166, 390], be: 1, mui: -0.5 }, chanPhai: { co: [234, 390], be: -1, mui: 0.5 }, lt: 50, lc: 50,
      giua: (g) => { g.lop([tron(200, 214, 38)], { lw: 0.8 }); g.duong(tron(200, 214, 38), { w: 1.8, cham: "1 6" }); },
      trai: T([164, 206], { goc: 14 }), phai: PH([236, 206], { goc: 166, lat: 1 }),
    });
  },
  "tram-trang-3": (b) => {
    dat(b);
    veNguoi(b, { ...ngangThang, hong: [186, 254], chanTrai: { co: [188, 390], be: -1, mui: 1 }, chanPhai: { co: [196, 390], be: -1, mui: 1 }, trai: T([264, 188], { be: 1, goc: 200, lat: 1 }), phai: PH([262, 200], { be: 1, goc: -30 }) });
    b.duong("M187,40V398", { w: 2, cham: "1 7" });
    b.muc(khep([[187, 392], [181, 402], [187, 414], [193, 402]], 0.6));
    huyet(b, [187, 74], 6); huyet(b, [187, 256], 6);
  },
  "tram-trang-4": (b) => {
    dat(b);
    veNguoi(b, { ...dungThang(20), trai: T([172, 214], { goc: 6, kieu: "long", lat: 1 }), phai: PH([228, 214], { goc: 174, kieu: "long" }) });
    b.ten([[92, 120], [88, 176], [128, 216]], { w: 3.4 }); b.ten([[308, 120], [312, 176], [272, 216]], { w: 3.4 });
  },

  // ---------- Bát đoạn cẩm ----------
  "bat-doan-cam-1": (b) => {
    may(b, 70, 66, 0.72); may(b, 334, 92, 0.6, -1); dat(b);
    veNguoi(b, { ...dungThang(22), dauTruoc: true, trai: T([168, 52], { be: -1, goc: -8, kieu: "mo" }), phai: PH([232, 52], { be: 1, goc: 188, lat: 1 }) });
    b.ten([[112, 220], [104, 160], [112, 104]], { w: 3.4 }); b.ten([[288, 220], [296, 160], [288, 104]], { w: 3.4 });
  },
  "bat-doan-cam-2": (b) => {
    dat(b, { rong: 170 });
    b.duong("M70,120C34,166 34,236 70,284", { w: 2.4, cham: "1 7" });
    b.duong("M70,120L262,196L70,284", { w: 1.4, cham: "1 5" });
    veNguoi(b, { ...trungBinh(284, 84), dauBen: -1, trai: T([76, 200], { be: -1, kieu: "kiem", goc: -84 }), phai: PH([240, 184], { be: 1, kieu: "nam", goc: 176, lat: 1 }) }, { mat: "mo" });
    b.muc([net([[22, 62], [36, 54], [44, 64], [54, 54], [70, 60]], { w: 3 })]);
  },
  "bat-doan-cam-3": (b) => {
    dat(b);
    veNguoi(b, { ...dungThang(22), trai: T([160, 54], { be: -1, goc: 0 }), phai: PH([250, 250], { goc: 8, lat: 1 }) });
    b.ten([[108, 210], [102, 150], [110, 92]], { w: 3.4 }); b.ten([[300, 170], [308, 220], [300, 272]], { w: 3.4 });
  },
  "bat-doan-cam-4": (b) => {
    dat(b);
    veNguoi(b, { ...dungThang(22), dauBen: -1, trai: T([140, 248], { goc: 140 }), phai: PH([260, 248], { goc: 40, lat: 1 }) }, { mat: "mo" });
    b.ten([[246, 78], [204, 44], [150, 66], [138, 100]], { w: 3.6 });
  },
  "bat-doan-cam-5": (b) => {
    dat(b, { rong: 170 });
    veNguoi(b, { ...trungBinh(288, 90), nga: -24, dau: -16, trai: T([116, 300], { goc: 80 }), phai: PH([276, 304], { goc: 100, lat: 1 }) });
    b.ten([[82, 150], [130, 84], [214, 72], [284, 110], [296, 158]], { w: 3.8 });
  },
  "bat-doan-cam-6": (b) => {
    dat(b, { x: 214 });
    veNguoi(b, { kieu: "ngang", hong: [172, 236], nga: 108, dau: 62, chanTrai: { co: [170, 390], be: -1, mui: 1 }, chanPhai: { co: [178, 390], be: -1, mui: 1 }, chanPhaiTruoc: true, traiSau: true, trai: T([208, 372], { be: 1, goc: 150 }), phai: PH([214, 376], { be: 1, goc: 150 }) });
    b.ten([[180, 74], [262, 88], [312, 156]], { w: 3.8 });
  },
  "bat-doan-cam-7": (b) => {
    dat(b, { rong: 170 });
    veNguoi(b, { ...trungBinh(286, 86), quay: -0.9, trai: T([74, 200], { be: -1, kieu: "nam", goc: 180, lat: 1 }), phai: PH([238, 252], { be: -1, kieu: "nam", goc: 190 }) }, { mat: "mo" });
    haoQuang(b, [50, 200], 14, 28, 9, { tu: 110, den: 250, w: 3 });
  },
  "bat-doan-cam-8": (b) => {
    dat(b, { y: 397 });
    veNguoi(b, { ...ngangThang, hong: [190, 220], chanTrai: { co: [184, 373], be: -1, mui: 1, xoay: 26 }, chanPhai: { co: [192, 373], be: -1, mui: 1, xoay: 26 }, trai: T([196, 240], { be: 1 }), phai: PH([188, 242], { be: 1, goc: 92 }) });
    b.ten([[120, 384], [116, 330], [122, 280]], { w: 3.6 }); b.ten([[268, 280], [274, 336], [268, 388]], { cham: true, w: 3.8 });
  },

  // ---------- Ngũ cầm hý ----------
  "ngu-cam-hy-1": (b) => {
    dat(b, { rong: 175 });
    veNguoi(b, { kieu: "ngang", hong: [170, 268], nga: 30, dau: -26, chanTrai: { co: [90, 390], be: -1, mui: 1 }, chanPhai: { co: [236, 390], be: -1, mui: 1 }, chanPhaiTruoc: true, traiSau: true, trai: T([304, 196], { be: 1, kieu: "trao", goc: 14 }), phai: PH([298, 234], { be: 1, kieu: "trao", goc: 26 }) });
    b.ten([[84, 186], [120, 116], [196, 82], [262, 96]], { w: 3.8 });
  },
  "ngu-cam-hy-2": (b) => {
    dat(b, { rong: 170 });
    veNguoi(b, { hong: [206, 262], nga: -10, dauBen: 1, dau: 6, chanTrai: { co: [122, 390], be: 1, mui: -0.8 }, chanPhai: { co: [254, 390], be: -1, mui: 0.7 }, dauTruoc: true, trai: T([96, 186], { be: -1, kieu: "kiem", goc: -108 }), phai: PH([176, 84], { be: 1, kieu: "kiem", goc: -136, lat: 1 }) });
    b.ten([[312, 236], [306, 150], [244, 84]], { w: 3.6 });
  },
  "ngu-cam-hy-3": (b) => {
    dat(b, { rong: 170 });
    veNguoi(b, { hong: [206, 258], nga: 9, dau: 8, chanTrai: { co: [156, 390], be: 1, mui: -0.6 }, chanPhai: { co: [248, 390], be: -1, mui: 0.6 }, trai: T([174, 236], { kieu: "nam", goc: 20 }), phai: PH([236, 238], { kieu: "nam", goc: 160, lat: 1 }) });
    b.ten([[92, 214], [96, 152], [138, 108]], { w: 3.6 }); b.ten([[330, 160], [338, 218], [306, 268]], { w: 3.6 });
  },
  "ngu-cam-hy-4": (b) => {
    dat(b, { y: 395 });
    veNguoi(b, { hong: [200, 226], quay: 0.9, chanTrai: { co: [186, 378], be: 1, mui: 0 }, chanPhai: { co: [214, 378], be: -1, mui: 0 }, trai: T([146, 152], { be: -1, kieu: "moc", goc: 180, lat: 1 }), phai: PH([254, 152], { be: 1, kieu: "moc", goc: 0 }) }, { mat: "mo" });
    b.ten([[112, 260], [108, 200], [116, 146]], { w: 3.4 }); b.ten([[288, 260], [292, 200], [284, 146]], { w: 3.4 });
  },
  "ngu-cam-hy-5": (b) => {
    may(b, 66, 262, 0.62); dat(b);
    veNguoi(b, { hong: [204, 232], chanTrai: { co: [172, 338], be: 1, mui: -0.6, xoay: -24 }, chanPhai: { co: [212, 390], be: -1, mui: 0.4 }, trai: T([82, 108], { be: -1, goc: -168, lat: 1 }), phai: PH([326, 108], { be: 1, goc: -12 }) });
    b.ten([[52, 190], [34, 142], [50, 92]], { w: 3.4 }); b.ten([[356, 190], [374, 142], [358, 92]], { w: 3.4 });
  },

  // ---------- Tiểu chu thiên ----------
  ...Object.fromEntries(["tu", "len", "xuong", "ve"].map((d, i) => [`tieu-chu-thien-${i + 1}`, (b) => { dat(b, { x: 190, rong: 170 }); veNguoi(b, { ...ngoiNgang, phai: PH([226, 314], { be: 1 }), tren: (g, D) => chuThien(g, D, d) }); }])),

  // ---------- Lục tự quyết ----------
  "luc-tu-quyet-1": (b) => {
    dat(b);
    veNguoi(b, { ...dungThang(24), dauBen: -1, trai: T([74, 168], { be: -1, goc: 182 }), phai: PH([238, 206], { be: -1, goc: 170, lat: 1 }) }, { mat: "mo", ha: true });
    b.ten([[150, 96], [108, 92], [62, 104]], { cham: true, w: 3.6 });
  },
  "luc-tu-quyet-2": (b) => {
    dat(b);
    veNguoi(b, { ...dungThang(24), trai: T([170, 184], { goc: -34 }), phai: PH([230, 184], { goc: -146, lat: 1 }) }, { ha: true });
    b.ten([[84, 268], [74, 214], [86, 164]], { w: 3.4 }); b.ten([[316, 268], [326, 214], [314, 164]], { w: 3.4 });
  },
  "luc-tu-quyet-3": (b) => {
    dat(b);
    veNguoi(b, { hong: [200, 248], chanTrai: { co: [168, 390], be: 1, mui: -0.5 }, chanPhai: { co: [232, 390], be: -1, mui: 0.5 }, trai: T([156, 226], { goc: 24 }), phai: PH([244, 226], { goc: 156, lat: 1 }), giua: (g) => { g.lop([tron(200, 232, 26)], { lw: 0.6 }); g.duong(tron(200, 232, 26), { cham: "1 6", w: 1.8 }); } }, { ha: true });
    b.ten([[116, 236], [92, 238], [66, 236]], { w: 3.2 }); b.ten([[284, 236], [308, 238], [334, 236]], { w: 3.2 });
  },
  "luc-tu-quyet-4": (b) => {
    dat(b);
    veNguoi(b, { ...ngangThang, hong: [166, 236], chanTrai: { co: [162, 390], be: -1, mui: 1 }, chanPhai: { co: [170, 390], be: -1, mui: 1 }, trai: T([262, 152], { be: 1, goc: -78 }), phai: PH([264, 166], { be: 1, goc: -72 }) }, { ha: true });
    b.ten([[292, 158], [322, 154], [358, 158]], { w: 3.8 }); b.ten([[200, 116], [244, 106], [290, 110]], { cham: true, w: 3.4 });
  },
  "luc-tu-quyet-5": (b) => {
    dat(b);
    veNguoi(b, { ...ngangThang, hong: [156, 270], nga: 12, chanTrai: { co: [172, 390], be: -1, mui: 1 }, chanPhai: { co: [184, 390], be: -1, mui: 1 }, trai: T([252, 244], { be: 1, goc: 6 }), phai: PH([250, 256], { be: 1, goc: 12 }) }, { ha: true });
    b.ten([[112, 172], [96, 226], [108, 272]], { w: 3.6 }); b.ten([[226, 158], [266, 152], [310, 160]], { cham: true, w: 3.4 });
  },
  "luc-tu-quyet-6": (b) => {
    dat(b);
    veNguoi(b, { ...dungThang(24), trai: T([116, 72], { be: -1, goc: -140 }), phai: PH([284, 72], { be: 1, goc: -40, lat: 1 }) }, { ha: true });
    b.ten([[74, 78], [48, 130], [58, 196]], { w: 3.4 }); b.ten([[326, 78], [352, 130], [342, 196]], { w: 3.4 });
  },

  // ---------- Nội quan ----------
  "noi-quan-1": (b) => {
    dat(b, { rong: 170 });
    veNguoi(b, { ...ngoi(), ...tayGoi(), tren: (g) => { g.ten([[120, 118], [152, 152], [180, 192]], { cham: true, w: 3.4 }); g.ten([[280, 118], [248, 152], [220, 192]], { cham: true, w: 3.4 }); g.ten([[72, 196], [116, 198], [168, 198]], { cham: true, w: 3.4 }); g.ten([[328, 196], [284, 198], [232, 198]], { cham: true, w: 3.4 }); } });
  },
  "noi-quan-2": (b) => {
    dat(b, { rong: 170 });
    b.lop([tron(200, 186, 56)], { lw: 1 }); haoQuang(b, [200, 186], 64, 104, 36, { w: 2.6 });
    veNguoi(b, { ...ngoi(), ...tayGoi(), tren: (g) => { g.lop([tron(200, 182, 5)], { lw: 1.6 }); g.muc(tron(200, 182, 2)); } });
  },
  "noi-quan-3": (b) => {
    haoQuang(b, [200, 262], 140, 190, 60, { w: 2.8 }); vong(b, [200, 262], 132, { w: 2 }); vong(b, [200, 262], 126, { w: 1, cham: "1 5" });
    veNguoi(b, { ...ngoi(), ...tayAn() });
  },

  // ---------- Tọa vong ----------
  "toa-vong-1": (b) => { tung(b, 0, 96, 1.15); da(b, 334, 398, 1.05); nuoc(b, 92, 404, 130); veNguoi(b, { ...ngoi(), ...tayGoi() }); },
  "toa-vong-2": (b) => {
    tung(b, 0, 96, 1.15); da(b, 334, 398, 1.05); nuoc(b, 92, 404, 130);
    b.nhat = true; veNguoi(b, { ...ngoi(), ...tayGoi() }); b.nhat = false;
  },
  "toa-vong-3": (b) => {
    tung(b, 0, 96, 1.15); da(b, 334, 398, 1.05); trang(b, 280, 92, 34); nuoc(b, 92, 404, 130);
    b.lop([khep([[112, 366], [140, 352], [200, 348], [260, 352], [288, 366], [262, 381], [200, 386], [138, 381]])], { lw: 1.8, bong: 7 });
    b.muc([net([[120, 370], [200, 381], [280, 370]], { w: 1.6 }), net([[150, 362], [200, 367], [250, 362]], { w: 1.4 })]);
  },

  // ---------- Thất tinh bộ ----------
  "that-tinh-bo-1": (b) => {
    trang(b, 330, 74, 22, { mat: false }); dat(b, { rong: 170 });
    veNguoi(b, { kieu: "ngang", hong: [186, 238], chanTrai: { co: [160, 388], be: -1, mui: 1 }, chanPhai: { co: [236, 382], be: -1, mui: 1, xoay: -22 }, chanPhaiTruoc: true, traiSau: true, trai: T([222, 214], { be: 1, goc: 30 }), phai: PH([218, 212], { be: 1, goc: 26 }) });
    b.ten([[258, 366], [276, 356], [300, 372]], { w: 3 });
  },
  "that-tinh-bo-2": (b) => {
    dat(b, { rong: 170 });
    veNguoi(b, { kieu: "ngang", hong: [196, 240], nga: 3, chanTrai: { co: [152, 380], be: -1, mui: 1, xoay: 24 }, chanPhai: { co: [232, 390], be: -1, mui: 1 }, chanPhaiTruoc: true, traiSau: true, trai: T([244, 214], { be: 1 }), phai: PH([152, 226], { be: 1, goc: 118 }) });
    b.ten([[270, 208], [306, 200], [344, 208]], { cham: true, w: 3.6 });
  },
  "that-tinh-bo-3": (b) => {
    // Bảy chữ số vẽ bằng nét mực, đặt cạnh từng điểm để đi theo mà không phải đoán thứ tự.
    const so = [
      [[-3, -5], [1, -9], [1, 9]],
      [[-5, -5], [-1, -9], [5, -6], [4, -1], [-5, 9], [6, 8]],
      [[-5, -8], [4, -8], [-1, -2], [5, 2], [4, 7], [-1, 9], [-5, 7]],
      [[2, 9], [2, -9], [-6, 4], [6, 4]],
      [[5, -9], [-4, -9], [-5, -1], [2, -2], [5, 3], [2, 8], [-5, 8]],
      [[4, -9], [-3, -3], [-5, 4], [-1, 9], [4, 7], [5, 2], [0, 0], [-4, 3]],
      [[-5, -9], [5, -9], [-1, 9]],
    ];
    // Mũi chân luôn hướng về phía trước, kể cả ở điểm 3, vì từ 3 sang 4 là bước lùi.
    const huong = [-92, -82, -84, -66, -52, -52, -60];
    const cho = [[38, 12], [-40, 2], [-6, -38], [38, 10], [36, 16], [36, 16], [-38, -6]];
    const s = [[70, 350], [60, 262], [150, 236], [168, 316], [236, 212], [298, 150], [344, 70]];
    b.duong(`M${s.map((p) => P(...p)).join("L")}`, { w: 1.8, cham: "1 7" });
    b.duong(`M${P(...s[3])}L${P(...s[0])}`, { w: 1.4, cham: "1 9" });
    s.forEach((p, i) => {
      const g = huong[i];
      b.lop([tron(...p, 25)], { lw: 1.5 });
      b.nhom(`translate(${P(...p)}) rotate(${g}) scale(.92 ${i % 2 ? -0.92 : 0.92})`, () => { b.muc([khep([[-18, -3], [-14, -7], [-4, -5.4], [8, -8], [18, -5], [19, 2], [10, 6], [-2, 4], [-13, 6], [-18, 3]], 0.95)]); });
    });
    s.forEach(([x, y], i) => b.muc([net(so[i].map(([dx, dy]) => [x + cho[i][0] + dx * 1.25, y + cho[i][1] + dy * 1.25]), { w: 3 })]));
    b.muc([net([[24, 420], [200, 424], [376, 418]], { w: 2 })]);
    may(b, 92, 88, 0.85);
  },

  // ---------- Ngự kiếm quyết ----------
  "ngu-kiem-quyet-1": (b) => { dat(b, { rong: 170 }); veNguoi(b, { ...ngoi(), trai: T([150, 312], { goc: 20 }), phai: PH([250, 312], { goc: 160, lat: 1 }), giua: (g) => kiem(g, [92, 322], [318, 322], { k: 1.05 }) }); },
  "ngu-kiem-quyet-2": (b) => {
    dat(b, { rong: 170 }); may(b, 84, 340, 0.6);
    veNguoi(b, { hong: [250, 238], nga: -4, dauBen: -1, chanTrai: { co: [212, 390], be: 1, mui: -0.9 }, chanPhai: { co: [284, 390], be: -1, mui: 0.6 }, trai: T([142, 134], { be: -1, kieu: "kiem" }), phai: PH([286, 214], { be: -1, kieu: "kiem", goc: 200, lat: 1 }) }, { mat: "mo" });
    kiem(b, [150, 70], [22, 118], { k: 0.92 }); b.ten([[116, 150], [84, 168], [58, 150]], { cham: true, w: 3 });
  },
  "ngu-kiem-quyet-3": (b) => {
    nui(b, [[0, 424], [54, 372], [96, 408], [150, 366], [214, 414], [286, 370], [340, 408], [400, 380]], 470, { seed: 9 });
    may(b, 88, 352, 1.05); may(b, 318, 372, 0.95, -1); may(b, 330, 120, 0.7);
    kiem(b, [70, 318], [336, 318], { k: 1.4 });
    veNguoi(b, { kieu: "ngang", hong: [186, 176], nga: 7, chanTrai: { co: [152, 296], be: -1, mui: 1 }, chanPhai: { co: [214, 296], be: -1, mui: 1 }, chanPhaiTruoc: true, traiSau: true, trai: T([276, 78], { be: 1, kieu: "kiem", goc: -14 }), phai: PH([122, 160], { be: 1, kieu: "kiem", goc: 160 }), vat: 52 }, { mat: "mo" });
    b.muc([0, 1, 2, 3].map((i) => net([[60 - i * 6, 230 + i * 24], [30 - i * 4, 232 + i * 24], [6, 230 + i * 24]], { w: 2.4 })));
  },
  "ngu-kiem-quyet-4": (b) => {
    dat(b);
    veNguoi(b, { ...dungThang(22), trai: T([150, 214], { goc: 20, kieu: "nam" }), phai: PH([226, 176], { goc: -152, kieu: "kiem", lat: 1 }), tren: () => {} });
    b.nhom("translate(150 226)", () => kiem(b, [6, -8], [6, -196], { k: 0.95 }));
  },

  // ---------- Xuất khiếu ----------
  "xuat-khieu-quyet-1": (b) => {
    dat(b, { rong: 170 });
    veNguoi(b, { ...ngoi(), ...tayGoi(), khongDai: true, tren: (g) => { g.lop([tron(200, 276, 34)], { lw: 1.8 }); haoQuang(g, [200, 276], 37, 50, 28, { w: 2 }); anhNho(g, 200, 288, 0.27); } });
  },
  "xuat-khieu-quyet-2": (b) => {
    dat(b, { rong: 170 });
    haoQuang(b, [200, 86], 58, 82, 30, { w: 2.4 }); vong(b, [200, 86], 52, { w: 1.4 });
    veNguoi(b, { ...ngoi(338), ...tayAn(338) });
    b.duong("M200,158C190,148 210,140 200,128", { w: 2.2 });
    anhNho(b, 200, 106, 0.42);
    may(b, 200, 130, 0.62);
  },
  "xuat-khieu-quyet-3": (b) => {
    trang(b, 84, 78, 28); nui(b, [[0, 372], [60, 296], [110, 340], [168, 262], [236, 348], [300, 300], [400, 366]], 440, { seed: 21, thuan: 6 });
    may(b, 250, 158, 1.15); anhNho(b, 250, 128, 0.52);
    b.duong("M244,170C200,214 288,250 240,300C214,336 236,352 222,374", { w: 1.8, cham: "1 5" });
    b.lop([khep([[176, 440], [172, 404], [196, 376], [224, 372], [252, 378], [276, 406], [272, 440]], 0.8)], { lw: 1.6 });
    b.nhom("translate(224 432) scale(.36) translate(-200 -330)", () => veNguoi(b, { ...ngoi(330), ...tayAn(330), khongDai: true }));
  },

  // ---------- Lôi kiếp đoán thể ----------
  "loi-kiep-doan-the-1": (b) => {
    haoSet(b);
    diaBan(b, () => { vong(b, [0, 0], 170, { w: 3 }); vong(b, [0, 0], 150, { w: 1.6 }); batQuai(b, [0, 0], 128, 1.35); });
    co(b, 48, 390, 0.95); co(b, 352, 390, 0.95, -1);
    veNguoi(b, { ...ngoi(318), ...tayAn(318) });
  },
  "loi-kiep-doan-the-2": (b) => {
    haoSet(b); dat(b, { rong: 170 });
    set(b, [[196, 84], [176, 112], [204, 116], [190, 146]], 15); set(b, [[78, 78], [58, 148], [90, 152], [66, 232], [92, 236], [72, 330]], 12); set(b, [[316, 78], [338, 160], [312, 166], [340, 250], [318, 254], [336, 340]], 12);
    veNguoi(b, { hong: [200, 262], chanTrai: { co: [146, 390], be: 1, mui: -0.7 }, chanPhai: { co: [254, 390], be: -1, mui: 0.7 }, trai: T([124, 122], { be: -1, goc: -100, kieu: "long" }), phai: PH([276, 122], { be: 1, goc: -80, kieu: "long", lat: 1 }) }, { mat: "mo" });
  },
  "loi-kiep-doan-the-3": (b) => {
    may(b, 70, 84, 0.9); may(b, 332, 96, 0.8, -1); dat(b, { rong: 170 });
    haoQuang(b, [200, 230], 118, 176, 48, { w: 2.8 }); vong(b, [200, 230], 110, { w: 1.8 });
    veNguoi(b, { ...dungThang(22), trai: T([182, 182], { goc: -66 }), phai: PH([218, 182], { goc: -114, lat: 1 }) });
  },
};

export const TRANH_CANH_GIOI = {
  "luyen-khi": (b) => {
    dat(b, { x: 190, rong: 170 });
    veNguoi(b, { ...ngoiNgang, tren: (g, D) => { const t = D.T(2, -16); haoQuang(g, t, 14, 30, 18, { w: 2.2 }); g.lop([tron(...t, 11)], { lw: 1.7 }); g.muc(tron(...t, 4)); } });
    b.ten([[372, 126], [316, 116], [262, 156], [212, 196]], { cham: true, w: 3.6 }); b.ten([[380, 196], [330, 168], [276, 186], [214, 200]], { cham: true, w: 3.6 });
    b.ten([[44, 110], [92, 96], [124, 132], [152, 200]], { cham: true, w: 3.2 }); may(b, 350, 92, 0.6); may(b, 56, 84, 0.55);
  },
  "truc-co": (b) => {
    [[60, 392, 280, 34], [82, 366, 236, 28]].forEach(([x, y, w, h]) => {
      b.lop([`M${x},${y}h${w}v${h}h${-w}Z`], { lw: 2, bong: 5 });
      for (let i = 1; i < 7; i++) b.muc(net([[x + (w / 7) * i, y + 2], [x + (w / 7) * i, y + h - 2]], { w: 1.6, dau: 1, cuoi: 0.8 }));
    });
    veNguoi(b, { ...ngoi(304), ...tayGoi(304), giua: (g) => { g.lop([tron(200, 280, 10)], { lw: 1.6 }); g.muc(tron(200, 280, 4.4)); } });
    b.duong("M200,268V214M200,240C176,232 160,236 148,262M200,240C224,232 240,236 252,262M200,292C186,316 160,318 138,324M200,292C214,316 240,318 262,324", { w: 2.2, cham: "0.5 5" });
    [[200, 214], [148, 262], [252, 262], [138, 324], [262, 324]].forEach((p) => huyet(b, p, 5));
  },
  "kim-dan": (b) => {
    dat(b, { rong: 170 }); haoQuang(b, [200, 282], 46, 176, 40, { w: 2.6 });
    veNguoi(b, { ...ngoi(), ...tayGoi(), khongDai: true, tren: (g) => { g.lop([tron(200, 284, 27)], { lw: 2.4 }); g.muc([`M200,284m-22,4A22,22 0 0 0 214,301C206,301 192,298 178,288Z`, net([[186, 276], [196, 268], [206, 270]], { w: 2.4 }), net([[190, 286], [202, 280], [214, 284]], { w: 2 })]); haoQuang(g, [200, 284], 31, 44, 24, { w: 2.4 }); } });
  },
  "nguyen-anh": (b) => {
    dat(b, { rong: 170 }); may(b, 72, 150, 0.7); may(b, 330, 132, 0.7, -1);
    veNguoi(b, { ...ngoi(), ...tayGoi(), khongDai: true, tren: (g) => { g.lop([tron(200, 274, 37)], { lw: 2.2 }); haoQuang(g, [200, 274], 41, 56, 32, { w: 2.2 }); anhNho(g, 200, 288, 0.3); } });
  },
  "hoa-than": (b) => {
    dat(b, { rong: 170 }); haoQuang(b, [200, 122], 84, 114, 44, { w: 2.4 });
    b.nhat = true; b.nhom("translate(200 192) scale(.76) translate(-200 -326)", () => veNguoi(b, { ...ngoi(), ngoi: "khongDem", trai: T([120, 190], { be: -1, goc: -120 }), phai: PH([280, 190], { be: 1, goc: -60, lat: 1 }) })); b.nhat = false;
    b.nhom("translate(200 372) scale(.74) translate(-200 -372)", () => veNguoi(b, { ...ngoi(338), ...tayAn(338) }));
  },
  "luyen-hu": (b) => {
    [168, 140, 112].forEach((r, i) => vong(b, [200, 232], r, { w: 2.2 - i * 0.4, cham: i === 1 ? "1 7" : undefined }));
    for (let i = 0; i < 28; i++) { const p = cuc([200, 232], 154, i * (360 / 28)); b.muc(tron(...p, i % 4 ? 1.6 : 3.4)); }
    b.nhat = true; b.nhom("translate(200 330) scale(.84) translate(-200 -326)", () => veNguoi(b, { ...ngoi(), ...tayAn() })); b.nhat = false;
  },
  "hop-the": (b) => {
    trang(b, 318, 78, 26); may(b, 74, 100, 0.8);
    nui(b, [[0, 392], [36, 300], [72, 338], [112, 232], [160, 290], [200, 250], [246, 292], [292, 222], [330, 326], [360, 288], [400, 372]], 440, { seed: 5, thuan: 6 });
    veNguoi(b, { ...ngoi(), ngoi: "khongDem", ...tayAn() });
    may(b, 116, 372, 1.15); may(b, 286, 378, 1.1, -1); may(b, 200, 400, 1.3);
  },
  "dai-thua": (b) => {
    haoQuang(b, [200, 186], 112, 182, 72, { w: 2.6 }); vong(b, [200, 186], 104, { w: 2.2 }); vong(b, [200, 186], 96, { w: 1.2 });
    const y = 372;
    const canh = (x, s, g) => b.nhom(`translate(${x} ${y}) rotate(${g}) scale(${s})`, () => { b.lop([khep([[0, 14], [-17, -4], [-12, -28], [0, -44], [12, -28], [17, -4]], 0.9)], { lw: 1.8, bong: 5 }); b.muc(net([[0, 8], [0, -14], [0, -34]], { w: 1.8 })); });
    [[96, 1, -52], [304, 1, 52], [124, 1.05, -34], [276, 1.05, 34]].forEach((a) => canh(...a));
    veNguoi(b, { ...ngoi(318), ngoi: "khongDem", ...tayAn(318) });
    [[156, 1.1, -18], [244, 1.1, 18], [200, 1.15, 0]].forEach(([x, s, g]) => canh(x, s, g));
    b.muc(net([[70, 398], [200, 410], [330, 398]], { w: 3 }));
  },
  "do-kiep": (b) => {
    haoSet(b);
    nui(b, [[0, 420], [70, 372], [124, 392], [160, 362], [200, 356], [240, 362], [284, 394], [340, 366], [400, 414]], 440, { seed: 12 });
    set(b, [[110, 86], [82, 160], [118, 164], [88, 248], [116, 252], [96, 344]], 14); set(b, [[292, 86], [318, 170], [288, 176], [316, 262], [292, 266], [306, 350]], 14); set(b, [[204, 90], [190, 116], [210, 120], [200, 146]], 12);
    b.nhom("translate(200 372) scale(.72) translate(-200 -404)", () => veNguoi(b, { hong: [200, 244], chanTrai: { co: [160, 390], be: 1, mui: -0.6 }, chanPhai: { co: [240, 390], be: -1, mui: 0.6 }, trai: T([128, 90], { be: -1, goc: -110, kieu: "long" }), phai: PH([250, 236], { goc: 40, kieu: "nam", lat: 1 }), quay: -0.4 }, { mat: "mo" }));
  },
};
/** Tranh ngồi được cắt gần hơn để người không bị nhỏ. Dạng: x y rộng cao. */
const GAN = "36 84 328 361";
export const KHUNG = {
  "tinh-toa": GAN,
  "tieu-chu-thien": "26 104 306 337",
  "toa-vong": "0 10 400 440",
  "ngu-kiem-quyet-1": GAN,
  "ngu-kiem-quyet-3": "0 -24 400 440",
  "xuat-khieu-quyet-1": GAN,
  "noi-quan-1": "24 74 352 387",
  "luyen-khi": "8 40 384 422",
  "truc-co": "30 62 340 374",
  "kim-dan": "18 60 364 400",
  "nguyen-anh": "24 74 352 387",
};
void lua; void cong;
