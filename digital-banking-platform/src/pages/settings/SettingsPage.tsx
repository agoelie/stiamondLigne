import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Shield, 
  Key, 
  Smartphone, 
  History, 
  Bell, 
  MessageSquare, 
  CreditCard, 
  Building, 
  Power, 
  AlertTriangle, 
  LogOut, 
  ChevronRight,
  Edit3,
  CheckCircle2,
  Megaphone
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
// import api from '../../services/api'; // Axios would be used here in a real app

// --- Mock Data ---
const userData = {
  id: "USR001",
  name: "Jean Dupont",
  email: "jean.dupont@bankapp.com",
  phone: "+33 6 23 45 78 90",
  country: "France",
  city: "Paris",
  address: "25 Avenue des Champs-Élysées",
  avatar: "https://i.pravatar.cc/150?u=jean.dupont"
};

const accountData = {
  account_id: "ACC-458721",
  iban: "FR76 3000 6000 0112 3456 7890 189",
  account_type: "Personal",
  balance: 18540.00,
  currency: "EUR",
  status: "Active"
};

const securityData = {
  two_factor_authentication: true,
  last_login: "2026-03-11 18:42",
  login_device: "Chrome / Windows"
};

const notificationData = {
  email_notifications: true,
  sms_notifications: true,
  transaction_alerts: true,
  marketing_emails: false
};

// --- Reusable Components ---

