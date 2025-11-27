/**
 * BÀI 6: Every - kiểm tra tất cả > 0
 * Yêu cầu: Dùng every() để kiểm tra tất cả phần tử đều dương
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function allPositive(arr) {
    // TODO: Dùng every để kiểm tra tất cả > 0
    return arr.every(function(item){
        return item > 0;
    });
}

// ===== TEST =====
console.log("=== Bài 6: Every positive ===");
console.log("allPositive([1,2,3,4]) =", allPositive([1,2,3,4])); 
// Kỳ vọng: true
console.log("allPositive([1,-2,3,4]) =", allPositive([1,-2,3,4])); 
// Kỳ vọng: false
console.log("allPositive([0,1,2]) =", allPositive([0,1,2])); 
// Kỳ vọng: false (0 không > 0)
