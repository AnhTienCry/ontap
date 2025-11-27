/**
 * BÀI 1: Closure Counter
 * Yêu cầu: Tạo counter sử dụng closure
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function createCounter() {
    // TODO: Tạo biến count private
    // TODO: Trả về object với các method: increment, decrement, getCount, reset
}

// ===== TEST =====
console.log("=== Bài 1: Closure Counter ===");
const counter = createCounter();
console.log("Initial:", counter.getCount()); // 0
console.log("Increment:", counter.increment()); // 1
console.log("Increment:", counter.increment()); // 2
console.log("Decrement:", counter.decrement()); // 1
console.log("Reset:", counter.reset()); // 0
