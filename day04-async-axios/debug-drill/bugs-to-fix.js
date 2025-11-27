/**
 * DEBUG DRILL - Ngày 4: Axios & Async
 */

const axios = require('axios');

// ===== BUG 1: Không await =====
async function fetchData() {
    const response = axios.get('https://jsonplaceholder.typicode.com/posts/1');
    // BUG: Thiếu await
    console.log(response.data); // undefined
}

// ===== BUG 2: Catch không đúng =====
async function fetchWithError() {
    try {
        const response = await axios.get('https://invalid-url.com');
        return response.data;
    }
    // BUG: Không catch
}

// ===== BUG 3: Response structure =====
async function getPostTitle() {
    const data = await axios.get('https://jsonplaceholder.typicode.com/posts/1');
    // BUG: axios trả về response object, không phải data trực tiếp
    return data.title;
}

// ===== BUG 4: Promise không return =====
function fetchPost(id) {
    axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`)
        .then(response => response.data);
    // BUG: Không return Promise
}

// ===== BUG 5: Async in forEach =====
async function fetchAllPosts(ids) {
    const results = [];
    ids.forEach(async (id) => {
        // BUG: forEach không đợi async
        const response = await axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`);
        results.push(response.data);
    });
    return results; // Trả về array rỗng!
}

console.log("Fix các bugs và test lại!");
