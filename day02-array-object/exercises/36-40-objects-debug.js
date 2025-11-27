/**
 * BÀI 36-40: Object operations + Debug
 */

// ===== BÀI 36: Object.fromEntries - tạo object từ entries =====
function entriesToObject(entries) {
    // TODO: Chuyển mảng entries thành object
}

// ===== BÀI 37: Invert object - đảo key/value =====
function invertObject(obj) {
    // TODO: Đảo key và value
    // {a: 1, b: 2} → {1: 'a', 2: 'b'}
}

// ===== BÀI 38: Pick properties =====
function pick(obj, keys) {
    // TODO: Chọn chỉ các keys cần thiết
    // pick({a:1,b:2,c:3}, ['a','c']) → {a:1, c:3}
}

// ===== BÀI 39: Omit properties =====
function omit(obj, keys) {
    // TODO: Loại bỏ các keys
    // omit({a:1,b:2,c:3}, ['b']) → {a:1, c:3}
}

// ===== BÀI 40: Debug exercises =====
// Fix các lỗi sau:

// LỖI 1: Map không hoạt động đúng
function buggyMap(arr) {
    arr.map(x => x * 2); // BUG: không return kết quả
    return arr;
}

// LỖI 2: Filter sai logic
function buggyFilter(arr) {
    return arr.filter(x => x % 2 == 1); // Lọc số lẻ, không phải chẵn
}

// LỖI 3: Sort không đúng với số
function buggySort(arr) {
    return arr.sort(); // BUG: sort mặc định là string sort
}

// LỖI 4: Object mutation
function buggyUpdate(user) {
    user.name = 'Updated'; // BUG: thay đổi object gốc
    return user;
}

// LỖI 5: Shallow copy problem
function buggyClone(obj) {
    const clone = {...obj};
    clone.address.city = 'New City'; // BUG: nested object bị thay đổi
    return clone;
}

// ===== TEST =====
console.log("=== Bài 36-40 ===");

console.log("entriesToObject([['a',1],['b',2]]) =", entriesToObject([['a',1],['b',2]])); 
// Kỳ vọng: {a:1, b:2}

console.log("invertObject({a:1, b:2}) =", invertObject({a:1, b:2})); 
// Kỳ vọng: {1:'a', 2:'b'}

console.log("pick({a:1,b:2,c:3}, ['a','c']) =", pick({a:1,b:2,c:3}, ['a','c'])); 
// Kỳ vọng: {a:1, c:3}

console.log("omit({a:1,b:2,c:3}, ['b']) =", omit({a:1,b:2,c:3}, ['b'])); 
// Kỳ vọng: {a:1, c:3}

console.log("\n=== DEBUG ===");
console.log("buggyMap([1,2,3]) =", buggyMap([1,2,3])); // Kỳ vọng: [2,4,6]
console.log("buggySort([10,2,5,1]) =", buggySort([10,2,5,1])); // Kỳ vọng: [1,2,5,10]
