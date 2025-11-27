/**
 * DAY 14 - FORMS & VALIDATION
 * BÀI 1-15: Controlled Forms & Basic Validation
 */
import React, { useState, FormEvent, ChangeEvent } from 'react';

// ===== BÀI 1: Controlled Input =====
function ControlledInput() {
    const [value, setValue] = useState('');

    return (
        <div>
            <input 
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Type something..."
            />
            <p>You typed: {value}</p>
        </div>
    );
}

// ===== BÀI 2: Multiple Controlled Inputs =====
interface FormData {
    username: string;
    email: string;
    password: string;
}

function MultipleInputs() {
    const [formData, setFormData] = useState<FormData>({
        username: '',
        email: '',
        password: ''
    });

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input 
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Username"
            />
            <input 
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
            />
            <input 
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
            />
            <button type="submit">Submit</button>
        </form>
    );
}

// ===== BÀI 3: Form Validation - Manual =====
interface ValidationErrors {
    username?: string;
    email?: string;
    password?: string;
}

function FormWithValidation() {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    });
    const [errors, setErrors] = useState<ValidationErrors>({});

    const validate = (): boolean => {
        const newErrors: ValidationErrors = {};

        // Username validation
        if (!formData.username) {
            newErrors.username = 'Username is required';
        } else if (formData.username.length < 3) {
            newErrors.username = 'Username must be at least 3 characters';
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        }

        // Password validation
        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (validate()) {
            console.log('Form is valid:', formData);
        }
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user starts typing
        if (errors[name as keyof ValidationErrors]) {
            setErrors(prev => ({ ...prev, [name]: undefined }));
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <input 
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Username"
                    className={errors.username ? 'error' : ''}
                />
                {errors.username && <span className="error-text">{errors.username}</span>}
            </div>

            <div>
                <input 
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email"
                    className={errors.email ? 'error' : ''}
                />
                {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div>
                <input 
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Password"
                    className={errors.password ? 'error' : ''}
                />
                {errors.password && <span className="error-text">{errors.password}</span>}
            </div>

            <button type="submit">Submit</button>
        </form>
    );
}

// ===== BÀI 4: Email Regex Validation =====
function EmailValidation() {
    const [email, setEmail] = useState('');
    const [isValid, setIsValid] = useState<boolean | null>(null);

    const validateEmail = (email: string): boolean => {
        const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return regex.test(email);
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setEmail(value);
        setIsValid(value ? validateEmail(value) : null);
    };

    return (
        <div>
            <input 
                type="email"
                value={email}
                onChange={handleChange}
                placeholder="Enter email"
            />
            {isValid === true && <span style={{color: 'green'}}>✓ Valid email</span>}
            {isValid === false && <span style={{color: 'red'}}>✗ Invalid email</span>}
        </div>
    );
}

// ===== BÀI 5: Phone Number Validation =====
function PhoneValidation() {
    const [phone, setPhone] = useState('');
    const [error, setError] = useState('');

    // Vietnam phone number regex
    const validatePhone = (phone: string): boolean => {
        const regex = /^(0[3|5|7|8|9])+([0-9]{8})$/;
        return regex.test(phone);
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace(/\D/g, ''); // Only numbers
        setPhone(value);
        
        if (value && !validatePhone(value)) {
            setError('Invalid Vietnamese phone number');
        } else {
            setError('');
        }
    };

    return (
        <div>
            <input 
                type="tel"
                value={phone}
                onChange={handleChange}
                placeholder="0912345678"
                maxLength={10}
            />
            {error && <span style={{color: 'red'}}>{error}</span>}
        </div>
    );
}

// ===== BÀI 6: Password Strength Checker =====
function PasswordStrength() {
    const [password, setPassword] = useState('');
    
    const getStrength = (pwd: string): { score: number; label: string; color: string } => {
        let score = 0;
        
        if (pwd.length >= 8) score++;
        if (pwd.length >= 12) score++;
        if (/[a-z]/.test(pwd)) score++;
        if (/[A-Z]/.test(pwd)) score++;
        if (/[0-9]/.test(pwd)) score++;
        if (/[^a-zA-Z0-9]/.test(pwd)) score++;

        if (score <= 2) return { score, label: 'Weak', color: 'red' };
        if (score <= 4) return { score, label: 'Medium', color: 'orange' };
        return { score, label: 'Strong', color: 'green' };
    };

    const strength = getStrength(password);

    return (
        <div>
            <input 
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter password"
            />
            {password && (
                <div>
                    <div style={{
                        width: `${(strength.score / 6) * 100}%`,
                        height: '5px',
                        backgroundColor: strength.color,
                        transition: 'all 0.3s'
                    }} />
                    <span style={{color: strength.color}}>{strength.label}</span>
                </div>
            )}
        </div>
    );
}

// ===== BÀI 7: Confirm Password =====
function ConfirmPassword() {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [match, setMatch] = useState<boolean | null>(null);

    const handleConfirmChange = (e: ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setConfirmPassword(value);
        setMatch(value === password);
    };

    return (
        <div>
            <input 
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Password"
            />
            <input 
                type="password"
                value={confirmPassword}
                onChange={handleConfirmChange}
                placeholder="Confirm Password"
            />
            {match === true && <span style={{color: 'green'}}>✓ Passwords match</span>}
            {match === false && <span style={{color: 'red'}}>✗ Passwords don't match</span>}
        </div>
    );
}

// ===== BÀI 8-10: Select, Checkbox, Radio =====
function SelectInput() {
    const [selected, setSelected] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!selected) {
            setError('Please select an option');
        } else {
            console.log('Selected:', selected);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <select value={selected} onChange={e => { setSelected(e.target.value); setError(''); }}>
                <option value="">-- Select --</option>
                <option value="option1">Option 1</option>
                <option value="option2">Option 2</option>
                <option value="option3">Option 3</option>
            </select>
            {error && <span style={{color: 'red'}}>{error}</span>}
            <button type="submit">Submit</button>
        </form>
    );
}

function CheckboxInput() {
    const [checked, setChecked] = useState<string[]>([]);
    const [error, setError] = useState('');

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { value, checked: isChecked } = e.target;
        setChecked(prev => 
            isChecked 
                ? [...prev, value]
                : prev.filter(item => item !== value)
        );
        setError('');
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (checked.length === 0) {
            setError('Please select at least one option');
        } else {
            console.log('Checked:', checked);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            {['React', 'Vue', 'Angular'].map(item => (
                <label key={item}>
                    <input 
                        type="checkbox"
                        value={item}
                        checked={checked.includes(item)}
                        onChange={handleChange}
                    />
                    {item}
                </label>
            ))}
            {error && <span style={{color: 'red'}}>{error}</span>}
            <button type="submit">Submit</button>
        </form>
    );
}

function RadioInput() {
    const [selected, setSelected] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!selected) {
            setError('Please select an option');
        } else {
            console.log('Selected:', selected);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            {['Male', 'Female', 'Other'].map(item => (
                <label key={item}>
                    <input 
                        type="radio"
                        name="gender"
                        value={item}
                        checked={selected === item}
                        onChange={e => { setSelected(e.target.value); setError(''); }}
                    />
                    {item}
                </label>
            ))}
            {error && <span style={{color: 'red'}}>{error}</span>}
            <button type="submit">Submit</button>
        </form>
    );
}

