// Tranh quy trình của các nghề: luyện đan, luyện khí cụ, khôi lỗi, chế phù, bày trận.
import { may, dat, net, khep, daGiac, tron, ong, noi, cong, nhan, xoay, donVi, tru, phap, cong_mem } from "./muc.mjs";
import { veNguoi } from "./nguoi.mjs";
import { haoQuang, vong, kiem, lua, lo, ban, co, batQuai, thaiCuc, da, tung, trang, huyet, cuc, nui, mayDen, set } from "./canh.mjs";

const T = (c, them = {}) => ({ co: c, be: 1, kieu: "mo", ...them });
const nghieng = (x, y, them) => ({ kieu: "ngang", hong: [x, y], traiSau: true, chanTrai: { co: [x - 8, 390], be: -1, mui: 1 }, chanPhai: { co: [x + 4, 390], be: -1, mui: 1 }, chanPhaiTruoc: true, ...them });
const ngoiN = (x, y, them) => ({ kieu: "ngang", ngoi: true, hong: [x, y], traiSau: true, ...them });

export function bua(b, tay, goc, k = 1) {
  b.nhom(`translate(${tay[0]} ${tay[1]}) rotate(${goc}) scale(${k})`, () => {
    b.lop([daGiac([[-14, -3], [58, -2.6], [58, 2.6], [-14, 3]])], { lw: 1.4 });
    b.muc(khep([[54, -20], [78, -21], [80, 0], [78, 21], [54, 20], [56, 0]], 0.3));
    b.trang(net([[60, -14], [61, 0], [60, 14]], { w: 2 }));
  });
}
export function de(b, x, y) {
  b.lop([khep([[x - 26, y], [x - 16, y - 24], [x - 20, y - 36], [x + 20, y - 36], [x + 16, y - 24], [x + 26, y]], 0.4)], { lw: 2, bong: 6 });
  b.lop([khep([[x - 58, y - 52], [x - 34, y - 58], [x + 34, y - 58], [x + 42, y - 50], [x + 30, y - 36], [x - 28, y - 36], [x - 44, y - 44]], 0.3)], { lw: 2, bong: 6 });
}
const quang = (b, x, y, k = 1) => {
  b.lop([khep([[x - 16 * k, y], [x - 20 * k, y - 14 * k], [x - 6 * k, y - 26 * k], [x + 12 * k, y - 22 * k], [x + 20 * k, y - 8 * k], [x + 14 * k, y]], 0.35)], { lw: 1.7, bong: 4 });
  b.muc([net([[x - 6 * k, y - 25 * k], [x - 2 * k, y - 12 * k], [x - 8 * k, y - 1]], { w: 1.6 }), net([[x - 2 * k, y - 12 * k], [x + 14 * k, y - 15 * k]], { w: 1.4 })]);
};
const thao = (b, x, y, k = 1, dao = 1) => {
  b.muc(net([[x, y], [x + 3 * dao, y - 16 * k], [x + 1 * dao, y - 38 * k]], { w: 2.6, dau: 1, cuoi: 0.5 }));
  for (const [t, s, g] of [[10, 1, -30], [18, -1, -34], [26, 1, -44], [32, -1, -50], [38, 1, -80]]) b.nhom(`translate(${x + 2 * dao} ${y - t * k}) scale(${s * k} ${k}) rotate(${g})`, () => { b.lop([khep([[0, 0], [9, -6], [21, -2], [10, 4]], 0.9)], { lw: 1.1 }); b.muc(net([[2, -0.4], [16, -1.4]], { w: 1.1 })); });
};

