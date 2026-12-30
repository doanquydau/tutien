// Bút mực: các nét cơ bản để dựng tranh khắc gỗ đen trắng bằng SVG thuần.

export const MAU = {
  giay: { muc: "#1a1a18", nen: "#f4f0e4" }, // mực đen trên giấy
  bia: { muc: "#ebe6d6", nen: "#1b1c1b" }, // bản dập bia: nét trắng trên nền đen
};

const n = (v) => (Math.round(v * 10) / 10).toString();
export const P = (x, y) => `${n(x)},${n(y)}`;

export function hatNgauNhien(seed = 7) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const cong = (a, b) => [a[0] + b[0], a[1] + b[1]];
export const tru = (a, b) => [a[0] - b[0], a[1] - b[1]];
export const nhan = (a, k) => [a[0] * k, a[1] * k];
export const dai = (a) => Math.hypot(a[0], a[1]);
export const donVi = (a) => {
  const d = dai(a) || 1;
  return [a[0] / d, a[1] / d];
};
export const noi = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
export const phap = (a) => [-a[1], a[0]];
export const xoay = (p, do_, tam = [0, 0]) => {
  const r = (do_ * Math.PI) / 180;
  const [x, y] = tru(p, tam);
  return [tam[0] + x * Math.cos(r) - y * Math.sin(r), tam[1] + x * Math.sin(r) + y * Math.cos(r)];
};

/** Đường cong mềm đi qua các điểm (Catmull-Rom), trả về chuỗi điểm dày. */
export function cong_mem(pts, buoc = 8) {
  if (pts.length < 3) {
    const [a, b] = pts;
    return Array.from({ length: buoc + 1 }, (_, i) => noi(a, b, i / buoc));
  }
  const ra = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    for (let k = 0; k < buoc; k++) {
      const t = k / buoc;
      const t2 = t * t;
      const t3 = t2 * t;
      ra.push(
        [0, 1].map(
          (c) =>
            0.5 *
            (2 * p1[c] +
              (-p0[c] + p2[c]) * t +
              (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 +
              (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * t3),
        ),
      );
    }
  }
  ra.push(pts[pts.length - 1]);
  return ra;
}

/** Một nét bút có đậm nhạt: vào nét, giữa nét, thu bút. */
export function net(pts, { w = 2, dau = 0.35, cuoi = 0.12, rung = 0.12, seed = 3, buoc = 7 } = {}) {
  const r = hatNgauNhien(seed + Math.round(pts[0][0] * 13 + pts[0][1] * 7));
  const c = cong_mem(pts, buoc);
  const N = c.length - 1;
  const trai = [];
  const phai = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const h = donVi(tru(c[Math.min(N, i + 1)], c[Math.max(0, i - 1)]));
    const q = phap(h);
    const than = t < 0.3 ? dau + (1 - dau) * Math.sin((t / 0.3) * (Math.PI / 2)) : 1 - (1 - cuoi) * ((t - 0.3) / 0.7) ** 1.7;
    const be = (w / 2) * than * (1 + (r() - 0.5) * 2 * rung);
    trai.push(cong(c[i], nhan(q, be)));
    phai.push(cong(c[i], nhan(q, -be)));
  }
  const v = [...trai, ...phai.reverse()];
  return `M${v.map((p) => P(...p)).join("L")}Z`;
}

/** Hình khép kín mềm qua các điểm. */
export function khep(pts, k = 1) {
  const N = pts.length;
  let d = `M${P(...pts[0])}`;
  for (let i = 0; i < N; i++) {
    const p0 = pts[(i - 1 + N) % N];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % N];
    const p3 = pts[(i + 2) % N];
    const a = cong(p1, nhan(tru(p2, p0), k / 6));
    const b = cong(p2, nhan(tru(p3, p1), -k / 6));
    d += `C${P(...a)} ${P(...b)} ${P(...p2)}`;
  }
  return `${d}Z`;
}
export const daGiac = (pts) => `M${pts.map((p) => P(...p)).join("L")}Z`;

export const tron = (x, y, r) => `M${P(x - r, y)}a${n(r)},${n(r)} 0 1 0 ${n(2 * r)},0a${n(r)},${n(r)} 0 1 0 ${n(-2 * r)},0Z`;

