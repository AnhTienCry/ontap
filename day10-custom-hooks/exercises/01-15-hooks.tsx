// Day 10 - Custom Hooks Exercises
// Exercises 01-20: Reusable Logic

/*
📌 BÀI 01: useCounter
Hook với increment, decrement, reset
*/
export function useCounter(initialValue = 0) {
    // Code ở đây
}


/*
📌 BÀI 02: useToggle
Hook toggle boolean value
*/
export function useToggle(initialValue = false) {
    // Code ở đây
}


/*
📌 BÀI 03: useInput
Hook cho controlled input
*/
export function useInput(initialValue = '') {
    // Code ở đây
}


/*
📌 BÀI 04: useLocalStorage
Hook sync với localStorage
*/
export function useLocalStorage<T>(key: string, initialValue: T) {
    // Code ở đây
}


/*
📌 BÀI 05: useFetch
Generic fetch hook với loading, error
*/
export function useFetch<T>(url: string) {
    // Code ở đây
}


/*
📌 BÀI 06: useDebounce
Debounce value
*/
export function useDebounce<T>(value: T, delay: number) {
    // Code ở đây
}


/*
📌 BÀI 07: usePrevious
Track previous value
*/
export function usePrevious<T>(value: T) {
    // Code ở đây
}


/*
📌 BÀI 08: useOnClickOutside
Detect click outside element
*/
export function useOnClickOutside(ref: React.RefObject<HTMLElement>, handler: () => void) {
    // Code ở đây
}


/*
📌 BÀI 09: useWindowSize
Track window dimensions
*/
export function useWindowSize() {
    // Code ở đây
}


/*
📌 BÀI 10: useMediaQuery
Check media query match
*/
export function useMediaQuery(query: string) {
    // Code ở đây
}


/*
📌 BÀI 11: useArray
Array manipulation hook
*/
export function useArray<T>(initialValue: T[]) {
    // Code ở đây
}


/*
📌 BÀI 12: useAsync
Async function wrapper
*/
export function useAsync<T>(asyncFunction: () => Promise<T>, deps: any[] = []) {
    // Code ở đây
}


/*
📌 BÀI 13: useHover
Track hover state
*/
export function useHover() {
    // Code ở đây
}


/*
📌 BÀI 14: useScroll
Track scroll position
*/
export function useScroll() {
    // Code ở đây
}


/*
📌 BÀI 15: useCopyToClipboard
Copy to clipboard utility
*/
export function useCopyToClipboard() {
    // Code ở đây
}

