import s from "./an-trien.module.css";

const CHU = { that: "Tập được", bep: "Làm được", truyen: "Truyền thuyết" };

/** Dấu ấn cho biết thứ này làm được ngoài đời hay chỉ có trong truyện. */
export function AnTrien({ loai }: { loai: keyof typeof CHU }) {
  return <span className={`${s.an} ${loai === "truyen" ? s.truyen : s.that}`}>{CHU[loai]}</span>;
}
