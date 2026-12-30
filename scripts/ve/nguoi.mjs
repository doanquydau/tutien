// Dựng nhân vật mặc đạo bào từ khung xương: chỉ cần vị trí hông, cổ tay, cổ chân.
import { P, cong, tru, nhan, noi, donVi, phap, xoay, net, khep, daGiac, tron, ong, khop } from "./muc.mjs";

const CANH_TAY = 56;
const CANG_TAY = 50;
const DUI = 78;
const CANG_CHAN = 74;

const tron_goc = (a) => (Math.atan2(a[1], a[0]) * 180) / Math.PI;

const BAN_TAY = {
  mo: {
    than: ["M-1,-5C6,-6.5 12,-6 23,-3.4C26.5,-2.4 26.5,1.6 23,2.4C13,5.6 6,6.4 -1,5Z", "M4,-4C7,-10.5 11,-13.5 14,-11.5C15.5,-9.5 11,-7 10,-3Z"],
    net: ["M12,-1.6L23.5,-1", "M13,1.8L22,1.2"],
  },
  long: {
    than: ["M-1,-5C4,-8.5 9,-9 21,-8C24,-7.4 24,-5 22.6,-4.2C26,-4 26,-0.8 24,0C26,1 25.4,3.6 22.8,4C23,6.4 20.6,7.4 18,7C10,8.6 4,7.4 -1,5Z", "M3,-6C5,-13 8,-16.5 11.5,-15C13,-13 10,-9.5 9.5,-6Z"],
    net: ["M11,-4.2L22,-4.2", "M11.5,0L23.5,0", "M11,4L21.5,4"],
  },
  nam: {
    than: ["M-1,-5.4C4,-9 13,-9 15.5,-4.5C17.5,0 15.5,7.6 9.5,8.4C4,8.6 1,7 -1,5.4Z"],
    net: ["M14.5,-4L8,-3.4", "M16,0L9,0.4", "M14.4,4L8.4,4", "M4,-7C7,-3 7.4,0 6.4,3"],
  },
  trao: {
    than: ["M-1,-5C5,-9 11,-9 15,-7C21,-7 23,-1 20,1.4C18.4,-1.4 16,-2.4 14,-2C20,0 20,5.4 16.6,7C15.6,4 13.6,2.6 11.6,2.6C15,5 14.4,9.4 11,10.4C9.6,7.6 5,6.4 -1,5Z"],
    net: ["M4,-4C7,-4.4 9,-3 10,-1"],
  },
  moc: {
    than: ["M-1,-4.6C5,-7 11,-6 14,-2C16,2 15.6,10 13,17C11,18.4 9.6,17 9.8,14C9,16.4 6.6,15.8 7,12.6C7.4,8 6,5.4 -1,4.6Z"],
    net: ["M11,3C11.4,7 11,11 10,14.6"],
  },
  kiem: {
    than: ["M-1,-5C5,-7.4 9,-6.6 12,-5L30,-3.8C32.4,-3 32.4,-0.8 30,-0.4L15,0.4C16.4,3 15,6.8 11,7.4C6,7.6 2,6.4 -1,5Z"],
    net: ["M13,-2.4L29.6,-2.1", "M14,1C11,1.4 9,3 8.6,5.6"],
  },
};

function banTay(b, tay, kieu, goc, lat, k = 1.08) {
  const h = BAN_TAY[kieu];
  b.nhom(`translate(${P(...tay)}) rotate(${goc.toFixed(1)}) scale(${k} ${lat ? -k : k})`, () => {
    b.lop(h.than, { lw: 1.35 });
    b.duong(h.net.join(""), { w: 1.1 });
  });
}

