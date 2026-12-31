# Tu Tiên Đồ Thuyết

Sách tranh về đường tu tiên: linh khí, chín cảnh giới, công pháp có hình vẽ từng thế, đan phương và năm nghề luyện chế.

## Chạy

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # dựng bản tĩnh
npm start
```

## App điện thoại

App là chính trang này đóng gói bằng Capacitor, nằm gọn trong máy và chạy không cần mạng. Sửa nội dung hay giao diện xong thì đóng gói lại:

```bash
npm run app           # dựng bản tĩnh vào out/ rồi chép sang android/ và ios/
npm run app:android   # như trên, rồi cài lên máy Android đang nối adb
npm run app:icon      # vẽ lại icon và màn hình chờ từ app/icon.svg
npx cap open ios      # mở Xcode để chạy trên iPhone
```

Bản cài thử nằm ở `android/app/build/outputs/apk/debug/app-debug.apk`. Android cần JDK 21, đường dẫn khai trong `android/gradle.properties`.

Máy Xiaomi phải bật "Cài đặt qua USB" trong Tuỳ chọn nhà phát triển và bấm đồng ý mỗi lần cài.

## Sửa nội dung

Toàn bộ chữ nằm trong `data/`, trang tự dựng theo dữ liệu:

| Tệp | Nội dung |
| --- | --- |
| `data/linh-khi.ts` | Linh khí, thổ nạp, ngũ hành, linh thạch và thứ giống nó ngoài đời |
| `data/canh-gioi.ts` | Chín cảnh giới |
| `data/nhap-mon.ts` | Trang Nhập môn: chọn bài, bốn thế nền, lịch bốn tuần, khi nào dừng, từ điển |
| `data/bai-tap.ts` | Mười một bài tập thật: chuẩn bị, từng động tác, lỗi hay gặp, lộ trình, hỏi đáp |
| `data/cong-phap.ts` | Năm bộ chỉ có trong truyện, mỗi bộ kèm một việc làm thử được |
| `data/than-thuc.ts` | Tầm vươn, đường luyện và các thuật dùng thần thức |
| `data/dai-dao.ts` | Ba mươi đạo chia sáu nhóm, bốn bước cảm ngộ, năm độ sâu |
| `data/dan-duoc.ts` | Đan trong truyện và phương làm được trong bếp |
| `data/bach-nghe.ts` | Năm nghề và các vật phẩm luyện ra |
| `data/kieu.ts` | Kiểu dữ liệu. Thêm mục mới thì thêm slug ở đây trước |

Mỗi thế trong `data/bai-tap.ts` khai một trong hai kiểu, phòng tập đọc thẳng từ đó:

- `giay: 120` cho thế giữ yên, tính bằng giây.
- `lap: { vao, lan, hit, tho, ben }` cho thế lặp lại: số lần, lời nhắc lúc hít, lời nhắc lúc thở, tên hai bên nếu có đổi bên.

Tổng số phút của bài tự tính trong `components/gio-tap.ts`, đừng gõ tay vào nội dung nếu tránh được.

## Tranh

Tranh là SVG do script vẽ ra, lưu ở `public/hinh`. Đừng sửa tay tệp SVG, hãy sửa trong `scripts/ve` rồi chạy:

```bash
npm run ve                                      # vẽ lại toàn bộ
node scripts/ve/xem.mjs xem.png bat-doan-cam 4 300   # ghép thử một nhóm tranh để xem
```

Mỗi thế của công pháp ứng với một tranh `cong-phap/<slug>-<số thứ tự>.svg`.

## Chữ Hán

`app/fonts` chỉ chứa những chữ Hán đang dùng. Thêm chữ mới thì chạy `npm run font` (cần mạng), script báo lỗi nếu có chữ không font nào có.