/** Ống thuôn nối hai khớp, hai đầu tròn. */
export function ong(a, ra, b, rb) {
  const d = dai(tru(b, a));
  if (d <= Math.abs(ra - rb) + 0.01) return ra > rb ? tron(...a, ra) : tron(...b, rb);
  const goc = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const lech = Math.acos((ra - rb) / d);
  const o = (p, r, g) => [p[0] + r * Math.cos(g), p[1] + r * Math.sin(g)];
  const a1 = o(a, ra, goc + lech);
  const a2 = o(a, ra, goc - lech);
  const b1 = o(b, rb, goc + lech);
  const b2 = o(b, rb, goc - lech);
  const lonA = 2 * Math.PI - 2 * lech > Math.PI ? 1 : 0;
  const lonB = 2 * lech > Math.PI ? 1 : 0;
  return `M${P(...a1)}A${n(ra)},${n(ra)} 0 ${lonA} 1 ${P(...a2)}L${P(...b2)}A${n(rb)},${n(rb)} 0 ${lonB} 1 ${P(...b1)}Z`;
}

/** Khớp giữa của tay hoặc chân khi biết hai đầu (bẻ sang trái hoặc phải). */
export function khop(a, b, l1, l2, be) {
  const v = tru(b, a);
  let d = dai(v);
  const max = (l1 + l2) * 0.998;
  const min = Math.abs(l1 - l2) + 1;
  const u = donVi(v);
  if (d > max) d = max;
  if (d < min) d = min;
  const dich = cong(a, nhan(u, d));
  const x = (d * d + l1 * l1 - l2 * l2) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  return { giua: cong(cong(a, nhan(u, x)), nhan(phap(u), h * be)), cuoi: dich };
}

/** Bảng vẽ: gom lớp, tự đánh số mặt nạ. */
export class BangVe {
  constructor(w, h, mau = MAU.giay) {
    this.w = w;
    this.h = h;
    this.mau = mau;
    this.dem = 0;
    this.defs = [];
    this.than = [];
  }
  id() {
    return `m${this.dem++}`;
  }
  them(s) {
    this.than.push(s);
    return this;
  }
  /** Lớp vải: viền hợp khối, bóng gạch chéo phía khuất sáng. */
  lop(ds, { lw = 2.1, to, bong = 0, goc = 38, day = 3.4 } = {}) {
    const { muc, nen } = this.mau;
    const d = ds.join("");
    if (this.nhat) return this.them(`<path d="${d}" fill="${nen}" stroke="${muc}" stroke-width="1.7" stroke-dasharray="1.2 5" stroke-linecap="round"/>`);
    this.them(`<path d="${d}" fill="${muc}" stroke="${muc}" stroke-width="${lw * 2}" stroke-linejoin="round"/>`);
    this.them(`<path d="${d}" fill="${to ?? nen}" transform="translate(-.45 -.55)"/>`);
    if (bong) {
      const m = this.id();
      const p = this.id();
      this.defs.push(
        `<mask id="${m}" maskUnits="userSpaceOnUse" x="0" y="0" width="${this.w}" height="${this.h}"><path d="${d}" fill="#fff"/><path d="${d}" fill="#000" transform="translate(${-bong} ${-bong * 0.7})"/></mask>`,
        `<pattern id="${p}" width="${day}" height="${day}" patternUnits="userSpaceOnUse" patternTransform="rotate(${goc})"><path d="M0,0H${day}" stroke="${muc}" stroke-width="1.5"/></pattern>`,
      );
      this.them(`<path d="${d}" fill="url(#${p})" mask="url(#${m})"/>`);
    }
    return this;
  }
  muc(ds) {
    const d = Array.isArray(ds) ? ds.join("") : ds;
    return this.them(`<path d="${d}" fill="${this.mau.muc}"${this.nhat ? ' opacity=".16"' : ""}/>`);
  }
  trang(ds) {
    const d = Array.isArray(ds) ? ds.join("") : ds;
    return this.them(`<path d="${d}" fill="${this.mau.nen}"/>`);
  }
  duong(d, { w = 1.6, cham, mo } = {}) {
    return this.them(
      `<path d="${d}" fill="none" stroke="${this.mau.muc}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${cham ? ` stroke-dasharray="${cham}"` : ""}${mo ? ` opacity="${mo}"` : ""}/>`,
    );
  }
  /** Vá vải: tô nền trong vùng tròn để xoá đường ráp ở vai. */
  va(d, tam, r) {
    const c = this.id();
    this.defs.push(`<clipPath id="${c}"><path d="${tron(...tam, r)}"/></clipPath>`);
    return this.them(`<path d="${d}" fill="${this.mau.nen}" clip-path="url(#${c})" transform="translate(-.45 -.55)"/>`);
  }
  nhom(bien, ve) {
    const cu = this.than;
    this.than = [];
    ve();
    const trong = this.than.join("");
    this.than = cu;
    return this.them(`<g transform="${bien}">${trong}</g>`);
  }
  /** Mũi tên chỉ hướng động tác. */
  ten(pts, { w = 3, cham = false } = {}) {
    const c = cong_mem(pts, 10);
    const b = c[c.length - 1];
    const a = c[c.length - 5];
    const u = donVi(tru(b, a));
    const q = phap(u);
    const goc = tru(b, nhan(u, 11));
    if (cham) this.duong(`M${c.slice(0, -2).map((p) => P(...p)).join("L")}`, { w: w * 0.7, cham: "1 6" });
    else this.muc(net(pts.slice(0, -1).concat([goc]), { w, dau: 0.15, cuoi: 0.8 }));
    this.muc(daGiac([cong(b, nhan(u, 2)), cong(goc, nhan(q, 6.5)), cong(goc, nhan(u, 2.5)), cong(goc, nhan(q, -6.5))]));
    return this;
  }
  xuat({ khung = "", nen = false, alt = "" } = {}) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${khung || `0 0 ${this.w} ${this.h}`}" role="img">${alt ? `<title>${alt}</title>` : ""}<defs>${this.defs.join("")}</defs>${nen ? `<rect x="-50" y="-50" width="${this.w + 100}" height="${this.h + 100}" fill="${this.mau.nen}"/>` : ""}${this.than.join("")}</svg>`;
  }
}

