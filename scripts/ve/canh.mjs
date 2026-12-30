// Cảnh vật và đạo cụ: kiếm, lò đan, lửa, sét, núi, tùng, trăng...
import { P, cong, tru, donVi, phap, nhan, noi, net, khep, daGiac, tron, ong, xoay, hatNgauNhien, cong_mem } from "./muc.mjs";

const gocDo = (g) => (g * Math.PI) / 180;
export const cuc = (tam, r, g) => [tam[0] + r * Math.cos(gocDo(g)), tam[1] + r * Math.sin(gocDo(g))];

export function haoQuang(b, tam, r1, r2, so = 24, { w = 2, tu = 0, den = 360, xen = true } = {}) {
  const v = [];
  for (let i = 0; i < so; i++) {
    const g = tu + ((den - tu) * i) / (den - tu === 360 ? so : so - 1);
    const d = xen && i % 2 ? r1 + (r2 - r1) * 0.55 : r2;
    v.push(net([cuc(tam, r1, g), cuc(tam, (r1 + d) / 2, g), cuc(tam, d, g)], { w, dau: 0.9, cuoi: 0.1, buoc: 4 }));
  }
  b.muc(v);
}

export function vong(b, tam, r, o = {}) {
  b.duong(tron(...tam, r), { w: 1.6, ...o });
}

export function kiem(b, a, dau, { k = 1, vo = false } = {}) {
  const g = (Math.atan2(dau[1] - a[1], dau[0] - a[0]) * 180) / Math.PI;
  const L = Math.hypot(dau[0] - a[0], dau[1] - a[1]) / k;
  b.nhom(`translate(${P(...a)}) rotate(${g.toFixed(1)}) scale(${k})`, () => {
    if (vo) {
      b.lop([daGiac([[30, -5.5], [L - 6, -4.6], [L, 0], [L - 6, 4.6], [30, 5.5]])], { lw: 1.5, bong: 2.4 });
      b.muc([daGiac([[52, -5.4], [58, -5.3], [58, 5.3], [52, 5.4]]), daGiac([[L - 34, -5], [L - 28, -5], [L - 28, 5], [L - 34, 5]])]);
    } else {
      b.lop([daGiac([[28, -5], [L - 13, -3.8], [L, 0], [L - 13, 3.8], [28, 5]])], { lw: 1.4 });
      b.muc([daGiac([[29, 0.2], [L - 6, 0.2], [L - 13, 3], [29, 4]])]);
    }
    b.muc([khep([[23, -11], [29, -9], [30, 0], [29, 9], [23, 11], [25, 0]], 0.7), daGiac([[2, -3.2], [24, -3.2], [24, 3.2], [2, 3.2]])]);
    b.trang([7, 12, 17].map((x) => daGiac([[x, -3], [x + 1.4, -3], [x + 3, 3], [x + 1.6, 3]])));
    b.lop([tron(-1, 0, 4.6)], { lw: 1.4 });
    b.muc([net([[-5, 0], [-15, 5], [-17, 17]], { w: 2 }), ...[-3, 0, 3].map((x) => net([[-17 + x * 0.4, 16], [-17 + x, 24], [-17 + x * 1.3, 32]], { w: 1.9, dau: 0.8 }))]);
  });
}

export function lua(b, x, y, k = 1, rong = 1) {
  const q = (px, py) => [x + px * k * rong, y + py * k];
  b.lop([khep([q(0, 0), q(-17, -7), q(-20, -24), q(-13, -36), q(-11, -26), q(-6, -44), q(2, -62), q(4, -46), q(11, -34), q(13, -44), q(20, -26), q(17, -8)], 0.95)], { lw: 1.5 });
  b.muc([khep([q(0, -3), q(-10, -9), q(-10, -21), q(-4, -29), q(0, -40), q(4, -28), q(10, -20), q(9, -8)], 0.95)]);
  b.trang([khep([q(0, -5), q(-4.6, -9), q(-4, -16), q(0, -23), q(4, -15), q(4.4, -9)], 0.9)]);
}

export function set(b, pts, w = 9) {
  const N = pts.length - 1;
  const ve = [[], []];
  pts.forEach((p, i) => {
    const h1 = donVi(tru(pts[Math.max(1, i)], pts[Math.max(0, i - 1)]));
    const h2 = donVi(tru(pts[Math.min(N, i + 1)], pts[Math.min(N - 1, i)]));
    const q = donVi(phap(cong(h1, h2)));
    const mo = Math.min(1.9, 1 / Math.max(0.45, Math.abs(q[0] * -h1[1] + q[1] * h1[0])));
    const r = (w / 2) * (1 - i / N) * mo;
    ve[0].push(cong(p, nhan(q, r)));
    ve[1].unshift(cong(p, nhan(q, -r)));
  });
  b.muc(daGiac([...ve[0], ...ve[1]]));
}

