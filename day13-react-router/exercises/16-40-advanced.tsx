/**
 * DAY 13 - REACT ROUTER V6
 * BÀI 16-40: Advanced Routing & Debug
 */
import React, { Suspense, lazy } from 'react';
import { 
    BrowserRouter, Routes, Route, useParams, 
    useNavigate, Navigate, Outlet, useOutletContext
} from 'react-router-dom';
import axios from 'axios';

// ===== BÀI 16-20: Data Loading in Routes =====

// BÀI 16: Fetch data trong route component
function UserPage() {
    const { userId } = useParams<{ userId: string }>();
    const [user, setUser] = React.useState<any>(null);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        axios.get(`https://jsonplaceholder.typicode.com/users/${userId}`)
            .then(res => {
                setUser(res.data);
                setLoading(false);
            });
    }, [userId]);

    if (loading) return <div>Loading...</div>;
    return <div>User: {user?.name}</div>;
}

// BÀI 17: Lazy loaded routes
const LazyDashboard = lazy(() => import('./Dashboard'));
const LazySettings = lazy(() => import('./Settings'));

function LazyRoutes() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <Routes>
                <Route path="/dashboard" element={<LazyDashboard />} />
                <Route path="/settings" element={<LazySettings />} />
            </Routes>
        </Suspense>
    );
}

// BÀI 18: Outlet Context
interface DashboardContext {
    user: { name: string };
    theme: 'light' | 'dark';
}

function DashboardWithContext() {
    const contextValue: DashboardContext = {
        user: { name: 'John' },
        theme: 'dark'
    };

    return (
        <div>
            <h1>Dashboard</h1>
            <Outlet context={contextValue} />
        </div>
    );
}

function ChildUsingContext() {
    const { user, theme } = useOutletContext<DashboardContext>();
    return <div>Welcome {user.name}, Theme: {theme}</div>;
}

// ===== BÀI 21-25: Authentication Flow =====

// BÀI 21: Auth Provider + Protected Routes
interface AuthContextType {
    user: { id: number; name: string; role: string } | null;
    login: (credentials: { email: string; password: string }) => Promise<void>;
    logout: () => void;
    isLoading: boolean;
}

const AuthContext = React.createContext<AuthContextType | null>(null);

function useAuth() {
    const context = React.useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within AuthProvider');
    return context;
}

function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = React.useState<AuthContextType['user']>(null);
    const [isLoading, setIsLoading] = React.useState(true);

    React.useEffect(() => {
        // Check for existing session
        const token = localStorage.getItem('token');
        if (token) {
            // Validate token và set user
        }
        setIsLoading(false);
    }, []);

    const login = async (credentials: { email: string; password: string }) => {
        // TODO: Call login API
        setUser({ id: 1, name: 'John', role: 'admin' });
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
}

// BÀI 22: Role-based Protected Route
function RequireAuth({ 
    children, 
    allowedRoles 
}: { 
    children: React.ReactNode;
    allowedRoles?: string[];
}) {
    const { user, isLoading } = useAuth();
    const navigate = useNavigate();

    if (isLoading) return <div>Loading...</div>;

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to="/unauthorized" replace />;
    }

    return <>{children}</>;
}

// ===== BÀI 26-30: Route Guards & Redirects =====

// BÀI 26: Redirect after login
function LoginPage() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const location = React.useContext(React.createContext({ state: { from: '/' } }));

    const handleLogin = async () => {
        await login({ email: 'test@test.com', password: 'password' });
        // Redirect to previous page or default
        navigate((location as any).state?.from || '/dashboard', { replace: true });
    };

    return (
        <div>
            <h1>Login</h1>
            <button onClick={handleLogin}>Login</button>
        </div>
    );
}

// BÀI 27: Confirmation before leaving
function FormWithGuard() {
    const [isDirty, setIsDirty] = React.useState(false);

    // TODO: Use useBlocker or custom implementation
    // to warn user before leaving with unsaved changes

    return (
        <form onChange={() => setIsDirty(true)}>
            <input placeholder="Name" />
            <button type="submit">Save</button>
        </form>
    );
}

// ===== BÀI 31-35: Debug Routing Issues =====

// BÀI 31: Debug - Route not matching
function BuggyRoutes() {
    return (
        <Routes>
            {/* BUG: Order matters! More specific routes should come first */}
            <Route path="/users/*" element={<div>Users</div>} />
            <Route path="/users/:id" element={<div>User Detail</div>} /> {/* Never matches! */}
        </Routes>
    );
}

// BÀI 32: Debug - Navigate in useEffect
function BuggyRedirect() {
    const navigate = useNavigate();
    
    // BUG: This causes issues
    // navigate('/home'); // ❌ Wrong - called during render
    
    React.useEffect(() => {
        navigate('/home'); // ✅ Correct - called in effect
    }, [navigate]);

    return null;
}

// BÀI 33: Debug - Missing Routes wrapper
// BÀI 34: Debug - Nested route path issues
// BÀI 35: Debug - useParams returning undefined

// ===== BÀI 36-40: Complete Examples =====
// BÀI 36: Multi-page form wizard
// BÀI 37: Admin dashboard với nested routes
// BÀI 38: E-commerce routes (products, cart, checkout)
// BÀI 39: Blog với dynamic routes
// BÀI 40: Complete app với all routing patterns

export { 
    UserPage, LazyRoutes, DashboardWithContext, 
    AuthProvider, useAuth, RequireAuth,
    LoginPage, FormWithGuard, BuggyRoutes 
};
