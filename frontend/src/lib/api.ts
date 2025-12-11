const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1';

class ApiClient {
  private getToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token');
    }
    return null;
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const token = this.getToken();
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'An error occurred' }));
      throw new Error(error.error || error.errors?.join(', ') || 'An error occurred');
    }

    if (response.status === 204) {
      return {} as T;
    }

    return response.json();
  }

  // Auth
  async login(username: string, password: string) {
    return this.request<{ token: string; user: User }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
  }

  async register(username: string, password: string) {
    return this.request<{ token: string; user: User }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
  }

  async getMe() {
    return this.request<User>('/auth/me');
  }

  // Categories
  async getCategories() {
    return this.request<Category[]>('/categories');
  }

  async getCategory(id: number) {
    return this.request<Category & { products: Product[] }>(`/categories/${id}`);
  }

  async createCategory(data: Partial<Category>) {
    return this.request<Category>('/categories', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateCategory(id: number, data: Partial<Category>) {
    return this.request<Category>(`/categories/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  }

  async deleteCategory(id: number) {
    return this.request<void>(`/categories/${id}`, { method: 'DELETE' });
  }

  // Products
  async getProducts(categoryId?: number, search?: string) {
    const params = new URLSearchParams();
    if (categoryId) params.append('category_id', categoryId.toString());
    if (search) params.append('search', search);
    const query = params.toString() ? `?${params.toString()}` : '';
    return this.request<Product[]>(`/products${query}`);
  }

  async getProduct(id: number) {
    return this.request<Product>(`/products/${id}`);
  }

  async createProduct(data: Partial<Product>) {
    return this.request<Product>('/products', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateProduct(id: number, data: Partial<Product>) {
    return this.request<Product>(`/products/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  }

  async deleteProduct(id: number) {
    return this.request<void>(`/products/${id}`, { method: 'DELETE' });
  }

  // Cart
  async getCart() {
    return this.request<Cart>('/cart');
  }

  async addToCart(productId: number, quantity: number = 1) {
    return this.request<Cart>('/cart/add', {
      method: 'POST',
      body: JSON.stringify({ product_id: productId, quantity }),
    });
  }

  async updateCartItem(itemId: number, quantity: number) {
    return this.request<Cart>(`/cart/items/${itemId}`, {
      method: 'PATCH',
      body: JSON.stringify({ quantity }),
    });
  }

  async removeFromCart(itemId: number) {
    return this.request<Cart>(`/cart/items/${itemId}`, { method: 'DELETE' });
  }

  async clearCart() {
    return this.request<Cart>('/cart/clear', { method: 'DELETE' });
  }

  // Favorites
  async getFavorites() {
    return this.request<{ id: number; product: Product }[]>('/favorites');
  }

  async addFavorite(productId: number) {
    return this.request<{ id: number; product_id: number }>('/favorites', {
      method: 'POST',
      body: JSON.stringify({ product_id: productId }),
    });
  }

  async removeFavorite(productId: number) {
    return this.request<void>(`/favorites/${productId}`, { method: 'DELETE' });
  }

  async checkFavorite(productId: number) {
    return this.request<{ is_favorite: boolean }>(`/favorites/check/${productId}`);
  }

  // Contact
  async sendContactMessage(data: { name: string; subject: string; message: string }) {
    return this.request<{ message: string }>('/contact', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getContactMessages() {
    return this.request<ContactMessage[]>('/contact');
  }

  async deleteContactMessage(id: number) {
    return this.request<void>(`/contact/${id}`, { method: 'DELETE' });
  }

  // Admin
  async getAdminDashboard() {
    return this.request<AdminDashboard>('/admin/dashboard');
  }

  async getAdminUsers() {
    return this.request<AdminUser[]>('/admin/users');
  }

  async updateUserRole(userId: number, role: string) {
    return this.request<AdminUser>(`/admin/users/${userId}`, {
      method: 'PATCH',
      body: JSON.stringify({ role }),
    });
  }

  async deleteUser(userId: number) {
    return this.request<void>(`/admin/users/${userId}`, { method: 'DELETE' });
  }
}

export const api = new ApiClient();

// Types
export interface User {
  id: number;
  username: string;
  role: 'user' | 'admin';
}

export interface Category {
  id: number;
  name: string;
  description: string;
  image_url: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image_url: string;
  stock: number;
  eco_rating: number;
  category_id: number;
  category: { id: number; name: string };
}

export interface CartItem {
  id: number;
  quantity: number;
  product: {
    id: number;
    name: string;
    price: number;
    image_url: string;
  };
}

export interface Cart {
  id: number;
  items: CartItem[];
  total: number;
  items_count: number;
}

export interface ContactMessage {
  id: number;
  name: string;
  subject: string;
  message: string;
  created_at: string;
}

export interface AdminUser {
  id: number;
  username: string;
  role: string;
  created_at: string;
}

export interface AdminDashboard {
  stats: {
    total_users: number;
    total_products: number;
    total_categories: number;
    total_messages: number;
  };
  recent_users: AdminUser[];
  recent_messages: ContactMessage[];
}
