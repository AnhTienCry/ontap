/**
 * BÀI 15: Destructuring array/object
 * Yêu cầu: Sử dụng destructuring để lấy giá trị
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function getFirstTwo(arr) {
    // TODO: Dùng destructuring lấy 2 phần tử đầu
    // Trả về object {first, second}
    const [first, second] = arr;
    return {first, second};
}

function getUserInfo(user) {
    // TODO: Dùng destructuring lấy name và age từ object user
    // Trả về string "Name: ..., Age: ..."
    const {name, age, city} = user;
    return `Name: ${name}, Age: ${age}, city ${city}` ;
    //${name} chèn giá trị biến name vào chuỗi
}

// ===== TEST =====
console.log("=== Bài 15: Destructuring ===");
console.log("getFirstTwo([1,2,3,4]) =", getFirstTwo([1,2,3,4])); 
// Kỳ vọng: {first: 1, second: 2}

const user = {name: 'An', age: 25, city: 'HN'};
console.log("getUserInfo(user) =", getUserInfo(user)); 
// Kỳ vọng: "Name: An, Age: 25"
