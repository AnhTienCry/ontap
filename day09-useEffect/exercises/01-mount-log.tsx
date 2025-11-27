/**
 * BÀI 1: useEffect mount log
 * Yêu cầu: Tạo component log message khi mount
 */
import React, { useEffect } from 'react';

// ===== CODE CỦA BẠN =====
function MountLogger() {
    // TODO: useEffect log "Component mounted!" khi component mount
    
    return <div>Check console for mount log</div>;
}

export default MountLogger;

// ===== GIẢI THÍCH =====
// useEffect với dependency array rỗng [] chỉ chạy 1 lần khi mount
