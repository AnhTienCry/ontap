/**
 * BÀI 6: Class Person + method greet
 * Yêu cầu: Tạo class Person cơ bản
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
class Person {
    // TODO: constructor nhận name và age
    // TODO: method greet() trả về "Hello, I'm {name}, {age} years old"
    // TODO: method haveBirthday() tăng age lên 1
}

// ===== TEST =====
console.log("=== Bài 6: Class Person ===");
const john = new Person("John", 25);
console.log(john.greet()); // "Hello, I'm John, 25 years old"
john.haveBirthday();
console.log(john.greet()); // "Hello, I'm John, 26 years old"
