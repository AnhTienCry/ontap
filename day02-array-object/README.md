# Ngày 2 - Array & Object Nâng Cao (27/11/2025)

## 🎯 Mục tiêu ngày hôm nay:
- Thành thạo map/filter/reduce/find/some/every/sort
- Object keys/values/destructuring
- Debug array/object errors

## 📚 Lý thuyết (2h)

### 1. Array Methods - Các phương thức mảng quan trọng

#### map() - Biến đổi mỗi phần tử
```javascript
const numbers = [1, 2, 3, 4];
const doubled = numbers.map(n => n * 2);
console.log(doubled); // [2, 4, 6, 8]

// Map với object
const users = [{name: 'An'}, {name: 'Bình'}];
const names = users.map(user => user.name);
console.log(names); // ['An', 'Bình']
```

#### filter() - Lọc phần tử theo điều kiện
```javascript
const numbers = [1, 2, 3, 4, 5, 6];
const evens = numbers.filter(n => n % 2 === 0);
console.log(evens); // [2, 4, 6]

// Filter object array
const products = [
    {name: 'Laptop', price: 1000},
    {name: 'Mouse', price: 20}
];
const expensive = products.filter(p => p.price > 100);
```

#### reduce() - Gộp mảng thành một giá trị
```javascript
const numbers = [1, 2, 3, 4, 5];
const sum = numbers.reduce((acc, current) => acc + current, 0);
console.log(sum); // 15

// Reduce để đếm
const fruits = ['apple', 'banana', 'apple', 'orange'];
const count = fruits.reduce((acc, fruit) => {
    acc[fruit] = (acc[fruit] || 0) + 1;
    return acc;
}, {});
console.log(count); // {apple: 2, banana: 1, orange: 1}
```

#### find() - Tìm phần tử đầu tiên thỏa điều kiện
```javascript
const users = [
    {id: 1, name: 'An'},
    {id: 2, name: 'Bình'},
    {id: 3, name: 'Cường'}
];
const user = users.find(u => u.id === 2);
console.log(user); // {id: 2, name: 'Bình'}
```

#### some() - Kiểm tra CÓ ÍT NHẤT một phần tử thỏa điều kiện
```javascript
const numbers = [1, 2, 3, 4, 5];
const hasEven = numbers.some(n => n % 2 === 0);
console.log(hasEven); // true
```

#### every() - Kiểm tra TẤT CẢ phần tử thỏa điều kiện
```javascript
const numbers = [2, 4, 6, 8];
const allEven = numbers.every(n => n % 2 === 0);
console.log(allEven); // true
```

#### sort() - Sắp xếp mảng
```javascript
// Sắp xếp số
const numbers = [3, 1, 4, 1, 5, 9];
numbers.sort((a, b) => a - b); // Tăng dần
console.log(numbers); // [1, 1, 3, 4, 5, 9]

numbers.sort((a, b) => b - a); // Giảm dần

// Sắp xếp string
const names = ['Cường', 'An', 'Bình'];
names.sort(); // ['An', 'Bình', 'Cường']
```

---

### 2. Object Methods - Các phương thức object

#### Object.keys() - Lấy tất cả keys
```javascript
const user = {name: 'An', age: 25, city: 'HN'};
const keys = Object.keys(user);
console.log(keys); // ['name', 'age', 'city']
```

#### Object.values() - Lấy tất cả values
```javascript
const user = {name: 'An', age: 25, city: 'HN'};
const values = Object.values(user);
console.log(values); // ['An', 25, 'HN']
```

#### Object.entries() - Lấy cặp [key, value]
```javascript
const user = {name: 'An', age: 25};
const entries = Object.entries(user);
console.log(entries); // [['name', 'An'], ['age', 25]]

// Dùng với for...of
for (const [key, value] of Object.entries(user)) {
    console.log(`${key}: ${value}`);
}
```

#### Object.assign() - Gộp objects
```javascript
const obj1 = {a: 1, b: 2};
const obj2 = {c: 3, d: 4};
const merged = Object.assign({}, obj1, obj2);
console.log(merged); // {a: 1, b: 2, c: 3, d: 4}
```

---

### 3. Destructuring - Phân rã

#### Array Destructuring
```javascript
const colors = ['red', 'green', 'blue'];
const [first, second, third] = colors;
console.log(first); // 'red'

// Skip phần tử
const [, , last] = colors;
console.log(last); // 'blue'

// Default value
const [a, b, c, d = 'white'] = colors;
console.log(d); // 'white'
```

#### Object Destructuring
```javascript
const user = {name: 'An', age: 25, city: 'HN'};
const {name, age} = user;
console.log(name, age); // 'An' 25

// Rename
const {name: userName, age: userAge} = user;
console.log(userName); // 'An'

// Default value
const {name, country = 'Vietnam'} = user;
console.log(country); // 'Vietnam'

// Nested destructuring
const company = {
    name: 'ABC',
    address: {
        city: 'HN',
        street: '123 Main'
    }
};
const {address: {city}} = company;
console.log(city); // 'HN'
```

---

### 4. Spread Operator - Toán tử trải

#### Spread với Array
```javascript
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

// Clone array
const clone = [...arr1];

// Merge arrays
const merged = [...arr1, ...arr2]; // [1, 2, 3, 4, 5, 6]

// Thêm phần tử
const newArr = [0, ...arr1, 4]; // [0, 1, 2, 3, 4]
```

#### Spread với Object
```javascript
const obj1 = {a: 1, b: 2};
const obj2 = {c: 3, d: 4};

// Clone object
const clone = {...obj1};

// Merge objects
const merged = {...obj1, ...obj2}; // {a: 1, b: 2, c: 3, d: 4}

// Override property
const updated = {...obj1, b: 10}; // {a: 1, b: 10}
```

---

## 📝 Bài tập (40 bài)

Xem các file trong thư mục `exercises/`

## 🛠️ Mini Project

Mini thư viện JS: pick, omit, groupBy, flatten, deepClone

## 🐛 Debug Drill

Fix 5 lỗi array/object + console.log unexpected result

---

## 🏃 Cách chạy code

```bash
node exercises/01-map-double.js
```
