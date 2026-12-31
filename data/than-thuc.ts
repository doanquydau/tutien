import type { LamThu, Muc, SlugCanhGioi, SlugCongPhap, TamThanThuc, Thuat } from "./kieu";

export const BA_CHU: (Muc & { han: string })[] = [
  { ten: "Thức hải", han: "識海", moTa: "Vùng biển sau giữa hai chân mày. Thần thức nghỉ ở đây. Biển rộng bao nhiêu thì vươn xa được bấy nhiêu." },
  { ten: "Thần thức", han: "神識", moTa: "Cả vùng quanh thân mà mình cảm được không cần mắt tai. Chạm tới đâu thì biết tới đó." },
  { ten: "Thần niệm", han: "神念", moTa: "Một sợi tách ra từ thần thức để làm một việc: nhấc kiếm, gửi lời, khóa nhẫn." },
];

/** Thứ tự theo chín cảnh giới. Tám vòng đầu ứng với tám vòm trong tranh, vòng cuối thu về trong thân. */
export const TAM: TamThanThuc[] = [
  { canhGioi: "luyen-khi", tam: "Một cánh tay", moTa: "Vừa đủ chạm vật cầm trên tay." },
  { canhGioi: "truc-co", tam: "Mười trượng", moTa: "Cả khoảnh sân. Biết ai đứng sau cửa." },
  { canhGioi: "kim-dan", tam: "Một dặm", moTa: "Cả ngôi làng, nhưng đông người thì lẫn." },
  { canhGioi: "nguyen-anh", tam: "Mười dặm", moTa: "Cả ngọn núi, từ gốc cây tới tổ chim." },
  { canhGioi: "hoa-than", tam: "Trăm dặm", moTa: "Cả tòa thành và vùng đất quanh nó." },
  { canhGioi: "luyen-hu", tam: "Ngàn dặm", moTa: "Qua sông, qua núi, không gì chắn được." },
  { canhGioi: "hop-the", tam: "Cả một châu", moTa: "Không cần phóng ra, đất trời tự báo." },
  { canhGioi: "dai-thua", tam: "Cả một giới", moTa: "Biết hết, nên thường chọn không nhìn." },
  { canhGioi: "do-kiep", tam: "Trong thân", moTa: "Mây kiếp ép về. Vươn ra một tấc là dẫn sét vào thức hải." },
];
export const tamCua = (c: SlugCanhGioi) => TAM.find((t) => t.canhGioi === c)!;

/** Đường luyện: bài trước là nền của bài sau. */
export const DUONG_LUYEN: { slug: SlugCongPhap; viec: string }[] = [
  { slug: "thu-nhat", viec: "Gom lại" },
  { slug: "thinh-tuc", viec: "Mở ra" },
  { slug: "noi-quan", viec: "Soi vào" },
  { slug: "phan-than-quyet", viec: "Chẻ nhỏ" },
  { slug: "doan-than-quyet", viec: "Rèn cứng" },
];

