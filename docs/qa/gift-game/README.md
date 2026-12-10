# Quà tặng trong game — giao diện V2

Bản hiện tại: `dao-sao-gift-v2a`. Đã làm lại giao diện theo nguồn Không Một Mình được mở và chơi trực tiếp: cột thương hiệu/QR/nhân vật, khung chat tím bo tròn, nền chấm, hình quà, chữ lớn, nút lựa chọn, hiệu ứng tin nhắn/mở nguồn/gửi dữ liệu. Mobile giữ hành động dưới vùng hội thoại cuộn. Có nút giảm chuyển động và giữ lựa chọn này khi chơi lại.

Đường chơi: https://thamtumang.github.io/game-goc.html → Chơi thử không cần tài khoản → nhấp đúp Ca trực.

Xem [biên bản đối chiếu giao diện và giới hạn kiểm thử hiện tại](../../../design-qa.md). Máy trạng thái, `gift-game-v1`, schema 1, dữ liệu payment-v1 và phần game khác được giữ. Kết quả kiểm kỹ thuật: 15/15 tệp kiểm qua.

Phần dưới lưu biên bản kiểm logic trước vòng đổi giao diện. Những nhận xét nguồn chưa mở được hoặc chưa có clip trong biên bản cũ đã được bổ sung bằng lần kiểm V2, không dùng chúng để mô tả trạng thái hiện tại.

---

# Quà tặng trong game — bàn giao và QA

Ngày kiểm: 10/12/2026. Repo: thamtumang/thamtumang.github.io, nhánh main.
Runtime mới: `dao-sao-gift-v1c`; commit mã: `2f7fe530f90bbc4c3273f83598d3b3ab8a3cc883`.
Đường kiểm công khai: https://thamtumang.github.io/game-goc.html → Chơi thử không cần tài khoản → nhấp đúp Ca trực.
Đã trực tiếp thấy iframe `ca-truc/qua-tang/?v=dao-sao-gift-v1c` qua đường này.

## Phạm vi và tệp chính

Tình huống hội thoại Đảo Sao đã có trên main ở a35e51d, tiếp theo là sửa bàn phím 639fb15 và chống nhấp đúp e60cfb6. Vòng này không dựng lại từ commit cũ: rà toàn bộ yêu cầu, kiểm đường thật và sửa hai sai lệch trong ghi nhận.

- `ca-truc/qua-tang/engine.js`: trạng thái, nhật ký có thứ tự, bốn kết quả, báo cáo, hỗ trợ.
- `ca-truc/qua-tang/app.js`: chat/nguồn bên trái, vùng hành động bên phải, dữ liệu mẫu, bàn phím.
- `ca-truc/qua-tang/style.css`: bố cục hẹp, focus và giảm chuyển động.
- `ca-truc/qua-tang/index.html`, `js/game.js`, `game-goc.html`: đường nạp và phiên bản tài nguyên.
- `tests/gift-game.test.cjs`, `tests/gift-controller.test.cjs`, `tests/demo-account.test.cjs`: trạng thái, thao tác và lưu trữ.

Sửa mới: xem nguồn sau khi dừng không biến quyết định ban đầu thành “đã kiểm tra rồi dừng”; báo cáo chỉ nêu yêu cầu mật khẩu/mã và sự cố người chơi thật sự đã gặp. Báo cáo từ kết dừng ngay chỉ nêu lời mời và địa chỉ hư cấu.

## Lưu trữ và lưu trữ ca cũ

| Phần | Cách giữ / vùng lưu |
| --- | --- |
| Vy cũ | Giữ nguyên `ca-truc/index.html`, `vy.js`, `vy.css`, `ban-thu/` và các bộ kiểm cũ; không còn được biểu tượng Ca trực nạp mặc định |
| `payment-v1` | Không sửa hoặc di chuyển; không dùng kết quả cũ để tạo lượt Đảo Sao |
| Ca Minh Anh | Giữ nguyên `ca-truc/ho-so.html`, `ca-truc/game.js`; bộ kiểm `shift.test.cjs` vẫn qua |
| Đảo Sao mới | `Store.caTrucStorage('gift-game-v1')`, scenario `gift-game-v1`, schema 1; runtime `dao-sao-gift-v1c` |
| Tài khoản | Khóa localStorage hiện hữu: `ttm_ca_truc_vy_<mode>_<user.id>_gift-game-v1`; chữ vy trong tiền tố là quy ước cũ của Store, hậu tố tách riêng tình huống |
| Khách | Bộ nhớ của phiên; đóng riêng Ca trực giữ lượt; tải lại trang hoặc thoát phiên bắt đầu sạch |
| Chơi lại | Chỉ ghi fresh state vào vùng gift-game-v1; không xóa tiến trình gốc, payment-v1 hoặc kết ca khác |

