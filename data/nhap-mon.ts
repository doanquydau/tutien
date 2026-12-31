import type { HoiDap, LamThu, Loi, Muc, SlugCongPhap } from "./kieu";

/** Chọn bài theo tình trạng của người tập. */
export const CHON_BAI: { neu: string; bai: SlugCongPhap; vi: string }[] = [
  { neu: "Chưa tập gì bao giờ", bai: "tinh-toa", vi: "Một cái đệm là đủ. Các bài ngồi khác đều dựa vào bài này." },
  { neu: "Ngồi máy cả ngày, mỏi vai lưng", bai: "bat-doan-cam", vi: "Tám động tác đứng tại chỗ, kéo giãn đúng những chỗ bị co." },
  { neu: "Khó ngủ, nằm xuống là nghĩ", bai: "thinh-tuc", vi: "Nằm trên giường, chỉ tập bước một. Ngủ quên giữa chừng cũng tốt." },
  { neu: "Hay xao nhãng, đọc trước quên sau", bai: "thu-nhat", vi: "Một ngọn nến, tập đi tập lại đúng một việc là quay về." },
  { neu: "Ngồi yên thì bồn chồn", bai: "that-tinh-bo", vi: "Đi chậm theo bảy điểm dưới sàn. Chân bận thì đầu mới yên." },
  { neu: "Chân yếu, đứng một lúc là mỏi", bai: "tram-trang", vi: "Đứng yên mà nặng. Bắt đầu hai ba phút, đứng cao." },
  { neu: "Cứ đếm hơi thở là thấy căng", bai: "luc-tu-quyet", vi: "Đọc khẽ một âm lúc thở ra, hơi tự dài mà không phải đếm." },
  { neu: "Muốn tập chung với trẻ con", bai: "ngu-cam-hy", vi: "Làm hổ, làm gấu, làm hạc. Trẻ con làm đúng hơn người lớn." },
  { neu: "Đã ngồi đều vài tháng", bai: "toa-vong", vi: "Bỏ bớt chỗ bám. Chưa có nền thì khoan." },
];

export const TRUOC_KHI: Muc[] = [
  { ten: "Chỗ", moTa: "Một góc cố định, rộng bằng chiếc chiếu con, không ai đi ngang. Sàn khô, không trơn." },
  { ten: "Giờ", moTa: "Cùng một giờ mỗi ngày, gắn sau một việc đã quen: rửa mặt xong, tắt bếp xong. Đừng chờ lúc rảnh." },
  { ten: "Bụng", moTa: "Ăn no thì đợi một tiếng, bài cúi gập thì hai tiếng. Đói quá thì ăn nửa quả chuối." },
  { ten: "Áo", moTa: "Rộng, co giãn được. Nới thắt lưng, tháo đồng hồ. Bài ngồi thì tháo kính, bài đứng và bài đi thì cứ đeo." },
  { ten: "Điện thoại", moTa: "Bật Không làm phiền rồi mở phòng tập, để chuông vừa đủ nghe. Nó giữ màn hình sáng, đếm giờ và gõ chuông thay mình." },
];

