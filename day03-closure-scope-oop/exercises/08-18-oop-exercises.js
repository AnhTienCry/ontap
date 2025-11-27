/**
 * BÀI 8-18: OOP Exercises
 */

// ===== BÀI 8: Add property dynamically =====
class Car {
    constructor(brand) {
        this.brand = brand;
    }
}

const myCar = new Car("Toyota");
// TODO: Thêm property "color" = "red" vào myCar

console.log("=== Bài 8 ===");
console.log(myCar.color); // "red"


// ===== BÀI 9: Override method =====
class Animal {
    speak() {
        return "Some sound";
    }
}

class Dog extends Animal {
    // TODO: Override method speak() trả về "Woof!"
}

console.log("=== Bài 9 ===");
const dog = new Dog();
console.log(dog.speak()); // "Woof!"


// ===== BÀI 10: Static method =====
class MathUtils {
    // TODO: Tạo static method add(a, b)
    // TODO: Tạo static method multiply(a, b)
}

console.log("=== Bài 10 ===");
console.log(MathUtils.add(5, 3)); // 8
console.log(MathUtils.multiply(4, 2)); // 8


// ===== BÀI 11: Prototype method =====
function Student(name) {
    this.name = name;
}
// TODO: Thêm method study() vào Student.prototype

console.log("=== Bài 11 ===");
const student = new Student("Bob");
console.log(student.study()); // "Bob is studying"


// ===== BÀI 12: instanceof check =====
class Vehicle {}
class Bike extends Vehicle {}

console.log("=== Bài 12 ===");
const bike = new Bike();
console.log("bike instanceof Bike:", bike instanceof Bike); // true
console.log("bike instanceof Vehicle:", bike instanceof Vehicle); // true
console.log("bike instanceof Object:", bike instanceof Object); // true


// ===== BÀI 13: Debug inheritance error =====
// FIX lỗi trong code này
class Parent {
    constructor(name) {
        this.name = name;
    }
}

class Child extends Parent {
    constructor(name, age) {
        // BUG: Thiếu super()
        this.age = age;
    }
}

// const child = new Child("Tom", 10); // Uncomment sau khi fix


// ===== BÀI 14: Closure trong array map =====
function createFunctions() {
    const functions = [];
    for (var i = 0; i < 3; i++) {
        functions.push(function() {
            return i;
        });
    }
    return functions;
}

console.log("=== Bài 14 ===");
const funcs = createFunctions();
console.log(funcs[0]()); // ? (dự đoán và giải thích)
console.log(funcs[1]()); // ?
console.log(funcs[2]()); // ?
// TODO: Fix để output là 0, 1, 2


// ===== BÀI 15: Private method simulation =====
class BankAccount {
    #balance = 0; // Private field (ES2022)
    
    constructor(initialBalance) {
        this.#balance = initialBalance;
    }
    
    // TODO: Thêm private method #validateAmount(amount)
    // TODO: Thêm public methods: deposit, withdraw, getBalance
}


// ===== BÀI 16: Getter và Setter =====
class Circle {
    constructor(radius) {
        this._radius = radius;
    }
    
    // TODO: Thêm getter cho radius
    // TODO: Thêm setter cho radius (validate > 0)
    // TODO: Thêm getter cho area (tính diện tích)
}

console.log("=== Bài 16 ===");
const circle = new Circle(5);
console.log("Radius:", circle.radius); // 5
console.log("Area:", circle.area); // ~78.54
circle.radius = 10;
console.log("New Area:", circle.area); // ~314.16


// ===== BÀI 17: Fix function this in callback =====
class Timer {
    constructor() {
        this.seconds = 0;
    }
    
    start() {
        // BUG: this.seconds không tăng
        setInterval(function() {
            this.seconds++;
            console.log(this.seconds);
        }, 1000);
    }
}
// TODO: Fix bằng arrow function hoặc bind


// ===== BÀI 18: Method chaining =====
class Calculator {
    constructor() {
        this.value = 0;
    }
    
    // TODO: Implement add, subtract, multiply, divide
    // Mỗi method return this để chain được
    
    getResult() {
        return this.value;
    }
}

console.log("=== Bài 18 ===");
const calc = new Calculator();
// const result = calc.add(10).subtract(2).multiply(3).divide(2).getResult();
// console.log(result); // 12
