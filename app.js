/**
 * HỆ THỐNG TÍNH PHÍ GIAO DỊCH - FINBANK (LEGACY CODE)
 * Lỗi: Lạm dụng if-else cho cả giá trị hằng số lẫn khoảng giá trị.
 */
function calculateTransactionFee(transactionType, amount) {
    
    let fee = 0;

    switch (transactionType) {
        case 'DEPOSIT':
            return fee = 0
        case 'WITHDRAW':
            if (amount <= 1000000) {
                return fee = 1100
            } else if (amount <= 5000000) {
                return fee = 2200
            } else {
                return fee = 3300
            }
        case 'TRANSFER':
            if (amount <= 1000000) {
                return fee = 2000
            } else if (amount <= 5000000) {
                return fee = 5000
            } else {
                return fee = 7000
            }
        default:
            return "Lỗi: Loại giao dịch không được hỗ trợ!"
    }
}

// --- KHU VỰC THỬ NGHIỆM --- ĐÚNG HẾT KHI TEST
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