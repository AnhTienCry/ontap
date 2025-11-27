/**
 * BÀI 5-10: Custom Hooks cơ bản
 */
import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * BÀI 5: useLocalStorage - Lưu state vào localStorage
 */
function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
    // TODO: Implement localStorage hook
    // 1. Đọc từ localStorage khi init
    // 2. Lưu vào localStorage khi value thay đổi
    return [initialValue, () => {}];
}

/**
 * BÀI 6: usePrevious - Lấy giá trị trước đó
 */
function usePrevious<T>(value: T): T | undefined {
    // TODO: Implement previous value hook
    return undefined;
}

/**
 * BÀI 7: useDebounce - Debounce value
 */
function useDebounce<T>(value: T, delay: number): T {
    // TODO: Implement debounce hook
    return value;
}

/**
 * BÀI 8: useThrottle - Throttle value
 */
function useThrottle<T>(value: T, interval: number): T {
    // TODO: Implement throttle hook
    return value;
}

/**
 * BÀI 9: useWindowSize - Track window size
 */
function useWindowSize() {
    // TODO: Return { width, height } và update khi resize
    return { width: 0, height: 0 };
}

/**
 * BÀI 10: useOnClickOutside - Detect click outside element
 */
function useOnClickOutside(ref: React.RefObject<HTMLElement>, handler: () => void) {
    // TODO: Call handler khi click outside ref element
}

export { 
    useLocalStorage, usePrevious, useDebounce, 
    useThrottle, useWindowSize, useOnClickOutside 
};
