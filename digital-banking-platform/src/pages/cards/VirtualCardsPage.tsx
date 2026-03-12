import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  CreditCard, 
  Plus, 
  Eye, 
  EyeOff, 
  Snowflake, 
  Trash2, 
  Wifi,
  ShieldCheck,
  AlertCircle,
  Unlock
} from 'lucide-react';
// import api from '../../services/api'; // Axios would be used here in a real app

// --- Types ---
interface VirtualCard {
  id: string;
  card_holder: string;
  card_number: string;
  expiry_date: string;
  cvv: string;
  type: 'Visa' | 'Mastercard';
  status: 'active' | 'blocked';
}

// --- Dummy Data ---
const accountData = {
  holder: "Jean Dupont",
  iban: "FR76 3000 6000 0112 3456 7890 189",
  balance: 18540.00,
  currency: "EUR"
};

const initialCards: VirtualCard[] = [
  {
    id: "CARD001",
    card_holder: "Jean Dupont",
    card_number: "4587 2391 6745 1289",
    expiry_date: "08/28",
    cvv: "432",
    type: "Visa",
    status: "active"
  },
  {
    id: "CARD002",
    card_holder: "Jean Dupont",
    card_number: "5129 8890 3412 9981",
    expiry_date: "11/27",
    cvv: "921",
    type: "Mastercard",
    status: "blocked"
  }
];

// --- Components ---

const CreateCardButton = ({ onClick }: { onClick: () => void }) => (
  <button 
    onClick={onClick}
    className="h-56 w-full rounded-[2rem] border-2 border-dashed border-zinc-300 hover:border-indigo-500 hover:bg-indigo-50/50 transition-all duration-300 flex flex-col items-center justify-center gap-4 text-zinc-500 hover:text-indigo-600 group"
  >
    <div className="w-14 h-14 rounded-full bg-zinc-100 group-hover:bg-indigo-100 flex items-center justify-center transition-colors">
      <Plus className="w-6 h-6" />
    </div>
    <span className="font-semibold">Create New Virtual Card</span>
  </button>
);

const CardActions = ({ 
  card, 
  isRevealed, 
  onToggleReveal, 
  onToggleFreeze, 
  onDelete 
}: { 
  card: VirtualCard;
  isRevealed: boolean;
  onToggleReveal: () => void;
  onToggleFreeze: (id: string) => void;
  onDelete: (id: string) => void;
}) => {
  const isBlocked = card.status === 'blocked';

  return (
    <div className="flex items-center justify-between gap-2 mt-4 bg-white p-2 rounded-2xl border border-zinc-100 card-shadow">
      <button 
        onClick={onToggleReveal}
        className="flex-1 flex flex-col items-center gap-1.5 py-2 rounded-xl hover:bg-zinc-50 text-zinc-600 transition-colors"
      >
        {isRevealed ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
        <span className="text-[10px] font-bold uppercase tracking-wider">{isRevealed ? 'Hide' : 'Reveal'}</span>
      </button>
      
      <div className="w-px h-8 bg-zinc-100"></div>
      
      <button 
        onClick={() => onToggleFreeze(card.id)}
        className={`flex-1 flex flex-col items-center gap-1.5 py-2 rounded-xl transition-colors ${
          isBlocked 
            ? 'text-emerald-600 hover:bg-emerald-50' 
            : 'text-amber-600 hover:bg-amber-50'
        }`}
      >
        {isBlocked ? <Unlock className="w-5 h-5" /> : <Snowflake className="w-5 h-5" />}
        <span className="text-[10px] font-bold uppercase tracking-wider">{isBlocked ? 'Unfreeze' : 'Freeze'}</span>
      </button>

      <div className="w-px h-8 bg-zinc-100"></div>

      <button 
        onClick={() => onDelete(card.id)}
        className="flex-1 flex flex-col items-center gap-1.5 py-2 rounded-xl hover:bg-red-50 text-red-600 transition-colors"
      >
        <Trash2 className="w-5 h-5" />
        <span className="text-[10px] font-bold uppercase tracking-wider">Delete</span>
      </button>
    </div>
  );
};

const CardItem = ({ 
  card, 
  onToggleFreeze, 
  onDelete 
}: { 
  card: VirtualCard;
  onToggleFreeze: (id: string) => void;
  onDelete: (id: string) => void;
}) => {
  const [isRevealed, setIsRevealed] = useState(false);

  const isBlocked = card.status === 'blocked';
  const maskedNumber = `**** **** **** ${card.card_number.slice(-4)}`;
  const displayNumber = isRevealed ? card.card_number : maskedNumber;
  const displayCvv = isRevealed ? card.cvv : '***';

  // Styling based on card type and status
  const bgGradient = card.type === 'Visa' 
    ? 'bg-gradient-to-br from-indigo-600 via-blue-700 to-indigo-900'
    : 'bg-gradient-to-br from-zinc-800 via-zinc-900 to-black';

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="flex flex-col"
    >
      {/* The Physical Card */}
      <div className={`relative h-56 rounded-[2rem] p-6 text-white shadow-2xl overflow-hidden transition-all duration-500 ${bgGradient} ${isBlocked ? 'opacity-80 grayscale-[0.4]' : 'hover:-translate-y-1 hover:shadow-indigo-500/20'}`}>
        {/* Decorative background elements */}
        <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/10 blur-3xl"></div>
        <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-white/5 blur-3xl"></div>
        
        <div className="relative z-10 flex flex-col h-full justify-between">
          {/* Header */}
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-2">
              <span className="font-display font-bold tracking-wider text-xl">NexusBank</span>
              {isBlocked && (
                <span className="flex items-center gap-1 px-2 py-0.5 bg-red-500/80 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-wider">
                  <Snowflake className="w-3 h-3" /> Blocked
                </span>
              )}
            </div>
            <Wifi className="w-6 h-6 rotate-90 opacity-80" />
          </div>
          
          {/* Card Details */}
          <div>
            <div className="font-mono text-xl sm:text-2xl tracking-[0.2em] mb-6 opacity-90 transition-all">
              {displayNumber}
            </div>
            <div className="flex justify-between items-end text-sm">
              <div className="flex flex-col">
                <span className="text-white/60 text-[10px] font-bold uppercase tracking-widest mb-1">Card Holder</span>
                <span className="font-medium tracking-widest uppercase">{card.card_holder}</span>
              </div>
              <div className="flex gap-6">
                <div className="flex flex-col">
                  <span className="text-white/60 text-[10px] font-bold uppercase tracking-widest mb-1">Expires</span>
                  <span className="font-medium tracking-widest font-mono">{card.expiry_date}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-white/60 text-[10px] font-bold uppercase tracking-widest mb-1">CVV</span>
                  <span className="font-medium tracking-widest font-mono">{displayCvv}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card Type Logo (Simulated) */}
          <div className="absolute bottom-6 right-6 font-display font-bold italic text-xl opacity-80">
            {card.type}
          </div>
        </div>
      </div>

      {/* Actions */}
      <CardActions 
        card={card} 
        isRevealed={isRevealed} 
        onToggleReveal={() => setIsRevealed(!isRevealed)}
        onToggleFreeze={onToggleFreeze}
        onDelete={onDelete}
      />
    </motion.div>
  );
};

