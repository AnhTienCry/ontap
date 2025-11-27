/**
 * ĐÁP ÁN BÀI TẬP NGÀY 2
 * 
 * ⚠️ CHÚ Ý: Hãy tự làm bài trước khi xem đáp án!
 */

// ===== BÀI 1-10: Array methods cơ bản =====

// 1. Map double
const doubleArray = arr => arr.map(n => n * 2);

// 2. Filter even
const filterEven = arr => arr.filter(n => n % 2 === 0);

// 3. Reduce sum
const sumArray = arr => arr.reduce((acc, n) => acc + n, 0);

// 4. Find > 5
const findFirstGreaterThan5 = arr => arr.find(n => n > 5);

// 5. Some negative
const hasNegative = arr => arr.some(n => n < 0);

// 6. Every positive
const allPositive = arr => arr.every(n => n > 0);

// 7. Sort
const sortAsc = arr => [...arr].sort((a, b) => a - b);
const sortDesc = arr => [...arr].sort((a, b) => b - a);

// 8. Join
const joinArray = (arr, sep = ', ') => arr.join(sep);

// 9. Split
const splitString = (str, sep = ' ') => str.split(sep);

// 10. Clone array
const cloneArray = arr => [...arr];


// ===== BÀI 11-20: Object methods =====

// 11. Merge arrays
const mergeArrays = (arr1, arr2) => [...arr1, ...arr2];

// 12. Object.keys
const getKeys = obj => Object.keys(obj);

// 13. Object.values
const getValues = obj => Object.values(obj);

// 14. Object.entries
const getEntries = obj => Object.entries(obj);

// 15. Destructuring
function getFirstTwo(arr) {
    const [first, second] = arr;
    return { first, second };
}

function getUserInfo(user) {
    const { name, age } = user;
    return `Name: ${name}, Age: ${age}`;
}

// 16. Spread object
const mergeObjects = (obj1, obj2) => ({ ...obj1, ...obj2 });

// 17. Delete key
function deleteKey(obj, key) {
    const newObj = { ...obj };
    delete newObj[key];
    return newObj;
}

// 18. Add key
const addKey = (obj, key, value) => ({ ...obj, [key]: value });

// 19. Pluck
const pluck = (arr, key) => arr.map(item => item[key]);

// 20. Filter objects
const filterByAge = (users, minAge) => users.filter(u => u.age >= minAge);
const filterByProperty = (arr, key, value) => arr.filter(item => item[key] === value);


// ===== BÀI 21-30: Nâng cao =====

// 21. Sum by key
const sumByKey = (arr, key) => arr.reduce((sum, item) => sum + item[key], 0);

// 22. Find by ID
const findById = (arr, id) => arr.find(item => item.id === id);

// 23. Sort objects
function sortByName(arr) {
    return [...arr].sort((a, b) => a.name.localeCompare(b.name));
}

function sortByProperty(arr, key, order = 'asc') {
    return [...arr].sort((a, b) => {
        if (order === 'asc') return a[key] > b[key] ? 1 : -1;
        return a[key] < b[key] ? 1 : -1;
    });
}

// 24. Check property
const hasProperty = (obj, key) => key in obj;
const hasAllProperties = (obj, keys) => keys.every(key => key in obj);

// 25. Merge all
const mergeAll = (...objects) => Object.assign({}, ...objects);

// 26. Deep clone
const deepClone = obj => JSON.parse(JSON.stringify(obj));

// 27. Flatten object
function flattenObject(obj, prefix = '') {
    const result = {};
    for (const [key, value] of Object.entries(obj)) {
        const newKey = prefix ? `${prefix}.${key}` : key;
        if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
            Object.assign(result, flattenObject(value, newKey));
        } else {
            result[newKey] = value;
        }
    }
    return result;
}

// 28. Count occurrences
const countOccurrences = arr => arr.reduce((acc, item) => {
    acc[item] = (acc[item] || 0) + 1;
    return acc;
}, {});

// 29. Unique by key
function uniqueByKey(arr, key) {
    const seen = new Set();
    return arr.filter(item => {
        if (seen.has(item[key])) return false;
        seen.add(item[key]);
        return true;
    });
}

// 30. Find index
const findIndexById = (arr, id) => arr.findIndex(item => item.id === id);


// ===== BÀI 31-35 =====
const containsValue = (arr, value) => arr.includes(value);
const findPosition = (arr, value) => arr.indexOf(value);
const concatArrays = (arr1, arr2, arr3) => arr1.concat(arr2, arr3);
const getSubArray = (arr, start, end) => arr.slice(start, end);
const reverseArray = arr => [...arr].reverse();


// ===== BÀI 36-40 =====
const entriesToObject = entries => Object.fromEntries(entries);
const invertObject = obj => Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [v, k])
);
const pick = (obj, keys) => keys.reduce((acc, key) => {
    if (key in obj) acc[key] = obj[key];
    return acc;
}, {});
const omit = (obj, keys) => Object.fromEntries(
    Object.entries(obj).filter(([k]) => !keys.includes(k))
);


// ===== MINI PROJECT =====
function groupBy(arr, key) {
    return arr.reduce((groups, item) => {
        const groupKey = item[key];
        if (!groups[groupKey]) groups[groupKey] = [];
        groups[groupKey].push(item);
        return groups;
    }, {});
}

function flatten(arr, depth = 1) {
    return arr.flat(depth);
}

function chunk(arr, size) {
    const result = [];
    for (let i = 0; i < arr.length; i += size) {
        result.push(arr.slice(i, i + size));
    }
    return result;
}

function difference(arr1, arr2) {
    return arr1.filter(item => !arr2.includes(item));
}


// ===== TEST =====
console.log("========================================");
console.log("        KIỂM TRA ĐÁP ÁN NGÀY 2        ");
console.log("========================================");

console.log("\n--- Array Methods ---");
console.log("doubleArray([1,2,3,4]):", doubleArray([1,2,3,4]));
console.log("filterEven([1,2,3,4,5,6]):", filterEven([1,2,3,4,5,6]));
console.log("sumArray([1,2,3,4,5]):", sumArray([1,2,3,4,5]));

console.log("\n--- Object Methods ---");
console.log("getKeys({a:1,b:2}):", getKeys({a:1,b:2}));
console.log("mergeObjects({a:1}, {b:2}):", mergeObjects({a:1}, {b:2}));

console.log("\n--- Advanced ---");
console.log("groupBy example:", groupBy([{type:'a',v:1},{type:'b',v:2},{type:'a',v:3}], 'type'));
console.log("chunk([1,2,3,4,5], 2):", chunk([1,2,3,4,5], 2));
console.log("difference([1,2,3,4], [2,4]):", difference([1,2,3,4], [2,4]));