/** Tay áo rộng: rủ theo trọng lực, tuột xuống khi giơ tay. */
function tayAo(b, vai, tay, tuy) {
  const { giua: E, cuoi: W } = khop(vai, tay.co, tuy.lt, tuy.lc, tay.be);
  const u = donVi(tru(W, E));
  const gio = -u[1]; // 1 khi cẳng tay dựng đứng lên trời
  const tuot = gio > 0.55;
  const f = tuot ? 0.42 : 0.84;
  const C = noi(E, W, f);
  const q = phap(u);
  const ngang = Math.abs(u[0]);
  const ru = tuot ? 10 : 5 + 15 * ngang;
  const duoi = q[1] >= 0 ? q : nhan(q, -1);
  const rc = 11.5;
  const A = cong(C, nhan(duoi, -rc));
  let B = cong(C, nhan(duoi, rc));
  B = cong(B, tuot ? cong(nhan(u, -ru), [0, 3]) : [0, ru]);
  const Ed = cong(E, nhan(duoi, 11.5));
  const khoi = [ong(vai, 15.5, E, 13), ong(E, 13, noi(E, C, 0.96), rc), khep([noi(E, C, 0.15), A, B, noi(cong(Ed, [0, ru * 0.35]), B, 0.35), Ed], 0.35)];
  b.lop([ong(noi(E, W, f * 0.8), 6, W, 4.8)], { lw: 1.5 });
  const ve = () => {
    b.lop(khoi, { bong: 5 });
    // miệng tay áo
    const m = noi(A, B, 0.5);
    const g = tron_goc(tru(B, A));
    const r = Math.hypot(...tru(B, A)) / 2;
    b.them(`<ellipse cx="${m[0].toFixed(1)}" cy="${m[1].toFixed(1)}" rx="${r.toFixed(1)}" ry="4.6" transform="rotate(${g.toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)})" fill="${b.mau.muc}"/>`);
    const o1 = noi(C, W, 0.02);
    b.lop([ong(o1, 5.4, W, 4.8)], { lw: 1.2 });
    // nếp áo
    const trongE = cong(E, nhan(donVi(cong(tru(vai, E), tru(W, E))), 9));
    b.muc([
      net([trongE, noi(trongE, cong(E, [0, 6]), 0.7), cong(noi(E, vai, 0.2), [0, 5])], { w: 1.9 }),
      net([noi(A, E, 0.15), noi(noi(A, E, 0.5), B, 0.28), noi(E, B, 0.35)], { w: 1.5 }),
      net([noi(B, C, 0.35), noi(noi(B, Ed, 0.45), C, 0.3), noi(Ed, E, 0.3)], { w: 1.6 }),
    ]);
  };
  ve();
  banTay(b, W, tay.kieu ?? "mo", tay.goc ?? tron_goc(u), tay.lat);
  return { E, W };
}

function giay(b, chan, mui, goc = 0) {
  // mui: 1 chỉ phải, -1 chỉ trái, 0 chính diện
  const s = Math.sign(mui) || 1;
  const k = Math.abs(mui);
  b.nhom(`translate(${P(...chan)}) rotate(${goc})${k > 0.2 ? ` scale(${(s * (0.62 + 0.38 * k)).toFixed(2)} 1)` : ""}`, () => {
    if (k > 0.2) {
      b.muc("M-10,-5C-13,5 -12,13 -10,14.5L25,14.5C32,14.5 31,7 23,4.6C15,2 10,-1 9,-6Z");
      b.trang("M-9,10.6L27,10.8L27,12.2L-9,12.1Z");
    } else {
      b.muc("M-9,-5C-13.5,6 -12.5,14.5 0,14.5C12.5,14.5 13.5,6 9,-5Z");
      b.trang("M-9.6,10.2C-4,12.4 4,12.4 9.6,10.2L9.2,11.8C4,13.6 -4,13.6 -9.2,11.8Z");
    }
  });
}

function ongQuan(b, hong, chan, tuy) {
  const { giua: K, cuoi: A } = khop(hong, chan.co, tuy.d ?? DUI, tuy.c ?? CANG_CHAN, chan.be);
  const G = noi(K, A, 0.86);
  b.lop([ong(hong, 20, K, 16.5), ong(K, 16.5, G, 12.5), ong(G, 12.5, noi(K, A, 0.95), 8.5)], { bong: 6 });
  const u = donVi(tru(A, K));
  const q = phap(u);
  const c = noi(K, A, 0.965);
  b.muc(daGiac([cong(c, nhan(q, 9)), cong(cong(c, nhan(u, 5)), nhan(q, 8)), cong(cong(c, nhan(u, 5)), nhan(q, -8)), cong(c, nhan(q, -9))]));
  const ngoai = (t, d) => cong(noi(K, G, t), nhan(q, d));
  const v = donVi(tru(K, hong));
  const qv = phap(v);
  b.muc([
    net([ngoai(0.72, -7), ngoai(0.86, -2), ngoai(1.02, 1)], { w: 1.7 }),
    net([ngoai(0.62, 8), ngoai(0.8, 5), ngoai(1.0, 5)], { w: 1.5 }),
    net([cong(noi(hong, K, 0.92), nhan(qv, 11)), cong(K, nhan(qv, 3)), cong(noi(K, G, 0.16), nhan(q, -4))], { w: 1.6 }),
  ]);
  giay(b, A, chan.mui ?? 0, chan.xoay ?? 0);
  return { K, A };
}

