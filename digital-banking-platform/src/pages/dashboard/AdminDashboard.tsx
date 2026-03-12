import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <header className="bg-slate-950 border-b border-slate-800 px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 bg-indigo-500 rounded-lg flex items-center justify-center">
            <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight">NexusBank Admin</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-slate-400">{user?.email}</span>
          <button onClick={handleLogout} className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm font-medium hover:bg-slate-700 transition-colors">
            Log out
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">System Overview</h1>
          <p className="text-slate-400 mt-1">Manage users, approve loans, and monitor system health.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Users', value: '12,450' },
            { label: 'Pending Loans', value: '45' },
            { label: 'Daily Volume', value: '$1.2M' },
            { label: 'System Status', value: 'Healthy', color: 'text-emerald-400' }
          ].map((stat, i) => (
            <div key={i} className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
              <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">{stat.label}</h2>
              <p className={`mt-2 text-3xl font-light ${stat.color || 'text-white'}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-700 flex justify-between items-center">
            <h2 className="text-lg font-medium">Recent Loan Requests</h2>
            <button className="text-sm text-indigo-400 hover:text-indigo-300 font-medium">View All</button>
          </div>
          <div className="p-6">
            <p className="text-slate-400 text-sm">Data table will be implemented here.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
