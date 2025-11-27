/**
 * DAY 11 - STATE MANAGEMENT
 * BÀI 11-20: Zustand
 */
import { create } from 'zustand';
import { persist, devtools } from 'zustand/middleware';

// ===== BÀI 11: Simple Zustand Store =====
interface CounterStore {
    count: number;
    increment: () => void;
    decrement: () => void;
    reset: () => void;
}

// TODO: Create counter store
const useCounterStore = create<CounterStore>((set) => ({
    count: 0,
    increment: () => set((state) => ({ count: state.count + 1 })),
    decrement: () => set((state) => ({ count: state.count - 1 })),
    reset: () => set({ count: 0 }),
}));

// ===== BÀI 12: Todo Store =====
interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

interface TodoStore {
    todos: Todo[];
    addTodo: (text: string) => void;
    toggleTodo: (id: number) => void;
    deleteTodo: (id: number) => void;
}

// TODO: Create todo store

// ===== BÀI 13: User Store với async actions =====
interface User {
    id: number;
    name: string;
    email: string;
}

interface UserStore {
    user: User | null;
    loading: boolean;
    error: string | null;
    fetchUser: (id: number) => Promise<void>;
    logout: () => void;
}

// TODO: Create user store với async fetch

// ===== BÀI 14: Cart Store =====
interface CartItem {
    id: number;
    name: string;
    price: number;
    quantity: number;
}

interface CartStore {
    items: CartItem[];
    addItem: (item: Omit<CartItem, 'quantity'>) => void;
    removeItem: (id: number) => void;
    updateQuantity: (id: number, quantity: number) => void;
    clearCart: () => void;
    total: number;
}

// TODO: Create cart store với computed value

// ===== BÀI 15: Persisted Store =====
// TODO: Create store với persist middleware để lưu vào localStorage

// ===== BÀI 16: Store với Devtools =====
// TODO: Create store với devtools middleware

// ===== BÀI 17: Multiple Slices =====
// TODO: Combine multiple stores/slices

// ===== BÀI 18: Async Actions với loading state =====
// TODO: Implement fetch với loading/error handling

// ===== BÀI 19: Selectors =====
// TODO: Create efficient selectors để tránh re-render

// ===== BÀI 20: Store subscription =====
// TODO: Subscribe to store changes outside React

export { useCounterStore };
