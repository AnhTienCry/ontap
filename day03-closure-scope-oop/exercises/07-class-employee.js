/**
 * BÀI 7: Class Employee extends Person
 * Yêu cầu: Tạo class Employee kế thừa Person
 */

// ===== Person class (copy từ bài 6 hoặc import) =====
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    
    greet() {
        return `Hello, I'm ${this.name}, ${this.age} years old`;
    }
}

// ===== CODE CỦA BẠN Ở ĐÂY =====
class Employee extends Person {
    // TODO: constructor nhận name, age, job, salary
    // TODO: method greet() override, thêm thông tin job
    // TODO: method getSalary()
    // TODO: method raiseSalary(percent) tăng lương theo %
}

// ===== TEST =====
console.log("=== Bài 7: Class Employee ===");
const emp = new Employee("Jane", 30, "Developer", 50000);
console.log(emp.greet()); // "Hello, I'm Jane, 30 years old. I work as Developer"
console.log("Salary:", emp.getSalary()); // 50000
emp.raiseSalary(10); // Tăng 10%
console.log("After raise:", emp.getSalary()); // 55000
