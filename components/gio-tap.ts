import type { BuocTap, Nhip } from "@/data/kieu";

/** Ba độ dài của một buổi: người mới tập nửa bài, quen rồi thì tập đủ. */
export const MUC_TAP = [
  { ten: "Ngắn", he: 0.5 },
  { ten: "Đủ", he: 1 },
  { ten: "Dài", he: 1.5 },
] as const;

/** Số lần lặp của một thế. Thế làm hai bên thì luôn chia đều cho hai bên. */
export function soLan(b: BuocTap, he = 1): number {
  if (!b.lap) return 0;
  if (b.lap.dungSo) return b.lap.lan;
  const cap = b.lap.ben ? 2 : 1;
  return Math.max(1, Math.round((b.lap.lan * he) / cap)) * cap;
}

/** Số giây của một thế, luôn chẵn hơi thở để không sang thế mới giữa chừng một hơi. */
export function soGiay(b: BuocTap, nhip: Nhip, he = 1): number {
  const hoi = nhip.hit + nhip.tho;
  if (b.lap) return b.lap.vao + soLan(b, he) * hoi;
  const giay = b.giay * he;
  return b.thaTho ? Math.round(giay) : Math.max(1, Math.round(giay / hoi)) * hoi;
}

export const tongPhut = (ds: BuocTap[], nhip: Nhip, he = 1): number => Math.round(ds.reduce((n, b) => n + soGiay(b, nhip, he), 0) / 60);

/** Lần thứ i (đếm từ 0) làm bên nào. */
export function benCua(b: BuocTap, i: number, he = 1): string | undefined {
  if (!b.lap?.ben) return undefined;
  return b.lap.ben[b.lap.hetMotBen ? Math.floor(i / (soLan(b, he) / 2)) : i % 2];
}
