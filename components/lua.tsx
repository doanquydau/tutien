const TEN = ["Tắt lửa", "Văn hỏa, lửa nhỏ", "Lửa vừa", "Võ hỏa, lửa lớn"] as const;
const CO = [0.34, 0.5, 0.74, 1];

/** Ngọn lửa cao thấp theo mức hỏa hầu. */
export function Lua({ muc }: { muc: 0 | 1 | 2 | 3 }) {
  return (
    <svg viewBox="0 0 44 66" width={44} height={66} role="img" aria-label={TEN[muc]}>
      {muc === 0 ? (
        <path d="M8 62h28M13 57l18 1M12 59l19-5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" />
      ) : (
        <g transform={`translate(22 64) scale(${CO[muc]})`}>
          <path d="M0 0C-12-1-20-9-20-24c0-6 4-9 7-13 0 5 0 8 2 11 1-9 9-20 13-36 2 8 1 14 9 28 2-3 2-6 2-10 8 9 8 16 7 24C18-7 11 0 0 0Z" fill="none" stroke="currentColor" strokeWidth={2.6 / CO[muc]} strokeLinejoin="round" />
          <path d="M0-4C-7-4-11-9-11-16c0-9 9-13 11-25 3 12 10 15 10 25 0 7-4 12-10 12Z" fill="currentColor" />
        </g>
      )}
    </svg>
  );
}
export const tenLua = (muc: 0 | 1 | 2 | 3) => TEN[muc];
