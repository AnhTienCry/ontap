/**
 * BÀI 21: Reduce object array tính sum
 * Yêu cầu: Tính tổng một property trong array of objects
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function sumByKey(arr, key) {
    // TODO: Dùng reduce để tính tổng giá trị của key
    return arr.reduce(function(sum, item){
        return sum + item[key];
    }, 0);
}

// ===== TEST =====
console.log("=== Bài 21: Sum by key ===");
const products = [
    {name: 'Laptop', price: 1000},
    {name: 'Mouse', price: 20},
    {name: 'Keyboard', price: 50}
];
console.log("sumByKey(products, 'price') =", sumByKey(products, 'price')); 
// Kỳ vọng: 1070

const orders = [
    {id: 1, quantity: 5},
    {id: 2, quantity: 3},
    {id: 3, quantity: 10}
];
console.log("sumByKey(orders, 'quantity') =", sumByKey(orders, 'quantity')); 
// Kỳ vọng: 18
