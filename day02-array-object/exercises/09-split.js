/**
 * BÀI 9: Split string thành array
 * Yêu cầu: Tách chuỗi thành mảng
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function splitString(str, separator = ' ') {
    // TODO: Tách chuỗi thành mảng
    return str.split(separator);
}

// ===== TEST =====
console.log("=== Bài 9: Split ===");
console.log("splitString('hello world') =", splitString('hello world')); 
// Kỳ vọng: ['hello', 'world']
console.log("splitString('a-b-c', '-') =", splitString('a-b-c', '-')); 
// Kỳ vọng: ['a', 'b', 'c']
console.log("splitString('1,2,3', ',') =", splitString('1,2,3', ',')); 
// Kỳ vọng: ['1', '2', '3']