/** Khôi lỗi gỗ: khớp cầu, vân gỗ. Dùng chung cho tranh quy trình và vật phẩm. */
export function mocNhan(b, x, y, k = 1, { tay = [[-44, 28], [44, 28]], loi = true, dut = false, giap = false, mat = true } = {}) {
  b.nhom(`translate(${x} ${y}) scale(${k})`, () => {
    const khopCau = (p, r = 7) => { b.lop([tron(...p, r)], { lw: 1.6 }); b.muc(tron(...p, r * 0.35)); };
    const thanh = (a, ra, c, rc) => {
      b.lop([ong(a, ra, c, rc)], { lw: 1.8, bong: 4 });
      const u = donVi(tru(c, a)); const q = phap(u);
      b.muc([net([cong(noi(a, c, 0.15), nhan(q, 2)), cong(noi(a, c, 0.5), nhan(q, 4)), cong(noi(a, c, 0.85), nhan(q, 1))], { w: 1.2 })]);
    };
    for (const s of [-1, 1]) {
      const h = [16 * s, 34]; const g = [20 * s, 78]; const c = [22 * s, 120];
      thanh(h, 11, g, 9); thanh(g, 9, c, 7); khopCau(g, 8);
      b.lop([khep([[c[0] - 10, 118], [c[0] + 10, 118], [c[0] + 13, 132], [c[0] - 13, 132]], 0.4)], { lw: 1.7 });
      if (giap) { b.lop([khep([[c[0] - 11, 88], [c[0] + 9, 88], [c[0] + 10, 116], [c[0] - 11, 116]], 0.4)], { lw: 1.7, bong: 3 }); }
    }
    b.lop([khep([[-26, -50], [26, -50], [30, -34], [20, 6], [24, 34], [-24, 34], [-20, 6], [-30, -34]], 0.55)], { lw: 2.1, bong: 6 });
    if (giap) {
      for (let j = 0; j < 5; j++) for (let i = 0; i < 5 - (j % 2); i++) { const px = -18 + i * 9 + (j % 2) * 4.5; b.lop([`M${px - 4.6},${-8 + j * 8}h9.2v5a4.6,5 0 0 1 -9.2,0Z`], { lw: 0.9 }); }
      b.muc(khep([[-22, -10], [0, -7], [22, -10], [22, -3], [0, 0], [-22, -3]], 0.4));
    } else b.muc([net([[-14, 4], [-12, 16], [-16, 30]], { w: 1.5 }), net([[-4, 8], [-2, 18], [-5, 31]], { w: 1.3 }), net([[8, 4], [12, 18], [8, 31]], { w: 1.5 })]);
    if (loi) { b.lop([tron(0, -24, 11)], { lw: 1.8 }); haoQuang(b, [0, -24], 3, 9, 8, { w: 2 }); b.muc(tron(0, -24, 3)); }
    // đầu
    b.lop([ong([0, -52], 6, [0, -60], 6)], { lw: 1.4 });
    b.lop([khep([[-18, -92], [0, -99], [18, -92], [18, -72], [9, -60], [-9, -60], [-18, -72]], 0.7)], { lw: 2, bong: 5 });
    if (mat) b.muc([khep([[-12, -83], [-4, -81], [-5, -77], [-12, -78]], 0.5), khep([[12, -83], [4, -81], [5, -77], [12, -78]], 0.5), daGiac([[-7, -68], [7, -68], [7, -66], [-7, -66]]), daGiac([[-7.5, -70], [-6, -70], [-6, -61], [-7.5, -61]]), daGiac([[7.5, -70], [6, -70], [6, -61], [7.5, -61]])]);
    if (giap) { b.muc(khep([[-21, -84], [-17, -98], [0, -106], [17, -98], [21, -84], [0, -90]], 0.6)); b.muc([net([[0, -104], [4, -118], [18, -128]], { w: 6, dau: 0.8 }), net([[0, -104], [-2, -118], [6, -132]], { w: 5, dau: 0.8 })]); }
    else b.muc(khep([[-6, -98], [0, -110], [6, -98]], 0.6));
    tay.forEach((t, i) => {
      const s = i ? 1 : -1; const v = [30 * s, -42];
      const e = cong(noi(v, t, 0.5), [8 * s, 2]);
      if (dut && i) { const d = [22, 0]; b.lop([tron(...cong(v, [1, 0]), 7)], { lw: 1.6 }); b.duong(`M${v[0] + 9},${v[1]}h13`, { w: 1.6, cham: "1 5" }); thanh(cong(v, d), 8, cong(e, d), 7); thanh(cong(e, d), 7, cong(t, d), 6); khopCau(cong(e, d), 7); b.lop([tron(...cong(t, d), 8)], { lw: 1.6 }); return; }
      thanh(v, 9, e, 7.5); thanh(e, 7.5, t, 6); khopCau(v, 9); khopCau(e, 7); b.lop([tron(...t, 8)], { lw: 1.7 });
      b.muc([net([[t[0] - 4, t[1] + 1], [t[0] + 4, t[1] + 1]], { w: 1.4 })]);
      if (giap) b.lop([khep([[v[0] - 13, v[1] + 4], [v[0] - 10, v[1] - 12], [v[0] + 10, v[1] - 12], [v[0] + 13, v[1] + 4], [v[0], v[1] + 9]], 0.6)], { lw: 1.7, bong: 4 });
    });
  });
}

