/**
 * MINI PROJECT: Type-safe Form Builder
 */

// ===== FORM FIELD TYPES =====
interface TextField {
    type: "text";
    name: string;
    label: string;
    placeholder?: string;
    required?: boolean;
    minLength?: number;
    maxLength?: number;
}

interface NumberField {
    type: "number";
    name: string;
    label: string;
    min?: number;
    max?: number;
    required?: boolean;
}

interface EmailField {
    type: "email";
    name: string;
    label: string;
    required?: boolean;
}

interface SelectField {
    type: "select";
    name: string;
    label: string;
    options: { value: string; label: string }[];
    required?: boolean;
}

interface CheckboxField {
    type: "checkbox";
    name: string;
    label: string;
}

type FormField = TextField | NumberField | EmailField | SelectField | CheckboxField;

// ===== FORM VALUE TYPES =====
type FieldValue<F extends FormField> = 
    F extends TextField | EmailField | SelectField ? string :
    F extends NumberField ? number :
    F extends CheckboxField ? boolean :
    never;

// ===== FORM BUILDER CLASS =====
class FormBuilder<T extends Record<string, FormField>> {
    private fields: T;
    private values: { [K in keyof T]?: FieldValue<T[K]> } = {};
    private errors: { [K in keyof T]?: string } = {};
    
    constructor(fields: T) {
        this.fields = fields;
    }
    
    setValue<K extends keyof T>(name: K, value: FieldValue<T[K]>): void {
        this.values[name] = value;
        this.validateField(name);
    }
    
    getValue<K extends keyof T>(name: K): FieldValue<T[K]> | undefined {
        return this.values[name];
    }
    
    getValues(): { [K in keyof T]?: FieldValue<T[K]> } {
        return { ...this.values };
    }
    
    private validateField<K extends keyof T>(name: K): boolean {
        const field = this.fields[name];
        const value = this.values[name];
        
        // Required validation
        if ('required' in field && field.required && !value) {
            this.errors[name] = `${field.label} is required`;
            return false;
        }
        
        // Type-specific validation
        if (field.type === "text" || field.type === "email") {
            const strValue = value as string;
            if (field.type === "text") {
                const textField = field as TextField;
                if (textField.minLength && strValue.length < textField.minLength) {
                    this.errors[name] = `${field.label} must be at least ${textField.minLength} characters`;
                    return false;
                }
                if (textField.maxLength && strValue.length > textField.maxLength) {
                    this.errors[name] = `${field.label} must be at most ${textField.maxLength} characters`;
                    return false;
                }
            }
            if (field.type === "email" && strValue && !strValue.includes("@")) {
                this.errors[name] = `${field.label} must be a valid email`;
                return false;
            }
        }
        
        if (field.type === "number") {
            const numField = field as NumberField;
            const numValue = value as number;
            if (numField.min !== undefined && numValue < numField.min) {
                this.errors[name] = `${field.label} must be at least ${numField.min}`;
                return false;
            }
            if (numField.max !== undefined && numValue > numField.max) {
                this.errors[name] = `${field.label} must be at most ${numField.max}`;
                return false;
            }
        }
        
        delete this.errors[name];
        return true;
    }
    
    validate(): boolean {
        let isValid = true;
        for (const name of Object.keys(this.fields) as (keyof T)[]) {
            if (!this.validateField(name)) {
                isValid = false;
            }
        }
        return isValid;
    }
    
    getErrors(): { [K in keyof T]?: string } {
        return { ...this.errors };
    }
    
    reset(): void {
        this.values = {};
        this.errors = {};
    }
}

// ===== USAGE EXAMPLE =====

// Define form schema
const registrationFormSchema = {
    username: {
        type: "text" as const,
        name: "username",
        label: "Username",
        required: true,
        minLength: 3,
        maxLength: 20
    },
    email: {
        type: "email" as const,
        name: "email",
        label: "Email",
        required: true
    },
    age: {
        type: "number" as const,
        name: "age",
        label: "Age",
        min: 18,
        max: 120
    },
    country: {
        type: "select" as const,
        name: "country",
        label: "Country",
        options: [
            { value: "us", label: "United States" },
            { value: "uk", label: "United Kingdom" },
            { value: "vn", label: "Vietnam" }
        ]
    },
    newsletter: {
        type: "checkbox" as const,
        name: "newsletter",
        label: "Subscribe to newsletter"
    }
};

// Create form
const form = new FormBuilder(registrationFormSchema);

// Set values (type-safe!)
form.setValue("username", "john_doe");
form.setValue("email", "john@example.com");
form.setValue("age", 25);
form.setValue("country", "vn");
form.setValue("newsletter", true);

// form.setValue("username", 123); // Error! Must be string
// form.setValue("age", "25"); // Error! Must be number
// form.setValue("newsletter", "yes"); // Error! Must be boolean

// Validate
if (form.validate()) {
    console.log("Form is valid!");
    console.log("Values:", form.getValues());
} else {
    console.log("Form has errors:", form.getErrors());
}
