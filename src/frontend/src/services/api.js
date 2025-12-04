import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api/v1', // Đảm bảo port khớp với Backend .NET của bạn
    headers: { 'Content-Type': 'application/json' }
});

// Tự động gắn Token (nếu có logic đăng nhập)
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export const EmployeeService = {
    // Lấy hồ sơ (Task 1)
    getProfile: (code) => api.get(`/employees/${code}/profile`),
    
    // Gửi yêu cầu cập nhật (Task 2)
    createUpdateRequest: (code, data) => api.post(`/employees/${code}/profile-update-requests`, data),
};

export const HRService = {
    // Lấy chi tiết hồ sơ để sửa (Task 3)
    getEmployeeDetail: (code) => api.get(`/employees/${code}/profile`), // HR dùng chung endpoint hoặc endpoint riêng tùy BE
    
    // Cập nhật hồ sơ trực tiếp (Task 3)
    updateEmployeeProfile: (code, data) => api.put(`/employees/${code}/profile`, data),
};
