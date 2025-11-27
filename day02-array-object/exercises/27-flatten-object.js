/**
 * BÀI 27: Flatten array of objects
 * Yêu cầu: Làm phẳng nested objects
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function flattenObject(obj, prefix = '') {
    // TODO: Làm phẳng nested object
    // {a: {b: 1, c: 2}} → {'a.b': 1, 'a.c': 2}
    let result = {};
    for(let key in obj){
        if(typeof obj[key] === 'object' && obj[key] !== null){
            let flatObject = flattenObject(obj[key], prefix + key + '.');
            for(let subKey in flatObject){
                result[subKey] = flatObject[subKey];
            }
        } else {
            result[prefix + key] = obj[key];
        }
    }
    return result;
}

// ===== TEST =====
console.log("=== Bài 27: Flatten object ===");
const nested = {
    name: 'An',
    address: {
        city: 'HN',
        country: 'VN'
    }
};
console.log("flattenObject(nested) =", flattenObject(nested)); 
// Kỳ vọng: {name: 'An', 'address.city': 'HN', 'address.country': 'VN'}
