/**
 * BÀI 10: Clone array bằng spread
 * Yêu cầu: Tạo bản sao của mảng bằng spread operator
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function cloneArray(arr) {
    // TODO: Clone mảng bằng spread operator
    return [...arr];
}

// ===== TEST =====
console.log("=== Bài 10: Clone array ===");
const original = [1, 2, 3];
const cloned = cloneArray(original);
console.log("Original:", original);
console.log("Cloned:", cloned);
console.log("Are same reference?", original === cloned); 
// Kỳ vọng: false

// Test modification
cloned.push(4);
console.log("After push to cloned:");
console.log("Original:", original); // [1, 2, 3] - không đổi
console.log("Cloned:", cloned); // [1, 2, 3, 4]
