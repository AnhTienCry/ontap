# Ngày 8 - React + TypeScript Setup, Component, State, Props (03/12/2025)

## 🎯 Mục tiêu:
- React + TypeScript setup (Vite)
- Function component + props typing
- State: useState
- Event handling

## 📚 Lý thuyết

### Setup React + TypeScript với Vite
```bash
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
npm run dev
```

### Function Component với TypeScript
```tsx
interface GreetingProps {
    name: string;
    age?: number;
}

const Greeting: React.FC<GreetingProps> = ({ name, age }) => {
    return (
        <div>
            <h1>Hello, {name}!</h1>
            {age && <p>You are {age} years old</p>}
        </div>
    );
};
```

### useState với TypeScript
```tsx
const [count, setCount] = useState<number>(0);
const [user, setUser] = useState<User | null>(null);
const [items, setItems] = useState<string[]>([]);
```

### Event Handling
```tsx
const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    console.log('Clicked!');
};

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
};
```

## 📝 Bài tập: Xem thư mục exercises/
## 🛠️ Mini Project: Todo App basic
