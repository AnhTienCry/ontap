/**
 * BÀI 24: Check property exist in object
 * Yêu cầu: Kiểm tra object có chứa property không
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function hasProperty(obj, key) {
    // TODO: Kiểm tra obj có property key không]
    return obj.hasOwnProperty(key);

}

function hasAllProperties(obj, keys) {
    // TODO: Kiểm tra obj có TẤT CẢ các keys không
    return keys.every(function(key){
        return obj.hasOwnProperty(key);
    });
}

// ===== TEST =====
console.log("=== Bài 24: Check property ===");
const user = {name: 'An', age: 25};

console.log("hasProperty(user, 'name') =", hasProperty(user, 'name')); 
// Kỳ vọng: true
console.log("hasProperty(user, 'city') =", hasProperty(user, 'city')); 
// Kỳ vọng: false

console.log("hasAllProperties(user, ['name', 'age']) =", hasAllProperties(user, ['name', 'age'])); 
// Kỳ vọng: true
console.log("hasAllProperties(user, ['name', 'city']) =", hasAllProperties(user, ['name', 'city'])); 
// Kỳ vọng: false
