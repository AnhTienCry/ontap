/**
 * BÀI 3: Reduce tính tổng
 * Yêu cầu: Dùng reduce() để tính tổng mảng
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function sumArray(arr) {
    // TODO: Dùng reduce để tính tổng
    return arr.reduce(function(accumulator, currentValue){
        return accumulator + currentValue;
    },0);
    // Khởi tạo giá trị ban đầu của accumulator là 0
    // Nếu mảng rỗng, trả về 0
    //currentValue là phần tử hiện tại trong mảng khi duyệt
}

// ===== TEST =====
console.log("=== Bài 3: Reduce sum ===");
console.log("sumArray([1,2,3,4,5]) =", sumArray([1,2,3,4,5])); 
// Kỳ vọng: 15
console.log("sumArray([10,20,30]) =", sumArray([10,20,30])); 
// Kỳ vọng: 60
console.log("sumArray([]) =", sumArray([])); 
// Kỳ vọng: 0
