# Ngày 3 - Closure, Scope, Prototype, OOP JS (28/11/2025)

## 🎯 Mục tiêu ngày hôm nay:
- Hiểu Scope, closure, hoisting, this, prototype
- Class, constructor, inheritance
- Debug OOP errors

## 📚 Lý thuyết (2h)

### 1. Scope (Phạm vi biến)

```javascript
// Global scope - truy cập được ở mọi nơi
var globalVar = "I'm global";

function myFunction() {
    // Function scope - chỉ truy cập trong hàm
    var functionVar = "I'm in function";
    
    if (true) {
        // Block scope - chỉ truy cập trong block {}
        let blockVar = "I'm in block";
        const blockConst = "I'm also in block";
        var notBlockScoped = "I'm function scoped!"; // var không có block scope
    }
    
    console.log(notBlockScoped); // OK
    // console.log(blockVar); // Error!
}
```

### 2. Closure (Bao đóng)

```javascript
// Closure: Hàm có thể "nhớ" biến từ scope bên ngoài
function createCounter() {
    let count = 0; // Biến private
    
    return {
        increment: function() {
            count++;
            return count;
        },
        decrement: function() {
            count--;
            return count;
        },
        getCount: function() {
            return count;
        }
    };
}

const counter = createCounter();
console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.getCount()); // 2
// console.log(count); // Error! count là private
```

### 3. Hoisting (Nâng lên)

```javascript
// var và function được hoisting (nâng lên đầu scope)
console.log(myVar); // undefined (không lỗi, nhưng chưa có giá trị)
var myVar = 5;

// let và const KHÔNG được hoisting theo cách này
// console.log(myLet); // Error: Cannot access before initialization
let myLet = 10;

// Function declaration được hoisting hoàn toàn
sayHello(); // "Hello!" - hoạt động
function sayHello() {
    console.log("Hello!");
}

// Function expression KHÔNG được hoisting
// sayBye(); // Error!
const sayBye = function() {
    console.log("Bye!");
};
```

### 4. this, call, apply, bind

```javascript
const person = {
    name: "John",
    greet: function() {
        console.log("Hello, I'm " + this.name);
    }
};

person.greet(); // "Hello, I'm John"

// this thay đổi tùy context
const greetFunc = person.greet;
greetFunc(); // "Hello, I'm undefined" - this là window/global

// call - gọi hàm với this được chỉ định
greetFunc.call(person); // "Hello, I'm John"
greetFunc.call({ name: "Jane" }); // "Hello, I'm Jane"

// apply - giống call nhưng arguments là array
function introduce(greeting, punctuation) {
    console.log(greeting + ", I'm " + this.name + punctuation);
}
introduce.call(person, "Hi", "!"); // "Hi, I'm John!"
introduce.apply(person, ["Hi", "!"]); // "Hi, I'm John!"

// bind - tạo hàm mới với this cố định
const boundGreet = person.greet.bind(person);
boundGreet(); // "Hello, I'm John" - luôn đúng
```

### 5. Prototype Chain

```javascript
// Mọi object đều có prototype
function Animal(name) {
    this.name = name;
}

// Thêm method vào prototype
Animal.prototype.speak = function() {
    console.log(this.name + " makes a sound");
};

const dog = new Animal("Dog");
dog.speak(); // "Dog makes a sound"

// Prototype chain
console.log(dog.__proto__ === Animal.prototype); // true
console.log(Animal.prototype.__proto__ === Object.prototype); // true
```

### 6. Class, Constructor, Extends, Super

```javascript
// ES6 Class syntax
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    
    greet() {
        return `Hello, I'm ${this.name}`;
    }
    
    // Static method - gọi trên class, không phải instance
    static species() {
        return "Homo sapiens";
    }
}

// Inheritance
class Employee extends Person {
    constructor(name, age, job) {
        super(name, age); // Gọi constructor của Person
        this.job = job;
    }
    
    greet() {
        return `${super.greet()}, I work as ${this.job}`;
    }
}

const emp = new Employee("John", 30, "Developer");
console.log(emp.greet()); // "Hello, I'm John, I work as Developer"
console.log(Person.species()); // "Homo sapiens"
```

---

## 📝 Bài tập (40 bài)

Xem các file trong thư mục `exercises/`

## 🛠️ Mini Project

Task Manager class với closure - xem `mini-project/`

## 🐛 Debug Drill

Xem `debug-drill/` để luyện fix lỗi OOP

---

## 🏃 Cách chạy code

```bash
node exercises/01-closure-counter.js
```