export function mayDen(b, x, y, k = 1) {
  const q = (px, py) => [x + px * k, y + py * k];
  const v = [q(-92, 10), q(-86, -12), q(-62, -16), q(-50, -36), q(-22, -38), q(-6, -24), q(12, -40), q(40, -34), q(52, -16), q(82, -14), q(94, 8), q(66, 20), q(30, 14), q(4, 24), q(-30, 16), q(-62, 22)];
  b.muc(khep(v, 1));
  const xoan = (cx, cy, r, s) => {
    const p = [];
    for (let i = 0; i <= 18; i++) {
      const g = (i / 18) * Math.PI * 3 + Math.PI;
      const rr = r * (1 - i / 21);
      p.push(q(cx + Math.cos(g) * rr * s, cy + Math.sin(g) * rr));
    }
    return net(p, { w: 2.6 * Math.sqrt(k), buoc: 2, dau: 0.6 });
  };
  b.trang([xoan(-56, 0, 13, 1), xoan(-24, -14, 15, 1), xoan(18, -12, 17, -1), xoan(58, 2, 13, -1), net([q(-80, 12), q(-50, 14), q(-24, 8)], { w: 2.2 }), net([q(-8, 12), q(20, 8), q(40, 6)], { w: 2.2 })]);
}

/** Dãy núi có nét thuân (vân đá). */
export function nui(b, dinh, day, { seed = 4, thuan = 5, lw = 1.8, w = 1.8 } = {}) {
  // dinh: các điểm sống núi, day: y chân núi
  const r = hatNgauNhien(seed);
  const p = [];
  dinh.forEach((d, i) => {
    p.push(d);
    const e = dinh[i + 1];
    if (e) {
      const so = 3;
      for (let k = 1; k < so; k++) {
        const m = noi(d, e, k / so);
        p.push([m[0] + (r() - 0.5) * 6, m[1] + (r() - 0.5) * 8]);
      }
    }
  });
  b.lop([daGiac([[p[0][0], day], ...cong_mem(p, 3), [p[p.length - 1][0], day]])], { lw });
  const v = [];
  dinh.forEach((d, i) => {
    if (i === 0 || i === dinh.length - 1) return;
    const la = d[1] < dinh[i - 1][1] && d[1] <= dinh[i + 1][1];
    if (!la) return;
    const cao = day - d[1];
    for (let k = 0; k < thuan; k++) {
      const x0 = d[0] + 2 + k * 2.4;
      const y0 = d[1] + 6 + k * cao * 0.09;
      v.push(net([[x0, y0], [x0 + 5 + r() * 6, y0 + cao * (0.14 + r() * 0.1)], [x0 + 4 + r() * 14, y0 + cao * (0.3 + r() * 0.2)]], { w, dau: 0.6, seed: k }));
      if (k < 2) v.push(net([[d[0] - 3 - k * 5, d[1] + 12 + k * 12], [d[0] - 9 - k * 6, d[1] + cao * 0.3 + k * 10]], { w: w * 0.7, seed: k }));
    }
  });
  b.muc(v);
}

export function trang(b, x, y, r = 24, { mat = false } = {}) {
  b.lop([tron(x, y, r)], { lw: 1.5 });
  if (mat) haoQuang(b, [x, y], r + 6, r + 16, 20, { w: 2.2 });
}

/** Cành tùng vươn ra từ mép tranh. */
export function tung(b, x, y, k = 1, dao = 1) {
  const q = (px, py) => [x + px * k * dao, y + py * k];
  b.muc([net([q(-10, 34), q(14, 22), q(40, 24), q(66, 12), q(98, 14)], { w: 8 * k, dau: 1, cuoi: 0.25 }), net([q(38, 24), q(54, 34), q(72, 36)], { w: 4 * k, dau: 0.9 }), net([q(16, 23), q(26, 6), q(40, 0)], { w: 4 * k, dau: 0.9 })]);
  for (const [cx, cy, r] of [[44, -4, 17], [78, 6, 18], [104, 10, 15], [78, 34, 15], [18, 6, 13]]) {
    const v = [];
    for (let i = 0; i <= 12; i++) {
      const g = 180 + i * 15;
      v.push(net([q(cx, cy), q(cx + Math.cos(gocDo(g)) * r, cy + Math.sin(gocDo(g)) * r)], { w: 1.8, dau: 0.8, cuoi: 0.3, buoc: 3 }));
    }
    b.lop([khep([q(cx - r - 1, cy + 2), q(cx - r * 0.7, cy - r * 0.75), q(cx, cy - r - 2), q(cx + r * 0.7, cy - r * 0.75), q(cx + r + 1, cy + 2)], 0.9)], { lw: 0.6 });
    b.muc(v);
  }
}

