/**
 * BÀI 4: Hoisting Example
 * Yêu cầu: Dự đoán output của các đoạn code
 */

// ===== PHÂN TÍCH VÀ DỰ ĐOÁN OUTPUT =====

// Câu 1: Output là gì?
console.log("=== Câu 1 ===");
console.log(a); // ?
var a = 5;
console.log(a); // ?

// Câu 2: Output là gì?
console.log("=== Câu 2 ===");
// console.log(b); // ? (uncomment để test)
let b = 10;

// Câu 3: Output là gì?
console.log("=== Câu 3 ===");
sayHi(); // ?
function sayHi() {
    console.log("Hi!");
}

// Câu 4: Output là gì?
console.log("=== Câu 4 ===");
// sayBye(); // ? (uncomment để test)
var sayBye = function() {
    console.log("Bye!");
};

// ===== TRẢ LỜI =====
/*
Câu 1: 
Câu 2: 
Câu 3: 
Câu 4: 
*/