/** Tranh minh họa lấy lại từ các bài đã có. */
export const BON_NEN: (LamThu & { tranh: string; alt: string })[] = [
  {
    tranh: "cong-phap/tieu-chu-thien-1", alt: "Người ngồi nghiêng, điểm sáng ở bụng dưới, chỗ gọi là hạ đan điền.",
    ten: "Tìm đan điền",
    moTa: "Sách nào cũng bảo để ý ở đan điền mà ít ai chỉ nó ở đâu.",
    thoiGian: "1 phút",
    buoc: [
      "Khép bốn ngón tay lại, đặt ngang bụng, mép ngón trỏ nằm ngay dưới rốn.",
      "Mép dưới của ngón út là chỗ cần tìm. Bốn ngón tay của mình là ba thốn của chính mình.",
      "Ấn nhẹ vào đó rồi ho khẽ một tiếng. Chỗ vừa gồng lên dưới tay chính là vùng ấy.",
      "Nó là một vùng cỡ nắm tay ở sâu bên trong, không phải một điểm trên da. Lệch một chút không sao.",
    ],
    xong: "Bỏ tay ra vẫn chỉ lại đúng chỗ được, không phải đo.",
  },
  {
    tranh: "cong-phap/tinh-toa-3", alt: "Người ngồi nghiêng, mũi tên chỉ hơi thở vào ra ở mũi và bụng phồng ra trước.",
    ten: "Thở bằng bụng",
    moTa: "Hơi xuống bụng hay lên vai, nhìn vào gương là biết.",
    thoiGian: "3 phút",
    canCo: ["Một cuốn sách, chỗ nằm phẳng"],
    buoc: [
      "Nằm ngửa, co gối, đặt sách lên bụng dưới, một tay để trên ngực.",
      "Hít bằng mũi bốn nhịp cho sách nâng lên. Tay trên ngực gần như đứng yên.",
      "Thở ra sáu nhịp cho sách hạ xuống. Mỗi nhịp chừng một giây.",
      "Đủ mười tám hơi thì ngồi dậy, làm lại trước gương. Vai nhô lên là hơi còn ở ngực.",
    ],
    xong: "Trong gương, vai đứng yên còn bụng thì động.",
  },
  {
    tranh: "cong-phap/tram-trang-3", alt: "Người đứng nghiêng, đường chấm thẳng từ đỉnh đầu qua vai, hông xuống mắt cá.",
    ten: "Đứng cho thẳng",
    moTa: "Thẳng theo cảm giác thường là đang ưỡn. Bức tường không nói dối.",
    thoiGian: "2 phút",
    buoc: [
      "Đứng quay lưng vào tường, gót cách tường ba phân. Mông, lưng trên và sau đầu chạm tường.",
      "Luồn bàn tay qua thắt lưng. Vừa lọt một bàn tay là đúng, lọt cả nắm tay là đang ưỡn.",
      "Ưỡn thì chùng gối một chút, cho xương cụt rơi xuống, thắt lưng tự phẳng lại.",
      "Giữ nguyên dáng ấy, bước ra khỏi tường một bước. Đứng mười hơi.",
      "Lùi về tường kiểm tra lại xem còn giữ được không.",
    ],
    xong: "Lùi về tường mà ba chỗ cùng chạm một lúc.",
  },
  {
    tranh: "cong-phap/bat-doan-cam-7", alt: "Người đứng trung bình tấn, hai chân mở rộng, gối chùng, lưng thẳng.",
    ten: "Trung bình tấn",
    moTa: "Còn gọi là thế cưỡi ngựa. Bát Đoạn Cẩm dùng nó ba lần.",
    thoiGian: "2 phút",
    buoc: [
      "Hai chân song song, rộng gấp rưỡi vai. Mũi chân hướng trước hoặc hơi mở ra.",
      "Đẩy mông ra sau và ngồi xuống như tìm một chiếc ghế cao. Lưng dài, không cúi gập.",
      "Nhìn xuống: gối cùng hướng với mũi chân, không chụm vào trong, không vượt qua mũi chân.",
      "Xuống tới chỗ đùi bắt đầu nóng thì dừng. Người mới chỉ cần thấp hơn lúc đứng một gang tay.",
      "Giữ năm hơi, đứng lên bằng cách đạp hai chân xuống sàn. Làm ba lượt.",
    ],
    xong: "Mỏi ở đùi. Nếu đau ở khớp gối thì đứng cao lên hoặc bước hẹp lại.",
  },
];

export const BON_TUAN: { ten: string; viec: string; sang: string; toi: string; qua: string }[] = [
  {
    ten: "Tuần 1", viec: "Làm quen",
    sang: "Học hai đoạn Bát Đoạn Cẩm mỗi ngày, bốn ngày là đủ tám đoạn. Ba ngày còn lại ôn.",
    toi: "Tĩnh Tọa mức Ngắn. Chỉ lo thế ngồi và nhịp bốn sáu.",
    qua: "Có mặt đủ năm ngày. Đúng sai tính sau.",
  },
  {
    ten: "Tuần 2", viec: "Ghép lại",
    sang: "Bát Đoạn Cẩm mức Ngắn, cả tám đoạn, nhìn theo phòng tập.",
    toi: "Tĩnh Tọa mức Ngắn, nửa sau thôi đếm nhịp.",
    qua: "Làm hết bài mà không phải dừng lại đọc.",
  },
  {
    ten: "Tuần 3", viec: "Đủ bài",
    sang: "Bát Đoạn Cẩm mức Đủ, năm ngày. Bắt đầu ghép hơi thở.",
    toi: "Tĩnh Tọa mức Đủ. Bận quá thì ngồi ba phút, đừng bỏ trống.",
    qua: "Ngồi mười phút mà không ngóng chuông.",
  },
  {
    ten: "Tuần 4", viec: "Thêm một bài của mình",
    sang: "Giữ như tuần 3. Một ngày thử tắt màn hình, tự làm theo trí nhớ.",
    toi: "Hai buổi thay Tĩnh Tọa bằng bài đã chọn ở bảng trên, mức Ngắn.",
    qua: "Biết mình hợp ngồi, đứng hay đi. Từ đây tự xếp lịch được.",
  },
];

