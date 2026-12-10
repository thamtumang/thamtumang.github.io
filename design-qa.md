# Quà tặng trong game — đối chiếu giao diện V2

Ngày: 10/12/2026. Runtime phát hành: `dao-sao-gift-v2a`. Phạm vi: làm lại phần trình bày và chuyển động của tình huống Đảo Sao trong repo hiện có, theo trang mẫu người dùng chọn. Không thay máy trạng thái, schema hoặc vùng lưu.

## Nguồn đối chiếu và bằng chứng

- Nguồn đã mở và chơi trực tiếp: https://khongmotminh.tphcm.gov.vn/?p=minigame/chat-nguoi-la/skin-anh-game-thu-tang-skin . Đã xem mở đầu, nhánh tò mò, phản hồi và màn cuộc gọi; đồng thời mở nguồn trong iframe 390×844 để xem cách xếp dọc.
- Source visual truth: `/workspace/shared/gift-v2-qa/reference.jpg`, `reference-390.jpg`.
- Bản render đối chiếu: `https://thamtumang.github.io/ca-truc/qua-tang/preview-v2.html?review=3` trước khi đưa vào đường mặc định; cùng app/style với bản chính thức, trừ việc sửa khoảng trắng ở dòng nhắc dữ liệu mẫu.
- Implementation: `/workspace/shared/gift-v2-qa/implementation-first.jpg`, `implementation-final.jpg`, `implementation-390.jpg`, `implementation-320.jpg`.
- Full-view comparison: `/workspace/shared/gift-v2-qa/comparison-first.jpg`, `comparison-final.jpg`.
- Focused comparison: `/workspace/shared/gift-v2-qa/comparison-core.jpg`, `comparison-mobile.jpg`.
- Desktop nguồn và bản cuối đều 1363×936 pixel/CSS viewport, DPR 1; không giả định screenshot @2x. Cặp core crop bỏ chrome ngoài khung chat, giữ tỉ lệ ảnh; source (403,55)-(1315,840), implementation (335,57)-(1328,868), mỗi khung co theo tỉ lệ tối đa 700 px để đọc cùng một đầu vào. Cặp mobile crop đúng 390×844, đặt cạnh nhau, không kéo giãn.
- Nguồn và bản mới có nội dung, thương hiệu riêng nên so theo cấu trúc, nhịp, màu, kiểu chữ và khả năng dùng; không gọi đây là bản sao pixel tuyệt đối.
- Local preview relay đã báo Site Unavailable dù đã thử khởi động server; không tính việc khởi chạy là kiểm thành công. Đối chiếu thực hiện với bản review trên Pages trong cùng repo, giữ đường chơi mặc định cũ cho tới khi kiểm xong.

## Lịch sử phát hiện và sửa

1. [P1, đã sửa] Chữ chat/nút trên desktop nhỏ hơn mẫu rõ rệt. Bản đầu 15.04/14.72 px; nguồn chat ~19.87 px. Tăng chat lên 18.4 px, lựa chọn 17.6 px và tăng tiêu đề; so lại trong comparison-core và comparison-final.
2. [P2, đã sửa] Mobile bản đầu có toàn trang dài 980 px trong iframe 844 px, lựa chọn thứ ba nằm dưới khung. Chuyển vùng chơi sang flex theo chiều cao viewport; hội thoại cuộn riêng, hành động giữ dưới và có vùng cuộn riêng khi nhiều nút. Bản cuối 390×844 có documentHeight=844, actions y≈604…836; 320×740 có documentHeight=740, actions y≈500…732. Không tràn ngang, cả ba lựa chọn mở đầu nhìn thấy.
3. [P2, đã sửa] Màn hình desktop có thanh cuộn ngoài do phần aria-live tuyệt đối ở vị trí tự động dưới app. Đặt vùng sr-only tại top/left 0. Bản cuối documentHeight=viewportHeight=936.
4. [P2, đã sửa] Cột trái thiếu khối QR làm nhịp bố cục lệch mẫu. Thêm mã QR thật vào URL game của dự án; thu nhân vật cho vừa cột như bố cục nguồn. Bản cuối có logo riêng, tiêu đề, QR, nhân vật và chú thích.
5. [P3, đã sửa] Khi ẩn `<br>` trên mobile, hai câu nhắc dữ liệu bị nối sát dấu chấm. Bổ sung khoảng trắng trong nội dung.

## Năm bề mặt đã xem

| Bề mặt | Kết quả |
| --- | --- |
| Typography | Be Vietnam Pro từ bộ font local hiện có; cỡ chữ chat/nút đã tăng sau so ảnh. Tiêu đề và nhãn đậm rõ, tiếng Việt hiển thị đủ dấu. Ở 320 px tên miền và phụ đề xuống dòng, không cắt chữ. Baloo 2 chỉ dùng trong hình quà/tên game cho nhận diện riêng |
| Layout và spacing | Nền xanh, cột trái, khung bo 28 px, header tím, chat trái/lựa chọn phải, nền chấm và nút bo như mẫu; hành động căn giữa trên desktop, xếp dưới ở mobile. Tỉ lệ ngoài điều chỉnh để chạy trong cửa sổ game hiện hữu |
| Colors/tokens | Nền #243e8c, rail #192c68, header gradient #8540ab → #1b2247, chat #f0f2f9, lựa chọn trắng viền nhạt. Màu không báo đáp án đúng/sai trước quyết định |
| Images | Nhân vật ngôi sao và rương quà tạo riêng bằng built-in image generation, có alpha; đóng gói WebP 600px ~54KB trong SVG image wrapper để đưa qua Git connector. Đây là ảnh raster tạo mới, không vẽ gần đúng linh vật nguồn bằng CSS/SVG. QR là dữ liệu mã hóa thật bằng qrcode; icon và logo từ bộ tài nguyên sẵn có của chính repo |
| Copy/content | Giữ chuyện Đảo Sao, thông tin mẫu, lời phản hồi và bốn kết. Nhãn người gửi tự đặt luôn rõ; nguồn chỉ xác nhận quy trình. Không thêm điểm “an toàn 100%”, A/B/C, màn nhập tên hay cuộc gọi vì các yếu tố này không thuộc kịch bản đã chốt |

