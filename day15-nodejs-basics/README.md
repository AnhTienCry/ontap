# Ngày 15 - NodeJS cơ bản (10/12/2025)

## 🎯 Mục tiêu:
- NodeJS environment
- Modules, File system
- Debug Node errors

## 📚 Lý thuyết

### File System
```javascript
const fs = require('fs');

// Read file
fs.readFile('file.txt', 'utf8', (err, data) => {
    if (err) throw err;
    console.log(data);
});

// Write file
fs.writeFile('file.txt', 'Hello World', (err) => {
    if (err) throw err;
    console.log('File saved!');
});

// Async/await version
const fsPromises = require('fs').promises;

async function readFile() {
    const data = await fsPromises.readFile('file.txt', 'utf8');
    return data;
}
```

## 📝 Bài tập: Xem thư mục exercises/
## 🛠️ Mini Project: Merge JSON files
