/**
 * BÀI 4: Find số đầu tiên > 5
 * Yêu cầu: Dùng find() để tìm số đầu tiên lớn hơn 5
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function findFirstGreaterThan5(arr) {
    // TODO: Dùng find để tìm số đầu tiên > 5
    return arr.find(function(item){
        return item > 5;
    });
}

// ===== TEST =====
console.log("=== Bài 4: Find > 5 ===");
console.log("findFirstGreaterThan5([1,3,6,8,2]) =", findFirstGreaterThan5([1,3,6,8,2])); 
// Kỳ vọng: 6
console.log("findFirstGreaterThan5([1,2,3,4,5]) =", findFirstGreaterThan5([1,2,3,4,5])); 
// Kỳ vọng: undefined