const Toggle = ({ enabled, onChange }: { enabled: boolean; onChange: () => void }) => (
  <button
    type="button"
    className={`${
      enabled ? 'bg-indigo-600' : 'bg-zinc-200'
    } relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2`}
    role="switch"
    aria-checked={enabled}
    onClick={onChange}
  >
    <span
      aria-hidden="true"
      className={`${
        enabled ? 'translate-x-5' : 'translate-x-0'
      } pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}
    />
  </button>
);

const SectionCard = ({ title, icon: Icon, children, className = "" }: { title: string, icon: any, children: React.ReactNode, className?: string }) => (
  <motion.div 
    variants={{
      hidden: { opacity: 0, y: 20 },
      show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
    }}
    className={`bg-white p-8 rounded-[2rem] border border-zinc-100 card-shadow ${className}`}
  >
    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 rounded-2xl bg-zinc-50 flex items-center justify-center text-zinc-600">
        <Icon className="w-5 h-5" />
      </div>
      <h2 className="text-lg font-display font-bold text-zinc-900">{title}</h2>
    </div>
    {children}
  </motion.div>
);

// --- Sub-sections ---

const ProfileSettings = () => (
  <SectionCard title="Profile Settings" icon={User}>
    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8">
      <img 
        src={userData.avatar} 
        alt={userData.name} 
        className="w-24 h-24 rounded-full border-4 border-zinc-50 shadow-sm"
        referrerPolicy="no-referrer"
      />
      <div className="flex-1 text-center sm:text-left">
        <h3 className="text-2xl font-display font-bold text-zinc-900">{userData.name}</h3>
        <p className="text-sm text-zinc-500 mt-1">User ID: {userData.id}</p>
      </div>
      <button className="flex items-center gap-2 px-4 py-2 bg-zinc-50 hover:bg-zinc-100 text-zinc-700 rounded-xl text-sm font-semibold transition-colors border border-zinc-200">
        <Edit3 className="w-4 h-4" /> Edit Profile
      </button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-1">
        <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Email Address</label>
        <div className="flex items-center gap-3 p-3 bg-zinc-50 rounded-xl border border-zinc-100">
          <Mail className="w-4 h-4 text-zinc-400" />
          <span className="text-sm font-medium text-zinc-900">{userData.email}</span>
        </div>
      </div>
      <div className="space-y-1">
        <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Phone Number</label>
        <div className="flex items-center gap-3 p-3 bg-zinc-50 rounded-xl border border-zinc-100">
          <Phone className="w-4 h-4 text-zinc-400" />
          <span className="text-sm font-medium text-zinc-900">{userData.phone}</span>
        </div>
      </div>
      <div className="space-y-1 md:col-span-2">
        <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Address</label>
        <div className="flex items-center gap-3 p-3 bg-zinc-50 rounded-xl border border-zinc-100">
          <MapPin className="w-4 h-4 text-zinc-400" />
          <span className="text-sm font-medium text-zinc-900">
            {userData.address}, {userData.city}, {userData.country}
          </span>
        </div>
      </div>
    </div>
  </SectionCard>
);

const SecuritySettings = () => {
  const [twoFactor, setTwoFactor] = useState(securityData.two_factor_authentication);

  return (
    <SectionCard title="Security Settings" icon={Shield}>
      <div className="space-y-6">
        {/* Password */}
        <div className="flex items-center justify-between p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
              <Key className="w-5 h-5 text-zinc-600" />
            </div>
            <div>
              <p className="text-sm font-bold text-zinc-900">Password</p>
              <p className="text-xs text-zinc-500 mt-0.5">Last changed 3 months ago</p>
            </div>
          </div>
          <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors">
            Change
          </button>
        </div>

        {/* 2FA */}
        <div className="flex items-center justify-between p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
              <Smartphone className="w-5 h-5 text-zinc-600" />
            </div>
            <div>
              <p className="text-sm font-bold text-zinc-900">Two-Factor Authentication</p>
              <p className="text-xs text-zinc-500 mt-0.5">Secure your account with 2FA</p>
            </div>
          </div>
          <Toggle enabled={twoFactor} onChange={() => setTwoFactor(!twoFactor)} />
        </div>

        {/* Login Activity */}
        <div>
          <h3 className="text-sm font-bold text-zinc-900 mb-4 flex items-center gap-2">
            <History className="w-4 h-4 text-zinc-400" /> Recent Login Activity
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-zinc-50 last:border-0">
              <div>
                <p className="text-sm font-medium text-zinc-900">{securityData.login_device}</p>
                <p className="text-xs text-zinc-500">{securityData.last_login}</p>
              </div>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">Current</span>
            </div>
          </div>
        </div>
      </div>
    </SectionCard>
  );
};

const NotificationSettings = () => {
  const [emailNotif, setEmailNotif] = useState(notificationData.email_notifications);
  const [smsNotif, setSmsNotif] = useState(notificationData.sms_notifications);
  const [txNotif, setTxNotif] = useState(notificationData.transaction_alerts);
  const [marketingNotif, setMarketingNotif] = useState(notificationData.marketing_emails);

  return (
    <SectionCard title="Notification Preferences" icon={Bell}>
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 hover:bg-zinc-50 rounded-2xl transition-colors">
          <div className="flex items-center gap-4">
            <Mail className="w-5 h-5 text-zinc-400" />
            <div>
              <p className="text-sm font-bold text-zinc-900">Email Notifications</p>
              <p className="text-xs text-zinc-500">Receive account updates via email</p>
            </div>
          </div>
          <Toggle enabled={emailNotif} onChange={() => setEmailNotif(!emailNotif)} />
        </div>
        
        <div className="flex items-center justify-between p-4 hover:bg-zinc-50 rounded-2xl transition-colors">
          <div className="flex items-center gap-4">
            <MessageSquare className="w-5 h-5 text-zinc-400" />
            <div>
              <p className="text-sm font-bold text-zinc-900">SMS Notifications</p>
              <p className="text-xs text-zinc-500">Receive security alerts via SMS</p>
            </div>
          </div>
          <Toggle enabled={smsNotif} onChange={() => setSmsNotif(!smsNotif)} />
        </div>

        <div className="flex items-center justify-between p-4 hover:bg-zinc-50 rounded-2xl transition-colors">
          <div className="flex items-center gap-4">
            <CreditCard className="w-5 h-5 text-zinc-400" />
            <div>
              <p className="text-sm font-bold text-zinc-900">Transaction Alerts</p>
              <p className="text-xs text-zinc-500">Get notified for every transaction</p>
            </div>
          </div>
          <Toggle enabled={txNotif} onChange={() => setTxNotif(!txNotif)} />
        </div>

        <div className="flex items-center justify-between p-4 hover:bg-zinc-50 rounded-2xl transition-colors">
          <div className="flex items-center gap-4">
            <Megaphone className="w-5 h-5 text-zinc-400" />
            <div>
              <p className="text-sm font-bold text-zinc-900">Marketing Emails</p>
              <p className="text-xs text-zinc-500">Receive offers and promotions</p>
            </div>
          </div>
          <Toggle enabled={marketingNotif} onChange={() => setMarketingNotif(!marketingNotif)} />
        </div>
      </div>
    </SectionCard>
  );
};

const BankInfo = () => (
  <SectionCard title="Banking Information" icon={Building}>
    <div className="space-y-6">
      <div>
        <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Account ID</label>
        <div className="mt-1 p-3 bg-zinc-50 rounded-xl border border-zinc-100 font-mono text-sm font-medium text-zinc-900 tracking-widest">
          {accountData.account_id}
        </div>
      </div>

      <div>
        <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">IBAN</label>
        <div className="mt-1 p-3 bg-zinc-50 rounded-xl border border-zinc-100 font-mono text-sm font-medium text-zinc-900 tracking-widest break-all">
          {accountData.iban}
        </div>
      </div>
      
      <div className="flex justify-between items-center py-3 border-b border-zinc-50">
        <span className="text-sm font-medium text-zinc-500">Account Type</span>
        <span className="text-sm font-bold text-zinc-900">{accountData.account_type}</span>
      </div>
      
      <div className="flex justify-between items-center py-3 border-b border-zinc-50">
        <span className="text-sm font-medium text-zinc-500">Account Status</span>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/50">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          {accountData.status}
        </span>
      </div>
    </div>
  </SectionCard>
);

const CardManagementShortcut = () => (
  <Link to="/cards" className="block">
    <motion.div 
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="bg-gradient-to-br from-indigo-600 to-indigo-900 p-8 rounded-[2rem] text-white shadow-xl shadow-indigo-900/20 relative overflow-hidden group"
    >
      <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white/10 blur-2xl transition-transform duration-700 group-hover:scale-110"></div>
      
      <div className="relative z-10 flex items-center justify-between">
        <div>
          <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-4">
            <CreditCard className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-lg font-display font-bold text-white mb-1">Virtual Cards</h3>
          <p className="text-sm text-indigo-200">Manage your digital cards</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
          <ChevronRight className="w-5 h-5 text-white" />
        </div>
      </div>
    </motion.div>
  </Link>
);

const AccountActions = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <SectionCard title="Account Actions" icon={Power}>
      <div className="space-y-3">
        <button className="w-full flex items-center justify-between p-4 rounded-2xl border border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100 transition-colors group">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5" />
            <span className="text-sm font-bold">Freeze Account</span>
          </div>
          <ChevronRight className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
        </button>

        <button 
          onClick={handleLogout}
          className="w-full flex items-center justify-between p-4 rounded-2xl border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 transition-colors group"
        >
          <div className="flex items-center gap-3">
            <LogOut className="w-5 h-5" />
            <span className="text-sm font-bold">Sign Out</span>
          </div>
          <ChevronRight className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
        </button>

        <button className="w-full flex items-center justify-between p-4 rounded-2xl border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 transition-colors group mt-4">
          <div className="flex items-center gap-3">
            <Trash2 className="w-5 h-5" />
            <span className="text-sm font-bold">Delete Account</span>
          </div>
          <ChevronRight className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
        </button>
      </div>
    </SectionCard>
  );
};

// --- Main Page Component ---

export default function SettingsPage() {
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
      <motion.div variants={itemVariants}>
        <h1 className="text-3xl font-display font-bold text-zinc-900 tracking-tight">Settings</h1>
        <p className="text-sm text-zinc-500 mt-1">Manage your account preferences and security.</p>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Left Column - Main Settings */}
        <div className="xl:col-span-2 space-y-8">
          <ProfileSettings />
          <SecuritySettings />
          <NotificationSettings />
        </div>

        {/* Right Column - Sidebar Settings */}
        <div className="space-y-8">
          <BankInfo />
          <CardManagementShortcut />
          <AccountActions />
        </div>
      </div>
    </motion.div>
  );
}

