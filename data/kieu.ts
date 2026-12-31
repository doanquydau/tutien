// Kiểu dữ liệu dùng chung. Slug là hợp kiểu chữ nên gõ sai liên kết sẽ báo lỗi ngay khi build.

export type SlugCanhGioi =
  | "luyen-khi" | "truc-co" | "kim-dan" | "nguyen-anh" | "hoa-than"
  | "luyen-hu" | "hop-the" | "dai-thua" | "do-kiep";

export type SlugCongPhap =
  | "tinh-toa" | "tram-trang" | "bat-doan-cam" | "ngu-cam-hy" | "tieu-chu-thien" | "luc-tu-quyet"
  | "noi-quan" | "toa-vong" | "that-tinh-bo" | "ngu-kiem-quyet" | "xuat-khieu-quyet" | "loi-kiep-doan-the"
  | "thu-nhat" | "thinh-tuc" | "phan-than-quyet" | "doan-than-quyet";

export type SlugThuat = "doc-ngoc-gian" | "ngoai-phong" | "ngu-vat" | "truyen-am" | "liem-tuc" | "lac-an" | "kinh-than-thu" | "uy-ap";

export type SlugDan =
  | "tich-coc-dan" | "tu-khi-dan" | "tay-tuy-dan" | "truc-co-dan" | "ngung-kim-dan" | "hoa-anh-dan"
  | "duong-than-dan" | "hu-linh-dan" | "dung-linh-dan" | "dai-hoan-dan" | "ti-loi-dan";

export type SlugPhamPhuong = "tra-gung" | "che-hat-sen" | "tra-cuc-ky-tu" | "me-den-hoan" | "chao-ke";

export type SlugNghe = "luyen-dan" | "luyen-khi-cu" | "khoi-loi" | "che-phu" | "tran-phap";

export type SlugVatPham =
  | "phi-kiem" | "ho-lo" | "tran-hon-chung" | "chieu-yeu-kinh" | "chieu-van-phien" | "can-khon-gioi"
  | "moc-nhan" | "co-quan-hac" | "thiet-giap-ve" | "chi-nhan"
  | "hoa-cau-phu" | "than-hanh-phu" | "kim-cang-phu" | "truyen-am-phu"
  | "tu-linh-tran" | "me-tung-tran" | "ho-son-tran" | "kiem-tran";

export type Muc = { ten: string; moTa: string };

/** Một việc làm thử được ngoài đời, đủ chi tiết để làm theo ngay. */
export type LamThu = {
  ten: string;
  moTa?: string;
  thoiGian: string;
  canCo?: string[];
  buoc: string[];
  /** Làm xong thì thấy gì, để tự biết là đã làm đúng. */
  xong: string;
};

/** Một chỗ hay sai và cách chữa. */
export type Loi = { loi: string; sua: string };
export type HoiDap = { hoi: string; dap: string };

export type CanhGioi = {
  slug: SlugCanhGioi;
  so: number;
  ten: string;
  han: string;
  tomTat: string;
  thoNguyen: string;
  noiKhiO: string;
  nguyenLy: string[];
  trongTruyen: Muc[];
  ngoaiDoi: LamThu[];
  /** Ngoài đời, tập tới mức nào thì nên sang chặng sau. */
  quaBac: string;
  tang: Muc[];
  dauHieu: string[];
  hiemHoa: string[];
  gocTich: string;
  congPhap: SlugCongPhap[];
  danDuoc: SlugDan[];
  altTranh: string;
};

/** Động tác lặp lại theo hơi thở: một hơi vào, một hơi ra là một lần. */
export type Lap = {
  /** Số giây để đọc lời và vào thế, trước lần đầu. */
  vao: number;
  lan: number;
  hit: string;
  tho: string;
  /** Tên hai bên, nếu động tác làm cả hai bên. */
  ben?: [string, string];
  /** Làm hết một bên rồi mới đổi. Không ghi thì mỗi lần đổi một bên. */
  hetMotBen?: true;
  /** Số lần có ý nghĩa riêng, tập ngắn hay dài cũng làm đúng chừng ấy. */
  dungSo?: true;
};

type BuocChung = { ten: string; han?: string; moTa: string; hoiTho: string };

