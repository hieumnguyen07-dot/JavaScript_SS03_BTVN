let totalChecked = 0;
let lostBooksCount = 0;
let outOfStockCount = 0;
let highInventoryCount = 0;
let normalInventoryCount = 0;
console.log("--- BẮT ĐẦU PHIÊN KIỂM KÊ SÁCH ---");
while (true) {
    let continueCheck = prompt("Tiếp tục kiểm kê sách tiếp theo? (có/không)").toLowerCase();

    if (continueCheck === "không") {
        break; 
    } else if (continueCheck !== "có") {
        alert("Vui lòng chỉ nhập 'có' hoặc 'không'!");
        continue;
    }
    let bookId = "";
    while (bookId.trim() === "") {
        bookId = prompt("Nhập Mã sách (không được để trống):");
    }
    let bookName = prompt("Nhập Tên sách:");
    let actualQuantity;
    do {
        actualQuantity = parseInt(prompt(`Nhập số lượng thực tế của cuốn "${bookName}" (≥ 0):`));
    } while (isNaN(actualQuantity) || actualQuantity < 0);
    let status;
    do {
        status = parseInt(prompt("Nhập tình trạng sách (1 - Bình thường, 2 - Mất):"));
    } while (status !== 1 && status !== 2);
    totalChecked++;
    if (status === 2) {
        console.log(`Mã: ${bookId} | Sách: ${bookName} -> Kết quả: Sách mất`);
        lostBooksCount++;
    } 
    else if (status === 1 && actualQuantity === 0) {
        console.log(`Mã: ${bookId} | Sách: ${bookName} -> Kết quả: Sách hết (vẫn còn trong hệ thống)`);
        outOfStockCount++;
    } 
    else if (status === 1 && actualQuantity >= 10) {
        console.log(`Mã: ${bookId} | Sách: ${bookName} -> Kết quả: Sách tồn kho nhiều`);
        highInventoryCount++;
    } 
    else if (status === 1 && actualQuantity >= 1 && actualQuantity <= 9) {
        console.log(`Mã: ${bookId} | Sách: ${bookName} -> Kết quả: Sách tồn kho bình thường`);
        normalInventoryCount++;
    }
}
console.log("---------------------------------------");
console.log("BÁO CÁO KIỂM KÊ:");
console.log(`- Tổng số sách đã kiểm kê: ${totalChecked} cuốn`);
console.log(`- Số sách mất: ${lostBooksCount} cuốn`);
console.log(`- Số sách hết hàng: ${outOfStockCount} cuốn`);
console.log(`- Số sách tồn kho nhiều: ${highInventoryCount} cuốn`);
console.log(`- Số sách tồn kho bình thường: ${normalInventoryCount} cuốn`);