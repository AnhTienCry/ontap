# Ngày 13 - React Router v6 (08/12/2025)

## 🎯 Mục tiêu:
- BrowserRouter, Routes, Route
- Nested routes, Protected routes

## 📚 Lý thuyết

### Basic Routing
```tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/users/:id" element={<UserDetail />} />
            </Routes>
        </BrowserRouter>
    );
}
```

### Protected Route
```tsx
function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { isAuthenticated } = useAuth();
    
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }
    
    return <>{children}</>;
}
```

## 📝 Bài tập: Xem thư mục exercises/
## 🛠️ Mini Project: Multi-page dashboard
