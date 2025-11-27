/**
 * BÀI 26: Deep clone object
 * Yêu cầu: Clone object sâu (bao gồm nested objects)
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function deepClone(obj) {
    // TODO: Clone sâu object bằng JSON.parse(JSON.stringify())
    return JSON.parse(JSON.stringify(obj));
}

// ===== TEST =====
console.log("=== Bài 26: Deep clone ===");
const original = {
    name: 'An',
    address: {
        city: 'HN',
        street: '123 Main'
    },
    hobbies: ['coding', 'reading']
};

const cloned = deepClone(original);
console.log("Cloned:", cloned);

// Modify cloned
cloned.address.city = 'SG';
cloned.hobbies.push('gaming');

console.log("After modifying cloned:");
console.log("Original:", original.address.city, original.hobbies); 
// Kỳ vọng: 'HN', ['coding', 'reading'] - không bị thay đổi
console.log("Cloned:", cloned.address.city, cloned.hobbies); 
// Kỳ vọng: 'SG', ['coding', 'reading', 'gaming']
