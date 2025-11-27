/**
 * BÀI 3: useInput - Hook quản lý form input
 */
import { useState, ChangeEvent } from 'react';

interface UseInputReturn {
    value: string;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
    reset: () => void;
    bind: {
        value: string;
        onChange: (e: ChangeEvent<HTMLInputElement>) => void;
    };
}

// ===== HOOK =====
function useInput(initialValue = ''): UseInputReturn {
    // TODO: Implement input hook
}

// ===== USAGE =====
function FormDemo() {
    const name = useInput('');
    const email = useInput('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log({ name: name.value, email: email.value });
        name.reset();
        email.reset();
    };

    return (
        <form onSubmit={handleSubmit}>
            <input {...name.bind} placeholder="Name" />
            <input {...email.bind} placeholder="Email" type="email" />
            <button type="submit">Submit</button>
        </form>
    );
}

export { useInput, FormDemo };
