import { useState } from 'react';
import { 
  Users, 
  FileText, 
  Activity, 
  Key, 
  ShieldAlert, 
  CheckCircle2, 
  Clock, 
  XCircle,
  RefreshCw
} from 'lucide-react';

// --- Mock Data ---
const initialLoans = [
  { id: 'LN-84729', user: 'Alex Doe', amount: 15000, step: 2, date: '2026-10-24' },
  { id: 'LN-99210', user: 'Sarah Jenkins', amount: 5000, step: 1, date: '2026-10-25' },
  { id: 'LN-10294', user: 'Michael Chen', amount: 45000, step: 4, date: '2026-10-22' },
  { id: 'LN-55821', user: 'Elena Rodriguez', amount: 1200, step: 5, date: '2026-10-20' },
];

const mockUsers = [
  { id: 'USR-001', name: 'Alex Doe', email: 'alex@example.com', status: 'Active', balance: 24562.00 },
  { id: 'USR-002', name: 'Sarah Jenkins', email: 'sarah@example.com', status: 'Active', balance: 3450.50 },
  { id: 'USR-003', name: 'Michael Chen', email: 'michael@example.com', status: 'Suspended', balance: 0.00 },
  { id: 'USR-004', name: 'Elena Rodriguez', email: 'elena@example.com', status: 'Active', balance: 12450.75 },
];

const mockTransactions = [
  { id: 'TRX-9A8B7C', user: 'Alex Doe', type: 'Transfer', amount: -50.00, status: 'Completed', date: '2026-10-25 14:20' },
  { id: 'TRX-1X2Y3Z', user: 'Sarah Jenkins', type: 'Deposit', amount: 1500.00, status: 'Completed', date: '2026-10-25 09:15' },
  { id: 'TRX-4M5N6P', user: 'Michael Chen', type: 'Withdrawal', amount: -200.00, status: 'Failed', date: '2026-10-24 18:45' },
  { id: 'TRX-7Q8R9S', user: 'Elena Rodriguez', type: 'Transfer', amount: -1200.00, status: 'Pending', date: '2026-10-24 11:30' },
];

const LOAN_STEPS = [
  { value: 1, label: '1. Request received' },
  { value: 2, label: '2. Application review' },
  { value: 3, label: '3. Loan approved' },
  { value: 4, label: '4. Transfer preparation' },
  { value: 5, label: '5. Transfer sent' },
];

