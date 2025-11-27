/**
 * BÀI 21-40: Bài tập useEffect nâng cao và debug
 */
import React, { useState, useEffect, useCallback, useRef } from 'react';
import axios from 'axios';

/**
 * BÀI 21: Pagination với useEffect
 */
function PaginatedList() {
    const [page, setPage] = useState(1);
    const [items, setItems] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    // TODO: Fetch items khi page thay đổi

    return (
        <div>
            {loading ? <p>Loading...</p> : (
                <ul>{items.map((item: any) => <li key={item.id}>{item.title}</li>)}</ul>
            )}
            <button onClick={() => setPage(p => p - 1)} disabled={page === 1}>Prev</button>
            <span> Page {page} </span>
            <button onClick={() => setPage(p => p + 1)}>Next</button>
        </div>
    );
}

/**
 * BÀI 22: Infinite scroll
 */
function InfiniteScroll() {
    const [items, setItems] = useState<any[]>([]);
    const [page, setPage] = useState(1);
    const loaderRef = useRef<HTMLDivElement>(null);

    // TODO: Intersection Observer để load more khi scroll đến cuối

    return (
        <div style={{height: '400px', overflow: 'auto'}}>
            {items.map((item: any) => (
                <div key={item.id} style={{padding: '20px', borderBottom: '1px solid #ccc'}}>
                    {item.title}
                </div>
            ))}
            <div ref={loaderRef}>Loading more...</div>
        </div>
    );
}

/**
 * BÀI 23: WebSocket connection
 */
function WebSocketDemo() {
    const [messages, setMessages] = useState<string[]>([]);
    const [connected, setConnected] = useState(false);

    // TODO: Connect to WebSocket, cleanup on unmount
    // (Dùng mock vì không có real WebSocket server)

    return (
        <div>
            <p>Status: {connected ? 'Connected' : 'Disconnected'}</p>
            <ul>{messages.map((m, i) => <li key={i}>{m}</li>)}</ul>
        </div>
    );
}

/**
 * BÀI 24: Polling API
 */
function PollingData() {
    const [data, setData] = useState<any>(null);
    const [isPolling, setIsPolling] = useState(true);

    // TODO: Poll API mỗi 5s khi isPolling = true

    return (
        <div>
            <button onClick={() => setIsPolling(!isPolling)}>
                {isPolling ? 'Stop' : 'Start'} Polling
            </button>
            <pre>{JSON.stringify(data, null, 2)}</pre>
        </div>
    );
}

/**
 * BÀI 25: Retry fetch on error
 */
function RetryFetch() {
    const [data, setData] = useState<any>(null);
    const [retryCount, setRetryCount] = useState(0);
    const maxRetries = 3;

    // TODO: Auto retry fetch khi fail, tối đa 3 lần

    return (
        <div>
            <p>Retry count: {retryCount}/{maxRetries}</p>
            <pre>{JSON.stringify(data, null, 2)}</pre>
        </div>
    );
}

// ===== DEBUG EXERCISES (26-40) =====

/**
 * BÀI 26: Debug - Missing dependency
 */
function BugMissingDep() {
    const [count, setCount] = useState(0);
    const [multiplier, setMultiplier] = useState(2);

    // BUG: multiplier không có trong dependency array
    useEffect(() => {
        console.log(`Result: ${count * multiplier}`);
    }, [count]); // TODO: Fix dependency array

    return (
        <div>
            <p>Count: {count}, Multiplier: {multiplier}</p>
            <button onClick={() => setCount(c => c + 1)}>+1</button>
            <button onClick={() => setMultiplier(m => m + 1)}>+Multiplier</button>
        </div>
    );
}

/**
 * BÀI 27: Debug - Infinite loop
 */
function BugInfiniteLoop() {
    const [data, setData] = useState<any>({});

    // BUG: Object trong dependency array gây infinite loop
    useEffect(() => {
        // setData({ ...data, updated: true }); // This causes infinite loop!
        console.log('Effect ran');
    }, [data]); // TODO: Fix this

    return <div>{JSON.stringify(data)}</div>;
}

/**
 * BÀI 28: Debug - Stale closure
 */
function BugStaleClosure() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            // BUG: count luôn là 0 do stale closure
            console.log('Count:', count);
        }, 1000);

        return () => clearInterval(interval);
    }, []); // TODO: Fix stale closure

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(c => c + 1)}>Increment</button>
        </div>
    );
}

/**
 * BÀI 29: Debug - Race condition
 */
function BugRaceCondition() {
    const [userId, setUserId] = useState(1);
    const [user, setUser] = useState<any>(null);

    // BUG: Có thể hiển thị sai user nếu request cũ return sau request mới
    useEffect(() => {
        axios.get(`https://jsonplaceholder.typicode.com/users/${userId}`)
            .then(res => setUser(res.data));
    }, [userId]); // TODO: Fix race condition

    return (
        <div>
            <button onClick={() => setUserId(1)}>User 1</button>
            <button onClick={() => setUserId(2)}>User 2</button>
            <p>User: {user?.name}</p>
        </div>
    );
}

/**
 * BÀI 30: Debug - Cleanup not working
 */
function BugCleanupNotWorking() {
    const [show, setShow] = useState(true);

    return (
        <div>
            <button onClick={() => setShow(!show)}>Toggle</button>
            {show && <ChildWithBug />}
        </div>
    );
}

function ChildWithBug() {
    useEffect(() => {
        const timer = setTimeout(() => {
            console.log('Timer fired!'); // Vẫn chạy sau unmount
        }, 5000);

        // BUG: Thiếu cleanup
        // TODO: Add cleanup
    }, []);

    return <div>Child component (will log after 5s)</div>;
}

/**
 * BÀI 31-35: Fix các lỗi common
 */
// BÀI 31: Fix - useEffect chạy 2 lần (React 18 Strict Mode)
// BÀI 32: Fix - State update after unmount warning
// BÀI 33: Fix - Effect fires on every render
// BÀI 34: Fix - Async function trong useEffect
// BÀI 35: Fix - Multiple effects conflict

/**
 * BÀI 36-40: Tổng hợp
 */
// BÀI 36: Todo app với useEffect fetch
// BÀI 37: Chat app mock với polling
// BÀI 38: Dashboard với multiple data sources
// BÀI 39: Form với auto-save và validation
// BÀI 40: Complete CRUD với proper cleanup

export {
    PaginatedList, InfiniteScroll, WebSocketDemo, PollingData, RetryFetch,
    BugMissingDep, BugInfiniteLoop, BugStaleClosure, BugRaceCondition,
    BugCleanupNotWorking
};
