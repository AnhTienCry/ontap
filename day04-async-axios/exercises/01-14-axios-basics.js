/**
 * BÀI 1-14: Axios cơ bản
 * Cài đặt: npm install axios
 */

const axios = require('axios');

const BASE_URL = 'https://jsonplaceholder.typicode.com';

// ===== BÀI 1: GET all posts =====
async function getAllPosts() {
    // TODO: Lấy tất cả posts từ /posts
}

// ===== BÀI 2: GET với params =====
async function getPostsByUser(userId) {
    // TODO: Lấy posts của user cụ thể (dùng params: userId)
}

// ===== BÀI 3: POST tạo post mới =====
async function createPost(postData) {
    // TODO: Tạo post mới với title, body, userId
}

// ===== BÀI 4: PUT update post =====
async function updatePost(id, postData) {
    // TODO: Update post theo id
}

// ===== BÀI 5: DELETE post =====
async function deletePost(id) {
    // TODO: Xóa post theo id
}

// ===== BÀI 6: Async/await fetch users =====
async function fetchUsers() {
    // TODO: Lấy danh sách users
}

// ===== BÀI 7: Try/catch error handling =====
async function fetchWithErrorHandling(url) {
    // TODO: Fetch với try/catch, trả về null nếu lỗi
}

// ===== BÀI 8: Timeout test =====
async function fetchWithTimeout() {
    // TODO: Fetch với timeout 1000ms
}

// ===== BÀI 9: Request interceptor =====
function setupRequestInterceptor() {
    axios.interceptors.request.use(config => {
        // TODO: Log URL trước khi request
        return config;
    });
}

// ===== BÀI 10: Response interceptor =====
function setupResponseInterceptor() {
    axios.interceptors.response.use(response => {
        // TODO: Log response status
        return response;
    });
}

// ===== BÀI 11: Debug lỗi 404 =====
async function handleNotFound() {
    try {
        await axios.get(`${BASE_URL}/posts/999999`);
    } catch (error) {
        // TODO: Kiểm tra và xử lý lỗi 404
    }
}

// ===== BÀI 12: Debug lỗi 500 =====
async function handleServerError() {
    // TODO: Simulate và handle 500 error
}

// ===== BÀI 13: Parse JSON response =====
async function parseResponse() {
    // TODO: Lấy data từ response.data
}

// ===== BÀI 14: Retry request khi fail =====
async function fetchWithRetry(url, maxRetries = 3) {
    // TODO: Retry request nếu fail, tối đa maxRetries lần
}

// ===== TEST =====
async function runTests() {
    console.log("=== Bài 1: GET all posts ===");
    const posts = await getAllPosts();
    console.log("Total posts:", posts?.length);
    
    console.log("\n=== Bài 2: GET by userId ===");
    const userPosts = await getPostsByUser(1);
    console.log("User 1 posts:", userPosts?.length);
    
    console.log("\n=== Bài 3: POST create ===");
    const newPost = await createPost({
        title: "Test Post",
        body: "This is a test",
        userId: 1
    });
    console.log("Created:", newPost);
    
    console.log("\n=== Bài 4: PUT update ===");
    const updated = await updatePost(1, { title: "Updated Title" });
    console.log("Updated:", updated);
    
    console.log("\n=== Bài 5: DELETE ===");
    const deleted = await deletePost(1);
    console.log("Deleted:", deleted);
}

runTests().catch(console.error);
