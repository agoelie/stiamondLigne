import api from './api';

export interface UserProfileUpdate {
  phoneNumber?: string;
  address?: string;
  preferences?: Record<string, any>;
}

export const userService = {
  /**
   * Get the current user's full profile details
   */
  getProfile: async () => {
    const response = await api.get('/users/profile');
    return response.data;
  },

  /**
   * Update the current user's profile
   */
  updateProfile: async (updateData: UserProfileUpdate) => {
    const response = await api.put('/users/profile', updateData);
    return response.data;
  },

  /**
   * Get the current user's account balance
   */
  getBalance: async () => {
    const response = await api.get('/users/balance');
    return response.data;
  },

  /**
   * ADMIN: Get all users on the platform
   */
  getAllUsers: async (params?: { limit?: number; search?: string }) => {
    const response = await api.get('/admin/users', { params });
    return response.data;
  },

  /**
   * ADMIN: Update a user's status (e.g., Active, Suspended)
   */
  updateUserStatus: async (userId: string, status: 'Active' | 'Suspended') => {
    const response = await api.patch(`/admin/users/${userId}/status`, { status });
    return response.data;
  }
};