export const THUAT: Thuat[] = [
  {
    slug: "doc-ngoc-gian", ten: "Đọc Ngọc Giản", han: "讀玉簡", canhGioi: "luyen-khi",
    tomTat: "Áp thẻ ngọc lên trán, cả cuốn sách chảy vào đầu.",
    cach: ["Lau sạch thẻ, áp lên giữa hai chân mày", "Đưa một sợi thần niệm vào, đi theo vân ngọc từ trên xuống", "Đọc xong rút ra từ từ, ngồi yên một tuần trà cho chữ lắng"],
    gia: "Đọc quá sức thì chữ lẫn vào nhau, đau đầu ba ngày.",
    tap: "Đọc một trang sách, gấp lại, nói ra ba ý chính rồi mới mở xem sót gì. Cố nhớ lại như vậy giữ chữ lâu hơn đọc đi đọc lại.",
    altTranh: "Đạo sĩ ngồi nghiêng, tay áp thẻ ngọc lên trán, các cột chữ bay về phía thẻ.",
  },
  {
    slug: "ngoai-phong", ten: "Thần Thức Ngoại Phóng", han: "神識外放", canhGioi: "truc-co",
    tomTat: "Trải thần thức ra quanh mình để dò đường, dò người.",
    cach: ["Nhắm mắt, nghe hơi thở cho lặng", "Thả thần thức ra từng vòng, vòng trong rõ rồi mới thả vòng sau", "Chạm thấy vật lạ thì dừng, không quét lại lần hai"],
    gia: "Quét trúng người mạnh hơn thì họ cũng thấy mình, và biết mình ở đâu.",
    tap: "Vào quán, nhìn một vòng mười giây rồi ngồi quay lưng lại. Kể thử: có mấy người, cửa ra ở đâu, ai mặc áo sáng màu.",
    altTranh: "Đạo sĩ đứng giữa những vòng sóng trên đất, nhận ra một người nấp sau tảng đá và một lá bùa giấu bên phải.",
  },
  {
    slug: "ngu-vat", ten: "Ngự Vật", han: "御物", canhGioi: "truc-co",
    tomTat: "Nhấc đồ vật bằng thần niệm, tay không chạm.",
    cach: ["Buộc một sợi thần niệm vào chỗ nặng nhất của vật", "Rót khí theo sợi cho vật nhẹ đi", "Nghĩ tới chỗ muốn nó đến, đừng nghĩ tới đường đi"],
    gia: "Sợi đứt giữa chừng thì vật rơi, người cầm sợi ù tai một lúc.",
    tap: "Gắp hai mươi hạt đậu sang bát khác bằng đũa. Để ý vào cái bát, đừng để ý vào tay. Tay sẽ bớt run.",
    altTranh: "Đạo sĩ đứng tấn, hồ lô, kiếm và chuông lơ lửng quanh đầu, mỗi vật nối với trán bằng một sợi chấm.",
  },
  {
    slug: "truyen-am", ten: "Truyền Âm Nhập Mật", han: "傳音入密", canhGioi: "truc-co",
    tomTat: "Nói thẳng vào tai một người giữa đám đông, môi không động.",
    cach: ["Tìm đúng người bằng thần thức, nhìn thấy mặt thì dễ hơn", "Gói câu nói vào một sợi thần niệm, càng ngắn càng tốt", "Chạm nhẹ vào tai họ rồi buông ngay"],
    gia: "Người có thần thức cao hơn đứng gần sẽ nghe được hết.",
    tap: "Rút điều muốn nói còn một câu mười chữ rồi mới nói. Nhìn mặt người nghe xem câu ấy đã tới chưa.",
    altTranh: "Hai đạo sĩ đứng đối diện, lời nói bay thành đường chấm qua đầu những người đứng giữa.",
  },
  {
    slug: "liem-tuc", ten: "Liễm Tức", han: "斂息", canhGioi: "kim-dan",
    tomTat: "Cuộn thần thức và khí vào trong, ai quét qua cũng tưởng là hòn đá.",
    cach: ["Thu hết thần thức về thức hải, đóng lại", "Cho hơi thở theo nhịp của vật bên cạnh, cây hay đá đều được", "Không nhìn về phía người đang tìm mình"],
    gia: "Trong lúc ẩn thì mù và điếc với xung quanh, không biết họ đã đi chưa.",
    tap: "Ngồi yên trên ghế công viên mười phút, thở theo nhịp lá lay. Đợi xem con chim đầu tiên quay lại sau bao lâu.",
    altTranh: "Những vòng dò quét qua một tảng đá lớn, trong đá thấp thoáng bóng người ngồi thiền.",
  },
  {
    slug: "lac-an", ten: "Thần Thức Lạc Ấn", han: "神識烙印", canhGioi: "kim-dan",
    tomTat: "Để lại dấu riêng trong pháp bảo, từ đó nó chỉ nhận một chủ.",
    cach: ["Rửa sạch dấu của chủ cũ, nếu có", "Tách một sợi thần niệm, ấn vào lõi pháp bảo", "Nuôi dấu bốn mươi chín ngày cho ăn sâu"],
    gia: "Dấu bị người khác xóa thì mình bị thương theo. Đừng in lên quá nhiều món.",
    tap: "Đặt chìa khóa đúng một chỗ, vừa đặt vừa nói thành tiếng: chìa khóa ở móc cạnh cửa. Bảy ngày là hết phải tìm.",
    altTranh: "Đạo sĩ ngồi trỏ kiếm chỉ vào chiếc nhẫn lớn đang phát sáng, giữa nhẫn hiện một dấu ấn vuông.",
  },
  {
    slug: "kinh-than-thu", ten: "Kinh Thần Thứ", han: "驚神刺", canhGioi: "nguyen-anh",
    tomTat: "Nén thần thức thành mũi kim, đâm thẳng vào thức hải đối phương.",
    cach: ["Nén thần thức lại còn một điểm", "Chờ lúc đối phương quét mình, đường họ mở cũng là đường mình vào", "Đâm một lần rồi thu về ngay"],
    gia: "Gặp thức hải cứng hơn thì kim gãy, nửa năm không dùng được thần thức.",
    tap: "Góp ý một việc, một lần, một câu, đúng lúc người ta sẵn sàng nghe. Nói xong thì thôi, không nhắc lại.",
    altTranh: "Một đạo sĩ đặt tay lên trán phóng ba mũi kim, người đối diện dựng khiên chắn, khiên đã nứt.",
  },
  {
    slug: "uy-ap", ten: "Uy Áp", han: "威壓", canhGioi: "hoa-than",
    tomTat: "Không ra tay, chỉ buông thần thức xuống là người khác phải cúi đầu.",
    cach: ["Đứng yên, thả thần thức ra hết tầm", "Hạ nó xuống chậm như hạ một tấm màn", "Thu lại ngay khi đối phương chịu lùi"],
    gia: "Dùng với người yếu là ỷ mạnh, dùng với người ngang sức thì lộ hết căn cơ.",
    tap: "Lúc nói chuyện căng, hạ giọng và nói chậm lại thay vì to lên. Hai chân đứng vững, đợi ba giây rồi mới trả lời.",
    altTranh: "Đạo sĩ đứng chắp tay sau lưng, hào quang lớn sau đầu, hai người hai bên cúi gập mình.",
  },
];

