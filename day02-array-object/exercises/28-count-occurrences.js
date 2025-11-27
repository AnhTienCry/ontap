/**
 * BÀI 28: Count occurrence trong array
 * Yêu cầu: Đếm số lần xuất hiện của mỗi phần tử
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function countOccurrences(arr) {
    // TODO: Đếm số lần xuất hiện của mỗi phần tử
    // Trả về object {element: count}
    const counts = {};
    for (let i = 0; i < arr.length; i++) {
        const item = arr[i];
        if (counts[item]) {
            counts[item]++;
        } else {
            counts[item] = 1;
        }
    }
    return counts;
    // const countOccurrences = arr => arr.reduce((acc, item) => {
    //     acc[item] = (acc[item] || 0) + 1;
    //     return acc;
    // }, {});
}

// ===== TEST =====
console.log("=== Bài 28: Count occurrences ===");
console.log("countOccurrences(['a','b','a','c','b','a']) =", 
    countOccurrences(['a','b','a','c','b','a'])); 
// Kỳ vọng: {a: 3, b: 2, c: 1}

console.log("countOccurrences([1,2,1,3,2,1]) =", 
    countOccurrences([1,2,1,3,2,1])); 
// Kỳ vọng: {1: 3, 2: 2, 3: 1}
