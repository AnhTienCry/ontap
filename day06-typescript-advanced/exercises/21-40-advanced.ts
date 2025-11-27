/**
 * BÀI 21-40: More Advanced TypeScript
 */

// ===== BÀI 21: Generic constraint =====
interface Lengthwise {
    length: number;
}

function logLength<T extends Lengthwise>(arg: T): number {
    console.log(arg.length);
    return arg.length;
}

// ===== BÀI 22: Generic interface =====
interface Repository<T> {
    getAll(): Promise<T[]>;
    getById(id: number): Promise<T | null>;
    create(item: Omit<T, 'id'>): Promise<T>;
    update(id: number, item: Partial<T>): Promise<T>;
    delete(id: number): Promise<boolean>;
}

// ===== BÀI 23: Implementing generic interface =====
interface Entity {
    id: number;
}

class InMemoryRepository<T extends Entity> implements Repository<T> {
    private items: T[] = [];
    
    async getAll(): Promise<T[]> {
        return [...this.items];
    }
    
    async getById(id: number): Promise<T | null> {
        return this.items.find(item => item.id === id) || null;
    }
    
    async create(item: Omit<T, 'id'>): Promise<T> {
        const newItem = { ...item, id: Date.now() } as T;
        this.items.push(newItem);
        return newItem;
    }
    
    async update(id: number, updates: Partial<T>): Promise<T> {
        const index = this.items.findIndex(item => item.id === id);
        if (index === -1) throw new Error('Not found');
        this.items[index] = { ...this.items[index], ...updates };
        return this.items[index];
    }
    
    async delete(id: number): Promise<boolean> {
        const index = this.items.findIndex(item => item.id === id);
        if (index === -1) return false;
        this.items.splice(index, 1);
        return true;
    }
}

// ===== BÀI 24: Discriminated unions =====
interface Circle {
    kind: "circle";
    radius: number;
}

interface Rectangle {
    kind: "rectangle";
    width: number;
    height: number;
}

interface Triangle {
    kind: "triangle";
    base: number;
    height: number;
}

type Shape = Circle | Rectangle | Triangle;

function getArea(shape: Shape): number {
    switch (shape.kind) {
        case "circle":
            return Math.PI * shape.radius ** 2;
        case "rectangle":
            return shape.width * shape.height;
        case "triangle":
            return (shape.base * shape.height) / 2;
    }
}

// ===== BÀI 25: Type guards =====
function isCircle(shape: Shape): shape is Circle {
    return shape.kind === "circle";
}

// ===== BÀI 26: Assertion functions =====
function assertIsString(value: unknown): asserts value is string {
    if (typeof value !== "string") {
        throw new Error("Value is not a string");
    }
}

// ===== BÀI 27: Branded types =====
type UserId = number & { readonly brand: unique symbol };
type ProductId = number & { readonly brand: unique symbol };

function createUserId(id: number): UserId {
    return id as UserId;
}

function createProductId(id: number): ProductId {
    return id as ProductId;
}

// Prevents mixing user and product IDs
function getUser(id: UserId) { /* ... */ }
// getUser(createProductId(1)); // Error!

// ===== BÀI 28: Builder pattern with types =====
class QueryBuilder<T> {
    private query: Partial<T> = {};
    
    where<K extends keyof T>(key: K, value: T[K]): this {
        this.query[key] = value;
        return this;
    }
    
    build(): Partial<T> {
        return { ...this.query };
    }
}

// ===== BÀI 29-35: Utility type implementations =====

// Implement your own Partial
type MyPartial<T> = {
    [P in keyof T]?: T[P];
};

// Implement your own Required
type MyRequired<T> = {
    [P in keyof T]-?: T[P];
};

// Implement your own Readonly
type MyReadonly<T> = {
    readonly [P in keyof T]: T[P];
};

// Implement your own Pick
type MyPick<T, K extends keyof T> = {
    [P in K]: T[P];
};

// Implement your own Omit
type MyOmit<T, K extends keyof T> = MyPick<T, Exclude<keyof T, K>>;

// Implement DeepPartial
type DeepPartial<T> = {
    [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

// Implement DeepReadonly
type DeepReadonly<T> = {
    readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P];
};

// ===== BÀI 36-40: Real-world patterns =====

// API Response type
type ApiResponse<T> = 
    | { status: "success"; data: T }
    | { status: "error"; error: string };

// Result type (like Rust)
type Result<T, E = Error> = 
    | { ok: true; value: T }
    | { ok: false; error: E };

function divide(a: number, b: number): Result<number, string> {
    if (b === 0) {
        return { ok: false, error: "Division by zero" };
    }
    return { ok: true, value: a / b };
}

// Event emitter types
type EventMap = {
    click: { x: number; y: number };
    change: { value: string };
    submit: { data: Record<string, unknown> };
};

type EventHandler<T> = (event: T) => void;

class TypedEventEmitter<T extends Record<string, unknown>> {
    private handlers: { [K in keyof T]?: EventHandler<T[K]>[] } = {};
    
    on<K extends keyof T>(event: K, handler: EventHandler<T[K]>): void {
        if (!this.handlers[event]) {
            this.handlers[event] = [];
        }
        this.handlers[event]!.push(handler);
    }
    
    emit<K extends keyof T>(event: K, data: T[K]): void {
        this.handlers[event]?.forEach(handler => handler(data));
    }
}

// ===== TEST =====
console.log("=== More Advanced TypeScript ===");

const circle: Shape = { kind: "circle", radius: 5 };
console.log("Circle area:", getArea(circle));

const result = divide(10, 2);
if (result.ok) {
    console.log("Division result:", result.value);
}
