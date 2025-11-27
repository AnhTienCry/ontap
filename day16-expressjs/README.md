# Ngày 16 - ExpressJS cơ bản (11/12/2025)

## 🎯 Mục tiêu:
- Express routing, middleware
- Request/Response
- Error handling

## 📚 Lý thuyết

### Express Setup
```javascript
const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/users/:id', (req, res) => {
    const { id } = req.params;
    res.json({ id, name: 'User ' + id });
});

app.post('/users', (req, res) => {
    const user = req.body;
    res.status(201).json(user);
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
```

## 📝 Bài tập: Xem thư mục exercises/
## 🛠️ Mini Project: REST API Todo