Các khác biệt thương hiệu/ảnh/kịch bản, không lấy thanh điểm an toàn và không tạo thêm màn nhập tên là ràng buộc sản phẩm đã có; không tính là thiếu chức năng cần sao chép từ trang mẫu.

## Tương tác và chuyển động đã kiểm

- Trực tiếp mở nguồn Sự kiện, hỏi người nhắn về khác biệt, dừng và xem kết.
- Trực tiếp gửi thông tin mẫu, từ chối mã và gửi yêu cầu hỗ trợ; nội dung đúng trạng thái.
- Trực tiếp gửi cả hai, thấy tin thiết bị lạ, dừng; xem trước/hủy/xác nhận báo cáo.
- Trên iframe 320×740: Enter mở game, tự mở Sự kiện, Escape về chat; lựa chọn nằm trong viewport.
- Tab từ tiêu đề vào lựa chọn đầu, focus outline thực sự là solid.
- Nút Giảm chuyển động: aria-pressed=true; computed animation-name của nhân vật thành none. Controller fixture kiểm thêm thay đổi này không ghi thành hành động tình huống và giữ khi chơi lại.
- Tin mới vào 0.28s, tin người chơi từ phải, lựa chọn vào ngắn, mở nguồn 0.23s, vùng thông tin gửi/mã vào, nhân vật trôi nhẹ 5.5s; không chặn thao tác hoặc bắt đợi gõ từng chữ.
- Có `prefers-reduced-motion`; chưa bật thử tùy chọn cấp hệ điều hành thật.
- Đã lấy mẫu 144 frame thật từ Chrome trong thao tác reset → kiểm tra → Sự kiện → hỏi khác biệt → trang nhận quà → gửi thông tin → gửi mã. Clip được mã hóa từ frame thật, rút ngắn khoảng nghỉ giữa các thao tác; không dùng ảnh dựng làm giả chuyển động.
- Console có lỗi content-script của extension Chrome (nguồn chrome-extension://); không thấy lỗi JavaScript từ app trong những bước đã kiểm. Không ghi lỗi extension thành lỗi game.

## Kiểm kỹ thuật, tài nguyên và giới hạn

- `node --test tests/*.test.cjs`: 15/15 tệp kiểm qua; bao gồm game gốc, ca Minh, Vy lưu trữ, lưu khách/tài khoản và Đảo Sao.
- `node --check ca-truc/qua-tang/app.js`, `git diff --check`: qua.
- Không sửa `payment-v1`, Store hoặc backend; giữ `gift-game-v1`, schema 1. Preference motionOff nằm riêng trong trạng thái của tình huống mới.
- Không lấy logo, robot, ảnh quà, nội dung hội thoại, CSS hoặc JS của trang nguồn. Thiết kế được triển khai lại trong repo của dự án; font local theo OFL có sẵn, icon/brand giữ từ repo.
- Prompt ảnh: nhân vật ngôi sao vàng nguyên bản có áo choàng/mũ thám tử tím, cạnh rương tím-vàng và đá sao xanh, phong cách 3D mềm, nền trong suốt, không chữ/logo. Tạo bằng built-in image tool, không dùng API key; asset dự án: `ca-truc/qua-tang/assets/star-detective.svg`.
- Chưa kiểm cảm ứng vật lý, Safari/Firefox, trình đọc màn hình, đăng nhập Firebase thật, đổi máy tiếp tục hoặc phóng to chữ 200%. Không gọi iframe hẹp là thử cảm ứng thật.

## Checklist

- [x] Mở và chơi nguồn trực tiếp; desktop và nguồn trong iframe 390 px.
- [x] So ảnh full-view, vùng chat và mobile trong cùng đầu vào.
- [x] Sửa cỡ chữ, vùng lựa chọn mobile, overflow desktop và cột QR; chụp/so lại.
- [x] Kiểm nhánh chính, bàn phím và giảm chuyển động.
- [x] Giữ máy trạng thái, schema và dữ liệu khác.
- [x] Không còn lỗi P0/P1/P2 có thể hành động trong phạm vi các màn đã kiểm; các giới hạn thiết bị nêu riêng.

final result: passed

## Xác nhận đường chơi sau phát hành

Commit mã `01702dfbc6b2a58ebb227de8d89a9a24ae4c9332`, runtime `dao-sao-gift-v2a`, đã trực tiếp thấy qua `game-goc.html → khách → nhấp đúp Ca trực`. Iframe thật 1363×853: không tràn ngang/dọc; chân cột trái kết thúc ở y=833, nằm trong khung. Ảnh `/workspace/shared/gift-v2-qa/live-game-goc.jpg`.

Đã thực hiện thêm trên đường thật: kiểm tra → Sự kiện → tắt chuyển động → Về desktop → mở lại. Màn Sự kiện và motionOff vẫn giữ; dừng → chơi lại vẫn giữ motionOff. Sau kiểm đã trả game về mở đầu và bật lại hiệu ứng.
