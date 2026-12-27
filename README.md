# Lịch âm Việt Nam 2027

Tra nhanh **13 ngày mùng 1 và 12 ngày rằm** trong năm dương lịch 2027. Bạn có thể thêm 25 ngày này vào ứng dụng lịch để xem cùng lịch sinh hoạt của gia đình.

[Tải tệp lịch .ics](./lich-am-2027.ics) · [Xem dữ liệu .csv](./lich-am-2027.csv) · [Xem lịch âm dương cả năm](https://ngayamlich.net/lich-am/nam/2027/)

## Cách thêm vào lịch cá nhân

1. Mở tệp [lich-am-2027.ics](./lich-am-2027.ics). Nếu GitHub hiện nội dung văn bản, chọn **Download raw file** để lưu tệp về máy.
2. Tạo một lịch riêng tên **Lịch âm 2027** trong ứng dụng bạn đang dùng. Mở hoặc nhập tệp vào lịch đó. Với Google Calendar, bạn có thể nhập trên máy tính rồi đồng bộ với điện thoại.
3. Kiểm tra ngày **06/02** có sự kiện mùng 1 tháng Giêng và **15/09** có Tết Trung Thu. Nếu đã thấy cả hai, bạn chỉ cần bật hiển thị lịch này trên các thiết bị còn lại.

Tệp dùng sự kiện cả ngày, để trạng thái rảnh và không đặt báo thức. Ứng dụng có thể áp dụng thông báo mặc định của bạn. Chỉ nhập một lần để tránh tạo sự kiện trùng.

## Tra theo tháng âm lịch

Hai cột giữa ghi thứ và ngày dương theo dạng ngày/tháng. T2 là thứ Hai, T7 là thứ Bảy, CN là Chủ nhật.

| Tháng âm | Mùng 1 | Ngày rằm | Dịp trùng với mùng 1 hoặc rằm |
| --- | --- | --- | --- |
| Chạp 2026 | T6 · 08/01 | T6 · 22/01 | — |
| Giêng | T7 · 06/02 | T7 · 20/02 | Tết Nguyên đán, Tết Nguyên Tiêu |
| Hai | T2 · 08/03 | T2 · 22/03 | — |
| Ba | T4 · 07/04 | T4 · 21/04 | — |
| Tư | T5 · 06/05 | T5 · 20/05 | Lễ Phật Đản |
| Năm | T7 · 05/06 | T7 · 19/06 | — |
| Sáu | CN · 04/07 | CN · 18/07 | — |
| Bảy | T2 · 02/08 | T2 · 16/08 | Lễ Vu Lan |
| Tám | T4 · 01/09 | T4 · 15/09 | Tết Trung Thu |
| Chín | T5 · 30/09 | T5 · 14/10 | — |
| Mười | T6 · 29/10 | T6 · 12/11 | Tết Hạ Nguyên |
| Mười một | CN · 28/11 | CN · 12/12 | — |
| Chạp 2027 | T3 · 28/12 | Sang năm 2028 | — |

**Vì sao tháng 9 dương lịch có hai ngày mùng 1?** Tháng Tám âm lịch bắt đầu ngày 01/09 và có 29 ngày. Đến 30/09 đã sang tháng Chín âm lịch. Vì vậy, đặt một sự kiện lặp lại theo tháng dương sẽ làm lệch ngày.

**Vì sao bảng có hai tháng Chạp?** Hai ngày 08/01 và 22/01 thuộc tháng Chạp năm Bính Ngọ. Ngày 28/12 mở đầu tháng Chạp năm Đinh Mùi. Rằm của tháng này là 11/01/2028, nằm ngoài phạm vi tệp.

## Dữ liệu và cách tạo lại tệp

Các ngày được đối chiếu theo lịch Việt Nam (UTC+7) trên [Ngày Âm Lịch](https://ngayamlich.net/). Cột `ngay_duong` dùng định dạng `YYYY-MM-DD`. Ba cột `ngay_am`, `thang_am`, `nam_am` biểu thị ngày âm tương ứng. Cột `dip_le` ghi một số dịp truyền thống. Lịch nghỉ có thể khác.

Để tạo lại tệp, đặt [tao-lich.mjs](./tao-lich.mjs) và `lich-am-2027.csv` cùng thư mục rồi chạy bằng Node.js 18 trở lên.

```sh
node tao-lich.mjs
```

Chương trình chạy ngoại tuyến, kiểm tra ngày trùng, thứ tự tháng và khoảng cách giữa các ngày trước khi ghi `lich-am-2027.ics`. Dữ liệu chỉ dành cho năm 2027.
