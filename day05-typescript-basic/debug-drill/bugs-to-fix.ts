/**
 * DEBUG DRILL - Ngày 5: TypeScript errors
 */

// ===== BUG 1: Type mismatch =====
function addNumbers(a: number, b: number): number {
    return a + b;
}

// FIX: Convert string to number
// const result = addNumbers("5", "10"); // Error!
const result = addNumbers(Number("5"), Number("10")); // OK


// ===== BUG 2: Missing property =====
interface User3 {
    id: number;
    name: string;
    email: string;
}

// FIX: Add all required properties
// const user: User = { id: 1, name: "John" }; // Error! Missing email
const user: User = { id: 1, name: "John", email: "john@test.com" };


// ===== BUG 3: Any type abuse =====
// BAD: Using any
function processData(data: any) {
    return data.value.trim(); // Có thể runtime error
}

// FIX: Proper typing
interface DataWithValue {
    value: string;
}

function processDataFixed(data: DataWithValue) {
    return data.value.trim(); // Type safe
}


// ===== BUG 4: Optional undefined access =====
interface Config {
    api?: {
        url: string;
    };
}

function getApiUrl(config: Config): string {
    // FIX: Use optional chaining and nullish coalescing
    // return config.api.url; // Error if api is undefined
    return config.api?.url ?? "default-url";
}


// ===== BUG 5: Readonly assignment =====
interface Settings {
    readonly appName: string;
    theme: string;
}

const settings: Settings = {
    appName: "MyApp",
    theme: "dark"
};

// FIX: Cannot reassign readonly
// settings.appName = "NewApp"; // Error!
settings.theme = "light"; // OK - not readonly


console.log("All bugs fixed!");
