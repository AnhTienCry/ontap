/**
 * DAY 15 - NODEJS CƠ BẢN
 * BÀI 16-40: Streams, Events, HTTP, Debug
 */

const fs = require('fs');
const path = require('path');
const http = require('http');
const https = require('https');
const EventEmitter = require('events');

// ===== BÀI 16: Streams - Read Stream =====
const readStream = fs.createReadStream('large-file.txt', {
    encoding: 'utf8',
    highWaterMark: 64 * 1024 // 64KB chunks
});

readStream.on('data', (chunk) => {
    console.log('Received chunk:', chunk.length, 'bytes');
});

readStream.on('end', () => {
    console.log('Finished reading file');
});

readStream.on('error', (err) => {
    console.error('Error:', err);
});

// ===== BÀI 17: Streams - Write Stream =====
const writeStream = fs.createWriteStream('output.txt');

writeStream.write('First line\n');
writeStream.write('Second line\n');
writeStream.end('Last line\n');

writeStream.on('finish', () => {
    console.log('Finished writing');
});

// ===== BÀI 18: Pipe Streams =====
const source = fs.createReadStream('source.txt');
const destination = fs.createWriteStream('destination.txt');

source.pipe(destination);

source.on('end', () => {
    console.log('Copy completed');
});

// ===== BÀI 19: Events - EventEmitter =====
class MyEmitter extends EventEmitter {}

const myEmitter = new MyEmitter();

// Listen for event
myEmitter.on('userLoggedIn', (user) => {
    console.log(`${user.name} logged in at ${new Date().toISOString()}`);
});

myEmitter.on('userLoggedIn', (user) => {
    // Send notification
    console.log(`Sending welcome email to ${user.email}`);
});

// Emit event
myEmitter.emit('userLoggedIn', { name: 'John', email: 'john@example.com' });

// Once - listener runs only once
myEmitter.once('firstVisit', () => {
    console.log('Welcome! This message shows only once.');
});

// ===== BÀI 20: Custom Event Class =====
class TaskManager extends EventEmitter {
    constructor() {
        super();
        this.tasks = [];
    }

    addTask(task) {
        this.tasks.push(task);
        this.emit('taskAdded', task);
    }

    completeTask(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            task.completed = true;
            this.emit('taskCompleted', task);
        }
    }

    removeTask(taskId) {
        const index = this.tasks.findIndex(t => t.id === taskId);
        if (index > -1) {
            const [removed] = this.tasks.splice(index, 1);
            this.emit('taskRemoved', removed);
        }
    }
}

const taskManager = new TaskManager();

taskManager.on('taskAdded', (task) => {
    console.log('New task added:', task.title);
});

taskManager.on('taskCompleted', (task) => {
    console.log('Task completed:', task.title);
});

taskManager.addTask({ id: 1, title: 'Learn Node.js', completed: false });

// ===== BÀI 21: HTTP Server Basic =====
const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello, World!');
});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000/');
});

// ===== BÀI 22: HTTP Server with Routing =====
const server2 = http.createServer((req, res) => {
    const { method, url } = req;

    if (method === 'GET' && url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end('<h1>Home Page</h1>');
    } else if (method === 'GET' && url === '/about') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end('<h1>About Page</h1>');
    } else if (method === 'GET' && url === '/api/users') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify([{ id: 1, name: 'John' }]));
    } else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 - Not Found</h1>');
    }
});

// ===== BÀI 23: HTTP Request (Client) =====
function httpGet(url) {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            let data = '';
            
            res.on('data', (chunk) => {
                data += chunk;
            });
            
            res.on('end', () => {
                resolve(JSON.parse(data));
            });
        }).on('error', (err) => {
            reject(err);
        });
    });
}

// Usage
// httpGet('https://jsonplaceholder.typicode.com/posts/1')
//     .then(data => console.log(data))
//     .catch(err => console.error(err));

// ===== BÀI 24: Buffer =====
// Create buffer
const buf1 = Buffer.alloc(10); // 10 bytes, filled with zeros
const buf2 = Buffer.from('Hello');
const buf3 = Buffer.from([72, 101, 108, 108, 111]);

console.log('buf2:', buf2.toString()); // Hello
console.log('buf3:', buf3.toString()); // Hello
console.log('buf2 length:', buf2.length); // 5

// Compare buffers
console.log('Equal:', buf2.equals(buf3)); // true

// ===== BÀI 25: Timers =====
// setTimeout
setTimeout(() => {
    console.log('Delayed by 2 seconds');
}, 2000);

