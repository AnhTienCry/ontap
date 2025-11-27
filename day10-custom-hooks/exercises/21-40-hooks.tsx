/**
 * BÀI 21-40: Custom Hooks - Debug & Advanced
 */
import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import axios from 'axios';

/**
 * BÀI 21: usePagination - Pagination hook
 */
interface UsePaginationReturn<T> {
    data: T[];
    page: number;
    totalPages: number;
    loading: boolean;
    nextPage: () => void;
    prevPage: () => void;
    goToPage: (page: number) => void;
}

function usePagination<T>(url: string, itemsPerPage = 10): UsePaginationReturn<T> {
    // TODO: Implement pagination với Axios
    return {} as UsePaginationReturn<T>;
}

/**
 * BÀI 22: useInfiniteScroll - Infinite scroll hook
 */
function useInfiniteScroll<T>(fetchFn: (page: number) => Promise<T[]>) {
    // TODO: Implement infinite scroll
    return { items: [] as T[], loading: false, loadMore: () => {} };
}

/**
 * BÀI 23: useWebSocket - WebSocket hook
 */
function useWebSocket(url: string) {
    // TODO: Implement WebSocket connection
    return { 
        messages: [] as string[], 
        sendMessage: (msg: string) => {},
        connected: false 
    };
}

/**
 * BÀI 24: useGeolocation - Get user location
 */
function useGeolocation() {
    // TODO: Get user's geolocation
    return { 
        latitude: 0, 
        longitude: 0, 
        loading: true, 
        error: null as string | null 
    };
}

/**
 * BÀI 25: useOnScreen - Check if element is on screen
 */
function useOnScreen(ref: React.RefObject<HTMLElement>, rootMargin = '0px'): boolean {
    // TODO: Return true when element is visible
    return false;
}

// ===== DEBUG EXERCISES (26-35) =====

/**
 * BÀI 26: Debug - Hook không update
 */
function useBuggyCounter() {
    const [count, setCount] = useState(0);
    
    // BUG: increment không hoạt động đúng
    const increment = () => {
        setCount(count + 1); // Stale closure
        setCount(count + 1); // Vẫn dùng count cũ
    };
    
    // TODO: Fix bằng functional update
    return { count, increment };
}

/**
 * BÀI 27: Debug - Memory leak trong hook
 */
function useBuggyFetch(url: string) {
    const [data, setData] = useState(null);
    
    useEffect(() => {
        // BUG: Không có cleanup, có thể leak
        fetch(url)
            .then(res => res.json())
            .then(data => setData(data));
    }, [url]);
    
    // TODO: Add proper cleanup
    return data;
}

/**
 * BÀI 28: Debug - Infinite loop trong hook
 */
function useBuggyEffect(callback: () => void) {
    // BUG: useCallback missing, causes infinite loop
    useEffect(() => {
        callback();
    }, [callback]); // callback thay đổi mỗi render
    
    // TODO: Fix với useCallback hoặc useRef
}

/**
 * BÀI 29: Debug - Rules of Hooks violation
 */
function useBuggyConditional(condition: boolean) {
    // BUG: Hook trong condition
    if (condition) {
        const [value, setValue] = useState(0); // ❌ Violates rules
    }
    
    // TODO: Move hook outside condition
}

/**
 * BÀI 30: Debug - Stale props trong hook
 */
function useBuggyProps(propValue: number) {
    const [state, setState] = useState(propValue);
    
    // BUG: state không sync với prop khi prop thay đổi
    
    // TODO: Add useEffect to sync
    return state;
}

/**
 * BÀI 31-35: Fix common hook patterns
 */
// BÀI 31: Fix useCallback dependency
// BÀI 32: Fix useMemo expensive calculation
// BÀI 33: Fix custom hook re-render issue
// BÀI 34: Fix async hook race condition
// BÀI 35: Fix hook composition issue

/**
 * BÀI 36-40: Complete hooks
 */
// BÀI 36: useCart - Shopping cart hook
// BÀI 37: useAuth - Authentication hook
// BÀI 38: useNotification - Toast notification hook
// BÀI 39: useTable - Data table with sort/filter/pagination
// BÀI 40: useApi - Complete API client hook

export {
    usePagination, useInfiniteScroll, useWebSocket, useGeolocation, useOnScreen,
    useBuggyCounter, useBuggyFetch, useBuggyEffect
};