function dauThang(b, co, nghieng, quay, tuy) {
  const f = quay * 6.5;
  b.nhom(`translate(${P(...co)}) rotate(${nghieng})`, () => {
    b.lop([ong([0, 4], 7.5, [f * 0.3, -14], 7)], { lw: 1.6 });
    // tai
    if (quay < 0.6) b.lop([khep([[-17 + f * 0.2, -39], [-21 + f * 0.2, -38], [-20.5 + f * 0.2, -31], [-17 + f * 0.2, -28]])], { lw: 1.2 });
    if (quay > -0.6) b.lop([khep([[17 + f * 0.2, -39], [21 + f * 0.2, -38], [20.5 + f * 0.2, -31], [17 + f * 0.2, -28]])], { lw: 1.2 });
    b.lop([`M-17,-42C-18,-28 ${-13 + f * 0.4},-15 ${f * 0.6},-11.5C${13 + f * 0.4},-15 18,-28 17,-42C16,-57 -16,-57 -17,-42Z`], { lw: 1.7 });
    // tóc và búi tó
    b.muc([
      `M-18.6,-35C-22,-60 -9,-67 0,-67C9,-67 22,-60 18.6,-35C17.6,-43 ${13 + f * 0.4},-50 ${f},-52C${-13 + f * 0.4},-50 -17.6,-43 -18.6,-35Z`,
      khep([[-10 - f * 0.3, -71], [-f * 0.3, -81], [10 - f * 0.3, -71], [8 - f * 0.3, -62], [-8 - f * 0.3, -62]]),
      net([[-18 - f * 0.3, -69], [-f * 0.3, -71.5], [19 - f * 0.3, -75]], { w: 2.6, cuoi: 0.6 }),
    ]);
    b.trang([net([[-8 - f * 0.3, -68.6], [-f * 0.3, -67], [8 - f * 0.3, -68.6]], { w: 1.8 }), net([[-9, -62], [-3, -64.6], [4, -64.8]], { w: 1.1 }), net([[-13, -56], [-6, -60], [0, -61]], { w: 0.9 })]);
    // mặt
    const m = (x, y) => [x + f, y];
    b.muc([
      net([m(-11.5, -40), m(-8, -42), m(-3.6, -40.6)], { w: 2 }),
      net([m(11.5, -40), m(8, -42), m(3.6, -40.6)], { w: 2 }),
      ...(tuy.mat === "mo"
        ? [net([m(-11.4, -35), m(-7.6, -37.6), m(-3.6, -35)], { w: 1.7 }), net([m(11.4, -35), m(7.6, -37.6), m(3.6, -35)], { w: 1.7 }), tron(...m(-7.4, -34.8), 1.9), tron(...m(7.4, -34.8), 1.9)]
        : [net([m(-10.5, -35.4), m(-7.4, -34), m(-4, -35)], { w: 1.7 }), net([m(10.5, -35.4), m(7.4, -34), m(4, -35)], { w: 1.7 })]),
      net([m(0.4, -36), m(2, -29.6), m(-1.8, -28.4)], { w: 1.3 }),
    ]);
    if (tuy.rau !== false) {
      b.muc([
        net([m(-0.6, -25.6), m(-5, -24.6), m(-9, -17.5)], { w: 2.1, dau: 0.6 }),
        net([m(0.6, -25.6), m(5, -24.6), m(9, -17.5)], { w: 2.1, dau: 0.6 }),
        tuy.ha ? khep([m(-3.2, -21.6), m(0, -22.8), m(3.2, -21.6), m(0, -17.6)]) : net([m(-2.6, -21.6), m(0, -20.8), m(2.6, -21.6)], { w: 1.3 }),
      ]);
      const day = [-6, -3, 0, 3, 6].map((x, i) => net([m(x * 0.8, -14 + Math.abs(x) * -0.4), m(x * 0.75, -2), m(x * 0.35 + 0.8, 14 - Math.abs(x))], { w: 3.2, dau: 0.7, seed: i }));
      b.muc(day);
    } else {
      b.muc(net([m(-3.4, -22.4), m(0, -21), m(3.4, -22.4)], { w: 1.5 }));
      if (tuy.ha) b.muc(khep([m(-3, -22.6), m(0, -24.4), m(3, -22.6), m(0, -18.8)]));
    }
  });
}

