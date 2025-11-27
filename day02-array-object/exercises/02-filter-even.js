/**
 * BÀI 2: Filter số chẵn
 * Yêu cầu: Dùng filter() để lọc ra các số chẵn
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function filterEven(arr) {
    // TODO: Dùng filter để lọc số chẵn
    return arr.filter(function(item){
        return item % 2 === 0;
    });
}

// ===== TEST =====
console.log("=== Bài 2: Filter even ===");
console.log("filterEven([1,2,3,4,5,6]) =", filterEven([1,2,3,4,5,6])); 
// Kỳ vọng: [2, 4, 6]
console.log("filterEven([1,3,5,7]) =", filterEven([1,3,5,7])); 
// Kỳ vọng: []
