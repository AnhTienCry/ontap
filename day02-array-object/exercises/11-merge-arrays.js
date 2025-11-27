/**
 * BÀI 11: Merge 2 array
 * Yêu cầu: Gộp 2 mảng bằng spread operator
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function mergeArrays(arr1, arr2) {
    // TODO: Gộp 2 mảng bằng spread
    return [...arr1, ...arr2];
}

// ===== TEST =====
console.log("=== Bài 11: Merge arrays ===");
console.log("mergeArrays([1,2], [3,4]) =", mergeArrays([1,2], [3,4])); 
// Kỳ vọng: [1, 2, 3, 4]
console.log("mergeArrays(['a'], ['b','c']) =", mergeArrays(['a'], ['b','c'])); 
// Kỳ vọng: ['a', 'b', 'c']
