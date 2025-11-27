/**
 * BÀI 11-20: Debug & Advanced Types
 */

// ===== BÀI 11: Debug type mismatch =====
function multiply(a: number, b: number): number {
    return a * b;
}

// BUG: Uncomment để thấy lỗi
// const result = multiply("5", 10);

// ===== BÀI 12: Debug missing property =====
interface Car {
    brand: string;
    model: string;
    year: number;
}

// BUG: Thiếu property
// const myCar: Car = {
//     brand: "Toyota"
// };

// ===== BÀI 13: Function return void =====
function logMessage(message: string): void {
    // TODO: Log message, không return gì
}

// ===== BÀI 14: Generic function =====
function identity<T>(arg: T): T {
    // TODO: Trả về arg
    return arg;
}

// ===== BÀI 15: Type assertion =====
function getLength(value: unknown): number {
    // TODO: Dùng type assertion để lấy length nếu là string
    return 0;
}

// ===== BÀI 16: Enum =====
enum Direction {
    // TODO: Up, Down, Left, Right
}

// ===== BÀI 17: Tuple =====
// TODO: Tạo tuple type cho [id, name, active]
type UserTuple = [number, string, boolean];

// ===== BÀI 18: Function overloading signatures =====
function format(value: string): string;
function format(value: number): string;
function format(value: string | number): string {
    // TODO: Format value thành string
    return String(value);
}

// ===== BÀI 19: Type guard =====
function isString(value: unknown): value is string {
    // TODO: Kiểm tra value có phải string không
    return false;
}

// ===== BÀI 20: Intersection type =====
interface HasName {
    name: string;
}

interface HasAge {
    age: number;
}

// TODO: Tạo type Person = HasName & HasAge
type PersonWithAge = HasName & HasAge;

// ===== TEST =====
console.log("=== Advanced Types ===");
console.log("identity(5):", identity(5));
console.log("identity('hello'):", identity('hello'));