type Tab = 'overview' | 'loans' | 'users' | 'transactions' | 'validation';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [loans, setLoans] = useState(initialLoans);
  const [otpTarget, setOtpTarget] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState<string | null>(null);

  const handleUpdateLoanStep = (id: string, newStep: number) => {
    setLoans(loans.map(loan => loan.id === id ? { ...loan, step: newStep } : loan));
  };

  const handleGenerateOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpTarget) return;
    // Generate a random 6-digit code
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);
  };

  const renderOverview = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-in fade-in duration-500">
      {[
        { title: 'Total Users', value: '12,450', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
        { title: 'Pending Loans', value: '34', icon: FileText, color: 'text-amber-600', bg: 'bg-amber-50' },
        { title: 'Daily Transactions', value: '$1.2M', icon: Activity, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        { title: 'Security Alerts', value: '2', icon: ShieldAlert, color: 'text-red-600', bg: 'bg-red-50' },
      ].map((stat, i) => (
        <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
            <stat.icon className="w-7 h-7" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">{stat.title}</p>
            <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
          </div>
        </div>
      ))}
    </div>
  );

  const renderLoans = () => (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden animate-in fade-in duration-500">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center">
        <h2 className="text-lg font-semibold text-slate-900">Manage Loan Requests</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-sm border-b border-slate-100">
              <th className="p-4 font-medium">Tracking ID</th>
              <th className="p-4 font-medium">User</th>
              <th className="p-4 font-medium">Amount</th>
              <th className="p-4 font-medium">Date Applied</th>
              <th className="p-4 font-medium">Status / Step</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {loans.map((loan) => (
              <tr key={loan.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="p-4 font-mono font-medium text-slate-900">{loan.id}</td>
                <td className="p-4 text-slate-700">{loan.user}</td>
                <td className="p-4 font-semibold text-slate-900">${loan.amount.toLocaleString()}</td>
                <td className="p-4 text-slate-500">{loan.date}</td>
                <td className="p-4">
                  <select
                    value={loan.step}
                    onChange={(e) => handleUpdateLoanStep(loan.id, parseInt(e.target.value))}
                    className={`text-sm rounded-lg border-slate-200 py-1.5 pl-3 pr-8 focus:ring-indigo-600 focus:border-indigo-600 ${
                      loan.step === 5 ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 
                      loan.step === 1 ? 'bg-amber-50 text-amber-700 border-amber-200' : 
                      'bg-indigo-50 text-indigo-700 border-indigo-200'
                    }`}
                  >
                    {LOAN_STEPS.map(step => (
                      <option key={step.value} value={step.value}>{step.label}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden animate-in fade-in duration-500">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center">
        <h2 className="text-lg font-semibold text-slate-900">User Management</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-sm border-b border-slate-100">
              <th className="p-4 font-medium">User ID</th>
              <th className="p-4 font-medium">Name</th>
              <th className="p-4 font-medium">Email</th>
              <th className="p-4 font-medium">Balance</th>
              <th className="p-4 font-medium">Status</th>
              <th className="p-4 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {mockUsers.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="p-4 font-mono text-slate-500">{user.id}</td>
                <td className="p-4 font-medium text-slate-900">{user.name}</td>
                <td className="p-4 text-slate-500">{user.email}</td>
                <td className="p-4 font-semibold text-slate-900">${user.balance.toLocaleString()}</td>
                <td className="p-4">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                    user.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {user.status === 'Active' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                    {user.status}
                  </span>
                </td>
                <td className="p-4">
                  <button className="text-indigo-600 hover:text-indigo-900 font-medium text-sm">
                    {user.status === 'Active' ? 'Suspend' : 'Activate'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderTransactions = () => (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden animate-in fade-in duration-500">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center">
        <h2 className="text-lg font-semibold text-slate-900">Global Transactions</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-sm border-b border-slate-100">
              <th className="p-4 font-medium">Transaction ID</th>
              <th className="p-4 font-medium">User</th>
              <th className="p-4 font-medium">Type</th>
              <th className="p-4 font-medium">Amount</th>
              <th className="p-4 font-medium">Date & Time</th>
              <th className="p-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {mockTransactions.map((trx) => (
              <tr key={trx.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="p-4 font-mono text-slate-500">{trx.id}</td>
                <td className="p-4 font-medium text-slate-900">{trx.user}</td>
                <td className="p-4 text-slate-500">{trx.type}</td>
                <td className={`p-4 font-semibold ${trx.amount > 0 ? 'text-emerald-600' : 'text-slate-900'}`}>
                  {trx.amount > 0 ? '+' : ''}{trx.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                </td>
                <td className="p-4 text-slate-500">{trx.date}</td>
                <td className="p-4">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                    trx.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : 
                    trx.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 
                    'bg-red-100 text-red-700'
                  }`}>
                    {trx.status === 'Completed' ? <CheckCircle2 className="w-3.5 h-3.5" /> : 
                     trx.status === 'Pending' ? <Clock className="w-3.5 h-3.5" /> : 
                     <XCircle className="w-3.5 h-3.5" />}
                    {trx.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderValidation = () => (
    <div className="max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden animate-in fade-in duration-500">
      <div className="p-6 border-b border-slate-100">
        <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
          <Key className="w-5 h-5 text-indigo-600" />
          Generate Validation Code
        </h2>
        <p className="text-sm text-slate-500 mt-1">Generate a manual OTP for a user's transaction if they cannot receive SMS.</p>
      </div>
      <div className="p-6">
        <form onSubmit={handleGenerateOtp} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5" htmlFor="otpTarget">
              Transaction ID or User Email
            </label>
            <input
              id="otpTarget"
              type="text"
              value={otpTarget}
              onChange={(e) => setOtpTarget(e.target.value)}
              placeholder="e.g. TRX-9A8B7C or alex@example.com"
              className="block w-full px-4 py-3 border border-slate-200 rounded-xl text-sm transition-colors bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none"
              required
            />
          </div>
          <button
            type="submit"
            disabled={!otpTarget}
            className="flex items-center justify-center gap-2 py-3 px-6 border border-transparent rounded-xl shadow-sm text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
          >
            <RefreshCw className="w-4 h-4" /> Generate Code
          </button>
        </form>

        {generatedOtp && (
          <div className="mt-8 p-6 bg-slate-50 border border-slate-200 rounded-2xl text-center animate-in zoom-in-95 duration-300">
            <p className="text-sm text-slate-500 mb-2">Generated OTP for <span className="font-semibold text-slate-900">{otpTarget}</span></p>
            <div className="text-4xl font-mono font-bold text-indigo-600 tracking-[0.25em]">
              {generatedOtp}
            </div>
            <p className="text-xs text-slate-400 mt-4">This code will expire in 10 minutes.</p>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-6 pb-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Admin Control Panel</h1>
        <p className="text-sm text-slate-500 mt-1">Manage users, approve loans, and monitor platform activity.</p>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto hide-scrollbar border-b border-slate-200">
        <div className="flex space-x-8 px-2">
          {[
            { id: 'overview', label: 'Overview', icon: Activity },
            { id: 'loans', label: 'Loan Requests', icon: FileText },
            { id: 'users', label: 'Users', icon: Users },
            { id: 'transactions', label: 'Transactions', icon: ShieldAlert },
            { id: 'validation', label: 'Validation Codes', icon: Key },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as Tab)}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="pt-4">
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'loans' && renderLoans()}
        {activeTab === 'users' && renderUsers()}
        {activeTab === 'transactions' && renderTransactions()}
        {activeTab === 'validation' && renderValidation()}
      </div>
    </div>
  );
}
