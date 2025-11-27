# Ngày 17 - Express + MongoDB CRUD (12/12/2025)

## 🎯 Mục tiêu:
- Mongoose schema & model
- CRUD operations
- Debug MongoDB errors

## 📚 Lý thuyết

### Mongoose Setup
```javascript
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/mydb');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    age: Number
});

const User = mongoose.model('User', userSchema);

// CRUD
const user = await User.create({ name: 'John', email: 'john@test.com' });
const users = await User.find();
const updated = await User.findByIdAndUpdate(id, { name: 'Jane' }, { new: true });
await User.findByIdAndDelete(id);
```

## 📝 Bài tập: Xem thư mục exercises/
## 🛠️ Mini Project: Todo API + MongoDB