/** Lá bùa: đầu phù, thân phù, chân phù. */
export function laPhu(b, x, y, k, kieu, { nghieng: g = 0 } = {}) {
  b.nhom(`translate(${x} ${y}) rotate(${g}) scale(${k})`, () => {
    b.lop([daGiac([[-36, -96], [36, -96], [36, 96], [-36, 96]])], { lw: 1.8, bong: 4 });
    b.duong("M-30,-90H30V90H-30Z", { w: 1.2 });
    const n2 = (p, w = 4) => net(p, { w, dau: 0.6, cuoi: 0.35 });
    b.muc([tron(-13, -78, 2.8), tron(0, -81, 2.8), tron(13, -78, 2.8), n2([[-20, -68], [0, -71], [20, -68]], 4.4)]);
    const xoan = (cx, cy, r, s = 1, w = 3.6) => { const p = []; for (let i = 0; i <= 16; i++) { const a = (i / 16) * Math.PI * 3.2 - Math.PI / 2; const rr = r * (1 - i / 20); p.push([cx + Math.cos(a) * rr * s, cy + Math.sin(a) * rr]); } return net(p, { w, buoc: 3, dau: 0.6, cuoi: 0.4 }); };
    const than = {
      hoa: () => [n2([[0, -68], [-3, -40], [2, -10], [0, 40]], 5), n2([[-4, -44], [-22, -24], [-18, -2], [-6, 6]]), n2([[4, -50], [22, -30], [20, -6], [6, 4]]), n2([[-24, 22], [-12, 8], [0, 20], [12, 8], [24, 22]]), n2([[-20, 38], [-8, 26], [0, 38], [10, 26], [20, 38]])],
      cang: () => [daGiac([[-22, -58], [22, -58], [22, -54.6], [-22, -54.6]]), daGiac([[-22, -58], [-18.6, -58], [-18.6, 0], [-22, 0]]), daGiac([[22, -58], [18.6, -58], [18.6, 0], [22, 0]]), daGiac([[-22, -3], [22, -3], [22, 0.6], [-22, 0.6]]), n2([[0, -68], [0, -30], [0, 44]], 5), n2([[-18, -30], [0, -33], [18, -30]]), n2([[-24, 16], [0, 12], [24, 16]], 5), n2([[-18, 30], [0, 27], [18, 30]], 4.4)],
      hanh: () => [n2([[0, -68], [8, -50], [-6, -30], [8, -10], [-6, 10], [2, 42]], 5), n2([[-6, -46], [-24, -56], [-28, -38]]), n2([[-8, -24], [-26, -32], [-28, -14]]), n2([[8, -36], [26, -46], [28, -26]]), n2([[8, -8], [26, -18], [28, 2]]), n2([[-24, 26], [-6, 18], [10, 30], [26, 20]], 4.4)],
      am: () => [xoan(0, -34, 19), n2([[0, -14], [0, 10], [0, 44]], 5), n2([[-10, 4], [-20, 12], [-10, 24]]), n2([[10, 4], [20, 12], [10, 24]]), n2([[-18, -4], [-29, 13], [-18, 34]], 3.4), n2([[18, -4], [29, 13], [18, 34]], 3.4)],
    }[kieu]();
    b.muc(than);
    b.muc([n2([[-22, 52], [0, 48], [22, 52]], 4.4), n2([[-14, 50], [-20, 66], [-8, 78]]), n2([[14, 50], [20, 66], [8, 78]]), xoan(0, 68, 9, -1, 2.8)]);
  });
}

