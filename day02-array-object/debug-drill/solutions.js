/**
 * DEBUG DRILL - ĐÁP ÁN Ngày 2
 */

// ===== BUG 1 FIXED: Thêm return =====
function doubleNumbers(arr) {
    const result = arr.map(x => {
        return x * 2; // ← Thêm return
    });
    return result;
    
    // Hoặc viết ngắn gọn:
    // return arr.map(x => x * 2);
}

console.log("Bug 1 FIXED - doubleNumbers([1,2,3]):", doubleNumbers([1,2,3])); 
// [2, 4, 6]


// ===== BUG 2 FIXED: Thêm compare function =====
function sortNumbers(arr) {
    return [...arr].sort((a, b) => a - b); // ← Thêm compare function
}

console.log("Bug 2 FIXED - sortNumbers([10, 2, 5, 1]):", sortNumbers([10, 2, 5, 1])); 
// [1, 2, 5, 10]


// ===== BUG 3 FIXED: So sánh đúng =====
function findAdults(users) {
    return users.filter(user => user.age >= 18); // ← >= 18, không phải == '18'
}

const users = [
    {name: 'An', age: 17},
    {name: 'Bình', age: 18},
    {name: 'Cường', age: 20}
];
console.log("Bug 3 FIXED - findAdults:", findAdults(users)); 


// ===== BUG 4 FIXED: Thêm initial value =====
function sumPrices(products) {
    return products.reduce((total, product) => total + product.price, 0); // ← Thêm , 0
}

const products = [
    {name: 'A', price: 100},
    {name: 'B', price: 200}
];
console.log("Bug 4 FIXED - sumPrices:", sumPrices(products)); // 300
console.log("Bug 4 FIXED - sumPrices([]):", sumPrices([])); // 0 (không lỗi)


// ===== BUG 5 FIXED: Deep clone nested object =====
function updateUserCity(user, newCity) {
    const updated = {
        ...user,
        address: {...user.address} // ← Deep clone nested object
    };
    updated.address.city = newCity;
    return updated;
    
    // Hoặc dùng JSON:
    // const updated = JSON.parse(JSON.stringify(user));
    // updated.address.city = newCity;
    // return updated;
}

const originalUser = {
    name: 'An',
    address: {
        city: 'HN',
        country: 'VN'
    }
};

const updatedUser = updateUserCity(originalUser, 'SG');
console.log("Bug 5 FIXED - Original user city:", originalUser.address.city); // 'HN'
console.log("Bug 5 FIXED - Updated user city:", updatedUser.address.city); // 'SG'


console.log("\n========================================");
console.log("       TẤT CẢ BUG ĐÃ ĐƯỢC SỬA!        ");
console.log("========================================");
