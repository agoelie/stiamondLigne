export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: 'user' | 'admin';
  avatarUrl?: string;
  createdAt: string;
}

export interface Account {
  id: string;
  userId: string;
  accountNumber: string;
  balance: number;
  currency: string;
  type: 'checking' | 'savings';
}

export interface Transaction {
  id: string;
  accountId: string;
  type: 'deposit' | 'withdrawal' | 'transfer';
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  description: string;
  date: string;
  recipientName?: string;
  recipientAccount?: string;
}

export interface VirtualCard {
  id: string;
  accountId: string;
  cardNumber: string;
  cardholderName: string;
  expiryDate: string;
  cvv: string;
  status: 'active' | 'frozen' | 'cancelled';
  spendLimit: number;
}

export interface Loan {
  id: string;
  userId: string;
  amount: number;
  interestRate: number;
  termMonths: number;
  status: 'pending' | 'approved' | 'rejected' | 'active' | 'paid';
  purpose: string;
  requestDate: string;
}
