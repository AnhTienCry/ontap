# Ngày 12 - React Optimization (07/12/2025)

## 🎯 Mục tiêu:
- React.memo, useMemo, useCallback
- Performance optimization

## 📚 Lý thuyết

### React.memo
```tsx
const ExpensiveComponent = React.memo(({ data }: Props) => {
    return <div>{/* render */}</div>;
});
```

### useMemo
```tsx
const expensiveValue = useMemo(() => {
    return computeExpensiveValue(a, b);
}, [a, b]);
```

### useCallback
```tsx
const handleClick = useCallback(() => {
    doSomething(a, b);
}, [a, b]);
```

## 📝 Bài tập: Xem thư mục exercises/
## 🛠️ Mini Project: Large list với memoization