// --- Main Page Component ---

export default function VirtualCardsPage() {
  const [cards, setCards] = useState<VirtualCard[]>(initialCards);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: accountData.currency,
    }).format(amount);
  };

  const handleToggleFreeze = (id: string) => {
    setCards(cards.map(card => {
      if (card.id === id) {
        return { ...card, status: card.status === 'active' ? 'blocked' : 'active' };
      }
      return card;
    }));
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this virtual card? This action cannot be undone.")) {
      setCards(cards.filter(card => card.id !== id));
    }
  };

  const handleCreateCard = () => {
    const newCard: VirtualCard = {
      id: `CARD00${cards.length + 1}`,
      card_holder: accountData.holder,
      card_number: `4${Math.floor(Math.random() * 900 + 100)} ${Math.floor(Math.random() * 9000 + 1000)} ${Math.floor(Math.random() * 9000 + 1000)} ${Math.floor(Math.random() * 9000 + 1000)}`,
      expiry_date: "12/29",
      cvv: Math.floor(Math.random() * 900 + 100).toString(),
      type: Math.random() > 0.5 ? 'Visa' : 'Mastercard',
      status: 'active'
    };
    setCards([...cards, newCard]);
  };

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
          <h1 className="text-3xl font-display font-bold text-zinc-900 tracking-tight">Virtual Cards</h1>
          <p className="text-sm text-zinc-500 mt-1">Manage your virtual cards for secure online payments.</p>
        </div>
      </motion.div>

      {/* Account Summary Banner */}
      <motion.div variants={itemVariants} className="bg-white p-6 rounded-[2rem] border border-zinc-100 card-shadow flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6 text-indigo-600" />
          </div>
          <div>
            <p className="text-sm font-bold text-zinc-900">{accountData.holder}</p>
            <p className="text-xs font-mono text-zinc-500 mt-0.5">{accountData.iban}</p>
          </div>
        </div>
        <div className="md:text-right">
          <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Linked Account Balance</p>
          <p className="text-2xl font-display font-bold text-zinc-900">{formatCurrency(accountData.balance)}</p>
        </div>
      </motion.div>

      {/* Cards Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {cards.map(card => (
          <CardItem 
            key={card.id} 
            card={card} 
            onToggleFreeze={handleToggleFreeze} 
            onDelete={handleDelete} 
          />
        ))}
        
        {/* Create New Card Button */}
        <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <CreateCardButton onClick={handleCreateCard} />
        </motion.div>
      </motion.div>

      {/* Information Alert */}
      <motion.div variants={itemVariants} className="bg-blue-50/50 border border-blue-100 rounded-2xl p-6 flex gap-4">
        <AlertCircle className="w-6 h-6 text-blue-600 shrink-0" />
        <div>
          <h3 className="text-sm font-bold text-blue-900 mb-1">About Virtual Cards</h3>
          <p className="text-sm text-blue-800/80 leading-relaxed">
            Virtual cards are perfect for online subscriptions and one-off purchases. They draw directly from your main account balance but keep your physical card details secure. You can freeze or delete them at any time without affecting your main account.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
