import api from './api';

export interface LoanApplication {
  amount: number;
  termMonths: number;
  purpose: string;
}

export const loanService = {
  /**
   * Submit a new loan application
   */
  applyForLoan: async (loanData: LoanApplication) => {
    const response = await api.post('/loans/apply', loanData);
    return response.data;
  },

  /**
   * Get the status of a specific loan by its tracking code
   */
  getLoanStatus: async (trackingCode: string) => {
    const response = await api.get(`/loans/track/${trackingCode}`);
    return response.data;
  },

  /**
   * Get all loans for the currently authenticated user
   */
  getUserLoans: async () => {
    const response = await api.get('/loans/my-loans');
    return response.data;
  },

  /**
   * ADMIN: Get all loan applications across the platform
   */
  getAllLoans: async () => {
    const response = await api.get('/admin/loans');
    return response.data;
  },

  /**
   * ADMIN: Update the step/status of a specific loan
   */
  updateLoanStep: async (loanId: string, step: number) => {
    const response = await api.patch(`/admin/loans/${loanId}/step`, { step });
    return response.data;
  }
};