/** Đồ hình trận pháp nhìn từ trên xuống. */
export function doTran(b, [x, y], R, kieu) {
  const c = [x, y];
  const o = (r, g) => cuc(c, r, g);
  const L = (...p) => `M${p.map((q) => q.map((v) => v.toFixed(1)).join(",")).join("L")}`;
  vong(b, c, R, { w: 2.6 }); vong(b, c, R - 6, { w: 1.1 });
  if (kieu === "tu-linh") {
    const s = [0, 1, 2, 3, 4].map((i) => o(R * 0.76, -90 + i * 72));
    b.duong(`${L(s[0], s[2], s[4], s[1], s[3], s[0])}`, { w: 1.6 });
    for (let i = 0; i < 5; i++) { const p = []; for (let j = 0; j <= 10; j++) p.push(o(R * (0.9 - j * 0.066), -54 + i * 72 + j * 13)); b.ten(p, { w: 3, cham: false }); }
    s.forEach((p) => { b.lop([khep([[p[0] - 8, p[1]], [p[0], p[1] - 12], [p[0] + 8, p[1]], [p[0], p[1] + 10]], 0.2)], { lw: 1.7, bong: 3 }); });
    b.lop([tron(x, y, 13)], { lw: 1.8 }); b.muc(tron(x, y, 5));
  } else if (kieu === "me-tung") {
    batQuai(b, c, R * 0.79, R / 104);
    [0.56, 0.42, 0.28].forEach((r, i) => { const mo = 40 + i * 130; const p = []; for (let g = 0; g <= 300; g += 12) p.push(o(R * r, mo + g)); b.duong(`M${p.map((q) => q.map((v) => v.toFixed(1)).join(",")).join("L")}`, { w: 4.4 - i * 0.6 }); });
    for (const [r1, r2, g] of [[0.42, 0.56, 210], [0.28, 0.42, 100], [0.42, 0.56, 330]]) b.duong(L(o(R * r1, g), o(R * r2, g)), { w: 3 });
    thaiCuc(b, c, R * 0.14);
  } else if (kieu === "ho-son") {
    vong(b, c, R * 0.74, { w: 1.4, cham: "1 6" });
    b.duong(`${L(o(R * 0.74, -90), o(R * 0.74, 0), o(R * 0.74, 90), o(R * 0.74, 180))}Z`, { w: 1.8 });
    b.duong(`${L(o(R * 0.74, -45), o(R * 0.74, 45), o(R * 0.74, 135), o(R * 0.74, 225))}Z`, { w: 1.8 });
    b.lop([tron(x, y, R * 0.44)], { lw: 1.6 });
    nui(b, [[x - R * 0.36, y + 14], [x - R * 0.2, y - 8], [x - R * 0.1, y + 2], [x + 2, y - R * 0.32], [x + R * 0.14, y], [x + R * 0.22, y - 10], [x + R * 0.37, y + 14]], y + R * 0.2, { seed: 3, thuan: 3 });
    for (let i = 0; i < 8; i++) huyet(b, o(R * 0.74, i * 45), 7);
  } else {
    for (let i = 0; i < 12; i++) kiem(b, o(R * 0.36, i * 30), o(R * 0.9, i * 30), { k: R / 190 });
    vong(b, c, R * 0.3, { w: 1.6 }); thaiCuc(b, c, R * 0.2);
  }
}

