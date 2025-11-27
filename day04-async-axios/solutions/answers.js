/**
 * ĐÁP ÁN NGÀY 4
 */

const axios = require('axios');
const BASE_URL = 'https://jsonplaceholder.typicode.com';

// ===== BÀI 1-5: CRUD =====
async function getAllPosts() {
    const response = await axios.get(`${BASE_URL}/posts`);
    return response.data;
}

async function getPostsByUser(userId) {
    const response = await axios.get(`${BASE_URL}/posts`, {
        params: { userId }
    });
    return response.data;
}

async function createPost(postData) {
    const response = await axios.post(`${BASE_URL}/posts`, postData);
    return response.data;
}

async function updatePost(id, postData) {
    const response = await axios.put(`${BASE_URL}/posts/${id}`, postData);
    return response.data;
}

async function deletePost(id) {
    const response = await axios.delete(`${BASE_URL}/posts/${id}`);
    return response.data;
}

// ===== BÀI 14: Retry =====
async function fetchWithRetry(url, maxRetries = 3) {
    for (let i = 0; i < maxRetries; i++) {
        try {
            const response = await axios.get(url);
            return response.data;
        } catch (error) {
            if (i === maxRetries - 1) throw error;
            console.log(`Retry ${i + 1}/${maxRetries}`);
            await new Promise(r => setTimeout(r, 1000 * (i + 1)));
        }
    }
}

// ===== BÀI 15-17: Promise methods =====
async function fetchMultiple(urls) {
    const promises = urls.map(url => axios.get(url));
    const responses = await Promise.all(promises);
    return responses.map(r => r.data);
}

async function fetchRace(urls) {
    const promises = urls.map(url => axios.get(url));
    const response = await Promise.race(promises);
    return response.data;
}

async function fetchAllSettled(urls) {
    const promises = urls.map(url => axios.get(url));
    return await Promise.allSettled(promises);
}

// ===== DEBUG FIXES =====

// Fix Bug 1: Thêm await
async function fetchDataFixed() {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1');
    console.log(response.data);
}

// Fix Bug 2: Thêm catch
async function fetchWithErrorFixed() {
    try {
        const response = await axios.get('https://invalid-url.com');
        return response.data;
    } catch (error) {
        console.error("Error:", error.message);
        return null;
    }
}

// Fix Bug 3: Dùng response.data
async function getPostTitleFixed() {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1');
    return response.data.title;
}

// Fix Bug 4: Return Promise
function fetchPostFixed(id) {
    return axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`)
        .then(response => response.data);
}

// Fix Bug 5: Dùng for...of hoặc Promise.all
async function fetchAllPostsFixed(ids) {
    const results = [];
    for (const id of ids) {
        const response = await axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`);
        results.push(response.data);
    }
    return results;
}

// Hoặc dùng Promise.all (nhanh hơn)
async function fetchAllPostsParallel(ids) {
    const promises = ids.map(id => 
        axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`)
    );
    const responses = await Promise.all(promises);
    return responses.map(r => r.data);
}

module.exports = {
    getAllPosts,
    getPostsByUser,
    createPost,
    updatePost,
    deletePost,
    fetchWithRetry,
    fetchMultiple
};
