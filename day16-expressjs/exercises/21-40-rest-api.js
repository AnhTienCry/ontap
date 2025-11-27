/**
 * DAY 16 - EXPRESS.JS CƠ BẢN
 * BÀI 21-40: REST API, CRUD, Debug
 */

const express = require('express');
const app = express();

app.use(express.json());

// In-memory database simulation
let users = [
    { id: 1, name: 'John Doe', email: 'john@example.com', age: 30 },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 25 },
    { id: 3, name: 'Bob Wilson', email: 'bob@example.com', age: 35 }
];

let todos = [
    { id: 1, title: 'Learn Express', completed: false, userId: 1 },
    { id: 2, title: 'Build API', completed: false, userId: 1 },
    { id: 3, title: 'Write tests', completed: true, userId: 2 }
];

// ===== BÀI 21: Complete CRUD - Users =====

// GET all users with filtering, sorting, pagination
app.get('/api/users', (req, res) => {
    let result = [...users];
    
    // Filter by name
    if (req.query.name) {
        result = result.filter(u => 
            u.name.toLowerCase().includes(req.query.name.toLowerCase())
        );
    }
    
    // Filter by age
    if (req.query.minAge) {
        result = result.filter(u => u.age >= parseInt(req.query.minAge));
    }
    
    // Sort
    if (req.query.sort) {
        const [field, order] = req.query.sort.split(':');
        result.sort((a, b) => {
            if (order === 'desc') {
                return b[field] > a[field] ? 1 : -1;
            }
            return a[field] > b[field] ? 1 : -1;
        });
    }
    
    // Pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const start = (page - 1) * limit;
    const paginatedResult = result.slice(start, start + limit);
    
    res.json({
        data: paginatedResult,
        total: result.length,
        page,
        limit,
        totalPages: Math.ceil(result.length / limit)
    });
});

// GET user by ID
app.get('/api/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    
    res.json(user);
});

// POST create user
app.post('/api/users', (req, res) => {
    const { name, email, age } = req.body;
    
    // Validation
    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' });
    }
    
    // Check email exists
    if (users.find(u => u.email === email)) {
        return res.status(409).json({ error: 'Email already exists' });
    }
    
    const newUser = {
        id: Math.max(...users.map(u => u.id)) + 1,
        name,
        email,
        age: age || null
    };
    
    users.push(newUser);
    res.status(201).json(newUser);
});

// PUT update user
app.put('/api/users/:id', (req, res) => {
    const index = users.findIndex(u => u.id === parseInt(req.params.id));
    
    if (index === -1) {
        return res.status(404).json({ error: 'User not found' });
    }
    
    const { name, email, age } = req.body;
    
    users[index] = {
        ...users[index],
        name: name || users[index].name,
        email: email || users[index].email,
        age: age !== undefined ? age : users[index].age
    };
    
    res.json(users[index]);
});

// PATCH partial update
app.patch('/api/users/:id', (req, res) => {
    const index = users.findIndex(u => u.id === parseInt(req.params.id));
    
    if (index === -1) {
        return res.status(404).json({ error: 'User not found' });
    }
    
    users[index] = { ...users[index], ...req.body };
    res.json(users[index]);
});

// DELETE user
app.delete('/api/users/:id', (req, res) => {
    const index = users.findIndex(u => u.id === parseInt(req.params.id));
    
    if (index === -1) {
        return res.status(404).json({ error: 'User not found' });
    }
    
    users.splice(index, 1);
    res.status(204).send();
});

// ===== BÀI 22: Nested Resources - User's Todos =====
app.get('/api/users/:userId/todos', (req, res) => {
    const userId = parseInt(req.params.userId);
    const user = users.find(u => u.id === userId);
    
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    
    const userTodos = todos.filter(t => t.userId === userId);
    res.json(userTodos);
});

app.post('/api/users/:userId/todos', (req, res) => {
    const userId = parseInt(req.params.userId);
    const user = users.find(u => u.id === userId);
    
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    
    const newTodo = {
        id: Math.max(...todos.map(t => t.id)) + 1,
        title: req.body.title,
        completed: false,
        userId
    };
    
    todos.push(newTodo);
    res.status(201).json(newTodo);
});

// ===== BÀI 23: Bulk Operations =====
app.post('/api/users/bulk', (req, res) => {
    const newUsers = req.body.map((user, index) => ({
        id: Math.max(...users.map(u => u.id)) + index + 1,
        ...user
    }));
    
    users.push(...newUsers);
    res.status(201).json(newUsers);
});

