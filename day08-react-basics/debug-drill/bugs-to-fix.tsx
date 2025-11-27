// Day 8 - Debug Drill: Tìm và sửa lỗi

// 🐛 BUG 1: Component không re-render khi state thay đổi
const Counter1 = () => {
    let count = 0;
    
    const increment = () => {
        count = count + 1;
        console.log(count);
    };
    
    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={increment}>+</button>
        </div>
    );
};


// 🐛 BUG 2: State bị mất giá trị cũ
const Counter2 = () => {
    const [count, setCount] = useState(0);
    
    const incrementThree = () => {
        setCount(count + 1);
        setCount(count + 1);
        setCount(count + 1);
    };
    
    return <button onClick={incrementThree}>+3</button>;
};


// 🐛 BUG 3: Infinite loop
const InfiniteLoop = () => {
    const [data, setData] = useState([]);
    
    useEffect(() => {
        setData([1, 2, 3]);
    });
    
    return <div>{data.length}</div>;
};


// 🐛 BUG 4: Event handler không hoạt động
const Button1 = () => {
    const handleClick = (message) => {
        alert(message);
    };
    
    return <button onClick={handleClick('Hello')}>Click me</button>;
};


// 🐛 BUG 5: List không render đúng
const List1 = () => {
    const items = ['a', 'b', 'c'];
    
    return (
        <ul>
            {items.map(item => <li>{item}</li>)}
        </ul>
    );
};


// 🐛 BUG 6: State update không reflect
const Form1 = () => {
    const [user, setUser] = useState({ name: '', email: '' });
    
    const handleChange = (e) => {
        user.name = e.target.value;
        setUser(user);
    };
    
    return <input value={user.name} onChange={handleChange} />;
};


// 🐛 BUG 7: Filter không hoạt động
const FilteredList = () => {
    const [items, setItems] = useState(['apple', 'banana', 'cherry']);
    const [search, setSearch] = useState('');
    
    const filteredItems = items.filter(item => item.includes(search));
    
    const addItem = () => {
        items.push('new item');
        setItems(items);
    };
    
    return <div>{/* ... */}</div>;
};


// 🐛 BUG 8: TypeScript type error
interface Props {
    name: string;
    age: number;
}

const UserCard = (props: Props) => {
    return (
        <div>
            <h1>{props.name}</h1>
            <p>{props.age}</p>
            <p>{props.email}</p>
        </div>
    );
};

