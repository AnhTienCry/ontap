/**
 * DAY 15 - NODEJS CƠ BẢN
 * BÀI 1-15: Node.js Environment, Modules, File System
 */

// ===== BÀI 1: Console Methods =====
console.log('Normal log message');
console.info('Info message');
console.warn('Warning message');
console.error('Error message');
console.table([{ name: 'John', age: 30 }, { name: 'Jane', age: 25 }]);
console.time('timer');
// ... some code
console.timeEnd('timer');

// ===== BÀI 2: Process Object =====
console.log('Node version:', process.version);
console.log('Current directory:', process.cwd());
console.log('Platform:', process.platform);
console.log('Memory usage:', process.memoryUsage());
console.log('Arguments:', process.argv);

// Environment variables
console.log('PATH:', process.env.PATH);

// Exit codes
// process.exit(0); // Success
// process.exit(1); // Error

// ===== BÀI 3: Modules - CommonJS =====
// math.js
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

module.exports = { add, subtract };

// main.js
// const { add, subtract } = require('./math');
// console.log(add(5, 3)); // 8

// ===== BÀI 4: Modules - ES Modules =====
// math.mjs
export function multiply(a, b) {
    return a * b;
}

export function divide(a, b) {
    if (b === 0) throw new Error('Cannot divide by zero');
    return a / b;
}

export default { multiply, divide };

// main.mjs
// import { multiply, divide } from './math.mjs';
// import math from './math.mjs';

// ===== BÀI 5: File System - Read File =====
const fs = require('fs');
const path = require('path');

// Async callback
fs.readFile('example.txt', 'utf8', (err, data) => {
    if (err) {
        console.error('Error reading file:', err);
        return;
    }
    console.log('File content:', data);
});

// Sync (blocking)
try {
    const data = fs.readFileSync('example.txt', 'utf8');
    console.log('File content:', data);
} catch (err) {
    console.error('Error:', err);
}

// Promise-based
const fsPromises = require('fs').promises;

async function readFileAsync() {
    try {
        const data = await fsPromises.readFile('example.txt', 'utf8');
        console.log('File content:', data);
    } catch (err) {
        console.error('Error:', err);
    }
}

// ===== BÀI 6: File System - Write File =====
// Write new file (overwrite if exists)
fs.writeFile('output.txt', 'Hello, Node.js!', 'utf8', (err) => {
    if (err) {
        console.error('Error writing file:', err);
        return;
    }
    console.log('File written successfully');
});

// Async/await version
async function writeFileAsync() {
    try {
        await fsPromises.writeFile('output.txt', 'Hello, Node.js!', 'utf8');
        console.log('File written successfully');
    } catch (err) {
        console.error('Error:', err);
    }
}

// ===== BÀI 7: File System - Append File =====
fs.appendFile('log.txt', 'New log entry\n', 'utf8', (err) => {
    if (err) {
        console.error('Error appending:', err);
        return;
    }
    console.log('Content appended');
});

// ===== BÀI 8: File System - Delete File =====
fs.unlink('temp.txt', (err) => {
    if (err) {
        console.error('Error deleting file:', err);
        return;
    }
    console.log('File deleted');
});

// ===== BÀI 9: File System - Directory Operations =====
// Create directory
fs.mkdir('new-folder', { recursive: true }, (err) => {
    if (err) {
        console.error('Error creating directory:', err);
        return;
    }
    console.log('Directory created');
});

// Read directory contents
fs.readdir('.', (err, files) => {
    if (err) {
        console.error('Error reading directory:', err);
        return;
    }
    console.log('Files:', files);
});

// Remove directory
fs.rmdir('empty-folder', (err) => {
    if (err) {
        console.error('Error removing directory:', err);
        return;
    }
    console.log('Directory removed');
});

// ===== BÀI 10: File System - Check File Exists =====
fs.access('example.txt', fs.constants.F_OK, (err) => {
    if (err) {
        console.log('File does not exist');
    } else {
        console.log('File exists');
    }
});

// Better way with stat
fs.stat('example.txt', (err, stats) => {
    if (err) {
        console.log('File does not exist');
        return;
    }
    console.log('Is file:', stats.isFile());
    console.log('Is directory:', stats.isDirectory());
    console.log('Size:', stats.size, 'bytes');
    console.log('Created:', stats.birthtime);
    console.log('Modified:', stats.mtime);
});

// ===== BÀI 11: Path Module =====
const filePath = '/users/john/documents/file.txt';

console.log('dirname:', path.dirname(filePath));     // /users/john/documents
console.log('basename:', path.basename(filePath));   // file.txt
console.log('extname:', path.extname(filePath));     // .txt
console.log('parse:', path.parse(filePath));
// { root: '/', dir: '/users/john/documents', base: 'file.txt', ext: '.txt', name: 'file' }

// Join paths
const fullPath = path.join(__dirname, 'data', 'users.json');
console.log('Joined path:', fullPath);

// Resolve absolute path
const absolutePath = path.resolve('data', 'users.json');
console.log('Absolute path:', absolutePath);

// ===== BÀI 12: Read JSON File =====
async function readJsonFile(filePath) {
    try {
        const data = await fsPromises.readFile(filePath, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        console.error('Error reading JSON:', err);
        throw err;
    }
}

// ===== BÀI 13: Write JSON File =====
async function writeJsonFile(filePath, data) {
    try {
        const jsonString = JSON.stringify(data, null, 2);
        await fsPromises.writeFile(filePath, jsonString, 'utf8');
        console.log('JSON file written successfully');
    } catch (err) {
        console.error('Error writing JSON:', err);
        throw err;
    }
}

// ===== BÀI 14: Copy File =====
fs.copyFile('source.txt', 'destination.txt', (err) => {
    if (err) {
        console.error('Error copying file:', err);
        return;
    }
    console.log('File copied successfully');
});

// ===== BÀI 15: Rename/Move File =====
fs.rename('old-name.txt', 'new-name.txt', (err) => {
    if (err) {
        console.error('Error renaming file:', err);
        return;
    }
    console.log('File renamed successfully');
});

// Move file to different directory
fs.rename('file.txt', 'archive/file.txt', (err) => {
    if (err) {
        console.error('Error moving file:', err);
        return;
    }
    console.log('File moved successfully');
});

module.exports = { readJsonFile, writeJsonFile };