app.delete('/api/users/bulk', (req, res) => {
    const idsToDelete = req.body.ids;
    users = users.filter(u => !idsToDelete.includes(u.id));
    res.json({ deleted: idsToDelete.length });
});

// ===== BÀI 24-25: Request/Response Headers =====
app.get('/api/headers-demo', (req, res) => {
    // Read request headers
    const userAgent = req.get('User-Agent');
    const accept = req.get('Accept');
    const customHeader = req.get('X-Custom-Header');
    
    // Set response headers
    res.set('X-Response-Time', Date.now().toString());
    res.set('X-Powered-By', 'Express');
    res.set('Cache-Control', 'no-cache');
    
    res.json({
        requestHeaders: { userAgent, accept, customHeader },
        message: 'Check response headers'
    });
});

// ===== BÀI 26-30: Error Handling =====

// Custom error class
class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.status = statusCode >= 400 && statusCode < 500 ? 'fail' : 'error';
        this.isOperational = true;
    }
}

// Async wrapper
const catchAsync = fn => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

// Example route with custom error
app.get('/api/protected', catchAsync(async (req, res) => {
    if (!req.headers.authorization) {
        throw new AppError('Not authorized', 401);
    }
    res.json({ message: 'Protected data' });
}));

// Global error handler
app.use((err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.status = err.status || 'error';

    if (process.env.NODE_ENV === 'development') {
        res.status(err.statusCode).json({
            status: err.status,
            error: err,
            message: err.message,
            stack: err.stack
        });
    } else {
        // Production: don't leak error details
        if (err.isOperational) {
            res.status(err.statusCode).json({
                status: err.status,
                message: err.message
            });
        } else {
            console.error('ERROR:', err);
            res.status(500).json({
                status: 'error',
                message: 'Something went wrong'
            });
        }
    }
});

// ===== BÀI 31-35: Debug Exercises =====

// BÀI 31: Debug - Route not working
// BUG: Order of routes matters!
app.get('/api/items/all', (req, res) => {
    res.json({ message: 'All items' });
});

app.get('/api/items/:id', (req, res) => {
    // '/api/items/all' sẽ match với route này nếu đặt trước!
    res.json({ id: req.params.id });
});

// BÀI 32: Debug - Body undefined
// BUG: Thiếu middleware express.json()
app.post('/api/buggy', (req, res) => {
    console.log(req.body); // undefined nếu thiếu middleware!
    res.json(req.body);
});

// BÀI 33: Debug - Async error not caught
app.get('/api/async-bug', async (req, res) => {
    // BUG: Error không được catch
    const data = await someAsyncFunction();
    res.json(data);
});

async function someAsyncFunction() {
    throw new Error('Async error');
}

// FIX: Dùng try/catch hoặc catchAsync wrapper

// BÀI 34: Debug - Response already sent
app.get('/api/double-response', (req, res) => {
    res.json({ first: true });
    // BUG: Gửi response 2 lần
    res.json({ second: true }); // Error: Cannot set headers after they are sent
});

// BÀI 35: Debug - Missing next()
const buggyMiddleware = (req, res, next) => {
    console.log('Middleware executed');
    // BUG: Thiếu next() - request sẽ hang
};

// ===== BÀI 36-40: Mini Projects =====

// BÀI 36: Complete REST API for Todo App
const todoRouter = express.Router();

todoRouter.get('/', (req, res) => {
    res.json(todos);
});

todoRouter.get('/:id', (req, res) => {
    const todo = todos.find(t => t.id === parseInt(req.params.id));
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    res.json(todo);
});

todoRouter.post('/', (req, res) => {
    const newTodo = {
        id: todos.length + 1,
        title: req.body.title,
        completed: false,
        userId: req.body.userId
    };
    todos.push(newTodo);
    res.status(201).json(newTodo);
});

todoRouter.put('/:id', (req, res) => {
    const index = todos.findIndex(t => t.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ error: 'Todo not found' });
    
    todos[index] = { ...todos[index], ...req.body };
    res.json(todos[index]);
});

todoRouter.delete('/:id', (req, res) => {
    const index = todos.findIndex(t => t.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ error: 'Todo not found' });
    
    todos.splice(index, 1);
    res.status(204).send();
});

app.use('/api/todos', todoRouter);

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

module.exports = app;