/** Mây cuộn kiểu như ý. */
export function may(b, x, y, k = 1, dao = 1) {
  const q = (px, py) => [x + px * k * dao, y + py * k];
  const than = [q(-46, 8), q(-40, -6), q(-24, -8), q(-16, -22), q(4, -24), q(14, -12), q(30, -14), q(40, -2), q(56, 2), q(50, 9), q(10, 11)];
  b.lop([khep(than, 0.9)], { lw: 1.1 });
  const xoan = (cx, cy, r, s = 1) => {
    const v = [];
    for (let i = 0; i <= 16; i++) {
      const g = (i / 16) * Math.PI * 2.7 + Math.PI;
      const rr = r * (1 - i / 19);
      v.push(q(cx + Math.cos(g) * rr * s, cy + Math.sin(g) * rr));
    }
    return net(v, { w: 1.7 * Math.sqrt(k), buoc: 2 });
  };
  b.muc([xoan(-28, 0, 7), xoan(-3, -11, 9.5), xoan(27, -3, 7.5, -1)]);
  b.muc([net([q(-62, 13), q(-20, 15), q(30, 13), q(74, 15)], { w: 1.6 }), net([q(-30, 19), q(10, 21), q(46, 19)], { w: 1.3 })]);
}

/** Mặt đất: vài nét ngang và cỏ. */
export function dat(b, { x = 200, y = 406, rong = 150, co = true, seed = 5 } = {}) {
  const r = hatNgauNhien(seed);
  b.muc([
    net([[x - rong, y + 1], [x - rong * 0.4, y + 3], [x + rong * 0.3, y + 1], [x + rong, y + 3]], { w: 2.4 }),
    net([[x - rong * 0.7, y + 9], [x - rong * 0.1, y + 11], [x + rong * 0.45, y + 9]], { w: 1.6 }),
    net([[x + rong * 0.1, y + 17], [x + rong * 0.5, y + 16], [x + rong * 0.8, y + 17]], { w: 1.3 }),
  ]);
  if (co)
    for (const cx of [x - rong * 0.86, x + rong * 0.78]) {
      for (let i = -2; i <= 2; i++) {
        const cao = 9 + r() * 9;
        b.muc(net([[cx + i * 2.4, y + 1], [cx + i * 4, y - cao * 0.6], [cx + i * 6.5, y - cao]], { w: 1.8, dau: 0.9 }));
      }
    }
}
