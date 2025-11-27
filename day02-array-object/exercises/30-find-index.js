/**
 * BÀI 30: findIndex - tìm index của phần tử
 * Yêu cầu: Tìm index của phần tử thỏa điều kiện
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function findIndexById(arr, id) {
    // TODO: Tìm index của object có id tương ứng
    return arr.findIndex(function(item){
        return item.id === id;
    });
}

// ===== TEST =====
console.log("=== Bài 30: Find index ===");
const users = [
    {id: 1, name: 'An'},
    {id: 2, name: 'Bình'},
    {id: 3, name: 'Cường'}
];
console.log("findIndexById(users, 2) =", findIndexById(users, 2)); 
// Kỳ vọng: 1
console.log("findIndexById(users, 5) =", findIndexById(users, 5)); 
// Kỳ vọng: -1
