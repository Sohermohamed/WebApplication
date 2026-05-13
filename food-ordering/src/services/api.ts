export type ApiCategory = {
  id: number;
  nameEn: string;
  nameAr: string;
  descriptionEn?: string;
  descriptionAr?: string;
};

export type ApiFoodItem = {
  id: number;
  nameEn: string;
  nameAr: string;
  descriptionEn?: string;
  descriptionAr?: string;
  price: number;
  imageUrl?: string;
  categoryId: number;
  categoryNameEn: string;
  categoryNameAr: string;
};

export type ApiCartItem = {
  id: number;
  foodItemId: number;
  foodItemName: string;
  price: number;
  quantity: number;
  total: number;
};

export type ApiOrderItem = {
  id: number;
  foodItemId: number;
  foodItemName: string;
  priceAtTime: number;
  quantity: number;
};

export type ApiOrder = {
  id: number;
  userId: string;
  totalAmount: number;
  status: string;
  paymentMethod: string;
  deliveryAddress: string;
  phoneNumber: string;
  createdAt: string;
  items: ApiOrderItem[];
};

export type AuthResponse = {
  token: string;
  email: string;
  role: string;
};

export type AuthRequest = {
  email: string;
  password: string;
  role?: string;
};

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5023/api';

const authTokenKey = 'tabkha-auth-token';

function getAuthToken() {
  return window.localStorage.getItem(authTokenKey);
}

function authHeaders(): Record<string, string> {
  const token = getAuthToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function fetchJson<T>(url: string, options: RequestInit = {}): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  const response = await fetch(url, { ...options, headers });
  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    const message = data?.message || response.statusText || 'Request failed';
    throw new Error(message);
  }

  return data as T;
}

export const api = {
  login: (email: string, password: string) =>
    fetchJson<AuthResponse>(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  register: (fullName: string, phoneNumber: string, email: string, password: string, role?: string) =>
    fetchJson<AuthResponse>(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      body: JSON.stringify({ fullName, phoneNumber, email, password, role }),
    }),

  getCategories: () =>
    fetchJson<ApiCategory[]>(`${API_BASE_URL}/menu/categories`),

  getMenuItems: () =>
    fetchJson<ApiFoodItem[]>(`${API_BASE_URL}/menu/items`),

  getCart: () =>
    fetchJson<ApiCartItem[]>(`${API_BASE_URL}/cart`, {
      headers: authHeaders(),
    }),

  addToCart: (foodItemId: number, quantity = 1) =>
    fetchJson<{ message: string }>(`${API_BASE_URL}/cart`, {
      method: 'POST',
      headers: { ...authHeaders() },
      body: JSON.stringify({ foodItemId, quantity }),
    }),

  updateCartItem: (cartItemId: number, quantity: number) =>
    fetchJson<{ message: string }>(`${API_BASE_URL}/cart/${cartItemId}`, {
      method: 'PUT',
      headers: { ...authHeaders() },
      body: JSON.stringify({ quantity }),
    }),

  removeCartItem: (cartItemId: number) =>
    fetchJson<{ message: string }>(`${API_BASE_URL}/cart/${cartItemId}`, {
      method: 'DELETE',
      headers: { ...authHeaders() },
    }),

  clearCart: () =>
    fetchJson<{ message: string }>(`${API_BASE_URL}/cart/clear`, {
      method: 'DELETE',
      headers: { ...authHeaders() },
    }),

  placeOrder: (paymentMethod: string, deliveryAddress: string, phoneNumber: string) =>
    fetchJson<ApiOrder>(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: { ...authHeaders() },
      body: JSON.stringify({ paymentMethod, deliveryAddress, phoneNumber }),
    }),

  getMyOrders: () =>
    fetchJson<ApiOrder[]>(`${API_BASE_URL}/orders`, {
      headers: authHeaders(),
    }),

  getOrderById: (orderId: number) =>
    fetchJson<ApiOrder>(`${API_BASE_URL}/orders/${orderId}`, {
      headers: authHeaders(),
    }),

  getAllOrders: () =>
    fetchJson<ApiOrder[]>(`${API_BASE_URL}/admin/orders`, {
      headers: authHeaders(),
    }),

  updateOrderStatus: (orderId: number, status: string) =>
    fetchJson<void>(`${API_BASE_URL}/admin/orders/${orderId}/status`, {
      method: 'PUT',
      headers: { ...authHeaders() },
      body: JSON.stringify({ status }),
    }),

  createCategory: (nameEn: string, nameAr: string) =>
    fetchJson<ApiCategory>(`${API_BASE_URL}/admin/categories`, {
      method: 'POST',
      headers: { ...authHeaders() },
      body: JSON.stringify({ nameEn, nameAr }),
    }),

  createMenuItem: (item: {
    nameEn: string;
    nameAr: string;
    descEn?: string;
    descAr?: string;
    price: number;
    imageUrl?: string;
    categoryId: number;
  }) =>
    fetchJson<ApiFoodItem>(`${API_BASE_URL}/admin/items`, {
      method: 'POST',
      headers: { ...authHeaders() },
      body: JSON.stringify({
        nameEn: item.nameEn,
        nameAr: item.nameAr,
        descriptionEn: item.descEn,
        descriptionAr: item.descAr,
        price: item.price,
        categoryId: item.categoryId,
        imageUrl: item.imageUrl,
      }),
    }),

  updateMenuItem: (id: number, item: {
    nameEn: string;
    nameAr: string;
    descEn?: string;
    descAr?: string;
    price: number;
    imageUrl?: string;
    categoryId: number;
  }) =>
    fetchJson<void>(`${API_BASE_URL}/admin/items/${id}`, {
      method: 'PUT',
      headers: { ...authHeaders() },
      body: JSON.stringify({
        nameEn: item.nameEn,
        nameAr: item.nameAr,
        descriptionEn: item.descEn,
        descriptionAr: item.descAr,
        price: item.price,
        categoryId: item.categoryId,
        imageUrl: item.imageUrl,
      }),
    }),

  deleteMenuItem: (id: number) =>
    fetchJson<void>(`${API_BASE_URL}/admin/items/${id}`, {
      method: 'DELETE',
      headers: { ...authHeaders() },
    }),
};