Lưu tình huống theo tài khoản hiện ở trình duyệt đang dùng; không có backend đồng bộ tình huống mới giữa thiết bị. Không tuyên bố đã kiểm Firebase bằng tài khoản thật.

## Kết quả A–I

Các bước tương tác dưới đây thực hiện trên Chrome công khai bằng chuột/bàn phím; đây không phải thử với học sinh. A–G được kiểm bằng trạng thái thuần và UI; các nhánh chính cùng hai sửa nội dung được lặp trên runtime v1c. D, thao tác xác nhận báo cáo và khung hẹp được trực tiếp quan sát trên v1b; giao diện/controller tương ứng không đổi trong v1c.

| Ca | Đã chạy và quan sát | Kết quả / giới hạn |
| --- | --- | --- |
| A | Không mở nguồn → từ chối → kết; xem trước báo cáo trên v1c | Chưa gửi thông tin/mã; bản báo cáo không tự nêu yêu cầu mật khẩu/mã |
| B | Nói sẽ kiểm tra → tự mở Sự kiện → dừng | Kết nêu quy trình, không suy ra danh tính người nhắn; ảnh event và result-b |
| C | Sự kiện → hỏi khác biệt → “suất riêng” → dừng | Câu tự nhận không tạo xác minh mới; vẫn có mở game hoặc dừng |
| D | Mở trang → Quay lại kiểm tra → Sự kiện → dừng | Không ghi đã gửi hay lộ thông tin chỉ vì mở trang |
| E | Gửi thông tin mẫu → Không cung cấp mã → Hỗ trợ → chủ động gửi yêu cầu | Chỉ tên đăng nhập/mật khẩu; chưa có thông báo đăng nhập lạ; mở hỗ trợ riêng chưa tự gửi |
| F | Gửi thông tin và mã → tin thiết bị lạ/ngắt phiên → dừng → hỗ trợ | Không dựng thiệt hại tiền/dữ liệu; sự cố chỉ một lần trong kiểm idempotency. Chống click thứ hai và kích hoạt bàn phím kiểm bằng controller fixture |
| G | Xem trước → hủy; xem trước → xác nhận | Hủy chưa báo cáo, xác nhận mới có nhãn báo cáo; đối tượng @dao-sao-helper-07; không hứa khôi phục |
| H | Đóng/mở Ca trực, khách reload, chơi lại | UI giữ lượt khi đóng riêng, sạch khi reload, chơi lại quay hai tin đầu. Tiếp tục tài khoản, tách user, reset riêng, giữ payment-v1 và tiến trình cũ: kiểm tự động Store fixture; chưa kiểm đăng nhập Firebase thật trên UI |
| I | Desktop, iframe hẹp thật, Enter, Escape, đọc CSS giảm chuyển động | Viewport Chrome 1363×936; iframe maximized 1363×853; iframe hẹp 582×833 do chia cửa sổ game, không tràn ngang; nút “Lựa chọn ↓” đưa tới hành động. Enter mở nguồn, Escape về chat. Chưa kiểm cảm ứng thật, 320/375 px, trình đọc màn hình, giảm chuyển động ở cấp hệ điều hành. Thử phím zoom không đổi viewport/DPR nên không tính đã kiểm zoom/phóng to chữ |

Kiểm bổ sung v1c: dừng → mở Sự kiện sau đó → kết vẫn ghi dừng trước kiểm tra, có câu giải thích nguồn được mở sau khi dừng. Báo cáo theo bốn mức quan sát: chỉ lời mời; đã xem yêu cầu mật khẩu; đã tới yêu cầu mã; đã xảy ra đăng nhập lạ.

