# Ngày 14 - Forms & Validation (09/12/2025)

## 🎯 Mục tiêu:
- Controlled forms
- Validation (Zod/Yup)
- Axios POST submit

## 📚 Lý thuyết

### Controlled Form
```tsx
const [formData, setFormData] = useState({
    email: '',
    password: ''
});

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
        ...prev,
        [e.target.name]: e.target.value
    }));
};
```

### Zod Validation
```tsx
import { z } from 'zod';

const loginSchema = z.object({
    email: z.string().email('Invalid email'),
    password: z.string().min(6, 'Min 6 characters')
});
```

## 📝 Bài tập: Xem thư mục exercises/
## 🛠️ Mini Project: Sign-up/Login form
