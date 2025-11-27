# Ngày 9 - useEffect + Lifecycle + Cleanup (04/12/2025)

## 🎯 Mục tiêu:
- useEffect, lifecycle, cleanup
- Async in useEffect
- Debug memory leaks

## 📚 Lý thuyết

### useEffect cơ bản
```tsx
// Chạy sau mỗi render
useEffect(() => {
    console.log('Component rendered');
});

// Chạy một lần khi mount
useEffect(() => {
    console.log('Component mounted');
}, []);

// Chạy khi dependency thay đổi
useEffect(() => {
    console.log('Count changed:', count);
}, [count]);

// Cleanup function
useEffect(() => {
    const timer = setInterval(() => {
        console.log('Tick');
    }, 1000);
    
    return () => {
        clearInterval(timer); // Cleanup
    };
}, []);
```

### Fetch data trong useEffect
```tsx
useEffect(() => {
    const fetchData = async () => {
        try {
            const response = await axios.get('/api/users');
            setUsers(response.data);
        } catch (error) {
            setError(error.message);
        }
    };
    
    fetchData();
}, []);
```

## 📝 Bài tập: Xem thư mục exercises/
## 🛠️ Mini Project: Users List với cleanup
