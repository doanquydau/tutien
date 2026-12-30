// Nơi dày nơi loãng: một mặt cắt đất từ bãi chiến trường cũ tới núi có linh mạch.
// Mật độ hạt trên mặt đất chính là lượng linh khí, nên nhìn là thấy chỗ nào dày.
import { BangVe, MAU, P, net, khep, daGiac, tron, may, hatNgauNhien, cong_mem } from "./muc.mjs";
import { veNguoi } from "./nguoi.mjs";
import { haoQuang, nui, tung, kiem, cuc } from "./canh.mjs";
import { lau } from "./ban-do.mjs";
import { nha, cay, thanh } from "./tam-vuon.mjs";
import { ngoi, tayAn } from "./tranh-cong-phap.mjs";
import { tinhThe } from "./tranh-linh-khi.mjs";

const RONG = 1000;
const CAO = 640;
const DAT = 430;
/** Lượng khí theo chiều ngang: [x, 0 tới 1]. */
const DO = [[0, 0], [150, 0.004], [200, 0.02], [300, 0.03], [350, 0.1], [440, 0.14], [500, 0.36], [610, 0.42], [660, 0.8], [760, 0.86], [830, 1], [1000, 0.9]];
const doO = (x) => { const i = DO.findIndex(([a]) => a > x); const [a, c] = DO[i - 1] ?? DO[0]; const [d, e] = DO[i] ?? DO[DO.length - 1]; return i < 0 ? DO[DO.length - 1][1] : c + ((e - c) * (x - a)) / (d - a || 1); };
/** Sống núi, để hạt nằm trên sườn chứ không chui vào núi. */
const NUI = [[618, DAT], [668, 318], [700, 344], [744, 196], [772, 236], [836, 96], [884, 214], [920, 176], [968, 296], [1010, 250]];
const matDat = (x) => { const i = NUI.findIndex(([a]) => a > x); if (i <= 0) return DAT; const [a, c] = NUI[i - 1]; const [d, e] = NUI[i]; return c + ((e - c) * (x - a)) / (d - a); };

