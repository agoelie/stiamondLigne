import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  ArrowDownRight, 
  ArrowUpRight, 
  Download, 
  Filter,
  CreditCard,
  Building2,
  Clock
} from 'lucide-react';
// import api from '../../services/api'; // Axios would be used here in a real app

// --- Dummy Data ---
const accountData = {
  holder: "Jean Dupont",
  iban: "FR76 3000 6000 0112 3456 7890 189",
  balance: 18540.00,
  currency: "EUR"
};

const initialTransactions = [
  {
    id: "TXN001",
    date: "2026-03-10",
    type: "incoming",
    description: "Salary Payment",
    amount: 3200,
    status: "completed"
  },
  {
    id: "TXN002",
    date: "2026-03-09",
    type: "outgoing",
    description: "Transfer to Maria Lopez",
    amount: 450,
    status: "completed"
  },
  {
    id: "TXN003",
    date: "2026-03-08",
    type: "outgoing",
    description: "Online Purchase - Amazon",
    amount: 89.90,
    status: "completed"
  },
  {
    id: "TXN004",
    date: "2026-03-07",
    type: "incoming",
    description: "Refund Payment",
    amount: 120,
    status: "completed"
  },
  {
    id: "TXN005",
    date: "2026-03-06",
    type: "outgoing",
    description: "Transfer to David Smith",
    amount: 600,
    status: "pending"
  }
];

type FilterType = 'all' | 'incoming' | 'outgoing';

export default function TransactionsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: accountData.currency,
    }).format(amount);
  };

  // Format date
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // Filter and search logic
  const filteredTransactions = useMemo(() => {
    return initialTransactions.filter(txn => {
      const matchesFilter = filter === 'all' || txn.type === filter;
      const matchesSearch = 
        txn.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        txn.id.toLowerCase().includes(searchTerm.toLowerCase());
      
      return matchesFilter && matchesSearch;
    });
  }, [searchTerm, filter]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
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
      className="space-y-8 pb-8 max-w-7xl mx-auto"
    >
      {/* Page Header */}
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-zinc-900 tracking-tight">Transactions</h1>
          <p className="text-sm text-zinc-500 mt-1">View and manage your account activity.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-zinc-200 rounded-xl text-sm font-semibold text-zinc-700 hover:bg-zinc-50 transition-colors shadow-sm">
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </motion.div>

      {/* Account Summary Card */}
      <motion.div variants={itemVariants} className="relative overflow-hidden bg-[#0A0A0B] p-8 rounded-[2rem] text-white shadow-2xl shadow-zinc-900/20">
        {/* Abstract Background Elements */}
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl"></div>
        <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-sm font-medium text-zinc-400 mb-2 uppercase tracking-widest">Available Balance</p>
            <h2 className="text-5xl font-display font-bold text-white tracking-tight">
              {formatCurrency(accountData.balance)}
            </h2>
          </div>
          
          <div className="flex flex-col gap-4 md:items-end">
            <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0">
                <Building2 className="w-5 h-5 text-indigo-300" />
              </div>
              <div>
                <p className="text-xs text-zinc-400 font-semibold uppercase tracking-wider mb-0.5">Account Holder</p>
                <p className="text-sm font-bold text-white">{accountData.holder}</p>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                <CreditCard className="w-5 h-5 text-emerald-300" />
              </div>
              <div>
                <p className="text-xs text-zinc-400 font-semibold uppercase tracking-wider mb-0.5">IBAN</p>
                <p className="text-sm font-mono font-medium text-white tracking-widest">{accountData.iban}</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Controls: Search & Filters */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 rounded-2xl border border-zinc-100 card-shadow">
        {/* Search */}
        <div className="relative w-full md:w-96">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-zinc-400" />
          </div>
          <input
            type="text"
            placeholder="Search by description or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-10 pr-3 py-2.5 border border-zinc-200 rounded-xl text-sm transition-colors bg-zinc-50 focus:bg-white focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 outline-none"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          <div className="flex items-center gap-2 bg-zinc-50 p-1 rounded-xl border border-zinc-200">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${
                filter === 'all' 
                  ? 'bg-white text-zinc-900 shadow-sm' 
                  : 'text-zinc-500 hover:text-zinc-700'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('incoming')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                filter === 'incoming' 
                  ? 'bg-white text-emerald-600 shadow-sm' 
                  : 'text-zinc-500 hover:text-emerald-600'
              }`}
            >
              <ArrowDownRight className="w-4 h-4" /> Incoming
            </button>
            <button
              onClick={() => setFilter('outgoing')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                filter === 'outgoing' 
                  ? 'bg-white text-red-600 shadow-sm' 
                  : 'text-zinc-500 hover:text-red-600'
              }`}
            >
              <ArrowUpRight className="w-4 h-4" /> Outgoing
            </button>
          </div>
        </div>
      </motion.div>

      {/* Transactions Table */}
      <motion.div variants={itemVariants} className="bg-white rounded-[2rem] border border-zinc-100 card-shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-100 bg-zinc-50/50">
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Transaction</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">ID & Date</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((txn) => (
                  <tr key={txn.id} className="hover:bg-zinc-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 ${
                          txn.type === 'incoming' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
                        }`}>
                          {txn.type === 'incoming' ? <ArrowDownRight className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-zinc-900">{txn.description}</p>
                          <p className="text-xs font-medium text-zinc-500 mt-0.5 capitalize">{txn.type}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-mono font-medium text-zinc-700">{txn.id}</span>
                        <span className="text-xs text-zinc-500 mt-0.5">{formatDate(txn.date)}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${
                        txn.status === 'completed' 
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200/50' 
                          : 'bg-amber-50 text-amber-700 border-amber-200/50'
                      }`}>
                        {txn.status === 'pending' && <Clock className="w-3 h-3" />}
                        {txn.status.charAt(0).toUpperCase() + txn.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className={`text-sm font-mono font-bold ${
                        txn.type === 'incoming' ? 'text-emerald-600' : 'text-zinc-900'
                      }`}>
                        {txn.type === 'incoming' ? '+' : '-'}{formatCurrency(txn.amount)}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center justify-center text-zinc-500">
                      <Filter className="w-8 h-8 mb-3 text-zinc-300" />
                      <p className="text-sm font-medium text-zinc-900">No transactions found</p>
                      <p className="text-xs mt-1">Try adjusting your search or filters.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
}
