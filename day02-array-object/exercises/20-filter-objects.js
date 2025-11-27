/**
 * BÀI 20: Filter object array theo điều kiện
 * Yêu cầu: Lọc array of objects theo điều kiện
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function filterByAge(users, minAge) {
    // TODO: Lọc users có age >= minAge
    return users.filter(function(user){
        return user.age >= minAge;
    });
}

function filterByProperty(arr, key, value) {
    // TODO: Lọc objects có property key === value
    return arr.filter(function(item){
        return item[key] === value;
    });
}

// ===== TEST =====
console.log("=== Bài 20: Filter objects ===");
const users = [
    {name: 'An', age: 20},
    {name: 'Bình', age: 25},
    {name: 'Cường', age: 30}
];
console.log("filterByAge(users, 25) =", filterByAge(users, 25)); 
// Kỳ vọng: [{name: 'Bình', age: 25}, {name: 'Cường', age: 30}]

const products = [
    {name: 'Laptop', category: 'electronics'},
    {name: 'Shirt', category: 'clothing'},
    {name: 'Phone', category: 'electronics'}
];
console.log("filterByProperty(products, 'category', 'electronics') =", 
    filterByProperty(products, 'category', 'electronics')); 
// Kỳ vọng: [{name: 'Laptop'...}, {name: 'Phone'...}]
