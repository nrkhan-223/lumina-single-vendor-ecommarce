import axios, { AxiosRequestConfig } from 'axios';

const API_BASE_URL = (import.meta as any).env.VITE_API_URL || 'http://localhost:8000/api/v1';

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export class ApiClient {
  private static async request<T>(config: AxiosRequestConfig): Promise<any> {
    try {
      const response = await axiosInstance.request(config);
      return response.data;
    } catch (error: any) {
      if (error.response && error.response.data) {
        throw new Error(error.response.data.detail || 'API request failed');
      }
      throw new Error(error.message || 'API request failed');
    }
  }

  // --- Auth ---
  static async login(email: string, password: string) {
    const formData = new URLSearchParams();
    formData.append('username', email);
    formData.append('password', password);

    try {
      const response = await axios.post(`${API_BASE_URL}/auth/login`, formData, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      });
      const data = response.data;
      localStorage.setItem('access_token', data.access_token);
      return data;
    } catch (error: any) {
      if (error.response && error.response.data) {
        throw new Error(error.response.data.detail || 'Login failed');
      }
      throw new Error(error.message || 'Login failed');
    }
  }

  static async register(email: string, password: string, firstName?: string, lastName?: string) {
    return this.request({
      url: '/auth/register',
      method: 'POST',
      data: { email, password, first_name: firstName, last_name: lastName }
    });
  }

  static logout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('isAuthenticated');
  }

  // --- Admin Auth ---
  static async adminLogin(email: string, password: string) {
    const formData = new URLSearchParams();
    formData.append('username', email);
    formData.append('password', password);

    try {
      let response;
      try {
        response = await axios.post(`${API_BASE_URL}/auth/admin/login`, formData, {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        });
      } catch (adminErr: any) {
        if (adminErr.response && adminErr.response.status === 404) {
          response = await axios.post(`${API_BASE_URL}/auth/login`, formData, {
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded',
            },
          });
        } else {
          throw adminErr;
        }
      }

      const data = response.data;
      if (data.access_token) {
        localStorage.setItem('access_token', data.access_token);
        localStorage.setItem('admin_token', data.access_token);
        localStorage.setItem('isAdminAuthenticated', 'true');
      }
      return data;
    } catch (error: any) {
      if (error.response && error.response.data) {
        throw new Error(error.response.data.detail || 'Admin login failed');
      }
      throw new Error(error.message || 'Admin login failed');
    }
  }

  static adminLogout() {
    localStorage.removeItem('isAdminAuthenticated');
    localStorage.removeItem('admin_token');
  }

  // --- Users ---
  static async getMe() {
    return this.request({ url: '/users/me' });
  }

  static async updateMe(data: { first_name?: string, last_name?: string }) {
    return this.request({
      url: '/users/me',
      method: 'PUT',
      data
    });
  }

  static async getAddresses() {
    return this.request({ url: '/users/me/addresses' });
  }

  static async createAddress(data: any) {
    return this.request({
      url: '/users/me/addresses',
      method: 'POST',
      data
    });
  }

  // --- Catalog ---
  static async getProducts(category?: string) {
    const url = category ? `/products?category=${encodeURIComponent(category)}` : '/products';
    return this.request({ url });
  }

  static async getProduct(id: string) {
    return this.request({ url: `/products/${id}` });
  }
  
  static async createProduct(data: any) {
    return this.request({
      url: '/products',
      method: 'POST',
      data
    });
  }

  static async updateProduct(id: string, data: any) {
    return this.request({
      url: `/products/${id}`,
      method: 'PUT',
      data
    });
  }

  static async deleteProduct(id: string) {
    return this.request({
      url: `/products/${id}`,
      method: 'DELETE'
    });
  }

  static async getCategories() {
    return this.request({ url: '/categories' });
  }

  static async getBanners() {
    return this.request({ url: '/banners' });
  }

  // --- Orders ---
  static async createOrder(data: any) {
    return this.request({
      url: '/orders/checkout',
      method: 'POST',
      data
    });
  }

  static async getMyOrders() {
    return this.request({ url: '/orders/me' });
  }

  // --- Admin Endpoints ---
  static async adminGetAllUsers() {
    return this.request({ url: '/users/admin' });
  }

  static async adminGetAllOrders() {
    return this.request({ url: '/orders/admin' });
  }

  static async adminUpdateOrderStatus(orderId: string, status: string) {
    return this.request({
      url: `/orders/${orderId}/status`,
      method: 'PATCH',
      data: { status }
    });
  }

  // --- Chat ---
  static async getConversations() {
    return this.request({ url: '/chat/conversations' });
  }

  static async getMessages(conversationId: string) {
    return this.request({ url: `/chat/conversations/${conversationId}/messages` });
  }
}