export function veLinhMach() {
  const b = new BangVe(RONG, CAO, MAU.bia);
  const r = hatNgauNhien(19);

  may(b, 610, 150, 0.8); may(b, 958, 92, 0.72, -1); may(b, 300, 110, 0.7); may(b, 92, 176, 0.55, -1);

  // núi cao, thác đổ xuống bên trái
  nui(b, NUI, DAT, { seed: 21, thuan: 9, lw: 2.2, w: 2.3 });
  tung(b, 902, 178, 0.5); tung(b, 726, 218, 0.42, -1);
  b.trang(daGiac([[697, 344], [713, 338], [720, DAT], [688, DAT]]));
  b.muc([[697, 342], [702, 339], [707, 338], [712, 339]].map(([x, y], i) => net([[x, y], [x - 2 + i, 380], [x - 6 + i * 4, DAT - 2]], { w: 2.4, dau: 0.6, cuoi: 0.8 })));
  for (const [x, y, k] of [[684, 424, 9], [698, 428, 11], [714, 427, 10], [728, 429, 7]]) b.lop([tron(x, y, k)], { lw: 1.2 });
  b.trang(daGiac([[0, DAT], [RONG, DAT], [RONG, CAO], [0, CAO]]));

  // hạt linh khí trên mặt đất, càng sang phải càng dày
  const v = [];
  for (let i = 0; i < 15000; i++) {
    const x = r() * RONG; const h = r();
    if (r() > doO(x) * (1 - h) ** 1.6) continue;
    const y = matDat(x) - 6 - h * 190;
    if (y < 8) continue;
    v.push(tron(x, y, 0.8 + 1.7 * r() ** 3));
  }
  b.muc(v.filter((_, i) => i % 2 === 0));

  // 1. đất chết: cây khô, kiếm gãy, đất nứt
  b.muc([net([[70, DAT], [66, 386], [76, 350]], { w: 9, dau: 1, cuoi: 0.4 }), net([[69, 384], [46, 362], [40, 338]], { w: 4.4, dau: 0.9 }), net([[72, 366], [94, 344], [96, 322]], { w: 4.4, dau: 0.9 }), net([[50, 364], [32, 360], [22, 348]], { w: 2.6 }), net([[92, 346], [108, 340], [114, 328]], { w: 2.6 })]);
  b.nhom(`translate(126 ${DAT}) rotate(98)`, () => kiem(b, [-54, 0], [34, 0], { k: 0.66 }));
  b.trang(daGiac([[96, DAT + 1], [160, DAT + 1], [160, DAT + 40], [96, DAT + 40]]));
  // 2. thành đông, khói bếp
  thanh(b, 236, 92, DAT); nha(b, 296, 0.86, DAT);
  b.muc([[206, 384], [262, 380], [297, 400]].map(([x, y], i) => net([[x, y], [x + 9, y - 22], [x - 4, y - 44], [x + 10, y - 68 - i * 6]], { w: 3.4, dau: 0.4 })));
  // 3. làng, ruộng
  nha(b, 356, 0.9, DAT); nha(b, 388, 0.76, DAT); cay(b, 414, 0.7, DAT);
  // 4. rừng già
  for (const [x, k] of [[486, 1.5], [596, 1.4], [520, 2], [566, 1.8], [542, 2.35]]) cay(b, x, k, DAT);

  // mặt đất và lòng đất
  b.muc(net([[0, DAT + 1], [260, DAT], [620, DAT + 1], [1000, DAT]], { w: 4, dau: 1, cuoi: 1 }));
  b.muc([[24, 60], [58, 34], [100, 70], [142, 40]].map(([x, d], i) => net([[x, DAT + 2], [x + 7, DAT + d * 0.4], [x - 3, DAT + d * 0.7], [x + 6, DAT + d]], { w: 3.4, dau: 1, seed: i })));
  b.muc([[424, 16], [448, 16], [472, 16], [436, 26], [460, 26]].map(([x, d]) => net([[x - 9, DAT + d], [x, DAT + d - 3], [x + 9, DAT + d]], { w: 1.6 })));

  // linh mạch: rộng dưới núi, mảnh dần về phía làng
  const mach = [[1010, 560], [930, 536], [850, 548], [760, 574], [660, 560], [560, 526], [470, 520], [390, 500], [330, 488]];
  const c = cong_mem(mach, 12);
  const be = (t) => 46 * (1 - t) ** 1.25 + 1.2;
  const nhanh = (p, w) => b.muc(net(p, { w, dau: 1, cuoi: 0.15, buoc: 9 }));
  nhanh([[884, 540], [882, 486], [862, 458], [858, 434]], 7); nhanh([[790, 566], [764, 504], [734, 474], [716, 442]], 6); nhanh([[650, 556], [612, 500], [572, 472], [552, 444]], 5); nhanh([[930, 536], [954, 476], [946, 440]], 5);
  const mep = (d) => c.map((p, i) => [p[0], p[1] + be(i / c.length) * d]);
  b.trang(daGiac([...mep(-1), ...mep(1).reverse()]));
  for (const o of [-1, -0.62, -0.26, 0.1, 0.46, 0.8, 1]) b.duong(`M${c.map((p, i) => P(p[0], p[1] + be(i / c.length) * o + Math.sin(i / 7 + o * 3) * 2.4 * (1 - i / c.length))).join("L")}`, { w: Math.abs(o) === 1 ? 2.3 : 1.2, mo: Math.abs(o) === 1 ? undefined : 0.75 });
  const w = [];
  for (let i = 0; i < 620; i++) { const t = r() ** 1.5; const p = c[Math.floor(t * (c.length - 1))]; w.push(tron(p[0] + (r() - 0.5) * 14, p[1] + (r() + r() - 1) * be(t) * 0.92, 0.8 + 2 * r() ** 2)); }
  b.muc(w);
  const day = mep(1);
  const chan = (x) => day.reduce((a, q) => (Math.abs(q[0] - x) < Math.abs(a[0] - x) ? q : a))[1];
  for (const [x, d, g] of [[806, 34, -20], [840, 34, 22], [823, 56, 2], [690, 22, -14], [703, 32, 10], [934, 30, -16], [949, 42, 6]]) tinhThe(b, x, chan(x) + 2, d, d * 0.32, g, { lw: 1.4 });
  const da = [];
  for (let i = 0; i < 46; i++) { const x = r() * 980; const y = DAT + 24 + r() * 176; const p = c.reduce((a, q) => (Math.abs(q[0] - x) < Math.abs(a[0] - x) ? q : a)); if (Math.abs(y - p[1]) < 66 && x > 320) continue; da.push(net([[x, y], [x + 12, y - 3 + r() * 6], [x + 24 + r() * 14, y + 3]], { w: 1.6, seed: i })); }
  b.muc(da);

  // 6. động phủ khoét trong núi, ngay trên mạch
  const dong = khep([[796, DAT], [790, 388], [812, 350], [850, 338], [888, 350], [908, 388], [902, DAT]], 0.8);
  b.lop([dong], { lw: 2.6 });
  haoQuang(b, [850, 392], 40, 52, 22, { w: 1.8, tu: 180, den: 360 });
  b.nhom(`translate(850 ${DAT - 1}) scale(.3) translate(-200 -386)`, () => veNguoi(b, { ...ngoi(), ...tayAn() }));
  for (const [x, d, g] of [[806, 22, 14], [814, 15, 30], [894, 24, -14], [886, 15, -30]]) tinhThe(b, x, DAT - 2, d, d * 0.36, g, { lw: 1.2 });
  const h = []; for (let i = 0; i < 90; i++) { const p = cuc([850, 392], 30 + r() * 26, 180 + r() * 180); h.push(tron(p[0], p[1] + 10, 0.8 + r() * 1.4)); } b.muc(h);
  lau(b, 836, 104, 0.6);

  const diem = [[72, 296], [236, 318], [372, 352], [542, 300], [744, 160], [850, 470]].map(([x, y]) => [+((x / RONG) * 100).toFixed(2), +((y / CAO) * 100).toFixed(2)]);
  return { svg: b.xuat({}), diem, b };
}
