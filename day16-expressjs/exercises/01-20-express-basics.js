/**
 * DAY 16 - EXPRESS.JS CƠ BẢN
 * BÀI 1-20: Express Server, Routing, Middleware
 */

const express = require('express');
const app = express();

// ===== BÀI 1: Basic Server =====
app.get('/', (req, res) => {
    res.send('Hello World!');
});

// ===== BÀI 2: Different HTTP Methods =====
app.get('/api/users', (req, res) => {
    res.json([{ id: 1, name: 'John' }, { id: 2, name: 'Jane' }]);
});

app.post('/api/users', (req, res) => {
    // Create user
    res.status(201).json({ id: 3, name: req.body.name });
});

app.put('/api/users/:id', (req, res) => {
    // Update user
    res.json({ id: req.params.id, name: req.body.name });
});

app.delete('/api/users/:id', (req, res) => {
    // Delete user
    res.status(204).send();
});

// ===== BÀI 3: Route Parameters =====
app.get('/users/:userId', (req, res) => {
    const { userId } = req.params;
    res.json({ message: `User ID: ${userId}` });
});

app.get('/users/:userId/posts/:postId', (req, res) => {
    const { userId, postId } = req.params;
    res.json({ userId, postId });
});

// ===== BÀI 4: Query Parameters =====
app.get('/search', (req, res) => {
    const { q, page = 1, limit = 10 } = req.query;
    res.json({
        query: q,
        page: parseInt(page),
        limit: parseInt(limit)
    });
});

// ===== BÀI 5: Request Body =====
app.use(express.json()); // Middleware để parse JSON body

app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    
    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password required' });
    }
    
    // Validate credentials...
    res.json({ message: 'Login successful', token: 'jwt-token-here' });
});

// ===== BÀI 6: Response Methods =====
app.get('/response-types', (req, res) => {
    const { type } = req.query;

    switch (type) {
        case 'json':
            res.json({ message: 'JSON response' });
            break;
        case 'html':
            res.send('<h1>HTML Response</h1>');
            break;
        case 'text':
            res.type('text/plain').send('Plain text response');
            break;
        case 'redirect':
            res.redirect('/');
            break;
        case 'status':
            res.status(201).json({ message: 'Created' });
            break;
        case 'download':
            res.download('./file.pdf');
            break;
        default:
            res.json({ message: 'Default JSON' });
    }
});

// ===== BÀI 7: Built-in Middleware =====
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies
app.use(express.static('public')); // Serve static files

// ===== BÀI 8: Custom Middleware - Logging =====
const loggerMiddleware = (req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.url}`);
    next();
};

app.use(loggerMiddleware);

// ===== BÀI 9: Custom Middleware - Auth Check =====
const authMiddleware = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
        return res.status(401).json({ error: 'No token provided' });
    }
    
    // Verify token...
    req.user = { id: 1, name: 'John' }; // Attach user to request
    next();
};

// Apply to specific routes
app.get('/api/profile', authMiddleware, (req, res) => {
    res.json(req.user);
});

// ===== BÀI 10: Error Handling Middleware =====
const errorHandler = (err, req, res, next) => {
    console.error('Error:', err.message);
    
    res.status(err.status || 500).json({
        error: {
            message: err.message,
            status: err.status || 500
        }
    });
};

// Must be last middleware
app.use(errorHandler);

// ===== BÀI 11: 404 Handler =====
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// ===== BÀI 12: Router - Modular Routes =====
const userRouter = express.Router();

userRouter.get('/', (req, res) => {
    res.json([{ id: 1, name: 'John' }]);
});

userRouter.get('/:id', (req, res) => {
    res.json({ id: req.params.id, name: 'John' });
});

userRouter.post('/', (req, res) => {
    res.status(201).json({ id: 3, ...req.body });
});

userRouter.put('/:id', (req, res) => {
    res.json({ id: req.params.id, ...req.body });
});

userRouter.delete('/:id', (req, res) => {
    res.status(204).send();
});

app.use('/api/users', userRouter);

// ===== BÀI 13: Async Handler Wrapper =====
const asyncHandler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

app.get('/api/async-data', asyncHandler(async (req, res) => {
    // Simulated async operation
    const data = await fetchDataFromDB();
    res.json(data);
}));

async function fetchDataFromDB() {
    return new Promise(resolve => {
        setTimeout(() => resolve({ message: 'Data from DB' }), 100);
    });
}

// ===== BÀI 14: Validation Middleware =====
const validateUser = (req, res, next) => {
    const { name, email } = req.body;
    const errors = [];

    if (!name || name.length < 2) {
        errors.push('Name must be at least 2 characters');
    }

    if (!email || !email.includes('@')) {
        errors.push('Valid email is required');
    }

    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    next();
};

app.post('/api/register', validateUser, (req, res) => {
    res.status(201).json({ message: 'User registered', user: req.body });
});

// ===== BÀI 15: Rate Limiting Middleware =====
const requestCounts = new Map();

const rateLimiter = (maxRequests = 100, windowMs = 60000) => {
    return (req, res, next) => {
        const ip = req.ip;
        const now = Date.now();
        
        if (!requestCounts.has(ip)) {
            requestCounts.set(ip, { count: 1, startTime: now });
            return next();
        }

        const data = requestCounts.get(ip);
        
        if (now - data.startTime > windowMs) {
            requestCounts.set(ip, { count: 1, startTime: now });
            return next();
        }

        if (data.count >= maxRequests) {
            return res.status(429).json({ error: 'Too many requests' });
        }

        data.count++;
        next();
    };
};

app.use('/api', rateLimiter(100, 60000));

// ===== BÀI 16-20: CORS, Helmet, Compression =====

// CORS
const cors = require('cors');
app.use(cors({
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Security headers (helmet)
const helmet = require('helmet');
app.use(helmet());

// Compression
const compression = require('compression');
app.use(compression());

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

module.exports = app;