function dauNgang(b, co, nghieng, tuy) {
  b.nhom(`translate(${P(...co)}) rotate(${nghieng})`, () => {
    b.lop([ong([-2, 5], 8, [0, -14], 7.5)], { lw: 1.6 });
    b.lop(["M8,-55C15,-53 17.6,-46 17.4,-42L16.2,-39.4C18,-36 21.6,-32.4 22.6,-30.4C22.6,-28.6 19.6,-28 18.2,-27.6L19.6,-25L17.6,-23.6L18.8,-21L16.2,-18.8C17.6,-16 16,-12.4 11.6,-11.8C4,-11.6 -3,-16 -5,-22L-10,-50Z"], { lw: 1.6 });
    b.muc([
      "M12,-56C4,-52 2,-46 1,-37C-1,-30 -2,-27 -5,-23C-14,-21 -20.6,-29 -20.6,-41C-20.6,-58 -6,-67 5,-64C11,-62.4 14.6,-58.6 12,-56Z",
      khep([[-15, -72], [-8, -81], [0.4, -74], [-2, -65], [-11, -64]]),
      net([[-23, -66], [-7, -70.5], [9, -77]], { w: 2.6, cuoi: 0.6 }),
      net([[8.4, -43], [12, -44.8], [17, -42.6]], { w: 2 }),
      net([[9.6, -37.8], [12.6, -36.8], [15.6, -37.8]], { w: 1.8 }),
    ]);
    b.trang([net([[-13.6, -67.4], [-8, -66.4], [-2, -67.8]], { w: 1.8 }), net([[-14, -58], [-7, -62], [0, -62]], { w: 1 })]);
    b.lop([khep([[-4.5, -38], [-0.6, -39.6], [0.6, -34], [-2, -28.6], [-4.6, -31]])], { lw: 1.2 });
    if (tuy.rau !== false) {
      b.muc([net([[18, -26.4], [13, -24.6], [11, -17]], { w: 2.3, dau: 0.6 }), ...[0, 1, 2, 3].map((i) => net([[14 - i * 2.4, -13], [14.4 - i * 1.6, 0], [15 - i * 0.6, 15 - i * 3.4]], { w: 3.2, dau: 0.7, seed: i }))]);
    }
  });
}

/**
 * tt: { kieu:'thang'|'ngang', hong:[x,y], nga, dau, quay, trai:{co,be,kieu,goc,lat}, phai, chanTrai:{co,be,mui}, chanPhai, ngoi }
 * "trai" và "phai" tính theo phía người xem.
 */