/** Một thế trong bài tập được: hoặc giữ yên bấy nhiêu giây, hoặc lặp bấy nhiêu lần. */
export type BuocTap = BuocChung & {
  /** Làm từng động, theo thứ tự. */
  cach: string[];
  /** Cách tự biết là đúng. */
  dung: string;
  /** Bản nhẹ hơn cho người mới, người đau mỏi. */
  nhe?: string;
  /** Bước để hơi thở tự nhiên: phòng tập không đếm nhịp. */
  thaTho?: true;
} & ({ giay: number; lap?: undefined } | { lap: Lap; giay?: undefined });

type CongPhapChung = {
  slug: SlugCongPhap;
  ten: string;
  han: string;
  canhGioi: SlugCanhGioi[];
  tuThe: "Ngồi" | "Đứng" | "Đi";
  thoiLuong: string;
  tomTat: string;
  nguyenLy: string[];
  nguonGoc: string;
  canTrong: string;
};

export type Nhip = { hit: number; tho: number };

export type BaiTap = CongPhapChung & {
  loai: "that";
  nhip: Nhip;
  chuanBi: string[];
  buoc: BuocTap[];
  loiHay: Loi[];
  loTrinh: Muc[];
  /** Tập đều thì được gì, nói cho đúng mức. */
  duocGi: string;
  hoiDap: HoiDap[];
};

export type CongPhapTruyen = CongPhapChung & {
  loai: "truyen";
  buoc: BuocChung[];
  loiHay: string[];
  lamThu: LamThu;
};

export type CongPhap = BaiTap | CongPhapTruyen;

export type ViThuoc = { ten: string; luong: string; vai: "Quân" | "Thần" | "Tá" | "Sứ"; viec: string };
export type HoaHau = { ten: string; lua: 0 | 1 | 2 | 3; lau: string; moTa: string };

export type DanDuoc = {
  slug: SlugDan;
  ten: string;
  han: string;
  pham: number;
  canhGioi: SlugCanhGioi;
  tomTat: string;
  congDung: string[];
  cachDung: string;
  viThuoc: ViThuoc[];
  hoaHau: HoaHau[];
  thanhDan: string;
  phanPhe: string;
};

export type PhamPhuong = {
  slug: SlugPhamPhuong;
  ten: string;
  han: string;
  tomTat: string;
  khauPhan: string;
  thoiGian: string;
  nguyenLieu: { ten: string; luong: string }[];
  dungCu: string[];
  buoc: { ten: string; lau?: string; moTa: string; nhin: string }[];
  /** Lỡ tay thì chữa thế nào. */
  cuu: Loi[];
  /** Thiếu món này thì thay bằng món gì. */
  doiVi: string[];
  cat: string;
  lucDung: string;
  luuY: string[];
};

export type Nghe = {
  slug: SlugNghe;
  ten: string;
  han: string;
  tomTat: string;
  nguyenLy: string[];
  dungCu: Muc[];
  quyTrinh: Muc[];
  loiHay: string[];
  ngoaiDoi: string;
  lamThu: LamThu;
};

export type VatPham = {
  slug: SlugVatPham;
  nghe: Exclude<SlugNghe, "luyen-dan">;
  ten: string;
  han: string;
  canhGioi: SlugCanhGioi;
  tomTat: string;
  nguyenLieu: { ten: string; luong: string; viec: string }[];
  cachLuyen: string[];
  cachDung: string;
  gioiHan: string;
};

/** Tầm vươn của thần thức ở từng cảnh giới. */
export type TamThanThuc = { canhGioi: SlugCanhGioi; tam: string; moTa: string };

/** Một cách dùng thần thức. */
export type Thuat = {
  slug: SlugThuat;
  ten: string;
  han: string;
  canhGioi: SlugCanhGioi;
  tomTat: string;
  cach: string[];
  gia: string;
  /** Phần có thật của thuật này, tập được ngoài đời. */
  tap: string;
  altTranh: string;
};

export type SlugNhomDao = "ngu-hanh" | "thien-tuong" | "vo-dao" | "ky-nghe" | "long-nguoi" | "chi-cao";

/** Một đạo: cái lẽ của nó, nhìn vào đâu để ngộ ra, và một việc nhỏ làm thử được hôm nay. */
export type Dao = { ten: string; han: string; le: string; ngo: string; thu: string; href?: string };
export type NhomDao = { slug: SlugNhomDao; ten: string; han: string; tom: string; moTa: string; alt: string; dao: Dao[] };
