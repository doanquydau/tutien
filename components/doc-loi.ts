import { useSyncExternalStore } from "react";

const nghe = (goi: () => void) => {
  if (!("speechSynthesis" in window)) return () => {};
  speechSynthesis.addEventListener("voiceschanged", goi);
  return () => speechSynthesis.removeEventListener("voiceschanged", goi);
};
const giongViet = () => ("speechSynthesis" in window ? speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith("vi")) : undefined);

/** Máy có giọng đọc tiếng Việt không. WebView của Android không có, nên trong app Android nút này tự ẩn. */
export const useCoGiongViet = () => useSyncExternalStore(nghe, () => giongViet() !== undefined, () => false);

export function docLoi(loi: string) {
  speechSynthesis.cancel();
  const c = new SpeechSynthesisUtterance(loi);
  const giong = giongViet();
  if (giong) c.voice = giong;
  c.lang = "vi-VN";
  c.rate = 0.9;
  speechSynthesis.speak(c);
}

export const imLoi = () => {
  if ("speechSynthesis" in window) speechSynthesis.cancel();
};