// setInterval
let count = 0;
const interval = setInterval(() => {
    count++;
    console.log('Tick:', count);
    if (count >= 5) {
        clearInterval(interval);
    }
}, 1000);

// setImmediate - runs after I/O events
setImmediate(() => {
    console.log('Immediate');
});

// process.nextTick - runs before anything else
process.nextTick(() => {
    console.log('Next tick');
});

// ===== BÀI 26-30: File Operations Advanced =====

// BÀI 26: Watch file changes
fs.watch('config.json', (eventType, filename) => {
    console.log(`File ${filename} changed: ${eventType}`);
});

// BÀI 27: Recursive directory read
async function readDirRecursive(dir) {
    const files = await fs.promises.readdir(dir, { withFileTypes: true });
    const result = [];

    for (const file of files) {
        const fullPath = path.join(dir, file.name);
        if (file.isDirectory()) {
            result.push(...await readDirRecursive(fullPath));
        } else {
            result.push(fullPath);
        }
    }

    return result;
}

// BÀI 28: Read multiple files
async function readMultipleFiles(filePaths) {
    const promises = filePaths.map(filePath => 
        fs.promises.readFile(filePath, 'utf8')
    );
    return Promise.all(promises);
}

// BÀI 29: Merge JSON files
async function mergeJsonFiles(dir) {
    const files = await fs.promises.readdir(dir);
    const jsonFiles = files.filter(f => f.endsWith('.json'));
    
    const merged = {};
    
    for (const file of jsonFiles) {
        const content = await fs.promises.readFile(path.join(dir, file), 'utf8');
        const data = JSON.parse(content);
        Object.assign(merged, data);
    }
    
    return merged;
}

// BÀI 30: Log file with rotation
class Logger {
    constructor(logFile, maxSize = 1024 * 1024) { // 1MB default
        this.logFile = logFile;
        this.maxSize = maxSize;
    }

    async log(message) {
        const timestamp = new Date().toISOString();
        const logEntry = `[${timestamp}] ${message}\n`;
        
        // Check file size and rotate if needed
        try {
            const stats = await fs.promises.stat(this.logFile);
            if (stats.size >= this.maxSize) {
                await this.rotate();
            }
        } catch (err) {
            // File doesn't exist, will be created
        }
        
        await fs.promises.appendFile(this.logFile, logEntry);
    }

    async rotate() {
        const timestamp = Date.now();
        const archiveName = `${this.logFile}.${timestamp}`;
        await fs.promises.rename(this.logFile, archiveName);
    }
}

// ===== BÀI 31-40: Debug Exercises =====

// BÀI 31: Debug - File not found
async function buggyReadFile() {
    // BUG: Không xử lý lỗi
    const data = fs.readFileSync('nonexistent.txt', 'utf8');
    return data;
}

// FIX:
async function fixedReadFile() {
    try {
        const data = await fs.promises.readFile('nonexistent.txt', 'utf8');
        return data;
    } catch (err) {
        if (err.code === 'ENOENT') {
            console.error('File not found');
            return null;
        }
        throw err;
    }
}

// BÀI 32: Debug - Callback hell
function buggyNestedCallbacks() {
    fs.readFile('file1.txt', 'utf8', (err, data1) => {
        if (err) throw err;
        fs.readFile('file2.txt', 'utf8', (err, data2) => {
            if (err) throw err;
            fs.writeFile('output.txt', data1 + data2, (err) => {
                if (err) throw err;
                console.log('Done');
            });
        });
    });
}

// FIX: Use async/await
async function fixedWithAsync() {
    try {
        const data1 = await fs.promises.readFile('file1.txt', 'utf8');
        const data2 = await fs.promises.readFile('file2.txt', 'utf8');
        await fs.promises.writeFile('output.txt', data1 + data2);
        console.log('Done');
    } catch (err) {
        console.error('Error:', err);
    }
}

// BÀI 33: Debug - Path issues
function buggyPath() {
    // BUG: Hardcoded path separator, won't work on Windows
    const filePath = 'data/users/file.txt';
    return filePath;
}

// FIX:
function fixedPath() {
    return path.join('data', 'users', 'file.txt');
}

// BÀI 34-40: More exercises
// BÀI 34: Debug async/await errors
// BÀI 35: Debug event listener memory leaks
// BÀI 36: Debug stream backpressure
// BÀI 37: Mini project - File organizer
// BÀI 38: Mini project - Log analyzer
// BÀI 39: Mini project - JSON merger
// BÀI 40: Complete file management utility

module.exports = {
    readDirRecursive,
    readMultipleFiles,
    mergeJsonFiles,
    Logger,
    TaskManager
};
