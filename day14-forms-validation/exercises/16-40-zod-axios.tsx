/**
 * DAY 14 - FORMS & VALIDATION
 * BÀI 16-40: Schema Validation (Zod) & Axios Submit
 */
import React, { useState, FormEvent } from 'react';
import axios from 'axios';
import { z } from 'zod';

// ===== BÀI 16-20: Zod Schema Validation =====

// BÀI 16: Basic Zod Schema
const userSchema = z.object({
    username: z.string()
        .min(3, 'Username must be at least 3 characters')
        .max(20, 'Username must be at most 20 characters'),
    email: z.string()
        .email('Invalid email format'),
    password: z.string()
        .min(6, 'Password must be at least 6 characters')
        .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
        .regex(/[0-9]/, 'Password must contain at least one number'),
    age: z.number()
        .min(18, 'Must be at least 18 years old')
        .max(100, 'Must be at most 100 years old')
        .optional(),
});

type UserFormData = z.infer<typeof userSchema>;

function ZodValidationForm() {
    const [formData, setFormData] = useState<Partial<UserFormData>>({
        username: '',
        email: '',
        password: '',
    });
    const [errors, setErrors] = useState<Record<string, string>>({});

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        
        const result = userSchema.safeParse(formData);
        
        if (!result.success) {
            const fieldErrors: Record<string, string> = {};
            result.error.errors.forEach(err => {
                const field = err.path[0] as string;
                fieldErrors[field] = err.message;
            });
            setErrors(fieldErrors);
        } else {
            setErrors({});
            console.log('Valid data:', result.data);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <input 
                    placeholder="Username"
                    value={formData.username || ''}
                    onChange={e => setFormData(prev => ({ ...prev, username: e.target.value }))}
                />
                {errors.username && <span className="error">{errors.username}</span>}
            </div>
            <div>
                <input 
                    type="email"
                    placeholder="Email"
                    value={formData.email || ''}
                    onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                />
                {errors.email && <span className="error">{errors.email}</span>}
            </div>
            <div>
                <input 
                    type="password"
                    placeholder="Password"
                    value={formData.password || ''}
                    onChange={e => setFormData(prev => ({ ...prev, password: e.target.value }))}
                />
                {errors.password && <span className="error">{errors.password}</span>}
            </div>
            <button type="submit">Submit</button>
        </form>
    );
}

// BÀI 17: Nested Object Validation
const addressSchema = z.object({
    street: z.string().min(1, 'Street is required'),
    city: z.string().min(1, 'City is required'),
    zipCode: z.string().regex(/^\d{5}$/, 'Invalid zip code'),
});

const orderSchema = z.object({
    customerName: z.string().min(1, 'Name is required'),
    email: z.string().email(),
    shippingAddress: addressSchema,
    items: z.array(z.object({
        productId: z.number(),
        quantity: z.number().min(1),
    })).min(1, 'At least one item required'),
});

// BÀI 18: Custom Validation
const registrationSchema = z.object({
    password: z.string().min(6),
    confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
});

// BÀI 19: Conditional Validation
const paymentSchema = z.object({
    paymentMethod: z.enum(['credit_card', 'bank_transfer', 'cash']),
    cardNumber: z.string().optional(),
    bankAccount: z.string().optional(),
}).refine(data => {
    if (data.paymentMethod === 'credit_card' && !data.cardNumber) {
        return false;
    }
    if (data.paymentMethod === 'bank_transfer' && !data.bankAccount) {
        return false;
    }
    return true;
}, {
    message: 'Please provide payment details',
});

// ===== BÀI 21-30: Axios Form Submit =====

// BÀI 21: Basic POST Submit
interface LoginData {
    email: string;
    password: string;
}

