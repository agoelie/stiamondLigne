import { Home, CreditCard, Send, PieChart, FileText, X, Settings, LogOut } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { clsx } from 'clsx';
import { useAuth } from '../../contexts/AuthContext';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  { name: 'Dashboard', path: '/dashboard', icon: Home },
  { name: 'Transactions', path: '/transactions', icon: PieChart },
  { name: 'Transfer', path: '/transfers', icon: Send },
  { name: 'Virtual Cards', path: '/cards', icon: CreditCard },
  { name: 'Loan Requests', path: '/loans', icon: FileText },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 md:hidden transition-opacity" 
          onClick={onClose} 
        />
      )}

      {/* Sidebar */}
      <aside className={clsx(
        "fixed md:static inset-y-0 left-0 z-50 w-64 bg-[#0A0A0B] text-slate-300 flex flex-col transition-transform duration-300 ease-in-out shadow-2xl md:shadow-none border-r border-white/5",
        isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      )}>
        <div className="h-16 flex items-center justify-between px-6 border-b border-white/5 md:hidden">
          <span className="text-white font-bold text-lg tracking-tight">Menu</span>
          <button onClick={onClose} className="p-2 -mr-2 text-slate-400 hover:text-white rounded-md transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700">
          <div className="px-3 mb-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            Main Menu
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            // Simple active state check
            const isActive = location.pathname.startsWith(item.path) || 
                             (location.pathname === '/' && item.path === '/dashboard');
            
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => onClose()}
                className={clsx(
                  "group relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-300",
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                )}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-indigo-500 rounded-r-full shadow-[0_0_10px_rgba(99,102,241,0.5)]"></div>
                )}
                <Icon className={clsx("w-5 h-5 transition-transform duration-300 group-hover:scale-110", isActive ? "text-indigo-400" : "text-slate-500 group-hover:text-slate-300")} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/5 space-y-1">
          {user?.role === 'admin' && (
            <Link
              to="/admin"
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-amber-400/90 hover:bg-amber-400/10 hover:text-amber-400 transition-colors"
            >
              <Settings className="w-5 h-5 text-amber-500/80" />
              Admin Panel
            </Link>
          )}
          <Link
            to="/settings"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:bg-white/5 hover:text-white transition-colors"
          >
            <Settings className="w-5 h-5 text-slate-500" />
            Settings
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors"
          >
            <LogOut className="w-5 h-5 text-slate-500" />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
