# Ngày 19 - Auth JWT + bcrypt (14/12/2025)

## 🎯 Mục tiêu:
- Hash password với bcrypt
- JWT sign & verify
- Protected routes

## 📚 Lý thuyết

### bcrypt
```javascript
const bcrypt = require('bcrypt');

const hash = await bcrypt.hash(password, 10);
const isMatch = await bcrypt.compare(password, hash);
```

### JWT
```javascript
const jwt = require('jsonwebtoken');

const token = jwt.sign({ userId: user._id }, 'secret', { expiresIn: '1h' });
const decoded = jwt.verify(token, 'secret');
```

## 📝 Bài tập: Xem thư mục exercises/
## 🛠️ Mini Project: Auth API
