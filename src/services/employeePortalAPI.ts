import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance for EmployMe
const employeeAPI = axios.create({
  baseURL: `${API_URL}/employee-portal`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
employeeAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem('employee_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
employeeAPI.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const currentPath = window.location.pathname;
      if (!currentPath.startsWith('/employee')) {
        return Promise.reject(error);
      }
      localStorage.removeItem('employee_token');
      localStorage.removeItem('employee_user');
      window.location.href = '/employee/login';
    }
    return Promise.reject(error);
  }
);

export const employeePortalAPI = {
  // Login with Aadhar and password
  login: async (aadharNumber: string, password: string) => {
    const response = await employeeAPI.post('/login', { aadharNumber, password });
    if (response.data.token) {
      localStorage.setItem('employee_token', response.data.token);
      localStorage.setItem('employee_user', JSON.stringify(response.data.employee));
    }
    console.log({
  aadharNumber,
  password,
});
    return response.data;
  },

  // Setup portal for first time (Aadhar + DOB + new password)
  setupPortal: async (aadharNumber: string, dateOfBirth: string, password: string) => {
    const response = await employeeAPI.post('/setup', { aadharNumber, dateOfBirth, password });
    return response.data;
  },

  // Get employee profile
  getProfile: async () => {
    const response = await employeeAPI.get('/profile');
    return response.data;
  },

  // File a dispute
  dispute: async (reason: string, evidence?: string[]) => {
    const response = await employeeAPI.post('/dispute', { reason, evidence });
    return response.data;
  },

  // Acknowledge status change
  acknowledge: async () => {
    const response = await employeeAPI.post('/acknowledge');
    return response.data;
  },

  // Get employment certificate data
  getCertificate: async () => {
    const response = await employeeAPI.get('/certificate');
    return response.data;
  },

  // Change password
  changePassword: async (currentPassword: string, newPassword: string) => {
    const response = await employeeAPI.put('/change-password', { currentPassword, newPassword });
    return response.data;
  },

  // Logout
  logout: () => {
    localStorage.removeItem('employee_token');
    localStorage.removeItem('employee_user');
  },
};

export default employeePortalAPI;
