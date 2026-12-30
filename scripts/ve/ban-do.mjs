// Đăng Tiên Đồ: người ngồi thiền mà trong thân là núi sông, theo tinh thần Nội Kinh Đồ.
// Xuất hai khổ (ngang cho màn rộng, dọc cho điện thoại) cùng toạ độ chín cảnh giới.
import { BangVe, MAU, P, net, khep, tron, hatNgauNhien, may, cong_mem, daGiac } from "./muc.mjs";
import { veNguoi } from "./nguoi.mjs";
import { haoQuang, vong, nui, mayDen, set, tung, nuoc, cuc } from "./canh.mjs";

// Toạ độ chín cảnh giới so với tâm thân (x: lệch trục, y: tính từ đáy lên)
export const TRUC = [
  [0, -58], [-14, -150], [0, -246], [10, -340], [0, -532], [12, -654], [-14, -738], [10, -820], [0, -922],
];

const THAN = [
  [-44, -452], [-96, -432], [-150, -396], [-186, -322], [-214, -246], [-236, -176], [-300, -120], [-344, -66], [-330, -14], [-220, 8],
  [0, 16], [220, 8], [330, -14], [344, -66], [300, -120], [236, -176], [214, -246], [186, -322], [150, -396], [96, -432], [44, -452], [0, -440],
];

export function lau(b, x, y, k) {
  const q = (px, py) => [x + px * k, y + py * k];
  for (const [yy, r] of [[0, 20], [-16, 15], [-30, 10]]) {
    b.lop([daGiac([q(-r * 0.7, yy), q(r * 0.7, yy), q(r * 0.7, yy - 11), q(-r * 0.7, yy - 11)])], { lw: 1 });
    b.muc([khep([q(-r - 5, yy - 9), q(-r * 0.6, yy - 13), q(0, yy - 18), q(r * 0.6, yy - 13), q(r + 5, yy - 9), q(0, yy - 11)], 0.6), daGiac([q(-2, yy), q(2, yy), q(2, yy - 7), q(-2, yy - 7)])]);
  }
  b.muc(net([q(0, -46), q(0, -58)], { w: 2 }));
}

