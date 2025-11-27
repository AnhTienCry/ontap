/**
 * ĐÁP ÁN NGÀY 3 - Closure, Scope, OOP
 */

// ===== BÀI 1: Closure Counter =====
function createCounter() {
    let count = 0;
    return {
        increment: () => ++count,
        decrement: () => --count,
        getCount: () => count,
        reset: () => count = 0
    };
}

// ===== BÀI 2: Bank Account =====
function createBankAccount(initialBalance) {
    let balance = initialBalance;
    return {
        deposit: (amount) => balance += amount,
        withdraw: (amount) => {
            if (amount > balance) return "Insufficient funds";
            return balance -= amount;
        },
        getBalance: () => balance
    };
}

// ===== BÀI 3: Multiplier =====
function createMultiplier(factor) {
    return (num) => num * factor;
}

// ===== BÀI 5: Fix this =====
const userFixed = {
    name: "John",
    friends: ["Jane", "Bob", "Alice"],
    printFriends: function() {
        // Cách 1: Arrow function
        this.friends.forEach((friend) => {
            console.log(this.name + " is friends with " + friend);
        });
        
        // Cách 2: bind
        // this.friends.forEach(function(friend) {
        //     console.log(this.name + " is friends with " + friend);
        // }.bind(this));
        
        // Cách 3: lưu this
        // const self = this;
        // this.friends.forEach(function(friend) {
        //     console.log(self.name + " is friends with " + friend);
        // });
    }
};

// ===== BÀI 6: Class Person =====
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    
    greet() {
        return `Hello, I'm ${this.name}, ${this.age} years old`;
    }
    
    haveBirthday() {
        this.age++;
    }
}

// ===== BÀI 7: Class Employee =====
class Employee extends Person {
    constructor(name, age, job, salary) {
        super(name, age);
        this.job = job;
        this.salary = salary;
    }
    
    greet() {
        return `${super.greet()}. I work as ${this.job}`;
    }
    
    getSalary() {
        return this.salary;
    }
    
    raiseSalary(percent) {
        this.salary *= (1 + percent / 100);
    }
}

// ===== BÀI 18: Method Chaining =====
class Calculator {
    constructor() {
        this.value = 0;
    }
    
    add(n) {
        this.value += n;
        return this;
    }
    
    subtract(n) {
        this.value -= n;
        return this;
    }
    
    multiply(n) {
        this.value *= n;
        return this;
    }
    
    divide(n) {
        this.value /= n;
        return this;
    }
    
    getResult() {
        return this.value;
    }
}

// ===== MINI PROJECT: Task Manager =====
function createTaskManager() {
    let tasks = [];
    let nextId = 1;
    
    return {
        addTask(title, description = "") {
            const task = {
                id: nextId++,
                title,
                description,
                completed: false,
                createdAt: new Date()
            };
            tasks.push(task);
            return task;
        },
        
        getTask(id) {
            return tasks.find(t => t.id === id);
        },
        
        updateTask(id, updates) {
            const task = this.getTask(id);
            if (task) Object.assign(task, updates);
            return task;
        },
        
        deleteTask(id) {
            const index = tasks.findIndex(t => t.id === id);
            if (index !== -1) tasks.splice(index, 1);
            return index !== -1;
        },
        
        toggleComplete(id) {
            const task = this.getTask(id);
            if (task) task.completed = !task.completed;
            return task;
        },
        
        getAllTasks() {
            return [...tasks];
        },
        
        getCompletedTasks() {
            return tasks.filter(t => t.completed);
        },
        
        getPendingTasks() {
            return tasks.filter(t => !t.completed);
        },
        
        getStats() {
            return {
                total: tasks.length,
                completed: tasks.filter(t => t.completed).length,
                pending: tasks.filter(t => !t.completed).length
            };
        }
    };
}

// ===== TEST =====
console.log("=== Test Counter ===");
const counter = createCounter();
console.log(counter.increment()); // 1
console.log(counter.increment()); // 2

console.log("\n=== Test Calculator ===");
const calc = new Calculator();
console.log(calc.add(10).subtract(2).multiply(3).divide(2).getResult()); // 12

console.log("\n=== Test Task Manager ===");
const tm = createTaskManager();
tm.addTask("Task 1");
tm.addTask("Task 2");
tm.toggleComplete(1);
console.log(tm.getStats()); // {total: 2, completed: 1, pending: 1}
