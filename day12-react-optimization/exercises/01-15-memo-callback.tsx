/**
 * DAY 12 - REACT OPTIMIZATION
 * BÀI 1-15: React.memo, useMemo, useCallback
 */
import React, { useState, useMemo, useCallback, memo } from 'react';

// ===== BÀI 1: React.memo cơ bản =====
// Component không memo - re-render mỗi khi parent render
const ExpensiveChildNoMemo = ({ name }: { name: string }) => {
    console.log('ExpensiveChildNoMemo rendered');
    return <div>Hello, {name}</div>;
};

// Component có memo - chỉ re-render khi props thay đổi
const ExpensiveChildWithMemo = memo(({ name }: { name: string }) => {
    console.log('ExpensiveChildWithMemo rendered');
    return <div>Hello, {name}</div>;
});

// ===== BÀI 2: useMemo cho expensive calculation =====
function ExpensiveCalculation() {
    const [count, setCount] = useState(0);
    const [text, setText] = useState('');

    // Không có useMemo - tính lại mỗi render
    // const expensiveValue = heavyCalculation(count);

    // Có useMemo - chỉ tính lại khi count thay đổi
    const expensiveValue = useMemo(() => {
        console.log('Calculating...');
        return heavyCalculation(count);
    }, [count]);

    return (
        <div>
            <p>Result: {expensiveValue}</p>
            <button onClick={() => setCount(c => c + 1)}>Increment</button>
            <input value={text} onChange={e => setText(e.target.value)} />
        </div>
    );
}

function heavyCalculation(num: number): number {
    // Simulate expensive operation
    let result = 0;
    for (let i = 0; i < 1000000; i++) {
        result += num;
    }
    return result;
}

// ===== BÀI 3: useCallback cho event handlers =====
function CallbackDemo() {
    const [count, setCount] = useState(0);
    const [text, setText] = useState('');

    // Không có useCallback - tạo function mới mỗi render
    // const handleClick = () => setCount(c => c + 1);

    // Có useCallback - giữ reference ổn định
    const handleClick = useCallback(() => {
        setCount(c => c + 1);
    }, []);

    return (
        <div>
            <p>Count: {count}</p>
            <MemoButton onClick={handleClick} />
            <input value={text} onChange={e => setText(e.target.value)} />
        </div>
    );
}

const MemoButton = memo(({ onClick }: { onClick: () => void }) => {
    console.log('MemoButton rendered');
    return <button onClick={onClick}>Click me</button>;
});

// ===== BÀI 4-5: Kết hợp memo + useMemo + useCallback =====
interface Item {
    id: number;
    name: string;
    price: number;
}

function ShoppingList() {
    const [items, setItems] = useState<Item[]>([
        { id: 1, name: 'Apple', price: 1 },
        { id: 2, name: 'Banana', price: 2 },
        { id: 3, name: 'Orange', price: 3 },
    ]);
    const [filter, setFilter] = useState('');

    // useMemo cho filtered items
    const filteredItems = useMemo(() => {
        console.log('Filtering items...');
        return items.filter(item => 
            item.name.toLowerCase().includes(filter.toLowerCase())
        );
    }, [items, filter]);

    // useMemo cho total price
    const totalPrice = useMemo(() => {
        console.log('Calculating total...');
        return filteredItems.reduce((sum, item) => sum + item.price, 0);
    }, [filteredItems]);

    // useCallback cho delete handler
    const handleDelete = useCallback((id: number) => {
        setItems(prev => prev.filter(item => item.id !== id));
    }, []);

    return (
        <div>
            <input 
                value={filter} 
                onChange={e => setFilter(e.target.value)}
                placeholder="Filter..."
            />
            <p>Total: ${totalPrice}</p>
            {filteredItems.map(item => (
                <ItemRow key={item.id} item={item} onDelete={handleDelete} />
            ))}
        </div>
    );
}

const ItemRow = memo(({ item, onDelete }: { item: Item; onDelete: (id: number) => void }) => {
    console.log(`ItemRow ${item.id} rendered`);
    return (
        <div>
            {item.name} - ${item.price}
            <button onClick={() => onDelete(item.id)}>Delete</button>
        </div>
    );
});

// ===== BÀI 6-10: TODO - Implement exercises =====
// BÀI 6: Memo với custom comparison
// BÀI 7: useMemo cho derived state
// BÀI 8: useCallback với dependencies
// BÀI 9: Avoiding unnecessary re-renders
// BÀI 10: Performance profiling

// ===== BÀI 11-15: TODO - Advanced optimization =====
// BÀI 11: List virtualization
// BÀI 12: Code splitting với React.lazy
// BÀI 13: Suspense for data fetching
// BÀI 14: Transition API
// BÀI 15: Concurrent features

export { 
    ExpensiveChildNoMemo, ExpensiveChildWithMemo, 
    ExpensiveCalculation, CallbackDemo, ShoppingList 
};
