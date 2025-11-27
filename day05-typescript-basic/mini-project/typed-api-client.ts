/**
 * MINI PROJECT: Typed API Client
 * Sử dụng TypeScript với Axios
 */

import axios, { AxiosInstance, AxiosResponse } from 'axios';

// ===== TYPE DEFINITIONS =====
interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;
    website: string;
}

interface Post {
    id: number;
    userId: number;
    title: string;
    body: string;
}

interface Comment {
    id: number;
    postId: number;
    name: string;
    email: string;
    body: string;
}

// API Response wrapper
interface ApiResponse<T> {
    data: T;
    status: number;
    message?: string;
}

// ===== API CLIENT CLASS =====
class ApiClient {
    private client: AxiosInstance;
    
    constructor(baseURL: string) {
        this.client = axios.create({
            baseURL,
            timeout: 10000,
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        this.setupInterceptors();
    }
    
    private setupInterceptors(): void {
        // Request interceptor
        this.client.interceptors.request.use(
            (config) => {
                console.log(`[${config.method?.toUpperCase()}] ${config.url}`);
                return config;
            },
            (error) => Promise.reject(error)
        );
        
        // Response interceptor
        this.client.interceptors.response.use(
            (response) => response,
            (error) => {
                console.error('API Error:', error.message);
                return Promise.reject(error);
            }
        );
    }
    
    // Generic GET method
    async get<T>(url: string): Promise<T> {
        const response: AxiosResponse<T> = await this.client.get(url);
        return response.data;
    }
    
    // Generic POST method
    async post<T, D>(url: string, data: D): Promise<T> {
        const response: AxiosResponse<T> = await this.client.post(url, data);
        return response.data;
    }
    
    // Generic PUT method
    async put<T, D>(url: string, data: D): Promise<T> {
        const response: AxiosResponse<T> = await this.client.put(url, data);
        return response.data;
    }
    
    // Generic DELETE method
    async delete<T>(url: string): Promise<T> {
        const response: AxiosResponse<T> = await this.client.delete(url);
        return response.data;
    }
}

// ===== SERVICE CLASSES =====
class UserService {
    constructor(private api: ApiClient) {}
    
    async getAll(): Promise<User[]> {
        return this.api.get<User[]>('/users');
    }
    
    async getById(id: number): Promise<User> {
        return this.api.get<User>(`/users/${id}`);
    }
    
    async create(user: Omit<User, 'id'>): Promise<User> {
        return this.api.post<User, Omit<User, 'id'>>('/users', user);
    }
}

class PostService {
    constructor(private api: ApiClient) {}
    
    async getAll(): Promise<Post[]> {
        return this.api.get<Post[]>('/posts');
    }
    
    async getByUser(userId: number): Promise<Post[]> {
        return this.api.get<Post[]>(`/posts?userId=${userId}`);
    }
    
    async create(post: Omit<Post, 'id'>): Promise<Post> {
        return this.api.post<Post, Omit<Post, 'id'>>('/posts', post);
    }
}

// ===== MAIN =====
async function main() {
    const api = new ApiClient('https://jsonplaceholder.typicode.com');
    const userService = new UserService(api);
    const postService = new PostService(api);
    
    console.log("=== Typed API Client Demo ===\n");
    
    // Get users - fully typed!
    const users = await userService.getAll();
    console.log(`Found ${users.length} users`);
    console.log("First user:", users[0].name);
    
    // Get posts by user
    const posts = await postService.getByUser(1);
    console.log(`\nUser 1 has ${posts.length} posts`);
    console.log("First post title:", posts[0].title);
}

main().catch(console.error);
