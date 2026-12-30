import Image from "next/image";

type Props = { tranh: string; alt: string; vuong?: boolean; uuTien?: boolean; className?: string };

/** Một bản khắc gỗ đen trắng, đóng khung kiểu sách mộc bản. */
export function BanKhac({ tranh, alt, vuong, uuTien, className = "" }: Props) {
  return (
    <div className={`ban-khac ${className}`}>
      <Image src={`/hinh/${tranh}.svg`} alt={alt} width={400} height={vuong ? 400 : 440} preload={uuTien} />
    </div>
  );
}
