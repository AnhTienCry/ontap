/**
 * DEBUG DRILL - Ngày 3
 * Sửa 5 lỗi class/closure/prototype
 */

// ===== BUG 1: Missing super() =====
class Animal {
    constructor(name) {
        this.name = name;
    }
}

class Cat extends Animal {
    constructor(name, color) {
        // BUG: Thiếu super(name)
        this.color = color;
    }
}

// const cat = new Cat("Whiskers", "orange"); // Error!


// ===== BUG 2: this in setTimeout =====
class Counter {
    constructor() {
        this.count = 0;
    }
    
    startCounting() {
        setTimeout(function() {
            this.count++; // BUG: this không phải Counter
            console.log(this.count);
        }, 1000);
    }
}


// ===== BUG 3: Closure vấn đề với var =====
function createHandlers() {
    var handlers = [];
    for (var i = 0; i < 3; i++) {
        handlers.push(function() {
            console.log("Handler " + i); // BUG: luôn in 3
        });
    }
    return handlers;
}

const handlers = createHandlers();
handlers[0](); // "Handler 3" thay vì "Handler 0"


// ===== BUG 4: Prototype method không được kế thừa =====
function Vehicle(type) {
    this.type = type;
    // BUG: method định nghĩa trong constructor, không phải prototype
    this.getType = function() {
        return this.type;
    };
}

// Mỗi instance tạo riêng 1 copy của getType - không tối ưu


// ===== BUG 5: Static vs Instance method confusion =====
class Calculator {
    static add(a, b) {
        return a + b;
    }
    
    multiply(a, b) {
        return a * b;
    }
}

const calc = new Calculator();
// console.log(calc.add(2, 3)); // BUG: add là static, không gọi từ instance


console.log("Sửa tất cả bugs và chạy lại file này!");
