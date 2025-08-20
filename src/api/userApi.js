import { apiRequest, buildQuery } from './client';

const userApiService = {
  async registerFarmer(formData) {
    const payload = {
      firstName: formData.firstName?.trim() || '',
      lastName: formData.lastName?.trim() || '',
      email: formData.email?.trim() || '',
      password: formData.password || '',
      phone: formData.phone?.trim() || '',
      role: 'farmer',
      createdAt: new Date().toISOString()
    };
    return apiRequest('/users', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  async registerMerchant(formData) {
    const payload = {
      firstName: formData.firstName?.trim() || '',
      lastName: formData.lastName?.trim() || '',
      email: formData.email?.trim() || '',
      password: formData.password || '',
      phone: formData.phone?.trim() || '',
      role: 'merchant',
      createdAt: new Date().toISOString()
    };
    return apiRequest('/users', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  async loginByEmailAndPassword(email, password) {
    const query = buildQuery({ email, password });
    return apiRequest(`/users${query}`);
  },

  async checkDuplicateEmail(email) {
    const query = buildQuery({ email });
    return apiRequest(`/users${query}`);
  }
};

export default userApiService;


