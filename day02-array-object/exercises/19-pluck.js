/**
 * BÀI 19: Map array object → lấy một field
 * Yêu cầu: Lấy một field từ array of objects
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function pluck(arr, key) {
    // TODO: Map để lấy giá trị của key từ mỗi object
    return arr.map(function(item){
        return item[key];
    });
}

// ===== TEST =====
console.log("=== Bài 19: Pluck ===");
const users = [
    {id: 1, name: 'An'},
    {id: 2, name: 'Bình'},
    {id: 3, name: 'Cường'}
];
console.log("pluck(users, 'name') =", pluck(users, 'name')); 
// Kỳ vọng: ['An', 'Bình', 'Cường']
console.log("pluck(users, 'id') =", pluck(users, 'id')); 
// Kỳ vọng: [1, 2, 3]
