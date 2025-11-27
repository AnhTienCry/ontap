/**
 * BÀI 29: Unique array object theo key
 * Yêu cầu: Loại bỏ objects trùng lặp theo một key
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function uniqueByKey(arr, key) {
    // TODO: Loại bỏ objects có key trùng, giữ lại phần tử đầu tiên
    const seen = new Set();
    return arr.filter(function(item){
        if(seen.has(item[key])){
            return false;
        } else {
            seen.add(item[key]);
            return true;
        }
    });
}

// ===== TEST =====
console.log("=== Bài 29: Unique by key ===");
const users = [
    {id: 1, name: 'An'},
    {id: 2, name: 'Bình'},
    {id: 1, name: 'An Updated'}, // trùng id
    {id: 3, name: 'Cường'}
];
console.log("uniqueByKey(users, 'id') =", uniqueByKey(users, 'id')); 
// Kỳ vọng: [{id:1, name:'An'}, {id:2, name:'Bình'}, {id:3, name:'Cường'}]
