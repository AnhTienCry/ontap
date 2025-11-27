// Day 8 - Đáp án tham khảo

import React, { useState, useEffect } from 'react';

// =============================================
// BÀI 01: Hello Component
// =============================================
interface HelloProps {
    name: string;
}

const Hello: React.FC<HelloProps> = ({ name }) => {
    return <h1>Hello, {name}!</h1>;
};


// =============================================
// BÀI 02: User Card
// =============================================
interface UserCardProps {
    name: string;
    email: string;
    age?: number;
}

const UserCard: React.FC<UserCardProps> = ({ name, email, age }) => {
    return (
        <div className="user-card">
            <h2>{name}</h2>
            <p>{email}</p>
            {age && <p>Age: {age}</p>}
        </div>
    );
};


// =============================================
// BÀI 07: Counter với useState
// =============================================
const Counter: React.FC = () => {
    const [count, setCount] = useState(0);

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(c => c - 1)}>-</button>
            <button onClick={() => setCount(c => c + 1)}>+</button>
        </div>
    );
};


// =============================================
// BÀI 16: Array State - TodoList
// =============================================
interface Todo {
    id: number;
    text: string;
}

const TodoList: React.FC = () => {
    const [items, setItems] = useState<Todo[]>([]);
    const [input, setInput] = useState('');

    const addItem = () => {
        if (input.trim()) {
            setItems(prev => [...prev, { id: Date.now(), text: input }]);
            setInput('');
        }
    };

    const removeItem = (id: number) => {
        setItems(prev => prev.filter(item => item.id !== id));
    };

    return (
        <div>
            <input 
                value={input} 
                onChange={e => setInput(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && addItem()}
            />
            <button onClick={addItem}>Add</button>
            <ul>
                {items.map(item => (
                    <li key={item.id}>
                        {item.text}
                        <button onClick={() => removeItem(item.id)}>X</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};


// =============================================
// MINI PROJECT: Todo App Complete
// =============================================
interface TodoItem {
    id: number;
    text: string;
    completed: boolean;
}

const TodoAppComplete: React.FC = () => {
    const [todos, setTodos] = useState<TodoItem[]>([]);
    const [inputValue, setInputValue] = useState('');
    const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

    const addTodo = () => {
        if (inputValue.trim()) {
            setTodos(prev => [
                ...prev,
                { id: Date.now(), text: inputValue, completed: false }
            ]);
            setInputValue('');
        }
    };

    const toggleTodo = (id: number) => {
        setTodos(prev =>
            prev.map(todo =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        );
    };

    const deleteTodo = (id: number) => {
        setTodos(prev => prev.filter(todo => todo.id !== id));
    };

    const filteredTodos = todos.filter(todo => {
        if (filter === 'active') return !todo.completed;
        if (filter === 'completed') return todo.completed;
        return true;
    });

    return (
        <div className="todo-app">
            <h1>Todo App</h1>
            
            <div className="input-section">
                <input
                    value={inputValue}
                    onChange={e => setInputValue(e.target.value)}
                    onKeyPress={e => e.key === 'Enter' && addTodo()}
                    placeholder="Add new todo..."
                />
                <button onClick={addTodo}>Add</button>
            </div>

            <div className="filters">
                <button 
                    className={filter === 'all' ? 'active' : ''} 
                    onClick={() => setFilter('all')}
                >
                    All
                </button>
                <button 
                    className={filter === 'active' ? 'active' : ''} 
                    onClick={() => setFilter('active')}
                >
                    Active
                </button>
                <button 
                    className={filter === 'completed' ? 'active' : ''} 
                    onClick={() => setFilter('completed')}
                >
                    Completed
                </button>
            </div>

            <ul className="todo-list">
                {filteredTodos.map(todo => (
                    <li key={todo.id} className={todo.completed ? 'completed' : ''}>
                        <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => toggleTodo(todo.id)}
                        />
                        <span>{todo.text}</span>
                        <button onClick={() => deleteTodo(todo.id)}>Delete</button>
                    </li>
                ))}
            </ul>

            <div className="stats">
                <p>Total: {todos.length}</p>
                <p>Active: {todos.filter(t => !t.completed).length}</p>
                <p>Completed: {todos.filter(t => t.completed).length}</p>
            </div>
        </div>
    );
};


// =============================================
// DEBUG FIXES
// =============================================

// Bug 1 Fix: Sử dụng useState thay vì let
const Counter1Fixed = () => {
    const [count, setCount] = useState(0);
    
    const increment = () => {
        setCount(c => c + 1);
    };
    
    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={increment}>+</button>
        </div>
    );
};

// Bug 2 Fix: Sử dụng functional update
const Counter2Fixed = () => {
    const [count, setCount] = useState(0);
    
    const incrementThree = () => {
        setCount(c => c + 1);
        setCount(c => c + 1);
        setCount(c => c + 1);
    };
    
    return <button onClick={incrementThree}>+3</button>;
};

// Bug 3 Fix: Thêm dependency array rỗng
const NoInfiniteLoop = () => {
    const [data, setData] = useState<number[]>([]);
    
    useEffect(() => {
        setData([1, 2, 3]);
    }, []); // Thêm []
    
    return <div>{data.length}</div>;
};

// Bug 4 Fix: Wrap trong arrow function
const Button1Fixed = () => {
    const handleClick = (message: string) => {
        alert(message);
    };
    
    return <button onClick={() => handleClick('Hello')}>Click me</button>;
};

// Bug 5 Fix: Thêm key prop
const List1Fixed = () => {
    const items = ['a', 'b', 'c'];
    
    return (
        <ul>
            {items.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
    );
};

// Bug 6 Fix: Tạo object mới
const Form1Fixed = () => {
    const [user, setUser] = useState({ name: '', email: '' });
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setUser({ ...user, name: e.target.value });
    };
    
    return <input value={user.name} onChange={handleChange} />;
};

// Bug 7 Fix: Tạo array mới
const FilteredListFixed = () => {
    const [items, setItems] = useState(['apple', 'banana', 'cherry']);
    const [search, setSearch] = useState('');
    
    const filteredItems = items.filter(item => item.includes(search));
    
    const addItem = () => {
        setItems([...items, 'new item']); // Spread operator
    };
    
    return <div>{/* ... */}</div>;
};

// Bug 8 Fix: Update interface
interface UserCardPropsFixed {
    name: string;
    age: number;
    email?: string; // Thêm optional email
}

export {
    Hello,
    UserCard,
    Counter,
    TodoList,
    TodoAppComplete
};