export function veBanDo({ rong, cao, cx }) {
  const b = new BangVe(rong, cao, MAU.bia);
  const day = cao - 46;
  const r = hatNgauNhien(88);

  // sao trời
  const sao = [];
  for (let i = 0; i < (rong * cao) / 9000; i++) {
    const x = r() * rong;
    const y = r() * cao * 0.62;
    if (Math.hypot(x - cx, y - (day - 500)) < 190) continue;
    sao.push(tron(x, y, 0.7 + r() * 1.5));
  }
  b.muc(sao);

  // núi xa hai bên
  const day_nui = (y, bien, so, seed, them) => {
    const p = [];
    const rr = hatNgauNhien(seed);
    for (let i = 0; i <= so; i++) p.push([(rong / so) * i, y - (i % 2 ? bien * (0.55 + rr() * 0.6) : bien * rr() * 0.3)]);
    p[0][0] = -20;
    p[so][0] = rong + 20;
    nui(b, p, cao + 40, { seed, thuan: 7, lw: 1.3, w: 1.5, ...them });
  };
  const so = Math.max(4, Math.round(rong / 170)) * 2;
  const truocNui = b.than.length;
  day_nui(day - 160, 170, so, 12);
  day_nui(day - 60, 130, so + 2, 27);
  const nuiXa = b.than.splice(truocNui).join("");
  b.them(`<g opacity=".55">${nuiXa}</g>`);

  // trời trên đỉnh: mây kiếp, sét, đài sen, vòng hư không
  const Y = (v) => day + v;
  mayDenSang(b, cx, Y(-930), 1.36);
  set(b, [[cx - 96, Y(-886)], [cx - 118, Y(-846)], [cx - 92, Y(-840)], [cx - 122, Y(-782)]], 9);
  set(b, [[cx + 98, Y(-886)], [cx + 122, Y(-842)], [cx + 98, Y(-836)], [cx + 126, Y(-776)]], 9);
  haoQuang(b, [cx, Y(-506)], 118, 176, 64, { w: 2.4, tu: 158, den: 382 });
  vong(b, [cx, Y(-506)], 110, { w: 2 });
  vong(b, [cx, Y(-506)], 101, { w: 1 });
  may(b, cx - 96, Y(-728), 1.0); may(b, cx + 98, Y(-706), 0.86, -1);
  may(b, cx - 262, Y(-560), 1.1); may(b, cx + 270, Y(-610), 1.05, -1);
  may(b, cx - 300, Y(-300), 0.95); may(b, cx + 318, Y(-352), 1, -1);

  // thân người: núi sông bên trong
  const than = khep(THAN.map(([x, y]) => [cx + x, Y(y)]), 0.86);
  b.them(`<path d="${than}" fill="${b.mau.nen}" stroke="${b.mau.nen}" stroke-width="16"/>`);
  const cu = b.than; b.than = [];
  const lopNui = [
    [-400, [[-190, 0], [-128, -14], [-70, 8], [-30, -26], [34, 6], [78, -20], [130, 6], [190, 0]], 3],
    [-330, [[-230, 10], [-158, -56], [-104, 0], [-64, -44], [0, 14], [70, -50], [116, 2], [164, -60], [230, 10]], 5],
    [-246, [[-260, 10], [-196, -52], [-140, 6], [-92, -58], [-22, 18], [40, 10], [96, -64], [148, 4], [204, -50], [260, 10]], 8],
    [-160, [[-320, 20], [-236, -40], [-184, 6], [-120, -66], [-46, 16], [50, 14], [128, -70], [188, 8], [244, -44], [320, 20]], 13],
    [-76, [[-360, 20], [-300, -30], [-236, 4], [-166, -58], [-60, 18], [62, 16], [172, -62], [240, 6], [306, -34], [360, 20]], 17],
  ];
  for (const [y, p, seed] of lopNui) nui(b, p.map(([px, py]) => [cx + px, Y(y + py)]), Y(60), { seed, thuan: 6, lw: 1.5, w: 1.9 });
  // dòng khí chảy dọc thân
  const song = [[0, 14], [-22, -40], [16, -96], [-20, -150], [12, -204], [-10, -262], [14, -320], [-4, -380], [0, -452]];
  const S1 = cong_mem(song.map(([x, y]) => [cx + x, Y(y)]), 10);
  const be = (t) => 26 - 17 * t;
  const T1 = S1.map((p, i) => [p[0] - be(i / S1.length), p[1]]);
  const T2 = S1.map((p, i) => [p[0] + be(i / S1.length), p[1]]);
  b.trang(daGiac([...T1, ...T2.slice().reverse()]));
  b.duong(`M${T1.map((p) => P(...p)).join("L")}`, { w: 1.7 });
  b.duong(`M${T2.map((p) => P(...p)).join("L")}`, { w: 1.7 });
  for (const o of [-0.45, 0, 0.45]) b.duong(`M${S1.map((p, i) => P(p[0] + be(i / S1.length) * o, p[1])).join("L")}`, { w: 1, cham: o ? "14 9" : "22 12", mo: 0.75 });
  lau(b, cx - 128, Y(-222), 0.95); lau(b, cx + 176, Y(-118), 0.9); lau(b, cx + 92, Y(-318), 0.72);
  tung(b, cx - 262, Y(-92), 0.55); tung(b, cx + 268, Y(-166), 0.5, -1); tung(b, cx - 150, Y(-330), 0.42);
  nuoc(b, cx, Y(-6), 300, 2);
  may(b, cx - 178, Y(-150), 0.6); may(b, cx + 120, Y(-232), 0.54, -1); may(b, cx - 70, Y(-404), 0.42); may(b, cx + 226, Y(-42), 0.6, -1);
  const trong = b.than.join(""); b.than = cu;
  b.defs.push(`<clipPath id="than"><path d="${than}"/></clipPath>`);
  b.them(`<g clip-path="url(#than)">${trong}</g>`);
  b.duong(than, { w: 4.6 });
  b.muc([net([[cx - 232, Y(-176)], [cx - 190, Y(-120)], [cx - 122, Y(-86)], [cx - 60, Y(-76)]], { w: 5 }), net([[cx + 232, Y(-176)], [cx + 190, Y(-120)], [cx + 122, Y(-86)], [cx + 60, Y(-76)]], { w: 5 })]);

  // đầu người mượn từ bộ khung nhân vật
  const dau = new BangVe(rong, cao, MAU.bia);
  dau.dem = 900;
  veNguoi(dau, { hong: [200, 330], ngoi: "khongDem", trai: null, phai: null });
  b.defs.push(`<clipPath id="dau"><path d="M150,140H250V229H213L200,262L187,229H150Z"/></clipPath>`, ...dau.defs);
  b.them(`<g transform="translate(${cx} ${Y(-506)}) scale(2.06) translate(-200 -199)"><g clip-path="url(#dau)">${dau.than.join("")}</g></g>`);

  // đường lên trời
  b.duong(`M${P(cx, Y(-588))}V${Y(-884).toFixed(1)}`, { w: 2, cham: "1 9" });

  const diem = TRUC.map(([x, y]) => [+(((cx + x) / rong) * 100).toFixed(2), +((Y(y) / cao) * 100).toFixed(2)]);
  return { svg: b.xuat({ nen: false }), diem };
}

// Mây kiếp trên nền đen thì vẽ rỗng cho nổi.
function mayDenSang(b, x, y, k) {
  const q = (px, py) => [x + px * k, y + py * k];
  const v = [q(-92, 10), q(-86, -12), q(-62, -16), q(-50, -36), q(-22, -38), q(-6, -24), q(12, -40), q(40, -34), q(52, -16), q(82, -14), q(94, 8), q(66, 20), q(30, 14), q(4, 24), q(-30, 16), q(-62, 22)];
  b.lop([khep(v, 1)], { lw: 1.8, bong: 7 });
  const xoan = (cx, cy, r, s) => { const p = []; for (let i = 0; i <= 18; i++) { const g = (i / 18) * Math.PI * 3 + Math.PI; const rr = r * (1 - i / 21); p.push(q(cx + Math.cos(g) * rr * s, cy + Math.sin(g) * rr)); } return net(p, { w: 3.4, buoc: 2, dau: 0.6 }); };
  b.muc([xoan(-56, 0, 13, 1), xoan(-24, -14, 15, 1), xoan(18, -12, 17, -1), xoan(58, 2, 13, -1)]);
}
void mayDen; void cuc;
