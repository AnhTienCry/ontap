/**
 * BÀI 22: Find object theo id
 * Yêu cầu: Tìm object trong array theo id
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function findById(arr, id) {
    // TODO: Tìm object có id tương ứng
    return arr.find(function(item){
        return item.id === id;
    });
}

// ===== TEST =====
console.log("=== Bài 22: Find by ID ===");
const users = [
    {id: 1, name: 'An'},
    {id: 2, name: 'Bình'},
    {id: 3, name: 'Cường'}
];
console.log("findById(users, 2) =", findById(users, 2)); 
// Kỳ vọng: {id: 2, name: 'Bình'}
console.log("findById(users, 5) =", findById(users, 5)); 
// Kỳ vọng: undefined
