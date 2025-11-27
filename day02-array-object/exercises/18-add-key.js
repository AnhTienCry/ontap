/**
 * BÀI 18: Add key vào object
 * Yêu cầu: Thêm property vào object
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function addKey(obj, key, value) {
    // TODO: Thêm key:value vào object và trả về object mới
    // Không làm thay đổi object gốc
    const newObj = {...obj}; // clone object gốc
    newObj[key] = value;
    return newObj;
}

// ===== TEST =====
console.log("=== Bài 18: Add key ===");
const user = {name: 'An', age: 25};
console.log("addKey(user, 'city', 'HN') =", addKey(user, 'city', 'HN')); 
// Kỳ vọng: {name: 'An', age: 25, city: 'HN'}
console.log("Original user:", user); 
// Kỳ vọng: {name: 'An', age: 25} - không đổi
