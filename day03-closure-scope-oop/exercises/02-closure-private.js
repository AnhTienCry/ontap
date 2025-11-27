/**
 * BÀI 2: Closure Private Variable
 * Yêu cầu: Tạo bank account với balance private
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function createBankAccount(initialBalance) {
    // TODO: Tạo biến balance private
    // TODO: Trả về object với: deposit, withdraw, getBalance
    // Không cho phép withdraw nhiều hơn balance
}

// ===== TEST =====
console.log("=== Bài 2: Private Variable ===");
const account = createBankAccount(100);
console.log("Balance:", account.getBalance()); // 100
console.log("Deposit 50:", account.deposit(50)); // 150
console.log("Withdraw 30:", account.withdraw(30)); // 120
console.log("Withdraw 200:", account.withdraw(200)); // "Insufficient funds" hoặc 120
