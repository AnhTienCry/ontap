/**
 * BÀI 1-20: Advanced TypeScript
 */

// ===== BÀI 1: Generic identity =====
function identity<T>(arg: T): T {
    // TODO: Trả về arg
    return arg;
}

// ===== BÀI 2: Generic array push/pop =====
class GenericArray<T> {
    private items: T[] = [];
    
    push(item: T): void {
        // TODO
    }
    
    pop(): T | undefined {
        // TODO
        return undefined;
    }
    
    getAll(): T[] {
        // TODO
        return [];
    }
}

// ===== BÀI 3: Generic Stack =====
class Stack<T> {
    private items: T[] = [];
    
    // TODO: push, pop, peek, isEmpty, size
}

// ===== BÀI 4: keyof usage =====
interface Product {
    id: number;
    name: string;
    price: number;
}

function getProductProperty<K extends keyof Product>(
    product: Product, 
    key: K
): Product[K] {
    // TODO
    return product[key];
}

// ===== BÀI 5: Pick<Product, "id" | "name"> =====
type ProductBasic = Pick<Product, "id" | "name">;

function createProductBasic(id: number, name: string): ProductBasic {
    // TODO
    return { id, name };
}

// ===== BÀI 6: Omit<Product, "price"> =====
type ProductWithoutPrice = Omit<Product, "price">;

// ===== BÀI 7: Partial<Product> =====
function updateProduct(product: Product, updates: Partial<Product>): Product {
    // TODO: Merge updates vào product
    return { ...product, ...updates };
}

// ===== BÀI 8: Required type =====
interface PartialConfig {
    host?: string;
    port?: number;
    secure?: boolean;
}

type FullConfig = Required<PartialConfig>;

// ===== BÀI 9: Enum Direction =====
enum Direction {
    Up = "UP",
    Down = "DOWN",
    Left = "LEFT",
    Right = "RIGHT"
}

function move(direction: Direction): string {
    // TODO: Return "Moving {direction}"
    return `Moving ${direction}`;
}

// ===== BÀI 10: Tuple =====
type Coordinate = [number, number];

function distance(p1: Coordinate, p2: Coordinate): number {
    // TODO: Tính khoảng cách giữa 2 điểm
    const dx = p2[0] - p1[0];
    const dy = p2[1] - p1[1];
    return Math.sqrt(dx * dx + dy * dy);
}

// ===== BÀI 11: Generic với multiple types =====
function swap<T, U>(pair: [T, U]): [U, T] {
    // TODO
    return [pair[1], pair[0]];
}

// ===== BÀI 12: Conditional types =====
type IsString<T> = T extends string ? true : false;

type Test1 = IsString<string>; // true
type Test2 = IsString<number>; // false

// ===== BÀI 13: infer keyword =====
type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;

type Test3 = UnwrapPromise<Promise<string>>; // string
type Test4 = UnwrapPromise<number>; // number

// ===== BÀI 14: Template literal types =====
type EventName<T extends string> = `on${Capitalize<T>}`;

type ClickEvent = EventName<"click">; // "onClick"
type ChangeEvent = EventName<"change">; // "onChange"

// ===== BÀI 15: Mapped type modifier =====
type Mutable<T> = {
    -readonly [P in keyof T]: T[P];
};

interface ReadonlyUser {
    readonly id: number;
    readonly name: string;
}

type MutableUser = Mutable<ReadonlyUser>;

// ===== BÀI 16-20: More exercises =====

// BÀI 16: Record type
type UserRecord = Record<string, { name: string; age: number }>;

// BÀI 17: Exclude
type Numbers = 1 | 2 | 3 | 4 | 5;
type EvenNumbers = Exclude<Numbers, 1 | 3 | 5>; // 2 | 4

// BÀI 18: Extract
type Primitives = string | number | boolean | object;
type StringOrNumber = Extract<Primitives, string | number>;

// BÀI 19: Parameters and ReturnType
function createUser(name: string, age: number): { name: string; age: number; id: number } {
    return { name, age, id: Date.now() };
}

type CreateUserParams = Parameters<typeof createUser>;
type CreateUserReturn = ReturnType<typeof createUser>;

// BÀI 20: ConstructorParameters
class Person {
    constructor(public name: string, public age: number) {}
}

type PersonConstructorParams = ConstructorParameters<typeof Person>;

// ===== TEST =====
console.log("=== Advanced TypeScript ===");
console.log("identity(42):", identity(42));
console.log("move(Direction.Up):", move(Direction.Up));
console.log("distance([0,0], [3,4]):", distance([0, 0], [3, 4]));
console.log("swap([1, 'hello']):", swap([1, 'hello']));
