# Ngày 5 - TypeScript cơ bản (30/11/2025)

## 🎯 Mục tiêu ngày hôm nay:
- Hiểu Type, Interface, Union, Optional, Readonly
- Viết function, array, object type-safe
- Debug TS errors cơ bản

## 📚 Lý thuyết (2h)

### 1. Type cơ bản

```typescript
// Primitive types
let age: number = 25;
let name: string = "John";
let isActive: boolean = true;
let nothing: null = null;
let notDefined: undefined = undefined;

// Type inference - TS tự suy luận type
let count = 10; // TypeScript biết đây là number

// Any - nên tránh dùng
let anything: any = "hello";
anything = 123; // OK nhưng không tốt

// Unknown - an toàn hơn any
let unknownValue: unknown = "hello";
// unknownValue.toUpperCase(); // Error! Cần type check trước
if (typeof unknownValue === "string") {
    unknownValue.toUpperCase(); // OK
}
```

### 2. Interface cho Object

```typescript
// Interface định nghĩa cấu trúc object
interface User {
    id: number;
    name: string;
    email: string;
    age?: number; // Optional property
    readonly createdAt: Date; // Không thể thay đổi
}

const user: User = {
    id: 1,
    name: "John",
    email: "john@example.com",
    createdAt: new Date()
};

// user.createdAt = new Date(); // Error! readonly

// Extending interface
interface Admin extends User {
    role: string;
    permissions: string[];
}
```

### 3. Type Alias

```typescript
// Type alias
type ID = number | string;
type Point = { x: number; y: number };

// Union type
type Status = "pending" | "approved" | "rejected";

let userId: ID = 123;
userId = "abc123"; // OK

let status: Status = "pending";
// status = "unknown"; // Error!

// Intersection type
type Employee = User & { department: string };
```

### 4. Function Types

```typescript
// Function với types
function add(a: number, b: number): number {
    return a + b;
}

// Arrow function
const multiply = (a: number, b: number): number => a * b;

// Optional parameters
function greet(name: string, greeting?: string): string {
    return `${greeting || "Hello"}, ${name}!`;
}

// Default parameters
function createUser(name: string, role: string = "user"): User {
    return { name, role };
}

// Rest parameters
function sum(...numbers: number[]): number {
    return numbers.reduce((a, b) => a + b, 0);
}

// Function type
type MathOperation = (a: number, b: number) => number;
const subtract: MathOperation = (a, b) => a - b;
```

### 5. Array Types

```typescript
// Array of numbers
let numbers: number[] = [1, 2, 3];
// Hoặc
let nums: Array<number> = [1, 2, 3];

// Array of objects
let users: User[] = [
    { id: 1, name: "John", email: "john@test.com", createdAt: new Date() }
];

// Tuple - array với fixed length và types
let tuple: [string, number] = ["hello", 42];
// tuple = [42, "hello"]; // Error! Sai thứ tự type
```

### 6. Object Type

```typescript
// Inline object type
function printCoord(pt: { x: number; y: number }) {
    console.log(`(${pt.x}, ${pt.y})`);
}

// Index signature
interface StringMap {
    [key: string]: string;
}

const colors: StringMap = {
    red: "#ff0000",
    green: "#00ff00"
};
```

### 7. Type Assertion

```typescript
// Type assertion
const input = document.getElementById("myInput") as HTMLInputElement;
input.value = "Hello";

// Hoặc
const input2 = <HTMLInputElement>document.getElementById("myInput");

// Non-null assertion
function getValue(x?: string) {
    return x!.toUpperCase(); // Khẳng định x không null/undefined
}
```

---

## 📝 Bài tập (40 bài)

Xem thư mục `exercises/`

## 🛠️ Mini Project

Typed API Client - xem `mini-project/`

---

## 🏃 Cài đặt TypeScript

```bash
npm install -g typescript
npm install -g ts-node

# Compile
tsc file.ts

# Hoặc chạy trực tiếp
ts-node file.ts
```
