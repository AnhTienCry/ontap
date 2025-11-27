/**
 * BÀI 5: Some - kiểm tra có số âm
 * Yêu cầu: Dùng some() để kiểm tra mảng có chứa số âm không
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function hasNegative(arr) {
    // TODO: Dùng some để kiểm tra có số âm
    return arr.some(function(item){
        return item < 0;
    });
}

// ===== TEST =====
console.log("=== Bài 5: Some negative ===");
console.log("hasNegative([1,-2,3,4]) =", hasNegative([1,-2,3,4])); 
// Kỳ vọng: true
console.log("hasNegative([1,2,3,4]) =", hasNegative([1,2,3,4])); 
// Kỳ vọng: false
