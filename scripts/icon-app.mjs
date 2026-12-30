// Dựng icon và màn hình chờ cho app Android, iOS từ con dấu app/icon.svg.
import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SON = "#96231a";
const TAM = "#f4f0e4";
const BIA = "#1b1c1b";
const RES = "android/app/src/main/res";
const IOS = "ios/App/App/Assets.xcassets";

const dau = await readFile("app/icon.svg", "utf8");
const hinh = dau.match(/<path d="([^"]+)"/)?.[1];
if (!hinh) throw new Error("app/icon.svg không còn thẻ <path> vẽ người ngồi");

// Người ngồi cao từ 14 tới 51 trong khung 64, tâm ở (32, 32.5). `co` là phần chiều cao tranh mà người chiếm.
const nguoi = (canh, co) => {
  const k = (canh * co) / 37;
  return `<path transform="translate(${canh / 2 - 32 * k} ${canh / 2 - 32.5 * k}) scale(${k})" fill="${TAM}" d="${hinh}"/>`;
};
const svg = (canh, trong) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${canh}" height="${canh}" viewBox="0 0 ${canh} ${canh}">${trong}</svg>`);
const ghi = (canh, trong, tep) => sharp(svg(canh, trong)).png().toFile(tep);
const vuong = (canh, x, bo, them) => `<rect x="${canh * x}" y="${canh * x}" width="${canh * (1 - 2 * x)}" height="${canh * (1 - 2 * x)}" rx="${canh * bo}" ${them}/>`;

const viec = [];
for (const [mat, tile] of Object.entries({ mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 })) {
  const thu = path.join(RES, `mipmap-${mat}`);
  const nho = 48 * tile;
  const lon = 108 * tile;
  viec.push(
    sharp(Buffer.from(dau), { density: 72 * 8 }).resize(nho, nho).png().toFile(path.join(thu, "ic_launcher.png")),
    ghi(nho, `<circle cx="${nho / 2}" cy="${nho / 2}" r="${nho * 0.46}" fill="${SON}"/>${nguoi(nho, 0.52)}`, path.join(thu, "ic_launcher_round.png")),
    // Máy chỉ chắc chắn hiện 66/108 ở giữa, phần ngoài bị cắt tròn hoặc bo góc tuỳ hãng.
    ghi(lon, nguoi(lon, 0.38), path.join(thu, "ic_launcher_foreground.png")),
  );
}

// iOS tự bo góc và không nhận nền trong suốt.
const icon = `<rect width="1024" height="1024" fill="${SON}"/>${vuong(1024, 0.09, 0.05, `fill="none" stroke="${TAM}" stroke-width="30"`)}${nguoi(1024, 0.56)}`;
viec.push(sharp(svg(1024, icon)).flatten({ background: SON }).png().toFile(path.join(IOS, "AppIcon.appiconset/AppIcon-512@2x.png")));

const cho = `<rect width="2732" height="2732" fill="${BIA}"/>${nguoi(2732, 0.14)}`;
for (const duoi of ["", "-1", "-2"]) viec.push(ghi(2732, cho, path.join(IOS, `Splash.imageset/splash-2732x2732${duoi}.png`)));

await Promise.all(viec);
console.log(`Đã ghi ${viec.length} tệp`);
