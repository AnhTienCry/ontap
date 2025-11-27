/**
 * BÀI 2: useToggle - Hook toggle boolean
 */
import { useState, useCallback } from 'react';

// ===== HOOK =====
function useToggle(initialValue = false): [boolean, () => void] {
    // TODO: Implement toggle hook
}

// ===== USAGE =====
function ToggleDemo() {
    const [isOn, toggle] = useToggle(false);

    return (
        <div>
            <p>Light is: {isOn ? 'ON 💡' : 'OFF 🌑'}</p>
            <button onClick={toggle}>Toggle</button>
        </div>
    );
}

export { useToggle, ToggleDemo };
