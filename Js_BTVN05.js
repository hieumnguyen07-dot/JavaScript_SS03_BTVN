let totalRequests = 0;
let successReservations = 0;
let rejectedRequests = 0;
let pendingRequests = 0;

console.log("--- HỆ THỐNG XỬ LÝ ĐẶT MƯỢN TRƯỚC BẮT ĐẦU ---");
while (true) {
    let continueChoice = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)").toLowerCase();
    if (continueChoice === "không") {
        break;
    } else if (continueChoice !== "có") {
        alert("Vui lòng chỉ nhập 'có' hoặc 'không'!");
        continue;
    }
    let readerName = prompt("Nhập tên bạn đọc:");
    let bookId = prompt("Nhập mã sách muốn đặt trước:");
    let bookName = prompt("Nhập tên sách:");
    let waitDays;
    do {
        waitDays = parseInt(prompt("Số ngày dự kiến chờ (số nguyên ≥ 1):"));
    } while (isNaN(waitDays) || waitDays < 1);

    let priority;
    do {
        priority = parseInt(prompt("Mức độ ưu tiên (1: Sinh viên, 2: Giảng viên, 3: Nhân viên/Đặc cách):"));
    } while (![1, 2, 3].includes(priority));
    totalRequests++;
    console.log(`\nĐang xử lý: ${readerName} - Sách: ${bookName} (Mã: ${bookId})`);
    if (waitDays > 45) {
        console.log("Thông báo console: Từ chối: Thời gian chờ quá lâu (>45 ngày)");
        rejectedRequests++;
    } 
    else if (priority === 3) {
        console.log("Thông báo console: Đặt trước thành công - Ưu tiên đặc cách cao nhất");
        successReservations++;
    } 
    else if (priority === 2 && waitDays <= 30) {
        console.log("Thông báo console: Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu");
        successReservations++;
    } 
    else if (priority === 1 && waitDays <= 21) {
        console.log("Thông báo console: Đặt trước thành công");
        successReservations++;
    } 
    else {
        console.log("Thông báo console: Đặt trước tạm thời - Chờ xét duyệt thêm");
        pendingRequests++;
    }
}
console.log("\n" + "=".repeat(30));
console.log("BÁO CÁO TỔNG HỢP CA LÀM VIỆC:");
console.log(`- Tổng số yêu cầu đã xử lý: ${totalRequests}`);
console.log(`- Số yêu cầu được đặt trước thành công: ${successReservations}`);
console.log(`- Số yêu cầu bị từ chối: ${rejectedRequests}`);
console.log(`- Số yêu cầu chờ xét duyệt: ${pendingRequests}`);
console.log("=".repeat(30));