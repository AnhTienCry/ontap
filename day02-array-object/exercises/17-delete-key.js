/**
 * BÀI 17: Delete key trong object
 * Yêu cầu: Xóa một property khỏi object
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function deleteKey(obj, key) {
    // TODO: Xóa key khỏi object và trả về object mới
    // Không làm thay đổi object gốc
    const newObj = {...obj}; // clone object gốc
    delete newObj[key];
    return newObj;
}

// ===== TEST =====
console.log("=== Bài 17: Delete key ===");
const user = {name: 'An', age: 25, city: 'HN'};
console.log("deleteKey(user, 'age') =", deleteKey(user, 'age')); 
// Kỳ vọng: {name: 'An', city: 'HN'}
console.log("Original user:", user); 
// Kỳ vọng: {name: 'An', age: 25, city: 'HN'} - không đổi
