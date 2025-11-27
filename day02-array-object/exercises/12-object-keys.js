/**
 * BÀI 12: Object.keys
 * Yêu cầu: Lấy tất cả keys của object
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function getKeys(obj) {
    // TODO: Trả về mảng các keys
    return Object.keys(obj);
}

// ===== TEST =====
console.log("=== Bài 12: Object.keys ===");
console.log("getKeys({a:1, b:2}) =", getKeys({a:1, b:2})); 
// Kỳ vọng: ['a', 'b']
console.log("getKeys({name:'An', age:25, city:'HN'}) =", getKeys({name:'An', age:25, city:'HN'})); 
// Kỳ vọng: ['name', 'age', 'city']
