/**
 * BÀI 23: Sort object array theo name
 * Yêu cầu: Sắp xếp array of objects theo một property
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function sortByName(arr) {
    // TODO: Sắp xếp theo name (A-Z)
    return arr.slice().sort(function(a, b){
        if(a.name < b.name) return -1;
        if(a.name > b.name) return 1;
        return 0;
    });
}

function sortByProperty(arr, key, order = 'asc') {
    // TODO: Sắp xếp theo key, order: 'asc' hoặc 'desc'
    return arr.slice().sort(function(a, b){
        if(a[key] < b[key]) return order === 'asc' ? -1 : 1;
        if(a[key] > b[key]) return order === 'asc' ? 1 : -1;
        return 0;
    });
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
