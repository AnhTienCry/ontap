/**
 * BÀI 31-35: Array methods nâng cao
 */

// ===== BÀI 31: includes - kiểm tra phần tử tồn tại =====
function containsValue(arr, value) {
    // TODO: Kiểm tra arr có chứa value không
}

// ===== BÀI 32: indexOf - tìm vị trí =====
function findPosition(arr, value) {
    // TODO: Tìm vị trí của value trong arr
}

// ===== BÀI 33: concat - nối mảng =====
function concatArrays(arr1, arr2, arr3) {
    // TODO: Nối 3 mảng thành 1
}

// ===== BÀI 34: slice - cắt mảng =====
function getSubArray(arr, start, end) {
    // TODO: Lấy phần tử từ start đến end
}

// ===== BÀI 35: reverse - đảo mảng =====
function reverseArray(arr) {
    // TODO: Đảo ngược mảng (không thay đổi mảng gốc)
}

// ===== TEST =====
console.log("=== Bài 31-35: Array methods ===");

console.log("containsValue([1,2,3], 2) =", containsValue([1,2,3], 2)); // true
console.log("containsValue([1,2,3], 5) =", containsValue([1,2,3], 5)); // false

console.log("findPosition(['a','b','c'], 'b') =", findPosition(['a','b','c'], 'b')); // 1
console.log("findPosition(['a','b','c'], 'd') =", findPosition(['a','b','c'], 'd')); // -1

console.log("concatArrays([1], [2], [3]) =", concatArrays([1], [2], [3])); // [1,2,3]

console.log("getSubArray([1,2,3,4,5], 1, 4) =", getSubArray([1,2,3,4,5], 1, 4)); // [2,3,4]

const original = [1, 2, 3];
console.log("reverseArray([1,2,3]) =", reverseArray(original)); // [3,2,1]
console.log("Original unchanged:", original); // [1,2,3]
