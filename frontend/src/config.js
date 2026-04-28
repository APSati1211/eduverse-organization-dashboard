// Central configuration for EduVerse Frontend (Organization)
export const SERVICES = {
  GATEWAY: 'http://localhost:8001/api',
  SUPER_ADMIN: 'http://localhost:8000/api',
  ORGANIZATION: 'http://localhost:8002/api',
  DEPT_HEAD: 'http://localhost:8003/api',
  STUDENT: 'http://localhost:8004/api',
  FACULTY: 'http://localhost:8005/api',
};

export const DASHBOARD_URLS = {
  WEBSITE: 'http://localhost:3000',
  SUPER_ADMIN: 'http://localhost:3001',
  ORGANIZATION: 'http://localhost:3002',
  DEPT_HEAD: 'http://localhost:3003',
  STUDENT: 'http://localhost:5173',
  FACULTY: 'http://localhost:3004',
};

export const API_BASE_URL = SERVICES.ORGANIZATION;

export const getAuthHeaders = () => {
  const token = localStorage.getItem('access_token');
  return token ? { 'Authorization': `Bearer ${token}` } : {};
};

