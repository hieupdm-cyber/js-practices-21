# 1. Tạo cho tôi test case theo mẫu
// --- KHU VỰC THỬ NGHIỆM ---

console.log("Case 1 - Phí rút 2 triệu:",
    calculateTransactionFee("WITHDRAW", 2000000));

console.log("Case 2 - Phí chuyển 6 triệu:",
    calculateTransactionFee("TRANSFER", 6000000));

console.log("Case 3 - Phí nạp 5 triệu:",
    calculateTransactionFee("DEPOSIT", 5000000));

console.log("Case 4 - Phí rút 500 nghìn:",
    calculateTransactionFee("WITHDRAW", 500000));

console.log("Case 5 - Phí chuyển 10 triệu:",
    calculateTransactionFee("TRANSFER", 10000000));

console.log("Case 6 - Giao dịch rút 0 đồng:",
    calculateTransactionFee("WITHDRAW", 0));

console.log("Case 7 - Giao dịch chuyển 0 đồng:",
    calculateTransactionFee("TRANSFER", 0));

console.log("Case 8 - Loại giao dịch không hợp lệ:",
    calculateTransactionFee("PAYMENT", 2000000));

console.log("Case 9 - Số tiền âm:",
    calculateTransactionFee("WITHDRAW", -1000000));

console.log("Case 10 - Giao dịch số tiền lớn:",
    calculateTransactionFee("TRANSFER", 100000000));

# 2. Hỏi về fall-through
Câu 1: Fall-through là gì?

Fall-through là hiện tượng trong switch-case khi chương trình tiếp tục chạy sang case tiếp theo nếu không có break, kể cả khi case đó không khớp.

Câu 2: Default case có tác dụng gì?

default xử lý các trường hợp không khớp với bất kỳ case nào. Nó tương tự nhánh else trong cấu trúc if-else.

Câu 3: Tại sao cần sử dụng break?

Để kết thúc nhánh case đang thực thi, tránh chương trình chạy tiếp các nhánh phía dưới ngoài ý muốn.

Câu 4: Có bắt buộc phải đặt default ở cuối không?

Không bắt buộc, nhưng nên đặt ở cuối để code dễ đọc và dễ bảo trì.