export function da(b, x, y, k = 1) {
  const q = (px, py) => [x + px * k, y + py * k];
  b.lop([khep([q(-48, 0), q(-46, -20), q(-28, -38), q(-4, -44), q(18, -34), q(40, -26), q(50, 0)], 0.6)], { bong: 7, lw: 2 });
  b.muc([net([q(-28, -36), q(-20, -20), q(-26, -4)], { w: 2 }), net([q(-4, -42), q(6, -26), q(0, -12)], { w: 2 }), net([q(18, -32), q(22, -18), q(34, -10)], { w: 1.8 })]);
}

/** Lò luyện đan ba chân, có quẻ trên thân. */
export function lo(b, x, y, k = 1, { luaK = 1, khoi = true, nap = true } = {}) {
  const q = (px, py) => [x + px * k, y + py * k];
  if (luaK) {
    lua(b, ...q(-22, 4), 0.62 * k * luaK);
    lua(b, ...q(22, 4), 0.62 * k * luaK);
    lua(b, ...q(0, 6), 0.8 * k * luaK);
  }
  for (const s of [-1, 1]) b.lop([khep([q(34 * s, -44), q(50 * s, -30), q(46 * s, -8), q(53 * s, 6), q(40 * s, 6), q(36 * s, -10), q(24 * s, -30)], 0.7)], { lw: 1.7, bong: 3 });
  b.lop([khep([q(-52, -84), q(-60, -62), q(-46, -36), q(-20, -26), q(20, -26), q(46, -36), q(60, -62), q(52, -84)], 0.8)], { bong: 7, lw: 2.2 });
  b.muc(khep([q(-56, -80), q(0, -73), q(56, -80), q(57, -72), q(0, -64), q(-57, -72)], 0.5));
  // quẻ ly
  for (const [i, dut] of [[0, 0], [1, 1], [2, 0]]) {
    const yy = -56 + i * 7;
    if (dut) b.muc([daGiac([q(-15, yy), q(-3, yy), q(-3, yy + 3.6), q(-15, yy + 3.6)]), daGiac([q(3, yy), q(15, yy), q(15, yy + 3.6), q(3, yy + 3.6)])]);
    else b.muc(daGiac([q(-15, yy), q(15, yy), q(15, yy + 3.6), q(-15, yy + 3.6)]));
  }
  for (const s of [-1, 1]) {
    b.lop([khep([q(50 * s, -86), q(50 * s, -106), q(66 * s, -108), q(68 * s, -86)], 0.5)], { lw: 1.6 });
    b.muc(khep([q(55 * s, -88), q(55 * s, -101), q(62 * s, -102), q(63 * s, -88)], 0.5));
  }
  b.lop([khep([q(-56, -84), q(0, -77), q(56, -84), q(54, -92), q(0, -86), q(-54, -92)], 0.5)], { lw: 1.6 });
  if (nap) {
    b.lop([khep([q(-44, -91), q(-36, -108), q(-14, -119), q(14, -119), q(36, -108), q(44, -91), q(0, -85)], 0.7)], { bong: 6, lw: 2 });
    b.lop([khep([q(-7, -119), q(-9, -127), q(0, -137), q(9, -127), q(7, -119)], 0.9)], { lw: 1.6 });
    b.muc([tron(...q(-20, -101), 3 * k), tron(...q(0, -99), 3 * k), tron(...q(20, -101), 3 * k)]);
  }
  if (khoi) {
    const kh = (dx, s) => net([q(dx, -140), q(dx + 9 * s, -156), q(dx - 5 * s, -172), q(dx + 8 * s, -190), q(dx + 2 * s, -206)], { w: 3 * Math.sqrt(k), dau: 0.4 });
    b.muc([kh(-9, 1), kh(9, -1)]);
  }
}

