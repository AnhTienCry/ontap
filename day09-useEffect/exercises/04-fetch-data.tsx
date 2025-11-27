/**
 * BÀI 4: Fetch data với useEffect
 * Yêu cầu: Fetch users từ API khi component mount
 */
import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface User {
    id: number;
    name: string;
    email: string;
}

function UserList() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // TODO: 
    // 1. Fetch từ https://jsonplaceholder.typicode.com/users
    // 2. Set loading = false sau khi fetch xong
    // 3. Handle error nếu có

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <ul>
            {users.map(user => (
                <li key={user.id}>{user.name} - {user.email}</li>
            ))}
        </ul>
    );
}

export default UserList;
