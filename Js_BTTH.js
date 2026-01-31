let password = "admin123";
let attempts = 0;
let isLoggedIn = false;

while (attempts < 3) {
    let inputPass = prompt("Vui lòng nhập mật khẩu hệ thống:");
    if (inputPass === password) {
        console.log("Đăng nhập thành công!");
        isLoggedIn = true;
        break;
    } else {
        attempts++;
        console.warn(`Sai mật khẩu! Bạn còn ${3 - attempts} lần thử.`);
    }
}
if (!isLoggedIn) {
    console.error("Hệ thống bị khóa do nhập sai quá 3 lần.");
} else {
    let choice;
    do {
        choice = prompt(
            "--- MENU QUẢN LÝ THƯ VIỆN ---\n" +
            "1. Nhập lô sách mới\n" +
            "2. Xem sơ đồ kệ sách\n" +
            "3. Thoát\n" +
            "Chọn chức năng (1-3):"
        );

        switch (choice) {
            case "1":
                let count = parseInt(prompt("Bạn muốn nhập bao nhiêu cuốn sách?"));
                let totalValue = 0;

                for (let i = 1; i <= count; i++) {
                    let price = parseFloat(prompt(`Nhập giá tiền cuốn sách thứ ${i}:`));
                    
                    if (isNaN(price) || price <= 0) {
                        console.error(`Giá sách thứ ${i} không hợp lệ. Đã bỏ qua.`);
                        continue;
                    }
                    totalValue += price;
                }
                console.log(`Tổng giá trị nhập kho đợt này là: ${totalValue.toLocaleString()} VNĐ`);
                break;

            case "2":
                console.log("--- SƠ ĐỒ VỊ TRÍ KỆ SÁCH ---");
                for (let khu = 1; khu <= 3; khu++) {
                    for (let ke = 1; ke <= 5; ke++) {
                        if (khu === 2 && ke === 3) {
                            console.log(`Khu vực ${khu} - Kệ ${ke} (Đang sửa chữa)`);
                            continue; 
                        }
                        console.log(`Khu vực ${khu} - Kệ ${ke}`);
                    }
                }
                break;
            case "3":
                console.log("Hẹn gặp lại!");
                break;

            default:
                console.log("Tùy chọn không hợp lệ, vui lòng chọn lại.");
                break;
        }
    } while (choice !== "3");
}