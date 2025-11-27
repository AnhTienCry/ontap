/**
 * BÀI 1: useCounter - Hook đếm cơ bản
 */
import { useState } from 'react';

// ===== HOOK =====
function useCounter(initialValue = 0) {
    // TODO: Implement hook với increment, decrement, reset
}

// ===== USAGE =====
function CounterDemo() {
    const { count, increment, decrement, reset } = useCounter(10);

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={increment}>+</button>
            <button onClick={decrement}>-</button>
            <button onClick={reset}>Reset</button>
        </div>
    );
}

export { useCounter, CounterDemo };
