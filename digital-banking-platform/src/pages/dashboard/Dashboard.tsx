import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Send, 
  FileText, 
  Plus, 
  MoreHorizontal, 
  Smartphone, 
  MonitorPlay, 
  ShieldCheck, 
  CreditCard, 
  Bell, 
  Wifi,
  ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const transactions = [
  { id: 1, name: 'Apple Store', category: 'Electronics', amount: -999.00, date: 'Today, 14:20', icon: Smartphone, color: 'bg-slate-100 text-slate-600' },
  { id: 2, name: 'Salary Deposit', category: 'Income', amount: 4500.00, date: 'Yesterday, 09:00', icon: ArrowDownRight, color: 'bg-emerald-100 text-emerald-600' },
  { id: 3, name: 'Netflix Subscription', category: 'Entertainment', amount: -15.99, date: 'Mar 10, 10:00', icon: MonitorPlay, color: 'bg-red-100 text-red-600' },
  { id: 4, name: 'Transfer to Sarah', category: 'Peer to Peer', amount: -50.00, date: 'Mar 09, 18:30', icon: Send, color: 'bg-indigo-100 text-indigo-600' },
  { id: 5, name: 'Grocery Store', category: 'Food', amount: -124.50, date: 'Mar 08, 16:45', icon: CreditCard, color: 'bg-orange-100 text-orange-600' },
];

const notifications = [
  { id: 1, title: 'Security Alert', desc: 'New login from Mac OS device.', time: '2h ago', icon: ShieldCheck, unread: true },
  { id: 2, title: 'Card Created', desc: 'Virtual card ending in 4281 is ready.', time: '5h ago', icon: CreditCard, unread: false },
  { id: 3, title: 'System Update', desc: 'Scheduled maintenance on Sunday.', time: '1d ago', icon: Bell, unread: false },
];

