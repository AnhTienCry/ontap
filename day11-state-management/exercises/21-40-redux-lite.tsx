/**
 * DAY 11 - STATE MANAGEMENT
 * BÀI 21-40: Redux-lite & Debug
 */
import React, { createContext, useContext, useReducer, Dispatch, ReactNode } from 'react';

// ===== BÀI 21-25: Redux-lite Pattern =====

// Action Types
const ActionTypes = {
    INCREMENT: 'INCREMENT',
    DECREMENT: 'DECREMENT',
    ADD_TODO: 'ADD_TODO',
    TOGGLE_TODO: 'TOGGLE_TODO',
    SET_USER: 'SET_USER',
    LOGOUT: 'LOGOUT',
} as const;

// State Type
interface AppState {
    counter: number;
    todos: Array<{ id: number; text: string; completed: boolean }>;
    user: { id: number; name: string } | null;
}

// Action Types
type AppAction =
    | { type: 'INCREMENT' }
    | { type: 'DECREMENT' }
    | { type: 'ADD_TODO'; payload: string }
    | { type: 'TOGGLE_TODO'; payload: number }
    | { type: 'SET_USER'; payload: { id: number; name: string } }
    | { type: 'LOGOUT' };

// Initial State
const initialState: AppState = {
    counter: 0,
    todos: [],
    user: null,
};

// Reducer
function appReducer(state: AppState, action: AppAction): AppState {
    switch (action.type) {
        case 'INCREMENT':
            return { ...state, counter: state.counter + 1 };
        case 'DECREMENT':
            return { ...state, counter: state.counter - 1 };
        case 'ADD_TODO':
            return {
                ...state,
                todos: [...state.todos, { 
                    id: Date.now(), 
                    text: action.payload, 
                    completed: false 
                }],
            };
        case 'TOGGLE_TODO':
            return {
                ...state,
                todos: state.todos.map(todo =>
                    todo.id === action.payload
                        ? { ...todo, completed: !todo.completed }
                        : todo
                ),
            };
        case 'SET_USER':
            return { ...state, user: action.payload };
        case 'LOGOUT':
            return { ...state, user: null };
        default:
            return state;
    }
}

// Context
const StateContext = createContext<AppState | undefined>(undefined);
const DispatchContext = createContext<Dispatch<AppAction> | undefined>(undefined);

// Provider
function AppProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(appReducer, initialState);
    
    return (
        <StateContext.Provider value={state}>
            <DispatchContext.Provider value={dispatch}>
                {children}
            </DispatchContext.Provider>
        </StateContext.Provider>
    );
}

// Hooks
function useAppState() {
    const context = useContext(StateContext);
    if (!context) throw new Error('useAppState must be used within AppProvider');
    return context;
}

function useAppDispatch() {
    const context = useContext(DispatchContext);
    if (!context) throw new Error('useAppDispatch must be used within AppProvider');
    return context;
}

// ===== BÀI 26-30: Action Creators =====
const actions = {
    increment: () => ({ type: 'INCREMENT' as const }),
    decrement: () => ({ type: 'DECREMENT' as const }),
    addTodo: (text: string) => ({ type: 'ADD_TODO' as const, payload: text }),
    toggleTodo: (id: number) => ({ type: 'TOGGLE_TODO' as const, payload: id }),
    setUser: (user: { id: number; name: string }) => ({ type: 'SET_USER' as const, payload: user }),
    logout: () => ({ type: 'LOGOUT' as const }),
};

// ===== BÀI 31-35: Debug Exercises =====

// BÀI 31: Debug - State không update
function BuggyComponent() {
    const state = useAppState();
    const dispatch = useAppDispatch();
    
    // BUG: Mutate state trực tiếp
    const addTodoBuggy = (text: string) => {
        state.todos.push({ id: Date.now(), text, completed: false }); // ❌ Wrong!
    };
    
    // TODO: Fix bằng dispatch
}

// BÀI 32: Debug - Missing Provider
// BÀI 33: Debug - Wrong action type
// BÀI 34: Debug - State shape mismatch
// BÀI 35: Debug - Re-render issues

// ===== BÀI 36-40: Mini Projects =====
// BÀI 36: Todo App với Redux-lite
// BÀI 37: Shopping Cart
// BÀI 38: User Authentication
// BÀI 39: Theme Switcher
// BÀI 40: Complete Dashboard

export { AppProvider, useAppState, useAppDispatch, actions };
