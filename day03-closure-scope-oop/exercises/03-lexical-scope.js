/**
 * BÀI 3: Lexical Scope Example
 * Yêu cầu: Hiểu và giải thích lexical scope
 */

// ===== PHÂN TÍCH CODE NÀY =====
function outer() {
    const outerVar = "I'm outer";
    
    function inner() {
        const innerVar = "I'm inner";
        console.log(outerVar); // Có truy cập được không?
        console.log(innerVar);
    }
    
    inner();
    // console.log(innerVar); // Có truy cập được không?
}

// ===== TỰ VIẾT VÍ DỤ =====
function createMultiplier(factor) {
    // TODO: Trả về hàm nhân với factor
    // Ví dụ: createMultiplier(2)(5) = 10
}

// ===== TEST =====
console.log("=== Bài 3: Lexical Scope ===");
outer();

const double = createMultiplier(2);
const triple = createMultiplier(3);
console.log("double(5):", double(5)); // 10
console.log("triple(5):", triple(5)); // 15
