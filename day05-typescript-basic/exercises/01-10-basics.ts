/**
 * BÀI 1-10: TypeScript cơ bản
 */

// ===== BÀI 1: Type User =====

type User = {
    // TODO
    // TODO: Tạo type User với id: number, name: string
    id: number;
    name: string;
    
};

// ===== BÀI 2: Function sum với types =====
// TODO: Viết hàm sum(a: number, b: number): number
function sum(a, b) {
    return a + b;
}

// ===== BÀI 3: Interface Product =====
// TODO: Tạo interface Product với id, name, price
interface Product {
    // TODO
}

// ===== BÀI 4: Union type =====
// TODO: Tạo type StringOrNumber = string | number
type StringOrNumber = any; // Fix this

// ===== BÀI 5: Literal type =====
// TODO: Tạo type Size = "small" | "medium" | "large"
type Size = any; // Fix this

// ===== BÀI 6: Optional property =====
interface Article {
    id: number;
    title: string;
    // TODO: Thêm description? optional
}

// ===== BÀI 7: Readonly property =====
interface Config {
    // TODO: Thêm readonly apiKey: string
    apiKey: string;
}

// ===== BÀI 8: Array number - sum all =====
function sumArray(numbers: number[]): number {
    // TODO: Tính tổng mảng
    return 0;
}

// ===== BÀI 9: Array string - join =====
function joinStrings(strings: string[], separator: string): string {
    // TODO: Nối mảng thành string
    return "";
}

// ===== BÀI 10: Filter objects by property =====
interface Person {
    name: string;
    age: number;
}

function filterAdults(people: Person[]): Person[] {
    // TODO: Lọc người >= 18 tuổi
    return [];
}

// ===== TEST =====
console.log("=== TypeScript Basics ===");
console.log("sum(3, 5):", sum(3, 5));
console.log("sumArray([1,2,3]):", sumArray([1, 2, 3]));
console.log("joinStrings(['a','b','c'], '-'):", joinStrings(['a', 'b', 'c'], '-'));