export const BI_THUONG = {
  dauHieu: ["Nhắm mắt vẫn thấy chói", "Nghe tiếng động chậm nửa nhịp", "Vật đang ngự tự rơi"],
  duong: ["Ngừng mọi thuật, kể cả ngự vật nhẹ nhất", "Quay về bài đầu tiên, mỗi ngày chỉ giữ một điểm", "Vết rách không tự liền thì mới dùng đan"],
};

export const NGOAI_DOI: LamThu[] = [
  {
    ten: "Quét một vòng trước khi đi",
    moTa: "Ngoại phóng thu nhỏ còn một căn phòng.",
    thoiGian: "10 giây, mỗi lần ra khỏi nhà",
    buoc: [
      "Dừng ở cửa, quay mặt lại nhìn vào phòng.",
      "Đưa mắt chậm từ trái sang phải, dừng ở ba chỗ: bếp, cửa sổ, ổ điện.",
      "Sờ túi: chìa khóa, ví, điện thoại. Chạm tới món nào nói thầm món ấy.",
    ],
    xong: "Xuống tới cổng không còn phải quay lên xem đã tắt bếp chưa.",
  },
  {
    ten: "Nghe trọn một câu",
    moTa: "Phần lớn thời gian ta nghe để chờ tới lượt nói.",
    thoiGian: "Một cuộc nói chuyện mỗi ngày",
    buoc: [
      "Chọn một người, một lần trong ngày. Úp điện thoại xuống.",
      "Nghe hết câu. Thấy câu trả lời hiện lên trong đầu thì thả nó ra, nghe tiếp.",
      "Họ dừng, đếm thầm tới hai. Thường họ sẽ nói thêm, và phần thêm ấy mới là chuyện chính.",
      "Nói lại ý họ bằng một câu của mình, rồi mới tới ý mình.",
    ],
    xong: "Người kia nói: đúng rồi, ý là vậy đấy.",
  },
  {
    ten: "Một lúc một việc",
    moTa: "Đỡ phải chẻ thần thức.",
    thoiGian: "25 phút",
    canCo: ["Giấy bút, đồng hồ hẹn giờ"],
    buoc: [
      "Cất điện thoại sang phòng khác. Để úp trên bàn thì vẫn mất một sợi canh nó.",
      "Viết việc sẽ làm lên giấy, đặt trước mặt.",
      "Làm tới khi chuông reo. Việc khác hiện lên thì ghi một chữ xuống tờ giấy ấy.",
      "Nghỉ năm phút, rồi xem mấy chữ đã ghi. Quá nửa không còn gấp nữa.",
    ],
    xong: "Tờ giấy có vài chữ, còn việc thì đi được một đoạn liền.",
  },
  {
    ten: "Thu về cuối ngày",
    moTa: "Những sợi còn vương ở công việc cũng cần được gọi về.",
    thoiGian: "5 phút trước khi ngủ",
    buoc: [
      "Viết ra mọi việc còn dang dở, mỗi việc một dòng, kèm bước kế tiếp của nó.",
      "Gấp sổ lại, để ngoài phòng ngủ.",
      "Ngồi trên mép giường, thở hít bốn ra sáu, mười hơi.",
      "Mỗi hơi thở ra, thu về một chỗ: từ chỗ làm, từ con đường, từ màn hình, về tới căn phòng này.",
    ],
    xong: "Nằm xuống mà đầu không lập danh sách nữa, vì danh sách đã nằm trong sổ.",
  },
];
