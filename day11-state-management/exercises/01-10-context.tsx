/**
 * DAY 11 - STATE MANAGEMENT
 * BÀI 1-10: Context API
 */
import React, { createContext, useContext, useReducer, useState, ReactNode } from 'react';

// ===== BÀI 1: Simple Context =====
interface ThemeContextType {
    theme: 'light' | 'dark';
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// TODO: Implement ThemeProvider
function ThemeProvider({ children }: { children: ReactNode }) {
    // Implement theme state và toggle function
    return null;
}

function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) throw new Error('useTheme must be used within ThemeProvider');
    return context;
}

// ===== BÀI 2: Counter Context =====
interface CounterContextType {
    count: number;
    increment: () => void;
    decrement: () => void;
}

// TODO: Create CounterContext và CounterProvider

// ===== BÀI 3: User Context =====
interface User {
    id: number;
    name: string;
    email: string;
}

interface UserContextType {
    user: User | null;
    login: (user: User) => void;
    logout: () => void;
}

// TODO: Create UserContext và UserProvider

// ===== BÀI 4: Cart Context =====
interface CartItem {
    id: number;
    name: string;
    price: number;
    quantity: number;
}

interface CartContextType {
    items: CartItem[];
    addItem: (item: Omit<CartItem, 'quantity'>) => void;
    removeItem: (id: number) => void;
    updateQuantity: (id: number, quantity: number) => void;
    total: number;
}

// TODO: Create CartContext và CartProvider

// ===== BÀI 5: Multiple Contexts =====
// Combine Theme + User + Cart contexts

// ===== BÀI 6-10: Context với useReducer =====
type CounterAction = 
    | { type: 'INCREMENT' }
    | { type: 'DECREMENT' }
    | { type: 'SET'; payload: number }
    | { type: 'RESET' };

function counterReducer(state: number, action: CounterAction): number {
    switch (action.type) {
        case 'INCREMENT': return state + 1;
        case 'DECREMENT': return state - 1;
        case 'SET': return action.payload;
        case 'RESET': return 0;
        default: return state;
    }
}

// TODO: Implement Context với useReducer

export { ThemeProvider, useTheme };