export function ban(b, x, y, rong = 130, cao = 40) {
  b.lop([daGiac([[x - rong / 2 + 12, y + 8], [x - rong / 2 + 22, y + 8], [x - rong / 2 + 16, y + cao], [x - rong / 2 + 4, y + cao]]), daGiac([[x + rong / 2 - 12, y + 8], [x + rong / 2 - 22, y + 8], [x + rong / 2 - 16, y + cao], [x + rong / 2 - 4, y + cao]])], { lw: 1.7, bong: 3 });
  b.lop([khep([[x - rong / 2 - 6, y - 2], [x - rong / 2, y + 9], [x + rong / 2, y + 9], [x + rong / 2 + 6, y - 2]], 0.25)], { lw: 2 });
  b.muc([net([[x - rong / 2 + 8, y + 4.5], [x, y + 5.5], [x + rong / 2 - 12, y + 4]], { w: 1.5 })]);
}

export function co(b, x, y, k = 1, dao = 1) {
  const q = (px, py) => [x + px * k * dao, y + py * k];
  // cờ lệnh tam giác viền răng cưa
  const canh = [];
  const A = [2, -78], B = [58, -56], C = [2, -34];
  const rang = (p1, p2, so) => { for (let i = 0; i < so; i++) { const m = noi(p1, p2, (i + 0.5) / so); const s1 = noi(p1, p2, i / so); canh.push(q(...s1), q(m[0] + 3.4, m[1] + (p2[1] > p1[1] && p2[0] > p1[0] ? -5 : 5))); } };
  rang(A, B, 5); rang(B, C, 5); canh.push(q(...C));
  b.muc(daGiac(canh));
  b.lop([daGiac([q(3, -74), q(48, -56), q(3, -38)])], { lw: 0.8 });
  b.muc([net([q(8, -62), q(20, -57), q(33, -57)], { w: 2.4 }), net([q(8, -54), q(18, -51), q(26, -52)], { w: 2.2 }), net([q(8, -47), q(14, -45), q(18, -46)], { w: 2 })]);
  b.muc([daGiac([q(-1.8, 2), q(-1.8, -84), q(1.8, -84), q(1.8, 2)]), khep([q(-3.8, -83), q(0, -97), q(3.8, -83)], 0.4)]);
}

/** Vòng bát quái. */
export function batQuai(b, tam, r, k = 1) {
  const que = [[1, 1, 1], [1, 1, 0], [0, 1, 0], [1, 0, 0], [0, 0, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1]];
  que.forEach((h, i) => {
    const g = -90 + i * 45;
    h.forEach((v, j) => {
      const rr = r + (j - 1) * 7 * k;
      const t = cuc(tam, rr, g);
      const o = (x, y) => cong(t, xoay([x * k, y * k], g + 90));
      if (v) b.muc(daGiac([o(-13, -2), o(13, -2), o(13, 2), o(-13, 2)]));
      else b.muc([daGiac([o(-13, -2), o(-2.6, -2), o(-2.6, 2), o(-13, 2)]), daGiac([o(2.6, -2), o(13, -2), o(13, 2), o(2.6, 2)])]);
    });
  });
}

export function thaiCuc(b, [x, y], r) {
  b.lop([tron(x, y, r)], { lw: 1.6 });
  b.muc(`M${P(x, y - r)}A${r},${r} 0 0 1 ${P(x, y + r)}A${r / 2},${r / 2} 0 0 1 ${P(x, y)}A${r / 2},${r / 2} 0 0 0 ${P(x, y - r)}Z`);
  b.trang(tron(x, y + r / 2, r / 7));
  b.muc(tron(x, y - r / 2, r / 7));
}

/** Điểm huyệt hoặc khí điểm. */
export function huyet(b, p, r = 5) {
  b.lop([tron(...p, r)], { lw: 1.6 });
  b.muc(tron(...p, r * 0.42));
}

export function nuoc(b, x, y, rong, hang = 3) {
  for (let j = 0; j < hang; j++) {
    const v = [];
    const n = Math.round(rong / 26);
    for (let i = 0; i < n; i++) {
      const x0 = x - rong / 2 + (i + (j % 2) * 0.5) * 26;
      v.push(net([[x0, y + j * 8], [x0 + 8, y + j * 8 - 4], [x0 + 17, y + j * 8]], { w: 1.7, dau: 0.5, buoc: 4 }));
    }
    b.muc(v);
  }
}

export { ong, tron, net, khep, daGiac, noi, nhan };
