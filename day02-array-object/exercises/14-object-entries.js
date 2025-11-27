/**
 * BÀI 14: Object.entries
 * Yêu cầu: Lấy tất cả cặp [key, value]
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function getEntries(obj) {
    // TODO: Trả về mảng các cặp [key, value]
    return Object.entries(obj);
    //entries se tra ve mang chua cac mang con [key, value]
}

// ===== TEST =====
console.log("=== Bài 14: Object.entries ===");
console.log("getEntries({a:1, b:2}) =", getEntries({a:1, b:2})); 
// Kỳ vọng: [['a', 1], ['b', 2]]
console.log("getEntries({x:10, y:20}) =", getEntries({x:10, y:20})); 
// Kỳ vọng: [['x', 10], ['y', 20]]
