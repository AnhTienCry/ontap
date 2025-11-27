/**
 * BÀI 4: useFetch - Hook fetch data với Axios
 */
import { useState, useEffect } from 'react';
import axios from 'axios';

interface UseFetchReturn<T> {
    data: T | null;
    loading: boolean;
    error: string | null;
    refetch: () => void;
}

// ===== HOOK =====
function useFetch<T>(url: string): UseFetchReturn<T> {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // TODO: Implement fetch logic với cleanup

    const refetch = () => {
        // TODO: Trigger refetch
    };

    return { data, loading, error, refetch };
}

// ===== USAGE =====
interface Post {
    id: number;
    title: string;
    body: string;
}

function PostList() {
    const { data: posts, loading, error, refetch } = useFetch<Post[]>(
        'https://jsonplaceholder.typicode.com/posts?_limit=5'
    );

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div>
            <button onClick={refetch}>Refresh</button>
            <ul>
                {posts?.map(post => (
                    <li key={post.id}>{post.title}</li>
                ))}
            </ul>
        </div>
    );
}

export { useFetch, PostList };
