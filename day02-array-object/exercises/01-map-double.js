/**
 * BÀI 1: Map array nhân đôi
 * Yêu cầu: Dùng map() để nhân đôi mỗi phần tử
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function doubleArray(arr) {
    // TODO: Dùng map để nhân đôi mỗi phần tử
    return arr.map(function(item){
        return item * 2;
    });
}

// ===== TEST =====
console.log("=== Bài 1: Map double ===");
console.log("doubleArray([1,2,3,4]) =", doubleArray([1,2,3,4])); 
// Kỳ vọng: [2, 4, 6, 8]
console.log("doubleArray([5,10,15]) =", doubleArray([5,10,15])); 
// Kỳ vọng: [10, 20, 30]
