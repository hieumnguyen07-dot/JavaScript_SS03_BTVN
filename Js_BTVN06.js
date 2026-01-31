let totalFeedbacks = 0;
let seriousComplaints = 0;
let mediumComplaints = 0;
let lightComplaints = 0;
let improvementSuggestions = 0;
let positiveFeedbacks = 0;

console.log("---HỆ THỐNG GHI NHẬN KHIẾU NẠI & PHẢN HỒI---");
while (true) {
    let continueChoice = prompt("Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)").toLowerCase();

    if (continueChoice === "không") {
        break;
    } else if (continueChoice !== "có") {
        alert("Vui lòng chỉ nhập 'có' hoặc 'không'!");
        continue;
    }
    let readerName = "";
    while (readerName.trim() === "") {
        readerName = prompt("Nhập tên bạn đọc (không được để trống):");
    }
    let cardId = prompt("Nhập mã thẻ bạn đọc (có thể để trống):");
    let feedbackType;
    do {
        feedbackType = parseInt(prompt("Loại phản hồi (1: Khiếu nại, 2: Đề xuất, 3: Phản hồi tích cực):"));
    } while (![1, 2, 3].includes(feedbackType));
    let severity = 0;
    if (feedbackType === 1) {
        do {
            severity = parseInt(prompt("Mức độ nghiêm trọng (1: Nhẹ, 2: Trung bình, 3: Nghiêm trọng):"));
        } while (![1, 2, 3].includes(severity));
    }
    let content = prompt("Nội dung ngắn gọn:");
    totalFeedbacks++;
    console.log(`\nĐang xử lý phản hồi từ: ${readerName} (Thẻ: ${cardId || "N/A"})`);
    if (feedbackType === 1 && severity === 3) {
        console.log("Thông báo: Chuyển ngay lãnh đạo xử lý - Khiếu nại nghiêm trọng");
        seriousComplaints++; 
    } 
    else if (feedbackType === 1 && severity === 2) {
        console.log("Thông báo: Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình");
        mediumComplaints++;
    } 
    else if (feedbackType === 1 && severity === 1) {
        console.log("Thông báo: Xử lý ngay tại quầy - Khiếu nại nhẹ");
        lightComplaints++;
    } 
    else if (feedbackType === 2) {
        console.log("Thông báo: Cảm ơn! Đề xuất đã được ghi nhận vào sổ ý kiến");
        improvementSuggestions++;
    } 
    else if (feedbackType === 3) {
        console.log("Thông báo: Cảm ơn bạn đã phản hồi tích cực!");
        positiveFeedbacks++;
    }
}
console.log("\n" + "=".repeat(40));
console.log("BÁO CÁO TỔNG HỢP CA LÀM VIỆC:");
console.log(`- Tổng số phản hồi/khiếu nại đã xử lý: ${totalFeedbacks}`);
console.log(`- Khiếu nại nghiêm trọng (Mức 3): ${seriousComplaints}`);
console.log(`- Khiếu nại trung bình (Mức 2): ${mediumComplaints}`);
console.log(`- Khiếu nại nhẹ (Mức 1): ${lightComplaints}`);
console.log(`- Đề xuất cải thiện: ${improvementSuggestions}`);
console.log(`- Phản hồi tích cực: ${positiveFeedbacks}`);
console.log("=".repeat(40));