/**
 * BÀI 31-35: Array methods nâng cao
 */

// ===== BÀI 31: includes - kiểm tra phần tử tồn tại =====
function containsValue(arr, value) {
    // TODO: Kiểm tra arr có chứa value không
    return arr.includes(value);
    //includes trả về true/false
}

// ===== BÀI 32: indexOf - tìm vị trí =====
function findPosition(arr, value) {
    // TODO: Tìm vị trí của value trong arr
    return arr.indexOf(value);
    //indexOf trả về vị trí hoặc -1 nếu không tìm thấy
}

// ===== BÀI 33: concat - nối mảng =====
function concatArrays(arr1, arr2, arr3) {
    // TODO: Nối 3 mảng thành 1
    return arr1.concat(arr2, arr3);
    //concat trả về mảng mới là sự kết hợp của các mảng
    //...arr1, ...arr2, ...arr3 cũng được
}

// ===== BÀI 34: slice - cắt mảng =====
function getSubArray(arr, start, end) {
    // TODO: Lấy phần tử từ start đến end
    return arr.slice(start, end);
    //console.log("getSubArray([1,2,3,4,5], 1, 4) =", getSubArray([1,2,3,4,5], 1, 4)); // [2,3,4]
}

// ===== BÀI 35: reverse - đảo mảng =====
function reverseArray(arr) {
    // TODO: Đảo ngược mảng (không thay đổi mảng gốc)
    return arr.slice().reverse();
    //reverse() thay đổi mảng gốc nên dùng slice() để tạo bản sao rồi đảo ngược bản sao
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
