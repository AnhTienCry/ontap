// Day 8 Mini Project: Todo App Basic
import React, { useState } from 'react';

interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

// TODO: Hoàn thành component TodoApp
// Requirements:
// 1. Hiển thị danh sách todos
// 2. Input để thêm todo mới
// 3. Button để toggle completed
// 4. Button để xóa todo
// 5. Filter: All / Active / Completed

const TodoApp: React.FC = () => {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [inputValue, setInputValue] = useState('');
    const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

    // TODO: Implement addTodo
    const addTodo = () => {
        // Code ở đây
    };

    // TODO: Implement toggleTodo
    const toggleTodo = (id: number) => {
        // Code ở đây
    };

    // TODO: Implement deleteTodo
    const deleteTodo = (id: number) => {
        // Code ở đây
    };

    // TODO: Implement filteredTodos
    const filteredTodos = todos;

    return (
        <div className="todo-app">
            <h1>Todo App</h1>
            
            {/* Input Section */}
            <div className="input-section">
                {/* TODO: Add input and button */}
            </div>

            {/* Filter Buttons */}
            <div className="filters">
                {/* TODO: Add filter buttons */}
            </div>

            {/* Todo List */}
            <ul className="todo-list">
                {/* TODO: Render todos */}
            </ul>

            {/* Stats */}
            <div className="stats">
                {/* TODO: Show count */}
            </div>
        </div>
    );
};

export default TodoApp;