function LoginForm() {
    const [formData, setFormData] = useState<LoginData>({ email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const response = await axios.post('https://jsonplaceholder.typicode.com/posts', formData);
            console.log('Login successful:', response.data);
            // Handle success (redirect, store token, etc.)
        } catch (err) {
            if (axios.isAxiosError(err)) {
                setError(err.response?.data?.message || 'Login failed');
            } else {
                setError('An unexpected error occurred');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input 
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                disabled={loading}
            />
            <input 
                type="password"
                placeholder="Password"
                value={formData.password}
                onChange={e => setFormData(prev => ({ ...prev, password: e.target.value }))}
                disabled={loading}
            />
            {error && <div className="error">{error}</div>}
            <button type="submit" disabled={loading}>
                {loading ? 'Logging in...' : 'Login'}
            </button>
        </form>
    );
}

// BÀI 22: Sign Up Form với validation + submit
const signUpSchema = z.object({
    username: z.string().min(3).max(20),
    email: z.string().email(),
    password: z.string().min(8),
    confirmPassword: z.string(),
    acceptTerms: z.literal(true, {
        errorMap: () => ({ message: 'You must accept the terms' }),
    }),
}).refine(data => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
});

type SignUpData = z.infer<typeof signUpSchema>;

function SignUpForm() {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        acceptTerms: false,
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setErrors({});
        setSubmitError(null);

        // Validate
        const result = signUpSchema.safeParse(formData);
        if (!result.success) {
            const fieldErrors: Record<string, string> = {};
            result.error.errors.forEach(err => {
                const field = err.path[0] as string;
                fieldErrors[field] = err.message;
            });
            setErrors(fieldErrors);
            return;
        }

        // Submit
        setLoading(true);
        try {
            await axios.post('https://jsonplaceholder.typicode.com/users', {
                username: formData.username,
                email: formData.email,
                password: formData.password,
            });
            setSuccess(true);
        } catch (err) {
            setSubmitError('Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return <div>Registration successful! Please check your email.</div>;
    }

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <input 
                    placeholder="Username"
                    value={formData.username}
                    onChange={e => setFormData(prev => ({ ...prev, username: e.target.value }))}
                />
                {errors.username && <span className="error">{errors.username}</span>}
            </div>
            <div>
                <input 
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                />
                {errors.email && <span className="error">{errors.email}</span>}
            </div>
            <div>
                <input 
                    type="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={e => setFormData(prev => ({ ...prev, password: e.target.value }))}
                />
                {errors.password && <span className="error">{errors.password}</span>}
            </div>
            <div>
                <input 
                    type="password"
                    placeholder="Confirm Password"
                    value={formData.confirmPassword}
                    onChange={e => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                />
                {errors.confirmPassword && <span className="error">{errors.confirmPassword}</span>}
            </div>
            <div>
                <label>
                    <input 
                        type="checkbox"
                        checked={formData.acceptTerms}
                        onChange={e => setFormData(prev => ({ ...prev, acceptTerms: e.target.checked }))}
                    />
                    I accept the terms and conditions
                </label>
                {errors.acceptTerms && <span className="error">{errors.acceptTerms}</span>}
            </div>
            {submitError && <div className="error">{submitError}</div>}
            <button type="submit" disabled={loading}>
                {loading ? 'Registering...' : 'Sign Up'}
            </button>
        </form>
    );
}

// ===== BÀI 31-40: Debug & Advanced =====

// BÀI 31: Debug - Form không submit
function BuggyForm1() {
    const handleSubmit = (e: FormEvent) => {
        // BUG: Thiếu e.preventDefault()
        console.log('Form submitted');
    };

    return (
        <form onSubmit={handleSubmit}>
            <input placeholder="Name" />
            <button type="submit">Submit</button>
        </form>
    );
}

// BÀI 32: Debug - Input không update
function BuggyForm2() {
    const [value, setValue] = useState('');

    return (
        <input 
            value={value}
            // BUG: Thiếu onChange handler
        />
    );
}

// BÀI 33: Debug - Validation không chạy
function BuggyForm3() {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');

    const validate = () => {
        // BUG: Validate chạy với giá trị cũ
        if (!email.includes('@')) {
            setError('Invalid email');
        }
    };

    return (
        <div>
            <input 
                value={email}
                onChange={e => {
                    setEmail(e.target.value);
                    validate(); // Chạy với email cũ!
                }}
            />
        </div>
    );
}

// BÀI 34-40: Complete form projects
// BÀI 34: Multi-step form wizard
// BÀI 35: Dynamic form fields
// BÀI 36: File upload form
// BÀI 37: Form with async validation (check username exists)
// BÀI 38: Form with debounced validation
// BÀI 39: Form state persistence
// BÀI 40: Complete registration flow

export {
    ZodValidationForm, LoginForm, SignUpForm,
    BuggyForm1, BuggyForm2, BuggyForm3
};
