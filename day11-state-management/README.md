# Ngày 11 - State Management (Context / Zustand) (06/12/2025)

## 🎯 Mục tiêu:
- Context API
- Zustand store
- Global state management

## 📚 Lý thuyết

### Context API
```tsx
// Create context
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Provider
export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState<'light' | 'dark'>('light');
    
    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

// Custom hook for context
export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) throw new Error('useTheme must be used within ThemeProvider');
    return context;
}
```

### Zustand
```tsx
import { create } from 'zustand';

interface CartStore {
    items: CartItem[];
    addItem: (item: CartItem) => void;
    removeItem: (id: number) => void;
    clearCart: () => void;
}

const useCartStore = create<CartStore>((set) => ({
    items: [],
    addItem: (item) => set((state) => ({ items: [...state.items, item] })),
    removeItem: (id) => set((state) => ({ 
        items: state.items.filter(item => item.id !== id) 
    })),
    clearCart: () => set({ items: [] }),
}));
```

## 📝 Bài tập: Xem thư mục exercises/
## 🛠️ Mini Project: Cart store