export default function Dashboard() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-8 pb-8"
    >
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-zinc-900 tracking-tight">Dashboard</h1>
          <p className="text-sm text-zinc-500 mt-1">Welcome back, Alex. Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 bg-white px-4 py-2 rounded-full border border-zinc-200 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          All systems operational
        </div>
      </motion.div>

      <div className="flex flex-col xl:flex-row gap-8">
        
        {/* Left Column - Main Content */}
        <div className="w-full xl:w-2/3 space-y-8">
          
          {/* Top Row: Balance & Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Balance Card */}
            <motion.div variants={itemVariants} className="relative overflow-hidden bg-[#0A0A0B] p-8 rounded-[2rem] text-white shadow-2xl shadow-zinc-900/20 flex flex-col justify-between group">
              {/* Abstract Background Elements */}
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl transition-transform duration-700 group-hover:scale-110"></div>
              <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl transition-transform duration-700 group-hover:scale-110"></div>
              
              <div className="relative z-10 flex justify-between items-start mb-8">
                <div>
                  <p className="text-sm font-medium text-zinc-400 mb-2">Total Balance</p>
                  <h2 className="text-5xl font-display font-bold text-white tracking-tight">$24,562<span className="text-zinc-500">.00</span></h2>
                </div>
                <div className="flex items-center gap-1 px-3 py-1.5 bg-emerald-500/10 text-emerald-400 rounded-full text-sm font-semibold border border-emerald-500/20 backdrop-blur-md">
                  <ArrowUpRight className="w-4 h-4" />
                  <span>+2.4%</span>
                </div>
              </div>
              
              <div className="relative z-10 flex gap-8 pt-6 border-t border-white/10">
                <div>
                  <p className="text-[10px] font-bold text-zinc-500 mb-1.5 uppercase tracking-widest">Income</p>
                  <p className="text-lg font-semibold text-white flex items-center gap-1.5">
                    <ArrowDownRight className="w-4 h-4 text-emerald-400" /> $8,240.50
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-zinc-500 mb-1.5 uppercase tracking-widest">Expenses</p>
                  <p className="text-lg font-semibold text-white flex items-center gap-1.5">
                    <ArrowUpRight className="w-4 h-4 text-red-400" /> $3,420.20
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div variants={itemVariants} className="bg-white p-8 rounded-[2rem] border border-zinc-100 card-shadow flex flex-col justify-center">
              <h3 className="text-sm font-bold text-zinc-900 mb-6 uppercase tracking-wider">Quick Actions</h3>
              <div className="grid grid-cols-4 gap-4">
                {[
                  { name: 'Transfer', icon: Send, color: 'bg-zinc-50 text-zinc-900 hover:bg-indigo-50 hover:text-indigo-600 border-zinc-100 hover:border-indigo-200', link: '/transfers' },
                  { name: 'Loan', icon: FileText, color: 'bg-zinc-50 text-zinc-900 hover:bg-emerald-50 hover:text-emerald-600 border-zinc-100 hover:border-emerald-200', link: '/loans' },
                  { name: 'Top Up', icon: Plus, color: 'bg-zinc-50 text-zinc-900 hover:bg-blue-50 hover:text-blue-600 border-zinc-100 hover:border-blue-200', link: '#' },
                  { name: 'More', icon: MoreHorizontal, color: 'bg-zinc-50 text-zinc-900 hover:bg-zinc-100 border-zinc-100', link: '#' },
                ].map((action) => (
                  <Link to={action.link} key={action.name} className="flex flex-col items-center gap-3 group">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:-translate-y-1 border ${action.color}`}>
                      <action.icon className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    <span className="text-xs font-semibold text-zinc-500 group-hover:text-zinc-900 transition-colors">{action.name}</span>
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Transaction History */}
          <motion.div variants={itemVariants} className="bg-white rounded-[2rem] border border-zinc-100 card-shadow overflow-hidden">
            <div className="p-8 border-b border-zinc-50 flex items-center justify-between">
              <h2 className="text-lg font-display font-bold text-zinc-900">Recent Transactions</h2>
              <Link to="/transactions" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 transition-colors">
                View all <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="divide-y divide-zinc-50">
              {transactions.map((tx) => (
                <div key={tx.id} className="p-4 sm:px-8 sm:py-5 flex items-center justify-between hover:bg-zinc-50/50 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-5">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${tx.color}`}>
                      <tx.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-zinc-900">{tx.name}</p>
                      <p className="text-xs font-medium text-zinc-500 mt-0.5">{tx.category} • {tx.date}</p>
                    </div>
                  </div>
                  <div className={`font-mono font-semibold ${tx.amount > 0 ? 'text-emerald-600' : 'text-zinc-900'}`}>
                    {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* Right Column - Sidebar Widgets */}
        <div className="w-full xl:w-1/3 space-y-8">
          
          {/* Virtual Card */}
          <motion.div variants={itemVariants} className="bg-white p-8 rounded-[2rem] border border-zinc-100 card-shadow">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-display font-bold text-zinc-900">Your Card</h2>
              <Link to="/cards" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">Manage</Link>
            </div>
            
            <div className="relative h-56 rounded-3xl bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-950 p-6 text-white shadow-2xl shadow-zinc-900/20 overflow-hidden group">
              {/* Decorative elements */}
              <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/5 blur-3xl transition-transform duration-700 group-hover:scale-110"></div>
              <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-indigo-500/20 blur-3xl transition-transform duration-700 group-hover:scale-110"></div>
              
              <div className="relative flex flex-col h-full justify-between z-10">
                <div className="flex justify-between items-start">
                  <span className="font-display font-bold tracking-wider text-xl">NexusBank</span>
                  <Wifi className="w-6 h-6 rotate-90 opacity-80" />
                </div>
                <div>
                  <div className="font-mono text-xl sm:text-2xl tracking-[0.2em] mb-6 opacity-90">
                    **** **** **** 4281
                  </div>
                  <div className="flex justify-between items-end text-sm">
                    <div className="flex flex-col">
                      <span className="text-zinc-400 text-[10px] font-bold uppercase tracking-widest mb-1">Card Holder</span>
                      <span className="font-medium tracking-widest uppercase">Alex Doe</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-zinc-400 text-[10px] font-bold uppercase tracking-widest mb-1">Expires</span>
                      <span className="font-medium tracking-widest font-mono">12/28</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Notifications Panel */}
          <motion.div variants={itemVariants} className="bg-white rounded-[2rem] border border-zinc-100 card-shadow overflow-hidden">
            <div className="p-8 border-b border-zinc-50 flex items-center justify-between">
              <h2 className="text-lg font-display font-bold text-zinc-900">Notifications</h2>
              <button className="text-xs font-bold uppercase tracking-wider text-zinc-400 hover:text-zinc-900 transition-colors">Mark read</button>
            </div>
            <div className="divide-y divide-zinc-50">
              {notifications.map((notif) => (
                <div key={notif.id} className={`p-6 flex gap-4 hover:bg-zinc-50/50 transition-colors cursor-pointer group ${notif.unread ? 'bg-indigo-50/30' : ''}`}>
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 ${notif.unread ? 'bg-indigo-100 text-indigo-600' : 'bg-zinc-100 text-zinc-500'}`}>
                    <notif.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <p className={`text-sm font-bold ${notif.unread ? 'text-zinc-900' : 'text-zinc-700'}`}>
                        {notif.title}
                      </p>
                      <span className="text-xs font-semibold text-zinc-400 whitespace-nowrap">{notif.time}</span>
                    </div>
                    <p className="text-sm font-medium text-zinc-500 leading-relaxed">{notif.desc}</p>
                  </div>
                  {notif.unread && (
                    <div className="w-2 h-2 rounded-full bg-indigo-600 mt-1.5 shrink-0 shadow-[0_0_8px_rgba(79,70,229,0.5)]"></div>
                  )}
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-zinc-50 bg-zinc-50/50 text-center">
              <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors">
                View all notifications
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </motion.div>
  );
}
