import api from './api';

export interface TransferData {
  recipientIban: string;
  amount: number;
  currency?: string;
  description?: string;
}

export interface OtpVerification {
  transactionId: string;
  code: string;
}

export const transactionService = {
  /**
   * Get transaction history for the current user
   */
  getTransactions: async (params?: { limit?: number; offset?: number; type?: string }) => {
    const response = await api.get('/transactions', { params });
    return response.data;
  },

  /**
   * Get details for a specific transaction
   */
  getTransactionById: async (transactionId: string) => {
    const response = await api.get(`/transactions/${transactionId}`);
    return response.data;
  },

  /**
   * Initiate a new money transfer
   */
  createTransfer: async (transferData: TransferData) => {
    const response = await api.post('/transactions/transfer', transferData);
    return response.data;
  },

  /**
   * Verify a transfer with an OTP code
   */
  verifyTransferOtp: async (verificationData: OtpVerification) => {
    const response = await api.post('/transactions/verify-otp', verificationData);
    return response.data;
  },

  /**
   * ADMIN: Get all platform transactions
   */
  getAllTransactions: async (params?: { limit?: number; status?: string }) => {
    const response = await api.get('/admin/transactions', { params });
    return response.data;
  },

  /**
   * ADMIN: Generate a manual OTP for a transaction
   */
  generateManualOtp: async (targetId: string) => {
    const response = await api.post('/admin/transactions/generate-otp', { targetId });
    return response.data;
  }
};
