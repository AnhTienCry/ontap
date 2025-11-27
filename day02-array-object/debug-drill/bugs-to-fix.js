/**
 * DEBUG DRILL - Ngày 2
 * Yêu cầu: Sửa 5 lỗi array/object trong file này
 */

// ===== BUG 1: Map không trả về giá trị =====
function doubleNumbers(arr) {
    // const result = arr.map(x => {
    //     x * 2; // BUG: thiếu return
    // });
    // return result;
    return arr.map(x => x * 2);

}

console.log("Bug 1 - doubleNumbers([1,2,3]):", doubleNumbers([1,2,3])); 
// Kỳ vọng: [2, 4, 6], nhưng kết quả: [undefined, undefined, undefined]


// ===== BUG 2: Sort không đúng với số =====
function sortNumbers(arr) {
    // return arr.sort(); // BUG: sort mặc định là string comparison
    return arr.slice().sort(function(a, b){
        return a - b;
    });
}

console.log("Bug 2 - sortNumbers([10, 2, 5, 1]):", sortNumbers([10, 2, 5, 1])); 
// Kỳ vọng: [1, 2, 5, 10], nhưng kết quả: [1, 10, 2, 5]


// ===== BUG 3: Filter với object - so sánh sai =====
function findAdults(users) {
    // return users.filter(user => user.age == '18'); // BUG: so sánh với string
    return users.filter(user => user.age >= 18);
}

const users = [
    {name: 'An', age: 17},
    {name: 'Bình', age: 18},
    {name: 'Cường', age: 20}
];
console.log("Bug 3 - findAdults (age >= 18):", findAdults(users)); 
// Kỳ vọng: [{name: 'Bình'...}, {name: 'Cường'...}]


// ===== BUG 4: Reduce initial value thiếu =====
function sumPrices(products) {
    // return products.reduce((total, product) => total + product.price);
    // BUG: thiếu initial value, sẽ lỗi nếu array rỗng
    // return products.reduce((total, product) => total + product.price, 0);
    return products.reduce(function(total, product){
        return total + product.price;
    }, 0);  
}

const products = [
    {name: 'A', price: 100},
    {name: 'B', price: 200}
];
console.log("Bug 4 - sumPrices:", sumPrices(products)); 
// Có thể chạy nhưng sẽ lỗi với []
// console.log("sumPrices([]):", sumPrices([])); // TypeError!


// ===== BUG 5: Shallow copy với nested object =====
function updateUserCity(user, newCity) {
    // const updated = {...user}; // Shallow copy
    // updated.address.city = newCity; // BUG: thay đổi nested object
    // return updated;
    const updated = {
        ...user,
        address: {
            ...user.address,
            city: newCity
        }
    };
    return updated;             
}

const originalUser = {
    name: 'An',
    address: {
        city: 'HN',
        country: 'VN'
    }
};

const updatedUser = updateUserCity(originalUser, 'SG');
console.log("Bug 5 - Original user city:", originalUser.address.city); 
// Kỳ vọng: 'HN', nhưng kết quả: 'SG' (bị mutate!)
console.log("Bug 5 - Updated user city:", updatedUser.address.city);


console.log("\n========================================");
console.log(" SỬA TẤT CẢ BUG VÀ CHẠY LẠI FILE NÀY! ");
console.log("========================================");
