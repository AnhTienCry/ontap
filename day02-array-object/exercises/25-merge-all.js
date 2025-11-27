/**
 * BÀI 25: Merge multiple objects
 * Yêu cầu: Gộp nhiều objects thành một
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function mergeAll(...objects) {
    // TODO: Gộp tất cả objects thành một
    return Object.assign({}, ...objects);
    //...o
}

// ===== TEST =====
console.log("=== Bài 25: Merge all ===");
const obj1 = {a: 1};
const obj2 = {b: 2};
const obj3 = {c: 3};
console.log("mergeAll(obj1, obj2, obj3) =", mergeAll(obj1, obj2, obj3)); 
// Kỳ vọng: {a: 1, b: 2, c: 3}

const defaults = {theme: 'light', lang: 'en'};
const userPrefs = {theme: 'dark'};
console.log("mergeAll(defaults, userPrefs) =", mergeAll(defaults, userPrefs)); 
// Kỳ vọng: {theme: 'dark', lang: 'en'}
