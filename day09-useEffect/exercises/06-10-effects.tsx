/**
 * BÀI 6-10: Các bài tập useEffect nâng cao
 */
import React, { useState, useEffect, useRef } from 'react';

/**
 * BÀI 6: useEffect với interval
 * Tạo đồng hồ đếm giây, cleanup interval khi unmount
 */
function Timer() {
    const [seconds, setSeconds] = useState(0);

    // TODO: setInterval tăng seconds mỗi 1s, cleanup khi unmount

    return <div>Seconds: {seconds}</div>;
}

/**
 * BÀI 7: useEffect với event listener
 * Track window resize và hiển thị width
 */
function WindowSize() {
    const [width, setWidth] = useState(window.innerWidth);

    // TODO: addEventListener('resize'), cleanup khi unmount

    return <div>Window width: {width}px</div>;
}

/**
 * BÀI 8: useEffect với localStorage
 * Lưu và đọc theme từ localStorage
 */
function ThemeToggle() {
    const [theme, setTheme] = useState('light');

    // TODO: 
    // 1. Đọc theme từ localStorage khi mount
    // 2. Lưu theme vào localStorage mỗi khi thay đổi

    return (
        <div style={{ background: theme === 'dark' ? '#333' : '#fff', color: theme === 'dark' ? '#fff' : '#333' }}>
            <p>Current theme: {theme}</p>
            <button onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
                Toggle Theme
            </button>
        </div>
    );
}

/**
 * BÀI 9: useEffect với debounce search
 * Debounce input trước khi search
 */
function DebouncedSearch() {
    const [query, setQuery] = useState('');
    const [debouncedQuery, setDebouncedQuery] = useState('');

    // TODO: Debounce 500ms trước khi set debouncedQuery

    return (
        <div>
            <input 
                value={query} 
                onChange={e => setQuery(e.target.value)}
                placeholder="Search..."
            />
            <p>Debounced query: {debouncedQuery}</p>
        </div>
    );
}

/**
 * BÀI 10: useEffect với previous value
 * So sánh giá trị hiện tại với giá trị trước đó
 */
function PreviousValue() {
    const [count, setCount] = useState(0);
    const prevCountRef = useRef<number>();

    // TODO: Lưu previous count vào ref sau mỗi render

    return (
        <div>
            <p>Current: {count}</p>
            <p>Previous: {prevCountRef.current}</p>
            <button onClick={() => setCount(c => c + 1)}>Increment</button>
        </div>
    );
}

export { Timer, WindowSize, ThemeToggle, DebouncedSearch, PreviousValue };
