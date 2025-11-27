/**
 * MINI PROJECT: Thư viện JS Utilities
 * Yêu cầu: Xây dựng các hàm utility phổ biến
 */

// ===== 1. PICK - Chọn một số properties từ object =====
function pick(obj, keys) {
    // TODO: Trả về object mới chỉ chứa các keys được chọn
    // pick({a:1, b:2, c:3}, ['a', 'c']) → {a:1, c:3}
    const result = {};
    for (let key of keys) {
        if (key in obj) {
            result[key] = obj[key];
        }
    }
    return result;
}

// ===== 2. OMIT - Loại bỏ một số properties =====
function omit(obj, keys) {
    // TODO: Trả về object mới không chứa các keys bị omit
    // omit({a:1, b:2, c:3}, ['b']) → {a:1, c:3}
    const result = {};
    for (let key in obj) {
        if (!keys.includes(key)) {
            result[key] = obj[key];
        }
    }
    return result;
}

// ===== 3. GROUP BY - Nhóm array theo một key =====
function groupBy(arr, key) {
    // TODO: Nhóm objects theo giá trị của key
    // groupBy([{type:'a', val:1}, {type:'b', val:2}, {type:'a', val:3}], 'type')
    // → {a: [{type:'a', val:1}, {type:'a', val:3}], b: [{type:'b', val:2}]}
    return arr.reduce(function(acc, item){
        const groupKey = item[key];
        if (!acc[groupKey]) {
            acc[groupKey] = [];
        }
        acc[groupKey].push(item);
        return acc;
    }, {});
}

// ===== 4. FLATTEN - Làm phẳng mảng đa chiều =====
function flatten(arr, depth = 1) {
    // TODO: Làm phẳng mảng đến độ sâu depth
    // flatten([[1,2], [3, [4,5]]], 1) → [1, 2, 3, [4,5]]
    // flatten([[1,2], [3, [4,5]]], 2) → [1, 2, 3, 4, 5]
}

// ===== 5. DEEP CLONE - Clone sâu object =====
function deepClone(obj) {
    // TODO: Clone sâu object (bao gồm nested objects/arrays)
}

// ===== 6. DEBOUNCE - Hàm debounce đơn giản =====
function debounce(fn, delay) {
    // TODO: Trả về hàm mới chỉ chạy sau delay ms
}

// ===== 7. CHUNK - Chia mảng thành các phần =====
function chunk(arr, size) {
    // TODO: Chia mảng thành các mảng con có kích thước size
    // chunk([1,2,3,4,5], 2) → [[1,2], [3,4], [5]]
}

// ===== 8. DIFFERENCE - Tìm phần tử khác nhau =====
function difference(arr1, arr2) {
    // TODO: Trả về phần tử có trong arr1 nhưng không có trong arr2
    // difference([1,2,3], [2,3,4]) → [1]
}

// ===== TEST =====
console.log("========================================");
console.log("       MINI JS LIBRARY TEST            ");
console.log("========================================");

// Test pick
console.log("\n--- PICK ---");
const user = {id: 1, name: 'An', age: 25, email: 'an@test.com'};
console.log("pick(user, ['name', 'email']) =", pick(user, ['name', 'email']));
// Kỳ vọng: {name: 'An', email: 'an@test.com'}

// Test omit
console.log("\n--- OMIT ---");
console.log("omit(user, ['id', 'age']) =", omit(user, ['id', 'age']));
// Kỳ vọng: {name: 'An', email: 'an@test.com'}

// Test groupBy
console.log("\n--- GROUP BY ---");
const products = [
    {category: 'electronics', name: 'Laptop'},
    {category: 'clothing', name: 'Shirt'},
    {category: 'electronics', name: 'Phone'}
];
console.log("groupBy(products, 'category') =", groupBy(products, 'category'));
// Kỳ vọng: {electronics: [...], clothing: [...]}

// Test flatten
console.log("\n--- FLATTEN ---");
console.log("flatten([[1,2], [3,4]]) =", flatten([[1,2], [3,4]]));
// Kỳ vọng: [1, 2, 3, 4]
console.log("flatten([[1,[2]], [3,[4,[5]]]], 2) =", flatten([[1,[2]], [3,[4,[5]]]], 2));
// Kỳ vọng: [1, 2, 3, 4, [5]]

// Test deepClone
console.log("\n--- DEEP CLONE ---");
const original = {a: 1, b: {c: 2, d: [3, 4]}};
const cloned = deepClone(original);
if (cloned) {
    cloned.b.c = 999;
    console.log("Original after clone modified:", original.b.c); // Kỳ vọng: 2
    console.log("Cloned:", cloned.b.c); // Kỳ vọng: 999
}

// Test chunk
console.log("\n--- CHUNK ---");
console.log("chunk([1,2,3,4,5], 2) =", chunk([1,2,3,4,5], 2));
// Kỳ vọng: [[1,2], [3,4], [5]]

// Test difference
console.log("\n--- DIFFERENCE ---");
console.log("difference([1,2,3,4], [2,4]) =", difference([1,2,3,4], [2,4]));
// Kỳ vọng: [1, 3]

console.log("\n========================================");
console.log("        TEST HOÀN TẤT!                 ");
console.log("========================================");