export const MOT_BUOI: { luc: string; ten: string; moTa: string }[] = [
  { luc: "Phút 0", ten: "Vào chỗ", moTa: "Dựng điện thoại ở chỗ liếc là thấy, thở ra ba hơi dài. Nói thầm hôm nay tập bài gì." },
  { luc: "Phút 1", ten: "Làm ấm", moTa: "Đi tại chỗ, xoay vai, cổ tay, cổ chân, mỗi chỗ năm vòng." },
  { luc: "Phút 3", ten: "Bài chính", moTa: "Một bài động hoặc một bài ngồi, mức Ngắn. Chỉ để ý một điều, ví dụ hôm nay là vai." },
  { luc: "Phút 11", ten: "Thu công", moTa: "Hai tay úp lên bụng dưới, đứng hoặc ngồi yên vài hơi. Xoa tay, vuốt mặt." },
  { luc: "Phút 14", ten: "Ghi một dòng", moTa: "Bài gì, mấy phút, chỗ nào mỏi, xong thấy sao. Uống nước." },
];

export const TU_CHAM = [
  "Có lúc nào nín thở không? Có thì động tác đang quá sức",
  "Mỏi ở đâu? Ở bắp thịt là được, ở khớp là phải chỉnh lại thế",
  "Đứng dậy thấy tỉnh hơn hay đờ hơn? Đờ thì lần sau tập ngắn lại, mở mắt nhiều hơn",
  "Mai có muốn tập tiếp không? Không muốn chút nào thì hôm nay đã quá tay",
];
export const NHAT_KY = [
  "Thứ hai, sáng. Tĩnh Tọa 5 phút. Chân trái tê từ phút thứ ba. Đầu chạy suốt. Xong thấy dịu.",
  "Thứ ba, sáng. Đoạn 1 và 2. Vai phải kêu lục cục, nâng thấp lại thì hết.",
  "Thứ tư, tối. Tĩnh Tọa 5 phút. Kê đệm cao hơn, hết tê. Buồn ngủ, mai chuyển lên sáng.",
];

export const HOI_BAC_SI = [
  "Bệnh tim, huyết áp chưa ổn định, từng đột quỵ",
  "Mới mổ, thoát vị đĩa đệm, chấn thương gối hoặc cổ, loãng xương",
  "Đang mang thai",
  "Hen hoặc bệnh phổi nặng, động kinh, tăng nhãn áp",
  "Đang điều trị lo âu nặng, trầm cảm, loạn thần, hoặc vừa trải qua một cú sốc lớn",
];

export const PHAI_DUNG: Loi[] = [
  { loi: "Đau thắt ngực, khó thở, vã mồ hôi lạnh, ngất, méo miệng, nói khó, yếu một bên người", sua: "Dừng ngay, gọi 115" },
  { loi: "Chóng mặt, tê môi, tê đầu ngón tay", sua: "Ngồi xuống, thở như bình thường. Thường là do thở quá nhiều, vài phút là hết. Không hết thì đi khám" },
  { loi: "Đau nhói ở khớp hoặc chạy dọc xuống chân", sua: "Bỏ thế ấy, đừng ráng. Nghỉ vài hôm chưa đỡ thì đi khám" },
  { loi: "Bồn chồn, sợ hãi tăng dần khi nhắm mắt", sua: "Mở mắt, đứng dậy, gọi tên năm món đồ trong phòng. Lần sau chọn bài đứng hoặc bài đi" },
  { loi: "Thấy mình xa lạ, mọi thứ như không thật, sang hôm sau vẫn còn", sua: "Ngưng các bài ngồi, kể cho người nhà và gặp bác sĩ" },
  { loi: "Nhiều đêm gần như không ngủ mà vẫn thấy sung sức lạ thường", sua: "Ngưng tập, nói với người nhà và đi khám sớm. Đó không phải đột phá" },
];

