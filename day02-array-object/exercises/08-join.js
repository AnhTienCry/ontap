/**
 * BÀI 8: Array join thành string
 * Yêu cầu: Nối mảng thành chuỗi với separator
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function joinArray(arr, separator = ', ') {
    // TODO: Nối mảng thành chuỗi
    return arr.join(separator);
    //no se chuyen speparator thanh ', ' neu khong truyen tham so separator
}

// ===== TEST =====
console.log("=== Bài 8: Join ===");
console.log("joinArray(['a','b','c']) =", joinArray(['a','b','c'])); 
// Kỳ vọng: "a, b, c"
console.log("joinArray(['a','b','c'], '-') =", joinArray(['a','b','c'], '-')); 
// Kỳ vọng: "a-b-c"
console.log("joinArray([1,2,3], ' + ') =", joinArray([1,2,3], ' + ')); 
// Kỳ vọng: "1 + 2 + 3"
