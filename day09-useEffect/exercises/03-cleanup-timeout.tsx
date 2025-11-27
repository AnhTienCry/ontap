/**
 * BÀI 3: Cleanup timeout
 * Yêu cầu: Set timeout và cleanup khi unmount
 */
import React, { useState, useEffect } from 'react';

function TimeoutWithCleanup() {
    const [message, setMessage] = useState('Waiting...');

    // TODO: 
    // 1. Set timeout 3s để đổi message thành "Done!"
    // 2. Cleanup (clearTimeout) khi component unmount

    return <div>{message}</div>;
}

// Component cha để test unmount
function App() {
    const [show, setShow] = useState(true);
    
    return (
        <div>
            <button onClick={() => setShow(!show)}>
                {show ? 'Hide' : 'Show'} Component
            </button>
            {show && <TimeoutWithCleanup />}
        </div>
    );
}

export default App;
