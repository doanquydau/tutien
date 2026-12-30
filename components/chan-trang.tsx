import s from "./chan-trang.module.css";

export function ChanTrang() {
  return (
    <footer className={`${s.chan} nen-bia`}>
      <div className="khung">
        <p className={`${s.ten} thu-phap`}>Tu Tiên Đồ Thuyết</p>
        <div className={s.loi}>
          <p>
            Linh khí, cảnh giới, đan dược và pháp bảo ở đây thuộc về truyện tu tiên, viết ra để đọc và tưởng tượng. Mỗi bộ truyện xếp cảnh giới một kiểu, trang này theo cách xếp phổ biến.
          </p>
          <p>
            Những bài ghi “Tập được” là phép dưỡng sinh có thật. Chúng không thay cho khám chữa bệnh. Nếu bạn có bệnh nền, đang mang thai hoặc đang dùng thuốc, hãy hỏi bác sĩ trước khi tập hay dùng các phương ẩm thực.
          </p>
        </div>
      </div>
    </footer>
  );
}
