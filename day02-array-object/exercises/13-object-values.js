/**
 * BÀI 13: Object.values
 * Yêu cầu: Lấy tất cả values của object
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function getValues(obj) {
    // TODO: Trả về mảng các values
    return Object.values(obj);
}

// ===== TEST =====
console.log("=== Bài 13: Object.values ===");
console.log("getValues({a:1, b:2}) =", getValues({a:1, b:2})); 
// Kỳ vọng: [1, 2]
console.log("getValues({name:'An', age:25}) =", getValues({name:'An', age:25})); 
// Kỳ vọng: ['An', 25]
