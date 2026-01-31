let totalReturns = parseInt(prompt("Hôm nay có bao nhiêu lượt trả sách?"));

if (isNaN(totalReturns) || totalReturns <= 0) {
    console.log("Số lượt không hợp lệ.");
} else {
    let lateCount = 0;

    for (let i = 1; i <= totalReturns; i++) {
        console.log(`--- Lượt trả thứ ${i} ---`);
        let name = prompt(`Tên người trả thứ ${i}:`);
        let book = prompt(`Tên sách:`);
        let days;
        do {
            days = parseInt(prompt(`Số ngày đã mượn thực tế cho cuốn "${book}" (Phải ≥ 1):`));
            if (isNaN(days) || days < 1) {
                alert("Dữ liệu không hợp lệ! Vui lòng nhập số nguyên lớn hơn hoặc bằng 1.");
            }
        } while (isNaN(days) || days < 1);
        let status = "";
        let note = "";

        if (days <= 14) {
            status = "Trả đúng hạn";
        } else if (days <= 21) {
            status = "Trả muộn nhẹ";
            note = "- Phạt nhắc nhở";
            lateCount++;
        } else {
            status = "Quá hạn nghiêm trọng";
            note = "- Cần ghi biên bản phạt";
            lateCount++;
        }
        console.log(`Người trả: ${name} | Sách: ${book} | Số ngày: ${days}`);
        console.log(`Tình trạng: ${status} ${note}`);
    }
    console.log("---------------------------------------");
    console.log("THỐNG KÊ CUỐI NGÀY:");
    console.log(`- Tổng số lượt trả sách: ${totalReturns}`);
    console.log(`- Số lượt trả muộn (≥ 15 ngày): ${lateCount}`);
}