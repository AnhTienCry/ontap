/**
 * BÀI 23: Sort object array theo name
 * Yêu cầu: Sắp xếp array of objects theo một property
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function sortByName(arr) {
    // TODO: Sắp xếp theo name (A-Z)
}

function sortByProperty(arr, key, order = 'asc') {
    // TODO: Sắp xếp theo key, order: 'asc' hoặc 'desc'
}

// ===== TEST =====
console.log("=== Bài 23: Sort objects ===");
const users = [
    {name: 'Cường', age: 30},
    {name: 'An', age: 20},
    {name: 'Bình', age: 25}
];
console.log("sortByName(users) =", sortByName(users)); 
// Kỳ vọng: [{name: 'An'...}, {name: 'Bình'...}, {name: 'Cường'...}]

console.log("sortByProperty(users, 'age', 'desc') =", sortByProperty(users, 'age', 'desc')); 
// Kỳ vọng: [{age: 30...}, {age: 25...}, {age: 20...}]
