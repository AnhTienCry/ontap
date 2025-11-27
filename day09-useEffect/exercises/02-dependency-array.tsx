/**
 * BÀI 2: useEffect dependency array
 * Yêu cầu: Log mỗi khi count thay đổi
 */
import React, { useState, useEffect } from 'react';

function DependencyDemo() {
    const [count, setCount] = useState(0);
    const [name, setName] = useState('');

    // TODO: useEffect chỉ chạy khi count thay đổi
    // Log: "Count changed to: {count}"

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(c => c + 1)}>Increment</button>
            <input 
                value={name} 
                onChange={e => setName(e.target.value)} 
                placeholder="Type name (won't trigger effect)"
            />
        </div>
    );
}

export default DependencyDemo;
