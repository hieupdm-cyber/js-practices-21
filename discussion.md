# 1. Tại sao em không dùng switch-case để kiểm tra biến amount?

Vì amount cần kiểm tra theo các khoảng giá trị (<= 1.000.000, <= 5.000.000), phù hợp với if-else hơn. switch-case phù hợp hơn khi so sánh các giá trị cụ thể.

# 2. Điều gì xảy ra nếu em quên viết break ở cuối case 'WITHDRAW'?

Trong code của em, mỗi nhánh đều sử dụng return nên hàm kết thúc ngay lập tức. Vì vậy, không cần break và không xảy ra fall-through.

# 3. Việc tái cấu trúc sang switch-case mang lại lợi ích gì cho việc bảo trì?

Giúp phân chia rõ ràng từng loại giao dịch (DEPOSIT, WITHDRAW, TRANSFER), code dễ đọc, dễ tìm lỗi và thuận tiện mở rộng khi bổ sung loại giao dịch mới.