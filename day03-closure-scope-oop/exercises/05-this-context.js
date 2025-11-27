/**
 * BÀI 5: Debug undefined this
 * Yêu cầu: Fix lỗi this bị undefined
 */

// ===== CODE CÓ LỖI =====
const user = {
    name: "John",
    friends: ["Jane", "Bob", "Alice"],
    
    // BUG: this.name bị undefined trong callback
    printFriends: function() {
        this.friends.forEach(function(friend) {
            console.log(this.name + " is friends with " + friend);
        });
    }
};

// ===== FIX CODE Ở ĐÂY =====
const userFixed = {
    name: "John",
    friends: ["Jane", "Bob", "Alice"],
    
    printFriends: function() {
        // TODO: Fix để this.name hoạt động
        // Gợi ý: dùng arrow function, hoặc bind, hoặc lưu this vào biến
    }
};

// ===== TEST =====
console.log("=== Bài 5: Fix this ===");
console.log("--- Buggy version ---");
user.printFriends();

console.log("--- Fixed version ---");
userFixed.printFriends();
