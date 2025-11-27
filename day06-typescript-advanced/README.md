# Ngày 6 - TypeScript Nâng Cao (01/12/2025)

## 🎯 Mục tiêu ngày hôm nay:
- Hiểu Generics, keyof, mapped types, utility types
- Viết class/generic type-safe
- Debug TS nâng cao

## 📚 Lý thuyết (2h)

### 1. Generics Function/Class

```typescript
// Generic function
function identity<T>(arg: T): T {
    return arg;
}

// Sử dụng
const num = identity<number>(42);
const str = identity("hello"); // Type inference

// Generic với constraint
function getLength<T extends { length: number }>(arg: T): number {
    return arg.length;
}

getLength("hello"); // OK
getLength([1, 2, 3]); // OK
// getLength(123); // Error! number không có length

// Multiple type parameters
function pair<K, V>(key: K, value: V): [K, V] {
    return [key, value];
}

// Generic class
class Stack<T> {
    private items: T[] = [];
    
    push(item: T): void {
        this.items.push(item);
    }
    
    pop(): T | undefined {
        return this.items.pop();
    }
    
    peek(): T | undefined {
        return this.items[this.items.length - 1];
    }
}

const numberStack = new Stack<number>();
numberStack.push(1);
numberStack.push(2);
```

### 2. keyof Type Operator

```typescript
interface Person {
    name: string;
    age: number;
    email: string;
}

// keyof tạo union type từ keys
type PersonKeys = keyof Person; // "name" | "age" | "email"

// Sử dụng với generic
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

const person: Person = { name: "John", age: 30, email: "john@test.com" };
const name = getProperty(person, "name"); // string
const age = getProperty(person, "age"); // number
// getProperty(person, "invalid"); // Error!
```

### 3. Mapped Types

```typescript
// Mapped type cơ bản
type Readonly<T> = {
    readonly [P in keyof T]: T[P];
};

type Partial<T> = {
    [P in keyof T]?: T[P];
};

type Required<T> = {
    [P in keyof T]-?: T[P]; // -? loại bỏ optional
};

// Custom mapped type
type Nullable<T> = {
    [P in keyof T]: T[P] | null;
};

interface User {
    name: string;
    age: number;
}

type NullableUser = Nullable<User>;
// { name: string | null; age: number | null }
```

### 4. Utility Types

```typescript
// Pick - chọn một số properties
type UserBasic = Pick<User, "name" | "email">;

// Omit - loại bỏ một số properties
type UserWithoutPassword = Omit<User, "password">;

// Partial - tất cả properties optional
type PartialUser = Partial<User>;

// Required - tất cả properties required
type RequiredUser = Required<PartialUser>;

// Record - tạo object type
type StringNumberMap = Record<string, number>;
type UserRoles = Record<"admin" | "user" | "guest", boolean>;

// Exclude - loại bỏ type từ union
type T = Exclude<"a" | "b" | "c", "a">; // "b" | "c"

// Extract - lấy type từ union
type T2 = Extract<"a" | "b" | "c", "a" | "f">; // "a"

// NonNullable
type T3 = NonNullable<string | null | undefined>; // string

// Parameters - lấy type của function parameters
function fn(a: string, b: number) {}
type FnParams = Parameters<typeof fn>; // [string, number]

// ReturnType
type FnReturn = ReturnType<typeof fn>; // void
```

### 5. Tuple

```typescript
// Tuple - mảng với số lượng và type cố định
let tuple: [string, number] = ["hello", 42];

// Named tuple (TS 4.0+)
type Point = [x: number, y: number];
type RGB = [red: number, green: number, blue: number];

// Rest trong tuple
type StringNumberBooleans = [string, number, ...boolean[]];

// Readonly tuple
const point: readonly [number, number] = [10, 20];
// point[0] = 5; // Error!
```

### 6. Enum

```typescript
// Numeric enum
enum Direction {
    Up = 0,
    Down = 1,
    Left = 2,
    Right = 3
}

// String enum
enum Status {
    Pending = "PENDING",
    Approved = "APPROVED",
    Rejected = "REJECTED"
}

// Const enum (inline at compile time)
const enum Color {
    Red,
    Green,
    Blue
}

// Sử dụng
let dir: Direction = Direction.Up;
let status: Status = Status.Pending;
```

---

## 📝 Bài tập (40 bài)

Xem thư mục `exercises/`

## 🛠️ Mini Project

Type-safe Form Builder - xem `mini-project/`