export function veNguoi(b, tt, tuy = {}) {
  const { hong, nga = 0, dau = 0, quay = 0 } = tt;
  const T = (x, y) => cong(hong, xoay([x, y], nga));
  const ngang = tt.kieu === "ngang";
  const vaiT = ngang ? T(-3, -80) : T(-26, -81);
  const vaiP = ngang ? T(3, -80) : T(26, -81);
  const hT = ngang ? T(-3, 0) : T(-15, 2);
  const hP = ngang ? T(3, 0) : T(15, 2);
  const co = T(ngang ? 1 : 0, -97);
  const tuyTay = { lt: tt.lt ?? CANH_TAY, lc: tt.lc ?? CANG_TAY };

  const thanAo = ngang
    ? khep([T(-9, -98), T(-18, -84), T(-20, -60), T(-17, -22), T(18, -22), T(21, -54), T(17, -82), T(9, -96)], 0.8)
    : khep([T(-10, -98), T(-30, -91), T(-38, -80), T(-31, -58), T(-24, -22), T(24, -22), T(31, -58), T(38, -80), T(30, -91), T(10, -98)], 0.72);

  if (tt.phiaSau) tt.phiaSau(b, { T, co });

  const diem = { vaiT, vaiP, co, T };
  if (tt.traiSau && tt.trai) diem.tayT = tayAo(b, vaiT, tt.trai, tuyTay);
  if (tt.phaiSau && tt.phai) diem.tayP = tayAo(b, vaiP, tt.phai, tuyTay);

  if (tt.ngoi) {
    diem.ngoi = veNgoi(b, tt, T, ngang);
  } else {
    const thuTu = tt.chanPhaiTruoc ? ["T", "P"] : ["P", "T"];
    const kq = {};
    for (const s of thuTu) kq[s] = ongQuan(b, s === "T" ? hT : hP, s === "T" ? tt.chanTrai : tt.chanPhai, {});
    diem.chan = kq;
    // vạt áo
    const dT = donVi(tru(kq.T.K, hT));
    const dP = donVi(tru(kq.P.K, hP));
    const L = tt.vat ?? 44;
    const ra = (h, d, s) => cong(cong(h, nhan(d, L)), nhan(phap(d), s));
    const vT = ngang ? ra(hT, dT, 24) : ra(hT, dT, 23);
    const vP = ngang ? ra(hP, dP, -24) : ra(hP, dP, -23);
    const giuaV = cong(noi(vT, vP, 0.5), [0, 5]);
    if (giuaV[1] < hong[1] + 20 && !ngang) giuaV[1] = hong[1] + 24;
    const vat = khep([T(-23, -26), noi(T(-25, -10), vT, 0.35), vT, noi(vT, giuaV, 0.5), giuaV, noi(giuaV, vP, 0.5), vP, noi(T(25, -10), vP, 0.35), T(23, -26)].map((p, i) => (ngang && (i === 0 || i === 8) ? T(i ? 18 : -17, -26) : p)), 0.6);
    b.lop([vat, thanAo], { bong: 6 });
    b.muc([
      net([T(-10, -16), noi(T(-10, -10), noi(vT, giuaV, 0.4), 0.5), noi(vT, giuaV, 0.42)], { w: 1.8 }),
      net([T(12, -16), noi(T(12, -10), noi(vP, giuaV, 0.4), 0.5), noi(vP, giuaV, 0.4)], { w: 1.8 }),
      net([T(2, -16), noi(T(2, -10), giuaV, 0.5), noi(T(3, 0), giuaV, 0.95)], { w: 2 }),
    ]);
  }
  if (tt.ngoi) b.lop([thanAo], { bong: 6 });

  // cổ áo giao lĩnh, đai lưng
  if (!ngang) {
    b.lop([daGiac([T(-10, -99), T(-4, -99), T(19, -34), T(12, -30)])], { lw: 1.1 });
    b.lop([daGiac([T(10, -99), T(4, -99), T(-17, -36), T(-11, -30)])], { lw: 1.1 });
    b.muc([net([T(-22, -56), T(-15, -48), T(-13, -36)], { w: 1.7 }), net([T(23, -60), T(20, -48), T(19, -38)], { w: 1.6 })]);
  } else {
    b.lop([daGiac([T(-2, -99), T(6, -98), T(20, -52), T(14, -46)])], { lw: 1.1 });
    b.muc([net([T(-14, -66), T(-9, -48), T(-10, -34)], { w: 1.7 }), net([T(-6, -40), T(0, -36), T(4, -34)], { w: 1.4 })]);
  }
  const bd = ngang ? 19.5 : 25.5;
  b.muc(khep([T(-bd, -32), T(0, -29.5), T(bd, -32), T(bd, -20), T(0, -17.5), T(-bd, -20)], 0.5));
  b.trang([net([T(-bd + 2, -26.5), T(0, -24), T(bd - 2, -26.5)], { w: 1.4, dau: 0.8, cuoi: 0.8 })]);
  if (!tt.khongDai) {
    const xd = ngang ? 10 : -9;
    const roi = (x, l) => [T(xd, -22), cong(T(xd + x * 0.4, -22), [0, l * 0.5]), cong(T(xd + x, -22), [0, l])];
    b.muc([net(roi(-7, 56), { w: 5.4, dau: 0.8, cuoi: 0.75 }), net(roi(4, 48), { w: 5, dau: 0.8, cuoi: 0.75 }), khep([T(xd - 6, -30), T(xd + 5, -30), T(xd + 6, -19), T(xd - 5, -18)])]);
  }

  const veDau = () => {
    if (ngang) dauNgang(b, co, dau + nga * (tt.theoThan ?? 0.6), tuy);
    else if (tt.dauBen) b.nhom(`translate(${P(...co)}) rotate(${dau + nga * 0.7}) scale(${tt.dauBen} 1)`, () => dauNgang(b, [0, 0], 0, tuy));
    else dauThang(b, co, dau + nga * 0.7, quay, tuy);
  };
  if (!tt.dauTruoc) veDau();
  if (tt.giua) tt.giua(b, diem);

  const vaVai = (v) => b.va(thanAo, v, 21);
  if (!tt.traiSau && tt.trai) {
    diem.tayT = tayAo(b, vaiT, tt.trai, tuyTay);
    if (!ngang) vaVai(vaiT);
  }
  if (!tt.phaiSau && tt.phai) {
    diem.tayP = tayAo(b, vaiP, tt.phai, tuyTay);
    if (!ngang) vaVai(vaiP);
  }
  if (tt.dauTruoc) veDau();
  if (tt.tren) tt.tren(b, diem);
  return diem;
}

