let successCount = 0;
let failCount = 0;

while (true) {
    let continueChoice = prompt("Có yêu cầu gia hạn mới không? (có/không)").toLowerCase();

    if (continueChoice === "không") {
        break;
    } else if (continueChoice !== "có") {
        alert("Vui lòng chỉ nhập 'có' hoặc 'không'!");
        continue;
    }
    let readerName = prompt("Nhập tên bạn đọc:");
    let bookTitle = prompt("Nhập tên sách:");
    let currentDays = parseInt(prompt("Số ngày đã mượn hiện tại:"));
    let extendDays = parseInt(prompt("Số ngày muốn gia hạn thêm:"));

    if (isNaN(currentDays) || currentDays < 1 || isNaN(extendDays) || extendDays < 1) {
        alert("Số ngày không hợp lệ! Vui lòng thực hiện lại yêu cầu này.");
        continue;
    }
    let totalTime = currentDays + extendDays;
    if (totalTime > 60) {
        console.log(`Bạn đọc: ${readerName} | Sách: ${bookTitle}`);
        console.log("Thông báo: Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
        failCount++;
    } else if (currentDays > 45) {
        console.log(`Bạn đọc: ${readerName} | Sách: ${bookTitle}`);
        console.log("Thông báo: Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
        failCount++;
    } else {
        console.log(`Bạn đọc: ${readerName} | Sách: ${bookTitle}`);
        console.log("Thông báo: Gia hạn thành công");
        successCount++;
    }
}
console.log("---------------------------------------");
console.log("THỐNG KÊ CA LÀM VIỆC:");
console.log(`- Số lần gia hạn thành công: ${successCount}`);
console.log(`- Số lần gia hạn không thành công: ${failCount}`);