## Kiểm kỹ thuật và hồi quy

- `node --test tests/*.test.cjs`: 15/15 tệp kiểm qua, không có lỗi.
- `node --check ca-truc/qua-tang/engine.js` và `app.js`: qua.
- `git diff --check`: qua.
- Game gốc: trực tiếp mở Hộp thư, hồ sơ Vòng quay iPhone và Cửa hàng; nội dung, tiền thưởng hiển thị bình thường. Chưa chơi hết 42 hồ sơ.
- Ca Minh Anh và các cơ chế Vy cũ: bộ kiểm shift và Vy đều qua; không tuyên bố đã chơi UI hết các ca cũ.
- Tự động kiểm gửi lặp không nhân sự cố, báo cáo/hỗ trợ không ghi trùng, xem kết/nguồn không tự dừng hay gửi, reset tách biệt.
- Máy kiểm thiếu binary Chromium cho runner Playwright độc lập; dùng Chrome tương tác cho bằng chứng UI. Không coi lỗi khởi chạy runner là lỗi game.

## Nguồn nội dung và quyền tài nguyên

Đối chiếu 10/12/2026, không trích dài trong màn chơi:

1. ASD/ACSC, Security tips for online gaming (đường tài liệu 2024-03): https://www.cyber.gov.au/sites/default/files/2024-03/Security-tips-for-online-gaming.pdf — mục Be wary of scams / Unsolicited communication: quà, vật phẩm và dịch vụ từ nguồn ngoài có thể nhằm lấy đăng nhập; dùng nguồn chính thức, báo cáo tin bất thường. Áp dụng nguyên tắc kiểm nguồn; không phải quy định riêng của Đảo Sao.
2. Steam Support, Account Security Recommendations: https://help.steampowered.com/en/faqs/view/6639-EB3C-EC79-FF60 — không chia sẻ mật khẩu, thận trọng người tự nhận hỗ trợ. Không thấy ngày xuất bản rõ; ngày đối chiếu như trên. Phạm vi gốc là Steam.
3. Steam Support, Steam Guard Mobile Authenticator: https://help.steampowered.com/en/faqs/view/7EFD-3CAE-64D3-1C31 — không chia sẻ mật khẩu/mã authenticator. Phạm vi gốc Steam, không suy ra mọi cách xác thực đều giống nhau.
4. Google Account Help, Secure a hacked or compromised Google Account: https://support.google.com/accounts/answer/6294825 — đổi mật khẩu bị lộ và nơi dùng lại, xem thiết bị lạ, khôi phục qua dịch vụ khi không đăng nhập được. Không thấy ngày xuất bản rõ. Phạm vi gốc tài khoản Google; chỉ chuyển thể nguyên tắc ứng phó, không hứa lấy lại chắc chắn.

Đảo Sao, quà, tài khoản, địa chỉ .example, mật khẩu/mã đều hư cấu. SVG ngôi sao và CSS là mã tự tạo của dự án; không lấy thương hiệu, linh vật, ảnh hoặc kịch bản từ Không Một Mình. URL tham khảo đã được yêu cầu mở nhưng công cụ tìm kiếm không tải được nội dung; không khẳng định đã chơi thử toàn bộ trang mẫu trong vòng này. Cách tổ chức chat/lựa chọn dựa trên mô tả trong bàn giao.

## Ảnh và phần chưa kiểm

Bộ ảnh bàn giao riêng gồm opening, event, claim, code-request, result-a/b/c/d, support, report-preview, stop-then-check, narrow và narrow-actions. Ảnh chụp thật từ Chrome qua đường game-goc; nhóm narrow chụp v1b, các ảnh còn lại v1c. Không giao ảnh zoom vì thao tác phóng to chưa có hiệu lực.

Công cụ Chrome đang dùng không cung cấp quay video; không tạo slideshow rồi gọi là video chuyển động. Chuyển động CSS có trong mã nhưng chưa có video bàn giao hoặc đo tác động sư phạm. Chưa triển khai backend, xuất báo cáo mới, tình huống thứ hai hoặc cảnh 3D. Chưa kết luận game hấp dẫn hay nâng cao kĩ năng từ kiểm nội bộ.