/** Ngồi xếp bằng trên bồ đoàn. */
function veNgoi(b, tt, T, ngang) {
  const [hx, hy] = tt.hong;
  if (tt.ngoi !== "khongDem") {
    b.lop([khep([[hx - 88, hy + 40], [hx - 60, hy + 26], [hx, hy + 22], [hx + 60, hy + 26], [hx + 88, hy + 40], [hx + 62, hy + 55], [hx, hy + 60], [hx - 62, hy + 55]])], { lw: 1.8, bong: 7 });
    b.muc([net([[hx - 80, hy + 44], [hx, hy + 55], [hx + 80, hy + 44]], { w: 1.6, dau: 0.6, cuoi: 0.6 }), ...[-66, -44, -22, 0, 22, 44, 66].map((x) => net([[hx + x, hy + 50 - Math.abs(x) * 0.09], [hx + x * 0.98, hy + 57 - Math.abs(x) * 0.12]], { w: 1.4 }))]);
  }
  if (ngang) {
    const goi = [hx + 66, hy + 14];
    const chan = [hx + 10, hy + 30];
    b.lop([ong([hx + 8, hy + 2], 21, goi, 17), ong(goi, 17, chan, 13), khep([T(-18, -24), [hx - 27, hy + 6], [hx - 22, hy + 30], [hx + 20, hy + 36], [hx + 40, hy + 10], T(18, -24)])], { bong: 7 });
    b.muc([net([[hx + 14, hy + 18], [hx + 38, hy + 17], [hx + 58, hy + 12]], { w: 2 }), net([[hx - 6, hy - 6], [hx - 12, hy + 12], [hx - 8, hy + 28]], { w: 1.8 }), net([[hx + 8, hy - 8], [hx + 14, hy + 2], [hx + 30, hy + 6]], { w: 1.6 })]);
    return { goi };
  }
  const kT = [hx - 72, hy + 18];
  const kP = [hx + 72, hy + 18];
  b.lop([ong([hx + 14, hy], 21, kP, 18), ong(kP, 18, [hx - 6, hy + 36], 13)], { bong: 7 });
  b.lop([ong([hx - 14, hy], 21, kT, 18), ong(kT, 18, [hx + 12, hy + 34], 13)], { bong: 7 });
  b.muc([khep([[hx + 10, hy + 26], [hx + 28, hy + 29], [hx + 34, hy + 37], [hx + 24, hy + 43], [hx + 6, hy + 44]])]);
  b.trang(net([[hx + 14, hy + 40], [hx + 24, hy + 39.5], [hx + 31, hy + 36]], { w: 1.4 }));
  b.lop([khep([T(-24, -26), [hx - 34, hy + 2], [hx - 22, hy + 18], [hx, hy + 24], [hx + 22, hy + 18], [hx + 34, hy + 2], T(24, -26)], 0.8)], { bong: 5 });
  b.muc([
    net([[hx - 58, hy + 6], [hx - 40, hy + 16], [hx - 22, hy + 22]], { w: 1.9 }),
    net([[hx + 58, hy + 6], [hx + 40, hy + 16], [hx + 26, hy + 21]], { w: 1.9 }),
    net([[hx - 66, hy + 26], [hx - 44, hy + 28], [hx - 20, hy + 34]], { w: 1.6 }),
    net([[hx + 66, hy + 26], [hx + 50, hy + 28], [hx + 38, hy + 33]], { w: 1.6 }),
    net([[hx - 14, hy - 14], [hx - 16, hy + 2], [hx - 8, hy + 16]], { w: 1.8 }),
    net([[hx + 14, hy - 14], [hx + 16, hy + 2], [hx + 8, hy + 16]], { w: 1.8 }),
  ]);
  return { kT, kP };
}