/** Chữ hay gặp trong phần hướng dẫn. */
export const CHU_TAP: Muc[] = [
  { ten: "Hạ đan điền", moTa: "Vùng bụng dưới, cách rốn bốn ngón tay. Chỗ để đặt sự chú ý." },
  { ten: "Nhịp", moTa: "Một tiếng đếm thầm, chừng một giây. Hít 4 thở 6 là mười giây một hơi." },
  { ten: "Điều thân, điều tức, điều tâm", moTa: "Chỉnh dáng, chỉnh hơi thở, rồi tâm tự lắng. Luôn theo thứ tự ấy." },
  { ten: "Thu công", moTa: "Vài động tác kết thúc: tay về bụng, xoa tay, vuốt mặt. Giống như tắt máy cho đúng cách." },
  { ten: "Xả tọa", moTa: "Thu công của bài ngồi. Thêm phần gỡ chân, duỗi chân cho hết tê." },
  { ten: "Trung bình tấn", moTa: "Hai chân mở rộng, gối chùng, lưng thẳng như ngồi trên yên ngựa." },
  { ten: "Hư bộ", moTa: "Một chân chịu hết sức nặng, chân kia chỉ chạm nhẹ, nhấc lên lúc nào cũng được." },
  { ten: "Kiếm chỉ", moTa: "Ngón trỏ và ngón giữa duỗi thẳng, ngón cái giữ hai ngón còn lại. Tay thay cho kiếm." },
  { ten: "Nhâm, Đốc", moTa: "Hai đường người xưa vẽ giữa thân: Nhâm ở phía trước, Đốc ở sau lưng." },
  { ten: "Tam tiêu", moTa: "Chữ của y học cổ truyền, chỉ ba phần trên, giữa, dưới của thân. Không phải một cơ quan riêng." },
];

/** Đơn vị xưa hay gặp trong truyện, đổi ra gần đúng. */
export const CHU_DO: Muc[] = [
  { ten: "Canh giờ", moTa: "Hai tiếng. Một ngày có mười hai canh giờ." },
  { ten: "Giờ Tý", moTa: "Từ 11 giờ đêm tới 1 giờ sáng." },
  { ten: "Khắc", moTa: "Chừng mười lăm phút." },
  { ten: "Một nén nhang", moTa: "Khoảng nửa tiếng, tùy nhang dài ngắn." },
  { ten: "Một tuần trà", moTa: "Chừng mười lăm phút, đủ uống xong một ấm." },
  { ten: "Trượng", moTa: "Hơn ba mét. Mười trượng là một khoảnh sân rộng." },
  { ten: "Dặm", moTa: "Trong truyện Trung Hoa là khoảng nửa cây số, không phải dặm Anh." },
  { ten: "Thốn", moTa: "Bề ngang ngón cái của chính mình. Bốn ngón khép lại là ba thốn." },
];

export const HOI_NHAP_MON: HoiDap[] = [
  { hoi: "Tập bao lâu thì thấy khác?", dap: "Dịu người, nhẹ vai thì ngay buổi đầu. Chân khỏe, thuộc bài thì chừng một tháng. Bớt xao nhãng thì chậm hơn, thường người khác nhận ra trước mình." },
  { hoi: "Một ngày nên tập mấy bài?", dap: "Một bài động, một bài ngồi là đủ. Tháng đầu đừng quá hai bài, tập nhiều thứ thì không thứ nào thành nếp." },
  { hoi: "Bỏ mất một tuần rồi thì sao?", dap: "Quay lại ở mức Ngắn, coi như tuần 2. Không tập bù. Ai cũng bỏ vài lần, người tập lâu chỉ là người quay lại nhiều lần." },
  { hoi: "Đang ốm có tập không?", dap: "Sốt, đau nhức cả người, ho nặng thì nghỉ hẳn. Sổ mũi nhẹ thì ngồi thở vài phút hoặc tập nửa bài." },
  { hoi: "Có cần thầy không?", dap: "Mức ở trang này thì tự tập được. Muốn sửa dáng thì học vài buổi với người dạy, hoặc quay phim mình rồi so với tranh. Tiểu Chu Thiên mà muốn đi sâu thì nhất định phải có thầy." },
  { hoi: "Mấy bài ghi Truyền thuyết có tập được không?", dap: "Không, chúng ở trong truyện. Nhưng cuối mỗi bài có một việc làm thử được, như dựng cây chổi trên tay thay cho ngự kiếm." },
];
