let totalLoans = parseInt(prompt("Hôm nay có bao nhiêu lượt mượn sách?"));

if (isNaN(totalLoans) || totalLoans <= 0) {
    console.log("Số lượt mượn không hợp lệ. Vui lòng chạy lại chương trình.");
} else {
    let count = 0;
    for (let i = 1; i <= totalLoans; i++) {
        console.log(`--- Lượt mượn thứ ${i} ---`);
        
        let borrowerName = prompt(`Nhập tên người mượn thứ ${i}:`);
        let bookTitle = prompt(`Nhập tên sách cho ${borrowerName}:`);
        let loanDays = parseInt(prompt(`Nhập số ngày mượn (1-30):`));

        if (loanDays > 14) {
            console.log(`Người mượn: ${borrowerName} | Sách: ${bookTitle}`);
            console.log("Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)");
        } else if (loanDays >= 1 && loanDays <= 14) {
            console.log(`Người mượn: ${borrowerName} | Sách: ${bookTitle}`);
            console.log("Mượn thành công");
        } else {
            console.log("Số ngày mượn không hợp lệ (Phải từ 1 đến 30).");
        }
        
        count++;
    }
    console.log("----------------------------");
    console.log(`TỔNG KẾT: Hôm nay có ${count} lượt mượn đã được ghi nhận.`);
}