# Ngày 10 - Custom Hook + Reuse Patterns (05/12/2025)

## 🎯 Mục tiêu:
- Custom hooks
- Reusable logic
- Hook với async + Axios

## 📚 Lý thuyết

### Custom Hook cơ bản
```tsx
// useCounter
function useCounter(initialValue = 0) {
    const [count, setCount] = useState(initialValue);
    
    const increment = () => setCount(c => c + 1);
    const decrement = () => setCount(c => c - 1);
    const reset = () => setCount(initialValue);
    
    return { count, increment, decrement, reset };
}

// useToggle
function useToggle(initialValue = false) {
    const [value, setValue] = useState(initialValue);
    const toggle = () => setValue(v => !v);
    return [value, toggle] as const;
}

// useFetch
function useFetch<T>(url: string) {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);
    
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get(url);
                setData(response.data);
            } catch (err) {
                setError(err as Error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [url]);
    
    return { data, loading, error };
}
```

## 📝 Bài tập: Xem thư mục exercises/
## 🛠️ Mini Project: Dashboard với useFetch
