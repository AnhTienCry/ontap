/**
 * BÀI 5: Debug memory leak warning
 * Yêu cầu: Fix lỗi "Can't perform state update on unmounted component"
 */
import React, { useState, useEffect } from 'react';
import axios from 'axios';

// ===== CODE CÓ BUG =====
function BuggyComponent() {
    const [data, setData] = useState(null);

    useEffect(() => {
        // BUG: Không có cleanup, có thể gây memory leak
        axios.get('https://jsonplaceholder.typicode.com/posts/1')
            .then(res => {
                // Nếu component unmount trước khi request hoàn thành
                // sẽ gây lỗi "Can't perform state update on unmounted component"
                setData(res.data);
            });
    }, []);

    return <div>{JSON.stringify(data)}</div>;
}

// ===== CODE ĐÃ FIX =====
function FixedComponent() {
    const [data, setData] = useState(null);

    useEffect(() => {
        let isMounted = true; // Flag để track mount status
        
        axios.get('https://jsonplaceholder.typicode.com/posts/1')
            .then(res => {
                if (isMounted) { // Chỉ update state nếu còn mounted
                    setData(res.data);
                }
            });

        return () => {
            isMounted = false; // Cleanup: đánh dấu unmounted
        };
    }, []);

    return <div>{JSON.stringify(data)}</div>;
}

export { BuggyComponent, FixedComponent };
