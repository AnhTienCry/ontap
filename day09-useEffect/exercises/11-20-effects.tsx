/**
 * BÀI 11-20: Thêm bài tập useEffect
 */
import React, { useState, useEffect } from 'react';
import axios from 'axios';

/**
 * BÀI 11: Fetch với loading và error state
 */
function FetchWithStates() {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchData = async () => {
        // TODO: Fetch data với proper loading/error handling
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div>
            {loading && <p>Loading...</p>}
            {error && <p style={{color: 'red'}}>Error: {error}</p>}
            {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
        </div>
    );
}

/**
 * BÀI 12: Multiple effects
 * Tách logic thành nhiều useEffect
 */
function MultipleEffects() {
    const [user, setUser] = useState<any>(null);
    const [posts, setPosts] = useState<any[]>([]);

    // TODO: Effect 1 - Fetch user
    // TODO: Effect 2 - Fetch posts khi có user

    return (
        <div>
            <h3>User: {user?.name}</h3>
            <h4>Posts:</h4>
            <ul>
                {posts.map((p: any) => <li key={p.id}>{p.title}</li>)}
            </ul>
        </div>
    );
}

/**
 * BÀI 13: Conditional fetch
 * Chỉ fetch khi có userId
 */
function ConditionalFetch() {
    const [userId, setUserId] = useState<number | null>(null);
    const [user, setUser] = useState<any>(null);

    // TODO: Chỉ fetch khi userId không null

    return (
        <div>
            <select onChange={e => setUserId(Number(e.target.value) || null)}>
                <option value="">Select user</option>
                <option value="1">User 1</option>
                <option value="2">User 2</option>
            </select>
            {user && <p>Selected: {user.name}</p>}
        </div>
    );
}

/**
 * BÀI 14: Abort fetch on unmount
 * Sử dụng AbortController
 */
function AbortableFetch() {
    const [data, setData] = useState<any>(null);

    useEffect(() => {
        const controller = new AbortController();

        // TODO: Fetch với signal và abort trong cleanup

        return () => controller.abort();
    }, []);

    return <div>{JSON.stringify(data)}</div>;
}

/**
 * BÀI 15: Document title effect
 */
function DocumentTitle() {
    const [count, setCount] = useState(0);

    // TODO: Update document.title với count

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(c => c + 1)}>Increment</button>
        </div>
    );
}

/**
 * BÀI 16: Online status detector
 */
function OnlineStatus() {
    const [isOnline, setIsOnline] = useState(navigator.onLine);

    // TODO: Listen to online/offline events

    return <div>Status: {isOnline ? '🟢 Online' : '🔴 Offline'}</div>;
}

/**
 * BÀI 17: Scroll position tracker
 */
function ScrollTracker() {
    const [scrollY, setScrollY] = useState(0);

    // TODO: Track scroll position

    return (
        <div style={{height: '200vh'}}>
            <div style={{position: 'fixed', top: 10, right: 10}}>
                Scroll: {scrollY}px
            </div>
        </div>
    );
}

/**
 * BÀI 18: Mouse position tracker
 */
function MouseTracker() {
    const [position, setPosition] = useState({ x: 0, y: 0 });

    // TODO: Track mouse position

    return <div>Mouse: ({position.x}, {position.y})</div>;
}

/**
 * BÀI 19: Keyboard shortcut listener
 */
function KeyboardShortcut() {
    const [lastKey, setLastKey] = useState('');

    // TODO: Listen to keydown events

    return <div>Last key pressed: {lastKey}</div>;
}

/**
 * BÀI 20: Auto-save draft
 */
function AutoSaveDraft() {
    const [text, setText] = useState('');
    const [saved, setSaved] = useState(false);

    // TODO: Auto-save to localStorage sau 2s không gõ

    return (
        <div>
            <textarea 
                value={text} 
                onChange={e => { setText(e.target.value); setSaved(false); }}
                placeholder="Type something..."
            />
            <p>{saved ? '✅ Saved' : '⏳ Unsaved'}</p>
        </div>
    );
}

export { 
    FetchWithStates, MultipleEffects, ConditionalFetch, AbortableFetch,
    DocumentTitle, OnlineStatus, ScrollTracker, MouseTracker,
    KeyboardShortcut, AutoSaveDraft 
};
