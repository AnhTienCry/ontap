/**
 * BÀI 16: Spread object merge
 * Yêu cầu: Gộp nhiều object bằng spread
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function mergeObjects(obj1, obj2) {
    // TODO: Gộp 2 object bằng spread
    return {...obj1, ...obj2};
}

// ===== TEST =====
console.log("=== Bài 16: Spread object ===");
console.log("mergeObjects({a:1}, {b:2}) =", mergeObjects({a:1}, {b:2})); 
// Kỳ vọng: {a: 1, b: 2}
console.log("mergeObjects({a:1, b:2}, {b:3, c:4}) =", mergeObjects({a:1, b:2}, {b:3, c:4})); 
// Kỳ vọng: {a: 1, b: 3, c: 4} - b bị override