// ===== BÀI 11-15: Real-time Validation =====
function RealTimeValidation() {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [touched, setTouched] = useState<Record<string, boolean>>({});

    const validateField = (name: string, value: string): string => {
        switch (name) {
            case 'username':
                if (!value) return 'Username is required';
                if (value.length < 3) return 'Username must be at least 3 characters';
                return '';
            case 'email':
                if (!value) return 'Email is required';
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Invalid email';
                return '';
            case 'password':
                if (!value) return 'Password is required';
                if (value.length < 6) return 'Password must be at least 6 characters';
                return '';
            default:
                return '';
        }
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        
        // Validate on change if field was touched
        if (touched[name]) {
            setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
        }
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setTouched(prev => ({ ...prev, [name]: true }));
        setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
    };

    return (
        <form>
            {['username', 'email', 'password'].map(field => (
                <div key={field}>
                    <input 
                        name={field}
                        type={field === 'password' ? 'password' : field === 'email' ? 'email' : 'text'}
                        value={formData[field as keyof typeof formData]}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                        style={{ borderColor: touched[field] && errors[field] ? 'red' : '' }}
                    />
                    {touched[field] && errors[field] && (
                        <span style={{color: 'red', fontSize: '12px'}}>{errors[field]}</span>
                    )}
                </div>
            ))}
        </form>
    );
}

export {
    ControlledInput, MultipleInputs, FormWithValidation,
    EmailValidation, PhoneValidation, PasswordStrength,
    ConfirmPassword, SelectInput, CheckboxInput, RadioInput,
    RealTimeValidation
};
