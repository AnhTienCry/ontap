/**
 * BÀI 21-40: More TypeScript exercises
 */

// ===== BÀI 21: Nullable types =====
function getFirstElement<T>(arr: T[]): T | null {
    // TODO: Trả về phần tử đầu hoặc null nếu rỗng
    return null;
}

// ===== BÀI 22: Partial type =====
interface Todo {
    title: string;
    description: string;
    completed: boolean;
}

function updateTodo(todo: Todo, updates: Partial<Todo>): Todo {
    // TODO: Merge updates vào todo
    return { ...todo, ...updates };
}

// ===== BÀI 23: Required type =====
interface PartialUser {
    name?: string;
    email?: string;
}

// TODO: Tạo type FullUser = Required<PartialUser>
type FullUser = Required<PartialUser>;

// ===== BÀI 24: Pick type =====
interface Article {
    id: number;
    title: string;
    content: string;
    author: string;
    createdAt: Date;
}

// TODO: Tạo type ArticlePreview chỉ có id, title
type ArticlePreview = Pick<Article, 'id' | 'title'>;

// ===== BÀI 25: Omit type =====
// TODO: Tạo type ArticleWithoutContent = Omit<Article, 'content'>
type ArticleWithoutContent = Omit<Article, 'content'>;

// ===== BÀI 26: Record type =====
// TODO: Tạo type với key là string, value là number
type StringNumberMap = Record<string, number>;

// ===== BÀI 27: Exclude type =====
type AllColors = "red" | "green" | "blue" | "yellow";
type PrimaryColors = Exclude<AllColors, "yellow">;

// ===== BÀI 28: Extract type =====
type Numbers = Extract<string | number | boolean, number>;

// ===== BÀI 29: NonNullable type =====
type MaybeString = string | null | undefined;
type DefinitelyString = NonNullable<MaybeString>;

// ===== BÀI 30: ReturnType =====
function createUser(name: string, age: number) {
    return { name, age, createdAt: new Date() };
}

type CreatedUser = ReturnType<typeof createUser>;

// ===== BÀI 31-35: Class with TypeScript =====
class Animal {
    constructor(public name: string, protected age: number) {}
    
    speak(): string {
        return `${this.name} makes a sound`;
    }
}

class Dog extends Animal {
    constructor(name: string, age: number, public breed: string) {
        super(name, age);
    }
    
    speak(): string {
        return `${this.name} barks!`;
    }
}

// ===== BÀI 36-40: Interface vs Type =====
// Interface - có thể extend và merge
interface Shape {
    color: string;
}

interface Circle extends Shape {
    radius: number;
}

// Declaration merging (chỉ interface)
interface Shape {
    borderWidth: number;
}

// Type - không thể merge
type Rectangle = Shape & {
    width: number;
    height: number;
};

// ===== TEST =====
console.log("=== More TypeScript ===");
const dog = new Dog("Buddy", 3, "Golden Retriever");
console.log(dog.speak());
