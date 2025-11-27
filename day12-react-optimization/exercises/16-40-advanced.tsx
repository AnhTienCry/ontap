/**
 * DAY 12 - REACT OPTIMIZATION
 * BÀI 16-40: Advanced Optimization & Debug
 */
import React, { 
    useState, useMemo, useCallback, memo, 
    lazy, Suspense, useTransition, useDeferredValue 
} from 'react';

// ===== BÀI 16-20: Lazy Loading & Code Splitting =====

// BÀI 16: React.lazy basic
const LazyComponent = lazy(() => import('./HeavyComponent'));

function LazyLoadingDemo() {
    const [show, setShow] = useState(false);

    return (
        <div>
            <button onClick={() => setShow(true)}>Load Component</button>
            {show && (
                <Suspense fallback={<div>Loading...</div>}>
                    <LazyComponent />
                </Suspense>
            )}
        </div>
    );
}

// BÀI 17: Route-based code splitting
// TODO: Implement lazy loading for routes

// BÀI 18: Preloading components
// TODO: Preload component on hover/focus

// BÀI 19: Error boundaries với lazy
// TODO: Implement error boundary for lazy components

// BÀI 20: Multiple lazy components
// TODO: Load multiple components với Promise.all

// ===== BÀI 21-25: React 18 Concurrent Features =====

// BÀI 21: useTransition
function TransitionDemo() {
    const [isPending, startTransition] = useTransition();
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<string[]>([]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setQuery(value); // Urgent update

        startTransition(() => {
            // Non-urgent update
            setResults(searchData(value));
        });
    };

    return (
        <div>
            <input value={query} onChange={handleChange} />
            {isPending ? <div>Updating...</div> : (
                <ul>
                    {results.map((r, i) => <li key={i}>{r}</li>)}
                </ul>
            )}
        </div>
    );
}

function searchData(query: string): string[] {
    // Simulate expensive search
    const items = Array.from({ length: 10000 }, (_, i) => `Item ${i}`);
    return items.filter(item => item.includes(query)).slice(0, 100);
}

// BÀI 22: useDeferredValue
function DeferredValueDemo() {
    const [text, setText] = useState('');
    const deferredText = useDeferredValue(text);

    return (
        <div>
            <input value={text} onChange={e => setText(e.target.value)} />
            <SlowList text={deferredText} />
        </div>
    );
}

const SlowList = memo(({ text }: { text: string }) => {
    const items = [];
    for (let i = 0; i < 250; i++) {
        items.push(<SlowItem key={i} text={text} />);
    }
    return <ul>{items}</ul>;
});

function SlowItem({ text }: { text: string }) {
    const startTime = performance.now();
    while (performance.now() - startTime < 1) {
        // Artificial slowdown
    }
    return <li>{text}</li>;
}

// ===== BÀI 26-35: Debug Performance Issues =====

// BÀI 26: Debug - Unnecessary re-renders
function BuggyList() {
    const [items, setItems] = useState(['a', 'b', 'c']);
    const [count, setCount] = useState(0);

    // BUG: Inline object causes re-render
    const style = { color: 'red' }; // New object each render

    return (
        <div>
            <button onClick={() => setCount(c => c + 1)}>Count: {count}</button>
            {items.map((item, i) => (
                // BUG: Missing key, inline style
                <ListItem text={item} style={style} />
            ))}
        </div>
    );
}

const ListItem = memo(({ text, style }: { text: string; style: object }) => {
    console.log(`ListItem ${text} rendered`);
    return <div style={style}>{text}</div>;
});

// TODO: Fix the bugs above

// BÀI 27: Debug - useMemo wrong dependency
function BuggyMemo() {
    const [a, setA] = useState(1);
    const [b, setB] = useState(2);

    // BUG: Missing dependency 'b'
    const result = useMemo(() => {
        return a + b;
    }, [a]); // Should be [a, b]

    return <div>Result: {result}</div>;
}

// BÀI 28: Debug - useCallback stale closure
function BuggyCallback() {
    const [count, setCount] = useState(0);

    // BUG: Stale closure - count always 0
    const logCount = useCallback(() => {
        console.log(count);
    }, []); // Should have [count] or use functional update

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(c => c + 1)}>Increment</button>
            <button onClick={logCount}>Log Count</button>
        </div>
    );
}

// BÀI 29-35: More debug exercises
// BÀI 29: Debug - Memo not working due to children
// BÀI 30: Debug - Context causing unnecessary re-renders
// BÀI 31: Debug - List key issues
// BÀI 32: Debug - Effect causing re-render loop
// BÀI 33: Debug - Large state updates blocking UI
// BÀI 34: Debug - Memory leak in memoized values
// BÀI 35: Debug - Incorrect memoization

// ===== BÀI 36-40: Mini Projects =====
// BÀI 36: Optimized data grid
// BÀI 37: Virtualized list với react-window
// BÀI 38: Image gallery với lazy loading
// BÀI 39: Real-time search với debounce + transition
// BÀI 40: Complete optimized dashboard

export { 
    LazyLoadingDemo, TransitionDemo, DeferredValueDemo,
    BuggyList, BuggyMemo, BuggyCallback 
};
