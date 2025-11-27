/**
 * BÀI 7: Sort tăng/giảm
 * Yêu cầu: Viết 2 hàm sắp xếp tăng dần và giảm dần
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function sortAsc(arr) {
    // TODO: Sắp xếp tăng dần (không thay đổi mảng gốc)
    return [...arr].sort(function(a, b){
        return a - b;
    });
    //[...arr] tạo một bản sao của mảng gốc để không thay đổi nó
}

function sortDesc(arr) {
    // TODO: Sắp xếp giảm dần (không thay đổi mảng gốc)
    return [...arr].sort(function(a, b){
        return b - a;
    });
}

// ===== TEST =====
console.log("=== Bài 7: Sort ===");
const nums = [3, 1, 4, 1, 5, 9, 2, 6];
console.log("Original:", nums);
console.log("sortAsc:", sortAsc(nums)); 
// Kỳ vọng: [1, 1, 2, 3, 4, 5, 6, 9]
console.log("sortDesc:", sortDesc(nums)); 
// Kỳ vọng: [9, 6, 5, 4, 3, 2, 1, 1]
console.log("Original unchanged:", nums);