export const TRANH_BACH_NGHE = {
  "luyen-dan-1": (b) => {
    dat(b, { rong: 176 }); ban(b, 262, 340, 168, 58); thao(b, 206, 338, 0.95); thao(b, 326, 338, 0.85, -1);
    b.lop([khep([[236, 338], [228, 316], [240, 312], [276, 312], [288, 316], [280, 338]], 0.5)], { lw: 1.8, bong: 5 }); b.muc(khep([[232, 314], [258, 309], [284, 314], [258, 320]], 0.8));
    veNguoi(b, nghieng(116, 238, { trai: T([206, 262], { goc: 30 }), phai: T([196, 254], { goc: 14 }) })); b.lop([daGiac([[214, 252], [262, 306], [258, 310], [210, 256]])], { lw: 1.3 });
  },
  "luyen-dan-2": (b) => {
    dat(b, { rong: 180 }); lo(b, 268, 392, 1.12);
    veNguoi(b, ngoiN(88, 336, { trai: T([146, 320]), phai: T([172, 286], { goc: -10 }) }));
    b.nhom("translate(196 282) rotate(20)", () => { b.muc([daGiac([[-20, -2], [4, -2], [4, 2], [-20, 2]])]); b.lop([khep([[2, 0], [12, -20], [34, -25], [42, 0], [34, 25], [12, 20]], 0.7)], { lw: 1.7 }); b.muc([-16, -8, 0, 8, 16].map((v) => net([[6, v * 0.2], [36, v]], { w: 1.4 }))); });
  },
  "luyen-dan-3": (b) => {
    dat(b, { rong: 180 }); lo(b, 200, 396, 1.42, { luaK: 1.3 }); haoQuang(b, [200, 292], 112, 150, 36, { tu: 190, den: 350, w: 2.8 });
    b.ten([[64, 300], [50, 214], [96, 142]], { w: 4 }); b.ten([[336, 300], [350, 214], [304, 142]], { w: 4 });
  },
  "luyen-dan-4": (b) => {
    dat(b, { rong: 180 }); lo(b, 272, 394, 1.02, { luaK: 0, khoi: false, nap: false });
    haoQuang(b, [272, 214], 22, 52, 26, { w: 2.6 }); b.lop([tron(272, 214, 16)], { lw: 2.2, bong: 5 }); b.muc(net([[262, 210], [268, 204], [276, 204]], { w: 2 }));
    veNguoi(b, nghieng(104, 238, { trai: T([196, 190], { goc: -14, kieu: "kiem" }), phai: T([124, 246], { goc: 60 }) }), { mat: "mo" });
    b.ten([[272, 288], [270, 268], [272, 246]], { cham: true, w: 3 });
  },

  "luyen-khi-cu-1": (b) => {
    nui(b, [[180, 404], [220, 210], [262, 250], [316, 108], [360, 190], [424, 150]], 405, { seed: 14, thuan: 7, lw: 2.2, w: 2.4 }); dat(b, { x: 150, rong: 140 });
    veNguoi(b, nghieng(116, 238, { nga: 4, trai: T([204, 210], { goc: 20 }), phai: T([180, 98], { be: 1, goc: -50, kieu: "nam" }) }), { mat: "mo" }); bua(b, [188, 88], -48, 0.86);
    quang(b, 214, 402, 1); quang(b, 254, 408, 0.8); haoQuang(b, [240, 206], 6, 22, 9, { tu: 120, den: 260, w: 2.8 });
  },
  "luyen-khi-cu-2": (b) => {
    dat(b, { rong: 180 }); lua(b, 270, 392, 2.5, 1.2);
    b.lop([khep([[228, 236], [232, 270], [252, 288], [288, 288], [308, 270], [312, 236]], 0.5)], { lw: 2.2, bong: 7 }); b.muc(khep([[226, 238], [270, 230], [314, 238], [270, 247]], 0.8)); quang(b, 262, 240, 0.9); quang(b, 288, 241, 0.6);
    veNguoi(b, nghieng(96, 238, { trai: T([192, 190], { goc: 10, kieu: "long" }), phai: T([190, 210], { goc: 6, kieu: "long" }) }));
    b.muc([net([[262, 206], [272, 186], [260, 166], [270, 142]], { w: 3 }), net([[284, 206], [294, 182], [282, 164]], { w: 2.6 })]);
  },
  "luyen-khi-cu-3": (b) => {
    dat(b, { rong: 180 }); de(b, 262, 402); kiem(b, [196, 338], [336, 338], { k: 0.86 }); haoQuang(b, [262, 330], 10, 44, 16, { tu: 200, den: 340, w: 3 });
    veNguoi(b, nghieng(120, 240, { nga: 8, trai: T([200, 316], { be: 1, goc: 40, kieu: "nam" }), phai: T([188, 108], { be: 1, goc: -50, kieu: "nam" }) }), { mat: "mo" }); bua(b, [196, 98], -48, 1);
    b.ten([[296, 96], [318, 176], [300, 268]], { w: 4 });
  },
  "luyen-khi-cu-4": (b) => {
    dat(b, { rong: 170 }); haoQuang(b, [200, 100], 40, 74, 28, { w: 2.6 });
    veNguoi(b, { hong: [200, 330], ngoi: true, dauTruoc: false, trai: T([158, 212], { be: -1, goc: -58, kieu: "kiem" }), phai: { co: [242, 212], be: 1, goc: -122, kieu: "kiem", lat: 1 } });
    kiem(b, [124, 100], [282, 100], { k: 0.98 }); b.ten([[148, 178], [150, 156], [166, 124]], { cham: true, w: 3 }); b.ten([[252, 178], [250, 156], [234, 124]], { cham: true, w: 3 });
  },

  "khoi-loi-1": (b) => {
    dat(b, { rong: 180 }); ban(b, 250, 332, 210, 66);
    b.lop([ong([206, 316], 12, [262, 316], 10)], { lw: 1.8, bong: 5 }); b.lop([tron(280, 316, 10)], { lw: 1.7 }); b.muc(tron(280, 316, 3.4)); b.lop([ong([300, 318], 9, [338, 318], 7)], { lw: 1.8, bong: 4 }); b.muc([net([[204, 312], [232, 310], [258, 313]], { w: 1.4 })]);
    b.muc([net([[196, 396], [206, 386], [220, 392], [230, 384]], { w: 2.4 }), net([[250, 402], [262, 392], [272, 398]], { w: 2.2 })]);
    veNguoi(b, nghieng(96, 238, { trai: T([184, 290], { goc: 40 }), phai: T([190, 268], { goc: 34, kieu: "nam" }) })); b.lop([daGiac([[190, 272], [218, 300], [214, 305], [186, 278]])], { lw: 1.3 });
  },
  "khoi-loi-2": (b) => { dat(b, { rong: 180 }); mocNhan(b, 200, 246, 1.18, { dut: true, tay: [[-46, 28], [44, 28]] }); b.ten([[326, 150], [300, 158], [276, 176]], { cham: true, w: 3 }); },
  "khoi-loi-3": (b) => {
    dat(b, { rong: 180 }); mocNhan(b, 288, 260, 1.04, { loi: false }); b.lop([tron(288, 235, 14)], { lw: 2 }); b.muc(tron(288, 235, 10));
    haoQuang(b, [214, 226], 14, 32, 16, { w: 2.4 }); b.lop([khep([[204, 226], [214, 213], [224, 226], [214, 239]], 0.15)], { lw: 1.8, bong: 4 });
    veNguoi(b, nghieng(88, 238, { trai: T([176, 236], { goc: -6 }), phai: T([170, 240], { goc: -4 }) })); b.ten([[238, 224], [252, 222], [268, 230]], { w: 3 });
  },
  "khoi-loi-4": (b) => {
    dat(b, { rong: 180 }); mocNhan(b, 302, 268, 0.98, { tay: [[-52, -78], [50, 6]] });
    veNguoi(b, nghieng(92, 238, { trai: T([178, 160], { goc: -16, kieu: "kiem" }), phai: T([180, 196], { goc: 0, kieu: "kiem" }) }), { mat: "mo" });
    b.duong("M210,152C232,150 238,168 250,188M212,196C236,196 252,210 272,222M210,152C252,132 274,150 298,168M212,196C250,236 270,262 286,300", { w: 1.6, cham: "1 4" });
  },

  "che-phu-1": (b) => {
    dat(b, { rong: 180 }); ban(b, 254, 344, 200, 56);
    b.lop([khep([[196, 342], [192, 326], [228, 326], [224, 342]], 0.4)], { lw: 1.7, bong: 4 }); b.muc(khep([[192, 327], [210, 322], [228, 327], [210, 331]], 0.8)); b.lop([daGiac([[252, 342], [262, 318], [330, 318], [336, 342]])], { lw: 1.6 }); b.muc([daGiac([[274, 340], [278, 320], [280, 320], [276, 340]]), daGiac([[302, 340], [303, 320], [305, 320], [304, 340]])]);
    veNguoi(b, ngoiN(94, 332, { trai: T([182, 306], { goc: 20 }), phai: T([190, 292], { goc: 60, kieu: "nam" }) })); b.lop([daGiac([[199, 296], [206, 296], [208, 326], [200, 326]])], { lw: 1.4 }); b.ten([[178, 258], [204, 244], [226, 262]], { w: 3 });
  },
  "che-phu-2": (b) => {
    dat(b, { rong: 180 }); ban(b, 254, 344, 200, 56);
    b.lop([daGiac([[214, 342], [226, 326], [330, 326], [336, 342]])], { lw: 1.6 }); b.muc([net([[236, 336], [248, 330], [258, 337], [270, 330], [284, 336]], { w: 2.6 })]);
    veNguoi(b, ngoiN(94, 332, { trai: T([196, 320], { goc: 20 }), phai: T([196, 264], { goc: 14, kieu: "nam" }) })); b.lop([daGiac([[206, 216], [211, 215], [223, 300], [217, 301]])], { lw: 1.3 }); b.muc(khep([[215, 300], [225, 299], [226, 316], [223, 330], [217, 316]], 0.7));
  },
  "che-phu-3": (b) => {
    haoQuang(b, [200, 224], 128, 186, 44, { w: 2.6 }); laPhu(b, 200, 224, 1.42, "hoa");
  },
  "che-phu-4": (b) => {
    dat(b); veNguoi(b, { hong: [142, 240], dauBen: 1, nga: 3, chanTrai: { co: [104, 390], be: 1, mui: -0.5 }, chanPhai: { co: [188, 390], be: -1, mui: 0.9 }, trai: T([112, 214], { kieu: "kiem", goc: 20 }), phai: { co: [250, 142], be: 1, kieu: "kiem", goc: -8 } }, { mat: "mo" });
    laPhu(b, 316, 126, 0.42, "hoa", { nghieng: 12 }); lua(b, 326, 84, 0.8); b.muc([net([[268, 172], [284, 180], [300, 176]], { w: 2.6 }), net([[262, 188], [280, 198], [298, 194]], { w: 2.2 })]);
  },

  "tran-phap-1": (b) => {
    nui(b, [[0, 300], [60, 200], [108, 252], [170, 140], [226, 246], [290, 178], [340, 250], [400, 214]], 330, { seed: 31, thuan: 6 }); dat(b, { rong: 170 });
    veNguoi(b, nghieng(150, 238, { trai: T([232, 216], { goc: 0 }), phai: T([226, 222], { goc: -4 }) }), { mat: "mo" });
    b.lop([khep([[232, 218], [262, 208], [292, 218], [262, 229]], 0.95)], { lw: 1.8 }); b.muc([daGiac([[248, 217], [262, 214.6], [280, 219], [262, 220]]), tron(262, 217.6, 2.4)]); b.ten([[300, 214], [326, 206], [352, 212]], { cham: true, w: 3 });
  },
  "tran-phap-2": (b) => {
    dat(b, { rong: 186, co: false });
    b.nhom("translate(200 356) scale(1 .3)", () => { vong(b, [0, 0], 172, { w: 3 }); vong(b, [0, 0], 122, { w: 2, cham: "1 8" }); batQuai(b, [0, 0], 146, 1.3); });
    co(b, 66, 324, 0.72); co(b, 334, 324, 0.72, -1); co(b, 40, 372, 0.9);
    veNguoi(b, { hong: [236, 222], dauBen: 1, nga: 8, chanTrai: { co: [204, 366], be: 1, mui: -0.4 }, chanPhai: { co: [268, 372], be: -1, mui: 0.7 }, trai: T([196, 226], { goc: 70 }), phai: { co: [300, 252], be: -1, kieu: "nam", goc: 30 } }); co(b, 306, 400, 1.6);
  },
  "tran-phap-3": (b) => { doTran(b, [200, 220], 176, "tu-linh"); },
  "tran-phap-4": (b) => {
    b.nhom("translate(200 372) scale(1 .26)", () => { vong(b, [0, 0], 182, { w: 3.4 }); vong(b, [0, 0], 160, { w: 2 }); batQuai(b, [0, 0], 136, 1.4); });
    b.duong("M18,372C18,150 100,64 200,64C300,64 382,150 382,372", { w: 2.4 }); b.duong("M34,372C36,166 112,82 200,82C288,82 364,166 366,372", { w: 1.6, cham: "1 7" });
    veNguoi(b, { hong: [200, 336], ngoi: true, trai: T([182, 274], { goc: -66, kieu: "kiem" }), phai: { co: [218, 274], be: -1, goc: -114, kieu: "kiem", lat: 1 } });
    for (const g of [-150, -120, -90, -60, -30]) { const p = cuc([200, 250], 190, g); haoQuang(b, p, 2, 13, 8, { w: 2 }); }
  },
};
void may; void tung; void trang; void da; void mayDen; void set; void xoay; void cong_mem;
