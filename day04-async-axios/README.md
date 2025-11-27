# Ngày 4 - Async JS + Axios cơ bản (29/11/2025)

## 🎯 Mục tiêu ngày hôm nay:
- Hiểu async/await, promise chaining
- Sử dụng Axios GET/POST/PUT/DELETE
- Debug network & response errors

## 📚 Lý thuyết (2h)

### 1. Promise

```javascript
// Promise là một đối tượng đại diện cho giá trị sẽ có trong tương lai
const myPromise = new Promise((resolve, reject) => {
    // Async operation
    setTimeout(() => {
        const success = true;
        if (success) {
            resolve("Data loaded!");
        } else {
            reject("Error occurred!");
        }
    }, 1000);
});

// Sử dụng Promise
myPromise
    .then(result => console.log(result))
    .catch(error => console.error(error))
    .finally(() => console.log("Done!"));
```

### 2. Promise Chaining

```javascript
fetch('https://api.example.com/users')
    .then(response => response.json())
    .then(users => {
        console.log(users);
        return fetch(`https://api.example.com/users/${users[0].id}/posts`);
    })
    .then(response => response.json())
    .then(posts => console.log(posts))
    .catch(error => console.error("Error:", error));
```

### 3. Async/Await

```javascript
// async function luôn trả về Promise
async function fetchData() {
    try {
        const response = await fetch('https://api.example.com/data');
        const data = await response.json();
        console.log(data);
        return data;
    } catch (error) {
        console.error("Error:", error);
        throw error;
    }
}

// Gọi async function
fetchData().then(data => console.log("Received:", data));
```

### 4. Axios cơ bản

```javascript
const axios = require('axios');

// GET request
const getUsers = async () => {
    const response = await axios.get('https://jsonplaceholder.typicode.com/users');
    return response.data;
};

// POST request
const createUser = async (userData) => {
    const response = await axios.post('https://jsonplaceholder.typicode.com/users', userData);
    return response.data;
};

// PUT request
const updateUser = async (id, userData) => {
    const response = await axios.put(`https://jsonplaceholder.typicode.com/users/${id}`, userData);
    return response.data;
};

// DELETE request
const deleteUser = async (id) => {
    const response = await axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`);
    return response.data;
};
```

### 5. Axios Config

```javascript
// Config object
const config = {
    headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer token123'
    },
    params: {
        page: 1,
        limit: 10
    },
    timeout: 5000
};

axios.get('/api/users', config);

// Axios instance
const api = axios.create({
    baseURL: 'https://api.example.com',
    timeout: 10000,
    headers: { 'X-Custom-Header': 'value' }
});

api.get('/users'); // https://api.example.com/users
```

### 6. Axios Interceptors

```javascript
// Request interceptor
axios.interceptors.request.use(
    config => {
        console.log('Request:', config.url);
        // Thêm token vào header
        config.headers.Authorization = `Bearer ${getToken()}`;
        return config;
    },
    error => Promise.reject(error)
);

// Response interceptor
axios.interceptors.response.use(
    response => {
        console.log('Response:', response.status);
        return response;
    },
    error => {
        if (error.response?.status === 401) {
            // Redirect to login
        }
        return Promise.reject(error);
    }
);
```

---

## 📝 Bài tập (40 bài)

Xem các file trong thư mục `exercises/`

## 🛠️ Mini Project

Live Search App - xem `mini-project/`

## 🐛 Debug Drill

Xem `debug-drill/`

---

## 🏃 Cài đặt

```bash
npm init -y
npm install axios
node exercises/01-axios-get.js
```
