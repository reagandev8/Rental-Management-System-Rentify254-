import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5001/api'
});

API.interceptors.request.use((req) => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
        req.headers.Authorization = `Bearer ${JSON.parse(userInfo).token}`;
    }
    return req;
});

export const loginUser = (data) => API.post('/auth/login', data);
export const registerUser = (data) => API.post('/auth/register', data);
export const getProperties = () => API.get('/properties');
export const getAllProperties = () => API.get('/properties/all');
export const createProperty = (data) => API.post('/properties', data);
export const updateProperty = (id, data) => API.put(`/properties/${id}`, data);
export const deleteProperty = (id) => API.delete(`/properties/${id}`);
export const uploadPropertyImage = (data) => API.post('/properties/upload', data, { headers: { 'Content-Type': 'multipart/form-data' } });
export const getLeases = () => API.get('/leases');
export const createLease = (data) => API.post('/leases', data);
export const terminateLease = (id) => API.put(`/leases/${id}/terminate`);
export const getPayments = () => API.get('/payments');
export const createPayment = (data) => API.post('/payments', data);
export const getTenants = (all = false) => API.get(all ? '/tenants/all' : '/tenants');
export const getInquiries = () => API.get('/inquiries');
export const createInquiry = (data) => API.post('/inquiries', data);
export const updateInquiryStatus = (id, status) => API.put(`/inquiries/${id}`, { status });
export const deleteInquiry = (id) => API.delete(`/inquiries/${id}`);

export default API;
