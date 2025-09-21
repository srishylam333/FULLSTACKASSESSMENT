import axios from 'axios';


const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  withCredentials: true,
});

// Attach JWT token if present
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers = config.headers || {};
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Generic error handler
const handleError = (error: any) => {
  if (error.response) {
    throw error.response.data;
  } else if (error.request) {
    throw new Error('No response from server');
  } else {
    throw error;
  }
};

// Drivers
export const getDrivers = async () => {
  try {
    const res = await api.get('/drivers');
    return res.data;
  } catch (e) { handleError(e); }
};
export const createDriver = async (data: any) => {
  try {
    const res = await api.post('/drivers', data);
    return res.data;
  } catch (e) { handleError(e); }
};
export const updateDriver = async (id: string, data: any) => {
  try {
    const res = await api.put(`/drivers/${id}`, data);
    return res.data;
  } catch (e) { handleError(e); }
};
export const deleteDriver = async (id: string) => {
  try {
    const res = await api.delete(`/drivers/${id}`);
    return res.data;
  } catch (e) { handleError(e); }
};

// Routes
export const getRoutes = async () => {
  try {
    const res = await api.get('/routes');
    return res.data;
  } catch (e) { handleError(e); }
};
export const createRoute = async (data: any) => {
  try {
    const res = await api.post('/routes', data);
    return res.data;
  } catch (e) { handleError(e); }
};
export const updateRoute = async (id: string, data: any) => {
  try {
    const res = await api.put(`/routes/${id}`, data);
    return res.data;
  } catch (e) { handleError(e); }
};
export const deleteRoute = async (id: string) => {
  try {
    const res = await api.delete(`/routes/${id}`);
    return res.data;
  } catch (e) { handleError(e); }
};

// Orders
export const getOrders = async () => {
  try {
    const res = await api.get('/orders');
    return res.data;
  } catch (e) { handleError(e); }
};
export const createOrder = async (data: any) => {
  try {
    const res = await api.post('/orders', data);
    return res.data;
  } catch (e) { handleError(e); }
};
export const updateOrder = async (id: string, data: any) => {
  try {
    const res = await api.put(`/orders/${id}`, data);
    return res.data;
  } catch (e) { handleError(e); }
};
export const deleteOrder = async (id: string) => {
  try {
    const res = await api.delete(`/orders/${id}`);
    return res.data;
  } catch (e) { handleError(e); }
};

// Simulation
export const runSimulation = async (params: { drivers: number; startTime: string; maxHours: number }) => {
  try {
    const res = await api.post('/simulate', params);
    return res.data;
  } catch (e) { handleError(e); }
};

// Auth
export const login = async (credentials: { username: string; password: string }) => {
  try {
    const res = await api.post('/auth/login', credentials);
    return res.data;
  } catch (e) { handleError(e); }
};
export default api;
