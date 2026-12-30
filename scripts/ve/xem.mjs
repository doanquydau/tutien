// Xem nhanh nhiều tranh trên một tờ: node scripts/ve/xem.mjs <tệp ra.png> <lọc>
import sharp from "sharp";
import { BangVe, MAU } from "./muc.mjs";
import { TAT_CA } from "./tat-ca.mjs";

const [, , ra, loc = "", cot = "5", co = "330"] = process.argv;
const ds = Object.entries(TAT_CA).filter(([k]) => new RegExp(loc).test(k));
const C = Number(cot);
const W = Number(co);
const anh = await Promise.all(
  ds.map(async ([, { w, h, ve, khung }], i) => {
    const b = new BangVe(w, h, MAU.giay);
    ve(b);
    return { input: await sharp(Buffer.from(b.xuat({ nen: true, khung })), { density: 100 }).resize(W - 8).png().toBuffer(), left: (i % C) * W, top: Math.floor(i / C) * Math.round((W * h) / w) };
  }),
);
const { w, h } = ds[0][1];
await sharp({ create: { width: C * W, height: Math.ceil(ds.length / C) * Math.round((W * h) / w), channels: 3, background: "#999" } }).composite(anh).png().toFile(ra);
console.log(ds.map(([k]) => k).join(" "));
